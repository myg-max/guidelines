/* PDF button on every topic card: one compact button in the top row, before Tools.
   It opens the folder where we keep the guideline PDFs we publish, view-only in Drive. */
(function(){
"use strict";
var FOLDER='https://drive.google.com/drive/folders/1R267FubteR6iK3EQz4IHb_5M6VSFJWvK';
function css(){
  if(document.getElementById('glpdfcss'))return;
  var s=document.createElement('style');s.id='glpdfcss';
  s.textContent='.pdfb{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:4px;margin:0 4px 0 0;padding:4px 8px;border-radius:8px;border:1.5px solid #903c22;background:#fff;color:#903c22;font:800 10.5px/1 system-ui,-apple-system,sans-serif;letter-spacing:.02em;text-decoration:none;cursor:pointer;vertical-align:middle}'
   +'.pdfb:active{background:#f7e7e0}';
  document.head.appendChild(s);
}
function add(){
  var rows=document.querySelectorAll('.card .fv-wrap');
  for(var i=0;i<rows.length;i++){
    var r=rows[i];
    if(r.querySelector('.pdfb'))continue;
    var tools=r.querySelector('.rt-b'),star=r.querySelector('.fv-star');
    var a=document.createElement('a');
    a.className='pdfb';a.href=FOLDER;a.target='_blank';a.rel='noopener noreferrer';
    a.textContent='PDF';a.title='Our PDFs';a.setAttribute('aria-label','Open our PDFs');
    if(tools)r.insertBefore(a,tools);
    else if(star)r.insertBefore(a,star);
    else r.appendChild(a);
  }
}
function start(){css();add();try{new MutationObserver(function(){add()}).observe(document.body,{childList:true,subtree:true})}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
