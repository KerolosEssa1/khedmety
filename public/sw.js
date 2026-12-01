/* Service worker. Same-origin files are fetched network-first (edits always show) with the cache as fallback.
   Bump VERSION whenever you deploy new assets so phones drop the old cache. */
const VERSION='v3';
const CORE=[
 "/",
 "/admin",
 "/admin.webmanifest",
 "/assets/css/admin/components.css",
 "/assets/css/admin/core.css",
 "/assets/css/youth/core.css",
 "/assets/css/youth/onboarding.css",
 "/assets/css/youth/screens.css",
 "/assets/css/youth/themes.css",
 "/assets/img/logo-192.webp",
 "/assets/img/logo-480.webp",
 "/assets/img/pattern-lattice.svg",
 "/assets/img/pattern-petrol-admin.svg",
 "/assets/img/pattern-petrol.svg",
 "/assets/img/pattern-splash.svg",
 "/assets/img/scene-qiyama.svg",
 "/assets/js/admin/core.js",
 "/assets/js/admin/data.js",
 "/assets/js/admin/export.js",
 "/assets/js/admin/screens/administration.js",
 "/assets/js/admin/screens/attendance.js",
 "/assets/js/admin/screens/content.js",
 "/assets/js/admin/screens/dashboard.js",
 "/assets/js/admin/screens/followup.js",
 "/assets/js/admin/screens/people.js",
 "/assets/js/admin/screens/requests.js",
 "/assets/js/shared/pwa.js",
 "/assets/js/youth/core.js",
 "/assets/js/youth/data.js",
 "/assets/js/youth/main.js",
 "/assets/js/youth/onboarding.js",
 "/assets/js/youth/screens/chapter.js",
 "/assets/js/youth/screens/home.js",
 "/assets/js/youth/screens/posts.js",
 "/assets/js/youth/screens/shop.js",
 "/icons/apple-touch-icon.png",
 "/icons/favicon-32.png",
 "/icons/icon-192.png",
 "/icons/icon-512.png",
 "/icons/icon-maskable-512.png",
 "/manifest.webmanifest"
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
function save(r,res){if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}return res}
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  if(new URL(r.url).origin===location.origin){
    e.respondWith(fetch(r).then(res=>save(r,res)).catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match('/'):Response.error()))));
  }else{
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>save(r,res))));
  }
});
