/* Topic buttons only: a true fixed five-cell row, with a small icon beside every label.
   Cell order is always: 1 Key points | 2 Revision & listening | 3 Pearl | 4 Mnemonics | 5 Card.
   A button that does not exist leaves ITS cell blank; no neighbour ever shifts.
   Every cell is the same width, every label on one line, nothing cut, icon tight to the text.
   Nothing else on the page is touched. */
(function(){
'use strict';
var GAP=0, ICON=7, ICONGAP=1, CLEAR=4, CELLS=5;
var CARDIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="3" y="4.5" width="18" height="15" rx="2.2"/><circle cx="8.5" cy="10" r="1.6"/><path d="M4.5 17.5l4.8-4.3 3.4 3 2.6-2.2 4.2 3.5"/></svg>';
var CSS=[
 '#list .card>.fc-trow{padding-inline:0!important;display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;column-gap:'+GAP+'px!important;justify-content:stretch!important;align-items:stretch!important}',
 '#list .card>.fc-trow>.fc-slot:not(.fc-chip){display:none!important}',
 '#list .card>.fc-trow>.fc-chip{font-family:Helvetica,Arial,sans-serif!important;font-weight:600!important;-webkit-text-size-adjust:none!important;text-size-adjust:none!important;width:100%!important;min-width:0!important;margin:0!important;padding:0!important;min-height:38px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:'+ICONGAP+'px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:clip!important;line-height:1.05!important;letter-spacing:-0.1px!important}',
 '#list .card>.fc-trow>.fc-chip svg{display:inline-block!important;width:'+ICON+'px!important;height:'+ICON+'px!important;flex:0 0 '+ICON+'px!important;opacity:.85!important}',
 '#list .card>.fc-trow>.fc-chip>.fc-lab{white-space:nowrap!important;overflow:visible!important;text-overflow:clip!important;display:inline-block!important;line-height:1.05!important}',
 '#list .card>.fc-trow>.fc-chip::before{inset:2px 2px!important}'
].join('');
function css(){
 if(document.getElementById('slots4Css'))return;
 var s=document.createElement('style');s.id='slots4Css';s.textContent=CSS;(document.head||document.documentElement).appendChild(s);
}
function prep(c){
 var svg=c.querySelector('svg');
 if(!svg){c.insertAdjacentHTML('afterbegin',CARDIC);svg=c.querySelector('svg');}
 var lab=c.querySelector('.fc-lab');
 if(!lab){
  lab=document.createElement('span');lab.className='fc-lab';
  var nodes=[],i;
  for(i=0;i<c.childNodes.length;i++){var n=c.childNodes[i];if(n!==svg&&n.nodeType===3&&(n.textContent||'').trim())nodes.push(n);}
  for(i=0;i<nodes.length;i++){lab.appendChild(nodes[i]);}
  if(!lab.textContent){var t=document.createTextNode((c.textContent||'').trim());lab.textContent='';lab.appendChild(t);}
  c.appendChild(lab);
 }
 return lab;
}
function slotOf(c,lab){
 var t=((lab||c).textContent||'').toLowerCase();
 if(/key\s*point/.test(t))return 1;
 if(/revision|revise/.test(t))return 2;
 if(/pearl/.test(t))return 3;
 if(/mnemonic/.test(t))return 4;
 if(/card/.test(t))return 5;
 var v=parseInt(c.getAttribute('data-fc-slot')||'',10);
 if(v===1)return 1;
 if(v===2)return 2;
 if(v===4)return 3;
 if(v===5)return 4;
 if(v===6)return 5;
 return 0;
}
function rows(){return [].slice.call(document.querySelectorAll('#list .card>.fc-trow'));}
function run(){
 try{css()}catch(e){}
 try{
  var rs=rows(),all=[],i,j;
  for(i=0;i<rs.length;i++){
   var card=rs[i].closest('.card');
   if(card){
    var own=[].slice.call(card.querySelectorAll('button,a')).filter(function(x){return !x.closest('.fc-trow') && /^(revision cards|cards)$/i.test((x.textContent||'').trim());});
    if(own.length){rs[i].style.setProperty('display','none','important');}
   }
  }
  for(i=0;i<rs.length;i++){
   if(rs[i].style.display==='none'||rs[i].clientWidth===0)continue;
   var cs=[].slice.call(rs[i].querySelectorAll('.fc-chip')),used={};
   for(j=0;j<cs.length;j++){
    var lab=prep(cs[j]);
    var s=slotOf(cs[j],lab);
    if(!s||used[s]){s=0;for(var k=1;k<=CELLS;k++){if(!used[k]){s=k;break;}}}
    used[s]=1;
    cs[j].style.setProperty('grid-column',s,'important');
    cs[j].style.setProperty('grid-row','1','important');
    cs[j].__lab=lab;
    all.push(cs[j]);
   }
  }
  if(!all.length)return;
  var rowW=0;for(i=0;i<rs.length;i++){if(rs[i].clientWidth>0){rowW=rs[i].clientWidth;break;}}
  if(!rowW)return;
  var avail=(rowW-GAP*(CELLS-1))/CELLS;
  var fs=11.5,guard=0,maxNeed=0;
  function need(c){
   var lw=(c.__lab||c).getBoundingClientRect().width;
   var hasIcon=c.querySelector('svg')?ICON+ICONGAP:0;
   return lw+hasIcon+CLEAR;
  }
  function setFs(v){for(var m=0;m<all.length;m++)all[m].style.setProperty('font-size',v+'px','important');}
  setFs(fs);
  while(guard++<50){
   maxNeed=0;
   for(i=0;i<all.length;i++){var n=need(all[i]);if(n>maxNeed)maxNeed=n;}
   if(maxNeed<=avail||fs<=6)break;
   fs-=0.25;setFs(fs);
  }
 }catch(e){}
}
function boot(){
 run();
 if(document.getElementById('list')&&window.MutationObserver){
  var t=null;
  new MutationObserver(function(){if(t)clearTimeout(t);t=setTimeout(run,150);}).observe(document.getElementById('list'),{childList:true,subtree:true});
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
[600,2000,4000].forEach(function(t){setTimeout(run,t)});
window.addEventListener('resize',function(){setTimeout(run,150)});
})();
