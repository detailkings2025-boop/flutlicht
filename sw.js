// App-Betrieb: immer zuerst die neueste Fassung aus dem Netz, der Speicher springt nur ohne Verbindung ein.
// So haben alle Handys in einer Runde denselben Stand.
const N='flutlicht-2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(x=>x.startsWith('flutlicht-')&&x!==N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 // Lieder streamt der Browser selbst, sonst wäre der Speicher voll und das iPhone spielt sie nicht ab
 if(u.pathname.includes('/lieder/'))return;
 // no-cache: beim Server nachfragen, damit nach einem Update nie alte und neue Dateien gemischt laufen
 e.respondWith(fetch(r,/\.(js|css|html)$|\/$/.test(u.pathname)?{cache:'no-cache'}:{}).then(a=>{if(a.ok&&a.status===200){const k=a.clone();e.waitUntil(caches.open(N).then(c=>c.put(u.origin+u.pathname,k)))}return a}).catch(()=>caches.match(r,{ignoreSearch:true}).then(a=>a||(r.mode==='navigate'?caches.match('./',{ignoreSearch:true}):Response.error()))))});
