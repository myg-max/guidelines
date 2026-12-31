/* Tips & News banner: central messages per app. Edit M below (new id + text); all apps update at once. */
(function(){
var DEF={id:'t2',go:{x:'focus',sel:'#q'},text:'Tip: you can search any word inside the guideline text itself, not only titles, and matches are highlighted in yellow. New: one search across apps, drugs and questions, and Emergency cards for PPH, eclampsia and shoulder dystocia, both linked under the search box.'};
var M={
 'index.html':[{id:'algo-btn-1',go:{x:'jump',key:'gtg|GTG 76'},text:'New: Algorithms button in guideline topics - tap it on any topic that has an algorithm to see its charts.'},{id:'offline-2d',text:'New: Our apps now work offline for 2 days. Open any app once while online, and it keeps working even with no internet, so it stays with you at work even where there is no connection. Just reconnect for a moment every 2 days to stay up to date. Offline use stays linked to your email and registered devices.'},{id:'gtg34-dec25-update',go:{x:'jump',key:'gtg|GTG 34'},text:'New: GTG 34, Ovarian Cysts in Postmenopausal Women, reflects the RCOG December 2025 update. Asymptomatic, simple, unilateral, unilocular cysts of 3 cm or less need no routine follow-up. For cysts over 3 cm and up to 5 cm meeting the same four criteria, with normal CA125 and RMI I below 200, consider conservative management. Repeat CA125 and transvaginal ultrasound, with transabdominal ultrasound if needed, at 4–6 months.'},{id:'cl-free-1',text:'New: The Case Log app is now FREE for a full year. Just sign in with your email, no payment needed. Log your cases and keep your portfolio ready.'},{id:'algo-link1',href:'https://myg-max.github.io/guidelines/21-algorithms-flowcharts.html',hrefText:'Open Algorithms & Flowcharts',text:'New: Open Tools on a matching guideline topic, then tap Algorithm & flowchart to jump straight to that topic. You can also browse all 80 cards in Algorithms & Flowcharts.'},{id:'rt-1',go:{x:'jump',key:'gtg|GTG 52'},text:'New: helper tools you can try now appear beside the related guideline, under its name. For example, Postpartum Haemorrhage (GTG 52) links to the Shock Index Calculator, the PPH emergency card and the Drug Dose Calculator. Cards with a Mnemonics button, on the Key points line, open a short memory aid.'},{id:'mnem-1',go:{x:'jump',key:'gtg|GTG 52'},text:'New: Mnemonics memory aids - tap the Mnemonics button on the Key points line of a guideline card. Each letter is explained, and items marked our own mnemonic are suggestions for your review.'},{id:'gtg77-2',go:{x:'jump',key:'gtg|GTG 77'},text:'New: a colour-coded aneuploidy screening flowchart now sits inside the GTG 77 card (Cell-Free Fetal DNA) - open Antenatal screening, tap Key points on that card, and tap the chart for full size.'},{id:'shock-new1',go:{x:'open',url:'5-shock-index-blood-loss-calculator.html'},text:'New in the Shock Index and Blood Loss Calculator: a stepwise PPH checklist, shock index trend chart with a 5-minute observation timer, modified SI, a massive transfusion checklist and a big-number Emergency mode.'},{id:'listen-1',text:'New: Tap Listen on any guideline topic to hear it read aloud - great for revision on the go.'},{id:'flow-1',verbatim:1,go:{x:'jump',key:'gtg|GTG 52'},text:"My Guidelines: Flow Charts are rolling out. The diagrams turn guideline pathways into step-by-step references for revision, and each chart now appears inside its own guideline topic - open Postpartum Haemorrhage (GTG 52) to see one. Use the source guideline to check the details."}],
 '1-pregnancy-breastfeeding-drug-reference.html':{id:'dr-2',go:{x:'focus',sel:'#q'},text:'Tip: My O&G Drugs now includes the dose calculator. The search also looks inside the drug entries, not just drug names.'},
 '1-index.html':{id:'mt-1',go:{x:'focus',sel:'#q'},text:'Tip: the search also looks inside the condition text, not just titles.'},
 '15-mrcog-part1-question-bank.html':[{id:'p1-mn1',go:{x:'scroll',sel:'#notesSection .nt-mnb'},text:'New: Mnemonics buttons in Study notes - a chapter with a memory aid now shows a Mnemonics button beside its name. Every letter is explained.'},{id:'p1-14',go:{x:'scroll',sel:'#notesSection'},text:"Tip: You're on the free trial: start with all 6 Physiology notes and the first 2 Endocrinology notes, listed first in Study notes. Subscribe to unlock everything else. New topics are being added to the study notes regularly, so check back often. Missed questions now come back after 1 day and 1 week, and you can practise wrong answers only."}],
 '9-mrcog-question-bank.html':[{id:'p2-mn1',go:{x:'click',sel:'#tabMn'},text:'New: a Mnemonics tab sits next to SBA and EMQ - memory aids grouped by clinical topic, every letter explained.'}],
 '5-shock-index-blood-loss-calculator.html':[{id:'sh-1',go:{x:'scroll',sel:'#stageCard'},text:'New: a stepwise What to do now PPH checklist (ABCDE, fluids, tranexamic acid, uterotonics in sequence, escalation) with tick-off steps.'},{id:'sh-2',go:{x:'scroll',sel:'#trendCard'},text:'New: log readings to plot the shock index trend against the 0.9 / 1.4 / 1.7 thresholds, with a 5-minute observation timer, plus modified SI and an obstetric flag beside the shock index.'},{id:'sh-3',go:{x:'scroll',sel:'#mtpCard'},text:'New: MHP activation timer with the 3-hour tranexamic acid window, a massive transfusion checklist, blood-loss estimation reference, pitfall cards and a big-number Emergency mode.'}],
 '19-case-log.html':{id:'cl-5',go:{x:'scroll',sel:'details'},text:'Case Log procedures are now grouped into tidy collapsible families (tap a family to open it), with caesarean sections split by category 1-4.'}
};
var LAUNCH={id:'algo-launch1',g:1,href:'https://myg-max.github.io/guidelines/21-algorithms-flowcharts.html',hrefText:'Open Algorithms & Flowcharts',text:'New: Algorithms & Flowcharts is ready. Browse 80 obstetrics and gynaecology topics, switch between algorithm and flowchart views, or test yourself in revision mode.'};
var G=[{id:'tgpoll-1',g:1,text:'Daily quiz poll on our Telegram channel - test yourself with a new question every day. \u0627\u062E\u062A\u0628\u0631 \u0646\u0641\u0633\u0643: \u0633\u0624\u0627\u0644 \u064A\u0648\u0645\u064A \u0639\u0644\u0649 \u0642\u0646\u0627\u062A\u0646\u0627 \u0641\u064A \u062A\u0644\u064A\u062C\u0631\u0627\u0645',href:'https://t.me/MRCOGToolsDrMostafa',hrefText:'Open Telegram channel'},{id:'fb-1',g:1,text:'Daily quiz polls and new tools on our Facebook page - follow us to stay updated.\u0020\u062A\u0627\u0628\u0639\u0020\u0635\u0641\u062D\u062A\u0646\u0627\u0020\u0639\u0644\u0649\u0020\u0641\u064A\u0633\u0628\u0648\u0643\u003A\u0020\u0623\u0633\u0626\u0644\u0629\u0020\u064A\u0648\u0645\u064A\u0629\u0020\u0648\u0623\u062F\u0648\u0627\u062A\u0020\u062C\u062F\u064A\u062F\u0629',href:'https://www.facebook.com/share/1JYbTHpSzF/',hrefText:'Open Facebook page',hrefColor:'#1877F2'}];
var CSS='#tnbox{position:relative;z-index:5;box-sizing:border-box;width:100%;max-width:100%;align-self:stretch;margin:0;font-family:system-ui,-apple-system,sans-serif}'
+'#tnbox .tnbtn{display:flex;width:100%;box-sizing:border-box;align-items:center;gap:8px;margin:0;padding:9px 14px;min-height:40px;border:0;border-radius:0;background:linear-gradient(90deg,#F2570C,#FF8A00);color:#fff;font:700 13.5px/1.25 system-ui,-apple-system,sans-serif;text-align:left;cursor:pointer;text-shadow:0 1px 1px rgba(110,30,0,.45);animation:tnglow 1.5s ease-in-out infinite}'
+'#tnbox .tnbtn .tni{flex:none;width:22px;height:22px;line-height:0;text-shadow:none;filter:drop-shadow(0 0 4px rgba(255,255,255,.8));animation:tnblink 1.1s ease-in-out infinite}'
+'@keyframes tnblink{0%,100%{opacity:1}50%{opacity:.15}}'
+'#tnbox .tnbtn .tnt{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
+'#tnbox .tnbtn .tnc{flex:none;font-size:12px;opacity:.9}'
+'#tnbox .tnpn{margin:0;padding:12px 14px;max-height:35vh;overflow-y:auto;-webkit-overflow-scrolling:touch;background:#FFF7ED;border-bottom:3px solid #FB923C;font-size:14px;line-height:1.55;color:#7c2d12}#tnbox .tnpn[hidden]{display:none}'
+'#tnbox .tnpn button{display:block;margin:12px 0 0;padding:10px 20px;min-height:44px;border:0;border-radius:10px;background:#EA580C;color:#fff;font:700 14px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer}'
+'#tnbox .tnpn button.tngo{background:#fff;color:#C2410C;border:2px solid #EA580C}'
 +'#tnbox .tnrow{padding:14px 0 0;border-top:2px solid #FB923C;margin-top:14px}#tnbox .tnrow:first-child{padding-top:0;border-top:0;margin-top:0}'
 +'#tnbox .tnrowt{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;cursor:pointer;font-size:13.5px}'
 +'#tnbox .tnrowt.open{display:block;overflow:visible}'
 +'#tnbox .btnrow{display:flex;gap:8px;margin:8px 0 0}'
 +'#tnbox .btnrow button{flex:1;margin:0!important;min-height:40px;padding:8px 10px;font-size:13px}'
 +'#tnbox .tnrow.tn-compact{display:grid;grid-template-columns:minmax(0,1fr) 32px;align-items:center;gap:4px;padding:0;margin:0}'
 +'#tnbox .tnrow.tn-compact:not(:first-child){border-top-width:1px}'
 +'#tnbox .tn-compact button{display:flex;align-items:center;min-height:36px;margin:0;padding:4px 5px;border:0;border-radius:6px;background:transparent;color:inherit;font:650 12.5px/1.3 system-ui;text-align:left}'
 +'#tnbox .tn-compact button.tn-slim-open{justify-content:space-between;gap:5px;width:100%;overflow-wrap:break-word;background:transparent;border:0;color:inherit;font-weight:550}'
 +'#tnbox .tn-compact .tn-slim-open span:last-child{flex:none;font-size:17px;line-height:1}'
 +'#tnbox .tn-compact .tn-slim-dismiss{justify-content:center;width:32px;font-size:19px;line-height:1}'
 +'#tnbox .tn-compact button:hover,#tnbox .tn-compact button:focus-visible{background:rgba(234,88,12,.12)}'
 +'#tnbox .tnpn a{display:block;margin:8px 0 0!important;padding:9px 14px!important;min-height:40px!important;font-size:13px!important}'
+'@keyframes tnglow{0%,100%{box-shadow:0 2px 8px 0 rgba(255,90,0,.45);filter:brightness(1)}50%{box-shadow:0 3px 20px 5px rgba(255,100,0,.95);filter:brightness(1.12)}}'
+'@media (prefers-reduced-motion:reduce){#tnbox .tnbtn{animation:none;box-shadow:0 3px 16px 4px rgba(255,100,0,.8)}}'
+'@media (prefers-color-scheme:dark){#tnbox .tnpn{background:#3a2412;border-color:#9a5a1e;color:#fde3c4}}';
window.__tnShow=function(){window.__tnForce=1;var d0=document.getElementById('tnbox');if(d0)d0.remove();try{show();}finally{window.__tnForce=0;}var d2=document.getElementById('tnbox');if(d2){var b2=d2.querySelector('.tnbtn');var p2=d2.querySelector('.tnpn');if(b2&&p2&&p2.hidden){b2.click();var br=b2.getBoundingClientRect();p2.style.position='fixed';p2.style.top=Math.round(br.bottom+6)+'px';p2.style.right='8px';p2.style.left='auto';p2.style.zIndex='9999';}}};
function show(){
 if(!document.body||document.getElementById('tnbox'))return;
 var app=(location.pathname.split('/').pop()||'index.html');
 var KEEP={'index.html':1};
 if(app==='index.html'&&!/^\/guidelines\/(index\.html)?$/.test(location.pathname))return;
 var L=M[app]||(KEEP[app]?DEF:null);
 var gd=Math.floor(Date.now()/864e5)%G.length;L=[].concat(L||[],G.length?[G[gd]]:[]);
 if(app!=='21-algorithms-flowcharts.html'&&app!=='index.html'&&!/\/oet-/.test(location.pathname))L.push(LAUNCH);
 var items=[];
 L.forEach(function(TN,ix){
  var key='tno_'+app+((ix||TN.g)?'_'+TN.id:'');
  var seen='';try{seen=localStorage.getItem(key)||''}catch(e){}
  if(seen===TN.id)return;
  items.push({TN:TN,key:key});
 });
 // Hide only the calculator-merger announcement on the My Guidelines home page.
 function addTopicNotice(TN){var key='tno_'+app+'_'+TN.id,seen='';try{seen=localStorage.getItem(key)||''}catch(e){}if(seen!==TN.id)items.unshift({TN:TN,key:key,compact:true});}
 if(app==='index.html'&&window.SIP58_REVIEW)addTopicNotice({id:'sip58-2026-update-1',go:{x:'guideline-topic',tab:'sip',key:'sip|SIP 58'},text:'New: Updated Key points for RCOG SIP 58 (2026 second edition).'});
 if(app==='index.html'&&window.ESC25)addTopicNotice({id:'esc25-pregnancy-new-1',go:{x:'guideline-topic',tab:'esc',key:'esc|ESC 2025'},text:'New: ESC 2025 cardiovascular disease in pregnancy.'});
 if(app==='index.html')addTopicNotice({id:'ng257-tog26-ui-1',go:{x:'guideline-topic',tab:'nice',key:'nice|NG257'},text:'New: NICE NG257 fertility problems key points updated with the TOG 2026 unexplained infertility review.'});
 if(app==='index.html'){var podcastTip={id:'podcast-coming-soon-1',verbatim:1,text:'Podcast coming soon'};var podcastKey='tno_'+app+'_'+podcastTip.id,podcastSeen='';try{podcastSeen=localStorage.getItem(podcastKey)||''}catch(e){}if(podcastSeen!==podcastTip.id)items.unshift({TN:podcastTip,key:podcastKey});}
 if(app==='index.html'){var fetalTip={id:'fetal-sba-share-coming-soon-1',verbatim:1,text:'Coming soon in Fetal Medicine: Quick SBA quiz and a shareable key-point card.'};var fetalKey='tno_'+app+'_'+fetalTip.id,fetalSeen='';try{fetalSeen=localStorage.getItem(fetalKey)||''}catch(e){}if(fetalSeen!==fetalTip.id)items.unshift({TN:fetalTip,key:fetalKey});}
 // Replace the retired two-day Calculators promotion without changing other tips.
 var calcTipPath=location.pathname.replace(/\/+$|\.html$/g,'');
 var calcTipRoutes=["index","1-pregnancy-breastfeeding-drug-reference","3-digital-partograph","4-ctg-interpretation-trainer","7-pregnancy-tests-by-week","8-gynaecological-cancer-staging","9-mrcog-question-bank","10-mrcog-part3-osce","11-antenatal-lab-trainer","12-fetal-growth-edd-calculator","13-ultrasound-interpretation-trainer","14-obstetric-emergency-algorithms","15-mrcog-part1-question-bank","16-differential-diagnosis-trainer","17-saudi-board-question-bank","18-viva-practice","19-case-log","20-ukmec-condition-checker","21-algorithms-flowcharts","22-og-investigations","23-og-decisions","24-my-labour-room","25-mrcog-part3-osce-and-viva","emerg"];
 var calcTipRelative=calcTipPath.startsWith('/guidelines/')?calcTipPath.slice(12):'';
 if(calcTipPath==='/guidelines'||calcTipRoutes.indexOf(calcTipRelative)!==-1||/^oet-(?:flashcards|listening-words|listening|reading|study-hub|writing)(?:\/1-index)?$/.test(calcTipRelative)){
  var calcTip={"id":"calc-free-dec26-1","verbatim":1,"text":"My O&G Calculators is now completely FREE. Six clinical calculators in one place: due date, Bishop score, Anti-D, APGAR, VTE risk and Shock Index. Open it with your email, no payment.","href":"https://myg-max.github.io/guidelines/14-og-calculators.html","hrefText":"Open My O&G Calculators"};
  var calcTipKey='tno_'+(calcTipRelative||'index')+'_'+calcTip.id,calcTipSeen='';
  try{calcTipSeen=localStorage.getItem(calcTipKey)||''}catch(e){}
  if(calcTipSeen!==calcTip.id)items.unshift({TN:calcTip,key:calcTipKey});
 }
 if(!items.length&&window.__tnForce){L.forEach(function(TN,ix){items.push({TN:TN,key:'tno_'+app+((ix||TN.g)?'_'+TN.id:''),read:1});});}
 if(!items.length)return;
 if(!document.getElementById('tnstyle')){var st=document.createElement('style');st.id='tnstyle';st.textContent=CSS;document.head.appendChild(st)}
 var d=document.createElement('div');d.id='tnbox';
 var b=document.createElement('button');b.type='button';b.className='tnbtn';b.setAttribute('aria-expanded','false');
 var ic=document.createElement('span');ic.className='tni';ic.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#fff" d="M12 1.5l2.9 6.6 7.1.7-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 8.8l7.1-.7z"/></svg>';
 var tt=document.createElement('span');tt.className='tnt';
 var ch=document.createElement('span');ch.className='tnc';ch.textContent='▾';
 b.appendChild(ic);b.appendChild(tt);b.appendChild(ch);
 var p=document.createElement('div');p.className='tnpn';p.hidden=true;
 function label(){tt.textContent=items.length?('What is new ('+items.length+')'):''}
 label();
 function done(it,row){
  try{localStorage.setItem(it.key,it.TN.id)}catch(e){}
  row.remove();
  items=items.filter(function(x){return x!==it});
  label();
  if(!items.length){d.remove();if(window.__tnOff)window.__tnOff();return}
 }
 items.slice().forEach(function(it){
  var TN=it.TN;
  var row=document.createElement('div');row.className='tnrow'+(it.compact?' tn-compact':'');
  if(it.compact){
   var op=document.createElement('button');op.type='button';op.className='tngo tn-slim-open';op.title='Go to this topic';op.setAttribute('aria-label','Open topic: '+TN.text);
   var copy=document.createElement('span');copy.dir='auto';copy.textContent=TN.text;
   var arrow=document.createElement('span');arrow.textContent='›';arrow.setAttribute('aria-hidden','true');op.appendChild(copy);op.appendChild(arrow);op.onclick=function(){goAct(TN.go)};
   var dismiss=document.createElement('button');dismiss.type='button';dismiss.className='tn-slim-dismiss';dismiss.title='Dismiss notice';dismiss.setAttribute('aria-label','Dismiss notice: '+TN.text);
   var cross=document.createElement('span');cross.textContent='×';cross.setAttribute('aria-hidden','true');dismiss.appendChild(cross);dismiss.onclick=function(){done(it,row)};
   row.appendChild(op);row.appendChild(dismiss);p.appendChild(row);return;
  }
  var raw=TN.text,pre=/^(Tip|New):\s*/i.test(raw)?'':'New: ';
  var t=document.createElement('div');t.dir='auto';t.className='tnrowt';t.title='Tap to read in full';t.onclick=function(){t.classList.toggle('open')};
  var tx=pre+raw;t.textContent=TN.verbatim?raw:tx.charAt(0).toUpperCase()+tx.slice(1);if(TN.verbatim)t.style.whiteSpace='pre-line';row.appendChild(t);
  if(TN.href){var lk=document.createElement('a');lk.href=TN.href;lk.target='_blank';lk.rel='noopener';lk.textContent=TN.hrefText||'Open link';lk.style.cssText='display:block;margin:12px 0 0;padding:10px 20px;min-height:44px;box-sizing:border-box;border-radius:10px;background:'+(TN.hrefColor||'#229ED9')+';color:#fff;font:700 14px/1.2 system-ui,-apple-system,sans-serif;text-align:center;text-decoration:none';lk.onclick=function(){try{if(window.__tgsave)window.__tgsave()}catch(e){}};row.appendChild(lk)}
  var br=document.createElement('div');br.className='btnrow';
  if(TN.go){var gb=document.createElement('button');gb.type='button';gb.className='tngo';gb.textContent='Go to it';gb.onclick=function(){goAct(TN.go)};br.appendChild(gb)}
  var ok=document.createElement('button');ok.type='button';ok.textContent='Got it';
  ok.onclick=function(){done(it,row)};
  br.appendChild(ok);
  row.appendChild(br);
  p.appendChild(row);
 });
 b.onclick=function(){
  if(p.hidden){p.hidden=false;b.setAttribute('aria-expanded','true');b.style.animation='none';b.style.boxShadow='none';b.style.filter='none';ch.textContent='▴'}
  else{p.hidden=true;b.setAttribute('aria-expanded','false');ch.textContent='▾'}
 };
 d.appendChild(b);d.appendChild(p);
 document.body.insertBefore(d,document.body.firstChild);
}
function goAct(g){try{
 if(g.x==='guideline-topic'){
  if(document.getElementById('gl-prelock')||document.getElementById('glgate'))return;
  var tabs=document.getElementById('tabs'),t=tabs&&Array.from(tabs.querySelectorAll('[data-t]')).find(function(el){return el.dataset.t===g.tab});
  if(!t)return;
  var b=document.querySelector('#tnbox .tnbtn[aria-expanded="true"]');if(b)b.click();
  t.click();var a=document.getElementById('i-'+encodeURIComponent(g.key));
  if(a){a.scrollIntoView({block:'center'});a.focus({preventScroll:true})}
  return;
 }
 if(g.x==='open'&&g.url){location.href=g.url;return}
 if(g.x==='jump'&&window.xjump){window.xjump(g.key);return}
 var el=document.querySelector(g.sel);if(!el)return;
 el.scrollIntoView({block:'center'});
 if(g.x==='click'){el.click();return}
 if(g.x==='focus'&&el.focus)el.focus();
 var old=el.style.outline;el.style.outline='3px solid #F2570C';setTimeout(function(){el.style.outline=old},2300)
}catch(e){}}
function gateUp(){var g=document.getElementById('glgate');if(!g)return false;var s=getComputedStyle(g);return s.display!=='none'&&s.visibility!=='hidden'&&g.offsetHeight>0}
var hadGate=false;
function joinCard(){
 var K='gl_join_v1';try{if(localStorage.getItem(K))return}catch(e){return}
 if(document.getElementById('glJoin'))return;
 var o=document.createElement('div');o.id='glJoin';
 o.style.cssText='position:fixed;left:0;right:0;top:0;bottom:0;z-index:2147483000;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:18px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif';
 var bs='display:block;margin:8px 0 0;padding:12px 14px;border:1px solid #d4e1e9;border-radius:11px;color:#12355b;background:#f1f6fa;font:700 14px/1.2 system-ui,-apple-system,sans-serif;text-align:center;text-decoration:none';
 o.innerHTML='<div style="background:#fff;color:#1e293b;max-width:340px;width:100%;border-radius:16px;padding:20px 18px 16px;box-shadow:0 10px 40px rgba(0,0,0,.35);text-align:center"><div style="font-size:18px;font-weight:800;color:#0e7490">Welcome!</div>'
+'<button id="glJoinX" style="display:block;width:100%;min-height:46px;box-sizing:border-box;margin:12px 0 0;padding:11px 16px;border:0;border-radius:11px;background:#12355b;color:#fff;font:700 15px system-ui,sans-serif;cursor:pointer">Continue to the app</button>'
+'<div style="font-size:14px;line-height:1.45;margin:14px 0 6px">Optional: Join our community for tools, quizzes, and updates.</div>'
 +'<a data-j href="https://t.me/MRCOGToolsDrMostafa" target="_blank" rel="noopener" style="'+bs+'">Join our Telegram channel</a>'
 +'<a data-j href="https://t.me/+7vA8ctY7SYM1NzM0" target="_blank" rel="noopener" style="'+bs+'">Join our Telegram group</a>'
 +'<a data-j href="https://www.facebook.com/share/1JYbTHpSzF/" target="_blank" rel="noopener" style="'+bs+'">Follow our Facebook page</a>'
 +'</div>';
 function done(){try{localStorage.setItem(K,'1')}catch(e){}if(o.parentNode)o.parentNode.removeChild(o)}
 o.addEventListener('click',function(e){var t=e.target;if(t.id==='glJoinX'||t===o)done();else if(t.closest&&t.closest('[data-j]'))setTimeout(done,300)});
 document.body.appendChild(o)}
function go(){var n=0;var iv=setInterval(function(){n++;var b=document.getElementById('tnbox');
 if(gateUp()){hadGate=true;if(b)b.remove();return}
 if(hadGate)joinCard()
 if(!b&&document.body)show();
 if(n>1800)clearInterval(iv)},700)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();

/* ---- tips bulb: lives in the program strip, no count, off once read ---- */
(function(){
  if(document.getElementById('tnbulb-css'))return;
  var st=document.createElement('style');st.id='tnbulb-css';
  st.textContent=
   '#tnbox.tn-instrip{position:relative;margin:0;padding:0;background:none;box-shadow:none;border:0;display:flex;align-items:center;align-self:center}'+
   '#tnbox .tnbtn.tn-bulb{width:26px;height:26px;min-height:0;padding:0;border-radius:50%;background:transparent;box-shadow:none;border:0;display:flex;align-items:center;justify-content:center;color:#FFC43D;font-size:15px;line-height:1;text-shadow:none;animation:tnPulse 2.2s ease-in-out infinite}'+
   '#tnbox .tnbtn.tn-bulb .tnt,#tnbox .tnbtn.tn-bulb .tnc{display:none}'+
   '#tnbox.is-off .tnbtn.tn-bulb{color:rgba(255,255,255,.34);animation:none;text-shadow:none}'+
   '#tnbox.tn-floating{position:fixed;top:6px;right:10px;left:auto;z-index:9999;background:rgba(255,255,255,.92);border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,.18)}'+
   '#tnbox.tn-instrip .tnpn{position:fixed;top:132px;right:8px;left:auto;width:min(92vw,430px);max-height:70vh;overflow:auto;z-index:9999}'+
   '@keyframes tnPulse{0%,100%{opacity:1}50%{opacity:.62}}';
  document.head.appendChild(st);
  function place(){
    var d=document.getElementById('tnbox');if(!d)return;
    var b=d.querySelector('.tnbtn');if(b)b.classList.add('tn-bulb');
    var ic=d.querySelector('.tni');if(ic&&!ic.textContent.trim())ic.textContent='Tips';
    var strip=document.getElementById('mygShell');
    if(strip){d.classList.add('tn-instrip');d.classList.remove('tn-floating');
      if(!strip.contains(d)){var rf=document.getElementById('msRf');if(rf)strip.insertBefore(d,rf);else strip.appendChild(d);}}
    else{var tabs=document.getElementById('tabs');
      if(tabs){d.classList.add('tn-instrip');d.classList.remove('tn-floating');
        if(!tabs.contains(d))tabs.appendChild(d);}
      else{d.classList.add('tn-floating');}}
  }
  window.__tnPlace=place;
  window.__tnOff=function(){
    var d=document.getElementById('tnbox');
    if(!d){
      var strip=document.getElementById('mygShell')||document.getElementById('tabs');if(!strip)return;
      d=document.createElement('div');d.id='tnbox';d.className='tn-instrip is-off';
      var b=document.createElement('button');b.type='button';b.className='tnbtn tn-bulb';b.setAttribute('aria-label','Tips');
      b.innerHTML='<span class="tni">Tips</span>';
      b.addEventListener('click',function(ev){ev.preventDefault();if(window.__tnShow)window.__tnShow();});
      d.appendChild(b);
      var rf=document.getElementById('msRf');if(rf)strip.insertBefore(d,rf);else strip.appendChild(d);
      return;
    }
    d.classList.add('is-off');
    var bb=d.querySelector('.tnbtn');if(bb)bb.classList.add('tn-bulb');
  };
  function ensure(){
    place();
    if(document.getElementById('tnbox'))return;
    var strip=document.getElementById('mygShell')||document.getElementById('tabs');
    if(!strip)return;
    if(!strip.querySelector('#tnbox')&&window.__tnOff)window.__tnOff();
  }
  setInterval(ensure,600);setTimeout(ensure,300);
})();

})();
/* Tips bulb placement: the bulb belongs in the top bar, beside refresh.
   The banner code above appends #tnbox to the scrolling #tabs strip, which on a
   phone leaves it past the right edge next to Favourites. Keep it in #hvTopRight,
   immediately left of the refresh button, at the same 21px size as the other
   top-bar icons; the panel opens below the header. */
(function(){
  if(document.getElementById('tnbulb-top-css'))return;
  var st=document.createElement('style');st.id='tnbulb-top-css';
  st.textContent=
   '#tnbox .tnbtn{display:none!important}#tnbox.tn-topright{position:relative;margin:0 2px 0 0;padding:0;background:none;box-shadow:none;border:0;display:flex;align-items:center;align-self:center}'+
   '#tnbox.tn-topright .tnbtn.tn-bulb{width:auto;min-width:36px;height:21px;min-height:0;padding:0 7px;border-radius:6px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.35);color:#fff;font:700 9.5px/1 system-ui,-apple-system,sans-serif;letter-spacing:.2px;display:inline-flex;align-items:center;justify-content:center;overflow:visible;text-shadow:none;box-shadow:none;animation:none}#tnbox.tn-topright:not(.is-off) .tnbtn.tn-bulb{background:#FFC43D;border-color:#FFD97A;color:#3A2200;animation:tnChipPulse 1.8s ease-in-out infinite}@keyframes tnChipPulse{0%,100%{box-shadow:0 0 0 0 rgba(255,196,61,.75)}50%{box-shadow:0 0 0 3px rgba(255,196,61,.3)}}#tnbox.tn-topright.is-off .tnbtn.tn-bulb{background:rgba(255,255,255,.10);border-color:rgba(255,255,255,.28);color:rgba(255,255,255,.62);animation:none}#tnbox.tn-topright .tnbtn.tn-bulb .tni{width:auto;height:auto;line-height:1;font-size:9.5px;display:inline;text-align:center;overflow:visible}'+
   '#tnbox.tn-topright .tnpn{position:fixed;top:132px;right:8px;left:auto;width:min(92vw,430px);max-height:70vh;overflow:auto;z-index:9999}';
  document.head.appendChild(st);
  var busy=false;
  function fix(){
    if(busy)return;busy=true;
    try{
      var d=document.getElementById('tnbox'),top=document.getElementById('hvTopRight');
      if(d&&top){
        if(!top.contains(d)){var rf=document.getElementById('hvRefreshTop');
          if(rf)top.insertBefore(d,rf);else top.appendChild(d);}
        if(!d.classList.contains('tn-topright')||d.classList.contains('tn-instrip')||d.classList.contains('tn-floating')){
          d.classList.add('tn-topright');d.classList.remove('tn-instrip','tn-floating');}
      }
    }catch(e){}
    busy=false;
  }
  try{new MutationObserver(fix).observe(document.body,{childList:true,subtree:true})}catch(e){}
  setInterval(fix,500);setTimeout(fix,300);
})();
