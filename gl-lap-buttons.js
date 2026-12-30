/* Hysteroscopy card: three buttons only (Key points, Revision cards, Cards).
   The Clinical Pearl pane is removed and the view-only PDF link moves into Cards. */
(function(){
'use strict';
function fix(){
 var cards=document.querySelectorAll('article.k-hys');
 for(var i=0;i<cards.length;i++){
  var card=cards[i];
  var btn=card.querySelector('[data-hys-open="pearl"]');
  if(btn){var row=btn.parentNode;btn.parentNode.removeChild(btn);if(row)row.style.gridTemplateColumns='repeat(3,minmax(0,1fr))'}
  var det=card.querySelector('#hys-pearl');
  if(det&&det.parentNode)det.parentNode.removeChild(det);
  var pane=card.querySelector('#hys-gallery .esc-panel');
  var pdf=window.HYST_CONTENT&&window.HYST_CONTENT.pdf;
  if(pane&&pdf&&!pane.querySelector('[data-lap-pdf]')){
   var box=document.createElement('div');box.className='esc-sources';box.setAttribute('data-lap-pdf','1');
   var a=document.createElement('a');a.href=pdf;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Full series PDF (view only) \u2197';
   box.appendChild(a);pane.appendChild(box);
  }
 }
}
function run(){try{fix()}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
if(window.MutationObserver){var l=document.getElementById('list')||document.body;if(l&&!l.__lapbtn){var mo=new MutationObserver(run);mo.observe(l,{childList:true,subtree:true});l.__lapbtn=1}}
})();
