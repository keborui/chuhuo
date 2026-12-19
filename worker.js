'use strict';
importScripts('./sql-wasm.js','./domain.js','./sqlite.js');
let lib;
self.onmessage=async({data:{key,snapshot,op}})=>{
  try {
    lib??=initSqlJs({locateFile:file=>new URL('./'+file,self.location.href).href})
      .catch(()=>{lib=null;throw Error('未能加载本地数据库，请联网后重试。已填写的数量会保留');});
    const SQL=await lib;
    const reply=op.kind==='warm'?{ready:true}:runSQL(SQL,Shipping,snapshot,op);
    self.postMessage({key,...reply},reply.bytes?[reply.bytes.buffer]:[]);
  } catch (err) {
    self.postMessage({key,error:String(err.message||err)});
  }
};
