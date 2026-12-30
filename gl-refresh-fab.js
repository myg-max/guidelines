/* Compact red Refresh button in its own line under the title, in normal page flow
   so it never covers content. It drives the app's own refresh handler. */
(function(){
'use strict';
function build(){
 if(document.getElementById('refreshFab'))return;
 var wrap=document.createElement('div');
 wrap.id='refreshrow2';
 wrap.style.cssText='display:flex;justify-content:flex-end;margin:2px 2px 0';
 var b=document.createElement('button');
 b.id='refreshFab';b.type='button';b.setAttribute('aria-label','Refresh the guideline list');
 b.innerHTML='<span aria-hidden="true">\u21bb</span> Refresh';
 b.style.cssText='display:inline-flex;align-items:center;gap:5px;padding:5px 11px;border:1px solid #8E1F1F;border-radius:14px;background:#C62828;color:#fff;font:700 11.5px/1 system-ui,sans-serif;box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:pointer';
 b.addEventListener('click',function(){
  var real=document.getElementById('refresh');
  if(real){real.click();b.innerHTML='\u21bb Refreshing\u2026';setTimeout(function(){b.innerHTML='\u21bb Refresh'},4000)}
 });
 wrap.appendChild(b);
 var q=document.getElementById('q');
 if(q&&q.parentNode)q.parentNode.insertBefore(wrap,q);else document.body.insertBefore(wrap,document.body.firstChild);
 var row=document.getElementById('refreshrow');
 if(row)row.style.display='none';
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
