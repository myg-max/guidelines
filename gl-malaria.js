/* Malaria in pregnancy: the published series, inside its topic.
   Adds one card to the malaria topic in the guideline list: a cover thumbnail,
   the series title, an in-app viewer (page images, view-only) and a PDF link.
   Pages and the PDF live under /guidelines/malaria/ and /guidelines/docs/. */
(function(){
'use strict';
var BASE='/guidelines/malaria/';
var PAGES=16;
var PDF='/guidelines/docs/malaria-in-pregnancy-series.pdf';
var TITLE='Malaria in pregnancy - the full series';
var SUB='16 pages: prevention, suspect and treat, follow-up, and the diagnostic flowchart. Based on the WHO Guidelines for Malaria, 10 September 2026.';
var CSS=[
 '#malCard{margin:12px 0 0;border:1px solid #cfe0e3;border-radius:14px;background:#fff;padding:10px;display:flex;gap:10px;align-items:center}',
 '#malCard .mth{width:58px;height:78px;object-fit:cover;border-radius:8px;flex:none;border:1px solid #dbe6ef;background:#f2f7f8}',
 '#malCard .mtx{flex:1 1 auto;min-width:0}',
 '#malCard .mt{font-weight:800;color:#0b4f4a;font-size:14px;line-height:1.25}',
 '#malCard .ms{color:#5a6b7a;font-size:12px;margin-top:3px;line-height:1.35}',
 '#malCard .mbtns{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap}',
 '#malCard .mb{border:0;border-radius:9px;padding:8px 12px;font:700 12px system-ui,sans-serif;background:#0e6b6e;color:#fff;cursor:pointer}',
 '#malCard .mp{border:1px solid #b9d3d6;border-radius:9px;padding:8px 12px;font:700 12px system-ui,sans-serif;background:#fff;color:#0e6b6e;text-decoration:none;display:inline-flex;align-items:center}',
 '#malView{position:fixed;inset:0;z-index:2147483500;background:#0b1420;display:flex;flex-direction:column}',
 '#malView .vh{display:flex;align-items:center;gap:8px;padding:10px 12px;background:#0e2b3a;color:#fff;font:700 13px system-ui,sans-serif;flex:none}',
 '#malView .vh span{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
 '#malView .vx{width:30px;height:30px;border-radius:50%;border:1px solid rgba(255,255,255,.5);background:rgba(255,255,255,.15);color:#fff;font-size:16px;line-height:1;cursor:pointer;flex:none}',
 '#malView .vb{flex:1 1 auto;overflow:auto;-webkit-overflow-scrolling:touch;padding:8px}',
 '#malView .vb img{display:block;width:100%;height:auto;margin:0 auto 10px;border-radius:8px;background:#fff}',
 '#malView .vf{padding:8px 12px;color:#9fb6c4;font:600 11px system-ui,sans-serif;text-align:center;flex:none}'
].join('');

function css(){if(document.getElementById('malCss'))return;var s=document.createElement('style');s.id='malCss';s.textContent=CSS;document.head.appendChild(s)}

function viewer(){
 if(document.getElementById('malView'))return;
 var v=document.createElement('div');v.id='malView';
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
  im.src=BASE+'m-'+String(i<10?'0'+i:i)+'.jpg';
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
 var d=document.createElement('div');d.id='malCard';
 var im=document.createElement('img');im.className='mth';im.src=BASE+'m-01.jpg';im.alt='';
 var tx=document.createElement('div');tx.className='mtx';
 var t=document.createElement('div');t.className='mt';t.textContent=TITLE;
 var s=document.createElement('div');s.className='ms';s.textContent=SUB;
 var row=document.createElement('div');row.className='mbtns';
 var b=document.createElement('button');b.type='button';b.className='mb';b.textContent='Read the series';
 b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();viewer()});
 var a=document.createElement('a');a.className='mp';a.href=PDF;a.target='_blank';a.rel='noopener';a.textContent='PDF';
 row.appendChild(b);row.appendChild(a);
 tx.appendChild(t);tx.appendChild(s);tx.appendChild(row);
 d.appendChild(im);d.appendChild(tx);
 return d;
}

function fill(){
 var list=document.getElementById('list');if(!list)return;
 var cards=list.querySelectorAll('.card'),i;
 for(i=0;i<cards.length;i++){
  var c=cards[i];
  if(c.querySelector('#malCard'))continue;
  var txt=(c.textContent||'').toLowerCase();
  if(txt.indexOf('malaria')<0)continue;
  var anchor=c.querySelector('.rcrow')||c.querySelector('.sum')||c.lastElementChild;
  var d=block();
  if(anchor&&anchor.parentNode===c)anchor.parentNode.insertBefore(d,anchor.nextSibling);
  else c.appendChild(d);
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fill);else fill();
setInterval(fill,1500);
if(window.MutationObserver&&document.documentElement)new MutationObserver(fill).observe(document.documentElement,{childList:true,subtree:true});
})();
