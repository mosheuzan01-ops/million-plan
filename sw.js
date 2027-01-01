const V='mp-v11-1';
const CORE=['./','index.html','manifest.webmanifest','favicon.png','apple-touch-icon.png','assets/coin.webp','assets/coin-64.png','assets/ic-goal.png','assets/ic-income.png','assets/ic-paths.png','assets/ic-passive.png',
 'assets/fonts/heebo-hebrew.woff2','assets/fonts/heebo-math.woff2','assets/fonts/heebo-symbols.woff2','assets/fonts/heebo-latin-ext.woff2','assets/fonts/heebo-latin.woff2',
 'assets/bg-home-dark.webp','assets/bg-home-light.webp','assets/bg-ideas-dark.webp','assets/bg-ideas-light.webp','assets/bg-projects-dark.webp','assets/bg-projects-light.webp','assets/bg-plan-dark.webp','assets/bg-plan-light.webp','assets/bg-learn-dark.webp','assets/bg-learn-light.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin&&r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));return}
 if(u.origin===location.origin){e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res}).catch(()=>hit);return hit||net}))}});
