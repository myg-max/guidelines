/* MRCOG Question Bank access gate: Gmail sign-in, free sample, full bank unlocked by the owner. */
(function(){
var API_A="https://script.google.com/macros/s/AKfycbxaKSJAF0WZFVxUiuavQEh4w2z0sk0lrcqqThx88uQjosZr246Ew0fvU_yDyJN9BTmcNw/exec",API_B="https://script.google.com/macros/s/AKfycbwRVZgnL6NFzHPNwPNm2tumCRvEFacyw8bYNkEc7PnOnYyW2rUMJgR6Ge-mkGG-mozA/exec",FORM_URL="https://myg-max.github.io/guidelines/signin.html";
var offlineTip='<p class="gl-offline-tip">After a successful online check, you can use available offline features for up to 48 hours, or until your access expires, whichever comes first. Reconnect to check access again. If your access has expired, request renewal.</p>';
var GRACE=2*864e5,FREE_SBA=50,FREE_EMQ_THEMES=2,NS='&ns=qb';
var LS=localStorage;
function $(s){return document.querySelector(s)}
function dtInfo(){try{var u=navigator.userAgent||'',p=navigator.platform||'',t=navigator.maxTouchPoints||0;var os=/iPhone|iPad|iPod/.test(u)||(/Mac/.test(p)&&t>1)?'iOS':/Android/.test(u)?'Android':/Windows/.test(u)?'Windows':/Mac/.test(u)?'macOS':/CrOS/.test(u)?'ChromeOS':/Linux/.test(u)?'Linux':'Other';var ty=/iPad/.test(u)||(/Mac/.test(p)&&t>1)||/Tablet|PlayBook/.test(u)||(/Android/.test(u)&&!/Mobile/.test(u))?'tablet':/Mobi|iPhone|iPod|Android/.test(u)?'phone':(os==='Other'?'other':'pc');var br=/FBAN|FBAV|Instagram|Telegram|Line\//.test(u)?'In-app':/Edg\//.test(u)?'Edge':/OPR\/|Opera/.test(u)?'Opera':/SamsungBrowser/.test(u)?'Samsung':/Firefox|FxiOS/.test(u)?'Firefox':/Chrome|CriOS/.test(u)?'Chrome':/Safari/.test(u)?'Safari':'Other';return ty+'|'+os+'|'+br}catch(e){return ''}}
function devId(){try{if(!LS.gl_dev){LS.gl_dev='d'+Math.random().toString(36).slice(2)+Date.now().toString(36)}}catch(e){}return LS.gl_dev||'d0'}
function tok(){return LS.qb_tok||(LS.qb_out?'':LS.gl_tok)||''}
function rnd(){var a=new Uint8Array(32);crypto.getRandomValues(a);return btoa(String.fromCharCode.apply(null,a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'')}
function fmtExam(t){if(!t)return '';var d=new Date(t+3*36e5),M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];return d.getUTCDate()+' '+M[d.getUTCMonth()]+' '+d.getUTCFullYear()}
function dsp(s){var x=5381,i;s=String(s).toLowerCase();for(i=0;i<s.length;i++)x=(x*33+s.charCodeAt(i))|0;if(x===-1318872269||x===258917994)return 'mostafa.elgendy.obgyn@gmail.com';return s}
function esc(s){s=dsp(s);return String(s).replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function api(qs){var u='?'+qs+NS;return fetch(API_A+u,{redirect:'follow'}).then(function(r){return r.json()}).catch(function(){return fetch(API_B+u,{redirect:'follow'}).then(function(r){return r.json()})})}
/* ---------- limit the bank unless the account is Full ---------- */
var limited=false;
function limitBank(){
 if(limited)return;limited=true;
 try{var f=QUESTIONS.slice(),keep=[];for(var i=0;i<FREE_SBA;i++)keep.push(f[Math.floor(i*f.length/FREE_SBA)]);QUESTIONS.length=0;keep.forEach(function(q){QUESTIONS.push(q)});}catch(e){}
 try{EMQ_THEMES=EMQ_THEMES.slice(0,FREE_EMQ_THEMES);}catch(e){}
}
if(!(LS.qb_plan==='full'&&tok()))limitBank();
function reloadOnce(){var n=+sessionStorage.qb_rl||0;if(n>=2)return false;sessionStorage.qb_rl=n+1;location.reload();return true}
/* ---------- overlay ---------- */
var st=document.createElement('style');
st.textContent='#glgate{position:fixed;inset:0;z-index:9999;background:#f3f6fa;display:flex;align-items:flex-start;justify-content:center;padding:34px 16px;overflow:auto;font-family:sans-serif;color:#1c2733}'
+'#glgate .box{background:#fff;border-radius:16px;padding:24px 20px;max-width:420px;width:100%;box-shadow:0 2px 14px rgba(18,53,91,.15);text-align:center}'
+'#glgate h1{margin:0 0 2px;font-size:22px;color:#14324a}'
+'#glgate .by{font-size:12px;color:#6b7886;margin-bottom:14px}'
+'#glgate p{font-size:15px;line-height:1.5;margin:8px 0}'
+'#glgate .st{font-size:13px;color:#6b7886;min-height:20px;margin-top:10px}'
+'#glgate button{font:inherit;font-size:16px;font-weight:700;border:0;border-radius:12px;padding:14px 16px;width:100%;margin:8px 0;background:#0e6b6e;color:#fff;cursor:pointer}'
+'#glgate button.sec{background:#e2e8f0;color:#14324a;font-weight:600;font-size:14px;padding:11px 14px}'
+'#qbacct{font-size:12px;color:#5d6b7a;background:#eef3f8;border-radius:10px;padding:6px 10px;margin:0 0 8px;display:flex;justify-content:space-between;gap:8px;align-items:center}'
+'#qbacct b{color:#14324a}#qbacct a{color:#0e6b6e;text-decoration:none;font-weight:700}'
+'#qblock{background:#fef7e0;border:1px solid #e6d9a8;border-radius:10px;padding:10px 12px;font-size:14px;margin:0 0 12px;color:#3d3510}#qblock b{color:#7a4d00}';
document.head.appendChild(st);
function glEnd(g,app){try{if(window.glEndFb)window.glEndFb(g,app);else{var s=document.createElement('script');s.src='/guidelines/gl-endfb.js';s.onload=function(){window.glEndFb(g,app)};document.head.appendChild(s)}}catch(e){}}
function overlay(html){var g=$('#glgate');if(!g){g=document.createElement('div');g.id='glgate';document.body.appendChild(g)}g.innerHTML='<div class="box">'+html+'</div>';wtMount();glEnd(g,'MRCOG Part 2 Question Bank');return g}
function wtMount(){if(!$('#glgate .by'))return;if(!document.getElementById('wtfix')){var fx=document.createElement('style');fx.id='wtfix';fx.textContent='#glgate .wt-b{background:linear-gradient(135deg,#ff3d54,#ff8a00)!important;color:#fff!important;width:100%!important;margin:12px 0 4px!important}#glgate .wt-b i{background:#fff!important;color:#ff3d54!important;width:32px;height:32px;margin:0}';document.head.appendChild(fx)}var go=function(){if(window.WT&&!document.querySelector('#glgate .wt-b'))WT.mount({after:'#glgate .by',src:'/promo/part2-bank.mp4',poster:'/promo/part2-bank.jpg',size:'big',sub:'1-minute app description'})};if(window.WT)go();else if(!window.__wtl){window.__wtl=1;var sc=document.createElement('script');sc.src='/watch-this.js';sc.onload=go;document.head.appendChild(sc)}else setTimeout(go,700)}

function unoverlay(){var g=$('#glgate');if(g)g.remove()}
function rqBtn(app,email){if(!document.getElementById('glrqs')){var s=document.createElement('style');s.id='glrqs';s.textContent='a.glrq{display:block;margin:12px 0 6px;text-align:center;font-size:16px;font-weight:700;border:1.5px solid #1f8f4e;border-radius:30px;padding:12px 14px;text-decoration:none;color:#12355B;background:#fff;font-family:inherit}';document.head.appendChild(s)}return '<a class="glrq" href="mailto:mostafa.elgendy.obgyn@gmail.com?subject='+encodeURIComponent('Access request: '+app)+'&body='+encodeURIComponent('I would like access to '+app+'.'+(email?'\n\nThe Gmail address I want to use is: '+email:''))+'">Request access</a>'}
function head(t){return '<a href="https://myg-max.github.io/#tools" style="display:block;color:#5c6a7c;font-size:13px;font-weight:700;text-decoration:none;margin:0 0 10px">🧰 More Tools by Dr. Mostafa ElGendy</a><h1>MRCOG Question Bank</h1><div class="by">SBA &amp; EMQ · Made by Dr. Mostafa ElGendy, MRCOG</div>'+t}
/* ---------- account bar + free-plan note ---------- */
function markW(em){if(!em)return;if(window.GLOWatermark){window.GLOWatermark(em);return}if(document.getElementById('glwmjs'))return;var s=document.createElement('script');s.id='glwmjs';s.src='/guidelines/watermark.js';s.onload=function(){if(window.GLOWatermark)window.GLOWatermark(em)};document.head.appendChild(s)}
function acctBar(info){
 ['#qbacct','#qblock'].forEach(function(s){var o=$(s);if(o)o.remove()});
 var full=info.plan==='full';
 var d=document.createElement('div');d.id='qbacct';
 d.innerHTML='<span><b>'+esc(info.email)+'</b> · '+(full?'Full access'+(info.exam?' until '+fmtExam(info.exam):''):'Free plan')+'</span><span><a href="https://docs.google.com/forms/d/e/1FAIpQLSehaHzS_6MMYqfra-v_O9hVag6dxlHF6_uc4o1RDaSkz0UilA/viewform" target="_blank" rel="noopener">Feedback</a> &nbsp; <a href="#" id="qbso">Sign out</a></span>';
 var tabs=$('.tabs');
 if(tabs&&tabs.parentNode){tabs.parentNode.insertBefore(d,tabs);
  if(!full){var n=document.createElement('div');n.id='qblock';n.innerHTML='<b>Free plan:</b> '+FREE_SBA+' SBA questions and '+(FREE_EMQ_THEMES*5)+' EMQ stems. To unlock the full bank (680 SBA + 510 EMQ) — 1,000 EGP/year in Egypt, $30/year outside Egypt, tap Request access.'+rqBtn('MRCOG Question Bank','');tabs.parentNode.insertBefore(n,tabs)}}
 $('#qbso').onclick=function(e){e.preventDefault();['qb_tok','qb_email','qb_plan','qb_okts','qb_code','qb_codeT'].forEach(function(k){LS.removeItem(k)});LS.qb_out=1;try{sessionStorage.removeItem('qb_rl')}catch(x){}location.reload()};
 if(!full)window.addEventListener('load',relabel);if(!full&&document.readyState==='complete')relabel();
 markW(info.email);
 try{var fx=+LS['qb_'+'fexp']||0;if(info.plan!=='full'&&fx){var go=function(){window.glTrialNote({email:info.email,plan:'free',exp:fx},{app:'MRCOG Question Bank',hours:24,top:1})};if(window.glTrialNote)go();else{var s=document.createElement('script');s.src='/guidelines/gl-trial-note.js?v=tn2';s.onload=go;document.head.appendChild(s)}}}catch(e){}
}
function relabel(){
 var a=$('#tabSba'),b=$('#tabEmq'),s=$('.sub'),f=$('#emqFullBtn');
 if(a)a.textContent='SBA (MCQ) — '+FREE_SBA+' free questions';
 if(b)b.textContent='EMQ — '+(FREE_EMQ_THEMES*5)+' free stems';
 if(s)s.textContent='Free sample of the MRCOG Part 2 bank. Instant feedback and explanations, with source links where available.';
 if(f)f.textContent='Start free EMQ session — '+FREE_EMQ_THEMES+' themes ('+(FREE_EMQ_THEMES*5)+' stems)';
}
/* ---------- states ---------- */
var pollT=null,done=false;
function showChecking(){overlay(head('<p>Checking access…</p>'))}
function showSignIn(note){
 done=false;var code=rnd();
 try{var pc=LS.qb_code,pt=+LS.qb_codeT||0;if(pc&&Date.now()-pt<1800000)code=pc;else{LS.qb_code=code;LS.qb_codeT=Date.now()}}catch(e){}
 try{LS.removeItem('qb_hand')}catch(e){}
 overlay(head('<p>Sign in with your email to ask for access or to open your account.</p>'
  +'<button id="gs">🔑 Sign in with email</button>'
  +'<div class="st" id="gss">'+(note||'A sign-in page opens. Submit it, then come back here.')+'</div>'
  ));
 var go=function(u){window.open(u,'_blank')};
 var openF=function(){go(FORM_URL+'?r='+encodeURIComponent(location.href.split('#')[0])+NS+'&c='+encodeURIComponent(code)+'&d='+encodeURIComponent(devId()))};
 $('#gs').onclick=openF;
 var tries=0,redeeming=false;
 var fail=function(msg){done=true;clearTimeout(pollT);
  overlay(head('<p>'+msg+'</p><button id="gr">Try sign-in again</button>'));
  $('#gr').onclick=function(){showSignIn()};};
 var poll=function(){
  if(done)return;
  vnote();
  if(LS.qb_tok&&!LS.qb_out){done=true;clearTimeout(pollT);showChecking();checkMe();return}
  tries++;
  if(!redeeming){redeeming=true;
   fetch(API_A,{method:'POST',cache:'no-store',redirect:'follow',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({a:'otp_redeem',code:code,d:devId(),ns:'qb'})}).then(function(r){return r.json()}).then(function(r){
    redeeming=false;
    if(done)return;
    if(r&&r.ok){done=true;try{LS.removeItem('qb_code')}catch(e){}handle(r);return}
    var e=r&&r.error;
    if(e==='device_limit'){done=true;clearTimeout(pollT);overlay(head('<p>This account is already signed in on 2 devices.</p><p>Ask the admin to reset the devices for this account, then try again.</p>'+rqBtn('MRCOG Question Bank','')+'<button class="sec" id="gr">Try again</button>'));$('#gr').onclick=function(){showSignIn()};return}
    if(e==='expired'){fail('The sign-in took too long and expired. Please try again.');return}
   }).catch(function(){redeeming=false});
  }
  if(!done){if(tries>120){var s=$('#gss');if(s)s.textContent='Still waiting. Submit the sign-in page, then come back.';tries=60}pollT=setTimeout(poll,2500)}
 };
  var vkey='qb_verified',vflag=function(){try{return +LS[vkey]||0}catch(e){return 0}},vnote=function(){try{var vf=vflag();if(vf&&Date.now()-vf<600000){var s=document.getElementById('gss');if(s)s.textContent='Finishing sign-in\u2026'}}catch(e){}};
 document.addEventListener('visibilitychange',function(){if(!done&&document.visibilityState==='visible'){vnote();poll()}});
 window.addEventListener('focus',function(){if(!done){vnote();poll()}});
pollT=setTimeout(poll,3000);
}
function handle(r){
 if(r.token){LS.qb_tok=r.token;LS.qb_email=r.email||LS.qb_email;delete LS.qb_out}
 clearTimeout(pollT);
 if(r.status!=='active')LS.removeItem('qb_okts');
 if(r.status==='free_end'){freeEnd(r);return}
 if(r.status==='active'){
  var plan=r.plan==='full'?'full':'free';
  LS.qb_okts=Date.now();LS.qb_plan=plan;LS.qb_exam=r.exam||LS.qb_exam||0;
  if(plan==='full'&&limited){if(reloadOnce())return}
  if(plan!=='full'&&!limited){if(reloadOnce())return}
  if(plan==='free')setFree(r);else{try{LS.removeItem(PF+'fexp')}catch(x){}}
  var expiry=plan==='full'?+LS.qb_exam:+LS[PF+'fexp'], now=Date.now();
  clearTimeout(offlineTimer);offlineTimer=setTimeout(checkMe,Math.min(GRACE,expiry>now?expiry-now:GRACE));
  unoverlay();acctBar({email:r.email,plan:plan,exam:r.exam});if(plan==='free'){updBar();hook()}return;
 }
 if(r.status==='expired'){
  clearTimeout(pollT);overlay(head('<p>Your subscription ended after the exam date ('+esc(fmtExam(r.exam))+').</p><p>To renew for the next exam session, tap Request access.</p>'+rqBtn('MRCOG Question Bank',r.email)+offlineTip+'<button class="sec" id="gx">Use a different email</button>'));
  $('#gx').onclick=function(){['qb_tok','qb_email','qb_plan'].forEach(function(k){LS.removeItem(k)});LS.qb_out=1;showSignIn()};return;
 }
 if(r.status==='declined'){
  overlay(head('<p>Access for <b>'+esc(r.email)+'</b> is not available.</p><p>If you think this is a mistake, tap Request access.</p>'+rqBtn('MRCOG Question Bank',r.email)+'<button class="sec" id="gd">Use a different email</button>'));
  $('#gd').onclick=function(){['qb_tok','qb_email'].forEach(function(k){LS.removeItem(k)});LS.qb_out=1;showSignIn()};return;
 }
 if(r.status==='pending'){
  overlay(head('<p>\u2705 Your request has been sent for<br><b>'+esc(r.email)+'</b></p><p>To get access, tap Request access.</p>'+rqBtn('MRCOG Question Bank',r.email)+'<button id="gc">Check again</button><button class="sec" id="gd">Use a different email</button>'));
  $('#gc').onclick=function(){showChecking();checkMe()};
  $('#gd').onclick=function(){['qb_tok','qb_email'].forEach(function(k){LS.removeItem(k)});LS.qb_out=1;showSignIn()};return;
 }
 showSignIn('Something went wrong. Try again.');
}
var offlineTimer;
function checkMe(){
 clearTimeout(offlineTimer);
 var checkedToken=tok();
 if(!checkedToken){showSignIn();return}
 api('a=me&token='+encodeURIComponent(checkedToken)+'&d='+encodeURIComponent(devId())+'&dt='+encodeURIComponent(dtInfo())).then(function(r){
  if(checkedToken!==tok())return;
  if(r&&r.ok){handle(r)}
  else{['qb_tok','qb_email','qb_plan'].forEach(function(k){LS.removeItem(k)});LS.qb_out=1;showSignIn('Your sign-in session ended. Sign in again.')}
 }).catch(function(){
  if(checkedToken!==tok())return;
  var okts=+LS.qb_okts||0, now=Date.now(), full=LS.qb_plan==='full';
  var expiry=full?+LS.qb_exam:+LS[PF+'fexp'];
  var end=Math.min(okts+GRACE,expiry>0?expiry:Infinity);
  if(expiry>0&&now>=expiry){
   if(full)handle({status:'expired',email:LS.qb_email||'',exam:expiry});else freeEnd({reason:'days'});
   return;
  }
  if(tok()&&okts>0&&now<end){
   unoverlay();acctBar({email:LS.qb_email||'',plan:full?'full':'free',exam:+LS.qb_exam});
   offlineTimer=setTimeout(checkMe,end-now);return;
  }
  overlay(head('<p>No internet connection.</p><p>The bank needs a connection every few days to confirm your access.</p>'+offlineTip+'<button id="gc">Try again</button>'));
  $('#gc').onclick=function(){showChecking();checkMe()};
 });
}
/* ---------- free trial allowance (per account, counted on the server) ---------- */
var PF='qb_';
var F={on:false,lim:{s:50,e:0},u:{s:{},e:{}},exp:0,all:false,sec:{s:false,e:false}};
function hk(t){var h=5381;t=String(t||'');for(var i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))|0;return (h>>>0).toString(36)}
function cnt(k){return Object.keys(F.u[k]).length}
function recalc(){F.sec.s=cnt('s')>=F.lim.s;F.sec.e=F.lim.e>0&&cnt('e')>=F.lim.e;F.all=F.sec.s&&(F.lim.e<=0||F.sec.e)}
function pend(){try{return JSON.parse(LS[PF+'pend']||'[]')}catch(e){return []}}
function setFree(r,merge){
 F.on=true;F.lim=r.lim||F.lim;F.exp=r.exp||0;if(!merge)F.u={s:{},e:{}};
 ((r.used&&r.used.s)||[]).forEach(function(k){F.u.s[k]=1});((r.used&&r.used.e)||[]).forEach(function(k){F.u.e[k]=1});
 pend().forEach(function(p){if(F.u[p[0]]&&cnt(p[0])<F.lim[p[0]])F.u[p[0]][p[1]]=1});
 try{LS[PF+'fexp']=F.exp}catch(e){}
 recalc();updBar();flush();
}
function daysLeft(){return F.exp?Math.max(0,Math.ceil((F.exp-Date.now())/864e5)):null}
function updBar(){var n=$('#qblock');if(!n||!F.on)return;var d=daysLeft();
 n.innerHTML='<b>Free trial:</b> SBA '+cnt('s')+'/'+F.lim.s+(F.lim.e?' · EMQ '+cnt('e')+'/'+F.lim.e:'')+(d!==null?' · '+d+' day'+(d===1?'':'s')+' left':'')+'. To unlock the full bank, tap Request access.'+rqBtn('MRCOG Question Bank','')}
function signOutLocal(){[PF+'tok',PF+'email',PF+'plan',PF+'okts',PF+'code',PF+'codeT',PF+'fexp'].forEach(function(k){LS.removeItem(k)});LS[PF+'out']=1;try{sessionStorage.removeItem(PF+'rl')}catch(x){}location.reload()}
function lockScreen(kind,sect){
 var msg=kind==='days'?'Your free trial has ended.':(kind==='quota'?'You have used all the free questions.':'You have used all the free '+(sect==='s'?'SBA questions':'EMQ stems')+'.');
 var sw=(kind==='sect')?'<button id="gsw">'+(sect==='s'?'Go to EMQ':'Go to SBA')+'</button>':'';
 overlay(head('<p>'+msg+'</p><p>To continue with the full bank, tap Request access.</p>'+rqBtn('MRCOG Question Bank','')+(kind==='days'?offlineTip:'')+''+sw+'<button class="sec" id="gdf">Use a different email</button>'));
 var b=$('#gsw');if(b)b.onclick=function(){unoverlay();try{showBank(sect==='s'?'emq':'sba')}catch(e){}};
 $('#gdf').onclick=signOutLocal;
}
function expired(){return !!(F.exp&&Date.now()>=F.exp)}
function guard(k){if(expired()){lockScreen('days');return false}if(F.all){lockScreen('quota');return false}if(F.sec[k]){lockScreen('sect',k);return false}return true}
function post(k,id){
 var t=tok();if(!t)return;
 api('a=use&token='+encodeURIComponent(t)+'&k='+k+'&id='+encodeURIComponent(id)+'&d='+encodeURIComponent(devId())+'&dt='+encodeURIComponent(dtInfo())).then(function(r){
  if(r&&r.ok){var q=pend().filter(function(p){return !(p[0]===k&&p[1]===id)});try{LS[PF+'pend']=JSON.stringify(q)}catch(e){}if(r.plan==='free')setFree(r,true)}
  else throw 0;
 }).catch(function(){var q=pend();q.push([k,id]);try{LS[PF+'pend']=JSON.stringify(q.slice(-60))}catch(e){}});
}
var flushing=false;
function flush(){var q=pend();if(flushing||!q.length||!tok())return;flushing=true;try{LS[PF+'pend']='[]'}catch(e){}var i=0;(function nx(){if(i>=q.length){flushing=false;return}var p=q[i++];post(p[0],p[1]);setTimeout(nx,900)})()}
function rec(k,id){if(!guard(k))return false;if(F.u[k][id])return true;F.u[k][id]=1;recalc();updBar();post(k,id);return true}
var hooked=false;
function hook(){
 if(hooked||!F.on)return;
 if(document.readyState!=='complete'){window.addEventListener('load',hook);return}
 hooked=true;
 var oA=window.answer,oR=window.render,oEA=window.emqAnswer,oER=window.emqRenderStem;
 if(oA)window.answer=function(c){var q;try{q=QUESTIONS[order[idx]]}catch(e){}if(q&&!answered&&F.on&&!rec('s',hk(q.q)))return;return oA.apply(this,arguments)};
 if(oR)window.render=function(){if(F.on&&(expired()||F.all||F.sec.s)){guard('s');return}return oR.apply(this,arguments)};
 if(oEA)window.emqAnswer=function(c){var st;try{st=emqCurrentTheme().stems[emqSO(emq.sessionThemes[emq.themePos],emq.stemIdx)]}catch(e){}if(F.on&&(expired()||F.all)){guard('e');return}if(st&&!emq.answered&&F.on&&F.lim.e>0&&!rec('e',hk(st.q)))return;return oEA.apply(this,arguments)};
 if(oER)window.emqRenderStem=function(){if(F.on&&(expired()||F.all||F.sec.e)){guard('e');return}return oER.apply(this,arguments)};
}
function freeEnd(r){clearTimeout(pollT);F.on=false;lockScreen(r.reason==='days'?'days':'quota')}
/* Other tabs share localStorage. Re-check through the existing Part 2 gate. */
window.addEventListener('storage',function(e){
 if(e.storageArea!==LS)return;
 if(e.key==='qb_tok'&&e.newValue&&!LS.qb_out){done=true;clearTimeout(pollT);showChecking();checkMe();return}
 if(e.key==='qb_out'&&e.newValue&&!LS.qb_tok){done=true;clearTimeout(pollT);showSignIn();return}
 if(e.key==='qb_out'&&!e.newValue&&LS.qb_tok){done=true;clearTimeout(pollT);showChecking();checkMe()}
});
/* ---------- go ---------- */
if(!document.body){document.addEventListener('DOMContentLoaded',function(){showChecking();checkMe()})}
else{showChecking();checkMe()}
})();

;(function(){try{var s=document.createElement("script");s.src="/guidelines/gl-brand.js?v=br10";s.async=true;(document.head||document.documentElement).appendChild(s)}catch(e){}})();
