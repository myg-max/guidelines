const PAGE='/guidelines/14-og-calculators.html', SCOPE=PAGE, VERSION='myog-calculator-assets-v3';
const ASSETS=[PAGE,'/guidelines/1-calc-release-v2-content.html','/guidelines/7-calc-release-v2-gate.js','/guidelines/gl-brand.js?v=br10','/guidelines/gl-endfb.js','/guidelines/watermark.js','/guidelines/calc-release-v2-public.webmanifest','/guidelines/2-calc-release-v2-192.png','/guidelines/8-calc-release-v2-512.png','/guidelines/flow/flow-manifest.js','/guidelines/flow/flow-charts.js'];
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{
 const src=e.source?.url&&new URL(e.source.url);if(!src||src.origin!==self.location.origin||src.pathname!==SCOPE)return;
 if(e.data?.type==='myog-calc-clear'){e.waitUntil(caches.delete(VERSION));return;}
 if(e.data?.type!=='myog-calc-cache')return;
 e.waitUntil((async()=>{
  const c=await caches.open(VERSION);
  try{await c.addAll(ASSETS.slice(0,3).map(u=>new Request(u,{cache:'reload'})));e.source.postMessage({type:'myog-calc-ready'});}catch(_){const ready=await c.match(PAGE)&&await c.match(ASSETS[1])&&await c.match(ASSETS[2]);e.source.postMessage({type:ready?'myog-calc-ready':'myog-calc-unavailable'});return;}
  await Promise.allSettled(ASSETS.slice(3).map(u=>c.add(new Request(u,{cache:'reload'}))));
 })());
});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==self.location.origin)return;
 const canonical=e.request.mode==='navigate'&&u.pathname===PAGE?PAGE:(ASSETS.includes(u.pathname+u.search)?u.pathname+u.search:null);if(!canonical)return;
 e.respondWith((async()=>{try{return await fetch(e.request)}catch(err){const r=await (await caches.open(VERSION)).match(canonical);if(r)return r;throw err}})());
});
