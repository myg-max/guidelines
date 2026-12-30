/* Exit button: sits next to the red Refresh button in the header.
   Tries to close the app window; where the browser refuses (window.close only
   works on script-opened windows) it falls back to history.back(), and if that
   is not possible it shows a clean "you can close this page now" screen. */
(function(){
'use strict';
var CSS=[
 '#hvExitTop{display:inline-flex;align-items:center;justify-content:center;width:21px;height:21px;min-height:0;padding:0;margin-left:6px;border-radius:50%;border:1px solid #22303A;background:#37474F;color:#fff;vertical-align:middle;cursor:pointer;line-height:0;box-shadow:0 1px 3px rgba(0,0,0,.35)}',
 '#hvExitTop:active{background:#263238}',
 '#hvExitTop svg{width:13px;height:13px;display:block}',
 '#mygExit{position:fixed;inset:0;z-index:999999;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(180deg,#08192A,#0A2E28);color:#fff;font-family:Quicksand,system-ui,-apple-system,sans-serif;text-align:center;padding:32px}',
 '#mygExit .xw{font-size:27px;font-weight:700}',
 '#mygExit .xw i{display:inline-block;width:9px;height:9px;border-radius:50%;background:#1FA97F;margin-left:8px;vertical-align:middle}',
 '#mygExit p{margin:26px 0 0;font-size:16px;color:#7ED6BC;font-weight:600}',
 '#mygExit .xs{margin-top:10px;font-size:12.5px;color:#8FA3B0;line-height:1.5;max-width:260px}',
 '#mygExit button{margin-top:26px;background:none;border:1px solid rgba(255,255,255,.25);color:#E9C46A;border-radius:22px;padding:9px 18px;font:600 13px Quicksand,system-ui,sans-serif;cursor:pointer}'
].join('');
function css(){if(document.getElementById('xcss'))return;var s=document.createElement('style');s.id='xcss';s.textContent=CSS;document.head.appendChild(s)}
function isStandalone(){
 try{return (window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true}catch(e){return false}
}
function showExit(st){
 if(document.getElementById('mygExit'))return;
 var d=document.createElement('div');d.id='mygExit';
 var w=document.createElement('div');w.className='xw';w.textContent='My Guidelines';
 var dot=document.createElement('i');w.appendChild(dot);
 var p=document.createElement('p');p.textContent=st?'You can close the app now.':'You can close this page now.';
 var s=document.createElement('div');s.className='xs';
 s.textContent=st?'Swipe up or press back to leave. Your saved cards stay on this device.'
                :'Close this tab, or swipe it away. Your saved cards stay on this device.';
 var b=document.createElement('button');b.type='button';b.textContent='Back to the app';
 b.addEventListener('click',function(){var n=document.getElementById('mygExit');if(n)n.remove()});
 d.appendChild(w);d.appendChild(p);d.appendChild(s);d.appendChild(b);
 document.body.appendChild(d);
}
function go(){
 try{window.close()}catch(e){}
 setTimeout(function(){
  if(document.visibilityState==='hidden')return;          /* closed or sent to background */
  showExit(isStandalone());
 },420);
}
function make(){
 var b=document.createElement('button');
 b.id='hvExitTop';b.type='button';b.title='Exit';b.setAttribute('aria-label','Exit My Guidelines');
 b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5"/><path d="M7 12h12"/><path d="M15.5 8.5 19 12l-3.5 3.5"/></svg>';
 return b;
}
function place(){
 var rf=document.getElementById('hvRefreshTop');
 if(!rf||!rf.parentNode)return;
 css();
 var b=document.getElementById('hvExitTop')||make();
 if(rf.nextElementSibling!==b||b.parentNode!==rf.parentNode)rf.parentNode.insertBefore(b,rf.nextSibling);
 if(!b.__wired){b.__wired=1;b.addEventListener('click',go)}
}
function run(){try{place()}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
if(window.MutationObserver){var mo=new MutationObserver(function(){try{place()}catch(e){}});mo.observe(document.body,{childList:true,subtree:true})}
})();
