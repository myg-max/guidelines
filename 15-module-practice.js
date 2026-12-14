/* Module practice tracks new SBA outcomes only. No server writes. */
(function(){
'use strict';
var key='mrcogP1ModuleAttemptsV1', attempted={}, run=null;
try{attempted=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch(e){}
var el=function(id){return document.getElementById(id);};
var node=function(tag,text){var a=document.createElement(tag);if(text)a.textContent=text;return a;};
var style=node('style','.p1m-box{margin:13px 0 20px;border:1px solid var(--line);border-radius:12px;background:var(--card);padding:13px}.p1m-box summary{cursor:pointer;font-weight:750;color:var(--ink)}.p1m-box{scroll-margin-top:12px}.p1m-box ul{padding-left:21px;line-height:1.5}.p1m-box li{margin:5px 0}.p1m-box p{margin:8px 0;font-size:13px;color:var(--muted)}.p1m-grid{display:grid;gap:6px;margin:10px 0}.p1m-row{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:7px;background:var(--btn);border-left:3px solid var(--teal);border-radius:6px;padding:8px;font-size:13px}.p1m-row button{border:0;background:none;color:var(--ink);font:inherit;font-weight:750;padding:0;text-align:left;cursor:pointer;text-decoration:underline;text-underline-offset:2px}.p1m-metric{text-align:right;color:var(--muted)}.p1m-controls{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:10px}.p1m-controls button{min-height:42px;border:1px solid var(--teal);border-radius:8px;background:var(--teal);color:#fff;padding:6px 11px;font-weight:700;cursor:pointer}.p1m-controls button:disabled{opacity:.45;cursor:not-allowed}.p1m-time{position:sticky;top:0;z-index:8;display:block;text-align:center;background:var(--card);border:1px solid var(--line);border-radius:9px;padding:8px;margin:8px 0;color:var(--ink);font-variant-numeric:tabular-nums;font-weight:750}.p1m-box[hidden],.p1m-box [hidden],.p1m-time[hidden]{display:none!important}');
document.head.appendChild(style);
var notes=node('details'), notesList=node('ul');notes.className='p1m-box';notes.append(node('summary','Key points for this module'),notesList);el('seenInfo').after(notes);
var details=node('details'), grid=node('div'), controls=node('div'), clock=node('span'), status=node('p'), start10=node('button','10 questions · 15 min'), start20=node('button','20 questions · 30 min'), stop=node('button','Finish timed quiz');
details.className='p1m-box';grid.className='p1m-grid';controls.className='p1m-controls';clock.className='p1m-time';status.setAttribute('role','status');
details.append(node('summary','Module progress & timed practice'),node('p','Practice results on this device from now on. Previous scores and full mock results are not included.'),grid,controls,status);
[start10,start20,stop].forEach(function(b){b.type='button';});controls.append(start10,start20,stop);stop.hidden=true;clock.hidden=true;clock.setAttribute('aria-label','Time remaining');el('quizCard').before(clock);
el('seenInfo').after(details);
function pool(){return QUESTIONS.reduce(function(out,q,i){if(p1Module(q)===filterSel.value)out.push(i);return out;},[]);}
function repaint(){
  var result=Object.create(null), inds=pool(), counts=inds.length;
  var current=filterSel.value;var lines=QUESTIONS.length>50&&window.p1ModuleSummary?window.p1ModuleSummary[current]||[]:[];notes.hidden=!lines.length;notesList.replaceChildren();lines.forEach(function(k){notesList.append(node('li',k));});
  QUESTIONS.forEach(function(q){var m=p1Module(q),t=result[m]||(result[m]={seen:0,total:0,tries:0,right:0});var h=attempted[qKey(q)];t.total++;if(h){t.seen++;t.tries+=h.n;t.right+=h.c;}});
  var names=Object.keys(result), weak=names.filter(function(m){return result[m].tries>=5;}).sort(function(a,b){return result[a].right/result[a].tries-result[b].right/result[b].tries;})[0];
  grid.replaceChildren();
  if(weak&&result[weak].right<result[weak].tries)grid.append(node('p','Review first: '+weak+' (lowest accuracy among modules with 5+ attempts).'));
  names.sort(function(a,b){return p1Modules.indexOf(a)-p1Modules.indexOf(b);}).forEach(function(m){var t=result[m],row=node('div'),metric=node('span',t.tries?Math.round(t.right/t.tries*100)+'% · '+t.seen+'/'+t.total+' tried':'No attempts · '+t.total+' available');row.className='p1m-row';metric.className='p1m-metric';var pick=node('button',m);pick.type='button';pick.disabled=!!run;pick.onclick=function(){filterSel.value=m;filterSel.dispatchEvent(new Event('change',{bubbles:true}));};row.append(pick,metric);grid.append(row);});
  start10.disabled=!!run||counts<10;start20.disabled=!!run||counts<20;
  if(!run)status.textContent=filterSel.value==='ALL'?'Choose a module to start a timed quiz.':counts<10?'There are fewer than 10 available questions in this module.':counts<20?'This module has enough available questions for a 10-question set only.':'';
}
function clear(){if(!run)return false;clearInterval(run.interval);run=null;clock.textContent='';clock.hidden=true;stop.hidden=true;filterSel.disabled=false;repaint();return true;}
var oldAnswer=window.answer;
window.answer=function(choice){
  if(run&&Date.now()>=run.end){finish(true);return;}
  var prior=attemptedCount,q=QUESTIONS[order[idx]],correct=correctCount;
  var result=oldAnswer.apply(this,arguments);
  if(q&&attemptedCount>prior){var id=qKey(q),a=attempted[id]||{n:0,c:0};a.n++;if(correctCount>correct)a.c++;attempted[id]=a;try{localStorage.setItem(key,JSON.stringify(attempted));}catch(e){}repaint();}
  return result;
};
var results=window.showResults;
window.showResults=function(){clear();return results.apply(this,arguments);};
function finish(expired){var remaining=order.length-attemptedCount;window.showResults();var detail=el('finalDetail');detail.textContent=(expired?'Time is up. ':'Timed quiz finished. ')+correctCount+' correct out of '+order.length+' · '+remaining+' unanswered';el('finalScore').textContent=Math.round(correctCount/order.length*100)+'%';el('allCorrect').classList.toggle('hidden',remaining>0||wrong.length>0);}
function tick(){if(!run)return;var s=Math.max(0,Math.ceil((run.end-Date.now())/1000));if(!s){finish(true);return;}clock.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+' left';}
function begin(n){
  var choices=pool();if(run||choices.length<n)return;
  order=shuf(choices).slice(0,n);optMap={};order.forEach(function(i){optMap[i]=shuffledOptions(i);});idx=0;answered=false;correctCount=0;attemptedCount=0;wrong=[];
  run={end:Date.now()+n*90000,interval:setInterval(tick,250)};stop.hidden=false;clock.hidden=false;filterSel.disabled=true;status.textContent='Timed practice: feedback appears after each answer.';repaint();tick();
  el('resultsCard').classList.remove('show');el('quizCard').classList.remove('hidden');updateScore();window.render();
}
var start=window.startQuiz;
window.startQuiz=function(){clear();var r=start.apply(this,arguments);repaint();return r;};
start10.onclick=function(){begin(10);};start20.onclick=function(){begin(20);};stop.onclick=function(){finish(false);};
el('finishBtn').addEventListener('click',function(e){if(run){e.stopImmediatePropagation();finish(false);}},true);
document.addEventListener('click',function(e){if(!run)return;var b=e.target.closest('button');if(!b)return;if(['randomBtn','restartBtn','resetSeenBtn','srWrongBtn','srDueBtn','mkTopBtn','tabMock','tabNotes','tabSba'].indexOf(b.id)>=0){if(!window.confirm('Leave this timed quiz and discard the session score?')){e.preventDefault();e.stopImmediatePropagation();}else clear();}},true);
el('nextBtn').addEventListener('click',function(e){if(run&&Date.now()>=run.end){e.stopImmediatePropagation();finish(true);}},true);
repaint();
})();
