const C='sw-v4',F='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
const LIB=['app','auth','firestore'].map(n=>F+n+'-compat.js');
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{
 await c.addAll(['./','firebase-config.js','manifest.json','sw-192.png']);
 await Promise.all(LIB.map(async u=>c.put(u,await fetch(u,{mode:'no-cors'}))))}))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||!(u.origin===location.origin||['www.gstatic.com','fonts.googleapis.com','fonts.gstatic.com'].includes(u.hostname)))return;
 const key=r.mode==='navigate'&&!u.pathname.endsWith('privacidad.html')?'./':r;
 const net=caches.open(C).then(async c=>{const old=key==='./'?await c.match(key):null,before=old?await old.text():null;
  const res=await fetch(r,r.mode==='navigate'?{cache:'no-cache'}:{});if(res.ok||res.type==='opaque')await c.put(key,res.clone());
  if(before!==null&&res.ok&&before!==await res.clone().text())(await clients.matchAll({type:'window',includeUncontrolled:true})).forEach(w=>w.postMessage('nueva'));
  return res});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.open(C).then(c=>c.match(key)).then(hit=>hit||net))});
