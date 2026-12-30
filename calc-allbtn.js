/* Calculators: the "All calculators" back link reads as a proper button.
   Styles the back control inside a calculator view and swaps the bare chevron
   character for the app's own chevron icon. Re-applies when the app swaps views. */
(function(){
'use strict';
var CSS=[
 '#tool .back{display:inline-flex!important;align-items:center;gap:7px;background:#0d645c!important;color:#fff!important;'+
 'border:1px solid #0d645c!important;border-radius:999px!important;padding:9px 16px 9px 13px!important;margin:8px 0 12px!important;'+
 'font:700 14px/1 system-ui,-apple-system,sans-serif!important;text-decoration:none!important;box-shadow:0 1px 3px rgba(13,100,92,.28)!important;'+
 '-webkit-tap-highlight-color:transparent}',
 '#tool .back:active{transform:translateY(1px);box-shadow:none!important}',
 '#tool .back svg{width:15px;height:15px;flex:none;stroke:currentColor;fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}',
 'html[dir="rtl"] #tool .back svg{transform:scaleX(-1)}'
].join('');

function css(){
 if(document.getElementById('calcAllBtnCss'))return;
 var s=document.createElement('style');s.id='calcAllBtnCss';s.textContent=CSS;(document.head||document.documentElement).appendChild(s);
}
function fix(){
 var links=document.querySelectorAll('#tool .back'),i;
 for(i=0;i<links.length;i++){
  var a=links[i];
  if(a.getAttribute('data-allbtn')==='1')continue;
  a.setAttribute('data-allbtn','1');
  for(var n=0;n<a.childNodes.length;n++){
   var nd=a.childNodes[n];
   if(nd.nodeType===3&&nd.nodeValue.replace(/[\s\u2039\u203a\u00ab\u00bb<]/g,'')===''){
    a.removeChild(nd);n--;
   }
  }
  var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  var p=document.createElementNS('http://www.w3.org/2000/svg','path');
  p.setAttribute('d','M15 5 8 12l7 7');
  svg.appendChild(p);
  a.insertBefore(svg,a.firstChild);
 }
}
function run(){try{css();fix()}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
setInterval(run,1200);
if(window.MutationObserver&&document.documentElement)new MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true});
})();
