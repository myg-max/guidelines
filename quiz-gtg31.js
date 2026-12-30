/* GTG 31 (SGA and FGR) quick quiz + share card - pilot data.
   The five card points and all three answers are taken from the GTG 31 key points already published in the app. */
window.PILOT = {
  topic: {
    title: "Small-for-gestational-age fetus and FGR",
    sub: "RCOG Green-top Guideline No. 31 (2024)",
    badge: "GTG 31",
    url: "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/small-for-gestational-age-fetus-and-a-growth-restricted-fetus-investigation-and-care-green-top-guideline-no-31/"
  },
  keypoints: [
    { h: "SGA IS NOT FGR", t: "Below the 10th centile with normal growth velocity, Doppler, liquor and movements is SGA. FGR needs below the 3rd centile, or below the 10th with placental dysfunction." },
    { h: "ASPIRIN 150 MG AT NIGHT", t: "From 12+0 to 36+0 weeks where there is risk of pre-eclampsia or placental dysfunction. No LMWH and no sildenafil to treat growth disorders." },
    { h: "SYMPHYSIS-FUNDAL HEIGHT FROM 24 WEEKS", t: "Measure at every appointment, no more often than every 2 weeks, first by 28+6, plotted on a named chart. Palpation alone is not accurate enough." },
    { h: "UTERINE ARTERY DOPPLER AT 18+0 TO 23+6", t: "In high-risk women. Abnormal: scans from 24+0 to 28+6. Normal with normal biometry: scans from 32 weeks." },
    { h: "LATE FGR BIRTHS AT 37+0 TO 37+6", t: "Start from 37+0 and complete by 37+6. Caesarean for abnormal cCTG STV, ductus venosus changes or absent or reversed end-diastolic flow." }
  ],
  quiz: [
    {
      n: 1,
      stem: "A 34-year-old has an EFW on the 8th centile at 34 weeks. Growth velocity is normal, umbilical artery Doppler is normal, liquor and movements are normal. How should this be classified?",
      options: [
        { t: "FGR, so plan birth by 37 weeks", ok: false, why: "Nothing here shows placental dysfunction. FGR needs an EFW or AC below the 3rd centile, or below the 10th with abnormal uterine artery Doppler, umbilical artery AREDF or a raised umbilical artery PI." },
        { t: "SGA with normal surveillance, not FGR", ok: true, why: "Below the 10th centile with normal growth velocity, Doppler, liquor and movements is SGA by the Delphi definition. Keep 2-weekly surveillance rather than reclassifying it." },
        { t: "Early-onset FGR", ok: false, why: "Early FGR is before 32+0 weeks, and this fetus does not meet the FGR criteria at all." },
        { t: "FGR, because any EFW below the 10th centile is FGR", ok: false, why: "That is the definition the guideline deliberately moved away from. Below the 10th centile alone is SGA." },
        { t: "Uncertain, so repeat the scan in 6 weeks", ok: false, why: "Once a fetus is SGA, biometry is every 2 weeks. Measuring more often raises false-positive FGR diagnoses; waiting 6 weeks loses surveillance." }
      ],
      src: "GTG 31, definition (2024)"
    },
    {
      n: 2,
      stem: "A woman is at high risk of placental dysfunction. Which prevention does GTG 31 recommend?",
      options: [
        { t: "Aspirin 150 mg once daily at night, from 12+0 to 36+0 weeks", ok: true, why: "That is the Grade A recommendation: 150 mg at night from 12+0 to 36+0 to reduce SGA and FGR." },
        { t: "Aspirin 75 mg each morning from 12 weeks", ok: false, why: "The dose and the timing are both wrong: 150 mg, taken at night." },
        { t: "Low-molecular-weight heparin through pregnancy", ok: false, why: "GTG 31 advises against LMWH to prevent or treat fetal growth disorders." },
        { t: "Sildenafil from 20 weeks", ok: false, why: "PDE5 inhibitors should not be used to treat FGR outside trials." },
        { t: "No treatment, surveillance only", ok: false, why: "Aspirin is the recommended prevention where there is risk of pre-eclampsia or placental dysfunction." }
      ],
      src: "GTG 31, prevention (2024)"
    },
    {
      n: 3,
      stem: "At 36+4 a fetus has an EFW below the 3rd centile with a normal umbilical artery Doppler and a reassuring CTG. What does GTG 31 recommend about the timing of birth?",
      options: [
        { t: "Expectant management to 39+0 weeks", ok: false, why: "That timing belongs to SGA, not late FGR. Late FGR is delivered earlier." },
        { t: "Start birth from 37+0 and complete it by 37+6", ok: true, why: "Late FGR is delivered from 37+0 and completed by 37+6, on fetal wellbeing or maternal indication." },
        { t: "Caesarean today", ok: false, why: "Caesarean is for an abnormal cCTG STV, ductus venosus changes or absent or reversed end-diastolic flow, none of which are present." },
        { t: "Induction at 38+0 to 38+6", ok: false, why: "That is past the window: birth should be started from 37+0 and completed by 37+6." },
        { t: "Wait for spontaneous labour", ok: false, why: "Late FGR is an indication to plan birth, not to wait." }
      ],
      src: "GTG 31, late FGR timing (2024)"
    }
  ],
  card: {
    brand: "MY GUIDELINES",
    title: "Small-for-gestational-age fetus and FGR",
    sub: "Five decisions that change management",
    name: "Dr. Mostafa ElGendy · MRCOG",
    source: "RCOG Green-top Guideline No. 31 (2024)",
    qrLabel: "Scan to open My Guidelines",
    qr: "qr.svg"
  }
};


/* Fetal Medicine quick quiz + share card - pilot UI.
   Mounted by the app on the fetal medicine topic row. No network, no storage. */
(function () {
  'use strict';
  var D = window.PILOT || window.FM_PILOT;
  if (!D) return;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var state = { at: 0, answers: [], done: false };

  function reset() {
    state.at = 0;
    state.answers = [];
    state.done = false;
  }

  function optionHTML(q, i, chosen) {
    var o = q.options[i];
    var cls = 'fm-opt';
    if (chosen !== null && chosen !== undefined) {
      if (i === chosen) cls += o.ok ? ' is-right' : ' is-wrong';
      else if (o.ok) cls += ' is-answer';
    }
    var mark = '';
    if (chosen !== null && chosen !== undefined && i === chosen) mark = o.ok ? ' ✓' : ' ✕';
    return '<button type="button" class="' + cls + '" data-fm-opt="' + i + '"' +
      (chosen !== null && chosen !== undefined ? ' disabled' : '') + '>' +
      '<span class="fm-opt-k">' + 'ABCDE'[i] + '</span>' +
      '<span class="fm-opt-t">' + esc(o.t) + '</span>' +
      '<span class="fm-opt-m">' + mark + '</span></button>';
  }

  function questionHTML() {
    var q = D.quiz[state.at];
    var chosen = state.answers[state.at];
    var answered = chosen !== null && chosen !== undefined;
    var opts = q.options.map(function (_, i) { return optionHTML(q, i, chosen); }).join('');
    var feedback = '';
    if (answered) {
      var o = q.options[chosen];
      feedback = '<div class="fm-fb ' + (o.ok ? 'ok' : 'no') + '">' +
        '<b>' + (o.ok ? 'Correct' : 'Not the best answer') + '</b>' +
        '<p>' + esc(o.why) + '</p></div>';
      if (!o.ok) {
        var right = q.options.filter(function (x) { return x.ok; })[0];
        feedback += '<div class="fm-fb ok"><b>Why the answer is right</b><p>' + esc(right.why) + '</p></div>';
      }
    }
    var last = state.at === D.quiz.length - 1;
    var nav = answered ? '<div class="fm-nav"><button type="button" class="fm-primary" data-fm-next="1">' +
      (last ? 'See my score' : 'Next question') + '</button></div>' : '';
    return '<div class="fm-qbar"><b>Question ' + (state.at + 1) + ' of ' + D.quiz.length + '</b>' +
      '<span class="fm-src">' + esc(q.src) + '</span></div>' +
      '<p class="fm-stem">' + esc(q.stem) + '</p>' + opts + feedback + nav;
  }

  function scoreHTML() {
    var right = 0;
    state.answers.forEach(function (a, i) { if (D.quiz[i].options[a] && D.quiz[i].options[a].ok) right++; });
    var msg = right === D.quiz.length ? 'All three right. This topic is solid.' :
      right >= 2 ? 'Two out of three. Read the ones you missed and run it again.' :
      'Run through the key points, then try again.';
    var rows = D.quiz.map(function (q, i) {
      var a = state.answers[i];
      var ok = q.options[a] && q.options[a].ok;
      return '<li class="' + (ok ? 'ok' : 'no') + '"><b>' + (i + 1) + '. ' + (ok ? 'Correct' : 'Review') +
        '</b><span>' + esc(q.options.filter(function (x) { return x.ok; })[0].t) + '</span></li>';
    }).join('');
    return '<div class="fm-score"><div class="fm-score-n">' + right + ' / ' + D.quiz.length + '</div>' +
      '<p>' + esc(msg) + '</p><ul class="fm-score-list">' + rows + '</ul>' +
      '<div class="fm-nav"><button type="button" class="fm-primary" data-fm-reset="1">Try again</button></div></div>';
  }

  function quizPanelHTML() {
    return '<div class="fm-panel" data-fm-panel="quiz">' +
      '<div class="fm-panel-h"><h4>Quick quiz</h4><span class="fm-note">Three single-best-answer questions from this topic</span></div>' +
      '<div data-fm-quizbody>' + (state.done ? scoreHTML() : questionHTML()) + '</div></div>';
  }

  function cardPanelHTML() {
    return '<div class="fm-panel" data-fm-panel="card">' +
      '<div class="fm-panel-h"><h4>Share card</h4><span class="fm-note">A picture card with the five points, your name and the app code</span></div>' +
      '<img class="fm-cardimg" src="share-card.png" alt="Share card preview">' +
      '<p class="fm-note">Sharing exposes only this card. Nothing about your account or your progress is included.</p>' +
      '<div class="fm-nav"><button type="button" class="fm-primary" data-fm-share="1">Share this card</button></div></div>';
  }

  function shellHTML() {
    var kp = D.keypoints.map(function (k) {
      return '<li><span class="hd">' + esc(k.h) + ':</span> ' + esc(k.t) + '</li>';
    }).join('');
    return '<article class="card k-tog fm-topic">' +
      '<a class="r" href="' + esc(D.topic.url) + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="b">'+esc(D.topic.badge||'TOG')+'</span><span><span class="t"><b>' + esc(D.topic.title) + '</b></span>' +
      '<span class="s">' + esc(D.topic.sub) + '</span></span></a>' +
      '<div class="fm-actions">' +
      '<button type="button" data-fm-open="quiz">Quick quiz</button>' +
      '<button type="button" data-fm-open="card">Share card</button></div>' +
      '<details class="sum" id="fm-points"><summary>Key points</summary><div class="sw">' +
      '<ul class="fm-teaching">' + kp + '</ul></div></details>' +
      '<div data-fm-panels></div></article>';
  }

  function mount(host) {
    host.innerHTML = shellHTML();
    var panels = host.querySelector('[data-fm-panels]');
    var open = { quiz: false, card: false };
    function paint() {
      var html = '';
      if (open.quiz) html += quizPanelHTML();
      if (open.card) html += cardPanelHTML();
      panels.innerHTML = html;
      host.querySelectorAll('[data-fm-open]').forEach(function (b) {
        b.setAttribute('aria-expanded', String(!!open[b.dataset.fmOpen]));
        b.classList.toggle('is-open', !!open[b.dataset.fmOpen]);
      });
    }
    host.addEventListener('click', function (e) {
      var t = e.target.closest('button');
      if (!t) return;
      if (t.dataset.fmOpen) {
        var k = t.dataset.fmOpen;
        open[k] = !open[k];
        paint();
      } else if (t.dataset.fmOpt !== undefined) {
        state.answers[state.at] = Number(t.dataset.fmOpt);
        paint();
      } else if (t.dataset.fmNext) {
        if (state.at === D.quiz.length - 1) state.done = true;
        else state.at++;
        paint();
      } else if (t.dataset.fmReset) {
        reset();
        paint();
      }
    });
    paint();
  }

  window.FM_PILOT_UI = { mount: mount, reset: reset };
  window.PILOT_UI = window.FM_PILOT_UI;
})();


/* GTG 31 quiz pilot - mounts on the GTG 31 topic row. No network, no storage. */
(function () {
  'use strict';
  if (!window.PILOT) return;
  var HREF = 'green-top-guideline-no-31';
  var tries = 0, mounted = false;
  function injectCss() {
    if (document.getElementById('fm-pilot-css')) return;
    var s = document.createElement('style');
    s.id = 'fm-pilot-css';
    s.textContent = "/* Fetal Medicine quick quiz + share card - pilot styles.\n   Uses the app's existing card/sum classes; everything here is additive and prefixed fm-. */\n.fm-topic{background:#fff;border-radius:12px;box-shadow:0 1px 3px rgba(18,53,91,.14);overflow:hidden}\n.fm-topic a.r{display:flex;gap:8px;padding:13px 12px;text-decoration:none;color:inherit;border-left:4px solid #126374}\n.fm-topic a.r .b{font-size:11px;font-weight:800;color:#126374;letter-spacing:.02em;white-space:nowrap;flex:none}\n.fm-topic a.r .t{display:block;font-size:15px;line-height:1.3}\n.fm-topic a.r .s{display:block;font-size:12px;color:#516677;margin-top:2px}\n.fm-actions{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:8px 10px;border-top:1px solid #e8eef4}\n.fm-actions button{min-height:44px;border:1px solid #c9e1e7;background:#edf7f8;color:#124658;border-radius:8px;font:700 12px/1.1 system-ui;cursor:pointer}\n.fm-actions button.is-open{background:#d5eef0;border-color:#287a89}\n.fm-topic details.sum{border-top:1px solid #e8eef4}\n.fm-topic details.sum>summary{padding:11px 12px;font-size:13px;font-weight:700;color:#12355b;cursor:pointer}\n.fm-teaching{margin:0;padding:0 14px 12px 30px;font-size:13px;line-height:1.5;color:#1c2733}\n.fm-teaching li{margin:7px 0}\n.fm-teaching .hd{font-weight:800;color:#126374}\n.fm-panel{border-top:1px solid #e8eef4;padding:12px}\n.fm-panel-h h4{margin:0;font-size:16px;color:#12355b}\n.fm-note{display:block;margin:4px 0 0;font-size:12px;line-height:1.45;color:#516677}\n.fm-qbar{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin:12px 0 2px}\n.fm-qbar b{font-size:12px;color:#126374}\n.fm-src{font-size:11px;color:#6b7c8c}\n.fm-stem{margin:6px 0 10px;font-size:14px;line-height:1.5;color:#1c2733}\n.fm-opt{display:flex;align-items:flex-start;gap:8px;width:100%;min-height:44px;margin:0 0 6px;padding:9px 10px;text-align:left;\n  border:1px solid #d6dfe6;border-radius:9px;background:#fff;color:#1c2733;font:400 13.5px/1.45 system-ui;cursor:pointer}\n.fm-opt-k{flex:none;width:20px;height:20px;border-radius:50%;background:#eef3f7;color:#12355b;font:700 11px/20px system-ui;text-align:center}\n.fm-opt-t{flex:1;min-width:0}\n.fm-opt-m{flex:none;font-weight:800}\n.fm-opt.is-right{background:#e8f6ee;border-color:#1f8a5b}\n.fm-opt.is-wrong{background:#fdeceb;border-color:#b42318}\n.fm-opt.is-answer{border-color:#1f8a5b;border-style:dashed}\n.fm-opt[disabled]{cursor:default;opacity:1}\n.fm-fb{margin:8px 0 0;padding:9px 10px;border-radius:9px;font-size:13px;line-height:1.45}\n.fm-fb.ok{background:#e8f6ee;border:1px solid #bfe3cf;color:#14532d}\n.fm-fb.no{background:#fdeceb;border:1px solid #f3c9c5;color:#7a1c14}\n.fm-fb p{margin:3px 0 0}\n.fm-nav{display:flex;gap:8px;margin-top:10px}\n.fm-primary{flex:1;min-height:44px;border:0;border-radius:9px;background:#12355b;color:#fff;font:700 13px/1 system-ui;cursor:pointer}\n.fm-score{text-align:center;padding:6px 0 2px}\n.fm-score-n{font:800 30px/1.1 system-ui;color:#126374;margin:8px 0 2px}\n.fm-score p{margin:4px 0 10px;font-size:13px;color:#516677}\n.fm-score-list{list-style:none;margin:0;padding:0;text-align:left}\n.fm-score-list li{display:flex;gap:8px;padding:7px 0;border-top:1px solid #eef3f7;font-size:12.5px;line-height:1.4}\n.fm-score-list li b{flex:none;color:#14532d}\n.fm-score-list li.no b{color:#b42318}\n.fm-score-list li span{color:#1c2733}\n.fm-cardimg{display:block;width:100%;height:auto;margin:10px 0 0;border:1px solid #dce6ef;border-radius:10px}\n";
    document.head.appendChild(s);
  }
  function findRow() {
    var as = document.querySelectorAll('a[href]');
    for (var i = 0; i < as.length; i++) {
      var h = as[i].getAttribute('href') || '';
      if (h.indexOf(HREF) >= 0) return as[i];
    }
    return null;
  }
  function go() {
    if (mounted) return;
    var a = findRow();
    if (!a) { if (++tries < 80) setTimeout(go, 300); return; }
    var card = a.closest('article.card') || a.closest('.card') || a.parentElement;
    if (!card) return;
    if (card.querySelector('[data-fm-host]')) { mounted = true; return; }
    var host = document.createElement('div');
    host.setAttribute('data-fm-host', '1');
    card.appendChild(host);
    injectCss();
    if (window.PILOT_UI) window.PILOT_UI.mount(host);
    mounted = true;
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(go, 500); });
  } else { setTimeout(go, 500); }
})();
