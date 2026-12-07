/* Part 3 OSCE additions, phase 2: weakest-area tracker with next-station suggestion, flag for review with filter, 7 or 10 minute station timer, station count fix. */
(function(){
var SK = "mrcogP3Self.v1", FK = "mrcogP3Flags.v1", TK = "mrcogP3TimerLen.v1";
function lsGet(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
function lsSet(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
function jget(k,d){ try{ var v = JSON.parse(lsGet(k)); return v == null ? d : v; }catch(e){ return d; } }
function escH(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
function byId(id){ for(var i=0;i<STATIONS.length;i++){ if(STATIONS[i].id === id) return STATIONS[i]; } return null; }
var flags = jget(FK, []); if(!Array.isArray(flags)) flags = [];
var flagOnly = false;

var css = ''
+'.p3-flag{margin-left:auto;min-height:36px;padding:4px 12px;border:2px solid #7c3aed;border-radius:999px;background:#fff;color:#6d28d9;font:700 12.5px/1.1 system-ui,-apple-system,sans-serif;cursor:pointer}'
+'.p3-flag[aria-pressed=true]{background:#7c3aed;color:#fff}'
+'.card-tags{align-items:center}'
+'.p3-flt{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 12px}'
+'.p3-flt button{min-height:40px;padding:6px 14px;border:2px solid #7c3aed;border-radius:999px;background:#fff;color:#6d28d9;font:700 13px/1.1 system-ui,-apple-system,sans-serif;cursor:pointer}'
+'.p3-flt button[aria-pressed=true]{background:#7c3aed;color:#fff}'
+'.p3-flt span{font-size:.85rem;color:var(--ink-2,#555)}'
+'.p3-tm{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:6px 0 10px}'
+'.p3-tm .p3-len{display:inline-flex;border:2px solid #0E8F9B;border-radius:10px;overflow:hidden}'
+'.p3-tm .p3-len button{min-height:44px;padding:6px 14px;border:0;background:#fff;color:#0b6f79;font:700 13px/1 system-ui,-apple-system,sans-serif;cursor:pointer}'
+'.p3-tm .p3-len button[aria-pressed=true]{background:#0E8F9B;color:#fff}'
+'.p3-tm .timer-display{min-width:70px}'
+'.p3-wk{margin:0 0 16px;padding:14px;border:2px solid #7c3aed;border-radius:12px;background:#F3EDFE}'
+'.p3-wk h3{margin:0 0 4px;font-size:1.1rem;color:#5b21b6}.p3-wk .p3-sub{margin:0 0 10px;font-size:.88rem;color:#4c3a7a}'
+'.p3-bar{display:flex;align-items:center;gap:8px;margin:5px 0;font-size:.88rem}.p3-bar .p3-bl{flex:0 0 132px;font-weight:700;color:#33224f}'
+'.p3-bar .p3-bt{flex:1;height:14px;border-radius:7px;background:#ddd3f2;overflow:hidden}.p3-bar .p3-bf{height:100%;border-radius:7px}'
+'.p3-bar .p3-bv{flex:0 0 40px;text-align:right;font-variant-numeric:tabular-nums;font-weight:700}'
+'.p3-nx{margin:12px 0 0;padding:12px;border:2px solid #0E8F9B;border-radius:12px;background:#E3F5F6;color:#123b40}'
+'.p3-nx b{display:block;font-size:1rem;margin-bottom:4px}.p3-nx button{margin-top:8px}'
+'.p3-h4{margin:12px 0 4px;font-size:.78rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#5b21b6}'
+'@media (prefers-color-scheme:dark){.p3-flag,.p3-flt button{background:#2a221a;color:#c9b2ff}.p3-flag[aria-pressed=true],.p3-flt button[aria-pressed=true]{background:#7c3aed;color:#fff}.p3-tm .p3-len button{background:#1b2a2b;color:#8fe0e8}.p3-tm .p3-len button[aria-pressed=true]{background:#0E8F9B;color:#fff}.p3-wk{background:#2b2142;border-color:#8b5cf6}.p3-wk h3,.p3-h4{color:#d4c2ff}.p3-wk .p3-sub{color:#cdbfe8}.p3-bar .p3-bl{color:#eadfff}.p3-bar .p3-bt{background:#44366a}.p3-nx{background:#10393d;color:#d7eef0}}';
var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

/* station count text */
(function(){
  var n = STATIONS.length;
  document.querySelectorAll(".intro p").forEach(function(p){
    if(/^Thirty practice stations/.test(p.textContent)){
      var w = ["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten"];
      p.innerHTML = p.innerHTML.replace(/^Thirty practice stations/, n + " practice stations");
    }
  });
})();

/* flag filter bar */
var list = document.getElementById("station-list");
var bar = document.createElement("div"); bar.className = "p3-flt";
bar.innerHTML = '<button type="button" id="p3FlagOnly" aria-pressed="false">Flagged for review</button><span id="p3FlagCount"></span>';
if(list) list.parentNode.insertBefore(bar, list);
var note = document.createElement("p"); note.className = "empty-note hidden"; note.id = "p3FlagEmpty"; note.textContent = "No stations flagged yet. Tap Flag on a station card to mark it for review.";
if(list) list.parentNode.insertBefore(note, list);
function saveFlags(){ lsSet(FK, JSON.stringify(flags)); }
function applyFlagView(){
  var cnt = document.getElementById("p3FlagCount"), btn = document.getElementById("p3FlagOnly");
  if(cnt) cnt.textContent = flags.length + " flagged";
  if(btn) btn.setAttribute("aria-pressed", flagOnly ? "true" : "false");
  var shown = 0, any = 0;
  document.querySelectorAll("#station-list .card").forEach(function(c){
    var t = c.querySelector("[data-tstart]"); var id = t && t.getAttribute("data-tstart");
    var f = flags.indexOf(id) >= 0;
    var fb = c.querySelector(".p3-flag"); if(fb) fb.setAttribute("aria-pressed", f ? "true" : "false");
    any++;
    var hide = flagOnly && !f;
    c.style.display = hide ? "none" : "";
    if(!hide) shown++;
  });
  note.classList.toggle("hidden", !(flagOnly && shown === 0 && flags.length === 0));
}
document.getElementById("p3FlagOnly").addEventListener("click", function(){ flagOnly = !flagOnly; applyFlagView(); });

/* timer */
function fmt(sec){ var m = Math.floor(Math.abs(sec)/60), s = Math.abs(sec)%60; return (sec<0?"-":"")+m+":"+(s<10?"0":"")+s; }
var timers = {};
function augment(card){
  if(card.getAttribute("data-p3b")) return;
  var t = card.querySelector("[data-tstart]"); if(!t) return;
  var id = t.getAttribute("data-tstart"); card.setAttribute("data-p3b","1");
  /* flag button */
  var tags = card.querySelector(".card-tags");
  if(tags){
    var fb = document.createElement("button"); fb.type = "button"; fb.className = "p3-flag"; fb.setAttribute("aria-pressed","false"); fb.textContent = "\u2691 Flag";
    fb.addEventListener("click", function(e){ e.stopPropagation(); var i = flags.indexOf(id); if(i >= 0) flags.splice(i,1); else flags.push(id); saveFlags(); applyFlagView(); });
    tags.appendChild(fb);
  }
  /* 7 or 10 minute timer replaces the fixed one */
  var row = t.closest(".timer-row"); if(!row) return;
  var len = +lsGet(TK) === 7 ? 7 : 10;
  var box = document.createElement("div"); box.className = "p3-tm";
  box.innerHTML = '<div class="p3-len" role="group" aria-label="Station length"><button type="button" data-l="7" aria-pressed="false">7 min</button><button type="button" data-l="10" aria-pressed="false">10 min</button></div>'
    +'<span class="timer-display">'+len+':00</span><button type="button" class="btn small" data-go>Start</button><button type="button" class="btn ghost small" data-rs>Reset</button>';
  row.style.display = "none"; row.parentNode.insertBefore(box, row.nextSibling);
  var disp = box.querySelector(".timer-display"), go = box.querySelector("[data-go]");
  function sync(){ box.querySelectorAll("[data-l]").forEach(function(b){ b.setAttribute("aria-pressed", +b.getAttribute("data-l") === len ? "true" : "false"); }); }
  function reset(){ if(timers[id]) clearInterval(timers[id]); timers[id] = null; disp.textContent = len+":00"; disp.classList.remove("overtime"); go.disabled = false; }
  sync();
  box.addEventListener("click", function(e){
    var b = e.target.closest("button"); if(!b) return;
    if(b.hasAttribute("data-l")){ len = +b.getAttribute("data-l"); lsSet(TK, String(len)); sync(); reset(); }
    else if(b.hasAttribute("data-rs")){ reset(); }
    else if(b.hasAttribute("data-go")){
      reset(); var left = len*60; go.disabled = true; disp.textContent = fmt(left);
      timers[id] = setInterval(function(){ left--; disp.textContent = fmt(left); disp.classList.toggle("overtime", left < 0); if(left <= -60){ clearInterval(timers[id]); timers[id] = null; go.disabled = false; } }, 1000);
    }
  });
}
function augAll(){ document.querySelectorAll("#station-list .card").forEach(augment); applyFlagView(); }
if(list && window.MutationObserver) new MutationObserver(function(){ augAll(); }).observe(list, {childList:true});
augAll();

/* tracker: weakest areas and next station */
var panel = document.getElementById("panel-tracker");
var wk = document.createElement("div"); wk.id = "p3-wk"; wk.className = "p3-wk";
if(panel){ var head = panel.querySelector(".panel-head"); head.parentNode.insertBefore(wk, head.nextSibling); }
function colour(p){ return p >= 75 ? "#1F8A5B" : (p >= 50 ? "#D9791A" : "#C0262D"); }
function barRow(label, p){ return '<div class="p3-bar"><span class="p3-bl">'+escH(label)+'</span><span class="p3-bt"><span class="p3-bf" style="display:block;width:'+p+'%;background:'+colour(p)+'"></span></span><span class="p3-bv">'+p+'%</span></div>'; }
function renderWeak(){
  var all = jget(SK, {}), skill = {}, area = {}, last = [];
  Object.keys(all).forEach(function(id){
    var s = byId(id), a = all[id]; if(!s || !a || !a.length) return;
    var r = a[a.length-1]; last.push({ s:s, pct:r.pct });
    (r.d || []).forEach(function(v,i){ if(v < 0 || !s.marks[i]) return; var n = s.marks[i][0]; (skill[n] = skill[n] || []).push(v/2*100); });
    (area[s.domain] = area[s.domain] || []).push(r.pct);
  });
  function avg(a){ return Math.round(a.reduce(function(x,y){ return x+y; },0)/a.length); }
  var h = '<h3>Your weakest areas</h3>';
  if(!last.length){
    wk.innerHTML = h + '<p class="p3-sub">Nothing to show yet. Open a station in the Station Bank, mark yourself after it and tap Save this score. Your weakest skills and topics will appear here, with a suggested next station.</p>';
    return;
  }
  var sk = Object.keys(skill).map(function(n){ return [n, avg(skill[n])]; }).sort(function(a,b){ return a[1]-b[1]; });
  var ar = Object.keys(area).map(function(n){ return [n, avg(area[n])]; }).sort(function(a,b){ return a[1]-b[1]; });
  last.sort(function(a,b){ return a.pct-b.pct; });
  h += '<p class="p3-sub">Based on your latest saved self-score for '+last.length+' of '+STATIONS.length+' stations. Lowest first. Saved on this device only.</p>';
  h += '<div class="p3-h4">Skills (mark-scheme domains)</div>' + sk.map(function(x){ return barRow(x[0], x[1]); }).join("");
  h += '<div class="p3-h4">Topic areas</div>' + ar.slice(0,6).map(function(x){ return barRow(x[0], x[1]); }).join("");
  h += '<div class="p3-h4">Lowest-scoring stations</div>' + last.slice(0,3).map(function(x){ return barRow(x.s.title.split(" \u2014 ")[0], x.pct); }).join("");
  /* next station: lowest last score under 75, else first not yet scored (flagged first) */
  var done = {}; last.forEach(function(x){ done[x.s.id] = 1; });
  var next = null, why = "";
  if(last[0].pct < 75){ next = last[0].s; why = "Your lowest score so far ("+last[0].pct+"%). Repeat it and check the pitfalls first."; }
  else {
    var cand = STATIONS.filter(function(s){ return !done[s.id]; });
    var fl = cand.filter(function(s){ return flags.indexOf(s.id) >= 0; });
    next = (fl[0] || cand[0]) || last[0].s;
    why = fl[0] ? "You flagged this one for review and have not scored it yet." : (cand[0] ? "You have not scored this station yet." : "All stations scored 75% or more. Repeat your lowest.");
  }
  h += '<div class="p3-nx"><b>Suggested next station</b>'+escH(next.title)+'<br><span>'+escH(why)+'</span><br><button type="button" class="btn small" data-next="'+escH(next.id)+'">Go to this station</button></div>';
  wk.innerHTML = h;
  wk.querySelector("[data-next]").addEventListener("click", function(){
    var s = byId(this.getAttribute("data-next"));
    var q = document.getElementById("station-search"); q.value = s.title; q.dispatchEvent(new Event("input",{bubbles:true}));
    flagOnly = false; applyFlagView();
    document.getElementById("tab-stations").click();
    setTimeout(function(){ var c = document.querySelector("#station-list .card"); if(c){ var tg = c.querySelector(".card-toggle"); if(tg && tg.getAttribute("aria-expanded") !== "true") tg.click(); c.scrollIntoView({behavior:"smooth", block:"start"}); } }, 250);
  });
}
var tb = document.getElementById("tab-tracker"); if(tb) tb.addEventListener("click", renderWeak);
renderWeak();
})();
