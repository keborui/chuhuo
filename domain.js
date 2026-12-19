'use strict';
const Shipping = (() => {
  const groups = [[2,'98杯'], [1,'98盖'], [3,'89杯'], [0,'杯袋']];
  const keys = ['98','360','500'];
  const rateNames = {98:'98系列',360:'89-360U',500:'89-500U'};
  const defaults = {98:'0.0103',360:'0.0103',500:'0.0105'};
  const tables = ['products','rates','batches','shipments','drafts','prefs'];
  function presets() {
    const result=[];
    function group(category, values) {
      values.forEach(([name,value,key],i)=>result.push({
        id:result.length+1, category, name, aliases:'', unit:category===0?'包':'箱',
        fixed:key?'0':value, grams:key?value:'0', rate_key:key||'',
        pack:1000, position:i+1, active:1
      }));
    }
    group(0,[['98双杯袋','13.00'],['95双杯袋','10.50'],['98单杯袋','6.20'],['霸王杯袋','7.30'],['嘟嘟杯袋','5.00']]);
    group(1,[['平盖','33.00'],['高盖','41.00'],['球盖','41.00'],['直饮盖','45.00']]);
    group(2,[['98-12oz','10','98'],['98-14oz','11','98'],['98-16oz','13.5','98'],['98-嘟嘟杯','13.5','98'],['98-20oz','16','98'],['98-24oz','16','98']]);
    group(3,[['89-360U','10','360'],['89-500U','13.5','500']]);
    return result;
  }
  function initial() {
    return {v:1,rev:0,products:presets(),rates:{...defaults},drafts:[],prefs:[],days:{},hasDB:false};
  }
  const rank = [3,1,0,2];
  const ordered = rows=>rows.slice().sort((a,b)=>rank[a.category]-rank[b.category] || a.position-b.position || a.id-b.id);
  const pad = x => String(x).padStart(2,'0');
  const day = (d=new Date())=>`${String(d.getFullYear()).padStart(4,'0')}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
  const date = s => new Date(s+'T12:00:00');
  const validDay = s => typeof s==='string' && /^\d{4}-\d\d-\d\d$/.test(s) && day(date(s))===s;
  function addDays(s,n) {const d=date(s); d.setDate(d.getDate()+n);return day(d);}
  function label(s,year=true) {
    const d=date(s);
    return (year?d.getFullYear()+'年':'')+(d.getMonth()+1)+'月'+d.getDate()+'日';
  }
  const week = s=>'周'+'日一二三四五六'[date(s).getDay()];
  function localTime(time,withDay=false) {
    const d=new Date(time);
    return (withDay?day(d)+' ':'')+[d.getHours(),d.getMinutes(),d.getSeconds()].map(pad).join(':');
  }
  function period(filter,today,custom) {
    const d=date(today), yesterday=addDays(today,-1);
    switch (filter) {
      case '昨日':return [yesterday,yesterday];
      case '本周':return [addDays(today,-((d.getDay()+6)%7)),today];
      case '本月':return [today.slice(0,8)+'01',today];
      case '上月': {
        const last=addDays(today.slice(0,8)+'01',-1);
        return [last.slice(0,8)+'01',last];
      }
      case '自定义':return custom || [today,today];
      default:return [today,today];
    }
  }
  function assert(ok,msg='文件格式不正确') {if(!ok) throw new Error(msg);}
  const decimal = x=>typeof x==='string' && /^\d{1,12}(?:\.\d{1,12})?$/.test(x);
  const whole = x=>typeof x==='string' && /^\d+$/.test(x);
  function parts(value) {
    assert(decimal(value),'金额或克重格式有误，最多支持 12 位小数');
    const [a,b='']=value.split('.');
    return [BigInt(a+b),10n**BigInt(b.length)];
  }
  // Half-up rounding happens exactly once per unit. All multiplications use integers.
  function price(p,rates) {
    const [x,d]=parts(p.rate_key ? rates[p.rate_key] : p.fixed);
    const [g,s]=parts(p.rate_key ? p.grams : '1');
    const t=x*g*(p.rate_key?BigInt(p.pack):1n)*100n;
    return String((2n*t+d*s)/(2n*d*s));
  }
  function money(value,commas=false) {
    const n=String(value).padStart(3,'0');
    const whole=n.slice(0,-2);
    return (commas?whole.replace(/\B(?=(\d{3})+(?!\d))/g,','):whole)+'.'+n.slice(-2);
  }
  const sum = (a,b)=>String(BigInt(a||0)+BigInt(b||0));
  const amount = r=>String(BigInt(r.price)*BigInt(r.qty));
  function total(rows) {
    const result={cost:'0',cups:'0',lids:'0',bags:'0',units:{}};
    for(const r of rows) {
      result.cost=sum(result.cost,r.cost??amount(r));
      if(r.units) {
        for(const k of ['cups','lids','bags']) result[k]=sum(result[k],r[k]);
        for(const [unit,qty] of Object.entries(r.units)) {
          const key='u'+unit;
          result.units[key]=sum(result.units[key],qty);
        }
      } else {
        const key='u'+r.unit;
        result.units[key]=sum(result.units[key],r.qty);
        if(r.unit==='箱' && r.category>1) result.cups=sum(result.cups,r.qty);
        if(r.unit==='箱' && r.category===1) result.lids=sum(result.lids,r.qty);
        if(r.unit==='包' && r.category===0) result.bags=sum(result.bags,r.qty);
      }
    }
    result.units=Object.fromEntries(Object.entries(result.units).map(([k,v])=>[k.slice(1),v]));
    return result;
  }
  const counts=(t,separator='')=>[...new Set(['箱','包',...Object.keys(t.units)])]
    .filter(k=>Object.hasOwn(t.units,k)).map(k=>t.units[k]+k).join(separator)||'0箱'+separator+'0包';
  function getDraft(h,d) {
    return Object.fromEntries(h.drafts.filter(x=>x.day===d).map(x=>[x.product_id,x.qty]));
  }
  function replaceDraft(h,d,quantities) {
    const drafts=h.drafts.filter(x=>x.day!==d);
    for(const [id,qty] of Object.entries(quantities)) {
      assert(whole(qty),'数量只能是非负整数');
      if(BigInt(qty)>0n) drafts.push({day:d,product_id:+id,qty:String(BigInt(qty))});
    }
    return {...h,drafts};
  }
  function lines(h,d) {
    const q=getDraft(h,d);
    return ordered(h.products).filter(p=>p.active&&q[p.id]).map(p=>({
      product_id:p.id,category:p.category,name:p.name,unit:p.unit,grams:p.grams,
      rate:p.rate_key?h.rates[p.rate_key]:'',pack:p.pack,qty:q[p.id],price:price(p,h.rates)
    }));
  }
  function merge(rows) {
    const map=new Map();
    for(const row of rows) {
      const key=JSON.stringify([row.product_id,row.price,row.unit]);
      if(!map.has(key)) map.set(key,{...row,qty:'0',records:[]});
      const line=map.get(key);
      line.qty=sum(line.qty,row.qty);
      line.records.push(row);
    }
    return [...map.values()].sort((a,b)=>rank[a.category]-rank[b.category]||a.product_id-b.product_id);
  }
  function parseQuick(text,products) {
    const norm=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,'').replace(/[‐‑‒–—－]/g,'-');
    const aliases=[];
    for(const p of products.filter(p=>p.active)) {
      const names=[p.name,...p.aliases.split(/[，,、;；\n]/)];
      if(/^\d{2}-/.test(p.name)) names.push(p.name.replace('-',''));
      for(const alias of new Set(names.map(norm).filter(Boolean))) aliases.push([alias,p]);
    }
    const quantities={}, problems=[];
    for(const [i,original] of text.split(/[\n；;]/).entries()) {
      const input=norm(original);
      if(!input) continue;
      const matches=new Map();
      for(const [name,p] of aliases) {
        if(!input.startsWith(name)) continue;
        let rest=input.slice(name.length).replace(/^[:x×*=]/,'');
        const unit=norm(p.unit);
        if(rest.endsWith(unit)) rest=rest.slice(0,-unit.length);
        if(whole(rest)) matches.set(p.id+':'+BigInt(rest),[p.id,String(BigInt(rest))]);
      }
      if(matches.size!==1) {
        problems.push('第 '+(i+1)+' 行'+(matches.size?'匹配到多个产品':'未识别或单位不符')+'「'+original.trim()+'」');
      } else {
        const [id,qty]=[...matches.values()][0];
        quantities[id]=sum(quantities[id],qty);
      }
    }
    return {quantities,problems};
  }
  function validateProduct(p) {
    assert(Number.isInteger(p.category)&&p.category>=0&&p.category<=3,'请选择产品类别');
    assert(typeof p.name==='string'&&p.name.trim()&&typeof p.aliases==='string','请填写产品名称');
    assert(typeof p.unit==='string'&&p.unit.trim(),'请填写计量单位');
    assert([...keys,''].includes(p.rate_key),'请检查计价方式');
    assert(decimal(p.fixed)&&decimal(p.grams),'成本或克重无效，最多支持 12 位小数');
    assert(!p.rate_key||parts(p.grams)[0]>0n,'单杯克重应大于 0');
    assert(Number.isSafeInteger(p.position),'显示顺序应为整数');
    assert(Number.isSafeInteger(p.pack)&&p.pack>=1,'每箱装量应为正整数');
    assert(p.active===0||p.active===1,'产品状态无效');
  }
  function validate(data) {
    assert(data&&typeof data==='object'&&tables.every(t=>Array.isArray(data[t])),'缺少数据表');
    const ids=new Set(),batches=new Set(),items=new Set(),drafts=new Set(),prefs=new Set();
    const id=x=>Number.isSafeInteger(x)&&x>0;
    assert(data.products.length>0,'未找到产品');
    for(const p of data.products) {
      assert(id(p.id)&&!ids.has(p.id),'产品编号无效或重复');
      validateProduct(p);ids.add(p.id);
    }
    assert(data.rates.length===3 && keys.every(k=>data.rates.some(r=>r.key===k&&decimal(r.value))),'成本参数无效');
    for(const b of data.batches) {
      assert(id(b.id)&&!batches.has(b.id)&&validDay(b.day)&&typeof b.time==='string'&&Number.isFinite(Date.parse(b.time)),'登记批次无效');
      batches.add(b.id);
    }
    for(const r of data.shipments) {
      assert(id(r.id)&&!items.has(r.id)&&batches.has(r.batch_id)&&ids.has(r.product_id),'明细编号或关联关系无效');
      assert(whole(r.qty)&&BigInt(r.qty)>0n&&whole(r.price),'出货数量或单价无效');
      assert([0,1,2,3].includes(r.category)&&typeof r.name==='string'&&r.name.trim()&&typeof r.unit==='string'&&r.unit.trim()&&
        decimal(r.grams)&&(r.rate===''||decimal(r.rate))&&id(r.pack),'出货快照无效');
      items.add(r.id);
    }
    for(const r of data.drafts) {
      const key=r.day+'/'+r.product_id;
      assert(!drafts.has(key)&&validDay(r.day)&&ids.has(r.product_id)&&whole(r.qty)&&BigInt(r.qty)>0n,'草稿记录无效');
      drafts.add(key);
    }
    for(const p of data.prefs) {
      assert(typeof p.key==='string'&&typeof p.value==='string'&&!prefs.has(p.key),'偏好设置无效');
      prefs.add(p.key);
    }
    return data;
  }
  async function digest(source) {
    const bytes=new TextEncoder().encode(source);
    const hash=await crypto.subtle.digest('SHA-256',bytes);
    return Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join('');
  }
  async function envelope(rows,createdAt=new Date().toISOString()) {
    const data=JSON.stringify(validate(rows));
    return JSON.stringify({format:'daily-shipping',version:1,createdAt,sha256:await digest(data),data});
  }
  async function decode(text) {
    let file;
    try { file=JSON.parse(text.replace(/^\uFEFF/,'')); }
    catch { throw Error('无法读取备份，请选择完整的 JSON 文件'); }
    assert(file?.format==='daily-shipping'&&file.version===1&&typeof file.data==='string','备份格式或版本不兼容');
    assert(await digest(file.data)===file.sha256,'备份完整性校验失败，未修改本机数据');
    return validate(JSON.parse(file.data));
  }
  function csv(rows) {
    const quote=x=>{
      const s=String(x);
      return '"'+(/^[\s]*[=+\-@\t\r]/.test(s)?"'":'')+s.replaceAll('"','""')+'"';
    };
    const data=[['出货日期','登记时间','产品','数量','单位','单杯克重','每克成本','装量','成本单价','出货成本']];
    for(const r of rows) data.push([r.day,localTime(r.time,true),r.name,r.qty,r.unit,r.grams,r.rate,r.pack,money(r.price),money(amount(r))]);
    return '\uFEFF'+data.map(a=>a.map(quote).join(',')).join('\r\n')+'\r\n';
  }
  function billText(d,rows) {
    const t=total(rows);
    return ['每日出货成本明细',label(d)+' '+week(d),'',...merge(rows).map(r=>
      r.name+'  '+r.qty+r.unit+' × ¥'+money(r.price)+' = ¥'+money(amount(r))
    ),'','合计 '+counts(t,' '),'总成本 ¥'+money(t.cost)].join('\n');
  }
  return {groups,keys,rateNames,defaults,tables,presets,initial,ordered,pad,day,date,validDay,addDays,label,week,localTime,period,
    assert,decimal,whole,price,money,sum,amount,total,counts,getDraft,replaceDraft,lines,merge,parseQuick,validateProduct,validate,
    digest,envelope,decode,csv,billText};
})();
if (typeof module!=='undefined') module.exports=Shipping;
