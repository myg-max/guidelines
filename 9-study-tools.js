/* MRCOG Part 2 study tools: search, highlight+notes, confidence, mistake flashcards,
   progress/weak areas (SBA+EMQ), resume, text size, timed EMQ sets, official guideline links.
   Additive only: wraps existing render/answer functions, preserves gate/trial/mocks/plan. */
(function(){
'use strict';
var LS=localStorage;
function load(k,d){try{return JSON.parse(LS.getItem(k)||'')||d}catch(e){return d}}
function save(k,v){try{LS.setItem(k,JSON.stringify(v))}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function hkey(s){var h=5381;s=String(s||'');for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return 'k'+(h>>>0).toString(36)}
var hist=load('p2_hist',{}), notes=load('p2_notes',{}), confSel=null, emqConfSel=null;
var GTG_INDEX='https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/';

/* ---------- styles + smaller footer ---------- */
var st=document.createElement('style');
st.textContent=
'footer{font-size:11px!important;line-height:1.4!important;margin-top:14px!important;padding-top:8px!important}'
+'footer .credit{font-size:11px!important}footer summary{font-size:10px!important}'
+'.p2bar{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0;align-items:center}'
+'.p2bar button,.p2conf button{font:inherit;font-size:13px;font-weight:600;border:1px solid var(--line,#ccc);background:var(--btn,#fff);color:var(--ink,#123);border-radius:20px;padding:6px 12px;cursor:pointer}'
+'.p2bar input[type=search]{flex:1 1 180px;font:inherit;font-size:14px;padding:7px 12px;border:1px solid var(--line,#ccc);border-radius:20px;background:var(--btn,#fff);color:var(--ink,#123)}'
+'.p2panel{border:1px solid var(--line,#ccc);border-radius:12px;padding:14px;margin:10px 0;background:var(--card,#fff)}'
+'.p2panel h3{margin:4px 0 10px}.p2res{display:block;width:100%;text-align:left;font:inherit;font-size:14px;padding:8px 10px;margin:4px 0;border:1px solid var(--line,#ddd);border-radius:8px;background:var(--btn,#fff);color:var(--ink,#123);cursor:pointer}'
+'.p2conf{display:flex;gap:6px;align-items:center;margin:8px 0;font-size:13px;color:var(--muted,#667)}'
+'.p2conf button.on{background:#0e6b6e;color:#fff;border-color:#0e6b6e}'
+'.p2key{background:#eef7f0;border:1px solid #bfe0c8;border-radius:8px;padding:10px 12px;margin:10px 0;font-size:14px}'
+'.p2why{font-size:14px;margin:8px 0}.p2why li{margin:4px 0}'
+'.p2note{width:100%;box-sizing:border-box;font:inherit;font-size:14px;border:1px solid var(--line,#ccc);border-radius:8px;padding:8px;margin-top:8px;background:var(--btn,#fff);color:var(--ink,#123)}'
+'mark.p2hl{border-radius:2px;padding:0 1px;cursor:pointer}'
+'.p2hlbar{position:fixed;z-index:10000;display:none;gap:6px;background:#14324a;padding:6px;border-radius:24px;box-shadow:0 4px 16px rgba(0,0,0,.3)}'
+'.p2hlbar button{width:26px;height:26px;border-radius:50%;border:2px solid #fff;cursor:pointer;padding:0}'
+'.p2table{width:100%;border-collapse:collapse;font-size:13px}.p2table td,.p2table th{padding:5px 6px;border-bottom:1px solid var(--line,#eee);text-align:left}'
+'.p2weak{color:#b3261e;font-weight:700}.p2timer{font-weight:800;font-size:16px;color:#0e6b6e}'
+'.p2gl{display:inline-block;margin:8px 0;font-weight:700;color:#0e6b6e}';
document.head.appendChild(st);

/* ---------- text size ---------- */
var ts=+LS.getItem('p2_textsize')||100;
function applyTS(){document.body.style.setProperty('--p2ts',ts+'%');
 var s=document.getElementById('p2tsStyle');if(!s){s=document.createElement('style');s.id='p2tsStyle';document.head.appendChild(s)}
 s.textContent='.stem{font-size:calc(17px * '+ts/100+')!important}.opt{font-size:calc(15px * '+ts/100+')!important}';}

/* ---------- toolbar + panel ---------- */
var tabs=document.querySelector('.tabs');
var bar=document.createElement('div');bar.className='p2bar';bar.id='p2bar';
bar.innerHTML='<input type="search" id="p2search" placeholder="🔎 Search SBA + EMQ…" aria-label="Search questions">'
+'<button type="button" id="p2progBtn">📊 Progress &amp; weak areas</button>'
+'<button type="button" id="p2notesBtn">🗒 My notes</button>'
+'<button type="button" id="p2fcBtn">🃏 Mistake flashcards</button>'
+'<button type="button" id="p2resumeBtn">▶ Continue</button>'
+'<button type="button" id="p2tsDown" aria-label="Smaller text">A−</button>'
+'<button type="button" id="p2tsUp" aria-label="Larger text">A+</button>';
if(tabs&&tabs.parentNode)tabs.parentNode.insertBefore(bar,tabs.nextSibling);
var panel=document.createElement('div');panel.className='p2panel';panel.id='p2panel';panel.style.display='none';
bar.parentNode.insertBefore(panel,bar.nextSibling);
function showPanel(html){panel.innerHTML=html+'<div style="margin-top:10px"><button type="button" class="p2res" id="p2close" style="text-align:center">Close</button></div>';panel.style.display='block';
 document.getElementById('p2close').onclick=function(){panel.style.display='none'};try{panel.scrollIntoView({behavior:'smooth',block:'nearest'})}catch(e){};}
applyTS();
document.getElementById('p2tsUp').onclick=function(){ts=Math.min(140,ts+10);LS.setItem('p2_textsize',ts);applyTS()};
document.getElementById('p2tsDown').onclick=function(){ts=Math.max(80,ts-10);LS.setItem('p2_textsize',ts);applyTS()};

/* ---------- current question helpers ---------- */
function curSBA(){try{return QUESTIONS[order[idx]]}catch(e){return null}}
function curEMQ(){try{var t=emqCurrentTheme();var si=emqSO(emq.sessionThemes[emq.themePos],emq.stemIdx);return{theme:t,stem:t.stems[si],ti:emq.sessionThemes[emq.themePos]}}catch(e){return null}}
function officialURL(src){
 var m=window.P2_RCOG_MAP||{};var s=String(src||'').replace(/^Source:\s*/,'');
 if(m[s])return m[s];if(m[src])return m[src];
 if(typeof sourceURL==='function'){var u=sourceURL(src);if(u&&u!==GTG_INDEX)return u;}
 if(/RCOG|Green-top|GTG/i.test(s))return GTG_INDEX;
 if(typeof sourceURL==='function'){var u2=sourceURL(src);if(u2)return u2;}
 return GTG_INDEX;}
function glLink(src,url,label){url=p2SourceURL(url)||officialURL(src);return '<a class="p2gl" href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(label||(url===GTG_INDEX?'RCOG guideline index':'Source'))+' ↗</a>'}

/* ---------- confidence ---------- */
function confRow(id){return '<div class="p2conf" id="'+id+'"><span>Confidence:</span><button type="button" data-c="sure">Sure</button><button type="button" data-c="unsure">Unsure</button></div>'}
function wireConf(id,setter){var el=document.getElementById(id);if(!el)return;
 el.querySelectorAll('button').forEach(function(b){b.onclick=function(){setter(b.dataset.c);
  el.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});};});}

/* ---------- notes + highlights ---------- */
function noteBox(key,stem,topic){var n=notes[key]||{};
 return '<textarea class="p2note" data-p2note="'+key+'" rows="2" placeholder="✏️ Your note on this question…">'+esc(n.text||'')+'</textarea>'}
function wireNotes(scope,stem,topic){scope.querySelectorAll('[data-p2note]').forEach(function(t){
 t.oninput=function(){var k=t.dataset.p2note;notes[k]=notes[k]||{};notes[k].text=t.value;notes[k].stem=stem;notes[k].topic=topic;save('p2_notes',notes)};});}
var hlbar=document.createElement('div');hlbar.className='p2hlbar';
['#fff3a3','#b8f0c0','#ffc7d6','#bfe3ff'].forEach(function(c){var b=document.createElement('button');b.style.background=c;b.title='Highlight';
 b.onmousedown=function(e){e.preventDefault()};b.onclick=function(){applyHighlight(c)};hlbar.appendChild(b);});
document.body.appendChild(hlbar);
var pendingSel=null;
document.addEventListener('selectionchange',function(){
 var sel=window.getSelection();if(!sel||sel.isCollapsed||!String(sel).trim()){hlbar.style.display='none';pendingSel=null;return}
 var node=sel.anchorNode;var host=node&&(node.nodeType===1?node:node.parentElement);
 if(!host||!host.closest('#quizCard,#emqSession')){hlbar.style.display='none';return}
 var r=sel.getRangeAt(0).getBoundingClientRect();pendingSel={text:String(sel).trim()};
 hlbar.style.display='flex';hlbar.style.left=Math.max(8,r.left)+'px';hlbar.style.top=(r.top-44+window.scrollY-0)+'px';hlbar.style.position='absolute';});
function currentKeyStem(){var q=curSBA();if(q&&!document.getElementById('sbaSection').classList.contains('hidden'))return{key:hkey(q.q),stem:q.q,topic:q.t};
 var e=curEMQ();if(e)return{key:hkey(e.stem.q),stem:e.stem.q,topic:e.theme.title};return null}
function applyHighlight(color){if(!pendingSel)return;var cs=currentKeyStem();if(!cs)return;
 var k=cs.key;notes[k]=notes[k]||{};notes[k].stem=cs.stem;notes[k].topic=cs.topic;notes[k].hl=notes[k].hl||[];
 notes[k].hl.push({txt:pendingSel.text,color:color});save('p2_notes',notes);
 paintHighlights();hlbar.style.display='none';window.getSelection().removeAllRanges();}
function paintIn(el,hl){if(!el)return;hl.forEach(function(h){
 var walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);var node;
 while(node=walker.nextNode()){if(node.parentElement&&node.parentElement.tagName==='MARK')continue;
  var i=node.nodeValue.indexOf(h.txt);if(i<0)continue;
  var range=document.createRange();range.setStart(node,i);range.setEnd(node,i+h.txt.length);
  var mark=document.createElement('mark');mark.className='p2hl';mark.style.background=h.color;mark.title='Tap to remove highlight';
  mark.dataset.txt=h.txt;try{range.surroundContents(mark)}catch(e){}break;}});}
function paintHighlights(){var cs=currentKeyStem();if(!cs)return;var n=notes[cs.key];if(!n||!n.hl)return;
 ['qStem','fbExpl','emqStemQ','emqFbWhy'].forEach(function(id){paintIn(document.getElementById(id),n.hl)});}
document.addEventListener('click',function(e){var m=e.target.closest&&e.target.closest('mark.p2hl');if(!m)return;
 var cs=currentKeyStem();if(!cs)return;var n=notes[cs.key];if(n&&n.hl){n.hl=n.hl.filter(function(h){return h.txt!==m.dataset.txt});save('p2_notes',notes)}
 m.replaceWith(document.createTextNode(m.textContent));});

/* ---------- record history ---------- */
function record(type,stem,topic,correct,conf,correctText,expl){
 hist[hkey(stem)]={type:type,stem:stem,topic:topic,correct:!!correct,conf:conf||null,correctText:correctText||'',expl:expl||'',ts:Date.now()};
 save('p2_hist',hist);}

/* ---------- SBA hooks ---------- */
var oRender=window.render,oAnswer=window.answer;
if(oRender)window.render=function(){var r=oRender.apply(this,arguments);confSel=null;
 var q=curSBA();if(q){save('p2_resume',{type:'sba',stem:q.q});
  var opts=document.getElementById('qOpts');
  if(opts&&!document.getElementById('p2confSba')){var d=document.createElement('div');d.innerHTML=confRow('p2confSba');opts.parentNode.insertBefore(d.firstChild,opts);}
  var c=document.getElementById('p2confSba');if(c)c.querySelectorAll('button').forEach(function(b){b.classList.remove('on')});
  wireConf('p2confSba',function(v){confSel=v});paintHighlights();}
 return r;};
if(oAnswer)window.answer=function(choice){var q=curSBA(), before=attemptedCount;
 var r=oAnswer.apply(this,arguments);if(!q||attemptedCount!==before+1)return r;
 var disp=(typeof optMap!=='undefined'&&optMap[order[idx]])||q.o.map(function(o,i){return{o:o,orig:i}});
 var isRight=!!(disp[choice]&&disp[choice].orig===q.a);
 record('SBA',q.q,q.t,isRight,confSel,q.o[q.a],q.e);
 var fb=document.getElementById('feedback');if(fb){
  var old=fb.querySelector('.p2extra');if(old)old.remove();
  var ex=document.createElement('div');ex.className='p2extra';
  var w=q.revisedWhy||(window.P2_WHY||{})[q.q];var html='';
  if(w&&w.key&&w.key!==q.e)html+='<div class="p2key"><b>Key point:</b> '+esc(w.key)+'</div>';
  if(w&&w.why&&disp.some(function(p){return p.orig!==q.a&&w.why[p.orig]})){html+='<div class="p2why"><b>Why the other options are wrong:</b><ul>';
   disp.forEach(function(p,i){if(p.orig!==q.a&&w.why[p.orig])html+='<li><b>'+'ABCDE'[i]+'. '+esc(p.o)+'</b> — '+esc(w.why[p.orig])+'</li>'});
   html+='</ul></div>';}
  html+=glLink(q.s,q.su,q.sl)+(q.secondarySource?glLink('',q.secondarySource.url,q.secondarySource.label):'')+noteBox(hkey(q.q),q.q,q.t);
  ex.innerHTML=html;fb.appendChild(ex);wireNotes(ex,q.q,q.t);paintHighlights();}
 return r;};

/* ---------- EMQ hooks + timed sets ---------- */
var oEmqRender=window.emqRenderStem,oEmqAnswer=window.emqAnswer,oEmqStart=window.emqStartSession,oEmqResults=window.emqShowResults;
var timer=null,timerEnd=0,pendingTimed=0;
function stopTimer(){if(timer)clearInterval(timer);timer=null;var t=document.getElementById('p2emqTimer');if(t)t.remove()}
function startTimer(mins){stopTimer();timerEnd=Date.now()+mins*60000;
 var host=document.getElementById('emqProgressLabel');
 var span=document.createElement('span');span.id='p2emqTimer';span.className='p2timer';
 if(host&&host.parentNode)host.parentNode.insertBefore(span,host.nextSibling);
 timer=setInterval(function(){var left=timerEnd-Date.now();
  if(left<=0){stopTimer();if(typeof emqShowResults==='function')emqShowResults();return}
  var s=Math.ceil(left/1000);span.textContent=' ⏱ '+Math.floor(s/60)+':'+('0'+(s%60)).slice(-2);},250);}
if(oEmqStart)window.emqStartSession=function(){var r=oEmqStart.apply(this,arguments);
 if(pendingTimed){startTimer(pendingTimed);pendingTimed=0}else stopTimer();return r;};
if(oEmqResults)window.emqShowResults=function(){stopTimer();return oEmqResults.apply(this,arguments)};
if(oEmqRender)window.emqRenderStem=function(){var r=oEmqRender.apply(this,arguments);emqConfSel=null;
 var e=curEMQ();if(e){save('p2_resume',{type:'emq',theme:e.theme.title,stem:e.stem.q});
  var ans=document.getElementById('emqAnswers');
  if(ans&&!document.getElementById('p2confEmq')){var d=document.createElement('div');d.innerHTML=confRow('p2confEmq');ans.parentNode.insertBefore(d.firstChild,ans);}
  var c=document.getElementById('p2confEmq');if(c)c.querySelectorAll('button').forEach(function(b){b.classList.remove('on')});
  wireConf('p2confEmq',function(v){emqConfSel=v});paintHighlights();}
 return r;};
if(oEmqAnswer)window.emqAnswer=function(choice){var e=curEMQ(), before=e&&emq.attempted;
 var r=oEmqAnswer.apply(this,arguments);if(!e||emq.attempted!==before+1)return r;
 var isRight=(choice===e.stem.a);
 record('EMQ',e.stem.q,e.theme.title,isRight,emqConfSel,e.theme.options[e.stem.a],e.stem.why);
 var fb=document.getElementById('emqFeedback');if(fb){
  var old=fb.querySelector('.p2extra');if(old)old.remove();
  var ex=document.createElement('div');ex.className='p2extra';
  ex.innerHTML=glLink(e.theme.source)+noteBox(hkey(e.stem.q),e.stem.q,e.theme.title);
  fb.appendChild(ex);wireNotes(ex,e.stem.q,e.theme.title);paintHighlights();}
 return r;};
/* timed EMQ buttons */
var emqStart=document.getElementById('emqStart');
if(emqStart){var tb=document.createElement('div');tb.className='p2bar';
 tb.innerHTML='<b>⏱ Timed EMQ practice:</b>'
 +'<button type="button" data-themes="1" data-mins="9">5 stems · 9 min</button>'
 +'<button type="button" data-themes="2" data-mins="18">10 stems · 18 min</button>'
 +'<button type="button" data-themes="5" data-mins="45">25 stems · 45 min</button>';
 emqStart.insertBefore(tb,emqStart.firstChild);
 function eligible(){return EMQ_THEMES.map(function(t,i){return t.stems.length===5?i:-1}).filter(function(i){return i>=0})}
 tb.querySelectorAll('button').forEach(function(b){
  var n=+b.dataset.themes;b.hidden=eligible().length<n;
  b.onclick=function(){var idxs=eligible();if(idxs.length<n)return;
   pendingTimed=+b.dataset.mins;
   emqStartSession(emqShuf(idxs).slice(0,n));};});}

/* ---------- search ---------- */
var searchInput=document.getElementById('p2search');
searchInput.addEventListener('input',function(){var q=searchInput.value.trim().toLowerCase();
 if(q.length<3){panel.style.display='none';return}
 var html='<h3>Search results</h3>',n=0;
 QUESTIONS.forEach(function(item,i){if(n>=30)return;
  var hay=(item.t+' '+p2DisplayStem(item)+' '+item.o.join(' ')+' '+item.e).toLowerCase();
  if(hay.indexOf(q)>-1){n++;html+='<button type="button" class="p2res" data-sba="'+i+'"><b>SBA · '+esc(item.t)+'</b><br>'+esc(p2DisplayStem(item).slice(0,160))+'</button>'}});
 EMQ_THEMES.forEach(function(t,ti){if(n>=40)return;
  var hay=(t.title+' '+t.stems.map(p2DisplayEMQStem).join(' ')).toLowerCase();
  if(hay.indexOf(q)>-1){n++;html+='<button type="button" class="p2res" data-emq="'+ti+'"><b>EMQ · '+esc(t.title)+'</b><br>'+esc(p2DisplayEMQStem(t.stems[0]).slice(0,160))+'</button>'}});
 if(!n)html+='<p>No matches in your current access.</p>';
 showPanel(html);
 panel.querySelectorAll('[data-sba]').forEach(function(b){b.onclick=function(){jumpSBA(+b.dataset.sba);panel.style.display='none'}});
 panel.querySelectorAll('[data-emq]').forEach(function(b){b.onclick=function(){if(typeof showBank==='function')showBank('emq');emqStartSession([+b.dataset.emq]);panel.style.display='none'}});});
function jumpSBA(qi){if(typeof showBank==='function')showBank('sba');
 order=[qi].concat(order.filter(function(x){return x!==qi}));idx=0;
 if(typeof optMap!=='undefined'&&!optMap[qi])optMap[qi]=QUESTIONS[qi].o.map(function(o,i){return{o:o,orig:i}});
 document.getElementById('resultsCard').classList.remove('show');
 document.getElementById('quizCard').classList.remove('hidden');render();}

/* ---------- resume ---------- */
document.getElementById('p2resumeBtn').onclick=function(){var r=load('p2_resume',null);
 if(!r){showPanel('<h3>Continue</h3><p>No saved position yet — answer a question first.</p>');return}
 if(r.type==='sba'){var qi=QUESTIONS.findIndex(function(q){return q.q===r.stem});
  if(qi>-1){jumpSBA(qi);return}}
 if(r.type==='emq'){var ti=EMQ_THEMES.findIndex(function(t){return t.title===r.theme});
  if(ti>-1){if(typeof showBank==='function')showBank('emq');emqStartSession([ti]);return}}
 showPanel('<h3>Continue</h3><p>Your saved question is not in your current access.</p>');};

/* Saved stems stay raw for joins; display current teaching for saved SBA review cards. */
function currentTeaching(h){if(h.type!=='SBA')return h;
 var q=QUESTIONS.find(function(v){return v.q===h.stem});
 var revision=p2ClinicalRevision({q:h.stem});
 if(!revision)return h;
 return Object.assign({},h,{stem:p2DisplayStem(q||{q:h.stem}),correctText:q?q.o[q.a]:revision.answer,expl:q?q.e:revision.e});}
window.p2CurrentTeaching=currentTeaching;

/* ---------- progress & weak areas ---------- */
document.getElementById('p2progBtn').onclick=function(){
 function table(type){var by={};
  Object.keys(hist).forEach(function(k){var h=hist[k];if(h.type!==type)return;
   by[h.topic]=by[h.topic]||{a:0,c:0};by[h.topic].a++;if(h.correct)by[h.topic].c++});
  var rows=Object.keys(by).map(function(t){return{t:t,a:by[t].a,c:by[t].c,p:Math.round(by[t].c/by[t].a*100)}})
   .sort(function(x,y){return x.p-y.p||y.a-x.a});
  if(!rows.length)return '<p>No '+type+' answers recorded yet on this device.</p>';
  return '<table class="p2table"><tr><th>'+(type==='SBA'?'Topic':'EMQ theme')+'</th><th>Attempted</th><th>Correct</th><th>Score</th></tr>'
   +rows.map(function(r){return '<tr><td>'+esc(r.t)+'</td><td>'+r.a+'</td><td>'+r.c+'</td><td class="'+(r.p<60?'p2weak':'')+'">'+r.p+'%</td></tr>'}).join('')+'</table>'}
 var cw=Object.keys(hist).map(function(k){return hist[k]}).filter(function(h){return h.conf==='sure'&&!h.correct});
 var html='<h3>📊 Progress &amp; weak areas</h3><h4>SBA by topic (weakest first)</h4>'+table('SBA')
  +'<h4>EMQ by theme (weakest first)</h4>'+table('EMQ')
  +'<h4>⚠️ Confident but wrong ('+cw.length+')</h4>'
  +(cw.length?cw.map(function(h){h=currentTeaching(h);return '<p><b>'+esc(h.type)+' · '+esc(h.topic)+'</b><br>'+esc(h.stem)+'<br><i>Correct: '+esc(h.correctText)+'</i></p>'}).join(''):'<p>None — good calibration.</p>');
 showPanel(html);};

/* ---------- my notes ---------- */
document.getElementById('p2notesBtn').onclick=function(){
 var keys=Object.keys(notes).filter(function(k){return (notes[k].text&&notes[k].text.trim())||(notes[k].hl&&notes[k].hl.length)});
 var html='<h3>🗒 My notes &amp; highlights ('+keys.length+')</h3>';
 if(!keys.length)html+='<p>No notes yet. Answer a question and write a note, or select text to highlight it.</p>';
 html+=keys.map(function(k){var n=notes[k];return '<div class="p2key"><b>'+esc(n.topic||'')+'</b><br>'+esc(p2DisplayStem({q:n.stem||''}))
  +(n.text?'<br>✏️ '+esc(n.text):'')
  +((n.hl||[]).map(function(h){return '<br><mark class="p2hl" style="background:'+esc(h.color)+'">'+esc(h.txt)+'</mark>'}).join(''))+'</div>'}).join('');
 showPanel(html);};

/* ---------- mistake flashcards ---------- */
var fcList=[],fcIdx=0,fcFlip=false;
function fcRender(){if(!fcList.length){showPanel('<h3>🃏 Mistake flashcards</h3><p>No mistakes recorded yet on this device.</p>');return}
 var h=currentTeaching(fcList[fcIdx]);
 var html='<h3>🃏 Mistake flashcards ('+(fcIdx+1)+' of '+fcList.length+')</h3>'
 +'<div class="p2key"><b>'+esc(h.type)+' · '+esc(h.topic)+'</b><p>'+esc(h.stem)+'</p>'
 +(fcFlip?'<p><b>Correct answer:</b> '+esc(h.correctText)+'</p><p>'+esc(h.expl)+'</p>':'<p><i>Think, then flip.</i></p>')+'</div>'
 +'<div class="p2bar"><button type="button" id="p2fcFlip">'+(fcFlip?'Hide answer':'Flip')+'</button>'
 +'<button type="button" id="p2fcPrev">← Prev</button><button type="button" id="p2fcNext">Next →</button>'
 +'<button type="button" id="p2fcShuffle">Shuffle</button></div>';
 showPanel(html);
 document.getElementById('p2fcFlip').onclick=function(){fcFlip=!fcFlip;fcRender()};
 document.getElementById('p2fcPrev').onclick=function(){fcIdx=(fcIdx-1+fcList.length)%fcList.length;fcFlip=false;fcRender()};
 document.getElementById('p2fcNext').onclick=function(){fcIdx=(fcIdx+1)%fcList.length;fcFlip=false;fcRender()};
 document.getElementById('p2fcShuffle').onclick=function(){fcList.sort(function(){return Math.random()-.5});fcIdx=0;fcFlip=false;fcRender()};}
document.getElementById('p2fcBtn').onclick=function(){
 fcList=Object.keys(hist).map(function(k){return hist[k]}).filter(function(h){return !h.correct});
 fcIdx=0;fcFlip=false;fcRender();};

/* decorate the already-rendered first question */
try{var q0=curSBA();if(q0){var opts=document.getElementById('qOpts');
 if(opts&&!document.getElementById('p2confSba')){var d=document.createElement('div');d.innerHTML=confRow('p2confSba');opts.parentNode.insertBefore(d.firstChild,opts);wireConf('p2confSba',function(v){confSel=v});}
 paintHighlights();}}catch(e){}
})();
