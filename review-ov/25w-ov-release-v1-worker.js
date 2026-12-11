const PAGE='/guidelines/review-ov/25-mrcog-part3-osce-and-viva.html', SCOPE=PAGE, VERSION='myog-ov-review-assets-v1';
const ASSETS=[PAGE,'/guidelines/review-ov/25a-ov-release-v1-content.html','/guidelines/review-ov/25g-ov-release-v1-gate.js','/guidelines/watermark.js','/guidelines/review-ov/25m-ov-release-v1-public.webmanifest','/guidelines/review-ov/25h-ov-release-v1-192.png','/guidelines/review-ov/25i-ov-release-v1-512.png','/guidelines/review-ov/25d-osce-audio.js','/guidelines/review-ov/25d-osce-data1.js','/guidelines/review-ov/25d-osce-data2.js','/guidelines/review-ov/25d-osce-data3.js','/guidelines/review-ov/25d-osce-data4.js','/guidelines/review-ov/25d-osce-data5.js','/guidelines/review-ov/25d-osce-data6.js','/guidelines/review-ov/25d-osce-hard.js','/guidelines/review-ov/25d-osce-add1.js','/guidelines/review-ov/25d-osce-add2.js','/guidelines/review-ov/25d-viva-bank.js'];
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{
 const src=e.source?.url&&new URL(e.source.url);if(!src||src.origin!==self.location.origin||src.pathname!==SCOPE)return;
 if(e.data?.type==='myog-ov-clear'){e.waitUntil(caches.delete(VERSION));return;}
 if(e.data?.type!=='myog-ov-cache')return;
 e.waitUntil((async()=>{
  const c=await caches.open(VERSION);
  try{await c.addAll(ASSETS.slice(0,3).map(u=>new Request(u,{cache:'reload'})));e.source.postMessage({type:'myog-ov-ready'});}catch(_){const ready=await c.match(PAGE)&&await c.match(ASSETS[1])&&await c.match(ASSETS[2]);e.source.postMessage({type:ready?'myog-ov-ready':'myog-ov-unavailable'});return;}
  await Promise.allSettled(ASSETS.slice(3).map(u=>c.add(new Request(u,{cache:'reload'}))));
 })());
});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==self.location.origin)return;
 const canonical=e.request.mode==='navigate'&&u.pathname===PAGE?PAGE:(ASSETS.includes(u.pathname+u.search)?u.pathname+u.search:null);if(!canonical)return;
 e.respondWith((async()=>{try{return await fetch(e.request)}catch(err){const r=await (await caches.open(VERSION)).match(canonical);if(r)return r;throw err}})());
});
