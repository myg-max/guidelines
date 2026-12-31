/* My programs shell: the same things every app gets.
   - a live "Updated <date>" stamp (deploy stamp, the page's own date, and the
     repo's latest commit, cached for 6 hours, never in the future)
   - a red Refresh that really reloads from the network
   - an exit door that closes the app where it can, otherwise shows the playful
     exit screen, and lets the phone's Back button leave too
   - an optional Android install button when the program has its own APK
   - optional adoption of the app's own controls into the strip: the Tips bar,
     the language menu and the dark-mode toggle
   Configure from the script tag:
     data-name    the program name (shown on the exit screen)
     data-accent  the program's colour (optional)
     data-apk     APK file name, relative to this script (optional)
     data-ready   CSS selector; the shell waits for it before appearing (optional)
     data-hide    CSS selector list of page blocks the strip replaces (optional)
     data-tips    CSS selector of the app's <details> Tips bar (optional)
     data-lang    CSS selector of the app's [data-locale-control] host (optional)
     data-theme   CSS selector of the app's dark-mode toggle button (optional)
*/
(function(){
'use strict';
var me=document.currentScript||(function(){var s=document.getElementsByTagName('script');return s[s.length-1]})();
var CFG=me&&me.dataset?me.dataset:{};
var NAME=CFG.name||document.title||'This program';
var ACCENT=CFG.accent||'#12355B';
var APK=CFG.apk||'';
var READY=CFG.ready||'';
var HIDE=CFG.hide||CFG.hideinstall||'';
var TIPS=CFG.tips||'';
var LANG=CFG.lang||'';
var THEME=CFG.theme||'';
var UPDKEY=CFG.updateKey||'';
var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var CKEY='myg_upd_v1';

var CSS=[
 '#mygShell{display:flex;align-items:center;justify-content:center;gap:6px;min-height:34px;line-height:0;padding:4px 10px;background:'+ACCENT+';color:#fff;font:600 11px/1 system-ui,-apple-system,sans-serif;box-shadow:0 1px 3px rgba(9,30,45,.18);position:relative;z-index:2147483000}',
 '#mygShell .ms-date{white-space:nowrap;letter-spacing:.1px;opacity:.95;overflow:hidden;text-overflow:ellipsis;flex:0 1 auto}',
 '#mygShell .ms-name{font-weight:800;letter-spacing:.2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:0 1 auto;max-width:44vw}',
 '#mygShell .ms-date{opacity:.78;font-weight:600}',
 '@media (max-width:430px){#mygShell .ms-date{display:none}}',
 '#mygShell .ms-sp{flex:1 1 auto}',
 '#mygShell button{width:26px;height:26px;min-height:0;padding:0;border-radius:50%;border:0;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;line-height:0;flex:none}',
 '#mygShell .ms-rf{background:#C62828;color:#fff;border:1px solid #8E1F1F}',
 '#mygShell .ms-ex,#mygShell .ms-ap,#mygShell .ms-lb{background:rgba(255,255,255,.18);color:#fff;border:1px solid rgba(255,255,255,.45)}',
 '#mygShell svg{width:14px;height:14px;display:block}',
 '#mygShell .ms-ap.ms-new{background:#FFC43D!important;color:#3A2200!important;border-color:#FFD97A!important;box-shadow:0 0 0 2px rgba(255,196,61,.55),0 0 10px rgba(255,196,61,.85);animation:msPulse 1.8s ease-in-out infinite}',
 '#mygShell .ms-ap.ms-new svg{stroke:#3A2200}',
 '@keyframes msPulse{0%,100%{box-shadow:0 0 0 2px rgba(255,196,61,.45),0 0 6px rgba(255,196,61,.6)}50%{box-shadow:0 0 0 3px rgba(255,196,61,.85),0 0 14px rgba(255,196,61,1)}}',
 /* Tips, adopted from the app's own <details> bar */
 '#mygShell .ms-tips{position:relative;flex:none;display:flex;align-items:center;justify-content:center;height:26px;margin:0;padding:0;border:0;background:none;line-height:0}',
 '#mygShell .ms-tips details{margin:0!important;padding:0!important;border:0!important;background:none!important;display:block!important;line-height:0!important;font-size:0!important}',
 '#mygShell .ms-tips summary{margin:0!important;line-height:0!important}',
 '#mygShell .ms-tips summary{width:26px;height:26px;min-height:0;padding:0;border-radius:50%;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.45);box-shadow:none;animation:none;display:flex;align-items:center;justify-content:center;color:#fff;gap:0;list-style:none;cursor:pointer}',
 '#mygShell .ms-tips summary::-webkit-details-marker{display:none}',
 '#mygShell .ms-tips summary>span{display:none}',
 '#mygShell .ms-tips summary>.calc-tips-arrow{display:none}',
 '#mygShell .ms-tips summary>svg{width:14px;height:14px;flex:none}',
 '#mygShell .ms-tips details[open]>summary{border-radius:50%;box-shadow:none;animation:none}',
 '#mygShell .ms-panel{position:absolute;top:calc(100% + 6px);right:8px;left:auto;width:min(94vw,340px);max-height:66vh;overflow:auto;display:none;grid-template-columns:1fr;gap:8px;padding:10px;border:1px solid #ffbf8a;border-radius:12px;background:#fff7ed;color:#143344;z-index:2147483002;box-shadow:0 12px 30px rgba(9,30,45,.3)}',
 '#mygShell .ms-panel.on{display:grid}',
 '#mygShell .ms-badge{position:absolute;top:-3px;right:-5px;min-width:13px;height:13px;padding:0 3px;border-radius:8px;background:#FFC43D;color:#3A2200;font:800 9px/13px system-ui,sans-serif;text-align:center;pointer-events:none}',
 '#mygShell .ms-tips summary>svg{width:14px;height:14px;flex:none}',
 '#mygShell .ms-tips.is-new summary{background:#FFC43D;border-color:#FFD97A;color:#3A2200;box-shadow:0 0 0 2px rgba(255,196,61,.45)}',
 '#mygShell .ms-tips.is-read summary{opacity:.62}',
 /* Language: the app's own <select> stays in the DOM, driven by our compact menu */
 '#mygShell .ms-lang{position:relative;flex:none;display:flex;align-items:center;justify-content:center;height:26px;line-height:0}',
 '#mygShell .ms-lhost{position:absolute!important;width:1px!important;height:1px!important;margin:0!important;padding:0!important;border:0!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;opacity:0!important;pointer-events:none!important;display:block!important}',
 '#mygShell .ms-menu{position:absolute;top:calc(100% + 8px);right:0;min-width:186px;max-height:64vh;overflow:auto;background:#fff;border:1px solid #cfe0e3;border-radius:12px;padding:6px;box-shadow:0 12px 30px rgba(9,30,45,.3);z-index:2147483002;display:none}',
 '#mygShell .ms-menu.on{display:block}',
 '#mygShell .ms-menu button{display:block;width:100%;height:auto;min-height:0;text-align:left;background:none;border:0;border-radius:8px;padding:8px 10px;font:600 13px/1.3 system-ui,sans-serif;color:#143344;cursor:pointer}',
 '#mygShell .ms-menu button:hover{background:#eef7f6}',
 '#mygShell .ms-menu button[aria-current="true"]{background:#e3f4ef;color:#0b6b5e}',
 /* Dark mode: the app's own button, shown as an icon */
 '#mygShell .ms-th{width:26px!important;height:26px!important;min-height:0!important;padding:0!important;font-size:0!important;line-height:0!important;overflow:hidden;border-radius:50%!important;background:rgba(255,255,255,.18)!important;border:1px solid rgba(255,255,255,.45)!important;color:#fff!important;display:inline-flex!important;align-items:center!important;justify-content:center!important}',
 '#mygShell .ms-th{background-image:url("data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%23ffffff%22%20stroke-width=%222%22%20stroke-linecap=%22round%22%20stroke-linejoin=%22round%22%3E%3Cpath%20d=%22M20%2014.5A8.5%208.5%200%200%201%209.5%204a8.5%208.5%200%201%200%2010.5%2010.5z%22/%3E%3C/svg%3E")!important;background-repeat:no-repeat!important;background-position:center!important;background-size:14px 14px!important}',
 '#mygShell .ms-th[aria-pressed="true"]{background-image:url("data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%23ffffff%22%20stroke-width=%222%22%20stroke-linecap=%22round%22%3E%3Ccircle%20cx=%2212%22%20cy=%2212%22%20r=%224.2%22/%3E%3Cpath%20d=%22M12%202.5v2.2M12%2019.3v2.2M2.5%2012h2.2M19.3%2012h2.2M5.2%205.2l1.6%201.6M17.2%2017.2l1.6%201.6M18.8%205.2l-1.6%201.6M6.8%2017.2l-1.6%201.6%22/%3E%3C/svg%3E")!important}',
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

function hideAll(){
 if(!HIDE)return;
 var parts=HIDE.split(',');
 for(var p=0;p<parts.length;p++){
  var sel=parts[p].replace(/^\s+|\s+$/g,'');if(!sel)continue;
  try{var hs=document.querySelectorAll(sel);for(var i=0;i<hs.length;i++){if(hs[i].style.display!=='none')hs[i].style.display='none'}}catch(e){}
 }
}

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
var armedHref=null,lastHref=null;
function arm(){armedHref=location.href;lastHref=location.href;try{history.pushState({mygBack:1},'','')}catch(e){}}
window.addEventListener('hashchange',function(){lastHref=location.href});
window.addEventListener('popstate',function(){
 var prev=lastHref;lastHref=location.href;
 if(document.getElementById('mygExit')){try{window.close()}catch(e){}return}
 /* The app moved inside itself (a calculator, a guideline): never treat that as leaving. */
 var h=(location.hash||'').replace('#','');
 if(h)return;
 if(prev&&prev!==armedHref&&(prev.split('#')[1]||''))return;
 showExit();
});

function verNum(v){var m=String(v||'').match(/[0-9]+(?:\.[0-9]+)*/);if(!m)return 0;var p=m[0].split('.'),n=0,i;for(i=0;i<p.length;i++)n=n*1000+(+p[i]||0);return n}
var updDone=false;
function checkUpdate(btn){
 if(updDone||!btn||!APK)return;
 var inst=window.MYG_APK_VERSION;
 if(!inst)return;
 updDone=true;
 function apply(latest){
  if(!latest)return;
  if(verNum(latest)>verNum(inst)){
   btn.classList.add('ms-new');
   btn.title='Update available (v'+latest+') - tap to download';
   btn.setAttribute('aria-label','Update available, version '+latest+', tap to download');
  }
 }
 var C='myg_apkv1',hit=null;
 try{hit=JSON.parse(localStorage.getItem(C)||'null')}catch(e){}
 if(hit&&hit.d!==undefined&&(Date.now()-hit.t)<21600000){apply(hit.d);return}
 try{
  fetch('/apk-versions.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){
   if(!j)return;
   var key=UPDKEY||APK.split('/').pop().replace(/\.apk$/i,'');
   var e=j[key]||j[String(key).toLowerCase()];
   var latest=e&&(e.version||e.v);
   try{localStorage.setItem(C,JSON.stringify({d:latest||'',t:Date.now()}))}catch(e2){}
   apply(latest);
  }).catch(function(){});
 }catch(e){}
}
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

function icon(d){var b=document.createElement('button');b.type='button';b.innerHTML=d;return b}

/* Tips: the app's own <details> bar, shown as one round button that opens its panel. */
function adoptTips(bar){
 var el=null;try{el=document.querySelector(TIPS)}catch(e){}
 if(!el)return false;
 var host=document.createElement('div');host.className='ms-tips';
 host.appendChild(el);

 var sum=el.querySelector('summary');
 if(sum){
  if(!sum.getAttribute('aria-label'))sum.setAttribute('aria-label','Tips');
  var sv=sum.querySelector('svg');
  if(sv){
   sv.setAttribute('fill','none');
   sv.innerHTML='<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.5.4.9 1 .9 1.7V16h5.4v-.5c0-.7.4-1.3.9-1.7A6 6 0 0 0 12 3z"/>';
  }
  var seenKey='myg_tips_seen_'+NAME;
  /* Tips are tracked by their own id (the calc-tip-<name> class), never by their
     visible text: the text is rewritten when the app switches language, which used
     to make every visit look like a new tip and kept the bulb lit. */
  function tipIds(){
   /* The shell moves the tip grid out of the details element, so look for the
      tips across the document instead of inside the panel. */
   var list=[].slice.call(document.querySelectorAll('.calc-tip')),out=[];
   for(var i=0;i<list.length;i++){
    var n=list[i],m=(n.className||'').match(/calc-tip-([a-z0-9_-]+)/i);
    out.push(m?m[1]:(n.id||('tip'+i)));
   }
   return out;
  }
  function stored(){try{var v=JSON.parse(localStorage.getItem(seenKey)||'[]');return v&&v.length?v:[]}catch(e){return []}}
  function isRead(){
   var have=stored(),now=tipIds();
   if(!now.length)return true;
   for(var i=0;i<now.length;i++){if(have.indexOf(now[i])<0)return false}
   return true;
  }
  function paintBulb(){host.classList.toggle('is-read',isRead());host.classList.toggle('is-new',!isRead())}
  function markRead(){
   var have=stored(),now=tipIds();
   for(var i=0;i<now.length;i++){if(have.indexOf(now[i])<0)have.push(now[i])}
   try{localStorage.setItem(seenKey,JSON.stringify(have))}catch(e){}
   paintBulb();
  }
  paintBulb();
  /* the tips may render after the shell builds: re-check a few times */
  setTimeout(paintBulb,800);setTimeout(paintBulb,2500);setTimeout(paintBulb,6000);
  el.addEventListener('toggle',function(){if(el.open)markRead();else paintBulb()});
 }
 bar.appendChild(host);
 var grid=el.querySelector('.calc-tip-grid');
 if(grid){
  grid.classList.add('ms-panel');
  bar.appendChild(grid);
  function paint(){if(el.open)grid.classList.add('on');else grid.classList.remove('on')}
  el.addEventListener('toggle',paint);
  el.addEventListener('click',function(){setTimeout(paint,0)});
  grid.addEventListener('click',function(e){
   var a=e.target&&e.target.closest?e.target.closest('a'):null;
   if(a){el.open=false;grid.classList.remove('on')}
  });
  document.addEventListener('click',function(e){
   if(!host.contains(e.target)&&!grid.contains(e.target)){grid.classList.remove('on');if(el.open)el.open=false}
  });
  paint();
 }
 return true;
}

/* Language: keep the app's own <select> (so its locale logic still runs), drive it from a compact menu. */
function adoptLang(bar){
 var host=null;try{host=document.querySelector(LANG)}catch(e){}
 if(!host)return false;
 var wrap=document.createElement('div');wrap.className='ms-lang';
 host.classList.add('ms-lhost');
 wrap.appendChild(host);
 var btn=icon('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.5 9.5h17"/><path d="M3.5 14.5h17"/><path d="M12 3a15 15 0 0 1 0 18"/><path d="M12 3a15 15 0 0 0 0 18"/></svg>');
 btn.className='ms-lb';btn.title='Language';btn.setAttribute('aria-label','Language');
 var menu=document.createElement('div');menu.className='ms-menu';menu.setAttribute('role','menu');
 function fill(){
  var sel=host.querySelector('select');if(!sel)return;
  menu.innerHTML='';
  for(var i=0;i<sel.options.length;i++){
   var o=sel.options[i];
   var b=document.createElement('button');b.type='button';b.setAttribute('role','menuitem');
   b.textContent=o.textContent||o.value;b.lang=o.lang||'';b.dir=o.dir||'auto';
   if(o.value===sel.value)b.setAttribute('aria-current','true');
   (function(v){b.addEventListener('click',function(ev){
    ev.preventDefault();ev.stopPropagation();
    sel.value=v;
    try{sel.dispatchEvent(new Event('change',{bubbles:true}))}catch(e){}
    menu.classList.remove('on');
   })})(o.value);
   menu.appendChild(b);
  }
 }
 btn.addEventListener('click',function(e){
  e.preventDefault();e.stopPropagation();
  fill();menu.classList.toggle('on');
 });
 document.addEventListener('click',function(e){if(!wrap.contains(e.target))menu.classList.remove('on')});
 wrap.appendChild(btn);wrap.appendChild(menu);
 bar.appendChild(wrap);
 return true;
}

/* Dark mode: the app's own button, shown as a moon/sun icon. */
function adoptTheme(bar){
 var t=null;try{t=document.querySelector(THEME)}catch(e){}
 if(!t)return false;
 t.classList.add('ms-th');
 if(!t.getAttribute('aria-label'))t.setAttribute('aria-label','Dark mode');
 bar.appendChild(t);
 return true;
}

var built=false;
function build(){
 if(built||document.getElementById('mygShell'))return;
 hideAll();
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
 var nm=document.createElement('span');nm.className='ms-name';nm.textContent=NAME;bar.appendChild(nm);
 var dt=document.createElement('span');dt.className='ms-date';dt.textContent='\u00b7 Updated '+fmt(stamp());bar.appendChild(dt);
 var sp=document.createElement('span');sp.className='ms-sp';bar.appendChild(sp);
 if(APK){
  var ap=icon('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v11"/><path d="M7.5 10 12 14.5 16.5 10"/><path d="M5 19h14"/></svg>');
  ap.className='ms-ap';ap.title='Download the Android app';ap.setAttribute('aria-label','Download the Android app');
  ap.addEventListener('click',function(e){e.preventDefault();download()});
  bar.appendChild(ap);
  setTimeout(function(){checkUpdate(ap)},300);
 }
 if(TIPS)adoptTips(bar);
 if(LANG)adoptLang(bar);
 if(THEME)adoptTheme(bar);
 var rf=icon('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 12a8.5 8.5 0 1 1-2.5-6"/><path d="M20.5 3.5v5h-5"/></svg>');
 rf.id='msRf';rf.className='ms-rf';rf.title='Refresh';rf.setAttribute('aria-label','Refresh');
 rf.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();hardReload()});
 bar.appendChild(rf);
 var ex=icon('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5"/><path d="M7 12h12"/><path d="M15.5 8.5 19 12l-3.5 3.5"/></svg>');
 ex.className='ms-ex';ex.title='Exit';ex.setAttribute('aria-label','Exit '+NAME);
 ex.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();showExit()});
 bar.appendChild(ex);
 if(document.body.firstChild){document.body.insertBefore(bar,document.body.firstChild)}else{document.body.appendChild(bar)}
 built=true;
 apiStamp(function(d){take(parseAny(d));dt.textContent='\u00b7 Updated '+fmt(stamp())});
 arm();
}
function tick(){try{build();hideAll();var b=document.querySelector('#mygShell .ms-ap');if(b&&!updDone)checkUpdate(b)}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tick);else tick();
setInterval(tick,1200);
if(window.MutationObserver&&document.documentElement){new MutationObserver(function(){if(!built)tick()}).observe(document.documentElement,{childList:true,subtree:true})}
})();
