/* Close control for the enlarged Guideline-in-60-seconds card:
   a Close button next to Save / Open full card, the phone's Back button, and a
   second tap on the Daily G60 card all dismiss it. */
(function(){
"use strict";
function css(){
 if(document.getElementById('g60cCss'))return;
 var s=document.createElement('style');s.id='g60cCss';
 s.textContent='.g60close{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:6px 12px;border-radius:9px;border:1px solid #cfdde2;background:#fff;color:#124658;font:800 12px/1 system-ui,-apple-system,sans-serif;cursor:pointer}';
 document.head.appendChild(s);
}
function overlay(){
 var els=[].slice.call(document.querySelectorAll('body > *'));
 for(var i=els.length-1;i>=0;i--){
  var e=els[i],s=getComputedStyle(e);
  if(s.position==='fixed'&&parseInt(s.zIndex||'0',10)>=1000&&e.getBoundingClientRect().height>window.innerHeight*0.6&&e.offsetParent!==null)return e;
 }
 return null;
}
function close(){
 var o=overlay();
 if(o){o.style.display='none';try{o.parentNode&&o.parentNode.removeChild(o)}catch(e){}}
 try{if(history.state&&history.state.g60open)history.back()}catch(e){}
}
function addClose(){
 var btns=[].slice.call(document.querySelectorAll('button,a'));
 var anchor=null;
 for(var i=0;i<btns.length;i++){
  if(/open full card/i.test(btns[i].textContent||'')){anchor=btns[i];break}
 }
 if(!anchor)return;
 var row=anchor.parentNode;
 if(row.querySelector('.g60close'))return;
 var b=document.createElement('button');
 b.type='button';b.className='g60close';b.textContent='Close';
 b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();close()});
 row.insertBefore(b,anchor.nextSibling);
}
function watchOpen(){
 document.addEventListener('click',function(e){
  var t=e.target;
  while(t&&t!==document){
   if(t.textContent&&/open full card/i.test(t.textContent)&&(t.tagName==='BUTTON'||t.tagName==='A')){
    try{history.pushState({g60open:1},'','')}catch(err){}
    setTimeout(addClose,120);
    return;
   }
   t=t.parentNode;
  }
 },true);
}
window.addEventListener('popstate',function(){
 var o=overlay();
 if(o){try{o.parentNode&&o.parentNode.removeChild(o)}catch(e){}}
});
function start(){css();watchOpen();addClose();try{var q=null;new MutationObserver(function(){if(q)return;q=setTimeout(function(){q=null;addClose()},150)}).observe(document.body,{childList:true,subtree:true})}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
