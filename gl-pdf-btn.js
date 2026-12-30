/* PDF button on a topic card: one compact button in the top row, before Tools.
   It opens that topic's own PDF, hosted in the app. A topic with no PDF gets no button. */
(function(){
"use strict";
var FILES={
  'GTG 76':'/guidelines/thyroid-pregnancy-gtg76-summary.pdf',
  'Laparoscopy':'/guidelines/laparoscopy-essentials-series.pdf'
};
function css(){
  if(document.getElementById('glpdfcss'))return;
  var s=document.createElement('style');s.id='glpdfcss';
  s.textContent='.pdfb{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:4px;margin:0 4px 0 0;padding:4px 8px;border-radius:8px;border:1.5px solid #903c22;background:#fff;color:#903c22;font:800 10.5px/1 system-ui,-apple-system,sans-serif;letter-spacing:.02em;text-decoration:none;cursor:pointer;vertical-align:middle}'
   +'.pdfb:active{background:#f7e7e0}';
  document.head.appendChild(s);
}
function add(){
  var cards=document.querySelectorAll('.card');
  for(var i=0;i<cards.length;i++){
    var c=cards[i], row=c.querySelector('.fv-wrap');
    if(!row)continue;
    var chip=c.querySelector('.r .b');
    var code=chip?chip.textContent.trim():'';
    var file=FILES[code]||null;
    var have=c.querySelector('.pdfb');
    /* a card that already carries its own PDF link needs no second one */
    if(file&&(c.querySelector('a.mp')||c.querySelector('a.hp')))file=null;
    if(!file){ if(have)have.parentNode.removeChild(have); continue; }
    if(have){ if(have.getAttribute('href')!==file)have.setAttribute('href',file); continue; }
    var tools=row.querySelector('.rt-b'),star=row.querySelector('.fv-star');
    var a=document.createElement('a');
    a.className='pdfb';a.href=file;a.target='_blank';a.rel='noopener noreferrer';
    a.textContent='PDF';a.title='Open this topic PDF';a.setAttribute('aria-label','Open this topic PDF');
    if(tools)row.insertBefore(a,tools);
    else if(star)row.insertBefore(a,star);
    else row.appendChild(a);
  }
}
function start(){css();add();try{new MutationObserver(function(){add()}).observe(document.body,{childList:true,subtree:true})}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
