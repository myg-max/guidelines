/* Trial-ending reminder: shown inside My Guidelines to a trial user in the last 2 days. In-app only, nothing is sent. */
(function(){
var WA='mostafa.elgendy.obgyn@gmail.com';
var CSS='#gltn{position:relative;z-index:4;box-sizing:border-box;width:100%;margin:0 0 8px;font-family:system-ui,-apple-system,sans-serif}'
+'#gltnb{display:flex;width:100%;box-sizing:border-box;align-items:center;gap:8px;margin:0;padding:9px 14px;min-height:40px;border:0;border-radius:0;background:linear-gradient(90deg,#9d174d,#e11d48);color:#fff;font:700 13.5px/1.25 system-ui,-apple-system,sans-serif;text-align:left;cursor:pointer;text-shadow:0 1px 1px rgba(60,0,25,.5);animation:gltnglow 1.5s ease-in-out infinite}'
+'#gltnb .tni{flex:none;width:22px;height:22px;line-height:0;filter:drop-shadow(0 0 4px rgba(255,255,255,.8));animation:gltnblink 1.1s ease-in-out infinite}'
+'@keyframes gltnblink{0%,100%{opacity:1}50%{opacity:.15}}'
+'#gltnb .tnt{flex:1;min-width:0}#gltnb .tnc{flex:none;font-size:12px;opacity:.9}'
+'#gltnp{margin:0;padding:12px 14px;background:#FFF1F5;border-bottom:3px solid #e11d48;font-size:14px;line-height:1.55;color:#881337}#gltnp[hidden]{display:none}'
+'#gltnp a.wa{display:flex;align-items:center;justify-content:center;margin:12px 0 0;padding:10px 20px;min-height:44px;border-radius:10px;background:#16a34a;color:#fff;font:700 14px/1.2 system-ui,-apple-system,sans-serif;text-decoration:none}'
+'#gltnp button{display:block;margin:10px 0 0;padding:10px 20px;min-height:44px;border:0;border-radius:10px;background:#be123c;color:#fff;font:700 14px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer}'
+'@keyframes gltnglow{0%,100%{box-shadow:0 2px 8px 0 rgba(225,29,72,.45);filter:brightness(1)}50%{box-shadow:0 3px 20px 5px rgba(225,29,72,.95);filter:brightness(1.12)}}'
+'@media (prefers-reduced-motion:reduce){#gltnb{animation:none;box-shadow:0 3px 16px 4px rgba(225,29,72,.8)}}'
+'@media (prefers-color-scheme:dark){#gltnp{background:#3b0f1e;border-color:#be123c;color:#fecdd3}}';
function dayKey(app){var d=new Date();return 'gltn_'+(app?app.replace(/[^A-Za-z0-9]/g,'').slice(0,24)+'_':'')+d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
window.glTrialNote=function(info,opts){
 opts=opts||{};var APP=opts.app||'My Guidelines',MAXH=opts.hours||48;
 try{
  var old=document.getElementById('gltn');if(old)old.remove();
  if(!info||info.plan==='full')return;
  var exp=+(info.exp||0);if(!exp)return;
  var ms=exp-Date.now();if(ms<=0||ms>MAXH*3600000)return;
  try{if(localStorage.getItem(dayKey(opts.app)))return}catch(e){}
  var n0=new Date();n0.setHours(0,0,0,0);var e0=new Date(exp);e0.setHours(0,0,0,0);var dd=Math.round((e0-n0)/86400000);
  var when=dd<=0?'today':dd===1?'tomorrow':'in 2 days';
  var title='Your trial ends '+when;
  if(!document.getElementById('gltnstyle')){var st=document.createElement('style');st.id='gltnstyle';st.textContent=CSS;document.head.appendChild(st)}
  var d=document.createElement('div');d.id='gltn';
  var b=document.createElement('button');b.type='button';b.id='gltnb';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','gltnp');
  b.innerHTML='<span class="tni"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#fff" d="M12 1.5l2.9 6.6 7.1.7-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 8.8l7.1-.7z"/></svg></span><span class="tnt"></span><span class="tnc">\u25BE</span>';
  b.querySelector('.tnt').textContent=title+'. Tap to keep your access.';
  var p=document.createElement('div');p.id='gltnp';p.hidden=true;
  var t=document.createElement('div');t.textContent='Your free trial of '+APP+' ends '+when+'. To keep using it, subscribe: email Dr. Mostafa.';p.appendChild(t);
  var a=document.createElement('a');a.className='wa';a.textContent='Email Dr. Mostafa';
  a.href='mailto:'+WA+'?subject='+encodeURIComponent('Subscribe or question from app user')+'&body='+encodeURIComponent('Hello Dr. Mostafa, I am using the '+APP+' app and would like to subscribe (or I have a question).'+(info.email?' My account: '+info.email:''));
  p.appendChild(a);
  var ok=document.createElement('button');ok.type='button';ok.textContent='Got it';p.appendChild(ok);
  function done(){try{localStorage.setItem(dayKey(opts.app),'1')}catch(e){}d.remove()}
  b.onclick=function(){if(p.hidden){p.hidden=false;b.setAttribute('aria-expanded','true');b.style.animation='none';b.style.boxShadow='none';b.style.filter='none';b.querySelector('.tnc').textContent='\u25B4'}else done()};
  ok.onclick=done;
  d.appendChild(b);d.appendChild(p);
  var anchor=document.getElementById('glacct')||document.getElementById('qbacct')||document.getElementById('list');
  if(opts.top&&document.body)document.body.insertBefore(d,document.body.firstChild);
  else if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(d,anchor);
 }catch(e){}
};
})();
