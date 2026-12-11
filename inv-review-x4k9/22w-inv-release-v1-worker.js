const PAGE='/guidelines/inv-review-x4k9/22-og-investigations.html', SCOPE=PAGE, VERSION='myog-investigations-assets-v1';
const ASSETS=[PAGE,'/guidelines/inv-review-x4k9/22a-inv-release-v1-content.html','/guidelines/inv-review-x4k9/22g-inv-release-v1-gate.js','/guidelines/watermark.js','/guidelines/inv-review-x4k9/22m-inv-release-v1-public.webmanifest','/guidelines/inv-review-x4k9/22h-inv-release-v1-192.png','/guidelines/inv-review-x4k9/22i-inv-release-v1-512.png','/guidelines/inv-review-x4k9/22u-inv-us-img-1.js','/guidelines/inv-review-x4k9/22u-inv-us-img-2.js','/guidelines/inv-review-x4k9/22u-inv-us-img-3.js','/guidelines/inv-review-x4k9/22u-inv-us-img-4.js','/guidelines/inv-review-x4k9/22u-inv-us-img-5.js','/guidelines/inv-review-x4k9/22u-inv-us-img-6.js'];
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{
 const src=e.source?.url&&new URL(e.source.url);if(!src||src.origin!==self.location.origin||src.pathname!==SCOPE)return;
 if(e.data?.type==='myog-inv-clear'){e.waitUntil(caches.delete(VERSION));return;}
 if(e.data?.type!=='myog-inv-cache')return;
 e.waitUntil((async()=>{
  const c=await caches.open(VERSION);
  try{await c.addAll(ASSETS.slice(0,3).map(u=>new Request(u,{cache:'reload'})));e.source.postMessage({type:'myog-inv-ready'});}catch(_){const ready=await c.match(PAGE)&&await c.match(ASSETS[1])&&await c.match(ASSETS[2]);e.source.postMessage({type:ready?'myog-inv-ready':'myog-inv-unavailable'});return;}
  await Promise.allSettled(ASSETS.slice(3).map(u=>c.add(new Request(u,{cache:'reload'}))));
 })());
});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==self.location.origin)return;
 const canonical=e.request.mode==='navigate'&&u.pathname===PAGE?PAGE:(ASSETS.includes(u.pathname+u.search)?u.pathname+u.search:null);if(!canonical)return;
 e.respondWith((async()=>{try{return await fetch(e.request)}catch(err){const r=await (await caches.open(VERSION)).match(canonical);if(r)return r;throw err}})());
});
