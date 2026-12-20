const C='godinata-v6';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))));self.clients.claim()});
const put=(req,r)=>{if(r.ok||r.type==='opaque'){const cp=r.clone();caches.open(C).then(c=>c.put(req,cp))}return r};
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;
  {const pn=new URL(q.url).pathname;if(pn.includes('/viktorina/')||pn.includes('/nervna/'))return;} // викторината не минава през кеша на „Годината“
  if(q.mode==='navigate'){ // страницата: първо от мрежата, за да идват обновленията
    e.respondWith(fetch(q,{cache:'no-store'}).then(r=>put(q,r)).catch(()=>caches.match(q).then(h=>h||caches.match('index.html'))));return;
  }
  e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>put(q,r))));
});
