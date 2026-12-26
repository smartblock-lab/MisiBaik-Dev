/* MisiBaik PWA shell cache. NO student, guardian, RPC, PIN, session or voucher data in Cache Storage. */
const CACHE_PREFIX='misibaik-shell:'+self.registration.scope+':';
const CACHE=CACHE_PREFIX+'6.2.2.2';
const ASSETS=['./','./index.html','./phase5.css?v=6.2.2.2','./mobile.css?v=6.2.2.2','./app.js?v=6.2.2.2','./report.js?v=6.2.2.2','./select-ui.js?v=6.2.2.2','./pwa.js?v=6.2.2.2','./api-config.js?v=6.2.2.2','./api-client.js?v=6.2.2.2','./manifest.webmanifest?v=6.2.2.2','./assets/logo-misibaik.svg','./assets/musa-salam.webp','./assets/girl.webp','./assets/tring.mp3','./assets/icon-192.png','./assets/icon-512.png','./assets/icon-maskable-512.png'];
const ALLOWED=new Set(ASSETS.map(a=>new URL(a,self.registration.scope).href));
const LAZY_PDF=new URL('./vendor/pdf-lib.bundle.js?v=6.2.2.2',self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(a=>new Request(new URL(a,self.registration.scope),{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys())if((key.startsWith(CACHE_PREFIX)||key.startsWith('muki-demo:'+self.registration.scope+':'))&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method==='GET'&&r.url===LAZY_PDF){e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok)try{await c.put(r,res.clone())}catch{}return res}));return;}
 if(r.method!=='GET'||!ALLOWED.has(r.url))return; // API requests always bypass service worker
 if(r.mode==='navigate'){e.respondWith(fetch(r).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))));return}
 e.respondWith(caches.open(CACHE).then(async c=>(await c.match(r))||fetch(r)));
});
