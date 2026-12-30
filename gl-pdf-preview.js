/* PREVIEW BUILD - not referenced by index.html.
   One small PDF chip on the title row of a topic card. It opens that topic's
   own pages in an in-app reader, so it works inside the Android app's web view.
   The series box is removed; its pages are served by the reader. */
(function(){
"use strict";
var BASE='/guidelines/';
var SERIES={
 'GTG 76':{title:'Thyroid in Pregnancy - RCOG Green-top 76 summary',pre:'thyroid-gtg76-p',n:6,pad:1},
 'Laparoscopy':{title:'Laparoscopy Essentials - the full illustrated series',pre:'lap-series-p',n:21,pad:2},
 'GTG 54a':{title:'Malaria in pregnancy - the full series',pre:'m-',n:16,pad:2},
 'GTG 54b':{title:'Malaria in pregnancy - the full series',pre:'m-',n:16,pad:2},
 'Hysteroscopy':{title:'Hysteroscopy Essentials - the full illustrated series',pre:'h-',n:51,pad:2}
};
function pad(n,w){n=String(n);while(n.length<w)n='0'+n;return n}
function css(){
 if(document.getElementById('glpdfcss'))return;
 var s=document.createElement('style');s.id='glpdfcss';
 s.textContent=
 '.fc-trow .pdfb{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:4px;min-height:0;margin:0;padding:2px 6px;border:1px solid rgba(0,0,0,0);border-radius:7px;background:transparent;color:#124658;font:700 10.5px/1.13 system-ui,-apple-system,sans-serif;letter-spacing:.02em;cursor:pointer}'+
 '.fc-trow .pdfb:active{background:#e8f1f3}'+
 '.fc-trow .fc-chip{font-size:9.5px;padding:1px 4px;gap:3px;border-radius:6px}.fc-trow .pdfb{font-size:9.5px;padding:1px 4px;border-radius:6px}.fc-trow{flex-wrap:nowrap;gap:2px}.fc-trow .fc-chip svg{width:11px;height:11px}.fc-trow .pdfb svg{width:11px;height:11px}'+'#pdfView{position:fixed;inset:0;z-index:2147483600;background:#0b1420;display:flex;flex-direction:column}'+
 '#pdfView .vh{display:flex;align-items:center;gap:8px;padding:10px 12px;background:#0e2b3a;color:#fff;font:700 13px system-ui,sans-serif;flex:none}'+
 '#pdfView .vh span{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
 '#pdfView .vx{width:30px;height:30px;border-radius:50%;border:1px solid rgba(255,255,255,.5);background:rgba(255,255,255,.15);color:#fff;font-size:16px;line-height:1;cursor:pointer;flex:none}'+
 '#pdfView .vb{flex:1 1 auto;overflow:auto;-webkit-overflow-scrolling:touch;padding:8px}'+
 '#pdfView .vb img{display:block;width:100%;height:auto;margin:0 auto 10px;border-radius:8px;background:#fff}'+
 '#pdfView .vf{padding:8px 12px;color:#9fb6c4;font:600 11px system-ui,sans-serif;text-align:center;flex:none}';
 document.head.appendChild(s);
}
var OPENKEY=null;
function closeView(){
 var v=document.getElementById('pdfView');
 if(v&&v.parentNode)v.parentNode.removeChild(v);
 if(OPENKEY){OPENKEY=null;try{if(history.state&&history.state.pdfView)history.back()}catch(e){}}
}
function open(key){
 if(OPENKEY===key){closeView();return}
 var s=SERIES[key];if(!s)return;
 OPENKEY=key;
 try{history.pushState({pdfView:1},'','')}catch(e){}
 var old=document.getElementById('pdfView');if(old)old.parentNode.removeChild(old);
 var v=document.createElement('div');v.id='pdfView';
 var h=document.createElement('div');h.className='vh';
 var t=document.createElement('span');t.textContent=s.title;
 var x=document.createElement('button');x.type='button';x.className='vx';x.setAttribute('aria-label','Close');x.textContent='\u00d7';
 x.addEventListener('click',function(){closeView()});
 h.appendChild(t);h.appendChild(x);
 var b=document.createElement('div');b.className='vb';
 for(var i=1;i<=s.n;i++){
  var im=document.createElement('img');
  im.loading=i<=2?'eager':'lazy';
  im.alt=s.title+' - page '+i;
  im.src=BASE+s.pre+pad(i,s.pad)+'.jpg';
  b.appendChild(im);
 }
 var f=document.createElement('div');f.className='vf';f.textContent='Page 1 of '+s.n+' - scroll for the rest';
 b.addEventListener('scroll',function(){
  var imgs=b.querySelectorAll('img'),best=1;
  for(var k=0;k<imgs.length;k++){if(imgs[k].getBoundingClientRect().top<120)best=k+1}
  f.textContent='Page '+best+' of '+s.n+' - scroll for the rest';
 });
 v.appendChild(h);v.appendChild(b);v.appendChild(f);
 document.body.appendChild(v);
}
function hideBoxes(){
 var h=document.getElementById('hysCard');if(h)h.style.display='none';
 var cards=document.querySelectorAll('.card');
 for(var i=0;i<cards.length;i++){
  var rb=null,bs=cards[i].querySelectorAll('button');
  for(var j=0;j<bs.length;j++){if(/read the series/i.test(bs[j].textContent||'')){rb=bs[j];break}}
  if(rb){var box=rb.parentNode;while(box&&box.parentNode!==cards[i])box=box.parentNode; if(box)box.style.display='none';}
 }
}
function add(){
 var cards=document.querySelectorAll('.card');
 for(var i=0;i<cards.length;i++){
  var c=cards[i];
  var chipEl=c.querySelector('.r .b');var code=chipEl?chipEl.textContent.trim():'';
  var s=SERIES[code]||null;
  var have=c.querySelector('.pdfb');
  if(!s){if(have&&have.parentNode)have.parentNode.removeChild(have);continue}
  if(have)continue;
  var row=c.querySelector('.fc-trow')||c.querySelector('.fv-wrap');if(!row)continue;
  var b=document.createElement('button');
  b.type='button';b.className='pdfb fc-chip';b.textContent='PDF';
  b.title=s.title;b.setAttribute('aria-label','Open '+s.title);
  b.setAttribute('data-k',code);
  b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();open(this.getAttribute('data-k'))});
  row.appendChild(b);
 }
}
window.addEventListener('popstate',function(){
 var v=document.getElementById('pdfView');
 if(v){if(v.parentNode)v.parentNode.removeChild(v);OPENKEY=null;}
});
function start(){css();hideBoxes();add();try{new MutationObserver(function(){hideBoxes();add()}).observe(document.body,{childList:true,subtree:true})}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
