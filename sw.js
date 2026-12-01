const V='pharm-v4',SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>{
   const n=fetch(r).then(res=>{if(res&&res.ok){const k=res.clone();caches.open(V).then(c=>c.put(r,k))}return res}).catch(()=>h);
   return h||n.then(x=>x||caches.match('index.html'));
  }));
 }else if(/(^|\.)(googleapis|gstatic)\.com$/.test(u.hostname)){
  e.respondWith(caches.open(V).then(c=>c.match(r).then(h=>{
   const n=fetch(r).then(res=>{c.put(r,res.clone());return res}).catch(()=>h);
   return h||n;
  })));
 }
});
