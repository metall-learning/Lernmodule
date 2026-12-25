/* Service Worker: macht die Lernmodule offline nutzbar */
const CACHE='lernmodule-202612250115';
const PRECACHE=["./", "./app/", "./deutsch/", "./ethik/", "./fachpraxis/", "./impressum/", "./info/", "./lernstand/", "./lesen/", "./lf1/", "./lf2/", "./lf3/", "./lf4/", "./pug/", "./tabellenbuch/", "./tz/", "./theme.css", "./nav.js", "./tb.js", "./hm.js", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png", "./icons/apple-touch-icon.png", "./icons/favicon-48.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(PRECACHE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('lernmodule-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){
  // Seiten: zuerst Netz (aktuell), offline aus dem Speicher
  e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./'))));
  return;
 }
 // Dateien: sofort aus dem Speicher, im Hintergrund aktualisieren
 e.respondWith(caches.match(r).then(m=>{const f=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res}).catch(()=>m);return m||f}));
});
