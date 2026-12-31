/* Guideline-in-60-seconds card: a Close button that matches Save, Back closes it,
   and Save opens the card image so it can be saved inside the Android app
   (a plain download link does nothing in a web view). */
(function(){
"use strict";
function panel(){return document.getElementById('hvG60Panel')}
function close(){
 var p=panel();
 if(p){p.classList.remove('open');p.style.display='none';}
 var row=document.querySelector('.hv-g60row');
 if(row){var b=row.querySelector('.g60close');if(b)b.parentNode.removeChild(b);}
}
function fixSave(){
 var row=document.querySelector('.hv-g60row');if(!row)return;
 var as=row.querySelectorAll('a.hv-g60btn');
 for(var i=0;i<as.length;i++){
  var a=as[i];
  if(!/^save/i.test((a.textContent||'').trim()))continue;
  if(a.getAttribute('data-sv')==='1')continue;
  a.setAttribute('data-sv','1');
  a.removeAttribute('download');
  a.setAttribute('target','_blank');
  a.setAttribute('rel','noopener noreferrer');
 }
}
function addClose(){
 var row=document.querySelector('.hv-g60row');if(!row)return;
 if(row.querySelector('.g60close'))return;
 var b=document.createElement('button');
 b.type='button';b.className='hv-g60btn g60close';b.textContent='Close';
 b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();close()});
 var last=row.lastElementChild;
 if(last&&last.nextSibling)row.insertBefore(b,last.nextSibling);else row.appendChild(b);
}
function tick(){if(!panel())return;fixSave();addClose()}
function start(){
 tick();
 try{var q=null;new MutationObserver(function(){if(q)return;q=setTimeout(function(){q=null;tick()},150)}).observe(document.body,{childList:true,subtree:true})}catch(e){}
 setInterval(tick,1200);
}
window.addEventListener('popstate',function(){var p=panel();if(p&&p.classList.contains('open'))close()});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
