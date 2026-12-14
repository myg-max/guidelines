/* MRCOG Part 1 study tools (Muse, merged onto Instinct's release 2026-12-15).
   Additive only: search, highlights + per-question notes, resume, dark mode,
   text size, confidence tracking, related questions, mistake flashcards,
   time/pace, key-points revision, and per-option "why" explanations
   (15-why.js / q.why). Device-local storage only; does not touch the gate.
   Search and lists use QUESTIONS as already trimmed by 15-gate.js, so the
   free plan only ever sees its 50 questions. Module progress / weak areas
   are Instinct's (15-module-practice.js) and are linked, not duplicated. */
(function(){
"use strict";
if(typeof QUESTIONS==="undefined"||!QUESTIONS.length)return;
var $=function(i){return document.getElementById(i)};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k)||"null");return v==null?d:v}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var K={stats:"mrcogP1StatsV1",notes:"mrcogP1NotesV1",pos:"mrcogP1PosV1",ui:"mrcogP1UiV1",cards:"mrcogP1MistakeCardsV1"};
var stats=load(K.stats,{}),notes=load(K.notes,{}),ui=load(K.ui,{fs:100,dark:false});
function keyOf(q){return (typeof qKey==="function")?qKey(q):String(q.q||"").slice(0,80)}
function topicOf(q){return (typeof p1Module==="function")?p1Module(q):(q.t||"General")}
function stemOf(q){return (typeof p1Stem==="function")?p1Stem(q):(q.q||"")}
function keyPointOf(q){
  if(typeof p1Takeaway==="function"){var k=p1Takeaway(q);if(k)return k}
  return q.k||(window.P1_LEGACY_KEYS&&P1_LEGACY_KEYS[keyOf(q)])||"";
}
function rationaleOf(q){return q.why||(window.P1_WHY&&P1_WHY[keyOf(q)])||null}

/* ---------- styles ---------- */
var st=document.createElement("style");
st.textContent=[
".p1x{margin:14px 0;padding:14px;border:1px solid var(--line,#d9e1e8);border-radius:14px;background:var(--card,#fff)}",
".p1x h3{margin:0 0 10px;font-size:1.05rem}",
".p1x .row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}",
".p1x button,.p1x select,.p1x input[type=search]{min-height:44px;border:1px solid var(--line,#d9e1e8);border-radius:10px;padding:8px 12px;background:var(--card,#fff);color:inherit;font:inherit}",
".p1x input[type=search]{flex:1;min-width:180px}",
".p1x .primary{background:var(--teal,#0e6b6e);color:#fff;border-color:transparent}",
".p1x .res{width:100%;text-align:left;display:block;margin-top:8px}",
".p1x mark{background:#ffe58a;color:#111;padding:0 2px;border-radius:3px}",
".p1x .muted{color:var(--muted,#5a6b7a);font-size:.92rem}",
".p1x textarea{width:100%;min-height:70px;border:1px solid var(--line,#d9e1e8);border-radius:10px;padding:10px;font:inherit;background:var(--card,#fff);color:inherit;box-sizing:border-box}",
".p1x .sw{width:40px;height:40px;border-radius:50%;padding:0}",
".p1x .hl-y{background:#fff3a3;color:#16202a}.p1x .hl-g{background:#c8f2c8;color:#16202a}.p1x .hl-p{background:#ffd6e7;color:#16202a}.p1x .hl-b{background:#c9e4ff;color:#16202a}",
".p1x details{margin-top:10px}.p1x summary{cursor:pointer;font-weight:600;min-height:44px}",
".p1x .kp li{margin:0 0 10px;line-height:1.5}",
"body.p1x-dark{--bg:#10161c;--card:#1a232d;--ink:#e8eef3;--muted:#a7b6c2;--line:#33424f;--teal:#2ea3a6;--teal-d:#5ec2c4;--navy:#c7c9fb;--green:#7bc98a;--green-bg:#1d3325;--red:#f28b82;--red-bg:#3a2321;--amber:#f5c86b;--amber-bg:#38301c;--btn:#232f3b;background:#10161c;color:#e8eef3}",
"body.p1x-dark h1{color:var(--ink)}",
".p1x-conf{display:flex;gap:8px;margin:10px 0}.p1x-conf button{flex:1;min-height:44px;border-radius:10px;border:1px solid var(--line,#d9e1e8);background:var(--card,#fff);color:inherit;font:inherit;cursor:pointer}",
".p1x-conf button.on{background:var(--teal,#0e6b6e);color:#fff}",
"#p1xWhy{margin:10px 0}#p1xWhy summary{cursor:pointer;font-weight:700;min-height:32px}",
"#p1xWhy ul{margin:8px 0;padding-left:20px}#p1xWhy li{margin:0 0 8px;line-height:1.5;font-size:15px}",
"body.p1x-fs .stem{font-size:calc(17px*var(--p1x-fs,1))}",
"body.p1x-fs .opt{font-size:calc(16px*var(--p1x-fs,1))}",
"body.p1x-fs .feedback p,body.p1x-fs #p1xWhy li{font-size:calc(15px*var(--p1x-fs,1))}",
"body.p1x-fs .p1x{font-size:calc(16px*var(--p1x-fs,1))}"
].join("\n");
document.head.appendChild(st);

/* ---------- panel ---------- */
var anchor=$("sbaSection")||document.body;
var panel=document.createElement("section");panel.className="p1x";panel.id="p1xPanel";
panel.innerHTML=
'<h3>Study tools</h3>'+
'<div class="row"><button type="button" id="p1xContinue" class="primary">▶ Continue where I stopped</button>'+
'<button type="button" id="p1xDark">🌙 Dark</button>'+
'<button type="button" id="p1xFsDown" aria-label="Smaller text">A−</button>'+
'<button type="button" id="p1xFsUp" aria-label="Larger text">A+</button>'+
'<button type="button" id="p1xProgressBtn">📊 Module progress &amp; weak areas</button></div>'+
'<p class="muted" id="p1xPace"></p>'+
'<div class="row" style="margin-top:8px"><input type="search" id="p1xSearch" placeholder="Search your questions: topic, drug, term…" aria-label="Search your questions">'+
'<button type="button" id="p1xSearchBtn" class="primary">Search</button></div>'+
'<div id="p1xResults"></div>'+
'<details id="p1xKpBox"><summary>Key points by module — final revision</summary><div id="p1xKp"></div></details>'+
'<details id="p1xNotesBox"><summary>My notes, highlights &amp; starred</summary><div id="p1xNotesList"></div></details>'+
'<details id="p1xCardsBox"><summary>Flashcards from my mistakes</summary><div id="p1xCards"></div></details>'+
'<details id="p1xConfBox"><summary>Confident but wrong</summary><div id="p1xConfList"></div></details>';
anchor.insertBefore(panel,anchor.firstChild);

/* Module progress & weak areas live in 15-module-practice.js — open that panel. */
$("p1xProgressBtn").addEventListener("click",function(){
  var boxes=document.querySelectorAll("details.p1m-box"),target=null;
  boxes.forEach(function(b){var s=b.querySelector("summary");if(s&&/Module progress/.test(s.textContent))target=b});
  if(target){target.open=true;target.scrollIntoView({behavior:"smooth",block:"start"})}
});

/* ---------- open a question / practise a list ---------- */
function openQuestion(qi){practiseList([qi])}
function practiseList(list){
  if(!list.length)return;
  try{order=list.slice();idx=0;optMap={};order.forEach(function(qi){optMap[qi]=shuffledOptions(qi)});
  correctCount=0;attemptedCount=0;wrong=[];
  var rc=$("resultsCard");if(rc)rc.classList.remove("show");
  var qc=$("quizCard");if(qc)qc.classList.remove("hidden");
  if(typeof updateScore==="function")updateScore();render();
  var ss=$("quizCard");if(ss)ss.scrollIntoView({behavior:"smooth"});
  }catch(e){}
}

/* ---------- search (gate-trimmed bank only) ---------- */
function highlight(text,term){
  var t=esc(text),i=t.toLowerCase().indexOf(esc(term).toLowerCase());
  if(i<0)return t;
  var len=esc(term).length;
  return t.slice(0,i)+"<mark>"+t.slice(i,i+len)+"</mark>"+t.slice(i+len);
}
function doSearch(){
  var term=($("p1xSearch").value||"").trim(),box=$("p1xResults");
  if(term.length<2){box.innerHTML='<p class="muted">Type at least 2 characters.</p>';return}
  var low=term.toLowerCase(),hits=[];
  QUESTIONS.forEach(function(q,i){
    var hay=[topicOf(q),q.t||"",stemOf(q),q.q||"",(q.o||[]).join(" "),q.e||"",keyPointOf(q),q.s||""].join(" ").toLowerCase();
    if(hay.indexOf(low)>=0)hits.push(i);
  });
  if(!hits.length){box.innerHTML='<p class="muted">No questions match “'+esc(term)+'” in the questions available to you.</p>';return}
  box.innerHTML='<p class="muted">'+hits.length+' match'+(hits.length===1?"":"es")+(hits.length>30?" — showing first 30":"")+'</p>'+
    hits.slice(0,30).map(function(i){var q=QUESTIONS[i];
      return '<button type="button" class="res" data-qi="'+i+'"><strong>'+highlight(topicOf(q),term)+'</strong><br>'+highlight(String(stemOf(q)).slice(0,180),term)+'</button>'}).join("");
  box.querySelectorAll("[data-qi]").forEach(function(b){b.addEventListener("click",function(){openQuestion(+b.getAttribute("data-qi"))})});
}
$("p1xSearchBtn").addEventListener("click",doSearch);
$("p1xSearch").addEventListener("keydown",function(e){if(e.key==="Enter")doSearch()});

/* ---------- key points by module ---------- */
function renderKeyPoints(){
  var box=$("p1xKp"),byModule={},orderMods=(window.p1Modules||[]).slice();
  QUESTIONS.forEach(function(q){var kp=keyPointOf(q);if(kp){var m=topicOf(q);(byModule[m]=byModule[m]||[]).push(kp)}});
  Object.keys(byModule).forEach(function(m){if(orderMods.indexOf(m)<0)orderMods.push(m)});
  box.innerHTML=orderMods.filter(function(m){return byModule[m]}).map(function(m){
    return '<details><summary>'+esc(m)+' ('+byModule[m].length+')</summary><ul class="kp">'+
      byModule[m].map(function(p){return "<li>"+esc(p)+"</li>"}).join("")+"</ul></details>"}).join("")||
      '<p class="muted">No key points available.</p>';
}
$("p1xKpBox").addEventListener("toggle",function(){if(this.open)renderKeyPoints()});

/* ---------- highlights + notes + My notes ---------- */
var COLORS=[["y","#fff3a3","Yellow"],["g","#c8f2c8","Green"],["p","#ffd6e7","Pink"],["b","#c9e4ff","Blue"]];
function currentQ(){try{return QUESTIONS[order[idx]]}catch(e){return null}}
var lastSel={text:"",at:0};
function captureSel(){
  try{var sel=window.getSelection();if(!sel||sel.isCollapsed)return;
    var t=String(sel).trim();if(!t)return;
    var node=sel.anchorNode,el=node&&(node.nodeType===1?node:node.parentElement);
    if(el&&(el.closest("#qStem")||el.closest("#feedback")))lastSel={text:t.slice(0,300),at:Date.now()};
  }catch(e){}
}
/* multiple highlights per question: notes[k].hls=[{c:"y",t:"text"},...]
   t:"" means whole-question mark. Migrates legacy single hl/hlText. */
function hlsOf(n){
  if(!n)return[];
  if(!Array.isArray(n.hls)){
    n.hls=n.hl?[{c:n.hl,t:n.hlText||""}]:[];
  }
  return n.hls;
}
function syncLegacy(n){
  var first=n.hls&&n.hls[0];
  n.hl=first?first.c:"";n.hlText=first?(first.t||""):"";
}
function hasHl(n){return hlsOf(n).length>0}
document.addEventListener("selectionchange",captureSel);
document.addEventListener("touchend",function(){setTimeout(captureSel,50)},{passive:true});
function ensureNoteUI(){
  var fb=$("feedback");if(!fb||$("p1xNoteUI"))return;
  var why=document.createElement("div");why.id="p1xWhy";
  var src=$("fbSource");if(src&&src.parentNode===fb)fb.insertBefore(why,src);else fb.appendChild(why);
  var d=document.createElement("div");d.id="p1xNoteUI";d.className="p1x";
  d.innerHTML='<h3>My note &amp; highlight</h3>'+
   '<div class="row">'+COLORS.map(function(c){return '<button type="button" class="sw" data-hl="'+c[0]+'" style="background:'+c[1]+'" aria-label="Highlight '+c[2]+'"></button>'}).join("")+
   '<button type="button" data-hl="">Clear highlights</button></div>'+
   '<p class="muted">Select text in the question or explanation, then tap a colour. Repeat for more highlights — each one is kept. Tap a highlighted part to remove just that one, or pick a colour with nothing selected to mark the whole question.</p>'+
   '<textarea id="p1xNoteText" placeholder="Write your note for this question…"></textarea>'+
   '<div class="row" style="margin-top:8px"><button type="button" id="p1xNoteSave" class="primary">Save note</button>'+
   '<span class="muted" id="p1xNoteMsg"></span></div><div id="p1xRelated"></div>';
  fb.parentNode.insertBefore(d,fb.nextSibling);
  d.querySelectorAll("[data-hl]").forEach(function(b){
    /* pointerdown fires before tap clears the text selection on mobile */
    b.addEventListener("pointerdown",function(e){captureSel();e.preventDefault()});
    b.addEventListener("touchstart",function(e){captureSel()},{passive:true});
    b.addEventListener("click",function(){
    var q=currentQ();if(!q)return;var k=keyOf(q);notes[k]=notes[k]||{};
    captureSel();
    var sel=String(window.getSelection&&window.getSelection()||"").trim()||lastSel.text;
    var col=b.getAttribute("data-hl"),list=hlsOf(notes[k]),added=null;
    if(!col){list.length=0}
    else{
      added={c:col,t:sel.slice(0,300)};
      /* same text again = recolour it, don't duplicate */
      var dup=-1;for(var i=0;i<list.length;i++)if(list[i].t===added.t){dup=i;break}
      if(dup>=0)list[dup]=added;else list.push(added);
    }
    syncLegacy(notes[k]);
    notes[k].topic=topicOf(q);notes[k].stem=String(stemOf(q)).slice(0,160);
    if(!notes[k].note&&!list.length)delete notes[k];
    save(K.notes,notes);applyHighlight();
    var msg=$("p1xNoteMsg");if(msg)msg.textContent=!col?"Highlights cleared.":
      (added.t?"Highlighted: “"+added.t.slice(0,60)+"” ("+list.length+" highlight"+(list.length===1?"":"s")+")":"Whole question highlighted.");
    try{window.getSelection().removeAllRanges()}catch(e){}
    lastSel={text:"",at:0};
  })});
  $("p1xNoteSave").addEventListener("click",function(){
    var q=currentQ();if(!q)return;var k=keyOf(q);notes[k]=notes[k]||{};
    notes[k].note=$("p1xNoteText").value.trim();notes[k].topic=topicOf(q);
    notes[k].stem=String(stemOf(q)).slice(0,160);
    if(!notes[k].note&&!hasHl(notes[k]))delete notes[k];
    save(K.notes,notes);$("p1xNoteMsg").textContent="Saved on this device.";
  });
}
function unwrapMarks(root){
  if(!root)return;root.querySelectorAll("mark.p1xhl").forEach(function(m){
    m.parentNode.replaceChild(document.createTextNode(m.textContent),m)});
  root.normalize();
}
var HL_COLS={y:"#fff3a3",g:"#c8f2c8",p:"#ffd6e7",b:"#c9e4ff"};
function markText(root,text,col,idx){
  if(!root||!text)return false;
  var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),node;
  while(node=walker.nextNode()){
    if(node.parentElement&&node.parentElement.closest("mark.p1xhl"))continue;
    var i=node.nodeValue.indexOf(text);
    if(i>=0){
      var range=document.createRange();range.setStart(node,i);range.setEnd(node,i+text.length);
      var mark=document.createElement("mark");mark.className="p1xhl";
      mark.setAttribute("data-hl-idx",idx);mark.title="Tap to remove this highlight";
      mark.style.background=col;mark.style.color="#16202a";mark.style.borderRadius="3px";mark.style.padding="0 2px";mark.style.cursor="pointer";
      try{range.surroundContents(mark);return true}catch(e){return false}
    }
  }
  return false;
}
function applyHighlight(){
  var q=currentQ(),stem=$("qStem");if(!q||!stem)return;
  var fb=$("feedback");unwrapMarks(stem);unwrapMarks(fb);
  var n=notes[keyOf(q)],list=hlsOf(n),whole="";
  list.forEach(function(h,i){
    var col=HL_COLS[h.c]||"";if(!col)return;
    if(h.t){if(!markText(stem,h.t,col,i))markText(fb,h.t,col,i)}
    else whole=col;
  });
  /* whole-question mark only when explicitly chosen (t:"") */
  stem.style.background=whole;stem.style.color=whole?"#16202a":"";
  stem.style.borderRadius="8px";stem.style.padding=whole?"6px":"";
  var ta=$("p1xNoteText");if(ta&&document.activeElement!==ta)ta.value=(n&&n.note)||"";
}
/* tap a highlighted part to remove just that highlight */
document.addEventListener("click",function(e){
  var m=e.target&&e.target.closest?e.target.closest("mark.p1xhl"):null;if(!m)return;
  var q=currentQ();if(!q)return;var k=keyOf(q),n=notes[k];if(!n)return;
  var list=hlsOf(n),i=+m.getAttribute("data-hl-idx");
  if(i<0||i>=list.length)return;
  list.splice(i,1);syncLegacy(n);
  if(!n.note&&!list.length)delete notes[k];
  save(K.notes,notes);applyHighlight();
  var msg=$("p1xNoteMsg");if(msg)msg.textContent="Highlight removed.";
});
function findByKey(k){for(var i=0;i<QUESTIONS.length;i++)if(keyOf(QUESTIONS[i])===k)return i;return -1}
function renderNotesList(){
  var box=$("p1xNotesList"),keys=Object.keys(notes);
  var fav=load("mrcogP1FavV1",{});
  var html="";
  if(keys.length)html+=keys.map(function(k){var n=notes[k];
    var qi=findByKey(k);
    var list=hlsOf(n);
    return '<button type="button" class="res" data-qi="'+qi+'"'+(qi<0?" disabled":"")+'><strong>'+esc(n.topic||"")+'</strong> '+
      list.map(function(h){return '<span class="hl-'+esc(h.c)+'">&nbsp;highlight&nbsp;</span>'}).join(" ")+'<br>'+esc(n.stem||"")+
      list.filter(function(h){return h.t}).map(function(h){return '<br><em>“'+esc(h.t)+'”</em>'}).join("")+(n.note?'<br>'+esc(n.note):"")+
      (qi<0?'<br><span class="muted">Not in the questions available on your current plan.</span>':"")+"</button>"}).join("");
  var favIdx=QUESTIONS.map(function(q,i){return i}).filter(function(i){return fav[keyOf(QUESTIONS[i])]});
  if(favIdx.length)html+='<p><strong>Starred ('+favIdx.length+')</strong></p>'+favIdx.slice(0,30).map(function(i){
    return '<button type="button" class="res" data-qi="'+i+'"><strong>'+esc(topicOf(QUESTIONS[i]))+'</strong><br>'+esc(String(stemOf(QUESTIONS[i])).slice(0,160))+"</button>"}).join("");
  box.innerHTML=html||'<p class="muted">No notes, highlights or starred questions yet. They are saved on this device only.</p>';
  box.querySelectorAll("[data-qi]").forEach(function(b){b.addEventListener("click",function(){var i=+b.getAttribute("data-qi");if(i>=0)openQuestion(i)})});
}
$("p1xNotesBox").addEventListener("toggle",function(){if(this.open)renderNotesList()});

/* ---------- mistake flashcards ---------- */
function renderCards(){
  var box=$("p1xCards"),cards=load(K.cards,{});
  var keys=Object.keys(cards);
  if(!keys.length){box.innerHTML='<p class="muted">Questions you answer wrongly will appear here as flashcards.</p>';return}
  // Use current content for accessible questions so clinical corrections also reach existing cards.
  var live=Object.create(null);QUESTIONS.forEach(function(q){live[keyOf(q)]=q});
  box.innerHTML=keys.slice(0,50).map(function(k){var c=cards[k],q=live[k];
    if(q)c={topic:topicOf(q),stem:stemOf(q),answer:q.o[q.a],point:keyPointOf(q)||String(q.e||"").split(/(?<=[.!?])\s/)[0]||""};
    return '<details><summary>'+esc(c.topic||"")+' — '+esc(String(c.stem||"").slice(0,110))+'</summary>'+
      '<p><strong>Answer:</strong> '+esc(c.answer||"")+'</p><p>'+esc(c.point||"")+'</p></details>'}).join("")+
      '<div class="row" style="margin-top:8px"><button type="button" id="p1xCardsClear">Clear mistake cards</button></div>';
  var cb=$("p1xCardsClear");if(cb)cb.addEventListener("click",function(){save(K.cards,{});renderCards()});
}
$("p1xCardsBox").addEventListener("toggle",function(){if(this.open)renderCards()});

/* ---------- confident but wrong ---------- */
function renderConf(){
  var box=$("p1xConfList");
  var list=QUESTIONS.map(function(q,i){return i}).filter(function(i){var s=stats[keyOf(QUESTIONS[i])];return s&&s.confWrong>0});
  if(!list.length){box.innerHTML='<p class="muted">Nothing here yet. When you mark “Sure” and get it wrong, the question is listed here for review.</p>';return}
  box.innerHTML=list.map(function(i){var q=QUESTIONS[i];
    return '<button type="button" class="res" data-qi="'+i+'"><strong>'+esc(topicOf(q))+'</strong><br>'+esc(String(stemOf(q)).slice(0,160))+'</button>'}).join("")+
    '<div class="row" style="margin-top:8px"><button type="button" id="p1xConfPractise" class="primary">Practise these ('+list.length+')</button></div>';
  box.querySelectorAll("[data-qi]").forEach(function(b){b.addEventListener("click",function(){openQuestion(+b.getAttribute("data-qi"))})});
  $("p1xConfPractise").addEventListener("click",function(){practiseList(list)});
}
$("p1xConfBox").addEventListener("toggle",function(){if(this.open)renderConf()});

/* ---------- resume, text size, dark ---------- */
function applyUi(){
  document.body.classList.toggle("p1x-dark",!!ui.dark);
  document.body.classList.add("p1x-fs");
  document.body.style.setProperty("--p1x-fs",String((ui.fs||100)/100));
  save(K.ui,ui);
}
$("p1xDark").addEventListener("click",function(){ui.dark=!ui.dark;applyUi()});
$("p1xFsUp").addEventListener("click",function(){ui.fs=Math.min(130,(ui.fs||100)+10);applyUi()});
$("p1xFsDown").addEventListener("click",function(){ui.fs=Math.max(85,(ui.fs||100)-10);applyUi()});
applyUi();
$("p1xContinue").addEventListener("click",function(){
  var pos=load(K.pos,null),qi=-1;
  if(pos&&pos.k)qi=findByKey(pos.k);
  else if(pos&&typeof pos.qi==="number"&&QUESTIONS[pos.qi])qi=pos.qi;
  if(qi>=0)openQuestion(qi);
  else{var b=$("p1xContinue");b.textContent=pos?"Saved question is not in your current plan's questions":"No saved position yet — answer a question first";
    setTimeout(function(){b.textContent="▶ Continue where I stopped"},2500)}
});

/* ---------- confidence picker + timing + pace ---------- */
var confidence=null,qStart=Date.now();
function ensureConfUI(){
  var opts=$("qOpts");if(!opts||$("p1xConfUI"))return;
  var d=document.createElement("div");d.id="p1xConfUI";d.className="p1x-conf";
  d.innerHTML='<button type="button" data-conf="sure">😎 Sure</button><button type="button" data-conf="unsure">🤔 Unsure</button>';
  opts.parentNode.insertBefore(d,opts);
  d.querySelectorAll("[data-conf]").forEach(function(b){b.addEventListener("click",function(){
    confidence=b.getAttribute("data-conf");
    d.querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x===b)});
  })});
}
function paceText(){
  var att=0,secs=0;Object.keys(stats).forEach(function(k){att+=stats[k].att||0;secs+=stats[k].secs||0});
  var el=$("p1xPace");if(!el)return;
  if(!att){el.textContent="Exam pace: 90 seconds per question (100 SBA in 2.5 hours). Your average will appear here.";return}
  var avg=Math.round(secs/att);
  el.textContent="Your average: "+avg+"s per question over "+att+" attempts (exam pace 90s)"+
    (avg>90?" — ⚠ slower than exam pace, practise deciding faster.":" — on pace. 💪");
}
paceText();

/* ---------- render / answer hooks ---------- */
var origRender=window.render,origAnswer=window.answer;
if(typeof origRender==="function"){
  window.render=function(){var r=origRender.apply(this,arguments);
    confidence=null;qStart=Date.now();lastSel={text:"",at:0};ensureConfUI();ensureNoteUI();applyHighlight();
    var d=$("p1xConfUI");if(d)d.querySelectorAll("button").forEach(function(x){x.classList.remove("on")});
    var rel=$("p1xRelated");if(rel)rel.innerHTML="";var why=$("p1xWhy");if(why)why.innerHTML="";
    try{var q=currentQ();if(q)save(K.pos,{k:keyOf(q),at:Date.now()})}catch(e){}
    return r};
}
if(typeof origAnswer==="function"){
  window.answer=function(choice){
    var q=currentQ(),qi=null;try{qi=order[idx]}catch(e){}
    var before=(typeof attemptedCount!=="undefined")?attemptedCount:0;
    var r=origAnswer.apply(this,arguments);
    /* Only record when the answer really counted (gate quota, timed-practice
       expiry and repeat clicks leave attemptedCount unchanged). */
    if(q&&typeof attemptedCount!=="undefined"&&attemptedCount>before){
      var disp=(typeof optMap!=="undefined"&&optMap[qi])||q.o.map(function(o,i){return{o:o,orig:i}});
      var isRight=!!(disp[choice]&&disp[choice].orig===q.a);
      var k=keyOf(q),s=stats[k]||{att:0,corr:0,confWrong:0,secs:0};
      s.att++;if(isRight)s.corr++;
      if(confidence==="sure"&&!isRight)s.confWrong=(s.confWrong||0)+1;
      s.secs=(s.secs||0)+Math.min(600,Math.round((Date.now()-qStart)/1000));
      s.last=Date.now();stats[k]=s;save(K.stats,stats);paceText();
      if(!isRight){
        var cards=load(K.cards,{});
        cards[k]={topic:topicOf(q),stem:String(stemOf(q)).slice(0,200),
          answer:(q.o&&q.o[q.a])||"",point:keyPointOf(q)||String(q.e||"").split(/(?<=[.!?])\s/)[0]||""};
        save(K.cards,cards);
      }
      ensureNoteUI();applyHighlight();
      /* why the other options are wrong */
      var why=$("p1xWhy"),rat=rationaleOf(q);
      if(why){
        if(rat&&rat.length){
          why.innerHTML='<details open><summary>Why the other options are wrong</summary><ul>'+
            (q.o||[]).map(function(o,i){return rat[i]?"<li><strong>"+esc(o)+":</strong> "+esc(rat[i])+"</li>":""}).join("")+"</ul></details>";
        }else why.innerHTML="";
      }
      /* related questions: same topic first, then same module */
      var rel=$("p1xRelated");
      if(rel){
        var sameTopic=[],sameModule=[];
        QUESTIONS.forEach(function(x,i){if(i===qi)return;
          if(x.t===q.t)sameTopic.push(i);else if(topicOf(x)===topicOf(q))sameModule.push(i)});
        var related=sameTopic.concat(sameModule).slice(0,3);
        rel.innerHTML=related.length?'<p style="margin-top:12px"><strong>Related questions — '+esc(topicOf(q))+'</strong></p>'+
          related.map(function(i){return '<button type="button" class="res" data-qi="'+i+'">'+esc(String(stemOf(QUESTIONS[i])).slice(0,150))+"</button>"}).join(""):"";
        rel.querySelectorAll("[data-qi]").forEach(function(b){b.addEventListener("click",function(){openQuestion(+b.getAttribute("data-qi"))})});
      }
    }
    return r};
}
ensureConfUI();ensureNoteUI();applyHighlight();
})();
