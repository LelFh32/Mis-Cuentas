const C='sw-v1',F='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
const LIB=['app','auth','firestore'].map(n=>F+n+'-compat.js');
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{
 await c.addAll(['./','firebase-config.js','manifest.json','sw-192.png']);
 await Promise.all(LIB.map(async u=>c.put(u,await fetch(u,{mode:'no-cors'}))))}))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||!(u.origin===location.origin||['www.gstatic.com','fonts.googleapis.com','fonts.gstatic.com'].includes(u.hostname)))return;
 e.respondWith((async()=>{const c=await caches.open(C),key=r.mode==='navigate'?'./':r;
  const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(key,res.clone());return res});
  const slow=new Promise(ok=>setTimeout(ok,3000));
  try{const res=await Promise.race([net,slow]);if(res)return res;return (await c.match(key))||await net}
  catch(x){return (await c.match(key))||Response.error()}})())});
