const C='godinata-v7';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))));self.clients.claim()});
const put=(req,r)=>{if(r.ok||r.type==='opaque'){const cp=r.clone();caches.open(C).then(c=>c.put(req,cp))}return r};
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;
  const u=new URL(q.url),root=new URL(self.registration.scope).pathname;
  // „Годината“ кешира само своите файлове; всичко в подпапки (викторини, презентации) отива направо в мрежата
  if(u.origin!==location.origin||u.pathname.slice(root.length).includes('/'))return;
  if(q.mode==='navigate'){ // страницата: първо от мрежата, за да идват обновленията
    e.respondWith(fetch(q.url,{cache:'no-store',credentials:'same-origin'}).then(r=>put(q,r)).catch(()=>caches.match(q).then(h=>h||caches.match('index.html'))));return;
  }
  e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>put(q,r))));
});
