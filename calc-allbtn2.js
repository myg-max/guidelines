/* Calculators: the "All calculators" back link reads as a proper button.
   Light on purpose: no MutationObserver on the document, so the app's own
   re-rendering never queues work. It styles the control once, re-checks on a
   slow timer and on tap. */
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
var done=0;
function css(){
 if(document.getElementById('calcAllBtnCss'))return;
 var s=document.createElement('style');s.id='calcAllBtnCss';s.textContent=CSS;(document.head||document.documentElement).appendChild(s);
}
function fix(){
 var a=document.querySelector('#tool .back');
 if(!a)return;
 if(a.getAttribute('data-allbtn')==='1')return;
 a.setAttribute('data-allbtn','1');
 var kids=a.childNodes,i;
 for(i=kids.length-1;i>=0;i--){
  var nd=kids[i];
  if(nd.nodeType===3&&nd.nodeValue.replace(/[\s\u2039\u203a\u00ab\u00bb<]/g,'')==='')a.removeChild(nd);
 }
 var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
 var p=document.createElementNS('http://www.w3.org/2000/svg','path');
 p.setAttribute('d','M15 5 8 12l7 7');
 svg.appendChild(p);
 a.insertBefore(svg,a.firstChild);
 done=1;
}
function run(){try{css();fix()}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
setInterval(function(){if(!done)run()},2500);
document.addEventListener('click',function(){setTimeout(run,60)},true);
})();
