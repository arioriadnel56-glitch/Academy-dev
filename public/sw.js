// Réseau d'abord ; le cache sert de secours hors connexion. Les données (/api) ne sont jamais mises en cache.
const CACHE='cma-v15';
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(k=>k.put(e.request,c))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
