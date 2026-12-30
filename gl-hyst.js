/* Hysteroscopy Essentials: the published illustrated series, inside its topic.
   Adds one block to the Hysteroscopy card: cover thumbnail, series title,
   an in-app view-only reader (page images) and the PDF link.
   Pages and the PDF sit at the repo root, served under /guidelines/. */
(function(){
'use strict';
var BASE='/guidelines/';
var PAGES=51;
var PDF='/guidelines/hysteroscopy-essentials.pdf';
var TITLE='Hysteroscopy Essentials - the full illustrated series';
var SUB='51 pages: when to scope, entry and distension, see-and-treat, fluid balance and complications. Based on RCOG GTG 59 (2024), with BSGE/ESGE, NICE and the references on the cards.';
var CSS=[
 '#hysCard{margin:12px 0 0;border:1px solid #cfe0e3;border-radius:14px;background:#fff;padding:10px;display:flex;gap:10px;align-items:center}',
 '#hysCard .hth{width:58px;height:78px;object-fit:cover;border-radius:8px;flex:none;border:1px solid #dbe6ef;background:#f2f7f8}',
 '#hysCard .htx{flex:1 1 auto;min-width:0}',
 '#hysCard .ht{font-weight:800;color:#0b4f4a;font-size:14px;line-height:1.25}',
 '#hysCard .hs{color:#5a6b7a;font-size:12px;margin-top:3px;line-height:1.35}',
 '#hysCard .hbtns{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap}',
 '#hysCard .hb{border:0;border-radius:9px;padding:8px 12px;font:700 12px system-ui,sans-serif;background:#0e6b6e;color:#fff;cursor:pointer}',
 '#hysCard .hp{border:1px solid #b9d3d6;border-radius:9px;padding:8px 12px;font:700 12px system-ui,sans-serif;background:#fff;color:#0e6b6e;text-decoration:none;display:inline-flex;align-items:center}',
 '#hysView{position:fixed;inset:0;z-index:2147483500;background:#0b1420;display:flex;flex-direction:column}',
 '#hysView .vh{display:flex;align-items:center;gap:8px;padding:10px 12px;background:#0e2b3a;color:#fff;font:700 13px system-ui,sans-serif;flex:none}',
 '#hysView .vh span{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
 '#hysView .vx{width:30px;height:30px;border-radius:50%;border:1px solid rgba(255,255,255,.5);background:rgba(255,255,255,.15);color:#fff;font-size:16px;line-height:1;cursor:pointer;flex:none}',
 '#hysView .vb{flex:1 1 auto;overflow:auto;-webkit-overflow-scrolling:touch;padding:8px}',
 '#hysView .vb img{display:block;width:100%;height:auto;margin:0 auto 10px;border-radius:8px;background:#fff}',
 '#hysView .vf{padding:8px 12px;color:#9fb6c4;font:600 11px system-ui,sans-serif;text-align:center;flex:none}'
].join('');

function pad(n){return n<10?'0'+n:''+n}
function css(){if(document.getElementById('hysCss'))return;var s=document.createElement('style');s.id='hysCss';s.textContent=CSS;document.head.appendChild(s)}

function viewer(){
 if(document.getElementById('hysView'))return;
 var v=document.createElement('div');v.id='hysView';
 var h=document.createElement('div');h.className='vh';
 var t=document.createElement('span');t.textContent=TITLE;
 var x=document.createElement('button');x.type='button';x.className='vx';x.setAttribute('aria-label','Close');x.textContent='\u00d7';
 x.addEventListener('click',function(){v.remove()});
 h.appendChild(t);h.appendChild(x);
 var b=document.createElement('div');b.className='vb';
 for(var i=1;i<=PAGES;i++){
  var im=document.createElement('img');
  im.loading=i<=2?'eager':'lazy';
  im.alt=TITLE+' - page '+i;
  im.src=BASE+'h-'+pad(i)+'.jpg';
  b.appendChild(im);
 }
 var f=document.createElement('div');f.className='vf';f.textContent='Page 1 of '+PAGES+' - scroll for the rest';
 b.addEventListener('scroll',function(){
  var imgs=b.querySelectorAll('img'),best=1;
  for(var k=0;k<imgs.length;k++){if(imgs[k].getBoundingClientRect().top<120)best=k+1}
  f.textContent='Page '+best+' of '+PAGES+' - scroll for the rest';
 });
 v.appendChild(h);v.appendChild(b);v.appendChild(f);
 document.body.appendChild(v);
}

function block(){
 css();
 var d=document.createElement('div');d.id='hysCard';
 var im=document.createElement('img');im.className='hth';im.src=BASE+'h-01.jpg';im.alt='';
 var tx=document.createElement('div');tx.className='htx';
 var t=document.createElement('div');t.className='ht';t.textContent=TITLE;
 var s=document.createElement('div');s.className='hs';s.textContent=SUB;
 var row=document.createElement('div');row.className='hbtns';
 var b=document.createElement('button');b.type='button';b.className='hb';b.textContent='Read the series';
 b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();viewer()});
 var a=document.createElement('a');a.className='hp';a.href=PDF;a.target='_blank';a.rel='noopener';a.textContent='PDF';
 row.appendChild(b);row.appendChild(a);
 tx.appendChild(t);tx.appendChild(s);tx.appendChild(row);
 d.appendChild(im);d.appendChild(tx);
 return d;
}

function fill(){
 var list=document.getElementById('list');if(!list)return;
 var cards=list.querySelectorAll('.card,article.k-hys'),i;
 for(i=0;i<cards.length;i++){
  var c=cards[i];
  if(c.querySelector('#hysCard'))continue;
  if(c.classList.contains('k-tog'))continue;
  var isHys=c.classList.contains('k-hys');
  if(!isHys){
   var head=c.querySelector('h1,h2,h3,.title,.card-title');
   var txt=(head?head.textContent:'')||'';
   if(txt.toLowerCase().indexOf('hysteroscopy')<0)continue;
   if(txt.toLowerCase().indexOf('laparoscopy')>=0&&txt.toLowerCase().indexOf('hysteroscopy')<0)continue;
  }
  var anchor=c.querySelector('.esc-actions')||c.querySelector('.rcrow')||c.querySelector('.sum')||c.lastElementChild;
  var d=block();
  if(anchor&&anchor.parentNode===c)anchor.parentNode.insertBefore(d,anchor.nextSibling);
  else c.appendChild(d);
  fixLinks(c);
 }
}
function fixLinks(c){
 var as=c.querySelectorAll('a[href*="drive.google.com"]'),i;
 for(i=0;i<as.length;i++){as[i].href=PDF;as[i].target='_blank';as[i].rel='noopener noreferrer';as[i].textContent='Hysteroscopy Essentials PDF (view only)'}
 var ns=c.querySelectorAll('.esc-note'),j;
 for(j=0;j<ns.length;j++){if((ns[j].textContent||'').indexOf('Drive')>=0)ns[j].textContent='The PDF opens in the app as a view-only reader: no download or print.'}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fill);else fill();
setInterval(fill,1500);
if(window.MutationObserver&&document.documentElement)new MutationObserver(fill).observe(document.documentElement,{childList:true,subtree:true});
})();
