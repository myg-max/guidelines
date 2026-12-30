/* Always-visible red refresh button. The footer copy stays in the DOM for the
   app's own handler; this floating button drives it from anywhere on the page. */
(function(){
'use strict';
function build(){
 if(document.getElementById('refreshFab'))return;
 var b=document.createElement('button');
 b.id='refreshFab';b.type='button';b.setAttribute('aria-label','Refresh the guideline list');
 b.innerHTML='<span aria-hidden="true" style="font-size:15px;line-height:1">\u21bb</span><span>Refresh</span>';
 b.style.cssText='position:fixed;right:14px;bottom:16px;z-index:9000;display:inline-flex;align-items:center;gap:6px;padding:10px 14px;border:1px solid #8E1F1F;border-radius:22px;background:#C62828;color:#fff;font:700 13px/1 system-ui,sans-serif;box-shadow:0 3px 10px rgba(0,0,0,.28);cursor:pointer';
 b.addEventListener('click',function(){
  var real=document.getElementById('refresh');
  if(real){real.click();b.querySelector('span:last-child').textContent='Refreshing\u2026';setTimeout(function(){b.querySelector('span:last-child').textContent='Refresh'},4000)}
 });
 document.body.appendChild(b);
 var row=document.getElementById('refreshrow');
 if(row)row.style.display='none';
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
