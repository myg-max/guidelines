/* Part 3 OSCE additions, phase 1: glowing Tips button, self-score after each station, common pitfalls per station. */
(function(){
var PIT = {"pe": ["Treating a first reading of 160/110 mmHg or more as a one-off: repeat it by manual measurement and start treatment without waiting for paperwork.", "Forgetting magnesium sulfate and careful fluid balance, or naming one without the reason (seizure prevention; pulmonary oedema risk).", "Talking only about the mother: no mention of steroids, CTG, growth scan or alerting the neonatal team.", "Agreeing too easily when she asks to go home, instead of explaining why discharge is unsafe today.", "Stopping at birth: pre-eclampsia can worsen after delivery, so BP review and follow-up still matter."], "gdm": ["Quoting thresholds from memory with the wrong numbers: know the NICE NG3 diagnostic values and all three glucose targets.", "Letting her blame herself go unanswered; say clearly that it is not her fault.", "Promising she can avoid tablets or insulin; describe a stepwise plan instead.", "Leaving out the postnatal fasting glucose test and the yearly diabetes test.", "Lecturing about diet rather than agreeing a plan she can follow."], "rfm": ["Relying on a hand-held Doppler or Pinard to reassure her; it does not exclude compromise.", "Sending her home on a normal CTG alone when scan criteria apply (persisting RFM, risk factors, or no scan in 2 weeks), or without a review of causes and clear return advice.", "Making her feel she wasted your time by coming in.", "Skipping the risk review: growth, blood pressure, diabetes, smoking and BMI.", "Ending without safety-netting: same-day return for any further reduction, and written information."], "shoulder": ["Pulling harder or using fundal pressure; fundal pressure is contraindicated.", "Forgetting to call for help and note the time before starting manoeuvres.", "Reciting the manoeuvres out of order or without saying what each one does.", "Treating episiotomy as the release: it only gives access for internal manoeuvres.", "Forgetting what comes after: postpartum haemorrhage risk, neonatal injury check, documentation and a debrief for the parents."], "cord": ["Removing your hand: the presenting part stays elevated until the baby is born.", "Handling the cord more than necessary, which can cause vasospasm.", "Missing the simple measures: position change, stop oxytocin, consider tocolysis, bladder filling if theatre is delayed.", "Working in silence; keep explaining to the woman during the emergency.", "Forgetting the exception: fully dilated with imminent birth may make vaginal birth quicker."], "ctg": ["Calling the overall category before classifying each feature; examiners mark the working.", "Missing contractions (tachysystole) and the maternal pulse as reversible causes.", "Starting clever interventions before stopping the oxytocin.", "Using fetal blood sampling to delay delivery when the trace is pathological and the picture is already clear.", "Not escalating at once to the consultant, anaesthetist and neonatal team, or not explaining and consenting."], "pph": ["Working through the steps one at a time; resuscitation, drugs and looking for the cause run together.", "Giving ergometrine to a hypertensive woman or carboprost to an asthmatic woman.", "Estimating blood loss by eye instead of measuring it.", "Forgetting tranexamic acid, or giving it late.", "Waiting too long before theatre and surgical options in a woman who is still bleeding."], "oasi": ["Starting with technique before acknowledging the injury and her distress.", "Giving a vague account of the tear; explain the sphincter injury in plain words.", "Leaving out the postnatal package: antibiotics, laxatives, physiotherapy and follow-up at 6 to 12 weeks.", "Promising a caesarean next time, or ruling one out; offer a consultant-led discussion.", "Not telling her to report incontinence symptoms early."], "ectopic": ["Starting with a long explanation while she is shocked; resuscitate and alert the team in parallel.", "Suggesting methotrexate in an unstable woman.", "Consenting only for bleeding; include bowel, bladder and vessel injury, conversion to open surgery, and the tube decision.", "Giving anti-D below 12 weeks, which NG126 does not offer, or forgetting the early pregnancy assessment advice for future pregnancies.", "Ignoring her grief: she has lost a pregnancy as well as faced a life-threatening emergency."], "miscarriage": ["Steering her to one option; present expectant, medical and surgical care even-handedly.", "Using cold or technical language instead of the word miscarriage, said kindly.", "Recommending home medical management without asking about support at home.", "Forgetting the pregnancy test at 3 weeks to confirm completion.", "Rushing her to decide; she can take time, and you should document her choice."], "pmb": ["Treating a normal cervical screening result as a reason not to investigate symptoms.", "Reassuring too early that it is probably atrophy.", "Missing tamoxifen use, HRT and Lynch syndrome in the history.", "Forgetting that bleeding which continues after a normal scan still needs hysteroscopy.", "Not naming the urgent suspected cancer pathway or giving her written information and a contact."], "hmb": ["Starting with treatments before asking what matters to her and what worries her about hormones.", "Ignoring the anaemia; treat it and explain that it accounts for her tiredness.", "Not offering the LNG-IUS first, or presenting the alternatives as if one had to be tried before another.", "Pushing the LNG-IUS after she has declined it; respect her choice and offer good non-hormonal options.", "Not telling her the LNG-IUS needs at least 6 cycles before she judges it."], "fertility": ["Taking a history from her only; the male partner's history and semen analysis carry half the marks.", "Mixing up the timing of the day-21 progesterone; link it to her cycle length.", "Ordering a blanket panel of tests instead of targeted ones.", "Treating IVF as the first step, or promising success.", "Forgetting folic acid, lifestyle advice and the emotional toll of waiting."], "sui": ["Offering surgery before at least 3 months of supervised pelvic floor training.", "Giving mesh consent that skips long-term pain, exposure, the fact that removal may be incomplete, and registry recording.", "Offering duloxetine as an easy alternative.", "Forgetting weight loss and constipation or cough as treatable contributors.", "Not asking what she hopes surgery will do for her."], "aph": ["Performing a digital vaginal examination when praevia is already known.", "Sending her home after a stable bleed; explain the risk of a heavier second bleed.", "Forgetting anti-D and a Kleihauer test for a RhD-negative woman.", "Consenting for caesarean without mentioning possible hysterectomy over a previous scar.", "Giving orders instead of explaining why admission is safer."], "sepsis": ["Naming sepsis without delivering all six actions within the hour.", "Giving antibiotics without checking allergies.", "Leaving out the neonatal team and the fetal picture; maternal sepsis affects the baby.", "Watching and waiting when chorioamnionitis is confirmed; delivery is part of source control.", "Missing a lactate of 4 or more or persistent hypotension as a trigger for critical care."], "vbac": ["Quoting the success and rupture figures wrongly, or only one of them.", "Presenting repeat caesarean as risk-free.", "Forgetting the contraindications, such as classical scar and previous uterine rupture.", "Leaving out continuous fetal monitoring and consultant-led care for labour.", "Letting her mother's views decide; the decision is hers."], "breech": ["Mixing up the ECV timing for first and later pregnancies.", "Giving risks vaguely; quote about 50% success and a small chance of emergency caesarean.", "Forgetting anti-D after ECV for a RhD-negative woman.", "Presenting caesarean or vaginal breech birth as the only choice without the factors that affect suitability.", "Skipping the CTG before and after the procedure."], "twins": ["Not stating the chorionicity first; everything else follows from it.", "Giving one birth timing for all twins; DCDA, MCDA and MCMA differ.", "Describing TTTS without the donor and recipient signs.", "Forgetting that the mode of birth depends on the presentation of the first twin.", "Leaving out the symptoms that need an immediate call."], "fgr": ["Calling it small but healthy; the slowed growth and Doppler changes matter.", "Suggesting a medicine that reverses FGR; surveillance and the timing of birth are the management.", "Skipping umbilical artery Doppler as the first surveillance test.", "Missing smoking as a modifiable cause.", "Using several growth standards for one baby; plot on one consistent local standard."], "cholestasis": ["Claiming ursodeoxycholic acid prevents stillbirth; it helps itch but does not do that.", "Missing the classic history: palms and soles, worse at night, no rash.", "Not stratifying by the peak bile acid level and linking it to the timing of birth.", "Ignoring fetal movement advice.", "Leaving out postnatal LFT checks, recurrence and the effect of oestrogen-containing contraception."], "preterm": ["Giving antibiotics for preterm labour with intact membranes and no sign of infection.", "Forgetting that nifedipine buys time for steroids and transfer; it does not stop labour.", "Missing magnesium sulfate for neuroprotection and its gestation thresholds.", "Leaving the woman at a unit with no suitable cot; arrange in-utero transfer early.", "Repeated digital examinations instead of speculum assessment."], "collapse": ["Using a tilt instead of manual uterine displacement during CPR.", "Delaying the decision to deliver; start the caesarean at 4 minutes with no return of circulation.", "Saying the caesarean is to save the baby, not to help resuscitate the mother.", "Giving only a generic ALS answer without the obstetric causes: embolism, eclampsia, haemorrhage, high spinal.", "Moving the woman to theatre instead of bringing the equipment to her."], "epilepsy": ["Advising her to stop lamotrigine; uncontrolled seizures are the bigger risk.", "Suggesting folic acid 400 micrograms when 5 mg is needed.", "Missing that lamotrigine levels fall in pregnancy and the dose needs review after birth.", "Leaving out practical safety at home: bathing, changing the baby at floor level, sleep.", "Reinforcing her fear that her baby will be taken away; correct it directly."], "t1dm": ["Treating the care as hospital-led; she is an expert and a partner.", "Mixing up birth timing for pre-existing diabetes and for gestational diabetes.", "Forgetting aspirin, 5 mg folic acid and the retinal screening schedule.", "Missing the offer of continuous glucose monitoring.", "Leaving out ketone testing when unwell and the fall in insulin needs after birth."], "accreta": ["Explaining the operation without saying why the placenta is left in place.", "Consenting for bleeding only; name hysterectomy, transfusion, bladder injury and intensive care.", "Assuming her family is complete without asking.", "Forgetting to ask about objections to blood transfusion before the day.", "Planning delivery outside a specialist centre, or leaving out the multidisciplinary team."], "recurrentmisc": ["Ordering inherited thrombophilia tests as routine.", "Forgetting the second antiphospholipid test 12 weeks later.", "Giving false hope or hopelessness; be honest that many couples have no cause found but most go on to have a baby.", "Forgetting that supportive care in the next pregnancy is evidence based.", "Leaving out her partner's questions and the couple's grief."], "molar": ["Using terms she cannot follow; explain a molar pregnancy in plain words and say it was not her fault.", "Missing the registration with the trophoblastic screening centre.", "Giving the follow-up rule without the reason, such as why she should not conceive during it.", "Frightening her about chemotherapy without saying it is highly curable.", "Not telling her to inform the screening centre about any future pregnancy."], "torsion": ["Waiting for imaging certainty; present Doppler flow does not exclude torsion.", "Making her wait for analgesia while you take a long history.", "Planning removal of the ovary for a dark-looking ovary when untwisting and conserving it is the aim.", "Consenting without cystectomy and the possibility of staged surgery.", "Letting the surgery slip to the next day."], "psychosis": ["Treating it as ordinary tiredness or postnatal low mood.", "Challenging the delusions head-on.", "Leaving her alone with the baby before assessment.", "Forgetting to ask about previous bipolar disorder or psychosis and family history.", "Separating mother and baby by default when a mother and baby unit is the aim."], "vte": ["Treating risk assessment as a one-off at booking; repeat it on admission and after birth.", "Not knowing the BMI threshold or the weight-based dosing bands.", "Dismissing her fear of injections instead of explaining that LMWH does not cross the placenta.", "Missing the extra risk when she is admitted with hyperemesis or is immobile.", "Forgetting to plan the pause around labour, epidural or caesarean and the restart afterwards."], "pprom": ["Doing a digital vaginal examination.", "Giving co-amoxiclav for prophylaxis.", "Delivering immediately without considering expectant management to 37 weeks if all is well.", "Forgetting the infection watch: temperature, pulse, CRP and CTG.", "Leaving out steroids, magnesium sulfate thresholds and the neonatal team."]};
var LSK = "mrcogP3Self.v1", TIPK = "mrcogP3TipDone2";
function lsGet(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
function lsSet(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
function loadAll(){ try{ var o = JSON.parse(lsGet(LSK) || "{}"); return o && typeof o === "object" ? o : {}; }catch(e){ return {}; } }
function saveAll(o){ lsSet(LSK, JSON.stringify(o)); }
function escH(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

/* ---------- styles ---------- */
var css = ''
+'.p3-tipb{display:flex;width:100%;box-sizing:border-box;align-items:center;justify-content:center;gap:9px;margin:0;padding:10px 14px;min-height:44px;background:linear-gradient(90deg,#D97706,#EA580C,#D97706);border:0;border-bottom:2px solid #9A3412;border-radius:0;font:800 14px/1.25 system-ui,-apple-system,sans-serif;color:#fff;text-shadow:0 1px 1px rgba(124,45,18,.55);cursor:pointer;text-align:left;animation:p3glow 1.5s ease-in-out infinite}'
+'.p3-tipn{flex:none;width:22px;height:22px;filter:drop-shadow(0 0 5px rgba(255,255,255,.95));animation:p3blink 1.1s ease-in-out infinite}.p3-tipt{flex:1 1 auto;min-width:0}'
+'.p3-tipc{font-size:13px}'
+'.p3-tipp{margin:8px 10px 6px;padding:12px 14px;background:#FFF7ED;border:1.5px solid #FDBA74;border-radius:12px;font-size:14px;line-height:1.55;color:#7c2d12}.p3-tipp[hidden]{display:none}'
+'.p3-tipp ul{margin:6px 0 0;padding-left:20px}'
+'.p3-tipok{display:block;margin:12px 0 0;padding:10px 20px;min-height:44px;border:0;border-radius:10px;background:#EA580C;color:#fff;font:700 14px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer}'
+'@keyframes p3glow{0%,100%{box-shadow:0 0 6px 0 rgba(251,146,60,.6),0 4px 14px rgba(234,88,12,.45);filter:brightness(1)}50%{box-shadow:0 0 22px 6px rgba(251,191,36,.95),0 4px 26px rgba(234,88,12,.8);filter:brightness(1.12)}}@keyframes p3blink{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.15;transform:scale(.8)}}'
+'@media (prefers-reduced-motion:reduce){.p3-tipb{animation:none}.p3-tipn{animation:none}.p3-tipb{box-shadow:0 0 18px 5px rgba(251,191,36,.9)}}'
+'@media (prefers-color-scheme:dark){.p3-tipp{background:#3a2412;border-color:#9a5a1e;color:#fde3c4}}'
/* pitfalls */
+'.p3-pit{margin:0 0 4px;padding:10px 14px 10px 12px;background:#FDECEA;border:1.5px solid #E8A29B;border-left:6px solid #C0262D;border-radius:10px}'
+'.p3-pit ul{margin:0;padding-left:20px}.p3-pit li{margin-bottom:6px;color:#5a1512}.p3-pit li::marker{color:#C0262D}'
+'@media (prefers-color-scheme:dark){.p3-pit{background:#3a1816;border-color:#8a3a35}.p3-pit li{color:#f7d4d0}}'
/* self score */
+'.p3-ss{margin:6px 0 12px;padding:12px;border:2px solid #0E8F9B;border-radius:12px;background:#E3F5F6}'
+'.p3-ss h5{margin:0 0 4px;font-size:1rem;color:#0b6f79}'
+'.p3-ss .p3-sub{margin:0 0 10px;font-size:.88rem;color:#2c4a4d}'
+'.p3-dom{margin:0 0 10px;padding:8px 10px;background:#fff;border:1px solid #b8dde0;border-radius:10px}'
+'.p3-dn{font-weight:700;font-size:.92rem;color:#0b6f79;margin-bottom:2px}'
+'.p3-dd{font-size:.86rem;line-height:1.4;color:#33423f;margin-bottom:7px}'
+'.p3-seg{display:flex;gap:6px}'
+'.p3-seg button{flex:1;min-height:44px;border:2px solid;border-radius:10px;font:700 13px/1.15 system-ui,-apple-system,sans-serif;cursor:pointer;background:#fff}'
+'.p3-seg .m0{border-color:#C0262D;color:#C0262D}.p3-seg .m1{border-color:#D9791A;color:#9a5b00}.p3-seg .m2{border-color:#1F8A5B;color:#1c6b34}'
+'.p3-seg .m0[aria-pressed=true]{background:#C0262D;color:#fff}.p3-seg .m1[aria-pressed=true]{background:#D9791A;color:#fff}.p3-seg .m2[aria-pressed=true]{background:#1F8A5B;color:#fff}'
+'.p3-res{margin-top:6px;padding:10px 12px;border-radius:10px;border:2px solid #64748b;background:#fff;font-size:.93rem;line-height:1.45}'
+'.p3-res b.p3-big{font-size:1.5rem;display:block}'
+'.p3-res.hi{border-color:#1F8A5B;background:#E4F5EC}.p3-res.mid{border-color:#D9791A;background:#FCEBD6}.p3-res.lo{border-color:#C0262D;background:#FDE6E4}'
+'.p3-res button{margin-top:8px}'
+'.p3-chip{display:inline-block;margin-left:6px;padding:2px 9px;border-radius:999px;font-size:.74rem;font-weight:800;color:#fff;background:#64748b;vertical-align:middle}'
+'.p3-chip.hi{background:#1F8A5B}.p3-chip.mid{background:#D9791A}.p3-chip.lo{background:#C0262D}'
+'@media (prefers-color-scheme:dark){.p3-ss{background:#10393d;border-color:#2aa3ae}.p3-ss h5{color:#8fe0e8}.p3-ss .p3-sub{color:#b9d9dc}.p3-dom{background:#1b2a2b;border-color:#2c5a5e}.p3-dn{color:#8fe0e8}.p3-dd{color:#d3e2e0}.p3-seg button{background:#1b2a2b}.p3-seg .m0{color:#ff8d92}.p3-seg .m1{color:#ffc27a}.p3-seg .m2{color:#7fe0b0}.p3-res{background:#1b2a2b;color:#eee}.p3-res.hi{background:#12362a}.p3-res.mid{background:#3b2a12}.p3-res.lo{background:#3d1a1a}}';
var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

/* ---------- Tips button (top of the app) ---------- */
(function(){
  if(lsGet(TIPK) === "1") return;
  var wrapEl = document.querySelector(".wrap");
  if(!wrapEl) return;
  var box = document.createElement("div");
  box.innerHTML = '<button type="button" id="p3TipB" class="p3-tipb" aria-expanded="false" aria-controls="p3TipP"><svg class="p3-tipn" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path fill="#fff" d="M12 1.5l2.9 6.6 7.1.7-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 8.8l7.1-.7z"/></svg><span class="p3-tipt">New: self-score, pitfalls and full-text search. Tap to read</span><span class="p3-tipc" aria-hidden="true">\u25BE</span></button>'
   +'<div id="p3TipP" class="p3-tipp" hidden><b>New in the station bank:</b><ul>'
   +'<li><b>Mark yourself</b> after each station: rate every mark-scheme domain as Pass, Borderline or Fail and see your percentage and weakest domain.</li>'
   +'<li><b>Common pitfalls</b> are listed for every station, so you can check what loses marks before you start.</li>'
   +'<li><b>The mark-scheme points are not an official RCOG mark scheme.</b> They are our own study checklist built from the cited guidelines. RCOG publishes none; the five domains are the official ones.</li>'
   +'<li><b>Search</b> also looks inside the station text (instructions, tasks, mark points, model approach and tips), not just titles.</li>'
   +'<li>Your scores are saved only on this device.</li></ul>'
   +'<button type="button" id="p3TipOk" class="p3-tipok">Got it</button></div>';
  box.id = "p3TipBox"; wrapEl.parentNode.insertBefore(box, wrapEl);
  document.getElementById("p3TipB").addEventListener("click", function(){
    lsSet(TIPK,"1");
    var b = document.getElementById("p3TipB"), p = document.getElementById("p3TipP");
    if(b) b.remove(); if(p) p.hidden = false;
  });
  document.getElementById("p3TipOk").addEventListener("click", function(){
    var p = document.getElementById("p3TipP"); if(p) p.remove();
    if(box && box.parentNode) box.parentNode.removeChild(box);
  });
})();

/* ---------- station card additions ---------- */
var LABELS = ["Fail","Borderline","Pass"];
function band(pct){ return pct >= 75 ? ["hi","Strong"] : (pct >= 50 ? ["mid","Borderline: revisit the pitfalls above"] : ["lo","Needs more work: revisit the model approach"]); }
function lastRec(all, id){ var a = all[id]; return a && a.length ? a[a.length-1] : null; }
function chipHtml(rec){ if(!rec) return ""; var b = band(rec.pct)[0]; return '<span class="p3-chip '+b+'">Last self-score '+rec.pct+'%</span>'; }
function evaluate(s, vals){
  var tot = 0, max = s.marks.length * 2, weak = [], min = 3;
  vals.forEach(function(v){ tot += v; if(v < min) min = v; });
  vals.forEach(function(v,i){ if(v === min && min < 2) weak.push(s.marks[i][0]); });
  return { pct: max ? Math.round(tot / max * 100) : 0, tot: tot, max: max, weak: weak };
}
function augmentCard(card){
  if(card.getAttribute("data-p3")) return;
  var t = card.querySelector("[data-tstart]"); if(!t) return;
  var id = t.getAttribute("data-tstart"), s = null;
  for(var i=0;i<STATIONS.length;i++){ if(STATIONS[i].id === id){ s = STATIONS[i]; break; } }
  if(!s) return;
  card.setAttribute("data-p3","1");
  var body = card.querySelector(".card-body"), all = loadAll();
  /* pitfalls: before Examiner tips */
  var heads = body.querySelectorAll("h4"), tipsH = null;
  for(var h=0; h<heads.length; h++){ if(/Examiner tips/.test(heads[h].textContent)){ tipsH = heads[h]; break; } }
  var pit = PIT[id];
  if(pit && tipsH){
    var ph = document.createElement("h4"); ph.textContent = "Common pitfalls";
    var pd = document.createElement("div"); pd.className = "p3-pit";
    pd.innerHTML = "<ul>"+pit.map(function(x){ return "<li>"+escH(x)+"</li>"; }).join("")+"</ul>";
    body.insertBefore(ph, tipsH); body.insertBefore(pd, tipsH);
  }
  /* self score: before the practice timer heading */
  var timerH = null;
  for(var k=0; k<heads.length; k++){ if(/Practice timer/.test(heads[k].textContent)){ timerH = heads[k]; break; } }
  var vals = s.marks.map(function(){ return -1; });
  var wrap = document.createElement("div"); wrap.className = "p3-ss";
  wrap.innerHTML = '<h5>Mark yourself after the station</h5><p class="p3-sub">Be honest. For each domain, choose how well you covered the mark-scheme points above. This is your own estimate, not an official mark. The mark-scheme points are our own study checklist, not a formal or official RCOG mark scheme.</p>'
    + s.marks.map(function(m,i){
        return '<div class="p3-dom" data-d="'+i+'"><div class="p3-dn">'+escH(m[0])+'</div><div class="p3-dd">'+escH(m[1])+'</div>'
          +'<div class="p3-seg" role="group" aria-label="'+escH(m[0])+'">'
          + LABELS.map(function(l,j){ return '<button type="button" class="m'+j+'" data-v="'+j+'" aria-pressed="false">'+l+'</button>'; }).join("")
          +'</div></div>';
      }).join("")
    + '<div class="p3-res" hidden></div>';
  var res = wrap.querySelector(".p3-res");
  var head = card.querySelector(".card-head h3");
  function setChip(rec){ var old = card.querySelector(".card-head .p3-chip"); if(old) old.remove(); if(rec && head) head.insertAdjacentHTML("beforeend", chipHtml(rec)); }
  setChip(lastRec(all, id));
  function refresh(){
    var done = vals.every(function(v){ return v >= 0; });
    if(!done){ res.hidden = true; return; }
    var e = evaluate(s, vals), b = band(e.pct);
    res.className = "p3-res "+b[0]; res.hidden = false;
    res.innerHTML = '<b class="p3-big">'+e.pct+'%</b>'+e.tot+' of '+e.max+' points. '+escH(b[1])+'.'
      + (e.weak.length ? '<br>Weakest: <b>'+escH(e.weak.join(", "))+'</b>.' : '<br>Every domain covered well.')
      + '<br><button type="button" class="btn small" data-save>Save this score</button> <button type="button" class="btn ghost small" data-clear>Clear</button><span data-msg style="margin-left:8px"></span>';
  }
  wrap.addEventListener("click", function(ev){
    var b = ev.target.closest && ev.target.closest("button"); if(!b) return;
    if(b.hasAttribute("data-v")){
      var dom = b.closest(".p3-dom"), di = +dom.getAttribute("data-d"), v = +b.getAttribute("data-v");
      vals[di] = v;
      dom.querySelectorAll("button").forEach(function(x){ x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      refresh();
    } else if(b.hasAttribute("data-save")){
      var e = evaluate(s, vals), a = loadAll(); (a[id] = a[id] || []).push({ t: Date.now(), pct: e.pct, d: vals.slice() });
      if(a[id].length > 20) a[id] = a[id].slice(-20);
      saveAll(a); setChip(lastRec(a, id));
      var m = res.querySelector("[data-msg]"); if(m) m.textContent = "Saved on this device.";
    } else if(b.hasAttribute("data-clear")){
      vals = vals.map(function(){ return -1; });
      wrap.querySelectorAll(".p3-seg button").forEach(function(x){ x.setAttribute("aria-pressed","false"); });
      res.hidden = true;
    }
  });
  if(timerH) body.insertBefore(wrap, timerH); else body.appendChild(wrap);
}
function augmentAll(){ document.querySelectorAll("#station-list .card").forEach(augmentCard); }
var lst = document.getElementById("station-list");
if(lst && window.MutationObserver){ new MutationObserver(function(){ augmentAll(); }).observe(lst, {childList:true}); }
augmentAll();
})();
