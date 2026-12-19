'use strict';
// Each immutable version has a complete shell. Failed updates leave the last one intact.
const prefix='meiri-shell-v1-';
const cacheName=prefix+'797d9b669187a1a3';
const scope=self.registration.scope;
const root=new URL('./',scope).href;
const home=new URL('./index.html',scope).href;
const assets=["index.html","app.js","domain.js","sqlite.js","worker.js","style.css","manifest.webmanifest","apple-touch-icon.png","icon-192.png","icon-512.png","sql-wasm.js","sql-wasm.wasm"].map(s=>s==='index.html'?root:new URL(s,scope).href);
async function cacheFiles(cache,urls){
  await cache.addAll(urls.map(url=>new Request(url,{cache:'reload',credentials:'same-origin'})));
  const html=await cache.match(root,{ignoreVary:true});
  if(!html||html.redirected||!(await html.text()).includes('id="screen"'))throw Error('Missing app shell');
  const wasm=await cache.match(assets.find(s=>s.endsWith('.wasm')),{ignoreVary:true});
  const magic=new Uint8Array(await wasm.arrayBuffer(),0,4);
  if(magic.join(',')!=='0,97,115,109')throw Error('Missing SQLite');
}
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName);
    try{
      await cacheFiles(cache,assets);
    }catch(error){await caches.delete(cacheName);throw error;}
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const names=await caches.keys();
    await Promise.all(names.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('message',event=>{
  if(event.data==='ready'&&event.ports[0])event.waitUntil((async()=>{
    try{
      const cache=await caches.open(cacheName);
      const present=new Set((await cache.keys()).map(r=>r.url));
      const missing=assets.filter(url=>!present.has(url));
      if(missing.length)await cacheFiles(cache,missing);
      event.ports[0].postMessage(true);
    }catch{event.ports[0].postMessage(false);}
  })());
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url);
  if(url.origin!==self.location.origin)return;
  url.search='';url.hash='';
  const key=url.href===home?root:url.href;
  if(!assets.includes(key))return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    const match=await cache.match(key,{ignoreVary:true});
    if(match)return match;
    const response=await fetch(event.request);
    if(response.ok&&response.type==='basic'&&!response.redirected)await cache.put(key,response.clone());
    return response;
  })());
});
