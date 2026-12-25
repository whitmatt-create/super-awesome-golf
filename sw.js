/* Keeps a copy of the game on the phone, so it can be played without a connection after the first visit.
   When there is a connection the newest version is always used, and the copy is updated. */
const NAME='super-awesome-golf-1';
const FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAME).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:'reload'})).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('super-awesome-golf-')&&n!=NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET'||u.origin!=location.origin)return;
 const page=q.mode=='navigate',key=page?'./':q,saved=()=>caches.open(NAME).then(c=>c.match(key,{ignoreVary:true}));
 /* files that never change come from the copy. The page itself comes from the network, unless that takes too long */
 if(!page)return e.respondWith(saved().then(r=>r||fetch(q)));
 const net=fetch(q).then(r=>{if(r.ok){const k=r.clone();return caches.open(NAME).then(c=>c.put(key,k)).then(()=>r)}return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(Promise.race([net,new Promise(ok=>setTimeout(ok,4000))]).catch(()=>null).then(r=>r||saved().then(c=>c||net)))});
