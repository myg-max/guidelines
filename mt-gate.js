/* Timing of Birth access gate. Loads before the app; covers it until access is confirmed. */
(function(){
var API_A="https://script.google.com/macros/s/AKfycbxaKSJAF0WZFVxUiuavQEh4w2z0sk0lrcqqThx88uQjosZr246Ew0fvU_yDyJN9BTmcNw/exec",API_B="https://script.google.com/macros/s/AKfycbwzk7Vg8j9cv52qrZx5AeeuMN6Ioz7eZKup5JOzUPd6I_mqHahTwBGM0WCr6LjXZKyV/exec",FORM_URL="https://myg-max.github.io/guidelines/signin.html?c=CODEXCODEXCODEXCODEXCODE";
var GRACE=7*864e5;
var LS=localStorage;
function $(s){return document.querySelector(s)}
function devId(){try{if(!LS.mt_dev){var a=new Uint8Array(12);crypto.getRandomValues(a);LS.mt_dev='d'+btoa(String.fromCharCode.apply(null,a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'')}}catch(e){if(!LS.mt_dev)LS.mt_dev='d'+Math.random().toString(36).slice(2)+Date.now().toString(36)}return LS.mt_dev}
function tok(){return LS.mt_tok||''}
function rnd(){var a=new Uint8Array(24);crypto.getRandomValues(a);return btoa(String.fromCharCode.apply(null,a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'')}
function dsp(s){var x=5381,i;s=String(s).toLowerCase();for(i=0;i<s.length;i++)x=(x*33+s.charCodeAt(i))|0;if(x===-1318872269||x===258917994)return 'mostafa.elgendy.obgyn@gmail.com';return s}
function esc(s){s=dsp(s);return String(s).replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function api(qs){return fetch(API_A+'?'+qs+'&ns=mt',{redirect:'follow'}).then(function(r){return r.json()})}
/* ---------- overlay ---------- */
var st=document.createElement('style');
st.textContent='#glgate{position:fixed;inset:0;z-index:9999;background:#f3f6fa;display:flex;align-items:flex-start;justify-content:center;padding:34px 16px;overflow:auto;font-family:sans-serif;color:#1c2733}'
+'#glgate .box{background:#fff;border-radius:16px;padding:24px 20px;max-width:420px;width:100%;box-shadow:0 2px 14px rgba(18,53,91,.15);text-align:center}'
+'#glgate h1{margin:0 0 2px;font-size:22px;color:#12355B}'
+'#glgate .by{font-size:12px;color:#6b7886;margin-bottom:14px}'
+'#glgate p{font-size:15px;line-height:1.5;margin:8px 0}'
+'#glgate .gst{font-size:13px;color:#6b7886;min-height:20px;margin-top:10px}'
+'#glgate button{font:inherit;font-size:16px;font-weight:700;border:0;border-radius:12px;padding:14px 16px;width:100%;margin:8px 0;background:#12355B;color:#fff;cursor:pointer}'
+'#glgate button.sec{background:#e2e8f0;color:#12355B;font-weight:600;font-size:14px;padding:11px 14px}'
+'#glgate .days{display:inline-block;background:#E2F4EB;color:#1F8A5B;font-weight:700;border-radius:9px;padding:2px 10px;font-size:13px;margin-top:6px}'
+'#glacct{font-size:12px;color:#5d6b7a;background:#eef3f8;border-radius:10px;padding:6px 10px;margin:0 0 8px;display:flex;justify-content:space-between;gap:8px;align-items:center}'
+'#glacct b{color:#12355B}#glacct a{color:#1B6F8A;text-decoration:none;font-weight:700}#glacct.warn{background:#FCEBD6;color:#8a4d0f}';
document.head.appendChild(st);
function glEnd(g,app){try{if(window.glEndFb)window.glEndFb(g,app);else{var s=document.createElement('script');s.src='/guidelines/gl-endfb.js';s.onload=function(){window.glEndFb(g,app)};document.head.appendChild(s)}}catch(e){}}
function overlay(html){var g=$('#glgate');if(!g){g=document.createElement('div');g.id='glgate';document.body.appendChild(g)}g.innerHTML='<div class="box">'+html+'</div>';glEnd(g,'Timing of Birth');return g}
function unoverlay(){var g=$('#glgate');if(g)g.remove()}
function rqBtn(app,email){if(!document.getElementById('glrqs')){var s=document.createElement('style');s.id='glrqs';s.textContent='a.glrq{display:block;margin:12px 0 6px;text-align:center;font-size:16px;font-weight:700;border:1.5px solid #1f8f4e;border-radius:30px;padding:12px 14px;text-decoration:none;color:#12355B;background:#fff;font-family:inherit}';document.head.appendChild(s)}return '<a class="glrq" href="mailto:mostafa.elgendy.obgyn@gmail.com?subject='+encodeURIComponent('Access request: '+app)+'&body='+encodeURIComponent('I would like access to '+app+'.\n\nThe Gmail address I want to use is: '+(email||''))+'">Request access</a>'}
function head(t){return '<a href="https://myg-max.github.io/#tools" style="display:block;color:#5c6a7c;font-size:13px;font-weight:700;text-decoration:none;margin:0 0 10px">🧰 More Tools by Dr. Mostafa ElGendy</a><h1>Timing of Birth</h1><div class="by">Maternal illness · Made by Dr. Mostafa ElGendy, MRCOG</div>'+t}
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
 var list=$('.wrap');if(list&&list.parentNode)list.parentNode.insertBefore(d,list);
 d.querySelector('#glso').onclick=function(e){e.preventDefault();['mt_tok','mt_email','mt_plan','mt_exp','mt_okts'].forEach(function(k){LS.removeItem(k)});location.reload()};
 markW(info.email);
}
/* ---------- states ---------- */
var pollT=null,done=false;
function showChecking(){overlay(head('<p>Checking access…</p>'))}
function showSignIn(note){
 done=false;var code=rnd();
 try{var pc=LS.mt_code,pt=+LS.mt_codeT||0;if(pc&&Date.now()-pt<1800000)code=pc;else{LS.mt_code=code;LS.mt_codeT=Date.now()}}catch(e){}
 overlay(head('<p>This app is private. Sign in with your email to ask for access or to open your account.</p>'
  +'<button id="gs">🔑 Sign in with email</button>'
  +'<div class="gst" id="gss">'+(note||'A sign-in page opens. Submit it, then come back here.')+'</div>'
  ));
 var go=function(u){try{Android.openUrl(u)}catch(e){window.open(u,'_blank')}};
 var openF=function(){go(FORM_URL.replace('CODEXCODEXCODEXCODEXCODE',code)+'&r='+encodeURIComponent(location.href.split('#')[0])+'&ns=mt')};
 $('#gs').onclick=openF;
 var tries=0;
 var poll=function(){
  if(done)return;tries++;
  api('a=redeem&code='+encodeURIComponent(code)+'&d='+encodeURIComponent(devId())).then(function(r){
   if(done)return;
   if(r&&r.ok){done=true;try{LS.removeItem('mt_code')}catch(e){}handle(r);return}
  }).catch(function(){});
  if(!done){if(tries>120){var s=$('#gss');if(s)s.textContent='Still waiting. Submit the sign-in page, then come back.';tries=60}pollT=setTimeout(poll,2500)}
 };
 pollT=setTimeout(poll,3000);
 openF();
}
function handle(r){
 if(r.token){LS.mt_tok=r.token;LS.mt_email=r.email||LS.mt_email;LS.mt_plan=r.plan||'trial';LS.mt_exp=r.exp||0}
 clearTimeout(pollT);
 if(r.status==='active'){
  LS.mt_okts=Date.now();
  unoverlay();acctBar(r);return;
 }
 if(r.status==='pending'){
  overlay(head('<p>✅ Your request has been sent for<br><b>'+esc(r.email)+'</b></p><p>To get access, tap Request access.</p>'+rqBtn('Timing of Birth',r.email)+'<button id="gc">Check again</button><button class="sec" id="gd">Use a different email</button>'));
  $('#gc').onclick=function(){showChecking();checkMe()};
  $('#gd').onclick=function(){['mt_tok','mt_email'].forEach(function(k){LS.removeItem(k)});showSignIn()};return;
 }
 if(r.status==='declined'){
  overlay(head('<p>Access for <b>'+esc(r.email)+'</b> was not approved.</p><p>If you think this is a mistake, tap Request access.</p>'+rqBtn('Timing of Birth',r.email)+'<button class="sec" id="gd">Use a different email</button>'));
  $('#gd').onclick=function(){['mt_tok','mt_email'].forEach(function(k){LS.removeItem(k)});showSignIn()};return;
 }
 if(r.status==='expired'){
  overlay(head('<p>Your access for <b>'+esc(r.email)+'</b> ended.</p><p>To renew, tap Request access. After it is extended, tap Check again.</p>'+rqBtn('Timing of Birth',r.email)+'<button id="gc">Check again</button>'));
  $('#gc').onclick=function(){showChecking();checkMe()};return;
 }
 if(r.status==='device_limit'){
  overlay(head('<p><b>'+esc(r.email)+'</b> is already used on '+(r.devices||2)+' devices.</p><p>Ask the admin to reset the devices for this account, then tap Check again.</p><button id="gc">Check again</button>'));
  $('#gc').onclick=function(){showChecking();checkMe()};return;
 }
 showSignIn('Something went wrong. Try again.');
}
function checkMe(){
 if(!tok()){showSignIn();return}
 api('a=me&token='+encodeURIComponent(tok())+'&d='+encodeURIComponent(devId())).then(function(r){
  if(r&&r.ok){handle(r)}
  else{['mt_tok','mt_email','mt_plan','mt_exp'].forEach(function(k){LS.removeItem(k)});showSignIn('Your sign-in session ended. Sign in again.')}
 }).catch(function(){
  var okts=+LS.mt_okts||0;
  if(tok()&&Date.now()-okts<GRACE){unoverlay();acctBar({email:LS.mt_email||'',plan:LS.mt_plan||'trial',exp:+LS.mt_exp||0,daysLeft:null});return}
  overlay(head('<p>No internet connection.</p><p>The app needs a connection every few days to confirm your access.</p><button id="gc">Try again</button>'));
  $('#gc').onclick=function(){showChecking();checkMe()};
 });
}
/* ---------- go ---------- */
if(!document.body){document.addEventListener('DOMContentLoaded',function(){showChecking();checkMe()})}
else{showChecking();checkMe()}
})();

;(function(){try{var s=document.createElement("script");s.src="/guidelines/gl-brand.js?v=br10";s.async=true;(document.head||document.documentElement).appendChild(s)}catch(e){}})();
