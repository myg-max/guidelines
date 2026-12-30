/* Topic PDF buttons are off until the layout is agreed with the owner.
   This removes the standalone PDF chips and hides the raw PDF links inside the
   series boxes, so nothing on a card opens a PDF that the app cannot show.
   "Read the series" stays in place. To turn a PDF control back on, remove this
   file from index.html. */
(function(){
"use strict";
function strip(){
 var i,all;
 all=document.querySelectorAll('.pdfb');
 for(i=0;i<all.length;i++)all[i].parentNode&&all[i].parentNode.removeChild(all[i]);
 all=document.querySelectorAll('.card a.mp,.card a.hp');
 for(i=0;i<all.length;i++){
  var a=all[i],href=a.getAttribute('href')||'';
  if(/\.pdf($|\?)/i.test(href)){a.style.display='none';a.setAttribute('aria-hidden','true');}
 }
}
function start(){
 strip();
 try{new MutationObserver(strip).observe(document.body,{childList:true,subtree:true})}catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
