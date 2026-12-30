/* Red Refresh button beside Install in the Add-to-home-screen strip: same size and
   shape as Install, to its right. Drives the app's own refresh handler. */
(function(){
'use strict';
function make(){
 var b=document.createElement('button');
 b.id='refreshFab';b.type='button';b.setAttribute('aria-label','Refresh the guideline list');
 b.textContent='Refresh';
 return b;
}
function matchStyle(b,inst){
 var cs=getComputedStyle(inst);
 b.style.cssText='margin:0 0 0 8px;padding:'+cs.padding+';border-radius:'+cs.borderRadius+';font:'+cs.fontWeight+' '+cs.fontSize+'/'+cs.lineHeight+' '+cs.fontFamily+';min-height:'+cs.minHeight+';min-width:'+cs.minWidth+';box-sizing:'+cs.boxSizing+';cursor:pointer;flex:none;white-space:nowrap;background:#C62828;border:1px solid #8E1F1F;color:#fff';
}
function place(){
 var inst=document.querySelector('.myg-install-action');
 if(!inst||!inst.parentNode)return;
 var b=document.getElementById('refreshFab')||make();
 if(b.previousElementSibling!==inst||b.parentNode!==inst.parentNode){
  inst.parentNode.insertBefore(b,inst.nextSibling);
  matchStyle(b,inst);
  if(!b.__wired){b.__wired=1;b.addEventListener('click',function(){
   var real=document.getElementById('refresh');
   if(real){real.click();b.textContent='Refreshing\u2026';setTimeout(function(){b.textContent='Refresh'},4000)}
  })}
 }
}
function run(){try{place()}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
if(window.MutationObserver){var mo=new MutationObserver(function(){try{place()}catch(e){}});mo.observe(document.body,{childList:true,subtree:true})}
var row=document.getElementById('refreshrow');if(row)row.style.display='none';
})();
