/* Topic button row: fixed slots with no phantom position, bigger buttons that
   fit at phone width, the combined revision+listen button labelled for what it
   carries, and the Card button in its own slot rather than on a line of its own. */
(function(){
'use strict';
var BASE='/guidelines/';
var SERIES={
 'GTG 42':{t:'Shoulder dystocia - RCOG Green-top 42 (2012 vs 2026)',pre:'shoulder-dystocia-gtg42-p-',n:5,pad:1,ext:'.png'},
 'GTG 76':{t:'Thyroid in Pregnancy - Green-top 76 summary',pre:'thyroid-gtg76-p-',n:6,pad:1},
 'Laparoscopy':{t:'Laparoscopy Essentials - the full series',pre:'lap-series-p-',n:21,pad:2},
 'GTG 54a':{t:'Malaria in pregnancy - the full series',pre:'m-',n:16,pad:2},
 'GTG 54b':{t:'Malaria in pregnancy - the full series',pre:'m-',n:16,pad:2},
 'Hysteroscopy':{t:'Hysteroscopy Essentials - the full series',pre:'h-',n:51,pad:2}
};
var CSS=[
 '#list .fc-trow{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:5px!important}',
 '@media(min-width:560px){#list .fc-trow{grid-template-columns:repeat(6,minmax(0,1fr))!important}}',
 '#list .fc-trow>*{min-width:0!important;width:100%!important;box-sizing:border-box!important;justify-content:center!important}',
 '#list .fc-trow .fc-chip{font-size:10.5px!important;line-height:1.15!important;padding:5px 4px!important;min-height:30px!important;height:auto!important;border-radius:8px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}',
 '#list .fc-trow .fc-chip svg{width:12px!important;height:12px!important;flex:none}',
 '#list .fc-trow .fc-empty{visibility:hidden!important}'
].join('');
var CARDIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="3" y="4.5" width="18" height="15" rx="2.2"/><circle cx="8.5" cy="10" r="1.6"/><path d="M4.5 17.5l4.8-4.3 3.4 3 2.6-2.2 4.2 3.5"/></svg>';
function pad(n,w){n=String(n);while(n.length<w)n='0'+n;return n}
function css(){
 if(document.getElementById('slots3Css'))return;
 var s=document.createElement('style');s.id='slots3Css';s.textContent=CSS;(document.head||document.documentElement).appendChild(s);
}
function close(panel){if(panel&&panel.parentNode)panel.parentNode.removeChild(panel)}
function open(card,code){
 var s=SERIES[code];if(!s)return;
 var old=card.querySelector('.pdfpanel');if(old)close(old);
 var p=document.createElement('div');p.className='pdfpanel';
 var h=document.createElement('div');h.className='ph';h.textContent=s.t+' - '+s.n+' pages';
 p.appendChild(h);
 for(var i=1;i<=s.n;i++){var im=document.createElement('img');im.loading=i<=2?'eager':'lazy';im.alt=s.t+' page '+i;im.src=BASE+s.pre+pad(i,s.pad)+(s.ext||'.jpg');p.appendChild(im)}
 var row=card.querySelector('.fc-trow');
 if(row&&row.nextSibling)row.parentNode.insertBefore(p,row.nextSibling);else card.appendChild(p);
 var b=card.querySelector('.pdfb');if(b)b.classList.add('on');
}
function ensureCard(card,row){
 var chip=card.querySelector('.r .b');
 var code=chip?(chip.textContent||'').trim():'';
 var s=SERIES[code];if(!s)return;
 var b=row.querySelector('.pdfb');
 if(!b){
  b=document.createElement('button');
  b.type='button';b.className='pdfb fc-chip';b.textContent='Card';
  b.title=s.t;b.setAttribute('aria-label','Open '+s.t);b.setAttribute('data-k',code);
  b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();
   var c=this.closest('.card');
   if(c.querySelector('.pdfpanel'))close(c.querySelector('.pdfpanel'));
   else open(c,this.getAttribute('data-k'));
  });
  row.appendChild(b);
 }
 if(b.getAttribute('data-k')!==code)b.setAttribute('data-k',code);
}
function fix(){
 css();
 var cards=document.querySelectorAll('#list .card'),i;
 for(i=0;i<cards.length;i++){
  var card=cards[i],row=card.querySelector('.fc-trow');
  if(!row)continue;
  ensureCard(card,row);
  var kids=row.children,j;
  for(j=0;j<kids.length;j++){
   var k=kids[j];
   if(!k.classList.contains('fc-empty'))k.setAttribute('data-fc-slot',String(j+1));
   var lab=k.querySelector?k.querySelector('span.fc-lab'):null;
   if(lab&&/^Revision$/i.test((lab.textContent||'').trim())&&k.getAttribute('data-rc-combined')==='1')lab.textContent='Revision & listening';
  }
 }
}
function run(){try{fix()}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
var list=document.getElementById('list');
if(list&&window.MutationObserver)new MutationObserver(function(){setTimeout(run,150)}).observe(list,{childList:true,subtree:true});
[600,2000,5000].forEach(function(t){setTimeout(run,t)});
setInterval(run,3000);
})();
