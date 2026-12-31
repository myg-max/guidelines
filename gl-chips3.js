/* PREVIEW ONLY - nothing loads this from index.html.
   One small "Card" button in the card's own button row. It opens the topic's
   posted pages inline, under the row. Second tap or the phone's Back closes it.
   The series box is hidden; CLINICAL PEARL is untouched. */
(function(){
"use strict";
var BASE='/guidelines/';
var SERIES={
 'GTG 76':{t:'Thyroid in Pregnancy - Green-top 76 summary',pre:'thyroid-gtg76-p-',n:6,pad:1},
 'Laparoscopy':{t:'Laparoscopy Essentials - the full series',pre:'lap-series-p-',n:21,pad:2},
 'GTG 54a':{t:'Malaria in pregnancy - the full series',pre:'m-',n:16,pad:2},
 'GTG 54b':{t:'Malaria in pregnancy - the full series',pre:'m-',n:16,pad:2},
 'Hysteroscopy':{t:'Hysteroscopy Essentials - the full series',pre:'h-',n:51,pad:2}
};
function pad(n,w){n=String(n);while(n.length<w)n='0'+n;return n}
function css(){
 if(document.getElementById('glpdfcss'))return;
 var s=document.createElement('style');s.id='glpdfcss';
 s.textContent=
 '.fc-trow{flex-wrap:nowrap;gap:2px}'+'.fc-trow .fc-chip{font-size:9px!important;line-height:1.06!important;padding:1px 3px!important;min-height:0!important;height:auto!important;min-width:0;border-radius:6px!important}'+'.fc-trow .fc-chip svg{width:10px!important;height:10px!important}'+
 '.fc-trow .fc-chip{font-size:9.5px;padding:1px 4px;gap:3px;border-radius:6px}'+
 '.fc-trow .fc-chip svg{width:11px;height:11px}'+
 '.fc-trow .pdfb{font-size:9.5px;padding:1px 5px;border-radius:6px;border:1px solid #b9d3d6;background:#fff;color:#124658;font-weight:800;line-height:1.13;cursor:pointer}'+
 '.pdfpanel{margin:8px 0 0;padding:8px;border:1px solid #d7e3e6;border-radius:10px;background:#f7fafb}'+
 '.pdfpanel img{display:block;width:100%;height:auto;margin:0 auto 8px;border-radius:6px;background:#fff}'+
 '.pdfpanel .ph{font:700 11px system-ui,sans-serif;color:#124658;margin:0 0 6px}';
 document.head.appendChild(s);
}
var OPEN=null;
function close(){
 if(!OPEN)return;
 var c=OPEN;OPEN=null;
 var p=c.querySelector('.pdfpanel');if(p&&p.parentNode)p.parentNode.removeChild(p);
 var b=c.querySelector('.pdfb');if(b)b.classList.remove('on');
   One small "Card" button in the card's own button row. It opens the topic's
   posted pages inline, under the row. Second tap or the phone's Back closes it.
   The series box is hidden; CLINICAL PEARL is untouched. */
(function(){
"use strict";
var BASE='/guidelines/';
var SERIES={
 'GTG 76':{t:'Thyroid in Pregnancy - Green-top 76 summary',pre:'thyroid-gtg76-p-',n:6,pad:1},
 'Laparoscopy':{t:'Laparoscopy Essentials - the full series',pre:'lap-series-p-',n:21,pad:2},
 'GTG 54a':{t:'Malaria in pregnancy - the full series',pre:'m-',n:16,pad:2},
 'GTG 54b':{t:'Malaria in pregnancy - the full series',pre:'m-',n:16,pad:2},
 'Hysteroscopy':{t:'Hysteroscopy Essentials - the full series',pre:'h-',n:51,pad:2}
};
function pad(n,w){n=String(n);while(n.length<w)n='0'+n;return n}
function css(){
 if(document.getElementById('glpdfcss'))return;
 var s=document.createElement('style');s.id='glpdfcss';
   One small "Card" button in the card's own button row. It opens the topic's
   posted pages inline, under the row. Second tap or the phone's Back closes it.
   The series box is hidden; CLINICAL PEARL is untouched. */
(function(){
"use strict";
var BASE='/guidelines/';
var SERIES={
 'GTG 76':{t:'Thyroid in Pregnancy - Green-top 76 summary',pre:'thyroid-gtg76-p-',n:6,pad:1},
 'Laparoscopy':{t:'Laparoscopy Essentials - the full series',pre:'lap-series-p-',n:21,pad:2},
 'GTG 54a':{t:'Malaria in pregnancy - the full series',pre:'m-',n:16,pad:2},
 'GTG 54b':{t:'Malaria in pregnancy - the full series',pre:'m-',n:16,pad:2},
 'Hysteroscopy':{t:'Hysteroscopy Essentials - the full series',pre:'h-',n:51,pad:2}
};
function pad(n,w){n=String(n);while(n.length<w)n='0'+n;return n}
function css(){
 if(document.getElementById('glpdfcss'))return;
 var s=document.createElement('style');s.id='glpdfcss';
 s.textContent=
 '.fc-trow{flex-wrap:nowrap;gap:2px}'+'.fc-trow .fc-chip{font-size:9px!important;line-height:1.06!important;padding:1px 3px!important;min-height:0!important;height:auto!important;min-width:0;border-radius:6px!important}'+'.fc-trow .fc-chip svg{width:10px!important;height:10px!important}'+
 '.fc-trow .fc-chip{font-size:9.5px;padding:1px 4px;gap:3px;border-radius:6px}'+
 '.fc-trow .fc-chip svg{width:11px;height:11px}'+
 '.fc-trow .pdfb{font-size:9.5px;padding:1px 5px;border-radius:6px;border:1px solid #b9d3d6;background:#fff;color:#124658;font-weight:800;line-height:1.13;cursor:pointer}'+
 '.pdfpanel{margin:8px 0 0;padding:8px;border:1px solid #d7e3e6;border-radius:10px;background:#f7fafb}'+
 '.pdfpanel img{display:block;width:100%;height:auto;margin:0 auto 8px;border-radius:6px;background:#fff}'+
 '.pdfpanel .ph{font:700 11px system-ui,sans-serif;color:#124658;margin:0 0 6px}';
 document.head.appendChild(s);
}
var OPEN=null;
function close(){
 if(!OPEN)return;
 var c=OPEN;OPEN=null;
 var p=c.querySelector('.pdfpanel');if(p&&p.parentNode)p.parentNode.removeChild(p);
 var b=c.querySelector('.pdfb');if(b)b.classList.remove('on');
}
function open(card,key){
 if(OPEN&&OPEN!==card)close();
 if(OPEN===card){close();return}
 var s=SERIES[key];if(!s)return;
 var p=document.createElement('div');p.className='pdfpanel';
 var h=document.createElement('div');h.className='ph';h.textContent=s.t+' - '+s.n+' pages';
 p.appendChild(h);
 for(var i=1;i<=s.n;i++){
  var im=document.createElement('img');im.loading=i<=2?'eager':'lazy';
  im.alt=s.t+' page '+i;im.src=BASE+s.pre+pad(i,s.pad)+'.jpg';
  p.appendChild(im);
 }
 var row=card.querySelector('.fc-trow');
 if(row&&row.nextSibling)row.parentNode.insertBefore(p,row.nextSibling);else card.appendChild(p);
 OPEN=card;
 try{history.pushState({pdfPanel:1},'','')}catch(e){}
}
window.addEventListener('popstate',function(){close()});
function hideBoxes(){
 var h=document.getElementById('hysCard');if(h&&h.style.display!=='none')h.style.display='none';
 var cards=document.querySelectorAll('.card');
 for(var i=0;i<cards.length;i++){
  var bs=cards[i].querySelectorAll('button'),rb=null;
  for(var j=0;j<bs.length;j++){if(/read the series/i.test(bs[j].textContent||'')){rb=bs[j];break}}
  if(rb){var box=rb.parentNode;while(box&&box.parentNode!==cards[i])box=box.parentNode;if(box&&box.style.display!=='none')box.style.display='none';}
 }
}
function add(){
 var cards=document.querySelectorAll('.card');
 for(var i=0;i<cards.length;i++){
  var c=cards[i],chipEl=c.querySelector('.r .b');
  var code=chipEl?chipEl.textContent.trim():'';
  var s=SERIES[code]||null,have=c.querySelector('.pdfb');
  if(!s){if(have&&have.parentNode)have.parentNode.removeChild(have);continue}
  if(have)continue;
  var row=c.querySelector('.fc-trow');if(!row)continue;
  var b=document.createElement('button');
  b.type='button';b.className='pdfb';b.textContent='Card';
  b.title=s.t;b.setAttribute('aria-label','Open '+s.t);
  b.setAttribute('data-k',code);
  b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();open(this.closest('.card'),this.getAttribute('data-k'))});
  row.appendChild(b);
 }
}
function needsSlots(){var r=document.querySelectorAll('.fc-trow');for(var i=0;i<r.length;i++){if(!r[i].__fixed)return true}return false}
function run(){try{hideBoxes();add();if(window.__fcSlots&&needsSlots())window.__fcSlots()}catch(e){}}
function start(){css();run();
 /* the app renders cards lazily (section tabs), so re-run on every change of the list */
 var t=null,bump=function(){clearTimeout(t);t=setTimeout(run,250)};
 var list=document.getElementById('list');
 if(list&&window.MutationObserver)new MutationObserver(bump).observe(list,{childList:true,subtree:true});
 var tabs=document.getElementById('tabs');
 if(tabs&&window.MutationObserver)new MutationObserver(bump).observe(tabs,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 document.addEventListener('click',function(){setTimeout(run,300)},true);
 [800,2500,6000].forEach(function(x){setTimeout(run,x)});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();


/* v5: six fixed slots; every topic button is a rectangular button with an icon and a short label */
;(function(){
'use strict';
var IC={
 points:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
 revision:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="13" width="4" height="6" rx="1.6"/><rect x="17.5" y="13" width="4" height="6" rx="1.6"/></svg>',
 pearl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 3l2.2 5.2 5.6.5-4.2 3.7 1.3 5.5L12 15l-4.9 2.9 1.3-5.5L4.2 8.7l5.6-.5z"/></svg>',
 mnemonics:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/></svg>',
 algorithms:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="3" y="3" width="7" height="6" rx="1.5"/><rect x="14" y="15" width="7" height="6" rx="1.5"/><path d="M6.5 9v5a4 4 0 0 0 4 4h3.5"/></svg>',
 card:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="3" y="4.5" width="18" height="15" rx="2.2"/><circle cx="8.5" cy="10" r="1.6"/><path d="M4.5 17.5l4.8-4.3 3.4 3 2.6-2.2 4.2 3.5"/></svg>'
};
var SLOTS=[
 {k:/key\s*points/i,label:'Key points',ic:'points'},
 {k:/revision/i,label:'Revision',ic:'revision'},
 {k:/pearl/i,label:'Pearl',ic:'pearl'},
 {k:/mnemonic/i,label:'Mnemonics',ic:'mnemonics'},
 {k:/algorithm/i,label:'Algorithms',ic:'algorithms'},
 {k:/card/i,label:'Card',ic:'card'}
];
var CSS=''
+'.fc-trow{display:grid!important;grid-template-columns:repeat(6,1fr)!important;gap:3px!important;align-items:center!important}'
+'.fc-trow .fc-chip,.fc-trow .fc-slot{height:26px!important;min-height:0!important;margin:0!important;padding:0 2px!important;border-radius:4px!important;'
+'font-size:8px!important;line-height:1!important;font-weight:700!important;letter-spacing:0!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:1px!important;'
+'box-sizing:border-box!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}'
+'.fc-trow .fc-slot svg{width:9px!important;height:9px!important;flex:0 0 9px!important;display:block!important}'
+'.fc-trow .fc-empty{border:0!important;background:none!important;box-shadow:none!important;visibility:hidden!important}';
function css(){if(document.getElementById('fcslots'))return;var s=document.createElement('style');s.id='fcslots';s.textContent=CSS;document.head.appendChild(s)}
function norm(row){
 if(!row||row.__fixed)return;
 var chips=[].slice.call(row.querySelectorAll('.fc-chip'));
 if(!chips.length)return;
 var bySlot={},i,j;
 for(i=0;i<chips.length;i++){
  var t=(chips[i].textContent||'').trim();
  for(j=0;j<SLOTS.length;j++){
   if(SLOTS[j].k.test(t)&&!bySlot[j]){bySlot[j]=chips[i];break}
  }
 }
 if(!Object.keys(bySlot).length)return;
 row.__fixed=1;
 row.innerHTML='';
 for(i=0;i<SLOTS.length;i++){
  var c=bySlot[i],S=SLOTS[i];
  if(c){
   var ico=c.querySelector('svg,img,.fc-ico');
   c.className=(c.className||'').replace(/\bfc-empty\b/g,'')+' fc-slot';
   var span=c.querySelector('span.fc-lab')||document.createElement('span');
   span.className='fc-lab';span.textContent=S.label;
   c.innerHTML=IC[S.ic]+'';
   c.appendChild(span);
   row.appendChild(c);
  }else{
   var p=document.createElement('span');
   p.className='fc-slot fc-empty';p.setAttribute('aria-hidden','true');
   row.appendChild(p);
  }
 }
}
function run(){
 css();
 var rows=document.querySelectorAll('.fc-trow');
 for(var i=0;i<rows.length;i++)norm(rows[i]);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
/* Normalise a few times after load so the app's own render has settled. */
function boot(){run();setTimeout(run,700);setTimeout(run,2000)}window.__fcSlots=boot;if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
