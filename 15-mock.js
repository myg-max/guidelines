/* MRCOG Part 1 full-length mock papers. Paid accounts only (the bank is trimmed for free accounts by 9-gate.js).
   Real format (RCOG): two papers, each 2.5 hours (150 min), 100 SBA per paper.
   SBA = 40% and EMQ = 60% of each paper's marks. */
(function(){
var SBA_N=100, EMQ_N=0, MIN=150, STATE_KEY='p1MockStateV1';
var LS=localStorage;
function $(s,r){return (r||document).querySelector(s)}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function isFull(){
  try{ if(!(LS.p1_plan==='full'&&(LS.p1_tok||(!LS.p1_out&&LS.p1_gl_unused)))) return false; }catch(e){ return false; }
  return typeof QUESTIONS!=='undefined'&&QUESTIONS.length>=SBA_N*2;
}
function lin(t){ return (typeof linkifyExpl==='function')?linkifyExpl(t):esc(t); }
function linSrc(t){ return (typeof linkifySource==='function')?linkifySource(t):esc(t); }
function rng(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function perm(n,rand){var a=[];for(var i=0;i<n;i++)a.push(i);for(var j=n-1;j>0;j--){var k=Math.floor(rand()*(j+1));var t=a[j];a[j]=a[k];a[k]=t}return a}

/* ---------- one-time free trial of Mock Paper 1 (free plan) ---------- */
var TRIAL_KEY='p1MockTrialV1', FULLB=null, TRIM=null;
function trialState(){try{return LS[TRIAL_KEY]||''}catch(e){return ''}}
function loadFull(){
  if(FULLB)return Promise.resolve(FULLB);
  var srcs=[].slice.call(document.scripts).map(function(x){return x.getAttribute('src')||''});
  var all=srcs.filter(function(u){return /^15-sba-\d+\.js(?:\?.*)?$/.test(u)}).concat([]);
  return Promise.all(all.map(function(u){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.text()})})).then(function(t){
    var r=(new Function(t.join('\n;')+';var EMQ_THEMES=[];return [QUESTIONS,EMQ_THEMES]'))();FULLB={q:r[0],t:r[1]};return FULLB;
  });
}
function swapFull(){
  if(!FULLB||TRIM||QUESTIONS.length>=FULLB.q.length)return;
  TRIM={q:QUESTIONS.slice(),t:EMQ_THEMES.slice()};
  QUESTIONS.length=0;FULLB.q.forEach(function(x){QUESTIONS.push(x)});
  EMQ_THEMES.length=0;FULLB.t.forEach(function(x){EMQ_THEMES.push(x)});
}
function restoreTrim(){
  if(!TRIM)return;
  QUESTIONS.length=0;TRIM.q.forEach(function(x){QUESTIONS.push(x)});
  EMQ_THEMES.length=0;TRIM.t.forEach(function(x){EMQ_THEMES.push(x)});
  TRIM=null;
}

/* ---------- styles ---------- */
var st=document.createElement('style');
st.textContent='.tabs button.active{background:transparent!important;color:var(--teal-d)!important}'
+'#mockSection .mk-card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px;margin-bottom:12px}'
+'#mockSection h2{margin:0 0 6px;font-size:20px;color:var(--navy)}@media (prefers-color-scheme:dark){#mockSection h2{color:var(--ink)}}'
+'#mockSection .mk-sub{color:var(--muted);font-size:14px;margin:4px 0}'
+'#mockSection .mk-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media (max-width:480px){#mockSection .mk-grid{grid-template-columns:1fr}}'
+'#mockSection .mk-paper{background:var(--card);border:2px solid var(--line);border-radius:12px;padding:14px;text-align:left;color:var(--ink);cursor:pointer;font:inherit;width:100%}'
+'#mockSection .mk-paper:hover:not([disabled]){border-color:var(--teal)}'
+'#mockSection .mk-paper b{display:block;font-size:17px;color:var(--teal-d)}'
+'#mockSection .mk-paper span{display:block;font-size:13px;color:var(--muted);margin-top:3px}'
+'#mockSection .mk-paper[disabled]{opacity:.65;cursor:not-allowed;background:var(--btn)}'
+'#mockSection .mk-lock{background:var(--amber-bg);border:1px solid var(--line);border-radius:10px;padding:10px 12px;font-size:14px;margin:0 0 12px;color:var(--ink)}#mockSection .mk-lock b{color:var(--amber)}'
+'#mockSection .mk-btn{min-height:50px;padding:10px 16px;font-size:16px;font-weight:700;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;font-family:inherit}'
+'#mockSection .mk-btn.pri{background:var(--teal);border-color:var(--teal);color:#fff}'
+'#mockSection .mk-btn.dng{background:var(--red);border-color:var(--red);color:#fff}'
+'#mockSection .mk-btn[disabled]{opacity:.5;cursor:not-allowed}'
+'#mockSection .mk-bar{position:sticky;top:0;z-index:20;background:var(--bg);padding:8px 0;display:flex;gap:8px;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);margin-bottom:10px}'
+'#mockSection .mk-timer{font-variant-numeric:tabular-nums;font-size:22px;font-weight:800;color:var(--navy)}@media (prefers-color-scheme:dark){#mockSection .mk-timer{color:var(--ink)}}'
+'#mockSection .mk-timer.warn{color:var(--red)}'
+'#mockSection .mk-meta{font-size:13px;color:var(--muted)}'
+'#mockSection .mk-row{display:flex;gap:8px;margin-top:12px}#mockSection .mk-row .mk-btn{flex:1}'
+'#mockSection .mk-opt{display:flex;gap:12px;align-items:flex-start;text-align:left;width:100%;min-height:54px;padding:12px;border-radius:12px;border:2px solid var(--line);background:var(--card);color:var(--ink);font-size:16px;cursor:pointer;line-height:1.45;margin-bottom:8px;font-family:inherit}'
+'#mockSection .mk-opt.sel{border-color:var(--teal);background:var(--btn)}'
+'#mockSection .mk-opt .letter{flex:0 0 30px;height:30px;border-radius:50%;background:var(--btn);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px}'
+'#mockSection .mk-opt.sel .letter{background:var(--teal);color:#fff}'
+'#mockSection .mk-opt.correct{border-color:var(--green);background:var(--green-bg)}#mockSection .mk-opt.wrong{border-color:var(--red);background:var(--red-bg)}'
+'#mockSection .mk-map{display:grid;grid-template-columns:repeat(10,1fr);gap:4px;margin-top:8px}'
+'#mockSection .mk-map button{min-height:34px;padding:0;font-size:12px;border-radius:6px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}'
+'#mockSection .mk-map button.ans{background:var(--teal);color:#fff;border-color:var(--teal)}'
+'#mockSection .mk-map button.flag{outline:2px solid var(--amber);outline-offset:1px}'
+'#mockSection .mk-map button.cur{box-shadow:0 0 0 2px var(--navy)}'
+'#mockSection .mk-emqopts{background:var(--btn);border-radius:10px;padding:8px 12px;margin:8px 0;font-size:14px}'
+'#mockSection .mk-big{font-size:44px;font-weight:800;text-align:center;color:var(--teal-d);margin:4px 0}'
+'#mockSection .mk-two{display:flex;gap:8px;margin:8px 0}#mockSection .mk-two div{flex:1;background:var(--btn);border-radius:10px;padding:10px;text-align:center;font-size:13px;color:var(--muted)}#mockSection .mk-two b{display:block;font-size:20px;color:var(--ink)}'
+'#mockSection .mk-rev{border:1px solid var(--line);border-radius:12px;padding:12px;margin-bottom:10px;background:var(--card);font-size:15px}'
+'#mockSection .mk-rev .tag{font-size:12px;font-weight:700;color:var(--teal-d)}'
+'#mockSection .mk-rev .no{color:var(--red)}#mockSection .mk-rev .yes{color:var(--green)}';
document.head.appendChild(st);

/* ---------- tab + section ---------- */
var tabs=$('.tabs');
if(!tabs) return;
var tabBtn=document.createElement('button');tabBtn.type='button';tabBtn.id='tabMock';tabBtn.textContent='Mock exams';
tabs.appendChild(tabBtn);
var topBtn=document.createElement('button');topBtn.type='button';topBtn.id='mkTopBtn';topBtn.textContent='⏱ Timed mock exams: full papers, timer, score and review';topBtn.style.cssText='display:block;width:100%;margin:10px 0;padding:12px;border:0;border-radius:12px;background:#4338ca;color:#fff;font-weight:700;font-size:15px;cursor:pointer';topBtn.addEventListener('click',function(){tabBtn.click();});tabs.parentNode.insertBefore(topBtn,tabs);
var sec=document.createElement('div');sec.id='mockSection';sec.className='hidden';
var anchor=$('#emqSection');
anchor.parentNode.insertBefore(sec,anchor.nextSibling);
function showMock(on){
  $('#sbaSection').classList.toggle('hidden',on||!$('#tabSba').classList.contains('active'));
  $('#emqSection').classList.toggle('hidden',on||!$('#tabEmq').classList.contains('active'));
  sec.classList.toggle('hidden',!on);
  tabBtn.classList.toggle('active',on);
  if(on){$('#tabSba').classList.remove('active');$('#tabEmq').classList.remove('active');}
}
tabBtn.addEventListener('click',function(){
  $('#sbaSection').classList.add('hidden');$('#emqSection').classList.add('hidden');
  sec.classList.remove('hidden');
  $('#tabSba').classList.remove('active');$('#tabEmq').classList.remove('active');tabBtn.classList.add('active');
  if(M&&M.mode==='exam'&&M.trial){swapFull();renderExam();}
  else if(!M||M.mode==='home')renderHome();
  window.scrollTo({top:0});
});
['tabSba','tabEmq'].forEach(function(id){
  $('#'+id).addEventListener('click',function(){restoreTrim();sec.classList.add('hidden');tabBtn.classList.remove('active');},true);
});

/* ---------- state ---------- */
var M=null,tick=null,restartNotice=false;
// Conservative fallback for old saves lacking rubrics: stable IDs of edited stems, options or keys.
var revisedMockIds=new Set(["q11m7bgo","q14qiozd","q17z22eq","q17znw06","q18188rb","q18ma4ib","q18pr2wl","q18zx0z9","q1aw2ail","q1bnr1oi","q1bydaag","q1cg2vb4","q1d4h7zu","q1h4m1jn","q1lqjei7","q1m1n246","q1mtn6nw","q1mu2q72","q1nff7hm","q1rflmgf","q1w9cfwg","q1wr0gbh","q1y4scce","q1zlj7l","q36zc6x","q5hnpc8","q9cbjpv","qd5engw","qdtl3jf","qdtvxbu","qfr38go","qhqharv","qhwg57i","qj6n1le","qmwbefo","qtegrq","qvsp0lj","qwhoy3z","qx4n5ez","qz47yav","qzskwwf"]);
function rubric(q){return JSON.stringify([p1Stem(q),q.o,q.a]);}
function invalidate(s){clearSaved();restartNotice=true;if(s.trial&&trialState()==='started'){try{LS.removeItem(TRIAL_KEY)}catch(e){}}}
function markRestart(){return '<div class="mk-card mk-lock" role="status">Your saved mock included questions that have changed. To avoid scoring earlier answers against different choices, start a new mock. Your practice history is unchanged.</div>';}
function save(){ if(!M||M.mode!=='exam')return; try{LS[STATE_KEY]=JSON.stringify({id:M.id,min:M.min||MIN,label:M.label,sba:M.sba,sbaKeys:M.sba.map(function(i){return qKey(QUESTIONS[i]);}),sbaRubrics:M.sba.map(function(i){return rubric(QUESTIONS[i]);}),emq:M.emq,ans:M.ans,flag:M.flag,start:M.start,end:M.end,pos:M.pos,trial:M.trial?1:0,nS:QUESTIONS.length,nT:EMQ_THEMES.length})}catch(e){} }
function loadSaved(){ try{var s=JSON.parse(LS[STATE_KEY]||'null');if(!s||!s.end)return null;if(!s.trial&&!resolveSba(s,QUESTIONS,EMQ_THEMES)){invalidate(s);return null;}return s}catch(e){return null} }
function resolveSba(s,bank,themes){
  if(s.nT!==themes.length||!Array.isArray(s.sba))return false;
  if(Array.isArray(s.sbaKeys)){
    var idx=Object.create(null);bank.forEach(function(q,i){var k=qKey(q);idx[k]=idx[k]===undefined?i:-1;});
    var remapped=s.sbaKeys.map(function(k){return idx[k];});
    if(remapped.length!==s.sba.length||remapped.some(function(i){return !Number.isInteger(i)||i<0;}))return false;
    s.sba=remapped;return unchanged(s,bank);
  }
  // Existing full papers at 1032 items keep the exact original ordering in this append-only change.
  if(s.nS!==bank.length&&(s.trial||s.nS!==1032||bank[1032]?.t!=='Data Interpretation'))return false;
  return s.sba.every(function(i){return Number.isInteger(i)&&i>=0&&i<s.nS&&i<bank.length;})&&unchanged(s,bank);
}
function unchanged(s,bank){
  if(Array.isArray(s.sbaRubrics))return s.sbaRubrics.length===s.sba.length&&s.sba.every(function(i,p){return rubric(bank[i])===s.sbaRubrics[p];});
  return s.sba.every(function(i){return !revisedMockIds.has(qKey(bank[i]));});
}
function clearSaved(){ try{LS.removeItem(STATE_KEY)}catch(e){} }

function buildPaper(n){ /* n = 1..4 fixed papers (non-overlapping), 0 = random */
  var rand=n>0?rng(20260100+n*7919):Math.random, cnt=n===-1?50:(n===-2?20:SBA_N);
  var ps=perm(QUESTIONS.length,rand), pt=perm(EMQ_THEMES.length,rand);
  var off=n>0?(n-1):0, th=EMQ_N/5;
  var sba=n>0?ps.slice(off*SBA_N,off*SBA_N+SBA_N):ps.slice(0,cnt);
  var themes=n>0?pt.slice(off*th,off*th+th):pt.slice(0,th);
  var emq=[];themes.forEach(function(ti){EMQ_THEMES[ti].stems.forEach(function(_,si){emq.push([ti,si])})});
  return{sba:sba,emq:emq};
}
function startPaper(n,trial){
  var p=buildPaper(n);
  var now=Date.now(), mins=n===-1?75:(n===-2?30:MIN);
  M={mode:'exam',id:n,min:mins,label:n>0?('Mock Paper '+n):(n===-1?'Half Mock (50 SBA)':(n===-2?'Quick Mock (20 SBA)':'Random Mock Paper')),sba:p.sba,emq:p.emq,ans:{},flag:{},start:now,end:now+mins*60000,pos:0,trial:!!trial};
  save();runExam();
}
function resume(s){
  function go(){ M={mode:'exam',id:s.id,min:s.min||MIN,label:s.label,sba:s.sba,emq:s.emq,ans:s.ans||{},flag:s.flag||{},start:s.start,end:s.end,pos:s.pos||0,trial:!!s.trial}; runExam(); }
  if(!s.trial){go();return}
  loadFull().then(function(){ if(!resolveSba(s,FULLB.q,FULLB.t)){invalidate(s);renderHome();return} swapFull(); go(); }).catch(function(){ alert('Could not load the trial paper. Check your connection and try again.') });
}
function startTrial(){
  loadFull().then(function(){ swapFull(); try{LS[TRIAL_KEY]='started'}catch(e){} startPaper(1,true); }).catch(function(){ alert('Could not load the trial paper. Check your connection and try again.') });
}
function total(){return M.sba.length+M.emq.length}
function fmt(ms){ if(ms<0)ms=0;var s=Math.floor(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return h+':'+(m<10?'0':'')+m+':'+(x<10?'0':'')+x }

/* ---------- home ---------- */
function renderHome(){
  M={mode:'home'};clearInterval(tick);restoreTrim();
  var full=isFull(), ts=trialState(), saved=(full||ts==='started')?loadSaved():null, h='';
  if(restartNotice)h+=markRestart();
  h+='<div class="mk-card"><h2>Full-length mock papers</h2>'
   +'<p class="mk-sub">Built on the real MRCOG Part 1 structure: a computer-based exam of <b>two papers</b>, each <b>2.5 hours (150 minutes)</b> with <b>100 SBA</b> questions, both papers counting equally. Each mock here is one full paper with the same count and the same 150-minute clock.</p>'
   +'<p class="mk-sub">No feedback during the paper, as in the real exam. Answers, scores and explanations appear when you submit or time runs out. A mock paper in progress is saved on this device if you leave.</p>'
   +'<p class="mk-sub" style="font-size:12px">Source for the format: <a href="https://www.rcog.org.uk/careers-and-training/exams/mrcog-our-specialty-training-exam/mrcog-part-1/mrcog-part-1-exam-format/" target="_blank" rel="noopener">RCOG, MRCOG Part 1 exam format</a>. This is a revision aid, not affiliated with the RCOG; the real pass mark is set for each sitting.</p></div>';
  if(!full){
    h+='<div class="mk-lock"><b>Full plan:</b> all mock papers are included with the full bank. Free plan: one free trial of Mock Paper 1, one time only. To unlock everything, contact Dr. Mostafa ElGendy.</div>';
    if(ts==='done')h+='<div class="mk-card"><b>Free trial used.</b><p class="mk-sub">Unlock Mock Papers 1 and 2 and the Random paper with the full plan. Full access runs until the July 2027 exam.</p></div>';
    else if(!saved)h+='<div class="mk-card"><b>🎁 Free trial: Mock Paper 1</b><p class="mk-sub">The complete paper (100 SBA, 150 minutes) once, free. After you start it, it counts as used.</p><div class="mk-row"><button class="mk-btn pri" id="mkTrial">Start free trial</button></div></div>';
  }
  if(saved){
    h+='<div class="mk-card"><b>'+esc(saved.label)+' in progress</b><p class="mk-sub">Time left: '+fmt(saved.end-Date.now())+'</p><div class="mk-row"><button class="mk-btn pri" id="mkResume">Continue</button><button class="mk-btn" id="mkDrop">Discard</button></div></div>';
  }
  h+='<div class="mk-grid">';
  for(var i=1;i<=2;i++){
    h+='<button type="button" class="mk-paper" data-n="'+i+'"'+(full?'':' disabled')+'><b>'+(full?'':'🔒 ')+'Mock Paper '+i+'</b><span>100 SBA · 150 min · fixed set, no overlap with the other paper</span></button>';
  }
  h+='<button type="button" class="mk-paper" data-n="0"'+(full?'':' disabled')+' style="grid-column:1/-1"><b>'+(full?'🎲 ':'🔒 ')+'Random Mock Paper</b><span>100 SBA drawn at random from the whole bank · 150 min</span></button>'
   +'<button type="button" class="mk-paper" data-n="-1"'+(full?'':' disabled')+'><b>'+(full?'⏱ ':'🔒 ')+'Half Mock</b><span>50 random SBA · 75 min · same pace as the real exam</span></button>'
   +'<button type="button" class="mk-paper" data-n="-2"'+(full?'':' disabled')+'><b>'+(full?'⚡ ':'🔒 ')+'Quick Mock</b><span>20 random SBA · 30 min · mixed topics</span></button></div>';
  sec.innerHTML=h;
  var tb=$('#mkTrial',sec);if(tb)tb.addEventListener('click',function(){var ok=true;try{ok=window.confirm('Start your one-time free trial of Mock Paper 1? It takes up to 2.5 hours and cannot be repeated.')}catch(e){}if(ok)startTrial()});
  if(saved){var r0=$('#mkResume',sec);if(r0)r0.addEventListener('click',function(){resume(saved)});var d0=$('#mkDrop',sec);if(d0)d0.addEventListener('click',function(){clearSaved();renderHome()});}
  if(full){
    sec.querySelectorAll('.mk-paper').forEach(function(b){b.addEventListener('click',function(){
      if(loadSaved()&&!confirmNew()) return; startPaper(+b.getAttribute('data-n'));
    })});
  }
}
function confirmNew(){ try{return window.confirm('You have a mock paper in progress. Start a new one and discard it?')}catch(e){return true} }

/* ---------- exam ---------- */
function item(pos){ return pos<M.sba.length?{type:'sba',qi:M.sba[pos],key:'s'+pos}:{type:'emq',ti:M.emq[pos-M.sba.length][0],si:M.emq[pos-M.sba.length][1],key:'e'+pos} }
function answered(){var n=0;for(var k in M.ans)if(M.ans[k]!=null)n++;return n}
function runExam(){
  clearInterval(tick);
  tick=setInterval(function(){updateTimer()},1000);
  renderExam();
}
function updateTimer(){
  if(!M||M.mode!=='exam')return;
  var left=M.end-Date.now(),t=$('#mkTimer');
  if(t){t.textContent=fmt(left);t.classList.toggle('warn',left<10*60000)}
  if(left<=0){ submit(true); }
}
function renderExam(){
  var p=M.pos, it=item(p), n=total(), h='';
  var isS=it.type==='sba';
  h+='<div class="mk-bar"><div><div class="mk-timer" id="mkTimer">'+fmt(M.end-Date.now())+'</div><div class="mk-meta">'+esc(M.label)+' · '+answered()+' of '+n+' answered</div></div><button class="mk-btn" id="mkSubmit" style="min-height:44px;padding:8px 12px">Submit</button></div>';
  h+='<div class="mk-card">';
  h+='<div class="mk-meta"><b>Question '+(p+1)+' of '+n+'</b> · '+'SBA · '+(M.min||MIN)+' min for all '+M.sba.length+'</div>';
  var cur=M.ans[it.key];
  if(isS){
    var q=QUESTIONS[it.qi];
    h+='<p class="stem" style="margin:10px 0">'+esc(p1Stem(q))+'</p>'+p1Figure(q);
    q.o.forEach(function(o,i){ h+='<button type="button" class="mk-opt'+(cur===i?' sel':'')+'" data-c="'+i+'"><span class="letter">'+'ABCDE'[i]+'</span><span>'+esc(o)+'</span></button>'; });
  }else{
    var t=EMQ_THEMES[it.ti], s=t.stems[it.si];
    h+='<div class="mk-meta" style="margin-top:6px">Theme: '+esc(t.title)+'</div><p class="mk-sub" style="font-style:italic">'+esc(t.instr)+'</p>';
    h+='<p class="stem" style="margin:10px 0">'+esc(s.q)+'</p>';
    t.options.forEach(function(o,i){ h+='<button type="button" class="mk-opt'+(cur===i?' sel':'')+'" data-c="'+i+'"><span class="letter">'+'ABCDEFGHIJKL'[i]+'</span><span>'+esc(o)+'</span></button>'; });
  }
  h+='<div class="mk-row"><button class="mk-btn" id="mkPrev"'+(p===0?' disabled':'')+'>← Previous</button><button class="mk-btn'+(M.flag[it.key]?' dng':'')+'" id="mkFlag">'+(M.flag[it.key]?'Flagged':'⚑ Flag')+'</button><button class="mk-btn pri" id="mkNext"'+(p===n-1?' disabled':'')+'>Next →</button></div>';
  h+='</div>';
  h+='<details class="mk-card"><summary style="cursor:pointer;font-weight:700">Question map</summary><div class="mk-meta" style="margin-top:6px">1 to '+M.sba.length+' are SBAs, '+(M.sba.length+1)+' to '+n+' are SBAs. Filled = answered, outlined = flagged.</div><div class="mk-map">';
  for(var i=0;i<n;i++){var k=item(i).key;h+='<button type="button" data-p="'+i+'" class="'+(M.ans[k]!=null?'ans ':'')+(M.flag[k]?'flag ':'')+(i===p?'cur':'')+'">'+(i+1)+'</button>';}
  h+='</div></details>';
  sec.innerHTML=h;
  sec.querySelectorAll('.mk-opt').forEach(function(b){b.addEventListener('click',function(){
    var c=+b.getAttribute('data-c'); M.ans[it.key]=(M.ans[it.key]===c)?null:c; save(); renderExam();
  })});
  $('#mkPrev').addEventListener('click',function(){M.pos--;save();renderExam();window.scrollTo({top:0})});
  $('#mkNext').addEventListener('click',function(){M.pos++;save();renderExam();window.scrollTo({top:0})});
  $('#mkFlag').addEventListener('click',function(){M.flag[it.key]=!M.flag[it.key];save();renderExam()});
  sec.querySelectorAll('.mk-map button').forEach(function(b){b.addEventListener('click',function(){M.pos=+b.getAttribute('data-p');save();renderExam();window.scrollTo({top:0})})});
  $('#mkSubmit').addEventListener('click',askSubmit);
}
function askSubmit(){
  var n=total(),un=n-answered(),bar=$('.mk-bar',sec);
  var old=$('#mkAsk');if(old)old.remove();
  var d=document.createElement('div');d.id='mkAsk';d.className='mk-card';d.style.borderColor='var(--amber)';
  d.innerHTML='<b>Submit this paper?</b><p class="mk-sub">'+(un?un+' question'+(un===1?' is':'s are')+' unanswered. ':'All questions answered. ')+'Time left: '+fmt(M.end-Date.now())+'. You cannot change answers after submitting.</p><div class="mk-row"><button class="mk-btn" id="mkNo">Keep working</button><button class="mk-btn pri" id="mkYes">Submit now</button></div>';
  bar.parentNode.insertBefore(d,bar.nextSibling);
  $('#mkNo').addEventListener('click',function(){d.remove()});
  $('#mkYes').addEventListener('click',function(){submit(false)});
  window.scrollTo({top:0});
}

/* ---------- results ---------- */
function submit(auto){
  if(!M||M.mode!=='exam')return;
  clearInterval(tick);
  var used=Math.min(Date.now(),M.end)-M.start;
  var rows=[],sOk=0,eOk=0,sAns=0,eAns=0;
  for(var p=0;p<total();p++){
    var it=item(p),c=M.ans[it.key],ok,q,corr,txt,opts,why,src,title;
    if(it.type==='sba'){q=QUESTIONS[it.qi];corr=q.a;opts=q.o;why=q.e;src=q.s;title=q.t;txt=p1Stem(q);}
    else{var t=EMQ_THEMES[it.ti],s=t.stems[it.si];corr=s.a;opts=t.options;why=s.why;src=t.source;title=t.title;txt=s.q;}
    ok=(c!=null&&c===corr);
    if(it.type==='sba'){if(c!=null)sAns++;if(ok)sOk++;}else{if(c!=null)eAns++;if(ok)eOk++;}
    rows.push({fk:qKey(it.type==='sba'?QUESTIONS[it.qi]:EMQ_THEMES[it.ti].stems[it.si]),p:p,type:it.type,ok:ok,c:c,corr:corr,opts:opts,why:why,src:src,title:title,txt:txt,fig:it.type==='sba'?q.fig:null,alt:it.type==='sba'?q.alt:null,k:it.type==='sba'?p1Takeaway(q):null});
  }
  var wasTrial=!!M.trial;var sp=sOk/M.sba.length*100, ep=0, w=sp;
  M={mode:'results',label:M.label,rows:rows,sOk:sOk,eOk:eOk,sN:M.sba.length,eN:M.emq.length,sp:sp,ep:ep,w:w,used:used,auto:auto,unans:rows.filter(function(r){return r.c==null}).length,trial:wasTrial};
  if(wasTrial){try{LS[TRIAL_KEY]='done'}catch(e){}restoreTrim();}
  clearSaved();renderResults('wrong');window.scrollTo({top:0});
}
function renderResults(filter){
  var R=M,h='';
  h+='<div class="mk-card"><h2>'+esc(R.label)+' results</h2>'+(R.auto?'<p class="mk-sub"><b>Time ran out</b> and the paper was submitted automatically.</p>':'')
   +'<div class="mk-big">'+Math.round(R.w)+'%</div><p class="mk-sub" style="text-align:center">Score (all questions are SBAs). The real pass mark is set for each sitting by standard setting, so treat this as a guide.</p>'
   +'<div class="mk-two"><div><b>'+R.sOk+' / '+R.sN+'</b>SBA · '+Math.round(R.sp)+'%</div><div><b>'+fmt(R.used)+'</b>time used of '+fmt((R.min||MIN)*60000)+'</div></div>'
   +'<p class="mk-sub">Unanswered: '+R.unans+'. Unanswered questions score zero.</p>'+(R.trial?'<p class="mk-sub"><b>Free trial used.</b> Unlock Mock Papers 1 and 2 and the Random paper with the full plan: contact Dr. Mostafa ElGendy. Full access runs until the July 2027 exam.</p>':'')
   +'<div class="mk-row"><button class="mk-btn pri" id="mkHome">Back to mock papers</button></div></div>';
  h+='<div class="mk-row" style="margin:0 0 10px"><button class="mk-btn'+(filter==='wrong'?' pri':'')+'" id="mkFw">Wrong or unanswered</button><button class="mk-btn'+(filter==='all'?' pri':'')+'" id="mkFa">All questions</button></div>';
  var shown=0;
  R.rows.forEach(function(r){
    if(filter==='wrong'&&r.ok)return; shown++;
    h+='<div class="mk-rev" data-fk="'+r.fk+'"><div class="tag">'+(r.type==='sba'?'SBA':'EMQ')+' · Q'+(r.p+1)+' · '+esc(r.title)+'</div><p style="margin:6px 0">'+esc(r.txt)+'</p>'+p1Figure(r)
     +'<div class="'+(r.ok?'yes':'no')+'">'+(r.c==null?'Not answered':'Your answer: '+(r.type==='sba'?'ABCDE':'ABCDEFGHIJKL')[r.c]+'. '+esc(r.opts[r.c]))+'</div>'
     +(r.ok?'':'<div class="yes">Correct: '+(r.type==='sba'?'ABCDE':'ABCDEFGHIJKL')[r.corr]+'. '+esc(r.opts[r.corr])+'</div>')
     +'<p class="mk-sub" style="margin-top:6px">'+lin(r.why)+'</p>'+p1KeyPoint(r)+'<div class="mk-meta">Source: '+linSrc(r.src)+'</div></div>';
  });
  if(!shown)h+='<div class="mk-card"><b class="yes">No wrong answers. Excellent work.</b></div>';
  sec.innerHTML=h;
  $('#mkHome').addEventListener('click',renderHome);
  $('#mkFw').addEventListener('click',function(){renderResults('wrong')});
  $('#mkFa').addEventListener('click',function(){renderResults('all')});
}

/* a paper left open past its end is submitted on return */
window.__mockDebug={startPaper:startPaper,state:function(){return M}};
})();
