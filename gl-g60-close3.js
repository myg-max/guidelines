/* A Close button in the Daily G60 card overlay, first in the same row as Save
   and Open full card. It closes the overlay and releases the Daily G60 card
   button in the header row. */
(function(){
'use strict';
function headerButton(){
 var b=document.querySelectorAll('#hvRowB .hv-b');
 for(var i=0;i<b.length;i++){if(/Daily G60 card/i.test(b[i].textContent||''))return b[i]}
 return null;
}
function close(e){
 if(e&&e.preventDefault)e.preventDefault();
 var p=document.getElementById('hvG60Panel');
 if(p)p.classList.remove('open');
 var gb=headerButton();
 if(gb)gb.classList.remove('on');
}
function add(){
 var panel=document.getElementById('hvG60Panel');
 if(!panel)return;
 var row=panel.querySelector('.hv-g60row');
 if(!row||row.querySelector('.hv-g60close'))return;
 var b=document.createElement('button');
 b.type='button';
 b.className='hv-g60btn hv-g60close';
 b.textContent='Close';
 b.style.marginLeft='0';
 b.style.marginRight='auto';
 b.addEventListener('click',close);
 row.insertBefore(b,row.firstChild);
}
function start(){
 add();
 var panel=document.getElementById('hvG60Panel');
 if(panel&&window.MutationObserver)new MutationObserver(add).observe(panel,{childList:true,subtree:true});
 setTimeout(add,1200);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
setInterval(add,1500);
})();
