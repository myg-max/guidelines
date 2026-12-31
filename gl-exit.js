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
 '#mygExit h2{margin:22px 0 0;font-size:23px;font-weight:700;color:#fff}',
 '#mygExit p{margin:12px 0 0;font-size:14px;color:#7ED6BC;font-weight:600;max-width:300px;line-height:1.5}',
 '#mygExit .xs{margin-top:10px;font-size:12.5px;color:#8FA3B0;line-height:1.5;max-width:260px}',
 '#mygExit .xb{display:flex;gap:10px;margin-top:26px;flex-wrap:wrap;justify-content:center}',
 '#mygExit button{border-radius:22px;padding:11px 18px;font:700 13px Quicksand,system-ui,sans-serif;cursor:pointer}',
 '#mygExit .xback{background:#E9C46A;border:1px solid #E9C46A;color:#0A2E28}',
 '#mygExit .xout{background:none;border:1px solid rgba(255,255,255,.3);color:#D7DEE4;font-weight:600;display:inline-flex;align-items:center}',
 '#mygExit .xback{display:inline-flex;align-items:center}',
 '#mygExit .xout:active,#mygExit .xback:active{transform:scale(.97)}',
 '#mygExit p.pulse{animation:xpulse .6s ease}',
 "@keyframes xpulse{0%,100%{opacity:1}50%{opacity:.35}}"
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
 var h=document.createElement('h2');h.textContent='Leaving already?';
 var p=document.createElement('p');
 p.textContent=st?'Close the app whenever you are ready, or press Back once more. Your saved cards stay on this device.'
                :'Your saved cards stay on this device. Press Back once more, or close the tab, to leave.';
 var row=document.createElement('div');row.className='xb';
 var back=document.createElement('button');back.type='button';back.className='xback';
 back.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" style="width:14px;height:14px;vertical-align:-2px;margin-right:5px"><circle cx="12" cy="12" r="9"/><path d="M8.5 14c.9 1.1 2.1 1.7 3.5 1.7s2.6-.6 3.5-1.7"/></svg>Return to application';
 back.addEventListener('click',function(){var n=document.getElementById('mygExit');if(n)n.remove();arm()});
 var out=document.createElement('button');out.type='button';out.className='xout';
 out.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" style="width:14px;height:14px;vertical-align:-2px;margin-right:5px"><circle cx="12" cy="12" r="9"/><path d="M9 15.5c.8-1 1.8-1.5 3-1.5s2.2.5 3 1.5"/></svg>Sure, exit';
 out.addEventListener('click',function(){
  try{window.close()}catch(e){}
  var q=document.getElementById('mygExit');
  if(!q)return;
  var line=q.querySelector('p');
  if(line){
   line.textContent="The browser won't close it for me. Press Back once more, or use its close button.";
   line.classList.remove('pulse');void line.offsetWidth;line.classList.add('pulse');
  }
 });
 row.appendChild(back);row.appendChild(out);
 d.appendChild(w);d.appendChild(h);d.appendChild(p);d.appendChild(row);
 document.body.appendChild(d);
}
/* Back button / back gesture: one armed entry so the first back opens the exit
   screen instead of dropping him out silently. A second back leaves as usual. */
function arm(){
 try{history.pushState({mygBack:1},'',location.href)}catch(e){}
}
function overlayOpen(){
 try{
  var sels=['#hvG60Panel.open','.pdfpanel','.tn-panel','#fcPanel'];
  for(var i=0;i<sels.length;i++){
   var n=document.querySelector(sels[i]);
   if(n&&n.offsetParent!==null&&getComputedStyle(n).display!=='none')return true;
  }
 }catch(e){}
 return false;
}
window.addEventListener('popstate',function(){
 var onExit=!!document.getElementById('mygExit');
 if(onExit){try{window.close()}catch(e){}return}
 if(overlayOpen()){arm();return}   /* Back closes the open card, not the app */
 showExit(isStandalone());
});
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
function run(){try{place()}catch(e){}arm()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
if(window.MutationObserver){var mo=new MutationObserver(function(){try{place()}catch(e){}});mo.observe(document.body,{childList:true,subtree:true})}
})();
