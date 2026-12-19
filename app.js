'use strict';
const Art=(()=>{
  const paths={
    shipment:'M3 7 12 2l9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
    calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18M7.5 14h1m3 0h1m3 0h1m-9 3h1m3 0h1',
    settings:'m9.5 4 .7-2h3.6l.7 2 2.4 1.4 2.1-.4 1.9 3.2-1.4 1.6v4.4l1.4 1.6L19 19l-2.1-.4-2.4 1.4-.7 2h-3.6l-.7-2-2.4-1.4L5 19l-1.9-3.2 1.4-1.6V9.8L3.1 8.2 5 5l2.1.4ZM15.4 12a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 1 1 6.8 0Z',
    paste:'M8 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8M15 5h2a2 2 0 0 1 2 2v2M9 3h5a1 1 0 0 1 1 1v2H8V4a1 1 0 0 1 1-1ZM7 11h7m-7 4h3m4.5 2.5 5-5a1.7 1.7 0 0 1 2.5 2.3l-5 5L13.5 21Z',
    plus:'M5 12h14M12 5v14',minus:'M5 12h14',down:'m6 9 6 6 6-6',right:'m9 5 7 7-7 7',left:'m15 5-7 7 7 7',up:'m6 15 6-6 6 6',
    close:'M6 6l12 12M6 18 18 6',check:'m4 12 5 5L20 6',
    trash:'M3 6h18M9 6V3h6v3M5.5 6l.8 13a2 2 0 0 0 2 2h7.4a2 2 0 0 0 2-2l.8-13M10 10l.3 7M14 10l-.3 7',
    cup:'M5 7h14l-2 14H7ZM4 7h16L18.5 4h-13ZM12 4l1-2h3M8 11h4',
    lid:'M3 14l1.5-5C5 6 19 6 19.5 9l1.5 5M3 14c0 4 18 4 18 0M4.5 9c.5 3 14.5 3 15 0M8 14l3 .5',
    bag:'M5 8h14l1.5 13h-17ZM9 10V6a3 3 0 0 1 6 0v4',
    copy:'M9 8h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM3 16V5a2 2 0 0 1 2-2h10',
    share:'M12 15V2m-5 5 5-5 5 5M6 10H4v11h16V10h-2',
    image:'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM3 17l5-5 4 4 4-5 5 6M10 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z',
    edit:'m4 16 12-12a2.8 2.8 0 0 1 4 4L8 20l-5 1 1-5Zm10-10 4 4',
    save:'M12 3v12M7 10l5 5 5-5M4 15v5h16v-5',
    import:'M12 15V3M7 8l5-5 5 5M4 15v5h16v-5',
    backup:'M3 10a9 9 0 1 1 2 8M3 4v6h6m3-3v6l3 2',
    table:'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM3 9h18M3 15h18M10 9v12',
    time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',
    phone:'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 17h2M10 5h4',
    bill:'M5 3l3 1.6L12 3l4 1.6L19 3v18l-3-1.6L12 21l-4-1.6L5 21ZM9 9h6m-6 4h5',
    undo:'m8 4-5 5 5 5M3 9h11a6 6 0 0 1 0 12h-3'
  };
  function icon(key,size=20){
    return `<svg class="icon" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.85"><path d="${paths[key]}"/></svg>`;
  }
  const groupIcon=id=>icon(['bag','lid','cup','cup'][id],18);
  function product(p) {
    let body;
    if(p.category>=2) {
      const h=({10:26,11:29,12:32,13:30,14:35,15:38,16:29,17:36})[p.id]||32;
      const round=p.category===3||p.id===13;
      const ink=p.category===3?'#509f9e':'#6998d6';
      const color=p.category===3?'green':'blue';
      const contour=round?'M5 4 7 23C8 39 30 39 31 23L33 4Z':'M5 4 9 32Q19 36 29 32L33 4Z';
      body=`<g transform="translate(0 ${(39-h)/2+1}) scale(1 ${h/36})" stroke="${ink}" stroke-width="1">
        <path fill="url(#cup-${color})" d="${contour}"/>
        <path fill="none" d="M6 9Q19 12 32 9M6.6 12Q19 15 31.4 12" opacity=".52"/>
        <path fill="none" d="M10 8l2.1 18" stroke="white" stroke-width="1.7" stroke-linecap="round" opacity=".92"/>
        <ellipse cx="19" cy="4.2" rx="14.8" ry="3.3" fill="url(#cup-${color})"/>
        <ellipse cx="19" cy="3.8" rx="13.2" ry="2.2" fill="${color==='green'?'#dcf6f5':'#e5f2ff'}" stroke="white" stroke-width="1.2"/>
        <path d="M8 4Q19 1 30 4" fill="none" opacity=".62"/>
      </g>`;
    } else if(p.category===1){
      const cap=p.id===8?'M5 22a14 14 0 0 1 28 0':p.id===9?'M5 22l1-6 8-2 1-4h12l5 6 1 6':p.id===7?'M5 22 8 12Q19 8 30 12L33 22':'M5 22 6 18Q19 13 32 18L33 22';
      body=`<g stroke="#778fc8" stroke-linejoin="round"><path d="M2 22v4c1 6 33 6 34 0v-4" fill="url(#lid)"/><ellipse cx="19" cy="22" rx="17" ry="4.6" fill="#e7edff"/><path d="${cap}Q19 28 5 22Z" fill="url(#lid)"/><path d="M7 19q12 4 24 0" fill="none" stroke="#fff" stroke-width="1.4"/>${p.id<8?`<ellipse cx="19" cy="${p.id===6?18:12}" rx="${p.id===6?12.5:11}" ry="3" fill="#e8edff"/>`:''}</g>`;
    } else {
      body=`<g stroke="#d5985f" stroke-width="1.1" stroke-linejoin="round">
        <path d="M7 5h7v9q5 3 10 0V5h7l2 31H5Z" fill="url(#bag)"/>
        <path d="M10 19 9 34M28 19l1 15M7 32h24" opacity=".6" fill="none"/>
        <path d="M10 6v9m17-9v9" stroke="#fff" stroke-width="2" opacity=".9"/>
        ${p.id<=2?'<path d="M19 20v15" opacity=".58"/>':''}</g>`;
    }
    return `<svg class="product-art" aria-hidden="true" viewBox="0 0 38 42" width="34" height="38">${body}</svg>`;
  }
  const cups=`<svg class="hero-art" viewBox="0 0 154 108" aria-hidden="true" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="clear" x1="0" y1=".7" x2="1" y2=".2"><stop stop-color="#9bd3ff" stop-opacity=".34"/><stop offset=".34" stop-color="white" stop-opacity=".12"/><stop offset=".78" stop-color="#d2f0ff" stop-opacity=".36"/><stop offset="1" stop-color="white" stop-opacity=".62"/></linearGradient>
    </defs>
    <g stroke="#d5eeff" stroke-width="1.35" stroke-linejoin="round">
      <g transform="translate(73 18) rotate(13 30 40)" opacity=".75">
        <path d="M4 17 12 76Q31 84 50 76L58 17Z" fill="url(#clear)"/>
        <ellipse cx="31" cy="17" rx="28.5" ry="5.8" fill="#98ceff" fill-opacity=".5"/>
        <path d="M5 23c0 8 52 8 52 0M6 29c0 8 50 8 50 0M7 35c0 8 48 8 48 0M8 41c0 8 46 8 46 0M9 47c0 8 44 8 44 0"/>
        <path d="M18 55l2 14" stroke-width="3" stroke-linecap="round" opacity=".75"/>
      </g>
      <g transform="translate(16 4) rotate(-10 40 50)">
        <path d="M9 27 18 88Q36 96 56 88L65 27Z" fill="url(#clear)"/>
        <path d="M8 26C12-4 60-4 66 26Z" fill="url(#clear)"/>
        <path d="M19 17q5-8 14-8M20 45l5 34" stroke-width="3.5" stroke-linecap="round" opacity=".8"/>
        <path d="M7 26v6q29 10 60 0v-6" fill="#99caff" fill-opacity=".45"/>
        <ellipse cx="37" cy="26" rx="30" ry="5.5" fill="#daedff" fill-opacity=".2"/>
        <path d="M12 42q24 9 50 0M17 82q19 8 40 0" opacity=".7"/>
        <path d="M31 58h15l-2 13H33Z" fill="white" stroke="none" opacity=".85"/>
        <path d="M30 56h17" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
      </g>
    </g>
  </svg>`;
  return {icon,groupIcon,product,cups};
})();

;
'use strict';
const ShippingStorage=(()=>{
  const conflict='另一窗口已更新数据，请返回并重新核对';
  const blocked='当前浏览器无法使用本地存储，请用 Safari 的普通窗口打开';
  const storageError=e=>e?.name==='QuotaExceededError'?Error('手机可用空间不足，写入失败。请先导出备份'):e;
  function open(name='meiri-shipping') {
    return new Promise((resolve,reject)=>{
      const r=indexedDB.open(name,1);
      r.onupgradeneeded=()=>{
        for(const name of ['main','copies']) if(!r.result.objectStoreNames.contains(name)) r.result.createObjectStore(name);
      };
      r.onsuccess=()=>{const db=r.result;db.onversionchange=()=>db.close();resolve(new Ledger(db));};
      r.onerror=()=>reject(Error(blocked));
      r.onblocked=()=>reject(Error('请先关闭其他窗口中的每日出货，再重新打开'));
    });
  }
  class Ledger {
    constructor(db) {
      this.db=db;
      this.listeners=new Map();
      this.token=0;
      this.pipe=null;
      if(typeof BroadcastChannel==='function') {
        this.pipe=new BroadcastChannel(db.name+'-revision');
        this.pipe.onmessage=e=>this.onchange?.(e.data);
      }
    }
    tx(stores,mode,body) {
      return new Promise((resolve,reject)=>{
        const t=this.db.transaction(stores,mode);
        let answer,failure;
        const fail=e=>{failure=e;try{t.abort();}catch{reject(e);}};
        t.oncomplete=()=>resolve(answer);
        t.onabort=()=>reject(storageError(failure||t.error||Error('数据未写入，请重试')));
        try {
          body(t.objectStore(stores[0]),stores.length>1?t.objectStore(stores[1]):null,
            value=>{answer=value;},fail);
        } catch(e){fail(e);}
      });
    }
    start() {
      return this.tx(['main'],'readwrite',(s,_,done,fail)=>{
        const r=s.get('head');
        r.onsuccess=()=>{
          if(!r.result) {
            const next=Shipping.initial();
            s.add(next,'head');done(next);
          } else if(r.result.v!==1) fail(Error('当前数据需要新版应用，请联网更新'));
          else done(r.result);
        };
      });
    }
    read(onlyHead=false) {
      return this.tx(['main'],'readonly',(s,_,done)=>{
        const h=s.get('head');
        const b=onlyHead?null:s.get('sqlite');
        (b||h).onsuccess=()=>done({head:h.result,bytes:b?.result});
      });
    }
    // Compare revisions in the same atomic transaction that publishes the SQLite bytes.
    // A stale second window can never overwrite a draft, a registration, or a restore.
    async persist(prev,next,bytes,archivePrevious=false) {
      const changed=bytes!==undefined;
      await this.tx(changed?['main','copies']:['main'],'readwrite',(s,copies,done,fail)=>{
        const h=s.get('head');
        h.onsuccess=()=>{
          try {
            if(h.result?.rev!==prev.rev||next.rev!==prev.rev+1) return fail(Error(conflict));
            if(archivePrevious) {
              const previous=s.get('sqlite');
              previous.onsuccess=()=>{
                try {
                  const time=new Date().toISOString();
                  copies.add({head:h.result,bytes:previous.result,time},'before/'+time);
                }catch(e){fail(e);}
              };
            }
            s.put(next,'head');
            if(changed) {
              s.put(bytes,'sqlite');
              const time=new Date().toISOString();
              copies.put({head:next,bytes,time},'day/'+Shipping.day());
            }
          }catch(e){fail(e);}
        };
      });
      try {this.pipe?.postMessage(next.rev);}catch{}
    }
    daily(today) {
      return this.tx(['main','copies'],'readwrite',(s,copies,done,fail)=>{
        const key='day/'+today;
        const r=copies.getAllKeys();
        r.onsuccess=()=>{
          const days=r.result.filter(k=>k.startsWith('day/')).sort().reverse();
          days.slice(days.includes(key)?30:29).forEach(k=>copies.delete(k));
          if(r.result.includes(key))return;
          const h=s.get('head'),b=s.get('sqlite');
          b.onsuccess=()=>{
            try{copies.add({head:h.result,bytes:b.result,time:new Date().toISOString()},key);}
            catch(e){fail(e);}
          };
        };
      });
    }
    backups() {
      return this.tx(['copies'],'readonly',(s,_,done)=>{
        const r=s.getAllKeys();
        r.onsuccess=()=>done(r.result.sort((a,b)=>b.split('/')[1].localeCompare(a.split('/')[1])));
      });
    }
    loadBackup(id) {
      return this.tx(['copies'],'readonly',(s,_,done,fail)=>{
        const r=s.get(id);
        r.onsuccess=()=>r.result?done(r.result):fail(Error('找不到备份文件'));
      });
    }
    boot() {
      if(this.worker) return;
      const w=this.worker=new Worker('./worker.js');
      w.onmessage=({data})=>{
        const job=this.listeners.get(data.key);
        if(!job)return;
        clearTimeout(job.timeout);this.listeners.delete(data.key);
        if(data.error) job.reject(Error(data.error));
        else job.resolve(data);
      };
      w.onerror=()=>this.reset();
      w.onmessageerror=()=>this.reset();
    }
    reset() {
      this.worker?.terminate();this.worker=null;
      for(const job of this.listeners.values()) {
        clearTimeout(job.timeout);
        job.reject(Error('本机数据库未能启动。请联网重新打开一次，草稿已保留'));
      }
      this.listeners.clear();
    }
    exec(snapshot,op) {
      this.boot();
      return new Promise((resolve,reject)=>{
        const key=++this.token;
        this.listeners.set(key,{resolve,reject,timeout:setTimeout(()=>this.reset(),35000)});
        this.worker.postMessage({key,snapshot,op},snapshot?.bytes?[snapshot.bytes.buffer]:[]);
      });
    }
    async run(head,op) {
      const src=await this.read();
      if(src.head.rev!==head.rev)throw Error(conflict);
      const output=await this.exec(src,op);
      if(output.head)await this.persist(head,output.head,output.bytes,op.kind==='restore');
      return output;
    }
    async export(tag) {
      const src=tag?await this.loadBackup(tag):await this.read();
      const {result}=await this.exec(src,{kind:'dump'});
      return Shipping.envelope(result,src.time);
    }
    close() {this.pipe?.close();this.reset();this.db.close();}
  }
  return {open,Ledger,conflict};
})();
if(typeof module!=='undefined') module.exports=ShippingStorage;

;
'use strict';
const D=Shipping;
const {icon,groupIcon,product:productArt}=Art;
const $=(selector,base=document)=>base.querySelector(selector);
const $$=(selector,base=document)=>Array.from(base.querySelectorAll(selector));
const esc=x=>String(x??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const yuan=(v,commas=false)=>'¥'+D.money(v,commas);
const screenEl=$('#screen'),main=$('#main'),nav=$('#nav'),tray=$('#tray'),dialog=$('#dialog'),notice=$('#notice');
const isStandalone=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
const iosDevice=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const tabs=[['shipment','出货登记'],['calendar','历史账单'],['settings','成本设置']];
let ledger,head,today=D.day(),selected=today,tab=0,filter='今日',custom=null,detail=null;
let busy=false,refreshPending=false,offlineReady=false,offlineError=false,updateReady=false;
let screenScroll=[0,0,0],restoreScroll=0,uiDialog,toastTimer=0,undoTicket=null;
let writes=Promise.resolve(),lastWriteError=null,externalRefresh=false;
const actions={};
function button(act,text='',klass='',id='',name='') {
  return `<button type="button" data-do="${act}" data-x="${esc(id)}" class="${klass}"${name?' aria-label="'+esc(name)+'" title="'+esc(name)+'"':''}>${text}</button>`;
}
function toast(text,undo=false,delay=2300) {
  clearTimeout(toastTimer);
  notice.innerHTML=`<span>${esc(text)}</span>`+(undo?button('undo',icon('undo',16)+'撤销','toastUndo'):'');
  notice.hidden=false;
  toastTimer=setTimeout(()=>{notice.hidden=true;},undo?7200:delay);
}
function errorMessage(e) {
  if(e?.name==='AbortError')return;
  const text=e?.message||String(e);
  const msg=/[\u3400-\u9fff]/.test(text)?text:'操作未完成，请重试。原有账单不会被覆盖';
  if(msg!==text)console.warn('每日出货',e?.name||'Error');
  if(dialog.open)failDialog(msg);else toast(msg,false,5000);
}
function failDialog(message) {
  const panel=$('.message',dialog);
  if(!panel)return;
  panel.hidden=false; panel.textContent=message;
}
function dropPreview(){
  if(uiDialog?.url)URL.revokeObjectURL(uiDialog.url);
}
// The iPhone keyboard resizes the visual viewport without changing layout height.
function fitKeyboard(){
  const vp=window.visualViewport;
  if(!iosDevice||!vp||!dialog.open)return;
  const typing=vp.scale===1&&innerHeight-vp.height>110;
  dialog.classList.toggle('keyboard',typing);
  if(!typing)return;
  const room=Math.max(140,Math.floor(vp.height-16));
  dialog.style.setProperty('--room',room+'px');
  dialog.style.setProperty('--visible-top',(vp.offsetTop+vp.height/2)+'px');
  const input=document.activeElement,body=$('.dialogBody',dialog);
  if(!body?.contains(input))return;
  const rect=input.getBoundingClientRect(),visible=body.getBoundingClientRect();
  if(rect.top<visible.top)body.scrollTop+=rect.top-visible.top-8;
  else if(rect.bottom>visible.bottom)body.scrollTop+=Math.min(rect.top-visible.top,rect.bottom-visible.bottom+8);
}
if(iosDevice&&window.visualViewport){
  for(const e of ['resize','scroll'])window.visualViewport.addEventListener(e,fitKeyboard,{passive:true});
  dialog.addEventListener('focusin',()=>requestAnimationFrame(fitKeyboard));
}
function closeModal() {
  dropPreview();uiDialog=null;
  dialog.close();dialog.replaceChildren();
  if(refreshPending&&!busy) void syncExternal();
  if(!busy) checkDay();
}
function modal({title,body='',subtitle='',ok='确定',cancel='取消',action,style='',danger=false,focus='',after,url,close=false}) {
  dropPreview();
  uiDialog={action,url};
  dialog.className=style;
  dialog.innerHTML=`<form id="popup" novalidate>
    <div class="dialogHead"><div><h2 id="dialog-title">${esc(title)}</h2>${subtitle?'<p class="secondary">'+esc(subtitle)+'</p>':''}</div>
    ${close?button('dismiss',icon('close',18),'round','', '关闭'):''}</div>
    <div class="dialogBody">${body}</div><p class="message" role="alert" hidden></p>
    ${cancel||ok?`<div class="dialogFoot">${cancel?button('dismiss',esc(cancel),'secondaryButton'):''}${ok?`<button id="confirm" class="primary ${danger?'danger':''}" type="submit">${esc(ok)}</button>`:''}</div>`:''}
  </form>`;
  if(!dialog.open)dialog.showModal();
  const input=focus?$(focus,dialog):null;
  if(input) {input.focus({preventScroll:true});if(typeof input.select==='function')input.select();}
  else {dialog.focus({preventScroll:true});}
  $('.dialogBody',dialog).scrollTop=0;
  if(after)after();
  fitKeyboard();
}
actions.dismiss=closeModal;
// On fast devices a second tap can otherwise hit a quantity behind the dismissed dialog.
let submittedTap;
function repeatSubmit(e) {
  if(!submittedTap||(!e.detail&&e.type==='click'))return false;
  return performance.now()-submittedTap.at<360&&Math.hypot(e.clientX-submittedTap.x,e.clientY-submittedTap.y)<28;
}
document.addEventListener('pointerdown',e=>{
  if(repeatSubmit(e))e.stopImmediatePropagation();
},true);
document.addEventListener('click',e=>{
  if(repeatSubmit(e)){e.preventDefault();e.stopImmediatePropagation();return;}
  if(e.detail&&e.target.closest('#confirm'))submittedTap={x:e.clientX,y:e.clientY,at:performance.now()};
},true);
dialog.addEventListener('cancel',e=>{e.preventDefault();if(!busy)closeModal();});
dialog.addEventListener('click',e=>{
  if(e.target!==dialog||busy)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal();
});
dialog.addEventListener('submit',async e=>{
  e.preventDefault();
  const cfg=uiDialog;
  if(busy||!cfg||cfg.pending)return;
  if(!cfg.action){closeModal();return;}
  cfg.pending=true;
  const submit=$('#confirm',dialog);if(submit)submit.disabled=true;
  $('.message',dialog).hidden=true;
  try {
    await cfg.action(new FormData(e.target));
  } catch(err){errorMessage(err);}
  finally {cfg.pending=false;if(submit)submit.disabled=false;}
});
function safety(title,description,ok,action,danger=true) {
  modal({title,body:`<p class="copy">${esc(description)}</p>`,ok,danger,action});
}
function field(label,name,value='',attrs='') {
  return `<label class="field"><span>${esc(label)}</span><input id="f-${name}" name="${name}" value="${esc(value)}" autocomplete="off" ${attrs}></label>`;
}
function selectField(label,name,values,selectedValue) {
  return `<label class="field"><span>${esc(label)}</span><span class="choose"><select id="f-${name}" name="${name}">${values.map(([key,text])=>`<option value="${esc(key)}"${String(key)===String(selectedValue)?' selected':''}>${esc(text)}</option>`).join('')}</select>${icon('down',18)}</span></label>`;
}
async function lock(fn) {
  if(busy)return;
  busy=true;
  const indicator=setTimeout(()=>document.body.classList.add('busy'),260);
  try {return await fn();}
  finally {
    clearTimeout(indicator);document.body.classList.remove('busy');busy=false;
    if(refreshPending&&!dialog.open)void syncExternal();
    if(!dialog.open)checkDay();
  }
}
async function flushWrites() {
  await writes;
  if(lastWriteError) {
    const e=lastWriteError;lastWriteError=null;throw e;
  }
}
function journal(next) {
  const previous=head;
  head={...next,rev:previous.rev+1};
  const captured=head;
  const pending=ledger.persist(previous,captured).catch(e=>{
    lastWriteError=e;
    refreshPending=true;
    errorMessage(e);
  });
  writes=Promise.all([writes,pending]).then(()=>undefined);
  pending.then(()=>{if(refreshPending&&!busy&&!dialog.open) void syncExternal();});
}
async function syncExternal() {
  if(!head||!ledger)return;
  if(busy||dialog.open||externalRefresh){refreshPending=true;return;}
  externalRefresh=true;refreshPending=false;
  try {
    await writes;
    const current=head;
    const {head:fresh}=await ledger.read(true);
    if(current!==head||dialog.open||busy){refreshPending=true;return;}
    if(fresh && (fresh.rev!==head.rev||lastWriteError)) {
      head=fresh;lastWriteError=null;
      if(undoTicket){undoTicket=null;notice.hidden=true;}
      if(detail) {detail=null;tab=1;}
      render();
    }
  }catch(e) {errorMessage(e);}
  finally {externalRefresh=false;}
}
async function dbAction(op) {
  await flushWrites();
  let output;
  try {output=await ledger.run(head,op);}
  catch(e){if(e.message===ShippingStorage.conflict)refreshPending=true;throw e;}
  if(output.head)head=output.head;
  return output.result;
}
async function saveAction(op,message,after) {
  await lock(async()=>{
    const result=await dbAction(op);
    if(dialog.open)closeModal();
    if(after)await after(result);
    render();
    if(message)toast(message);
  });
}
function hero(t,title,dates='',dateButton=false) {
  const stats=[['PET杯',t.cups,'箱'],['杯盖',t.lids,'箱'],['杯袋',t.bags,'包']];
  return `<section class="hero" aria-label="${title}">
    <div class="heroLead"><div class="heroText">
      <div class="heroTitle"><span>${title}</span>${dateButton?button('pickDate',esc(dates)+icon('down',14),'dateBtn','','选择出货日期'):`<span class="heroDate">${esc(dates)}</span>`}</div>
      <div class="heroAmount number ${t.cost.length>9?'compact':''}"><span class="currency">¥</span>${D.money(t.cost,true)}</div>
    </div>${Art.cups}</div>
    <div class="stats">${stats.map(([title,count,u])=>`<div><span>${title}</span><b class="number">${count}</b><span>${u}</span></div>`).join('')}</div></section>`;
}
function render() {
  if(!head)return;
  const y=main.scrollTop;
  $('#brand').innerHTML=detail?
    button('back',icon('left',21)+'历史账单','plain back')+'<h1>每日账单</h1>':
    `<img width="30" height="30" alt="" src="./apple-touch-icon.png"><h1>${['每日出货','历史账单','成本设置'][tab]}</h1>`;
  $('#tools').innerHTML=tab===0?button('quick',icon('paste',17)+'文字录入','plain accent'):
    tab===1?button('supplement',icon('plus',18)+'补录','plain accent',detail?.day||''):
    button('addProduct',icon('plus',18)+'新增产品','plain accent');
  nav.innerHTML=tabs.map(([key,label],i)=>`<button class="navItem" data-do="tab" data-x="${i}" aria-current="${tab===i?'page':'false'}">${icon(key,23)}<span>${label}</span></button>`).join('');
  tray.hidden=tab!==0;
  document.body.dataset.tab=tab;
  screenEl.setAttribute('aria-busy','false');
  screenEl.innerHTML=tab===0?registration():tab===1?(detail?detailScreen():historyScreen()):settingsScreen();
  if(tab===0)renderTray();
  main.scrollTop=y;
}
function toTab(i,top=false) {
  if(!detail)screenScroll[tab]=main.scrollTop;
  if(tab===i&&!detail)top=true;
  detail=null;tab=i;notice.hidden=true;render();
  main.scrollTop=top?0:screenScroll[i];
}
actions.tab=x=>toTab(+x);
function chooseDay(d) {
  D.assert(D.validDay(d)&&d<=today,'请选择今天或之前的日期');
  selected=d;
  if(dialog.open)closeModal();
  toTab(0,true);
}
function checkDay() {
  if(!head||busy||dialog.open)return;
  const now=D.day();
  if(now===today)return;
  if(selected===today)selected=now;
  today=now;render();
  ledger.daily(now).catch(errorMessage);
}
function changeDate(d,submit) {
  modal({title:submit?'补录历史出货':'选择出货日期',body:
    field('出货日期','date',d,'type="date" max="'+today+'"')+
    '<div class="chips">'+['今天','昨天','前天'].map((s,i)=>button('chooseDay',s,'chip',D.addDays(today,-i))).join('')+'</div>',
    ok:submit?'去登记':'确定',action:f=>chooseDay(f.get('date'))});
}
actions.chooseDay=chooseDay;
actions.pickDate=()=>changeDate(selected,false);
actions.supplement=d=>d?chooseDay(d):changeDate(D.addDays(today,-1),true);
function detectOffline() {
  const status=$('#offline-status');
  if(status)status.textContent=offlineReady?'已就绪，可离线使用':offlineError?'缓存未完成，联网后可重试':'正在准备离线文件…';
}
let cacheTimer,cacheCheck=0;
async function warmDatabase(){
  try{return (await ledger.exec(null,{kind:'warm'})).ready===true;}
  catch{if(!ledger.listeners.size)ledger.reset();return false;}
}
async function offlineStart() {
  const attempt=++cacheCheck;
  clearTimeout(cacheTimer);
  cacheTimer=setTimeout(()=>{if(!offlineReady){offlineError=true;detectOffline();}},20000);
  try {
    if(!navigator.serviceWorker)throw Error('不支持离线缓存');
    const warmed=navigator.serviceWorker.controller?warmDatabase():null;
    const reg=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
    function observe() {
      const w=reg.installing;
      if(w)w.addEventListener('statechange',()=>{
        if(w.state==='redundant'&&!reg.active){offlineError=true;detectOffline();}
        if(w.state==='installed'&&reg.active)updateReady=true;
      });
    }
    observe();reg.addEventListener('updatefound',observe);
    if(reg.waiting)updateReady=true;
    const active=await navigator.serviceWorker.ready;
    const channel=new MessageChannel();
    channel.port1.onmessage=async e=>{
      channel.port1.close();
      const ready=await (warmed||warmDatabase());
      if(attempt!==cacheCheck)return;
      clearTimeout(cacheTimer);
      offlineReady=e.data===true&&ready;offlineError=!offlineReady;detectOffline();
    };
    active.active?.postMessage('ready',[channel.port2]);
  }catch{if(attempt===cacheCheck){clearTimeout(cacheTimer);offlineError=true;detectOffline();void warmDatabase();}}
}
async function start() {
  try {
    ledger=await ShippingStorage.open();
    head=await ledger.start();
    ledger.onchange=revision=>{if(revision!==head.rev)void syncExternal();};
    render();
    performance.mark('shipping-interactive');
    window.addEventListener('pageshow',()=>{checkDay();void syncExternal();});
    document.addEventListener('visibilitychange',()=>{
      if(document.visibilityState==='visible'){checkDay();void syncExternal();}
      else stopRepeat();
    });
    setInterval(checkDay,5000);
    void ledger.daily(today).catch(errorMessage);
    requestAnimationFrame(()=>{
      void offlineStart();
      if(isStandalone())navigator.storage?.persist?.().catch(()=>{});
    });
  }catch(e) {
    screenEl.setAttribute('aria-busy','false');
    screenEl.innerHTML='<section class="panel empty"><h2>无法打开本机数据</h2><p>请使用 Safari 普通窗口并允许网站储存数据。已有账单没有被清空。</p>'+button('retry','重新打开','primary')+'</section>';
  }
}
actions.retry=()=>location.reload();
document.addEventListener('click',async event=>{
  const b=event.target.closest('button[data-do]');
  if(!b||busy||b.disabled||(dialog.open&&!dialog.contains(b)))return;
  try {
    if(b.dataset.do==='step'&&suppressed===b&&event.detail!==0){suppressed=null;return;}
    const action=actions[b.dataset.do];
    if(action)await action(b.dataset.x,b,event);
  }catch(e){errorMessage(e);}
});

;
'use strict';
const wide=matchMedia('(min-width:860px)');
wide.addEventListener('change',()=>{if(head)render();});
function expansion(){
  const state=head.prefs.find(p=>p.key==='expanded')?.value;
  return /^[01]{4}$/.test(state)?state:'1111';
}
function priceText(p,cost=D.price(p,head.rates)) {
  const weight=p.rate_key||p.grams!=='0'?esc(p.grams)+'g · ':'';
  return weight+yuan(cost)+'/'+esc(p.unit);
}
function registration() {
  const draft=D.getDraft(head,selected),todayMode=selected===today;
  const t=head.days[selected]||D.total([]);
  const date=D.label(selected,selected.slice(0,4)!==today.slice(0,4))+' '+D.week(selected);
  const sorted=D.ordered(head.products.filter(p=>p.active));
  const expansionState=expansion();
  const sections=D.groups.map(([id,name])=>{
    const products=sorted.filter(p=>p.category===id);
    const expanded=expansionState[id]==='1';
    return `<section class="group panel" data-group="${id}">
      <button type="button" data-do="toggle" data-x="${id}" class="sectionToggle" aria-expanded="${expanded}" aria-controls="list-${id}">
        <span class="groupIcon g${id}">${groupIcon(id)}</span><strong>${name}</strong>
        <span class="groupMeta">${products.length}款</span>
        <span class="picked" id="picked-${id}"></span>${icon('down',18)}
      </button>
      <div class="items" id="list-${id}" ${expanded?'':'hidden'}>${products.map(p=>{
        const q=draft[p.id]||'0';
        const cost=D.price(p,head.rates);
        return `<div id="p-${p.id}" class="row ${q!=='0'?'selected':''}" data-product="${p.id}">
          ${productArt(p)}
          <div class="productLabel"><strong>${esc(p.name)}</strong><small>${priceText(p,cost)}</small></div>
          <output class="subtotal number" aria-label="${esc(p.name)}出货金额">${yuan(BigInt(q)*BigInt(cost))}</output>
          <div class="stepper">
            <button type="button" data-do="step" data-x="-1" class="step minus" aria-label="减少 ${esc(p.name)}" ${q==='0'?'disabled':''}><span>${icon('minus',18)}</span></button>
            ${button('quantity',q,'quantity number'+(q.length>3?' long':''),p.id,'输入 '+p.name+' 数量')}
            <button type="button" data-do="step" data-x="1" class="step plus" aria-label="增加 ${esc(p.name)}"><span>${icon('plus',18)}</span></button>
          </div>
        </div>`;
      }).join('')||'<p class="quiet">暂无启用产品</p>'}</div>
    </section>`;
  });
  return hero(t,todayMode?'今日出货成本':'当日出货成本',date,true)+
    (!todayMode?`<div class="pinned"><span>正在补录　${D.label(selected)}</span>${button('chooseDay','回到今天','plain',today)}</div>`:'')+
    `<div class="groups">${wide.matches?[0,1].map(i=>'<div class="catalogCol">'+sections[i]+sections[i+2]+'</div>').join(''):sections.join('')}</div>`;
}
function renderTray() {
  const lines=D.lines(head,selected),t=D.total(lines);
  const disabled=lines.length===0?'disabled':'';
  for(const [i] of D.groups) {
    const n=lines.filter(p=>p.category===i).length;
    $('#picked-'+i).textContent=n?'已选 '+n+' 款':'';
  }
  tray.innerHTML=`<div class="pending"><small>本次出货 <span>${esc(D.counts(t,' '))}</span></small><strong class="number ${t.cost.length>10?'tiny':''}">${yuan(t.cost,true)}</strong></div>
    <div class="trayActions">
      <button type="button" data-do="clear" class="clear" aria-label="清空数量" ${disabled}>${icon('trash',18)}<span>清空</span></button>
      <button type="button" data-do="review" class="primary reviewButton" ${disabled}>核对清单</button>
    </div>`;
}
function changeQuantities(changes) {
  const q=D.getDraft(head,selected);
  const next=D.replaceDraft(head,selected,{...q,...changes});
  journal(next);
  for(const [id,qty] of Object.entries(changes)) {
    const el=$('#p-'+id);
    if(!el)continue;
    const p=head.products.find(p=>p.id===+id);
    el.classList.toggle('selected',qty!=='0');
    const number=$('.quantity',el);
    number.textContent=qty;
    number.classList.toggle('long',qty.length>3);
    number.title=p.name+' '+qty+p.unit;
    $('.minus',el).disabled=qty==='0';
    $('.subtotal',el).textContent=yuan(BigInt(qty)*BigInt(D.price(p,head.rates)));
  }
  renderTray();
}
function step(btn) {
  if(busy||!btn.isConnected||btn.disabled||tab!==0||dialog.open)return stopRepeat();
  const id=btn.closest('[data-product]').dataset.product;
  const q=BigInt(D.getDraft(head,selected)[id]||0)+BigInt(btn.dataset.x);
  if(q>=0n)changeQuantities({[id]:String(q)});
}
actions.step=(x,b)=>step(b);
let repeatTimer=null,repeatTarget=null,suppressed=null,pressStart=null;
function stopRepeat(){
  clearTimeout(repeatTimer);repeatTimer=null;repeatTarget=null;
}
document.addEventListener('pointerdown',event=>{
  stopRepeat();suppressed=null;
  const b=event.target.closest('button.step');
  if(!b||b.disabled||busy||!event.isPrimary||event.button!==0)return;
  repeatTarget=b;
  pressStart={x:event.clientX,y:event.clientY,at:Date.now()};
  function repeat() {
    if(repeatTarget!==b)return;
    suppressed=b;step(b);
    if(repeatTarget===b)repeatTimer=setTimeout(repeat,Date.now()-pressStart.at>2000?72:125);
  }
  repeatTimer=setTimeout(repeat,420);
});
document.addEventListener('pointermove',e=>{
  if(repeatTarget&&Math.hypot(e.clientX-pressStart.x,e.clientY-pressStart.y)>15){
    suppressed=repeatTarget;stopRepeat();
  }
},{passive:true});
for(const event of ['pointerup','pointercancel','blur','pagehide'])window.addEventListener(event,stopRepeat);
document.addEventListener('contextmenu',e=>{if(e.target.closest('.stepper'))e.preventDefault();});
actions.toggle=(key,b)=>{
  const expanded=expansion().split('');
  expanded[key]=expanded[key]==='1'?'0':'1';
  const prefs=head.prefs.filter(p=>p.key!=='expanded').concat({key:'expanded',value:expanded.join('')});
  journal({...head,prefs});
  b.setAttribute('aria-expanded',String(expanded[key]==='1'));
  $('#list-'+key).hidden=expanded[key]!=='1';
};
actions.quantity=id=>{
  const p=head.products.find(p=>p.id===+id);
  const q=D.getDraft(head,selected)[id]||'0';
  modal({title:p.name,body:field('出货数量（'+p.unit+'）','qty',q,'inputmode="numeric" pattern="[0-9]*"'),focus:'#f-qty',
    action:f=>{
      const v=f.get('qty').trim();
      D.assert(D.whole(v),'请输入 0 或正整数');
      changeQuantities({[id]:String(BigInt(v))});closeModal();
    }});
};
actions.clear=()=>safety('清空本次数量？','将清空 '+D.label(selected)+' 未提交的数量，已登记的账单会保留。','清空',()=>{
  journal(D.replaceDraft(head,selected,{}));
  closeModal();render();toast('已清空本次出货');
});
actions.quick=()=>{
  const example='嘟嘟杯袋 5包\n98-16oz 2箱\n平盖 5箱';
  modal({title:'文字录入',subtitle:'每行一款，重复的产品会自动合并。',ok:'填入数量',focus:'textarea',body:
    `<textarea name="content" rows="6" spellcheck="false" aria-label="出货清单文字" placeholder="${esc(example)}"></textarea>
    <p class="hint">只更新文字中列出的产品，其他已选数量保留。</p>`,
    action:f=>{
      const {quantities,problems}=D.parseQuick(f.get('content'),head.products);
      D.assert(!problems.length,problems.join('\n')+'\n请修改后重新填入，当前数量未变。');
      const entries=Object.keys(quantities);
      D.assert(entries.length>0,'请输入产品和数量');
      changeQuantities(quantities);closeModal();
      toast('已填入 '+entries.length+' 款产品');
    }});
};
actions.review=()=>{
  const rows=D.lines(head,selected);
  if(!rows.length)return;
  const t=D.total(rows),day=selected;
  const lines=rows.map(r=>`<div class="reviewLine"><div><strong>${esc(r.name)}</strong>
    <small>${r.qty}${esc(r.unit)} × ${yuan(r.price)}</small></div><b class="number">${yuan(D.amount(r))}</b></div>`).join('');
  modal({title:'核对出货清单',style:'review',subtitle:D.label(day)+'　'+D.week(day),body:lines,
    ok:'确认登记',cancel:'返回修改',action:()=>lock(async()=>{
      const id=await dbAction({kind:'register',day,reviewed:rows});
      undoTicket={id,day,rev:head.rev};
      closeModal();render();main.scrollTop=0;toast('登记成功　'+yuan(t.cost),true);
    }),after:()=>{
      $('.dialogFoot',dialog).insertAdjacentHTML('beforebegin',`<div class="reviewTotal"><strong>合计　${esc(D.counts(t,' '))}</strong><b class="number">${yuan(t.cost,true)}</b></div>`);
    }});
};
actions.undo=()=>lock(async()=>{
  if(!undoTicket)return;
  const {id,day}=undoTicket;
  await dbAction({kind:'undo',id,day});
  undoTicket=null;selected=day;toTab(0,true);toast('已撤销，数量已放回草稿');
});

;
'use strict';
function historyScreen() {
  const [start,end]=D.period(filter,today,custom);
  const dates=Object.keys(head.days).filter(d=>d>=start&&d<=end).sort().reverse();
  const total=D.total(dates.map(d=>head.days[d]));
  const labels=['今日','昨日','本周','本月','上月','自定义'];
  const title=start===end?D.label(start):D.label(start)+' – '+D.label(end,start.slice(0,4)!==end.slice(0,4));
  return `<div class="range" role="group" aria-label="时间范围">
    ${labels.map(l=>`<button type="button" class="chip" data-do="filter" data-x="${l}" aria-pressed="${filter===l}">${l}</button>`).join('')}</div>
    ${hero(total,'出货总成本',title)}
    <div class="cardTitle"><h3>每日账单</h3><small>${dates.length} 天有出货</small></div>
    <div class="historyList">${dates.map(d=>{
      const day=head.days[d];
      return `<button type="button" data-do="day" data-x="${d}" class="panel dataCell" aria-label="查看 ${D.label(d)} 的账单详情">
        <div><strong>${D.label(d)}　${D.week(d)}</strong><small>${esc(D.counts(day,' '))}</small></div>
        <span class="money number">${yuan(day.cost,true)}</span><span class="chev">${icon('right',18)}</span></button>`;
    }).join('')||`<div class="panel empty">${icon('bill',28)}<h3>这段时间暂无出货</h3><p>登记后，可以按日期查看明细和成本。</p>${button('supplement','去登记','plain',end)}</div>`}</div>`;
}
actions.filter=key=>{
  if(key!=='自定义'){filter=key;render();return;}
  const [start,end]=custom||D.period('本月',today);
  modal({title:'自定义日期',body:field('开始日期','from',start,'type="date" max="'+today+'"')+
    field('结束日期','to',end,'type="date" max="'+today+'"'),ok:'查看账单',action:f=>{
      const a=f.get('from'),b=f.get('to');
      D.assert(D.validDay(a)&&D.validDay(b)&&a<=b&&b<=today,'请选择正确的日期范围，结束日期不能晚于今天');
      filter=key;custom=[a,b];closeModal();render();
    }});
};
async function loadDetail(d) {
  const rows=await dbAction({kind:'rows',day:d});
  detail=rows.length?{day:d,rows}:null;
}
actions.day=d=>lock(async()=>{
  restoreScroll=main.scrollTop;
  await loadDetail(d);render();main.scrollTop=0;
});
actions.back=()=>{detail=null;render();main.scrollTop=restoreScroll;};
function detailScreen() {
  const {day:d,rows}=detail;
  const total=D.total(rows);
  const groups=new Map();
  for(const r of rows) {
    if(!groups.has(r.batch_id))groups.set(r.batch_id,[]);
    groups.get(r.batch_id).push(r);
  }
  return hero(total,'当日出货成本',D.label(d)+' '+D.week(d))+`
    <div class="toolstrip">
      ${button('copy',icon('copy',17)+'复制账单')}
      ${button('picture',icon('image',18)+'账单图片')}
      ${button('share',icon('share',18)+'分享图片')}
    </div>
    <div class="cols"><div><div class="cardTitle"><h3>出货成本明细</h3><small>单位为元</small></div>
    <section class="bill panel"><table><thead><tr><th>产品</th><th>数量</th><th>单价</th><th>金额</th></tr></thead><tbody>
    ${D.merge(rows).map(r=>`<tr><td>${esc(r.name)}</td><td>${r.qty}${esc(r.unit)}</td><td>${D.money(r.price)}</td><td>${D.money(D.amount(r))}</td></tr>`).join('')}
    </tbody></table><div class="reviewTotal"><strong>合计　${esc(D.counts(total,' '))}</strong><b>${yuan(total.cost,true)}</b></div></section></div>
    <div class="colBody"><div class="cardTitle"><h3>登记记录</h3><small>共 ${groups.size} 次</small></div>
    ${[...groups.values()].map(items=>`<div class="panel batch"><h3>${icon('time',15)}${esc(D.localTime(items[0].time,D.day(new Date(items[0].time))!==d))}</h3>
      ${items.map(r=>`<div class="dataCell"><div><strong>${esc(r.name)}　${r.qty}${esc(r.unit)}</strong>
        <small>${yuan(r.price)}/${esc(r.unit)} · ${yuan(D.amount(r))}</small>
        ${r.rate?`<small>${esc(r.grams)}g × ¥${esc(r.rate)}/g × ${r.pack} 个</small>`:''}</div>
        <div class="miniAction">${button('editRow',icon('edit',17),'',r.id,'修改 '+r.name+' 数量')}${button('deleteRow',icon('trash',17),'delete',r.id,'删除 '+r.name+' 记录')}</div>
        </div>`).join('')}</div>`).join('')}</div></div>`;
}
function commitEdit(row,qty) {
  const d=row.day;
  return saveAction({kind:'edit',day:d,id:row.id,batch:row.batch_id,previous:row.qty,qty},qty?'已修改数量':'已删除出货记录',async()=>{
    await loadDetail(d);
    if(!detail)main.scrollTop=restoreScroll;
  });
}
actions.editRow=id=>{
  const r=detail.rows.find(r=>r.id===+id);
  modal({title:'修改出货数量',subtitle:r.name+' · '+D.localTime(r.time,true),
    body:field('数量（'+r.unit+'）','qty',r.qty,'inputmode="numeric" pattern="[0-9]*"'),ok:'下一步',focus:'#f-qty',
    action:f=>{
      let q=f.get('qty').trim();D.assert(D.whole(q)&&BigInt(q)>0n,'请输入大于 0 的整数。移除记录请用删除按钮');
      q=String(BigInt(q));
      if(q===r.qty){closeModal();return;}
      safety('确认修改数量？',r.name+' 从 '+r.qty+r.unit+' 改为 '+q+r.unit+'，金额将变为 '+yuan(BigInt(q)*BigInt(r.price))+'。','确认修改',()=>commitEdit(r,q),false);
    }});
};
actions.deleteRow=id=>{
  const r=detail.rows.find(r=>r.id===+id);
  safety('删除这条出货记录？',D.label(r.day)+'　'+r.name+' '+r.qty+r.unit+'，金额 '+yuan(D.amount(r))+'。删除后会重新计算当天账单。','确认删除',()=>commitEdit(r,null));
};
actions.copy=async()=>{
  const content=D.billText(detail.day,detail.rows);
  try{await navigator.clipboard.writeText(content);toast('账单已复制');}
  catch{
    modal({title:'复制账单',body:`<textarea id="copytext" rows="8" readonly>${esc(content)}</textarea>`,focus:'#copytext',ok:'完成',cancel:''});
  }
};
function download(blob,name) {
  const link=document.createElement('a'),url=URL.createObjectURL(blob);
  link.href=url;link.download=name;link.rel='noopener';link.style.display='none';
  document.body.append(link);
  link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}
function billPng(d,rows) {
  const width=1320, margin=68, usable=width-2*margin;
  const canvas=document.createElement('canvas');
  canvas.width=width;
  const ctx=canvas.getContext('2d');
  D.assert(ctx,'当前设备无法生成图片');
  const font=(size,weight)=>`${weight} ${size}px -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif`;
  const ink='#122441',blue='#155cd8',gray='#596c86';
  const operations=[];
  function rect(x,y,w,h,color) {operations.push(()=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h);});}
  function line(text,x,y,w,size,weight,color,align='left') {
    const drawFont=font(size,weight);
    ctx.font=drawFont;
    const segments=[];
    let part='';
    for(const char of String(text)) {
      if(char==='\n'||(part&&ctx.measureText(part+char).width>w-5)) {
        segments.push(part);part='';
        if(char==='\n')continue;
      }
      part+=char;
    }
    segments.push(part);
    const height=Math.ceil(size*1.47);
    operations.push(()=>{
      ctx.font=drawFont;ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='middle';
      segments.forEach((s,i)=>ctx.fillText(s,align==='left'?x:x+w,y+height*(i+.5)));
    });
    return segments.length*height;
  }
  let y=61;
  y+=line('每日出货成本明细',margin,y,usable,52,700,ink)+10;
  y+=line(D.label(d)+'  '+D.week(d),margin,y,usable,32,400,gray)+40;
  const widths=[395,220,255,314];
  const rowsToDraw=[['产品','数量','单价（元）','金额（元）'],...D.merge(rows).map(r=>[r.name,r.qty+r.unit,D.money(r.price),D.money(D.amount(r))])];
  for(const [i,row] of rowsToDraw.entries()) {
    let x=margin,height=0;
    if(i===0)rect(margin,y,usable,82,'#edf4ff');
    for(const [j,value] of row.entries()) {
      height=Math.max(height,line(value,x+20,y+19,widths[j]-40,i?34:30,i&&j!==3?400:600,i?ink:blue,j?'right':'left'));
      x+=widths[j];
    }
    y+=height+38;
    rect(margin,y,usable,2,'#e2e9f2');
  }
  const t=D.total(rows);
  y+=35;
  y+=line('合计　'+D.counts(t,'　'),margin,y,usable,35,600,ink)+18;
  y+=line('总成本  '+yuan(t.cost,true),margin,y,usable,54,700,blue)+65;
  D.assert(y<12000,'账单文字过长，请使用复制账单或导出 CSV');
  canvas.height=y;
  ctx.fillStyle='#ffffff';ctx.fillRect(0,0,width,y);
  operations.forEach(op=>op());
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>{
    canvas.width=canvas.height=1;
    if(blob)resolve(blob);else reject(Error('生成图片失败，请检查可用空间'));
  },'image/png'));
}
function pngFile() {
  if(!detail.png)detail.png=billPng(detail.day,detail.rows)
    .then(blob=>new File([blob],'每日出货-'+detail.day+'.png',{type:'image/png'}))
    .catch(e=>{if(detail)delete detail.png;throw e;});
  return detail.png;
}
const canShare=file=>Boolean(navigator.share&&navigator.canShare?.({files:[file]}));
function pictureModal(file) {
  const url=URL.createObjectURL(file);
  modal({title:'账单图片',style:'imageModal',close:true,cancel:'',ok:'',url,body:
    `<img class="previewImg" src="${url}" alt="${esc(D.label(detail.day))}的出货账单">
      <p class="hint">长按图片可存入相册，也可以保存到“文件”。</p>`,
    after:()=>{
      const div=document.createElement('div');div.className='dialogFoot';
      const save=document.createElement('button');
      save.type='button';save.className=canShare(file)?'secondaryButton':'primary';
      save.textContent='保存图片';save.onclick=()=>download(file,file.name);div.append(save);
      if(canShare(file)) {
        const share=document.createElement('button');share.type='button';share.className='primary';share.textContent='分享图片';
        share.onclick=()=>navigator.share({files:[file]}).catch(errorMessage);div.append(share);
      }
      $('#popup').append(div);
    }});
}
actions.picture=()=>lock(async()=>pictureModal(await pngFile()));
actions.share=()=>lock(async()=>{
  const file=await pngFile();
  if(canShare(file)){
    try {await navigator.share({files:[file]});return;}
    catch(e){if(e.name==='AbortError')return;}
  }
  pictureModal(file);
});

;
'use strict';
const settingsExpanded=[false,false,true,false];
function cell(key,symbol,label,desc='',value='',id='') {
  return `<button type="button" data-do="${key}" data-x="${esc(id)}" class="settingRow">
      ${symbol?'<span class="squareIcon">'+icon(symbol,18)+'</span>':''}
      <div class="label"><strong>${esc(label)}</strong>${desc?'<small>'+esc(desc)+'</small>':''}</div>
      ${value?'<span class="money number">'+value+'</span>':''}
      <span class="chev">${icon('right',16)}</span>
    </button>`;
}
function settingsScreen() {
  const status=offlineReady?'已就绪，可离线使用':offlineError?'缓存未完成，联网后可重试':'正在准备离线文件…';
  const groups=D.groups.map(([id,name])=>{
    const rows=D.ordered(head.products.filter(p=>p.category===id));
    const expanded=settingsExpanded[id];
    return `<div class="panel">
      <button type="button" data-do="settingsGroup" data-x="${id}" class="sectionToggle" aria-expanded="${expanded}">
        <span class="groupIcon g${id}">${groupIcon(id)}</span><strong>${name}</strong>
        <span class="groupMeta">${rows.length}款</span><span class="picked"></span>${icon('down',18)}
      </button>
      <div id="products-${id}" ${expanded?'':'hidden'}>
        ${rows.map((p,i)=>`<div class="productSetting ${p.active?'':'inactive'}">
          <button type="button" data-do="product" data-x="${p.id}">
            ${productArt(p)}
            <div><strong>${esc(p.name)}${p.active?'':'<span class="tag">已停用</span>'}</strong><small>${priceText(p)}</small></div>
          </button>
          <div class="miniAction">
            <button type="button" data-do="move" data-x="${p.id}" data-shift="-1" aria-label="上移 ${esc(p.name)}" ${i===0?'disabled':''}>${icon('up',17)}</button>
            <button type="button" data-do="move" data-x="${p.id}" data-shift="1" aria-label="下移 ${esc(p.name)}" ${i===rows.length-1?'disabled':''}>${icon('down',17)}</button>
            ${button('product',icon('edit',16),'',p.id,'编辑 '+p.name)}
          </div></div>`).join('')||'<p class="quiet">暂无产品</p>'}
      </div></div>`;
  }).join('');
  return `<div class="settingsGrid">
    <div class="settingsGroup"><div class="settingsHeading"><h3>每克成本</h3><small>人民币 / 克</small></div>
      <div class="panel">${D.keys.map(k=>cell('rate','',D.rateNames[k],k==='98'?'所有 98 杯共用':'','¥'+esc(head.rates[k]),k)).join('')}</div>
      <p class="tip">修改后立即用于新的登记，已登记的账单保留原单价。</p>
    </div>
    <div class="settingsGroup catalog"><div class="settingsHeading"><h3>产品管理</h3><small>点产品编辑，按上下键排序</small></div>
      ${groups}</div>
    <div class="settingsGroup">
      <div class="settingsHeading"><h3>数据备份</h3></div>
      <div class="panel">
        ${cell('export','save','导出完整备份','保存到手机“文件”，可用于换机')}
        ${cell('import','import','导入备份','兼容每日出货安卓版 JSON')}
        ${cell('copies','backup','本地自动备份','保留最近 30 个使用日和恢复前备份')}
        ${cell('csv','table','导出出货明细 CSV')}
      </div>
      <p class="tip">账单只保存在这台设备上。清理网站数据、删除桌面应用或换机前，请先导出完整备份。</p>
      <div class="settingsHeading"><h3>主屏幕与离线</h3></div>
      <div class="panel">
        ${cell('install','phone',isStandalone()?'桌面版使用说明':'添加到 iPhone 主屏幕','点图标直接进入出货登记')}
        <button class="settingRow" type="button" data-do="offline"><span class="squareIcon">${icon('check',19)}</span>
          <div class="label"><strong>离线文件</strong><small id="offline-status">${status}</small></div><span class="chev">${icon('right',16)}</span></button>
      </div>
    </div></div>`;
}
actions.settingsGroup=(id,b)=>{
  settingsExpanded[id]=!settingsExpanded[id];
  b.setAttribute('aria-expanded',String(settingsExpanded[id]));
  $('#products-'+id).hidden=!settingsExpanded[id];
};
const decimals='type="text" inputmode="decimal"';
actions.rate=key=>{
  const affected=head.products.filter(p=>p.rate_key===key);
  modal({title:D.rateNames[key]+'每克成本',subtitle:'可输入最多 12 位小数，已登记的成本不变。',focus:'#f-rate',ok:'保存',
    body:field('人民币 / 克','rate',head.rates[key],decimals)+
      '<div class="hint" id="newRates"></div>',
    after:()=>{
      const input=$('#f-rate');
      const preview=()=>{
        const value=input.value.trim();
        $('#newRates').innerHTML=D.decimal(value)?affected.map(p=>
          `<div class="reviewLine"><span>${esc(p.name)}</span><b>${yuan(D.price(p,{...head.rates,[key]:value}))}/${esc(p.unit)}</b></div>`).join(''):'';
      };
      input.oninput=preview;preview();
    },
    action:async f=>{
      const value=f.get('rate').trim();
      D.assert(D.decimal(value),'请输入非负金额，最多 12 位小数');
      await saveAction({kind:'rate',key,value},'已更新 '+affected.length+' 款产品的成本');
    }});
};
function currentProduct(id) {
  const product=head.products.find(p=>p.id===+id);
  D.assert(product,'找不到该产品，请刷新后重试');
  return product;
}
function productModal(original) {
  const p=original||{id:0,category:2,unit:'箱',name:'',aliases:'',fixed:'0',grams:'',pack:1000,rate_key:'98',active:1,position:0};
  const nextPosition=c=>Math.max(0,...head.products.filter(x=>x.category===c).map(x=>x.position))+1;
  const ways=[['','固定成本'],...D.keys.map(k=>[k,D.rateNames[k]+'克价'])];
  const fields=field('产品名称','name',p.name,'maxlength="90"')+
    field('别名','aliases',p.aliases,'placeholder="多个别名用逗号隔开"')+
    '<div class="duo">'+selectField('分类','category',D.groups,p.category)+field('计量单位','unit',p.unit,'maxlength="8"')+'</div>'+
    selectField('计价方式','rate_key',ways,p.rate_key)+
    '<div id="fixedFields" class="block">'+field('固定成本（元）','fixed',p.fixed,decimals)+'</div>'+
    '<div class="duo" id="weightFields">'+field('单杯克重（g）','grams',p.grams,decimals)+field('每箱装量（个）','pack',p.pack,'inputmode="numeric"')+'</div>'+
    '<div id="calculated" class="valuation"></div>'+
    (original?button('active',p.active?'停用产品':'恢复使用',p.active?'dangerLink':'dangerLink restore',p.id):'');
  function collect(f) {
    const get=k=>String(f.get(k)??'').trim();
    const category=+get('category');
    const item={...p,category,name:get('name'),aliases:get('aliases'),unit:get('unit'),rate_key:get('rate_key'),
      fixed:get('fixed')||(!get('rate_key')?'':'0'),grams:get('grams')||(get('rate_key')?'':'0'),
      pack:D.whole(get('pack'))?Number(get('pack')):0,
      position:!p.id||category!==p.category?nextPosition(category):p.position};
    if(!item.rate_key){item.grams='0';item.pack=p.pack;}
    else if(!D.decimal(item.fixed))item.fixed='0';
    D.validateProduct(item);return item;
  }
  modal({title:original?'编辑产品':'新增产品',body:fields,ok:'保存',style:'editForm',
    after:()=>{
      const form=$('#popup'),rate=$('#f-rate_key'),category=$('#f-category');
      const preview=()=>{
        $('#fixedFields').hidden=!!rate.value;$('#weightFields').hidden=!rate.value;
        const calc=$('#calculated');
        try {
          const f=new FormData(form);
          if(!f.get('name')?.trim())f.set('name','新产品');
          const item=collect(f);
          calc.innerHTML=`<span>${item.rate_key?'¥'+esc(head.rates[item.rate_key])+' / 克':'当前单价'}</span>
              <b>${yuan(D.price(item,head.rates))}/${esc(item.unit)}</b>`;
        } catch {calc.textContent='填写完整后自动计算成本';}
      };
      category.onchange=()=>{
        if(!original) {
          rate.value=['','','98','360'][+category.value];$('#f-unit').value=+category.value===0?'包':'箱';
        }
        preview();
      };
      form.oninput=preview;rate.onchange=preview;preview();
    },
    action:f=>{
      const product=collect(f);
      D.assert(!head.products.some(x=>x.id!==product.id&&x.name.trim().toLowerCase()===product.name.toLowerCase()),'已存在同名产品，请换一个名称');
      settingsExpanded[product.category]=true;
      return saveAction({kind:'product',product},original?'产品已更新':'已新增产品');
    }});
}
actions.addProduct=()=>productModal();
actions.product=id=>productModal(currentProduct(id));
actions.active=id=>{
  const p=currentProduct(id);
  const change=()=>saveAction({kind:'product',product:{...p,active:p.active?0:1}},p.active?'已停用，历史不受影响':'已恢复产品');
  if(p.active)safety('停用 '+p.name+'？','停用后不再加入新登记，已有账单保留。未提交的数量会在恢复产品后重新显示。','确认停用',change);
  else return change();
};
actions.move=(id,b)=>{
  const {category}=currentProduct(id);
  const ids=D.ordered(head.products.filter(p=>p.category===category)).map(p=>p.id);
  const i=ids.indexOf(+id),j=i+Number(b.dataset.shift);
  if(j<0||j>=ids.length)return;
  [ids[i],ids[j]]=[ids[j],ids[i]];
  return saveAction({kind:'sort',ids,category});
};
function offerFile(text,type,name) {
  const file=new File([text],name,{type});
  if(!canShare(file)){download(file,name);toast('已生成文件，请妥善保存');return;}
  modal({title:'保存到手机',body:`<p class="copy">${esc(name)}</p><p class="hint">在分享菜单里选择“存储到文件”。完整备份包含原始账单，请保存在可信的位置。</p>`+
    button('downloadLocal',icon('save',16)+'直接下载','plain'),ok:'选择保存位置',
    action:async()=>{await navigator.share({files:[file]});closeModal();}});
  actions.downloadLocal=()=>{download(file,name);closeModal();};
}
actions.export=tag=>lock(async()=>{
  await flushWrites();
  const text=await ledger.export(tag||null);
  if(dialog.open)closeModal();
  offerFile(text,'application/json','每日出货备份-'+(tag?tag.split('/')[1].slice(0,10):D.day())+'.json');
});
actions.csv=()=>lock(async()=>{
  const text=await dbAction({kind:'csv'});
  offerFile(text,'text/csv','每日出货明细-'+D.day()+'.csv');
});
function confirmRestore(data) {
  const rev=head.rev;
  safety('恢复完整备份？','备份中有 '+data.products.length+' 款产品、'+data.batches.length+' 次登记和 '+data.shipments.length+' 条明细。\n\n恢复将覆盖本机账单、成本和草稿，操作前会自动备份当前数据。','确认恢复',async()=>{
    D.assert(head.rev===rev,'本机数据已变化，请重新选择备份');
    await saveAction({kind:'restore',data},'已恢复备份',()=>{
      detail=null;filter='今日';selected=today;tab=0;screenScroll=[0,0,0];undoTicket=null;main.scrollTop=0;
    });
  });
}
actions.import=()=>{$('#file').value='';$('#file').click();};
$('#file').addEventListener('change',async e=>{
  const file=e.target.files?.[0];if(!file)return;
  try {
    await lock(async()=>{const data=await D.decode(await file.text());confirmRestore(data);});
  }catch(e){errorMessage(e);}
});
actions.copies=()=>lock(async()=>{
  const backups=await ledger.backups();
  const body=backups.map(id=>{
    const [kind,time]=id.split('/');
    return `<div class="dataCell"><div><strong>${esc(kind==='day'?time:D.localTime(time,true))}</strong>
      <small>${kind==='day'?'每日备份':'恢复前备份'}</small></div><div class="line">
      ${button('export','导出','plain',id)}${button('restoreCopy','恢复','plain',id)}</div></div>`;
  }).join('');
  modal({title:'本地自动备份',subtitle:'这些备份也在本机。请定期导出到应用外。',close:true,ok:'',cancel:'',body:body||'<p class="quiet">暂无本地备份</p>'});
});
actions.restoreCopy=id=>lock(async()=>{
  const raw=await ledger.export(id);
  confirmRestore(await D.decode(raw));
});
actions.install=()=>modal({title:'添加到 iPhone 主屏幕',body:`<ol class="installSteps">
    <li>在 iPhone 上使用 <b>Safari</b> 打开本页。</li>
    <li>点 ${icon('share',19)} <b>共享</b>，向下选择“添加到主屏幕”。</li>
    <li>若有“作为网页 App 打开”，请开启它，再点“添加”。</li>
    <li>回到主屏幕，联网打开“每日出货”一次。在成本设置中确认离线文件已就绪。</li>
    </ol><div class="infoBox">请从桌面图标开始登记。Safari 和桌面版的数据可能各自独立，已在 Safari 录入的账单可导出备份后导入。</div>`,ok:'知道了',cancel:''});
actions.offline=()=>modal({title:'离线文件',body:`<p class="copy">${offlineReady?'登记、历史和设置所需的离线文件已缓存在本机。':'请保持网络畅通，等待离线文件准备完成。若未就绪，请用 Safari 的普通窗口重新打开。'}${updateReady?'\n已有新版，关闭所有本应用窗口后重新打开即可更新。':''}</p><p class="hint">账单数据保存在这台设备上。请定期导出完整备份，避免清理网站数据后丢失。</p>`,
    ok:offlineReady?'知道了':'重新检查',cancel:offlineReady?'':'取消',action:()=>{
      closeModal();if(!offlineReady){offlineError=false;detectOffline();void offlineStart();}
    }});

start();
