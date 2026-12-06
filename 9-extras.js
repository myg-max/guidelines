/* MRCOG Part 2 bank: WhatsApp contact button + one-week feedback prompt. */
(function(){
var FORM='https://docs.google.com/forms/d/e/1FAIpQLSehaHzS_6MMYqfra-v_O9hVag6dxlHF6_uc4o1RDaSkz0UilA/viewform';
var FIRST='mrcogQbFirstV1', FB='mrcogQbFbV1', LS=localStorage, DAY=864e5;
function $(i){return document.getElementById(i)}
function email(){try{return LS.qb_email||''}catch(e){return ''}}
function wa(text){return 'mailto:mostafa.elgendy.obgyn@gmail.com?subject='+encodeURIComponent('Subscribe or question from app user')+'&body='+encodeURIComponent(text)}
var st=document.createElement('style');
st.textContent='.x-wa{display:flex;align-items:center;justify-content:center;gap:8px;min-height:52px;margin:14px 0;padding:12px 16px;border-radius:12px;background:#1f8f4e;color:#fff!important;font-weight:700;font-size:16px;text-decoration:none!important}'
+'.x-fb{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--teal);border-radius:12px;padding:14px;margin:0 0 14px}'
+'.x-fb b{color:var(--ink)}.x-fb p{margin:6px 0;font-size:15px}'
+'.x-fb .rate{display:flex;gap:6px;margin:6px 0}.x-fb .rate button{flex:1;min-height:46px;border-radius:10px;border:2px solid var(--line);background:var(--card);color:var(--ink);font-size:17px;font-weight:700;cursor:pointer}'
+'.x-fb .rate button.on{background:var(--teal);border-color:var(--teal);color:#fff}'
+'.x-fb textarea{width:100%;box-sizing:border-box;min-height:70px;border-radius:10px;border:1px solid var(--line);padding:10px;font-size:16px;background:var(--card);color:var(--ink);font-family:inherit}'
+'.x-fb .row{display:flex;gap:8px;margin-top:8px}.x-fb .row button,.x-fb .row a{flex:1;min-height:46px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-weight:700;font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center;text-decoration:none}'
+'.x-fb .row .go{background:var(--teal);border-color:var(--teal);color:#fff}.x-fb .row .go[disabled]{opacity:.5}';
document.head.appendChild(st);
/* ---- WhatsApp button ---- */
var f=document.querySelector('footer');
if(f){
  var a=document.createElement('a');a.className='x-wa';
  a.textContent='✉ Subscribe or ask a question by email';
  function setHref(){var e=email();a.href=wa('Hello Dr. Mostafa, I am using the MRCOG Part 2 Question Bank and would like to subscribe (or I have a question).'+(e?' My account: '+e:''))}
  setHref();a.addEventListener('click',setHref);
  f.parentNode.insertBefore(a,f);
}
/* ---- My Guidelines cross-link ---- */
if(f){
  var g=document.createElement('a');g.className='x-wa';g.style.background='#12355B';
  g.textContent='\ud83d\udccb My Guidelines: every O&G guideline in one tap';
  g.href='index.html';
  f.parentNode.insertBefore(g,f);
}
/* ---- one-week feedback prompt ---- */
try{
  var now=Date.now(),first=+LS[FIRST]||0;
  if(!first){LS[FIRST]=now;first=now}
  var fb;try{fb=JSON.parse(LS[FB]||'{}')}catch(e){fb={}}
  if(now-first>=7*DAY&&!fb.done&&!(fb.snooze&&now<fb.snooze)){
    var tabs=document.querySelector('.tabs');
    var d=document.createElement('div');d.className='x-fb';d.id='xFb';
    d.innerHTML='<b>One week with the bank. Two quick questions</b>'
     +'<p>1. How useful is it for your revision?</p><div class="rate">'+[1,2,3,4,5].map(function(n){return '<button type="button" data-n="'+n+'">'+n+'</button>'}).join('')+'</div><div style="font-size:12px;color:var(--muted);display:flex;justify-content:space-between"><span>1 = not useful</span><span>5 = very useful</span></div>'
     +'<p>2. What should we add or improve?</p><textarea id="xFbT" maxlength="400" placeholder="Topics, features, anything"></textarea>'
     +'<div class="row"><button type="button" id="xFbLater">Later</button><a href="'+FORM+'" target="_blank" rel="noopener">Use the form</a><button type="button" class="go" id="xFbGo" disabled>Send on WhatsApp</button></div>';
    tabs.parentNode.insertBefore(d,tabs);
    var rate=0,go=document.getElementById('xFbGo');
    d.querySelectorAll('.rate button').forEach(function(b){b.addEventListener('click',function(){rate=+b.getAttribute('data-n');d.querySelectorAll('.rate button').forEach(function(x){x.classList.toggle('on',x===b)});go.disabled=false})});
    document.getElementById('xFbLater').addEventListener('click',function(){LS[FB]=JSON.stringify({snooze:Date.now()+3*DAY});d.remove()});
    go.addEventListener('click',function(){
      var t=document.getElementById('xFbT').value.trim(),e=email();
      var msg='MRCOG Part 2 bank feedback after one week.\n1) Usefulness: '+rate+'/5\n2) Suggestions: '+(t||'-')+(e?'\nAccount: '+e:'');
      LS[FB]=JSON.stringify({done:1});location.href=wa(msg);d.remove();
    });
  }
}catch(e){}
})();
/* ---- doctor count (public count route, numbers only; shown at 20 or more) ---- */
(function(){
  var API='https://script.google.com/macros/s/AKfycbxaKSJAF0WZFVxUiuavQEh4w2z0sk0lrcqqThx88uQjosZr246Ew0fvU_yDyJN9BTmcNw/exec';
  var f=document.querySelector('footer');if(!f||!window.fetch)return;
  function get(ns){return fetch(API+'?a=count'+ns,{redirect:'follow'}).then(function(r){return r.json()}).then(function(j){return (j&&j.ok&&j.counts&&+j.counts.total)||0}).catch(function(){return 0})}
  Promise.all([get(''),get('&ns=qb'),get('&ns=mt'),get('&ns=p1')]).then(function(a){
    var n=a[0]+a[1]+a[2]+a[3];
    if(n<20)return;
    var d=document.createElement('div');d.id='xCount';d.style.cssText='text-align:center;font-size:14px;color:var(--muted);margin:8px 0';
    d.textContent='Used by '+n+' users across Dr. Mostafa ElGendy - MRCOG apps';
    f.parentNode.insertBefore(d,f);
  });
})();
/* ---- More Tools: links to the other apps (same list as My Guidelines) ---- */
(function(){
var APPS=[
 ['MRCOG Part 1 Question Bank','15-mrcog-part1-question-bank.html','Basic sciences SBA, notes, mocks'],
 ['MRCOG Part 3 OSCE Preparation','10-mrcog-part3-osce.html','OSCE stations with audio'],
 ['Timing of Birth: Maternal Illness','maternal-timing/1-index.html','When to deliver, condition by condition'],
 ['Drugs in Pregnancy and Breastfeeding','1-pregnancy-breastfeeding-drug-reference.html','Quick safety reference'],
 ['VTE Risk Calculator','2-vte-risk-calculator-pregnancy.html','Pregnancy, puerperium and gynaecology'],
 ['Digital Partograph','3-digital-partograph.html','Labour progress chart'],
 ['CTG Interpretation Trainer','4-ctg-interpretation-trainer.html','NICE NG229 cases'],
 ['Shock Index and Blood Loss Calculator','5-shock-index-blood-loss-calculator.html',''],
 ['Obstetric Drug Dose Calculator','6-obstetric-drug-dose-calculator.html',''],
 ['Pregnancy Tests by Week','7-pregnancy-tests-by-week.html',''],
 ['Gynaecological Cancer Staging','8-gynaecological-cancer-staging.html',''],
 ['Antenatal Lab Interpretation Trainer','11-antenatal-lab-trainer.html',''],
 ['Fetal Growth Chart and EDD Calculator','12-fetal-growth-edd-calculator.html',''],
 ['Ultrasound Interpretation Trainer','13-ultrasound-interpretation-trainer.html',''],
 ['Obstetric Emergency Algorithms','14-obstetric-emergency-algorithms.html','Step-by-step emergency management'],
 ['OET Study Hub','','OET preparation','lock'],
 ['My Guidelines: every O&G guideline in one tap','index.html','Green-top, NICE, TOG, SIPs and leaflets']
];
var st=document.createElement('style');
st.textContent='.x-mtbtn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;box-sizing:border-box;margin:0 0 14px;padding:12px 16px;border:0;border-radius:12px;background:var(--teal);color:#fff;font-weight:700;font-size:16px;cursor:pointer;font-family:inherit;box-shadow:0 2px 6px rgba(0,0,0,.15)}'
+'.x-mtpanel{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px;margin:0 0 14px}'
+'.x-mtpanel h3{margin:2px 0 10px;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:var(--teal)}'
+'.x-ap{display:flex;align-items:center;gap:10px;background:var(--card);border:1px solid var(--line);border-left:4px solid var(--teal);border-radius:10px;padding:11px 12px;margin:0 0 7px;text-decoration:none;color:var(--ink)}'
+'.x-ap .t{flex:1;font-size:15px;font-weight:600;line-height:1.35}'
+'.x-ap .s{display:block;font-size:12px;font-weight:400;color:var(--muted);margin-top:2px}'
+'.x-ap .go{flex:none;color:var(--teal);font-size:20px;font-weight:700}'
+'.x-ap.lock{opacity:.55;cursor:default}';
document.head.appendChild(st);
var head=document.querySelector('header.masthead');if(!head)return;
var btn=document.createElement('button');btn.type='button';btn.className='x-mtbtn';btn.id='xMtBtn';
btn.textContent='🧰 More Tools by Dr. Mostafa ElGendy';
var panel=document.createElement('div');panel.className='x-mtpanel';panel.id='xMtPanel';panel.style.display='none';
panel.innerHTML='<h3>More tools by Dr. Mostafa ElGendy</h3>'+APPS.map(function(a){
  return a[3]==='lock'?'<div class="x-ap lock"><span class="t">'+a[0]+(a[2]?'<span class="s">'+a[2]+'</span>':'')+'</span><span class="go">🔒</span></div>':'<a class="x-ap" href="'+a[1]+'"><span class="t">'+a[0]+(a[2]?'<span class="s">'+a[2]+'</span>':'')+'</span><span class="go">›</span></a>'}).join('');
btn.addEventListener('click',function(){var p=document.getElementById('xMtPanel');var open=p.style.display!=='none';p.style.display=open?'none':'block';if(!open)p.scrollIntoView({block:'nearest'})});
head.parentNode.insertBefore(panel,head.nextSibling);
head.parentNode.insertBefore(btn,panel);
})();
/* title fix: some phone browsers keep the previous page's title when this page is restored from the back/forward cache */
(function(){var T=document.title;window.addEventListener('pageshow',function(e){if(e.persisted&&document.title!==T)document.title=T;else if(e.persisted)document.title=T})})();
