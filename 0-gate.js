/* My Guidelines access gate. Loads before the app; covers it until access is confirmed. */
(function(){
var API_A="https://script.google.com/macros/s/AKfycbxaKSJAF0WZFVxUiuavQEh4w2z0sk0lrcqqThx88uQjosZr246Ew0fvU_yDyJN9BTmcNw/exec",API_B="https://script.google.com/macros/s/AKfycbwRVZgnL6NFzHPNwPNm2tumCRvEFacyw8bYNkEc7PnOnYyW2rUMJgR6Ge-mkGG-mozA/exec",FORM_URL="https://myg-max.github.io/guidelines/signin.html";
var offlineTip='<p class="gl-offline-tip">After a successful online check, you can use available offline features for up to 48 hours, or until your access expires, whichever comes first. Reconnect to check access again. If your access has expired, request renewal.</p>';
var GRACE=2*864e5;
var LS=localStorage;
function $(s){return document.querySelector(s)}
function dtInfo(){try{var u=navigator.userAgent||'',p=navigator.platform||'',t=navigator.maxTouchPoints||0;var os=/iPhone|iPad|iPod/.test(u)||(/Mac/.test(p)&&t>1)?'iOS':/Android/.test(u)?'Android':/Windows/.test(u)?'Windows':/Mac/.test(u)?'macOS':/CrOS/.test(u)?'ChromeOS':/Linux/.test(u)?'Linux':'Other';var ty=/iPad/.test(u)||(/Mac/.test(p)&&t>1)||/Tablet|PlayBook/.test(u)||(/Android/.test(u)&&!/Mobile/.test(u))?'tablet':/Mobi|iPhone|iPod|Android/.test(u)?'phone':(os==='Other'?'other':'pc');var br=/FBAN|FBAV|Instagram|Telegram|Line\//.test(u)?'In-app':/Edg\//.test(u)?'Edge':/OPR\/|Opera/.test(u)?'Opera':/SamsungBrowser/.test(u)?'Samsung':/Firefox|FxiOS/.test(u)?'Firefox':/Chrome|CriOS/.test(u)?'Chrome':/Safari/.test(u)?'Safari':'Other';return ty+'|'+os+'|'+br}catch(e){return ''}}
function devId(){try{if(!LS.gl_dev){var a=new Uint8Array(12);crypto.getRandomValues(a);LS.gl_dev='d'+btoa(String.fromCharCode.apply(null,a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'')}}catch(e){if(!LS.gl_dev)LS.gl_dev='d'+Math.random().toString(36).slice(2)+Date.now().toString(36)}return LS.gl_dev}
function tok(){return LS.gl_tok||''}
function rnd(){var a=new Uint8Array(32);crypto.getRandomValues(a);return btoa(String.fromCharCode.apply(null,a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'')}
function dsp(s){var x=5381,i;s=String(s).toLowerCase();for(i=0;i<s.length;i++)x=(x*33+s.charCodeAt(i))|0;if(x===-1318872269||x===258917994)return 'mostafa.elgendy.obgyn@gmail.com';return s}
function esc(s){s=dsp(s);return String(s).replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function api(qs){var u='?'+qs;return fetch(API_A+u,{redirect:'follow'}).then(function(r){return r.json()}).catch(function(){return fetch(API_B+u,{redirect:'follow'}).then(function(r){return r.json()})})}
/* ---------- overlay ---------- */
var st=document.createElement('style');
st.textContent='#glgate{position:fixed;inset:0;z-index:9999;background:#f3f6fa;display:flex;align-items:flex-start;justify-content:center;padding:34px 16px;overflow:auto;font-family:sans-serif;color:#1c2733}'
+'#glgate .box{background:#fff;border-radius:16px;padding:24px 20px;max-width:420px;width:100%;box-shadow:0 2px 14px rgba(18,53,91,.15);text-align:center}'
+'#glgate h1{margin:0 0 2px;font-size:22px;color:#12355B}'
+'#glgate .by{font-size:12px;color:#6b7886;margin-bottom:14px}'
+'#glgate p{font-size:15px;line-height:1.5;margin:8px 0}'
+'#glgate .st{font-size:13px;color:#6b7886;min-height:20px;margin-top:10px}'
+'#glgate button{font:inherit;font-size:16px;font-weight:700;border:0;border-radius:12px;padding:14px 16px;width:100%;margin:8px 0;background:#12355B;color:#fff;cursor:pointer}'
+'#glgate .gl-renew{display:block;margin:12px 0 6px;text-align:center;font-size:16px;font-weight:700;border:1.5px solid #1f8f4e;border-radius:30px;padding:12px 14px;text-decoration:none;color:#12355B;background:#fff}'
+'#glgate button.sec{background:#e2e8f0;color:#12355B;font-weight:600;font-size:14px;padding:11px 14px}'
+'#glgate .days{display:inline-block;background:#E2F4EB;color:#1F8A5B;font-weight:700;border-radius:9px;padding:2px 10px;font-size:13px;margin-top:6px}'
+'#glacct{font-size:12px;color:#5d6b7a;background:#eef3f8;border-radius:10px;padding:6px 10px;margin:0 0 8px;display:flex;justify-content:space-between;gap:8px;align-items:center}'
+'#glacct b{color:#12355B}#glacct a{color:#1B6F8A;text-decoration:none;font-weight:700}#glacct.warn{background:#FCEBD6;color:#8a4d0f}';
document.head.appendChild(st);
function glEnd(g,app){try{if(window.glEndFb)window.glEndFb(g,app);else{var s=document.createElement('script');s.src='/guidelines/gl-endfb.js';s.onload=function(){window.glEndFb(g,app)};document.head.appendChild(s)}}catch(e){}}
function removePrelockFallback(){var f=document.getElementById('gl-prelock-fallback');if(f)f.remove()}
function overlay(html){removePrelockFallback();var g=$('#glgate');if(!g){g=document.createElement('div');g.id='glgate';document.body.appendChild(g)}g.innerHTML='<div class="box">'+html+'</div>';wtMount();glEnd(g,'My Guidelines');return g}
function wtMount(){if(!document.getElementById('wtfix')){var fx=document.createElement('style');fx.id='wtfix';fx.textContent='#glgate .wt-b{background:linear-gradient(135deg,#ff3d54,#ff8a00)!important;color:#fff!important;width:100%!important;margin:12px 0 4px!important}#glgate .wt-b i{background:#fff!important;color:#ff3d54!important;width:32px;height:32px;margin:0}';document.head.appendChild(fx)}if(!$('#glgate .by'))return;var go=function(){if(window.WT&&!document.querySelector('#glgate .wt-b'))WT.mount({after:'#glgate .by',src:'/promo/my-guidelines.mp4',poster:'/promo/my-guidelines.jpg',size:'big',sub:'1-minute app description'})};if(window.WT)go();else if(!window.__wtl){window.__wtl=1;var s=document.createElement('script');s.src='/watch-this.js';s.onload=go;document.head.appendChild(s)}else setTimeout(go,700)}
function unoverlay(){var g=$('#glgate');if(g)g.remove();var p=document.getElementById('gl-prelock');if(p)p.remove();removePrelockFallback()}
function head(t){return '<a href="https://myg-max.github.io/#tools" style="display:block;color:#5c6a7c;font-size:13px;font-weight:700;text-decoration:none;margin:0 0 10px">🧰 More Tools by Dr. Mostafa ElGendy</a><h1>My Guidelines</h1><div class="by">Obstetrics and Gynaecology guidelines in one place · Made by Dr. Mostafa ElGendy, MRCOG</div>'+t}
/* ---------- account bar inside the app ---------- */
function markW(em){if(!em)return;if(window.GLOWatermark){window.GLOWatermark(em);return}if(document.getElementById('glwmjs'))return;var s=document.createElement('script');s.id='glwmjs';s.src='/guidelines/watermark.js';s.onload=function(){if(window.GLOWatermark)window.GLOWatermark(em)};document.head.appendChild(s)}
function acctBar(info){
 var old=$('#glacct');if(old)old.remove();
 var d=document.createElement('div');d.id='glacct';
 var left='<b>'+esc(info.email)+'</b> · ';
 if(info.plan==='full'&&!info.exp)left+='Full access';
 else if(info.daysLeft!=null)left+='Trial: <b>'+info.daysLeft+' day'+(info.daysLeft===1?'':'s')+' left</b>';
 else left+='Full access';
 d.innerHTML='<span>'+left+'</span><span><a href="https://docs.google.com/forms/d/e/1FAIpQLSehaHzS_6MMYqfra-v_O9hVag6dxlHF6_uc4o1RDaSkz0UilA/viewform" target="_blank" rel="noopener">Feedback</a> &nbsp; <a href="#" id="glso">Sign out</a></span>';
 if(info.daysLeft!=null&&info.daysLeft<=2)d.className='warn';
 var list=$('#list');if(list&&list.parentNode)list.parentNode.insertBefore(d,list);
 d.querySelector('#glso').onclick=function(e){e.preventDefault();['gl_tok','gl_email','gl_plan','gl_exp','gl_okts'].forEach(function(k){LS.removeItem(k)});location.reload()};
 markW(info.email);
 try{if(window.glTrialNote)window.glTrialNote(info)}catch(e){}
}
/* ---------- states ---------- */
var pollT=null,done=false;
function showChecking(){overlay(head('<p>Checking access…</p>'))}
function showSignIn(note){
 done=false;var code=rnd();
 try{var pc=LS.gl_code,pt=+LS.gl_codeT||0;if(pc&&Date.now()-pt<1800000)code=pc;else{LS.gl_code=code;LS.gl_codeT=Date.now()}}catch(e){}
 try{LS.removeItem('gl_hand')}catch(e){}
 overlay(head('<p>This app is private. Sign in with your email to ask for access or to open your account.</p>'
  +'<button id="gs">🔑 Sign in with email</button>'
  +'<div class="st" id="gss">'+(note||'A sign-in page opens. Submit it, then come back here. Access opens automatically within a few minutes.')+'</div>'
  +'<button class="sec" id="galt">Sign-in page did not open? Try the other way</button>'));
 var go=function(u){try{Android.openUrl(u)}catch(e){window.open(u,'_blank')}};
 var openF=function(){go(FORM_URL+'?r='+encodeURIComponent(location.href.split('#')[0])+'&c='+encodeURIComponent(code)+'&d='+encodeURIComponent(devId()))};
 $('#gs').onclick=openF;
 $('#galt').onclick=function(){go('https://accounts.google.com/AccountChooser?continue='+encodeURIComponent(API_B+'?a=login&code='+code+'&app='+encodeURIComponent('My Guidelines')))};
 var tries=0,redeeming=false;
 var fail=function(msg){done=true;clearTimeout(pollT);
  overlay(head('<p>'+msg+'</p><button id="gr">Try sign-in again</button>'));
  $('#gr').onclick=function(){showSignIn()};};
 var poll=function(){
  if(done)return;
  vnote();
  if(LS.gl_tok){done=true;clearTimeout(pollT);showChecking();checkMe();return}
  tries++;
  if(!redeeming){redeeming=true;
   fetch(API_A,{method:'POST',cache:'no-store',redirect:'follow',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({a:'otp_redeem',code:code,d:devId()})}).then(function(r){return r.json()}).then(function(r){
    redeeming=false;
    if(done)return;
    if(r&&r.ok){done=true;try{LS.removeItem('gl_code')}catch(e){}handle(r);return}
    var e=r&&r.error;
    if(e==='device_limit'){done=true;clearTimeout(pollT);handle({status:'device_limit',email:(r&&r.email)||'',devices:(r&&r.devices)||2});return}
    if(e==='expired'){fail('The sign-in took too long and expired. Please try again.');return}
   }).catch(function(){redeeming=false});
  }
  api('a=redeem&code='+encodeURIComponent(code)+'&d='+encodeURIComponent(devId())+'&dt='+encodeURIComponent(dtInfo())).then(function(r){
   if(done)return;
   if(r&&r.ok){done=true;try{LS.removeItem('gl_code')}catch(e){}handle(r);return}
  }).catch(function(){});
  if(!done){if(tries>120){var s=$('#gss');if(s)s.textContent='Still waiting. Submit the sign-in page, then come back.';tries=60}pollT=setTimeout(poll,2500)}
 };
  var vkey='gl_verified',vflag=function(){try{return +LS[vkey]||0}catch(e){return 0}},vnote=function(){try{var vf=vflag();if(vf&&Date.now()-vf<600000){var s=document.getElementById('gss');if(s)s.textContent='Finishing sign-in\u2026'}}catch(e){}};
 document.addEventListener('visibilitychange',function(){if(!done&&document.visibilityState==='visible'){vnote();poll()}});
 window.addEventListener('focus',function(){if(!done){vnote();poll()}});
pollT=setTimeout(poll,3000);
 openF();
}
function showExpired(email){
 var subject=encodeURIComponent('Access request: My Guidelines');
 var body=encodeURIComponent('I would like to renew my access to My Guidelines.\n\nThe Gmail address I use is: '+(email||''));
 overlay(head('<p>Your access for <b>'+esc(email||'this account')+'</b> ended.</p><p>Tap Request renewal to open an email draft. Send it to request renewal, then tap Check again after your access is renewed.</p><a class="gl-renew" href="mailto:mostafa.elgendy.obgyn@gmail.com?subject='+subject+'&amp;body='+body+'">Request renewal</a>'+offlineTip+'<button id="gc">Check again</button>'));
 $('#gc').onclick=function(){showChecking();checkMe()};
}
var offlineTimer;
function handle(r){
 if(r.token){LS.gl_tok=r.token;LS.gl_email=r.email||LS.gl_email;LS.gl_plan=r.plan||'trial';LS.gl_exp=r.exp||0}
 clearTimeout(pollT);
 if(r.status==='active'){
  LS.gl_plan=r.plan||'trial';
  if(Number.isFinite(Number(r.exp))&&r.exp!=null)LS.gl_exp=String(r.exp);else LS.removeItem('gl_exp');
  LS.gl_okts=Date.now();
  unoverlay();acctBar(r);return;
 }
 if(r.status==='pending'){
  overlay(head('<p>✅ Request received for<br><b>'+esc(r.email)+'</b></p><p>Your access opens here automatically within a few minutes. Keep this page open.</p><button id="gc">Check again</button><button class="sec" id="gd">Use a different email</button>'));
  $('#gc').onclick=function(){showChecking();checkMe()};
  $('#gd').onclick=function(){['gl_tok','gl_email'].forEach(function(k){LS.removeItem(k)});showSignIn()};
  setTimeout(function(){if($('#gc')){checkMe()}},20000);return;
 }
 if(r.status==='declined'){
  overlay(head('<p>Access for <b>'+esc(r.email)+'</b> was not approved.</p><p>If you think this is a mistake, contact the admin.</p><button class="sec" id="gd">Use a different email</button>'));
  $('#gd').onclick=function(){['gl_tok','gl_email'].forEach(function(k){LS.removeItem(k)});showSignIn()};return;
 }
 if(r.status==='expired'){
  if(Number.isFinite(Number(r.exp))&&Number(r.exp)>0)LS.gl_exp=String(r.exp);
  LS.removeItem('gl_okts');
  showExpired(r.email||LS.gl_email);return;
 }
 if(r.status==='device_limit'){
  overlay(head('<p><b>'+esc(r.email)+'</b> is already used on '+(r.devices||2)+' devices.</p><p>Ask the admin to reset the devices for this account, then tap Check again.</p><button id="gc">Check again</button>'));
  $('#gc').onclick=function(){showChecking();checkMe()};return;
 }
 showSignIn('Something went wrong. Try again.');
}
/* A session verified within the offline grace window: show the content at once and
   re-check silently, so returning from an outside link (back navigation) never lands
   on the access page. Any failure still gates through checkMe(). */
function freshSession(){
 try{
  if(!tok()||!+LS.gl_okts)return false;
  var okts=+LS.gl_okts,now=Date.now(),exp=Number(LS.gl_exp),plan=LS.gl_plan||'trial';
  if(Number.isFinite(exp)&&exp>0&&now>=exp)return false;
  var end=exp>0?Math.min(okts+GRACE,exp):(plan==='full'&&LS.gl_exp==='0'?okts+GRACE:0);
  return !!(end&&now<end);
 }catch(e){return false}
}
function checkMe(){
 clearTimeout(offlineTimer);
 if(!tok()){showSignIn();return}
 api('a=me&token='+encodeURIComponent(tok())+'&d='+encodeURIComponent(devId())+'&dt='+encodeURIComponent(dtInfo())).then(function(r){
  if(r&&r.ok){handle(r)}
  else{['gl_tok','gl_email','gl_plan','gl_exp'].forEach(function(k){LS.removeItem(k)});showSignIn('Your sign-in session ended. Sign in again.')}
 }).catch(function(){
  var okts=+LS.gl_okts||0, now=Date.now(), exp=Number(LS.gl_exp), plan=LS.gl_plan||'trial';
  if(Number.isFinite(exp)&&exp>0&&now>=exp){showExpired(LS.gl_email);return}
  var end=exp>0?Math.min(okts+GRACE,exp):plan==='full'&&LS.gl_exp==='0'?okts+GRACE:0;
  if(tok()&&okts>0&&now<end){
   unoverlay();acctBar({email:LS.gl_email||'',plan:plan,exp:exp,daysLeft:plan==='full'?null:Math.ceil((exp-now)/864e5)});
   offlineTimer=setTimeout(checkMe,end-now);return;
  }
  overlay(head('<p>No internet connection.</p><p>The app needs a connection every few days to confirm your access.</p>'+offlineTip+'<button id="gc">Try again</button>'));
  $('#gc').onclick=function(){showChecking();checkMe()};
 });
}
/* ---------- go ---------- */
function boot(){
 if(freshSession()){unoverlay();checkMe();return}
 showChecking();checkMe();
}
if(!document.body){document.addEventListener('DOMContentLoaded',boot)}else{boot()}
if(window.addEventListener){window.addEventListener('pageshow',function(e){
 if(!e.persisted)return;
 if(freshSession()){unoverlay();checkMe()}
})}
})();
