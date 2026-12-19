'use strict';
// The database schema and portable backup columns match 每日出货 1.x (Flutter).
function runSQL(SQL,D,snapshot,op) {
  const {head,bytes}=snapshot;
  const {assert}=D;
  const schema=`
    PRAGMA user_version=1;
    CREATE TABLE products (id INTEGER PRIMARY KEY AUTOINCREMENT, category INTEGER NOT NULL CHECK(category BETWEEN 0 AND 3),
      name TEXT NOT NULL, aliases TEXT NOT NULL, unit TEXT NOT NULL, fixed TEXT NOT NULL, grams TEXT NOT NULL,
      rate_key TEXT NOT NULL CHECK(rate_key IN ('','98','360','500')), pack INTEGER NOT NULL CHECK(pack > 0),
      position INTEGER NOT NULL, active INTEGER NOT NULL CHECK(active IN (0,1)));
    CREATE TABLE rates (key TEXT PRIMARY KEY, value TEXT NOT NULL);
    CREATE TABLE batches (id INTEGER PRIMARY KEY AUTOINCREMENT, day TEXT NOT NULL, time TEXT NOT NULL);
    CREATE TABLE shipments (id INTEGER PRIMARY KEY AUTOINCREMENT, batch_id INTEGER NOT NULL REFERENCES batches(id) ON DELETE CASCADE,
      product_id INTEGER NOT NULL REFERENCES products(id), category INTEGER NOT NULL CHECK(category BETWEEN 0 AND 3),
      name TEXT NOT NULL, unit TEXT NOT NULL, grams TEXT NOT NULL, rate TEXT NOT NULL, pack INTEGER NOT NULL,
      qty TEXT NOT NULL, price TEXT NOT NULL);
    CREATE TABLE drafts (day TEXT NOT NULL, product_id INTEGER NOT NULL REFERENCES products(id), qty TEXT NOT NULL, PRIMARY KEY(day, product_id));
    CREATE TABLE prefs (key TEXT PRIMARY KEY, value TEXT NOT NULL);
    CREATE INDEX batches_day ON batches(day, time);
    CREATE INDEX shipments_batch ON shipments(batch_id);
  `;
  const restore=op.kind==='restore';
  assert(head?.v===1 && (!head.hasDB||bytes?.length),'本机数据库不完整，请从备份恢复');
  const isNew=restore||!bytes;
  const db=new SQL.Database(isNew?undefined:bytes);
  const run=(sql,args)=>db.run(sql,args);
  function query(sql,args=[]) {
    const st=db.prepare(sql);
    const a=[];
    try {
      st.bind(args);
      while(st.step()) a.push(st.getAsObject());
    } finally {st.free();}
    return a;
  }
  const select=`SELECT s.*,b.day,b.time FROM shipments s JOIN batches b ON b.id=s.batch_id`;
  const rows=d=>query(select+(d?' WHERE b.day=?':'')+' ORDER BY b.day DESC,b.time DESC,b.id DESC,s.id',d?[d]:[]);
  const rates=()=>Object.fromEntries(query('SELECT * FROM rates').map(r=>[r.key,r.value]));
  const products=()=>query('SELECT * FROM products ORDER BY category,position,id');
  const lastId=()=>query('SELECT last_insert_rowid() AS id')[0].id;
  function insert(table,values) {
    if(!values.length) return;
    const cols=query('PRAGMA table_info('+table+')').map(r=>r.name);
    const st=db.prepare('INSERT INTO '+table+' ('+cols.join(',')+') VALUES ('+cols.map(()=>'?').join(',')+')');
    try {for(const item of values) st.run(cols.map(k=>item[k]??null));}
    finally {st.free();}
  }
  function verify() {
    assert(query('PRAGMA quick_check')[0].quick_check==='ok'&&!query('PRAGMA foreign_key_check').length,'本机 SQLite 校验失败');
  }
  let inTransaction=false;
  try {
    run('PRAGMA foreign_keys=ON');
    if(isNew) run(schema);
    else assert(query('PRAGMA user_version')[0].user_version===1,'数据库版本不支持，请先更新应用');
    run('BEGIN IMMEDIATE'); inTransaction=true;
    if(restore) {
      const data=D.validate(op.data);
      for(const table of D.tables) insert(table,data[table]);
      verify();
    } else {
      if(isNew) {
        insert('products',head.products);
        insert('rates',D.keys.map(key=>({key,value:head.rates[key]})));
      }
      // Immediate edits are journaled in the same IndexedDB record as the UI snapshot.
      // Merge that journal before each SQL operation and before exporting a backup.
      run('DELETE FROM drafts; DELETE FROM prefs');
      insert('drafts',head.drafts);
      insert('prefs',head.prefs);
    }
    const d=op.day;
    let id;
    if(['rows','register','undo','edit'].includes(op.kind)) assert(D.validDay(d),'日期无效');
    if(op.kind==='rows') return {result:rows(d)};
    if(op.kind==='csv') return {result:D.csv(rows())};
    if(op.kind==='dump') {
      verify();
      return {result:Object.fromEntries(D.tables.map(t=>[t,query('SELECT * FROM '+t)]))};
    }
    switch(op.kind) {
      case 'register': {
        const current=D.lines({products:products(),rates:rates(),drafts:query('SELECT * FROM drafts')},d);
        assert(current.length>0,'没有待登记的数量');
        assert(JSON.stringify(current)===JSON.stringify(op.reviewed),'清单已变化，请返回重新核对');
        run('INSERT INTO batches(day,time) VALUES (?,?)',[d,new Date().toISOString()]);
        id=lastId();
        insert('shipments',current.map(r=>({...r,batch_id:id})));
        run('DELETE FROM drafts WHERE day=? AND product_id IN (SELECT id FROM products WHERE active=1)',[d]);
        break;
      }
      case 'undo': {
        const batch=rows(d).filter(r=>r.batch_id===op.id);
        assert(batch.length,'这次登记已撤销或不存在');
        const prev=D.getDraft(head,d);
        for(const r of batch) {
          prev[r.product_id]=D.sum(prev[r.product_id],r.qty);
          run('INSERT OR REPLACE INTO drafts(day,product_id,qty) VALUES(?,?,?)',[d,r.product_id,prev[r.product_id]]);
        }
        run('DELETE FROM batches WHERE id=? AND day=?',[op.id,d]);
        break;
      }
      case 'edit': {
        const row=query(select+' WHERE b.day=? AND s.id=?',[d,op.id])[0];
        assert(row&&row.batch_id===op.batch&&row.qty===op.previous,'原记录已变化，请重新打开账单');
        if(op.qty===null) {
          run('DELETE FROM shipments WHERE id=?',[op.id]);
          run('DELETE FROM batches WHERE id=? AND NOT EXISTS (SELECT 1 FROM shipments WHERE batch_id=?)',[row.batch_id,row.batch_id]);
        } else {
          assert(D.whole(op.qty)&&BigInt(op.qty)>0n,'请输入正整数');
          run('UPDATE shipments SET qty=? WHERE id=?',[String(BigInt(op.qty)),op.id]);
        }
        break;
      }
      case 'rate':
        assert(D.keys.includes(op.key)&&D.decimal(op.value),'克价最多支持 12 位小数');
        run('UPDATE rates SET value=? WHERE key=?',[op.value,op.key]);
        break;
      case 'product': {
        const p=op.product;
        D.validateProduct(p);
        const fields=['category','name','aliases','unit','fixed','grams','rate_key','pack','position','active'];
        if(p.id) {
          assert(products().some(e=>e.id===p.id),'找不到原产品');
          run('UPDATE products SET '+fields.map(k=>k+'=?').join(',')+' WHERE id=?',[...fields.map(k=>p[k]),p.id]);
          id=p.id;
        } else {
          insert('products',[{...p,id:null}]);
          id=lastId();
        }
        break;
      }
      case 'sort': {
        const group=D.ordered(products()).filter(p=>p.category===op.category);
        assert(group.length===op.ids.length && group.every(p=>op.ids.includes(p.id)),'排序内容已变化');
        op.ids.forEach((id,index)=>run('UPDATE products SET position=? WHERE id=?',[index+1,id]));
        break;
      }
      case 'restore':break;
      default:throw Error('未知操作');
    }
    const days=restore?{}:{...head.days};
    if(restore) {
      const grouped=new Map();
      for(const r of rows()) {
        if(!grouped.has(r.day))grouped.set(r.day,[]);
        grouped.get(r.day).push(r);
      }
      for(const [key,list] of grouped) days[key]=D.total(list);
    } else if(d) {
      const items=rows(d);
      if(items.length)days[d]=D.total(items);else delete days[d];
    }
    const next={v:1,rev:head.rev+1,hasDB:true,products:products(),rates:rates(),days,
      prefs:query('SELECT * FROM prefs'),drafts:query('SELECT * FROM drafts')};
    run('COMMIT');inTransaction=false;
    return {head:next,bytes:db.export(),result:id};
  } catch(e) {
    if(inTransaction) {try {run('ROLLBACK');} catch {}}
    throw e;
  } finally {db.close();}
}
if (typeof module!=='undefined') module.exports=runSQL;
