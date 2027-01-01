/* Hysteroscopy card: three buttons only (Key points, Revision cards, Cards).
   The Clinical Pearl pane is removed. No view-only PDF link on the card (owner, 1 Jan 2027). */
(function(){
'use strict';
function fix(){
 var cards=document.querySelectorAll('article.k-hys');
 for(var i=0;i<cards.length;i++){
  var card=cards[i];
  var btn=card.querySelector('[data-hys-open="pearl"]');
  if(btn){btn.parentNode.removeChild(btn)}
  var det=card.querySelector('#hys-pearl');
  if(det&&det.parentNode)det.parentNode.removeChild(det);
 }
}
function run(){try{fix()}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
if(window.MutationObserver){var l=document.getElementById('list')||document.body;if(l&&!l.__lapbtn){var mo=new MutationObserver(run);mo.observe(l,{childList:true,subtree:true});l.__lapbtn=1}}
})();
