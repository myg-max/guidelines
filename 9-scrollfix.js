/* Part 2: start at the bank header, and align only explicit question navigation. */
(function(){
'use strict';
var orig=window.scrollTo.bind(window), entered=false;
function get(id){return document.getElementById(id)}
function shown(el){return el&&el.getClientRects().length>0}
function top(){orig({top:0,behavior:'instant'})}
function align(el,offset){
 if(!shown(el)||get('glgate'))return;
 orig({top:Math.max(0,window.scrollY+el.getBoundingClientRect().top-(offset||8)),behavior:'instant'});
}
// The gate mounts first and removes its overlay when the bank is ready. Only
// reset the initial entry, not later account refreshes during a session.
function onEntry(){
 if(entered||get('glgate')||!get('qbacct'))return;
 entered=true;watch.disconnect();top();
}
var watch=new MutationObserver(onEntry);
watch.observe(document.body,{childList:true,subtree:true});onEntry();
// The bank has already rendered by the time these clicks reach the document.
// This leaves tab navigation, scrolling, favourites and summary controls alone.
document.addEventListener('click',function(e){
 var target=e.target.closest&&e.target.closest('button');if(!target)return;
 var id=target.id,el=null,offset=8;
 if(id==='nextBtn')el=get('quizCard');
 else if(id==='finishBtn')el=get('resultsCard');
 else if(id==='emqNextBtn')el=shown(get('emqResults'))?get('emqResults'):get('emqStemMeta');
 else if(id==='mkNext'||id==='mkPrev'||target.matches('#mockSection .mk-map button')){
  el=document.querySelector('#mockSection .mk-bar + .mk-card');
  var bar=document.querySelector('#mockSection .mk-bar');if(bar)offset=bar.getBoundingClientRect().height+8;
 }
 if(el)align(el,offset);
});
})();
