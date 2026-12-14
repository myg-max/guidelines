/* MRCOG Part 2 phase 2: guideline updates, key numbers, adaptive plan,
   pre-exam review, bundle/trial text. Additive; preserves gate/mocks/plan. */
(function(){
'use strict';
function load(k,d){try{return JSON.parse(localStorage.getItem(k)||'')||d}catch(e){return d}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
window.P2_WHY=window.P2_WHY||{};Object.assign(window.P2_WHY,window.P2_DI_WHY||{});
var bar=document.getElementById('p2bar'),panel=document.getElementById('p2panel');
if(!bar||!panel)return;
function show(html){panel.innerHTML=html+'<div style="margin-top:10px"><button type="button" class="p2res" id="p2xclose" style="text-align:center">Close</button></div>';
 panel.style.display='block';document.getElementById('p2xclose').onclick=function(){panel.style.display='none'};
 try{panel.scrollIntoView({behavior:'smooth',block:'nearest'})}catch(e){}}
function histList(){var h=load('p2_hist',{});return Object.keys(h).map(function(k){return h[k]})}
function weakTopics(){var by={};histList().forEach(function(h){by[h.topic]=by[h.topic]||{a:0,c:0,type:h.type};
 by[h.topic].a++;if(h.correct)by[h.topic].c++});
 return Object.keys(by).map(function(t){return{t:t,a:by[t].a,c:by[t].c,type:by[t].type,p:Math.round(by[t].c/by[t].a*100)}})
 .filter(function(r){return r.a>=2}).sort(function(x,y){return x.p-y.p||y.a-x.a});}

/* bundle + 2-day trial text */
var price=document.getElementById('p2price');
if(price)price.innerHTML='<strong>Free trial (2 days):</strong> 50 SBA questions + 2 EMQ themes (10 stems). '
 +'<strong>Full access for one year:</strong> 1,000 EGP in Egypt · $30 outside Egypt. '
 +'<strong>Bundle — Part 2 + My Guidelines:</strong> 2,000 EGP in Egypt · $55 outside Egypt for one year (instead of 2,500 EGP / $70). '
 +'Algorithms &amp; Flowcharts included as a gift with subscription or bundle.';

/* toolbar buttons */
[['p2diBtn','📈 Data interpretation'],['p2knBtn','🔢 Key numbers'],['p2guBtn','🆕 Guideline updates'],['p2preBtn','🎯 Pre-exam review']]
.forEach(function(x){var b=document.createElement('button');b.type='button';b.id=x[0];b.textContent=x[1];bar.appendChild(b)});

/* data interpretation: jump to topic */
document.getElementById('p2diBtn').onclick=function(){
 var sel=document.getElementById('topicFilter');
 if(sel){sel.value='Data interpretation: CTG & results';sel.dispatchEvent(new Event('change'));}
 if(typeof showBank==='function')showBank('sba');
 panel.style.display='none';};

/* key numbers */
document.getElementById('p2knBtn').onclick=function(){
 var tables=window.P2_KEY_NUMBERS||[];
 function render(q){q=(q||'').toLowerCase();var html='<h3>🔢 Key numbers — thresholds, doses &amp; timings</h3>'
  +'<input type="search" id="p2knQ" placeholder="Search numbers…" value="'+esc(q)+'" style="width:100%;box-sizing:border-box;font:inherit;padding:8px 12px;border:1px solid var(--line,#ccc);border-radius:20px;margin-bottom:8px">';
  var any=false;
  tables.forEach(function(t){var rows=t.rows.filter(function(r){return !q||(t.title+' '+r.join(' ')).toLowerCase().indexOf(q)>-1});
   if(!rows.length)return;any=true;
   html+='<h4>'+esc(t.title)+'</h4><table class="p2table">'+rows.map(function(r){
    return '<tr><td>'+esc(r[0])+'</td><td><b>'+esc(r[1])+'</b></td></tr>'}).join('')
    +'</table><p style="font-size:12px;color:var(--muted,#667)">Source: '+esc(t.source)+'</p>';});
  if(!any)html+='<p>No matches.</p>';
  show(html);
  var inp=document.getElementById('p2knQ');inp.focus();inp.setSelectionRange(inp.value.length,inp.value.length);
  inp.oninput=function(){render(inp.value)};}
 render('');};

/* guideline updates */
document.getElementById('p2guBtn').onclick=function(){
 var gs=window.P2_GUIDELINES||[];
 var html='<h3>🆕 Guideline updates</h3><p>Current versions this bank is checked against. '
  +'Questions linked to each guideline are counted below — revise those first after an update.</p>';
 gs.forEach(function(g,i){
  var n=0;try{QUESTIONS.forEach(function(q){if(q.s&&g.match&&q.s.toLowerCase().indexOf(g.match.toLowerCase())>-1)n++})}catch(e){}
  html+='<div class="p2key"><b>'+esc(g.name)+'</b><br>'+esc(g.version)
   +(g.note?'<br>'+esc(g.note):'')
   +'<br>'+n+' SBA question(s) in this bank cite it.'
   +(g.url?' <a href="'+esc(g.url)+'" target="_blank" rel="noopener">Official guideline ↗</a>':'')
   +(n?' <button type="button" class="p2res" data-gu="'+i+'" style="width:auto;display:inline-block">Revise these</button>':'')
   +'</div>';});
 show(html);
 panel.querySelectorAll('[data-gu]').forEach(function(b){b.onclick=function(){
  var g=gs[+b.dataset.gu],qi=-1;
  QUESTIONS.forEach(function(q,i){if(qi<0&&q.s&&q.s.toLowerCase().indexOf(g.match.toLowerCase())>-1)qi=i});
  if(qi>-1){if(typeof showBank==='function')showBank('sba');
   order=[qi].concat(order.filter(function(x){return x!==qi}));idx=0;
   if(typeof optMap!=='undefined'&&!optMap[qi])optMap[qi]=QUESTIONS[qi].o.map(function(o,i){return{o:o,orig:i}});
   panel.style.display='none';render();}}});};

/* pre-exam review */
document.getElementById('p2preBtn').onclick=function(){
 var h=histList(),wrong=h.filter(function(x){return !x.correct}),
     cw=h.filter(function(x){return x.conf==='sure'&&!x.correct}),weak=weakTopics().slice(0,5);
 var html='<h3>🎯 Pre-exam review</h3>'
  +'<p><b>'+wrong.length+'</b> mistake(s) · <b>'+cw.length+'</b> confident-but-wrong · '
  +'<b>'+h.length+'</b> question(s) answered on this device.</p>'
  +'<div class="p2bar"><button type="button" id="p2preFc">🃏 Mistake flashcards</button>'
  +'<button type="button" id="p2preProg">📊 Progress &amp; weak areas</button></div>';
 if(weak.length)html+='<h4>Weakest topics — revise these first</h4><table class="p2table">'
  +weak.map(function(r){return '<tr><td>'+esc(r.t)+'</td><td>'+r.c+'/'+r.a+'</td><td class="p2weak">'+r.p+'%</td></tr>'}).join('')+'</table>';
 if(cw.length)html+='<h4>⚠️ Confident but wrong — highest yield</h4>'
  +cw.map(function(x){return '<p><b>'+esc(x.type)+' · '+esc(x.topic)+'</b><br>'+esc(x.stem)
   +'<br><i>Correct: '+esc(x.correctText)+'</i></p>'}).join('');
 if(wrong.length)html+='<h4>All mistakes</h4>'
  +wrong.map(function(x){return '<p><b>'+esc(x.type)+' · '+esc(x.topic)+'</b><br>'+esc(x.stem)
   +'<br><i>Correct: '+esc(x.correctText)+'</i></p>'}).join('');
 if(!h.length)html+='<p>Answer some questions first — your mistakes and weak areas will collect here.</p>';
 show(html);
 document.getElementById('p2preFc').onclick=function(){document.getElementById('p2fcBtn').click()};
 document.getElementById('p2preProg').onclick=function(){document.getElementById('p2progBtn').click()};};

/* adaptive plan: inject weak-area focus into study plan box */
function adaptPlan(){
 var box=document.getElementById('xPlan');if(!box)return;
 var old=document.getElementById('p2adapt');if(old)old.remove();
 var weak=weakTopics().filter(function(r){return r.p<70}).slice(0,3);
 var d=document.createElement('div');d.id='p2adapt';d.className='pl-sub';
 if(!weak.length){d.innerHTML='🎯 <b>Adaptive focus:</b> answer questions and today\'s plan will target your weak areas automatically.';}
 else{d.innerHTML='🎯 <b>Adaptive focus for today</b> (from your results): '
  +weak.map(function(r){return esc(r.t)+' ('+r.p+'%)'}).join(' · ')
  +'. Spend today\'s questions on these first. '
  +'<button type="button" class="pl-btn" id="p2adaptBtn">Start weakest topic</button>';}
 box.appendChild(d);
 var b=document.getElementById('p2adaptBtn');
 if(b)b.onclick=function(){var sel=document.getElementById('topicFilter');
  if(sel&&weak[0].type==='SBA'){sel.value=weak[0].t;sel.dispatchEvent(new Event('change'));}
  if(typeof showBank==='function')showBank(weak[0].type==='SBA'?'sba':'emq');};}
adaptPlan();
setInterval(adaptPlan,15000);
document.addEventListener('click',function(){setTimeout(adaptPlan,600)});
})();
