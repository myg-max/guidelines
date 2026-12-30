/* One Key points control per topic card. A card can end up with a second
   "Key points" affordance outside the fixed button row (a stale cached
   renderer or stylesheet). This keeps the row button and hides the others. */
(function(){
'use strict';
function label(el){return (el.textContent||'').replace(/\s+/g,' ').trim()}
function dedupe(root){
 var cards=(root||document).querySelectorAll('.esc-topic, .card');
 for(var i=0;i<cards.length;i++){
  var card=cards[i], keep=null, el, all=card.querySelectorAll('button,summary,[role="button"]'), j;
  for(j=0;j<all.length;j++){el=all[j];if(label(el)==='Key points'&&el.closest('.esc-actions')){keep=el;break}}
  if(!keep)continue;
  for(j=0;j<all.length;j++){el=all[j];if(el!==keep&&label(el)==='Key points')el.style.display='none'}
 }
}
function run(){try{dedupe(document)}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
if(window.MutationObserver){var l=document.getElementById('list')||document.body;if(l&&!l.__kpd){var mo=new MutationObserver(run);mo.observe(l,{childList:true,subtree:true});l.__kpd=1}}
document.addEventListener('toggle',run,true);
document.addEventListener('click',run,true);
})();
