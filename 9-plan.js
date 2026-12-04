/* Study plan for the MRCOG Part 2 bank. Device-side only (localStorage), nothing is sent anywhere. */
(function(){
var KEY='mrcogQbPlanV1', LS=localStorage, DAY=864e5;
function $(i){return document.getElementById(i)}
function load(){try{return JSON.parse(LS[KEY]||'null')}catch(e){return null}}
function put(p){try{LS[KEY]=JSON.stringify(p)}catch(e){}}
function ymd(d){var m=d.getMonth()+1,x=d.getDate();return d.getFullYear()+'-'+(m<10?'0':'')+m+'-'+(x<10?'0':'')+x}
function parse(s){var a=String(s).split('-');return new Date(+a[0],+a[1]-1,+a[2])}
function today(){var n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())}
function unseenSba(){var m=loadSeen(),n=0;QUESTIONS.forEach(function(q){if(!m[qKey(q)])n++});return n}
function unseenEmq(){var m=emqSeenLoad(),n=0;EMQ_THEMES.forEach(function(t){if(!m[emqTKey(t)])n+=t.stems.length});return n}
var tabs=document.querySelector('.tabs');if(!tabs||typeof loadSeen!=='function'||typeof emqSeenLoad!=='function')return;
var st=document.createElement('style');
st.textContent='#xPlan{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--teal);border-radius:12px;padding:12px 14px;margin:0 0 14px}'
+'#xPlan summary{cursor:pointer;font-weight:700;font-size:16px;min-height:28px}'
+'#xPlan .pl-sub{font-size:14px;color:var(--muted);margin:6px 0}'
+'#xPlan .pl-row{margin:10px 0}#xPlan .pl-row b{font-size:15px}'
+'#xPlan .pl-bar{height:10px;background:var(--btn);border-radius:99px;overflow:hidden;border:1px solid var(--line);margin-top:4px}'
+'#xPlan .pl-bar i{display:block;height:100%;background:var(--teal);width:0}'
+'#xPlan input[type=date]{min-height:48px;font-size:16px;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink);width:100%;box-sizing:border-box}'
+'#xPlan .pl-btn{min-height:46px;padding:8px 14px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-weight:700;font-size:15px;cursor:pointer;margin-top:8px;margin-right:6px}'
+'#xPlan .pl-btn.pri{background:var(--teal);border-color:var(--teal);color:#fff}'
+'#xPlan .ok{color:var(--green);font-weight:700}#xPlan .warn{color:var(--red);font-weight:700}';
document.head.appendChild(st);
var box=document.createElement('details');box.id='xPlan';
var news=$('xNews');tabs.parentNode.insertBefore(box,tabs);
function ensureDay(p){
  var t=ymd(today());
  if(p.day!==t){p.day=t;p.dS=unseenSba();p.dE=unseenEmq();put(p)}
  return p;
}
function bar(pct){return '<div class="pl-bar"><i style="width:'+Math.max(0,Math.min(100,pct))+'%"></i></div>'}
function render(){
  var wasOpen=box.open,p=load(),h;
  if(!p||!p.exam){
    h='<summary>📅 Study plan</summary><p class="pl-sub">Enter your exam date and the app tells you how many new SBA and EMQ questions to do each day. It uses what you have not seen yet on this device. Saved on this device only.</p>'
     +'<input type="date" id="plDate" aria-label="Exam date" min="'+ymd(today())+'"><div><button type="button" class="pl-btn pri" id="plSave">Make my plan</button></div>';
    box.innerHTML=h;
    $('plSave').addEventListener('click',function(){
      var v=$('plDate').value;if(!v)return;
      var d=parse(v);if(d<=today()){$('plDate').setCustomValidity('Pick a future date');$('plDate').reportValidity();return}
      var s=unseenSba(),e=unseenEmq(),t=ymd(today());
      put({exam:v,start:t,s0:s,e0:e,day:t,dS:s,dE:e});box.open=true;render();
    });
    box.open=wasOpen;return;
  }
  p=ensureDay(p);
  var rem=Math.round((parse(p.exam)-today())/DAY);
  var us=unseenSba(),ue=unseenEmq();
  if(rem<=0){
    box.innerHTML='<summary>📅 Study plan · exam day has passed</summary><p class="pl-sub">Your exam date ('+p.exam+') has passed. Set a new date to make a new plan.</p><button type="button" class="pl-btn pri" id="plReset">Set a new date</button>';
    $('plReset').addEventListener('click',function(){try{LS.removeItem(KEY)}catch(e){}box.open=true;render()});box.open=wasOpen;return;
  }
  var fin=rem>21?rem-7:rem; if(fin<1)fin=1;
  var tS=Math.ceil(p.dS/fin), tE=Math.ceil(p.dE/fin);
  var doneS=Math.max(0,p.dS-us), doneE=Math.max(0,p.dE-ue);
  var allS=us===0,allE=ue===0;
  var tot0S=p.s0||1,tot0E=p.e0||1;
  var overall=Math.round(((tot0S-us)+(tot0E-ue))/(tot0S+tot0E)*100);
  var elapsed=Math.max(0,Math.round((today()-parse(p.start))/DAY)),span=Math.max(1,elapsed+fin);
  var expected=Math.round(elapsed/span*100);
  var status=overall>=expected?'<span class="ok">On track</span>':'<span class="warn">Behind plan</span>';
  var todayDone=(tS?doneS>=tS:true)&&(tE?doneE>=tE:true);
  var sum='📅 Study plan · today: '+Math.min(tS,tS)+' SBA + '+tE+' EMQ'+(todayDone&&(tS||tE)?' ✓':'');
  h='<summary>'+sum+'</summary>'
   +'<p class="pl-sub">Exam: <b>'+p.exam+'</b> · '+rem+' day'+(rem===1?'':'s')+' left'+(rem>21?'. New questions are planned to finish 7 days before the exam, leaving a final revision week.':'.')+'</p>'
   +'<div class="pl-row"><b>SBA today: '+Math.min(doneS,tS)+' / '+tS+'</b>'+bar(tS?doneS/tS*100:100)+'</div>'
   +'<div class="pl-row"><b>EMQ stems today: '+Math.min(doneE,tE)+' / '+tE+'</b>'+bar(tE?doneE/tE*100:100)+'</div>'
   +'<div class="pl-row"><b>Overall: '+overall+'% of new questions done</b> · '+status+bar(overall)
   +'<div class="pl-sub">Still unseen: '+us+' SBA, '+ue+' EMQ stems (counted by theme). Targets are recalculated each day from what is left, so a missed day is spread over the days that remain.</div></div>'
   +((allS&&allE)?'<p class="pl-sub ok">You have seen every question. Use the days left to repeat the ones you got wrong and the starred ones.</p>':'')
   +'<button type="button" class="pl-btn" id="plChange">Change exam date</button><button type="button" class="pl-btn" id="plOff">Remove plan</button>';
  box.innerHTML=h;
  $('plChange').addEventListener('click',function(){try{LS.removeItem(KEY)}catch(e){}box.open=true;render()});
  $('plOff').addEventListener('click',function(){try{LS.removeItem(KEY)}catch(e){}box.open=false;render()});
  box.open=wasOpen;
}
function wrap(name){var o=window[name];if(typeof o==='function')window[name]=function(){var r=o.apply(this,arguments);try{render()}catch(e){}return r}}
wrap('markSeen');wrap('emqSeenMark');
render();
})();
