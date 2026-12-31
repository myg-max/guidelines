/* Topic button row: fixed slots with no phantom position, bigger buttons that
   fit the row at phone width, and the combined revision+listen button labelled
   for what it carries. */
(function(){
'use strict';
var CSS=[
 '#list .fc-trow{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:5px!important}',
 '@media(min-width:560px){#list .fc-trow{grid-template-columns:repeat(6,minmax(0,1fr))!important}}',
 '#list .fc-trow>*{min-width:0!important;width:100%!important;box-sizing:border-box!important;justify-content:center!important}',
 '#list .fc-trow .fc-chip{font-size:10.5px!important;line-height:1.15!important;padding:5px 4px!important;min-height:30px!important;height:auto!important;border-radius:8px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}',
 '#list .fc-trow .fc-chip svg{width:12px!important;height:12px!important;flex:none}',
 '#list .fc-trow .fc-empty{visibility:hidden!important}'
].join('');
function css(){
 if(document.getElementById('slots2Css'))return;
 var s=document.createElement('style');s.id='slots2Css';s.textContent=CSS;(document.head||document.documentElement).appendChild(s);
}
function fix(){
 var rows=document.querySelectorAll('#list .fc-trow'),i,j;
 for(i=0;i<rows.length;i++){
  var row=rows[i],kids=row.children;
  for(j=0;j<kids.length;j++){
   var k=kids[j];
   if(!k.classList.contains('fc-empty'))k.setAttribute('data-fc-slot',String(j+1));
   var lab=k.querySelector?k.querySelector('span.fc-lab'):null;
   if(lab&&/^Revision$/i.test((lab.textContent||'').trim())&&k.getAttribute('data-rc-combined')==='1')lab.textContent='Revision & listening';
  }
 }
}
function run(){try{css();fix()}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
var list=document.getElementById('list');
if(list&&window.MutationObserver)new MutationObserver(function(){setTimeout(run,150)}).observe(list,{childList:true,subtree:true});
[600,2000,5000].forEach(function(t){setTimeout(run,t)});
setInterval(run,3000);
})();
