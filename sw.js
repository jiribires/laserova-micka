/* Offline režim Laserové Micky.
   S internetem má přednost síť (vždy nejnovější verze, která se zároveň uloží),
   bez internetu se použije uložená kopie. Písma Google Fonts se uloží hned při instalaci. */
const C='micka',FONT='https://fonts.googleapis.com/css2?family=Rubik:wght@500;800&family=Shrikhand&display=swap';
self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c=>Promise.all([
    ...['./','index.html','apple-touch-icon.png'].map(u=>c.add(u).catch(()=>{})),
    fetch(FONT).then(r=>{c.put(FONT,r.clone());return r.text()})
      .then(t=>Promise.all((t.match(/https:[^)]+/g)||[]).map(u=>c.add(u))))
      .catch(()=>{})
  ])));
});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(
    fetch(e.request).then(r=>{
      if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}
      return r;
    }).catch(()=>caches.match(e.request,{ignoreVary:true}).then(r=>r||Response.error()))
  );
});
