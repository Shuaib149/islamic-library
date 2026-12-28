/* Explicit downloads only: no whole-site or whole-book precache. */
'use strict';
const ASSETS='muslimduas-offline-assets-v1',META='muslimduas-offline-records-v1';
const base=new URL('./',self.location.href),manifestKey=new URL('__offline-library__',base).href;
let queue=Promise.resolve();
function clean(raw){const url=new URL(raw,base);if(url.origin!==base.origin||!url.pathname.startsWith(base.pathname)||!/\.(html|js|css|json|webmanifest|png|jpe?g|svg|webp|ico|woff2?|ttf)$/i.test(url.pathname))throw Error('Unsupported download resource.');url.search='';url.hash='';return url.href}
async function read(){const c=await caches.open(META),r=await c.match(manifestKey);return r?await r.json():[]}
async function write(items){const c=await caches.open(META);await c.put(manifestKey,new Response(JSON.stringify(items),{headers:{'Content-Type':'application/json'}}))}
async function prune(items){const keep=new Set(items.flatMap(item=>item.assets)),cache=await caches.open(ASSETS);for(const request of await cache.keys())if(!keep.has(request.url))await cache.delete(request)}
const SHELL='muslimduas-app-shell-v101';
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const response=await fetch(new URL('app-shell.json',base),{cache:'no-cache'});if(!response.ok)throw Error('App shell unavailable');const files=await response.json();const cache=await caches.open(SHELL);
 await Promise.all(files.map(async file=>{const url=clean(file),r=await fetch(url,{cache:'no-cache'});if(!r.ok)throw Error('App file unavailable');await cache.put(url,r)}));await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('muslimduas-app-shell-')&&key!==SHELL)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('message',event=>{
 const port=event.ports[0];if(!port)return;
 const work=async()=>{
  const {action,item}=event.data||{};
  if(action==='LIST'){const items=await read(),cache=await caches.open(ASSETS),available=[];for(const saved of items){let ready=true;for(const url of saved.assets)if(!await cache.match(url)){ready=false;break}available.push({...saved,ready})}return available}
  if(action==='REMOVE'){const items=(await read()).filter(i=>i.id!==event.data.id);await write(items);await prune(items);return items}
  if(action!=='DOWNLOAD'||!item||typeof item.id!=='string'||typeof item.title!=='string'||!Array.isArray(item.assets)||item.assets.length>400)throw Error('Invalid offline download.');
  const assets=[...new Set(item.assets.map(clean))];if(!assets.length)throw Error('No reading files were selected.');
  clean(item.url);const cache=await caches.open(ASSETS),refresh=item.refresh||(await read()).some(saved=>saved.id===item.id);let size=0;
  try{
   for(let i=0;i<assets.length;i++){
    const url=assets[i];let response=await cache.match(url);
    // Shared files already downloaded need no second transfer. The current
    // document/data/scan are refreshed when a favourite is downloaded again.
    if(!response||refresh){response=await fetch(url,{cache:'no-cache'});if(!response.ok||response.type==='opaque')throw Error('One of the reading files could not download.');const buffer=await response.arrayBuffer();size+=buffer.byteLength;if(size>100*1024*1024)throw Error('This selection is too large to keep offline. Choose an individual page.');const headers=new Headers(response.headers);headers.delete('content-encoding');headers.set('content-length',String(buffer.byteLength));response=new Response(buffer,{status:response.status,statusText:response.statusText,headers});await cache.put(url,response.clone())}else size+=Number(response.headers.get('content-length'))||0;
    port.postMessage({progress:Math.round((i+1)/assets.length*100)});
   }
   const record={id:item.id,title:item.title.slice(0,500),url:item.url,type:item.type,section:item.section,bookId:item.bookId,text:String(item.text||'').slice(0,30000),assets,bytes:size,downloadedAt:new Date().toISOString(),ready:true};const items=await read(),next=[...items.filter(i=>i.id!==item.id),record];await write(next);await prune(next);return record;
  }catch(error){await prune(await read());throw error}
 };
 queue=queue.then(work,work);event.waitUntil(queue.then(result=>port.postMessage({result}),error=>port.postMessage({error:error.name==='QuotaExceededError'?'There is not enough browser storage. Remove an offline item and try again.':error.message||'The download did not finish. Please try again.'})));
});
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);if(event.request.method!=='GET'||url.origin!==base.origin||!url.pathname.startsWith(base.pathname))return;
 event.respondWith((async()=>{
  let key;try{key=clean(url)}catch{return fetch(event.request)}const cache=await caches.open(ASSETS),shell=await caches.open(SHELL),saved=await shell.match(key)||await cache.match(key);
  if(event.request.mode==='navigate'){
   try{const response=await fetch(event.request);if(response.ok){if(saved){const destination=await shell.match(key)?shell:cache;await destination.put(key,response.clone())}return response}if(saved)return saved;return response}catch{if(saved)return saved;const fallback=await shell.match(new URL('offline.html',base))||await cache.match(new URL('offline.html',base));return fallback||new Response('This page is not downloaded. Reconnect and open Saved Bookmarks to download favourites.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}
  }
  try{const response=await fetch(event.request);if(response.ok&&saved){const destination=await shell.match(key)?shell:cache;await destination.put(key,response.clone())}return !response.ok&&saved?saved:response}catch(error){if(saved)return saved;throw error}
 })());
});
