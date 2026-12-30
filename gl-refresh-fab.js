/* Compact Add-to-home-screen strip: caption + Install stay together, Refresh sits to
   their right as a matching red button. Drives the app's own refresh handler. */
(function(){
'use strict';
var CSS=[
 '.myg-install-tip{padding:4px 7px!important;border-radius:9px!important;gap:6px!important;margin:6px 8px!important}',
 '.myg-install-tip strong{font-size:12px!important;line-height:1.15!important}',
 '.myg-install-tip small{font-size:10px!important;line-height:1.15!important;margin-top:1px!important}',
 '.myg-install-tip button.myg-install-action,#refreshFab{min-height:28px!important;height:28px!important;padding:0 9px!important;font-size:11.5px!important;border-radius:7px!important;line-height:26px!important}',
 '#refreshFab{background:#C62828!important;border:1px solid #8E1F1F!important;color:#fff!important;font-weight:700!important;cursor:pointer;flex:none;white-space:nowrap;margin:0 0 0 2px!important}'
].join('');
function css(){if(document.getElementById('rfCss'))return;var s=document.createElement('style');s.id='rfCss';s.textContent=CSS;document.head.appendChild(s)}
function make(){var b=document.createElement('button');b.id='refreshFab';b.type='button';b.setAttribute('aria-label','Refresh the guideline list');b.textContent='Refresh';return b}
function place(){
 var inst=document.querySelector('.myg-install-action');
 if(!inst||!inst.parentNode)return;
 css();
 var b=document.getElementById('refreshFab')||make();
 if(b.previousElementSibling!==inst||b.parentNode!==inst.parentNode)inst.parentNode.insertBefore(b,inst.nextSibling);
 if(!b.__wired){b.__wired=1;b.addEventListener('click',function(){
  var real=document.getElementById('refresh');
  if(real){real.click();b.textContent='Refreshing\u2026';setTimeout(function(){b.textContent='Refresh'},4000)}
 })}
}
function run(){try{place()}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
if(window.MutationObserver){var mo=new MutationObserver(function(){try{place()}catch(e){}});mo.observe(document.body,{childList:true,subtree:true})}
var row=document.getElementById('refreshrow');if(row)row.style.display='none';
})();
