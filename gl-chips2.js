/* PREVIEW ONLY - nothing loads this from index.html.
   One small "Card" button in the card's own button row. It opens the topic's
   posted pages inline, under the row. Second tap or the phone's Back closes it.
   The series box is hidden; CLINICAL PEARL is untouched. */
(function(){
"use strict";
var BASE='/guidelines/';
var SERIES={
 'GTG 76':{t:'Thyroid in Pregnancy - Green-top 76 summary',pre:'thyroid-gtg76-p',n:6,pad:1},
 'Laparoscopy':{t:'Laparoscopy Essentials - the full series',pre:'lap-series-p',n:21,pad:2},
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
 'GTG 76':{t:'Thyroid in Pregnancy - Green-top 76 summary',pre:'thyroid-gtg76-p',n:6,pad:1},
 'Laparoscopy':{t:'Laparoscopy Essentials - the full series',pre:'lap-series-p',n:21,pad:2},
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
function start(){css();hideBoxes();add();var __n=0,__t=setInterval(function(){hideBoxes();add();if(++__n>=18)clearInterval(__t)},800);}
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
   One small "Card" button in the card's own button row. It opens the topic's
   posted pages inline, under the row. Second tap or the phone's Back closes it.
   The series box is hidden; CLINICAL PEARL is untouched. */
(function(){
"use strict";
var BASE='/guidelines/';
var SERIES={
 'GTG 76':{t:'Thyroid in Pregnancy - Green-top 76 summary',pre:'thyroid-gtg76-p',n:6,pad:1},
 'Laparoscopy':{t:'Laparoscopy Essentials - the full series',pre:'lap-series-p',n:21,pad:2},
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
function start(){css();hideBoxes();add();try{var tq=null;new MutationObserver(function(){if(tq)return;tq=setTimeout(function(){tq=null;hideBoxes();add()},120)}).observe(document.body,{childList:true,subtree:true})}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
