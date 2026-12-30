/* My programs shell: the same three things every app gets.
   - a live "Updated <date>" stamp (deploy stamp, the page's own date, and the
     repo's latest commit, cached for 6 hours, never in the future)
   - a red Refresh that really reloads from the network
   - an exit door that closes the app where it can, otherwise shows the playful
     exit screen, and lets the phone's Back button leave too
   - an optional Android install button when the program has its own APK
   Configure from the script tag:
     data-name  the program name (shown on the exit screen)
     data-accent  the program's colour (optional)
     data-apk   APK file name, relative to this script (optional)
     data-ready CSS selector; the shell waits for it before appearing (optional)
*/
(function(){
'use strict';
var me=document.currentScript||(function(){var s=document.getElementsByTagName('script');return s[s.length-1]})();
var CFG=me&&me.dataset?me.dataset:{};
var NAME=CFG.name||document.title||'This program';
var ACCENT=CFG.accent||'#12355B';
var APK=CFG.apk||'';
var READY=CFG.ready||'';
var HIDE=CFG.hideinstall||'';
var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var CKEY='myg_upd_v1';

var CSS=[
 '#mygShell{display:flex;align-items:center;gap:7px;padding:4px 10px;background:'+ACCENT+';color:#fff;font:600 11px/1 system-ui,-apple-system,sans-serif;box-shadow:0 1px 3px rgba(9,30,45,.18);position:relative;z-index:2147483000}',
 '#mygShell .ms-date{white-space:nowrap;letter-spacing:.1px;opacity:.95}',
 '#mygShell .ms-sp{flex:1 1 auto}',
 '#mygShell button{width:26px;height:26px;min-height:0;padding:0;border-radius:50%;border:0;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;line-height:0;flex:none}',
 '#mygShell .ms-rf{background:#C62828;color:#fff;border:1px solid #8E1F1F}',
 '#mygShell .ms-ex{background:rgba(255,255,255,.18);color:#fff;border:1px solid rgba(255,255,255,.45)}',
 '#mygShell .ms-ap{background:rgba(255,255,255,.18);color:#fff;border:1px solid rgba(255,255,255,.45)}',
 '#mygShell svg{width:14px;height:14px;display:block}',
 '#mygExit{position:fixed;inset:0;z-index:2147483600;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(180deg,#08192A,#0A2E28);color:#fff;font-family:system-ui,-apple-system,sans-serif;text-align:center;padding:32px}',
 '#mygExit .xw{font-size:26px;font-weight:700}',
 '#mygExit .xw i{display:inline-block;width:9px;height:9px;border-radius:50%;background:#1FA97F;margin-left:8px;vertical-align:middle}',
 '#mygExit h2{margin:22px 0 0;font-size:23px;font-weight:700;color:#fff}',
 '#mygExit p{margin:12px 0 0;font-size:14px;color:#7ED6BC;font-weight:600;max-width:310px;line-height:1.5}',
 '#mygExit .xb{display:flex;gap:10px;margin-top:26px;flex-wrap:wrap;justify-content:center}',
 '#mygExit button{border-radius:22px;padding:11px 18px;font:700 13px system-ui,sans-serif;cursor:pointer;display:inline-flex;align-items:center}',
 '#mygExit .xback{background:#E9C46A;border:1px solid #E9C46A;color:#0A2E28}',
 '#mygExit .xout{background:none;border:1px solid rgba(255,255,255,.3);color:#D7DEE4;font-weight:600}',
 '#mygExit p.pulse{animation:xpulse .6s ease}',
 '@keyframes xpulse{0%,100%{opacity:1}50%{opacity:.35}}'
].join('');

function fmt(d){return d.getDate()+' '+MON[d.getMonth()]+' '+d.getFullYear()}
function today(){var n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())}
function parseAny(s){
 if(!s)return null;
 var m=String(s).match(/(\d{1,2})\s+([A-Za-z]{3})[a-z]*\.?\s+(\d{4})/);
 if(m){var i=MON.map(function(x){return x.toLowerCase()}).indexOf(m[2].toLowerCase());if(i>=0)return new Date(+m[3],i,+m[1])}
 var k=String(s).match(/(\d{4})-(\d{2})-(\d{2})/);
 if(k)return new Date(+k[1],+k[2]-1,+k[3]);
 return null;
}
var best=null;
function take(d){if(d&&(!best||d>best))best=d}
take(parseAny(window.MYG_UPDATED));
take(parseAny(window.DATA_DATE));
function stamp(){var t=today();return best&&best>t?t:(best||t)}

function css(){if(document.getElementById('msCss'))return;var s=document.createElement('style');s.id='msCss';s.textContent=CSS;(document.head||document.documentElement).appendChild(s)}

function hardReload(){
 var b=document.getElementById('msRf');if(b)b.style.opacity='.55';
 try{if(navigator.serviceWorker&&navigator.serviceWorker.getRegistrations)navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){try{r.unregister()}catch(e){}})})}catch(e){}
 try{if(window.caches&&caches.keys)caches.keys().then(function(ks){ks.forEach(function(k){try{caches.delete(k)}catch(e){}})})}catch(e){}
 try{localStorage.removeItem(CKEY)}catch(e){}
 var u=location.pathname+'?r='+Date.now();
 try{
  fetch(u,{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(html){
   if(!html||html.length<200)throw 0;
   document.open();document.write(html);document.close();
  }).catch(function(){location.replace(u)});
 }catch(e){location.replace(u)}
}

function isStandalone(){try{return (window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true}catch(e){return false}}

function showExit(){
 if(document.getElementById('mygExit'))return;
 var d=document.createElement('div');d.id='mygExit';
 var w=document.createElement('div');w.className='xw';w.textContent=NAME;w.appendChild(document.createElement('i'));
 var h=document.createElement('h2');h.textContent='Leaving already?';
 var p=document.createElement('p');
 p.textContent=isStandalone()?'Close the app whenever you are ready, or press Back once more.':'Press Back once more, or close the tab, to leave.';
 var row=document.createElement('div');row.className='xb';
 var back=document.createElement('button');back.type='button';back.className='xback';
 back.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" style="width:14px;height:14px;vertical-align:-2px;margin-right:5px"><circle cx="12" cy="12" r="9"/><path d="M8.5 14c.9 1.1 2.1 1.7 3.5 1.7s2.6-.6 3.5-1.7"/></svg>Return to application';
 back.addEventListener('click',function(){var n=document.getElementById('mygExit');if(n)n.remove();arm()});
 var out=document.createElement('button');out.type='button';out.className='xout';
 out.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" style="width:14px;height:14px;vertical-align:-2px;margin-right:5px"><circle cx="12" cy="12" r="9"/><path d="M9 15.5c.8-1 1.8-1.5 3-1.5s2.2.5 3 1.5"/></svg>Sure, exit';
 out.addEventListener('click',function(){
  try{window.close()}catch(e){}
  var q=document.getElementById('mygExit');if(!q)return;
  var line=q.querySelector('p');
  if(line){line.textContent="The browser won't close it for me. Press Back once more, or use its close button.";line.classList.remove('pulse');void line.offsetWidth;line.classList.add('pulse')}
 });
 row.appendChild(back);row.appendChild(out);
 d.appendChild(w);d.appendChild(h);d.appendChild(p);d.appendChild(row);
 document.body.appendChild(d);
}
function arm(){try{history.pushState({mygBack:1},'',location.href)}catch(e){}}
window.addEventListener('popstate',function(){
 if(document.getElementById('mygExit')){try{window.close()}catch(e){}return}
 showExit();
});

function download(){
 var a=document.createElement('a');a.href=APK;a.download=APK.split('/').pop();a.rel='noopener';a.style.display='none';
 document.body.appendChild(a);try{a.click()}catch(e){location.href=APK}
 setTimeout(function(){if(a.parentNode)a.parentNode.removeChild(a)},4000);
}

function apiStamp(cb){
 var c=null;try{c=JSON.parse(localStorage.getItem(CKEY)||'null')}catch(e){}
 if(c&&c.d&&(Date.now()-c.t)<21600000){cb(c.d);return}
 var x=new XMLHttpRequest();
 x.open('GET','https://api.github.com/repos/myg-max/guidelines/commits?per_page=1',true);
 x.timeout=6000;
 x.onload=function(){var d=null;try{d=JSON.parse(x.responseText)[0].commit.committer.date}catch(e){}
  if(d){try{localStorage.setItem(CKEY,JSON.stringify({d:d,t:Date.now()}))}catch(e){}}
  cb(d)};
 x.onerror=x.ontimeout=function(){cb(null)};
 try{x.send()}catch(e){cb(null)}
}

var built=false;
function build(){
 if(built||document.getElementById('mygShell'))return;
 if(APK&&HIDE){
  try{var hs=document.querySelectorAll(HIDE);for(var hi=0;hi<hs.length;hi++)hs[hi].style.display='none'}catch(e){}
 }
 if(READY){
  var gate=document.querySelector(READY);
  if(!gate)return;
  var gs=getComputedStyle(gate);
  if(gs.display==='none'||gs.visibility==='hidden')return;
  if(gate.getBoundingClientRect().height<1)return;
 }
 if(!document.body)return;
 css();
 var bar=document.createElement('div');bar.id='mygShell';
 var dt=document.createElement('span');dt.className='ms-date';dt.textContent='Updated '+fmt(stamp());bar.appendChild(dt);
 if(APK){
  var ap=document.createElement('button');ap.type='button';ap.className='ms-ap';ap.title='Download the Android app';ap.setAttribute('aria-label','Download the Android app');
  ap.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v11"/><path d="M7.5 10 12 14.5 16.5 10"/><path d="M5 19h14"/></svg>';
  ap.addEventListener('click',function(e){e.preventDefault();download()});
  bar.appendChild(ap);
 }
 var rf=document.createElement('button');rf.type='button';rf.id='msRf';rf.className='ms-rf';rf.title='Refresh';rf.setAttribute('aria-label','Refresh');
 rf.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 12a8.5 8.5 0 1 1-2.5-6"/><path d="M20.5 3.5v5h-5"/></svg>';
 rf.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();hardReload()});
 bar.appendChild(rf);
 var ex=document.createElement('button');ex.type='button';ex.className='ms-ex';ex.title='Exit';ex.setAttribute('aria-label','Exit '+NAME);
 ex.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5"/><path d="M7 12h12"/><path d="M15.5 8.5 19 12l-3.5 3.5"/></svg>';
 ex.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();showExit()});
 bar.appendChild(ex);
 if(document.body.firstChild){document.body.insertBefore(bar,document.body.firstChild)}else{document.body.appendChild(bar)}
 built=true;
 apiStamp(function(d){take(parseAny(d));dt.textContent='Updated '+fmt(stamp())});
 arm();
}
function tick(){try{build();if(APK&&HIDE){var hs=document.querySelectorAll(HIDE);for(var i=0;i<hs.length;i++){if(hs[i].style.display!=='none')hs[i].style.display='none'}}}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tick);else tick();
setInterval(tick,1200);
if(window.MutationObserver&&document.documentElement){new MutationObserver(function(){if(!built)tick()}).observe(document.documentElement,{childList:true,subtree:true})}
})();
