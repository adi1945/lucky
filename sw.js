// jaringan dulu supaya update langsung tampil; cache hanya cadangan saat offline
const C='ls-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;
 if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 e.respondWith(fetch(q).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r})
  .catch(()=>caches.match(q,{ignoreSearch:true})))});
