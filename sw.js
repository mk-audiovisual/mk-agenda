const CACHE="mk-agenda-v2";
const ARQUIVOS=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png",
  "./audio/novo-agendamento.mp3","./audio/lembrete-20.mp3",
  "./audio/cliente-chegou.mp3","./audio/cancelamento.mp3"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQUIVOS)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||e.request.url.includes("supabase.co"))return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r;})
    .catch(()=>caches.match(e.request)));
});
