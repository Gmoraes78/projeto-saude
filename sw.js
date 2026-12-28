const C='projeto-saude-v1';
const BASE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('projeto-saude-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
if(r.method!=='GET')return;
const local=u.origin===location.origin,fonte=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
if(!local&&!fonte)return;
const guarda=res=>{if(res.ok||res.type==='opaque'){const copia=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,copia)))}return res};
e.respondWith(local
?fetch(r,{cache:'no-cache'}).then(guarda).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('index.html')))
:caches.match(r).then(x=>x||fetch(r).then(guarda)))});
