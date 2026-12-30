/* Compact red Refresh button, placed in the "Add to home screen" strip just left of
   Install so it adds no extra row. Falls back to the header line if that strip is
   not on screen. Drives the app's own refresh handler. */
(function(){
'use strict';
function make(){
 var b=document.createElement('button');
 b.id='refreshFab';b.type='button';b.setAttribute('aria-label','Refresh the guideline list');
 b.innerHTML='<span aria-hidden="true">\u21bb</span> Refresh';
 b.style.cssText='display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border:1px solid #8E1F1F;border-radius:12px;background:#C62828;color:#fff;font:700 10.5px/1 system-ui,sans-serif;box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:pointer;flex:none;margin:0 6px 0 2px;white-space:nowrap';
 b.addEventListener('click',function(){
  var real=document.getElementById('refresh');
  if(real){real.click();b.innerHTML='\u21bb Refreshing\u2026';setTimeout(function(){b.innerHTML='\u21bb Refresh'},4000)}
 });
 return b;
}
function place(){
 var b=document.getElementById('refreshFab')||make();
 var inst=document.querySelector('.myg-install-action');
 if(inst&&inst.parentNode){if(b.nextElementSibling!==inst||b.parentNode!==inst.parentNode)inst.parentNode.insertBefore(b,inst);return}
 var q=document.getElementById('q');
 if(q&&q.parentNode&&!document.getElementById('refreshrow2')){
  var wrap=document.createElement('div');wrap.id='refreshrow2';
  wrap.style.cssText='display:flex;justify-content:flex-end;margin:2px 2px 0';
  wrap.appendChild(b);q.parentNode.insertBefore(wrap,q);
 }
}
function run(){try{place()}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
if(window.MutationObserver){var mo=new MutationObserver(function(){try{place()}catch(e){}});mo.observe(document.body,{childList:true,subtree:true})}
var row=document.getElementById('refreshrow');if(row)row.style.display='none';
})();
