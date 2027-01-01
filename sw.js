// Service worker ADBEF : permet d'ouvrir l'application sans connexion (lecture des dernières données).
const CACHE='adbef-v1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  const ok=u.origin===location.origin||u.hostname==='www.gstatic.com';
  if(!ok)return;
  e.respondWith(fetch(r).then(res=>{if(res&&res.status===200){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html')||caches.match('./'))));
});
