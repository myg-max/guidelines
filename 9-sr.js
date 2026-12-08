/* Spaced repetition and wrong-answers-only mode for the MRCOG Part 2 question bank.
   Saved on this device only (localStorage), like the seen-questions state.
   Rule: a missed question comes back for review after 1 day. Answer it right and
   it returns once more after 1 week. Answer it right again and it leaves the list. */
(function(){
var KEY='mrcogQbSrV1';
var DAY=24*60*60*1000, WEEK=7*DAY;
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}}
function put(m){try{localStorage.setItem(KEY,JSON.stringify(m))}catch(e){}}
function $(i){return document.getElementById(i)}
function wrongIdx(){var m=load();var r=[];QUESTIONS.forEach(function(q,i){if(m[qKey(q)])r.push(i)});return r}
function dueIdx(){var m=load();var now=Date.now();var r=[];QUESTIONS.forEach(function(q,i){var x=m[qKey(q)];if(x&&x.d<=now)r.push(i)});return r}

var st=document.createElement('style');
st.textContent='.sr-list-btn{min-height:48px;padding:10px 16px;font-size:15px;font-weight:600;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}'
+'.sr-list-btn.on{border-color:var(--red);background:var(--red-bg)}'
+'.sr-list-btn.on.due{border-color:var(--teal);background:var(--green-bg)}'
+'.sr-list-btn[disabled]{opacity:.55;cursor:not-allowed}'
+'.sr-msg{font-size:13px;color:var(--muted);margin:6px 2px}';
document.head.appendChild(st);

var mode=null; /* null | 'wrong' | 'due' */

/* record each SBA answer outcome */
var oldAnswer=window.answer;
window.answer=function(choice){
  if(answered){oldAnswer.apply(this,arguments);return;}
  var k=null,isRight=false;
  try{
    var q=QUESTIONS[order[idx]];k=qKey(q);
    var disp=optMap[order[idx]]||q.o.map(function(o,i){return{o:o,orig:i}});
    isRight=!!(disp[choice]&&disp[choice].orig===q.a);
  }catch(e){}
  oldAnswer.apply(this,arguments);
  if(!k)return;
  var m=load();
  if(isRight){
    var x=m[k];
    if(x){if(x.s>=2){delete m[k];}else{m[k]={s:2,d:Date.now()+WEEK};}}
  }else{
    m[k]={s:1,d:Date.now()+DAY};
  }
  put(m);upd();
};

/* feed the chosen mode into the quiz order */
var oldBuild=window.buildOrder;
window.buildOrder=function(sh){
  if(mode==='wrong')return shuf(wrongIdx());
  if(mode==='due')return shuf(dueIdx());
  return oldBuild.apply(this,arguments);
};

var controls=$('randomBtn').parentNode;
var wrongBtn=document.createElement('button');wrongBtn.type='button';wrongBtn.className='sr-list-btn';wrongBtn.id='srWrongBtn';
var dueBtn=document.createElement('button');dueBtn.type='button';dueBtn.className='sr-list-btn due';dueBtn.id='srDueBtn';
controls.appendChild(wrongBtn);controls.appendChild(dueBtn);
var msg=document.createElement('div');msg.className='sr-msg';msg.id='srMsg';controls.parentNode.insertBefore(msg,controls.nextSibling);

function upd(){
  var w=wrongIdx().length,d=dueIdx().length;
  wrongBtn.textContent=(mode==='wrong'?'✕ Exit wrong-answers mode':'✗ Wrong answers only ('+w+')');
  dueBtn.textContent=(mode==='due'?'✕ Exit review mode':'↺ Due for review ('+d+')');
  wrongBtn.classList.toggle('on',mode==='wrong');
  dueBtn.classList.toggle('on',mode==='due');
  wrongBtn.disabled=mode!=='wrong'&&w===0;
  dueBtn.disabled=mode!=='due'&&d===0;
  if(mode==='wrong'){msg.textContent='Practising only questions you have missed ('+w+' on this device). Get one right and it returns after 1 week; right again and it leaves the list.';}
  else if(mode==='due'){msg.textContent='These '+d+' missed question'+(d===1?' is':'s are')+' due for review. Missed questions come back after 1 day, then 1 week.';}
  else{msg.textContent=w===0?'Questions you miss are saved here and come back after 1 day, then 1 week.':'';}
}
function leave(){if(mode){mode=null;upd();}}
wrongBtn.addEventListener('click',function(){
  if(mode==='wrong'){mode=null;startQuiz(true);upd();return;}
  if(!wrongIdx().length)return;
  mode='wrong';startQuiz(true);upd();
});
dueBtn.addEventListener('click',function(){
  if(mode==='due'){mode=null;startQuiz(true);upd();return;}
  if(!dueIdx().length)return;
  mode='due';startQuiz(true);upd();
});
$('randomBtn').addEventListener('click',leave,true);
filterSel.addEventListener('change',leave,true);
upd();
})();
