// Keeps RepTrack working offline. Bump the version when you upload a new index.html.
const C='reptrack-v29';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./body-male.glb','./body-female.glb','./figure.png','./figure-id.png','./muscle-demo.bin'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy));return r})
    .catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
});
