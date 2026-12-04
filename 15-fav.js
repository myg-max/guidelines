/* Favourites (star) for the MRCOG Part 1 bank. Saved on this device only (localStorage). */
(function(){
var KEY='mrcogP1FavV1';
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}}
function put(m){try{localStorage.setItem(KEY,JSON.stringify(m))}catch(e){}}
function isFav(k){return !!load()[k]}
function toggle(k){var m=load();if(m[k])delete m[k];else m[k]=1;put(m);return !!m[k]}
function $(i){return document.getElementById(i)}
var st=document.createElement('style');
st.textContent='.fav-btn{min-width:44px;min-height:44px;border:1px solid var(--line);background:var(--card);color:var(--muted);border-radius:12px;font-size:24px;line-height:1;cursor:pointer;padding:0 10px;font-family:inherit}'
+'.fav-btn.on{color:#e0a100;border-color:#e0a100;background:var(--amber-bg)}'
+'.fav-row{display:flex;align-items:center;justify-content:space-between;gap:8px}'
+'.fav-list-btn{min-height:48px;padding:10px 16px;font-size:15px;font-weight:600;border-radius:10px;border:1px solid #e0a100;background:var(--card);color:var(--ink);cursor:pointer}'
+'.fav-list-btn[disabled]{opacity:.55;cursor:not-allowed;border-color:var(--line)}'
+'.fav-msg{font-size:13px;color:var(--muted);margin:6px 2px}';
document.head.appendChild(st);
function mkBtn(getKey,onChange){
  var b=document.createElement('button');b.type='button';b.className='fav-btn';
  function paint(){var on=isFav(getKey());b.classList.toggle('on',on);b.textContent=on?'★':'☆';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Remove from favourites':'Add to favourites')}
  b.addEventListener('click',function(e){e.stopPropagation();toggle(getKey());paint();if(onChange)onChange()});
  b.paint=paint;return b;
}
/* ---------- SBA ---------- */
var favOn=false;
function sbaKey(){try{return qKey(QUESTIONS[order[idx]])}catch(e){return ''}}
function favSbaIdx(){var m=load();var r=[];QUESTIONS.forEach(function(q,i){if(m[qKey(q)])r.push(i)});return r}
var sbaBtn=mkBtn(sbaKey,function(){updLists()});
var topicRow=$('qTopic').parentNode;topicRow.classList.add('fav-row');topicRow.appendChild(sbaBtn);
var oldRender=window.render;
window.render=function(){oldRender.apply(this,arguments);sbaBtn.paint()};
var oldBuild=window.buildOrder;
window.buildOrder=function(sh){
  if(favOn){var f=favSbaIdx();return shuf(f)}
  return oldBuild.apply(this,arguments);
};
var listBtn=document.createElement('button');listBtn.type='button';listBtn.className='fav-list-btn';listBtn.id='favListBtn';
var controls=$('randomBtn').parentNode;controls.appendChild(listBtn);
var msg=document.createElement('div');msg.className='fav-msg';msg.id='favMsg';controls.parentNode.insertBefore(msg,controls.nextSibling);
function updLists(){
  var n=favSbaIdx().length;listBtn.textContent=favOn?'★ Favourites mode (exit)':'★ Favourites ('+n+')';
  listBtn.disabled=!favOn&&n===0;
  msg.textContent=favOn?'Practising only your starred SBA questions ('+n+'). Pick a topic or Random quiz to leave.':(n===0?'Tap the star next to a question to save it here.':'');
  updEmq();
}
listBtn.addEventListener('click',function(){
  if(favOn){favOn=false;startQuiz(true);updLists();return}
  if(!favSbaIdx().length)return;
  favOn=true;startQuiz(true);updLists();
});
function leave(){if(favOn){favOn=false;updLists()}}
$('randomBtn').addEventListener('click',leave,true);
filterSel.addEventListener('change',leave,true);
/* a starred question that is answered stays in order; render hook repaints */
/* ---------- EMQ ---------- */
var saved=null;
function emqStarKey(){try{var ti=emq.sessionThemes[emq.themePos];return qKey(EMQ_THEMES[ti].stems[emqSO(ti,emq.stemIdx)])}catch(e){return ''}}
var emqBtn=mkBtn(emqStarKey,function(){updLists()});
var meta=$('emqStemMeta');meta.classList.add('fav-row');meta.appendChild(emqBtn);
/* keep the text node updates from removing the button: wrap textContent writes */
var metaSpan=document.createElement('span');meta.insertBefore(metaSpan,emqBtn);
Object.defineProperty(meta,'textContent',{set:function(v){metaSpan.textContent=v},get:function(){return metaSpan.textContent},configurable:true});
var oldRS=window.emqRenderStem;
window.emqRenderStem=function(){oldRS.apply(this,arguments);emqBtn.paint()};
function favEmqMap(){var m=load(),r={};EMQ_THEMES.forEach(function(t,ti){var a=[];t.stems.forEach(function(s,si){if(m[qKey(s)])a.push(si)});if(a.length)r[ti]=a});return r}
function restore(){if(saved){saved.forEach(function(x){EMQ_THEMES[x[0]]=x[1]});saved=null}}
var emqFav=document.createElement('button');emqFav.type='button';emqFav.className='fav-list-btn';emqFav.id='favEmqBtn';emqFav.style.marginTop='10px';emqFav.style.width='100%';
var fb=$('emqFullBtn');fb.parentNode.insertBefore(emqFav,fb.nextSibling);
var emqMsg=document.createElement('div');emqMsg.className='fav-msg';emqFav.parentNode.insertBefore(emqMsg,emqFav.nextSibling);
function updEmq(){
  var mp=saved?null:favEmqMap(),n=0;
  if(mp)Object.keys(mp).forEach(function(k){n+=mp[k].length});
  else{var m=load();n=0;}
  if(!saved){emqFav.textContent='★ Practise favourite stems ('+n+')';emqFav.disabled=n===0;emqMsg.textContent=n===0?'Tap the star next to an EMQ stem to save it here.':''}
}
emqFav.addEventListener('click',function(){
  restore();var mp=favEmqMap(),ids=Object.keys(mp).map(Number);if(!ids.length)return;
  saved=[];ids.forEach(function(ti){var t=EMQ_THEMES[ti];saved.push([ti,t]);var c={};for(var k in t)c[k]=t[k];c.stems=mp[ti].map(function(si){return t.stems[si]});EMQ_THEMES[ti]=c});
  emqStartSession(ids);
});
var oldShow=window.emqShow;
window.emqShow=function(name){oldShow.apply(this,arguments);if(name==='start'){restore();updEmq()}};
var mt=$('tabMock');if(mt)mt.addEventListener('click',function(){restore();updEmq()},true);
/* ---------- mock results ---------- */
var mo=new MutationObserver(function(){
  document.querySelectorAll('#mockSection .mk-rev[data-fk]:not([data-fav])').forEach(function(r){
    r.setAttribute('data-fav','1');var k=r.getAttribute('data-fk');
    var b=mkBtn(function(){return k},updLists);b.paint();b.style.float='right';b.style.marginLeft='8px';r.insertBefore(b,r.firstChild);
  });
});
var ms=$('mockSection');if(ms)mo.observe(ms,{childList:true,subtree:true});
updLists();
})();
