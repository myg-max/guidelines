/* Fixed topic-button slots: a topic with no content yet still shows its
   Key points and Revision card slots, greyed out and not tappable, so the row
   never collapses and never looks broken. */
(function(){
'use strict';
var CSS=[
 '#list .card .rcrow.soonrow{background:#f4f8fb;border-left:4px solid #d6e2ea}',
 '#list .card .rcrow.soonrow .rcb1.off{background:#e9f0f5!important;color:#93a3b0!important;border:1px solid #d7e1e8!important;cursor:default!important;box-shadow:none!important}',
 '#list .card .rcrow.soonrow .rcb1.off:active{transform:none}'
].join('');
function css(){if(document.getElementById('slotsCss'))return;var s=document.createElement('style');s.id='slotsCss';s.textContent=CSS;document.head.appendChild(s)}
function fill(){
 var list=document.getElementById('list');if(!list)return;
 var cards=list.querySelectorAll('.card'),i;
 for(i=0;i<cards.length;i++){
  var c=cards[i];
  if(!c.querySelector('.sum.soon'))continue;
  if(c.querySelector('.rcrow.soonrow'))continue;
  if(c.querySelector('details.sum:not(.soon)'))continue;   /* has real key points */
  css();
  var row=document.createElement('div');row.className='rcrow soonrow';
  ['Key points','Revision card'].forEach(function(t){
   var b=document.createElement('button');
   b.type='button';b.className='rcb1 off';b.textContent=t;
   b.disabled=true;b.setAttribute('aria-disabled','true');
   b.tabIndex=-1;
   b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation()});
   row.appendChild(b);
  });
  /* if the row already exists with blank slots, label them instead of adding a row */
  var existing=c.querySelectorAll('.rcrow button');
  if(existing.length){
   for(var k=0;k<existing.length&&k<2;k++){
    var b2=existing[k];
    if((b2.textContent||'').trim()===''){
     b2.textContent=(k===0?'Key points':'Revision card');
     b2.classList.add('off');b2.disabled=true;b2.setAttribute('aria-disabled','true');
    }
   }
   continue;
  }
  var soon=c.querySelector('.sum.soon');
  if(soon&&soon.parentNode===c)c.insertBefore(row,soon);else c.appendChild(row);
 }
}
function run(){try{fill()}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
if(window.MutationObserver){var mo=new MutationObserver(function(){run()});mo.observe(document.body,{childList:true,subtree:true})}
setInterval(run,2000);
})();
