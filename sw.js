/* My Guidelines: keep the app document fresh.
   Navigations go to the network first, so the Android WebView can never paint an
   old cached copy of the page and then flip. The last good document is kept only
   as an offline fallback. */
var MYG_SW_CACHE='myg-doc-v1';
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET'||req.mode!=='navigate')return;
  e.respondWith(
    fetch(req,{cache:'no-store'}).then(function(r){
      if(r&&r.ok){var copy=r.clone();caches.open(MYG_SW_CACHE).then(function(c){c.put(req,copy)}).catch(function(){})}
      return r;
    }).catch(function(){
      return caches.open(MYG_SW_CACHE).then(function(c){return c.match(req)}).then(function(m){
        return m||fetch(req);
      });
    })
  );
});
