/* ============================================================================
   MRCOG Part 2 bank — study extras bundle
   Built from the separate feature files so the page loads one script and one
   stylesheet. Each feature below is an independent IIFE and adds its own
   toolbar button; the shared classes (.kn-*, .en-*, .mm-*, .ta-*) live in the
   matching stylesheet.
   Order: numbers cards, exam night, mind maps, tell them apart, daily 10, TOG.
   ========================================================================== */


/* ---- 9-p2-cards.js ---- */

/* ============================================================================
   Part 2 bank — "Key numbers" as cards
   Replaces the plain table view of window.P2_KEY_NUMBERS (9-phase2-data.js)
   with one card per module, in the Guideline Summary style, keeping the search.
   Content is unchanged: every row and its source come from that data file.
   ========================================================================== */
(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    var btn = document.getElementById('p2knBtn');
    var panel = document.getElementById('p2panel');
    if (!btn || !panel) return;
    var DATA = window.P2_KEY_NUMBERS || [];
    if (!DATA.length) return;

    var COLORS = ['#B3476B', '#2F5C9C', '#BE8A2F', '#8C3A6B', '#1F7A6B', '#C1622E', '#5B3A8C'];

    function esc(s) {
      return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function splitTitle(t) {
      var i = String(t).indexOf('—');
      if (i < 0) return [String(t), ''];
      return [String(t).slice(0, i).trim(), String(t).slice(i + 1).trim()];
    }

    function moduleCard(m, n) {
      var parts = splitTitle(m.title);
      var h = '<section class="gs kn-card">';
      h += '<div class="gs-head"><div class="gs-kicker">Key numbers</div>';
      h += '<h4 class="gs-title">' + esc(parts[0]) + '</h4>';
      if (parts[1]) h += '<div class="gs-sub">' + esc(parts[1]) + '</div>';
      h += '</div><div class="kn-body">';
      m.rows.forEach(function (r) {
        h += '<div class="kn-row"><div class="kn-l">' + esc(r[0]) + '</div><div class="kn-v">' + esc(r[1]) + '</div></div>';
      });
      h += '</div><div class="gs-foot"><span class="l">Source: ' + esc(m.source) + '</span>';
      h += '<span class="r">Dr. Mostafa ElGendy - MRCOG</span></div></section>';
      return h;
    }

    function render(q) {
      q = (q || '').toLowerCase();
      var html = '<h3>🔢 Key numbers — thresholds, doses &amp; timings</h3>';
      html += '<input type="search" id="p2knQ" placeholder="Search numbers…" value="' + esc(q) + '" class="kn-search">';
      var shown = 0;
      DATA.forEach(function (m) {
        var rows = m.rows.filter(function (r) {
          return !q || (m.title + ' ' + r.join(' ')).toLowerCase().indexOf(q) > -1;
        });
        if (!rows.length) return;
        shown++;
        html += moduleCard({ title: m.title, source: m.source, rows: rows });
      });
      if (!shown) html += '<p>No matches.</p>';
      html += '<div style="margin-top:10px"><button type="button" class="p2res" id="p2xclose" style="text-align:center">Close</button></div>';
      panel.innerHTML = html;
      panel.style.display = 'block';
      var x = document.getElementById('p2xclose');
      if (x) x.onclick = function () { panel.style.display = 'none'; };
      var inp = document.getElementById('p2knQ');
      if (inp) {
        inp.oninput = function () {
          var v = inp.value;
          render(v);
          var again = document.getElementById('p2knQ');
          if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
        };
      }
      try { panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {}
    }

    btn.onclick = function () { render(''); };
  });
})();


/* ---- 9-examnight.js ---- */

/* ============================================================================
   Part 2 bank — "Exam night" (ليلة الامتحان)
   One review page per module: Numbers, Choices, Traps, 5 quick SBAs, and a
   button to the questions he got wrong in that module.
   Numbers come from window.P2_KEY_NUMBERS (each row already carries its
   module's source). Choices/Traps are added per module in EXTRA below, only
   after the guideline text has been checked; a module without them shows just
   the blocks it has. SBAs and wrong-answer history come from the bank itself.
   ========================================================================== */
(function () {
  'use strict';

  /* Verified extras: every line checked against the guideline text.
     ref = the recommendation it comes from. */
  var EXTRA = {
    'Diabetes in pregnancy': {
      topics: ['Gestational diabetes', 'Diabetes in pregnancy'],
      choices: [
        ['Targets not met on diet within 1&ndash;2 weeks', 'Offer metformin (NG3 1.2.19)'],
        ['Metformin contraindicated or declined', 'Offer insulin (NG3 1.2.20)'],
        ['Still above target on metformin', 'Add insulin (NG3 1.2.21)']
      ],
      traps: [
        ['HbA1c in the second and third trimester', 'Do not use it routinely to assess control (NG3 1.3.11)'],
        ['FPG 7.0 mmol/L or more at diagnosis', 'Immediate insulin, not a diet trial (NG3 1.2.22)'],
        ['After the birth', 'Stop glucose-lowering therapy immediately (NG3 1.6.3)']
      ]
    },
    'Preterm birth': {
      topics: ['Preterm labour & PPROM'],
      choices: [
        ['Tocolysis at 26+0 to 33+6 weeks', 'Offer nifedipine (NG25 1.8.3)'],
        ['Nifedipine contraindicated', 'Offer an oxytocin receptor antagonist (NG25 1.8.4)'],
        ['Betamimetics', 'Do not offer for tocolysis (NG25 1.8.5)']
      ],
      traps: [
        ['Cervical length plus fetal fibronectin', 'Do not use the two together to diagnose preterm labour (NG25 1.7.7)'],
        ['PPROM antibiotics', 'Erythromycin; never co-amoxiclav (NG25 1.4.1, 1.4.3)'],
        ['Magnesium sulfate', 'Not beyond 24 hours (NG25 1.10)']
      ]
    },
    'CTG in labour': {
      topics: ['CTG & fetal monitoring'],
      choices: [
        ['Baseline 100&ndash;109', 'Amber, but continue usual care if stable all labour with normal variability and no variable or late decelerations (NG229 1.4.16)'],
        ['Overall categorisation', 'Any red feature, or 2 or more amber, is pathological (NG229 1.4.32)'],
        ['Acute bradycardia', 'Expedite at 9 minutes, or sooner with significant risk factors (NG229 1.5.9)']
      ],
      traps: [
        ['Absent variability', 'Review the whole picture with a low threshold for expedited birth (NG229 1.4.17)'],
        ['Second stage of labour', 'Interpretation is harder: lower the threshold for a second opinion (NG229 1.4.34)'],
        ['Fetal heart rate monitoring', 'A guide to fetal condition, not a standalone diagnostic tool (NG229 1.2.3)']
      ]
    },
    'Hypertension in pregnancy': {
      topics: ['Hypertension in pregnancy'],
      choices: [
        ['Routine treatment order', 'Labetalol, then nifedipine, then methyldopa (NG133 1.3.10)'],
        ['Severe hypertension', 'Labetalol (oral or IV), oral nifedipine or IV hydralazine (NG133 1.5)'],
        ['After birth on methyldopa', 'Stop within 2 days and switch if needed (NG133 1.4.12)']
      ],
      traps: [
        ['24-hour urine collection', 'Not routine: use protein:creatinine ratio or albumin:creatinine ratio (NG133 1.2)'],
        ['High risk versus moderate risk', 'High risk: any one factor. Moderate: more than one (NG133 1.1.2&ndash;1.1.3)'],
        ['Admission', 'Admit if sustained systolic BP is 160 mmHg or higher (NG133 1.5.2)']
      ]
    }
  };

  /* Topics each module's questions live under, for the 5 quick SBAs and the
     wrong-answer list. Only real topic names from the bank's filter. */
  var TOPICS = {
    'Hypertension in pregnancy': ['Hypertension in pregnancy'],
    'Diabetes in pregnancy': ['Gestational diabetes', 'Diabetes in pregnancy'],
    'Postpartum haemorrhage (PPH)': ['Postpartum haemorrhage'],
    'CTG in labour': ['CTG & fetal monitoring'],
    'Venous thromboembolism (VTE) thromboprophylaxis in pregnancy': ['VTE in pregnancy'],
    'Preterm birth': ['Preterm labour & PPROM'],
    'Maternal sepsis': ['Sepsis in pregnancy'],
    'Contraception timings': ['Contraception']
  };

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    var bar = document.getElementById('p2bar');
    var panel = document.getElementById('p2panel');
    if (!bar || !panel) return;

    var DATA = window.P2_KEY_NUMBERS || [];
    if (!DATA.length) return;

    function esc(s) {
      return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }
    function raw(s) { return String(s == null ? '' : s); }
    function shortTitle(t) { var i = t.indexOf('—'); return i < 0 ? t : t.slice(0, i).trim(); }
    function load(k, d) { try { return JSON.parse(localStorage.getItem(k) || '') || d; } catch (e) { return d; } }

    function hist() {
      var h = load('p2_hist', {});
      return Object.keys(h).map(function (k) { return h[k]; });
    }

    function moduleTopics(mod) {
      var name = shortTitle(mod.title);
      var ex = EXTRA[name];
      if (ex && ex.topics) return ex.topics;
      return TOPICS[name] || [];
    }

    function questionsFor(mod) {
      var topics = moduleTopics(mod);
      if (!topics.length || typeof QUESTIONS === 'undefined') return [];
      return QUESTIONS.filter(function (q) { return topics.indexOf(q.t) > -1; });
    }

    function wrongFor(mod) {
      var topics = moduleTopics(mod);
      if (!topics.length) return [];
      return hist().filter(function (x) { return !x.correct && topics.indexOf(x.topic) > -1; });
    }

    function pick5(mod) {
      var pool = questionsFor(mod).slice();
      if (!pool.length) return [];
      // deterministic per day so the set is stable through the evening
      var seed = new Date().toISOString().slice(0, 10).split('').reduce(function (a, c) { return a + c.charCodeAt(0); }, 0);
      var out = [];
      for (var i = 0; i < 5 && pool.length; i++) {
        seed = (seed * 9301 + 49297) % 233280;
        var k = Math.floor(seed / 233280 * pool.length) % pool.length;
        out.push(pool.splice(k, 1)[0]);
      }
      return out;
    }

    function block(title, inner) {
      return '<h4 class="en-h">' + title + '</h4>' + inner;
    }

    function rowsBlock(rows) {
      return '<div class="kn-body">' + rows.map(function (r) {
        return '<div class="kn-row"><div class="kn-l">' + esc(r[0]) + '</div><div class="kn-v">' + esc(r[1]) + '</div></div>';
      }).join('') + '</div>';
    }

    function listBlock(list) {
      return '<div class="kn-body">' + list.map(function (r) {
        return '<div class="kn-row"><div class="kn-l">' + raw(r[0]) + '</div><div class="kn-v">' + raw(r[1]) + '</div></div>';
      }).join('') + '</div>';
    }

    function show(html) {
      panel.innerHTML = html + '<div style="margin-top:10px"><button type="button" class="p2res" id="p2xclose" style="text-align:center">Close</button></div>';
      panel.style.display = 'block';
      var x = document.getElementById('p2xclose');
      if (x) x.onclick = function () { panel.style.display = 'none'; };
      try { panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {}
    }

    function sbaBlock(mod, host) {
      var qs = pick5(mod);
      if (!qs.length) return;
      var state = { i: 0, done: 0 };
      function draw() {
        var q = qs[state.i];
        if (!q) {
          host.innerHTML = '<div class="en-done">Done: ' + state.done + ' of ' + qs.length + ' right.</div>';
          return;
        }
        var h = '<div class="en-q"><div class="en-qn">Question ' + (state.i + 1) + ' of ' + qs.length + '</div>';
        h += '<div class="en-stem">' + esc(q.q || q.s || '') + '</div>';
        q.o.forEach(function (o, k) {
          h += '<button type="button" class="en-opt" data-k="' + k + '"><span class="en-l">' + 'ABCDE'[k] + '</span><span>' + esc(o) + '</span></button>';
        });
        h += '<div class="en-fb" style="display:none"></div></div>';
        host.innerHTML = h;
        host.querySelectorAll('.en-opt').forEach(function (b) {
          b.onclick = function () {
            var k = Number(b.getAttribute('data-k'));
            var right = k === q.a;
            if (right) state.done++;
            host.querySelectorAll('.en-opt').forEach(function (x, j) {
              x.disabled = true;
              if (j === q.a) x.classList.add('ok');
              else if (j === k) x.classList.add('bad');
            });
            var fb = host.querySelector('.en-fb');
            fb.style.display = 'block';
            fb.className = 'en-fb ' + (right ? 'ok' : 'bad');
            fb.innerHTML = '<b>' + (right ? 'Correct' : 'Not quite') + '</b><br>' + esc(q.e || '') +
              (q.s ? '<div class="en-src">Source: ' + esc(q.s) + '</div>' : '');
            var nx = document.createElement('button');
            nx.type = 'button'; nx.className = 'en-next';
            nx.textContent = (state.i === qs.length - 1) ? 'Finish' : 'Next question';
            nx.onclick = function () { state.i++; draw(); };
            fb.appendChild(nx);
          };
        });
      }
      draw();
    }

    function modulePage(mod) {
      var name = shortTitle(mod.title);
      var ex = EXTRA[name] || {};
      var html = '<h3>🌙 Exam night — ' + esc(name) + '</h3>';
      html += '<p class="en-sub">' + esc(mod.source) + '</p>';
      html += block('Numbers', rowsBlock(mod.rows));
      if (ex.choices && ex.choices.length) html += block('Choices', listBlock(ex.choices));
      if (ex.traps && ex.traps.length) html += block('Common traps', listBlock(ex.traps));

      var wrong = wrongFor(mod);
      if (moduleTopics(mod).length) {
        html += block('Your questions', '<p class="en-note">' + (wrong.length
          ? '<b>' + wrong.length + '</b> answered wrong in this module.'
          : 'No wrong answers recorded in this module yet.') + '</p>' +
          '<div id="enSba"></div>');
      }
      show(html);

      var host = document.getElementById('enSba');
      if (host) sbaBlock(mod, host);
      if (wrong.length) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'en-next'; b.textContent = 'Open my wrong questions in this module';
        b.onclick = function () {
          var sel = document.getElementById('topicFilter');
          if (sel) { sel.value = moduleTopics(mod)[0]; sel.dispatchEvent(new Event('change')); }
          if (typeof showBank === 'function') showBank('sba');
          panel.style.display = 'none';
          if (sel && typeof order !== 'undefined' && typeof render === 'function') { /* the bank rebuilds its own order */ }
        };
        host.appendChild(b);
      }
    }

    function indexPage() {
      var html = '<h3>🌙 Exam night — one page per module</h3>';
      html += '<p class="en-sub">Numbers, choices, traps and 5 quick questions, all from the guideline behind the module.</p>';
      html += '<div class="en-list">';
      DATA.forEach(function (m, i) {
        var name = shortTitle(m.title);
        var has = EXTRA[name];
        html += '<button type="button" class="en-item" data-m="' + i + '"><b>' + esc(name) + '</b>' +
          '<span>' + (has ? 'Numbers · Choices · Traps · 5 SBAs' : 'Numbers' + (moduleTopics(m).length ? ' · 5 SBAs' : '')) + '</span></button>';
      });
      html += '</div>';
      show(html);
      panel.querySelectorAll('.en-item').forEach(function (b) {
        b.onclick = function () { modulePage(DATA[Number(b.getAttribute('data-m'))]); };
      });
    }

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'p2enBtn';
    btn.textContent = '🌙 Exam night';
    bar.appendChild(btn);
    btn.onclick = indexPage;
  });
})();


/* ---- 9-mindmap.js ---- */

/* ============================================================================
   Part 2 bank — one-page mind map per module
   Every branch is taken from the guideline text and carries its recommendation.
   A module without a verified map is not listed.
   ========================================================================== */
(function () {
  'use strict';

  var MAPS = {
    'Hypertension in pregnancy': {
      root: 'Hypertension in pregnancy',
      sub: 'NICE NG133',
      branches: [
        { t: 'Prevention', d: 'Aspirin 75&ndash;150 mg daily from 12 weeks until birth', r: '1.1.2&ndash;1.1.3' },
        { t: 'Diagnosis', d: 'Sustained BP 140/90 or higher; proteinuria PCR &ge;30 or ACR &ge;8 mg/mmol', r: '1.3.8, 1.2' },
        { t: 'Treatment', d: 'Labetalol, then nifedipine, then methyldopa; target 135/85 or less', r: '1.3.9&ndash;1.3.10' },
        { t: 'Severe hypertension', d: '160/110 or higher: admit, treat every woman, BP every 15&ndash;30 minutes', r: 'tables 1.4, 1.5' },
        { t: 'Timing of birth', d: 'No planned birth before 37 weeks if BP below 160/110; after 37 weeks agree with a senior', r: '1.3.14&ndash;1.3.15, 1.4.7&ndash;1.4.8' },
        { t: 'Postnatal', d: 'Stop methyldopa within 2 days; medical review 6&ndash;8 weeks after birth', r: '1.4.12, 1.3.20' }
      ]
    }
  };

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    var bar = document.getElementById('p2bar');
    var panel = document.getElementById('p2panel');
    if (!bar || !panel) return;
    var keys = Object.keys(MAPS);
    if (!keys.length) return;

    function esc(s) {
      return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function show(html) {
      panel.innerHTML = html + '<div style="margin-top:10px"><button type="button" class="p2res" id="p2xclose" style="text-align:center">Close</button></div>';
      panel.style.display = 'block';
      var x = document.getElementById('p2xclose');
      if (x) x.onclick = function () { panel.style.display = 'none'; };
      try { panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {}
    }

    function draw(name) {
      var m = MAPS[name];
      var h = '<h3>🗺 ' + esc(m.root) + '</h3>';
      h += '<p class="en-sub">' + esc(m.sub) + ' · one page</p>';
      h += '<div class="mm"><div class="mm-root">' + esc(m.root) + '</div><ul class="mm-b">';
      m.branches.forEach(function (b) {
        h += '<li><div class="mm-t">' + b.t + '</div><div class="mm-d">' + b.d +
          ' <span class="mm-r">NG133 ' + b.r + '</span></div></li>';
      });
      h += '</ul></div>';
      h += '<div class="mm-foot">Source: ' + esc(m.sub) + ' · Dr. Mostafa ElGendy - MRCOG</div>';
      show(h);
    }

    function index() {
      var h = '<h3>🗺 Mind maps — one page per module</h3><p class="en-sub">The whole module as a single tree, every branch with its recommendation.</p><div class="en-list">';
      keys.forEach(function (k) {
        h += '<button type="button" class="en-item" data-m="' + esc(k) + '"><b>' + esc(k) + '</b><span>' + MAPS[k].branches.length + ' branches</span></button>';
      });
      h += '</div>';
      show(h);
      panel.querySelectorAll('.en-item').forEach(function (b) {
        b.onclick = function () { draw(b.getAttribute('data-m')); };
      });
    }

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'p2mmBtn';
    btn.textContent = '🗺 Mind maps';
    bar.appendChild(btn);
    btn.onclick = index;
  });
})();


/* ---- 9-tellapart.js ---- */

/* ============================================================================
   Part 2 bank — "Tell them apart": side-by-side comparisons of look-alike
   conditions. Every line comes from the source named on the page.
   First set: AFLP / HELLP / TTP / HUS, from FIGO guideline on liver disease and
   pregnancy 2025 (Int J Gynaecol Obstet 170(1):28-48, doi 10.1002/ijgo.70161),
   Table 5 "Differential diagnoses of acute fatty liver of pregnancy".
   ========================================================================== */
(function () {
  'use strict';

  var SETS = [
    {
      key: 'aflp',
      title: 'AFLP, HELLP, TTP and HUS',
      sub: 'FIGO guideline on liver disease and pregnancy, 2025 · Table 5',
      cards: [
        {
          name: 'AFLP',
          color: '#B3476B',
          lines: [
            'Usually after 30 weeks, typically 35&ndash;36 weeks',
            'Vomiting common; jaundice; encephalopathy is a poor prognostic sign',
            'Liver enzymes raised, <b>LDH normal</b>',
            'Hypoglycaemia common; raised creatinine; elevated ammonia and lactate',
            'ADAMTS-13 normal; fever absent'
          ]
        },
        {
          name: 'HELLP',
          color: '#2F5C9C',
          lines: [
            'Third trimester',
            'Hypertension and proteinuria common; epigastric pain can be severe',
            'Liver enzymes raised, <b>LDH increased</b>, platelets low',
            'Fever absent; ADAMTS-13 normal'
          ]
        },
        {
          name: 'TTP',
          color: '#BE8A2F',
          lines: [
            'Mid-trimester to postpartum',
            '<b>CNS signs dominate</b>: headache, focal deficit, seizures, confusion',
            '<b>Fever common</b>; hypertension uncommon',
            '<b>LDH very high, liver enzymes normal</b>',
            '<b>ADAMTS-13 below 10%</b>'
          ]
        },
        {
          name: 'HUS',
          color: '#8C3A6B',
          lines: [
            'Postpartum',
            'Severe acute kidney injury',
            'LDH very high, liver enzymes normal',
            'ADAMTS-13 above 30%'
          ]
        }
      ],
      tell: [
        ['Liver enzymes', 'Raised in AFLP and HELLP; normal in TTP and HUS'],
        ['LDH', 'Normal in AFLP, increased in HELLP, very high in TTP and HUS'],
        ['ADAMTS-13', 'Normal in AFLP and HELLP, below 10% in TTP, above 30% in HUS'],
        ['Fever and CNS signs', 'Fever and dominant CNS signs point to TTP'],
        ['Timing', 'AFLP around 35&ndash;36 weeks, TTP mid-trimester to postpartum, HUS postpartum'],
        ['Hypoglycaemia', 'Common in AFLP, uncommon in TTP and HUS']
      ],
      mgmt: 'AFLP: correct coagulopathy and metabolic derangement, including hypoglycaemia, before prompt delivery; refer early to a transplant centre if hepatic impairment is severe (FIGO liver guideline 2025). HELLP: HELLP is a severe form of pre-eclampsia, and for pre-eclampsia delivery is the only definitive treatment (FIGO pre-eclampsia advice, Int J Gynaecol Obstet 2022); the FIGO liver guideline points to the FIGO pre-eclampsia and HELLP guidance for the detail. TTP: plasma exchange is first line and starts on clinical suspicion, ideally within 4 hours and certainly by 8 hours; avoid platelet transfusion (British Society for Haematology 2023).',
      src: 'Sources: FIGO guideline on liver disease and pregnancy, Int J Gynaecol Obstet 2025;170(1):28&ndash;48, Table 5; FIGO pre-eclampsia best practice advice, Int J Gynaecol Obstet 2022 (PMC9290930); British Society for Haematology guideline on TTP and thrombotic microangiopathies, Br J Haematol 2023 (doi 10.1111/bjh.19026)'
    }
  ];

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    var bar = document.getElementById('p2bar');
    var panel = document.getElementById('p2panel');
    if (!bar || !panel) return;

    function esc(s) {
      return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }
    function show(html) {
      panel.innerHTML = html + '<div style="margin-top:10px"><button type="button" class="p2res" id="p2xclose" style="text-align:center">Close</button></div>';
      panel.style.display = 'block';
      var x = document.getElementById('p2xclose');
      if (x) x.onclick = function () { panel.style.display = 'none'; };
      try { panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {}
    }

    function page(set) {
      var h = '<h3>🆚 ' + set.title + '</h3><p class="en-sub">' + set.sub + '</p>';
      set.cards.forEach(function (c) {
        h += '<div class="ta-card" style="--c:' + c.color + '">';
        h += '<div class="ta-name">' + esc(c.name) + '</div><ul>';
        c.lines.forEach(function (l) { h += '<li>' + l + '</li>'; });
        h += '</ul></div>';
      });
      h += '<h4 class="en-h">How to tell them apart</h4><div class="kn-body">';
      set.tell.forEach(function (r) {
        h += '<div class="kn-row"><div class="kn-l">' + r[0] + '</div><div class="kn-v">' + r[1] + '</div></div>';
      });
      h += '</div>';
      h += '<h4 class="en-h">Management</h4><p class="ta-mgmt">' + set.mgmt + '</p>';
      h += '<div class="mm-foot">' + set.src + ' · Dr. Mostafa ElGendy - MRCOG</div>';
      show(h);
    }

    function index() {
      var h = '<h3>🆚 Tell them apart</h3><p class="en-sub">Look-alike conditions side by side, each line from the named source.</p><div class="en-list">';
      SETS.forEach(function (s, i) {
        h += '<button type="button" class="en-item" data-s="' + i + '"><b>' + esc(s.title) + '</b><span>' + s.cards.length + ' conditions · ' + s.tell.length + ' discriminators</span></button>';
      });
      h += '</div>';
      show(h);
      panel.querySelectorAll('.en-item').forEach(function (b) {
        b.onclick = function () { page(SETS[Number(b.getAttribute('data-s'))]); };
      });
    }

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'p2taBtn';
    btn.textContent = '🆚 Tell them apart';
    bar.appendChild(btn);
    btn.onclick = index;
  });
})();


/* ---- 9-daily.js ---- */

/* ============================================================================
   Part 2 bank — Daily 10: ten questions a day and a consecutive-days streak.
   Everything stays on the device (localStorage), like the bank's other state.
   ========================================================================== */
(function () {
  'use strict';

  var KEY = 'p2_daily_v1';

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || '') || {}; } catch (e) { return {}; }
  }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function today() { return new Date().toISOString().slice(0, 10); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function seedOf(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function pick(pool, n, seed) {
    var a = pool.slice(), out = [];
    var s = seed;
    while (out.length < n && a.length) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      out.push(a.splice(s % a.length, 1)[0]);
    }
    return out;
  }

  ready(function () {
    var bar = document.getElementById('p2bar');
    var panel = document.getElementById('p2panel');
    if (!bar || !panel || typeof QUESTIONS === 'undefined' || !QUESTIONS.length) return;

    function show(html) {
      panel.innerHTML = html + '<div style="margin-top:10px"><button type="button" class="p2res" id="p2xclose" style="text-align:center">Close</button></div>';
      panel.style.display = 'block';
      var x = document.getElementById('p2xclose');
      if (x) x.onclick = function () { panel.style.display = 'none'; };
      try { panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {}
    }

    function setFor(date) {
      var seed = seedOf('daily-' + date);
      var pool = QUESTIONS.map(function (q, i) { return i; });
      return pick(pool, Math.min(10, pool.length), seed);
    }

    function streakLine(st) {
      if (!st.streak) return 'Start a streak today.';
      return '🔥 ' + st.streak + ' day' + (st.streak === 1 ? '' : 's') + ' in a row.';
    }

    function finish(st, right, total) {
      var d = today();
      var prev = st.last;
      var newStreak = 1;
      if (prev) {
        var gap = (new Date(d) - new Date(prev)) / 86400000;
        if (gap === 1) newStreak = (st.streak || 0) + 1;
        else if (gap === 0) newStreak = st.streak || 1;
      }
      st.last = d;
      st.streak = newStreak;
      st.done = d;
      st.score = right;
      save(st);
      show('<h3>🔥 Daily 10 — done</h3>' +
        '<p class="en-note"><b>' + right + ' of ' + total + '</b> right today. ' + streakLine(st) + '</p>' +
        '<p class="en-sub">Come back tomorrow for a fresh set of ten.</p>');
    }

    function run() {
      var st = load();
      var d = today();
      if (st.done === d) {
        show('<h3>🔥 Daily 10</h3><p class="en-note">Today is done: <b>' + (st.score != null ? st.score : 0) +
          ' of 10</b>. ' + streakLine(st) + '</p><p class="en-sub">A new set arrives tomorrow.</p>');
        return;
      }
      var ids = setFor(d);
      var i = 0, right = 0;

      function draw() {
        if (i >= ids.length) { finish(st, right, ids.length); return; }
        var q = QUESTIONS[ids[i]];
        var h = '<h3>🔥 Daily 10</h3>';
        h += '<p class="en-sub">Question ' + (i + 1) + ' of ' + ids.length + ' · ' + esc(q.t) +
          (st.streak ? ' · 🔥 ' + st.streak : '') + '</p>';
        h += '<div class="en-q"><div class="en-stem">' + esc(q.q || '') + '</div>';
        q.o.forEach(function (o, k) {
          h += '<button type="button" class="en-opt" data-k="' + k + '"><span class="en-l">' + 'ABCDE'[k] + '</span><span>' + esc(o) + '</span></button>';
        });
        h += '<div class="en-fb" style="display:none"></div></div>';
        show(h);
        panel.querySelectorAll('.en-opt').forEach(function (b) {
          b.onclick = function () {
            var k = Number(b.getAttribute('data-k'));
            var ok = k === q.a;
            if (ok) right++;
            panel.querySelectorAll('.en-opt').forEach(function (x, j) {
              x.disabled = true;
              if (j === q.a) x.classList.add('ok');
              else if (j === k) x.classList.add('bad');
            });
            var fb = panel.querySelector('.en-fb');
            fb.style.display = 'block';
            fb.className = 'en-fb ' + (ok ? 'ok' : 'bad');
            fb.innerHTML = '<b>' + (ok ? 'Correct' : 'Not quite') + '</b><br>' + esc(q.e || '') +
              (q.s ? '<div class="en-src">Source: ' + esc(q.s) + '</div>' : '');
            var nx = document.createElement('button');
            nx.type = 'button'; nx.className = 'en-next';
            nx.textContent = (i === ids.length - 1) ? 'See today\'s result' : 'Next question';
            nx.onclick = function () { i++; draw(); };
            fb.appendChild(nx);
          };
        });
      }
      draw();
    }

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'p2dailyBtn';
    btn.textContent = '🔥 Daily 10';
    bar.appendChild(btn);
    btn.onclick = run;
  });
})();


/* ---- 9-tog.js ---- */

/* ============================================================================
   Part 2 bank — TOG corner (index)
   One entry per article in the current issue of The Obstetrician & Gynaecologist,
   carrying the article's own Key Content bullets, its authors, date, pages and
   DOI link. Nothing here is paraphrased from memory: the bullets are the
   article's own summary, as published.
   Structure is ready for full summaries and SBAs: each entry has summary and
   sbas fields, empty until the article text is available (his RCOG login).
   ========================================================================== */
(function () {
  'use strict';

  var ISSUE = {
    journal: 'The Obstetrician & Gynaecologist',
    volume: 'Volume 28, Issue 4',
    date: 'October 2026',
    toc: 'https://obgyn.onlinelibrary.wiley.com/toc/17444667/current'
  };

  var ARTICLES = [
    {
      doi: '10.1111/tog.70057',
      title: 'The Management of Uterine Fibroids in Patients With Fertility Aspirations',
      authors: 'Emily Bailie, Nikit Kadam, Alison Richardson, Kanna Jayaprakasan',
      pages: '205&ndash;216',
      published: '13 October 2026',
      key: [
        'Fibroids are common in women of reproductive age; prevalence is as high as 70%, with risk factors including increasing age and ethnicity.',
        'Fibroids are present in 5&ndash;10% of subfertile women and are estimated to be solely responsible for infertility in 2&ndash;3%.',
        'Location, size and number influence reproductive outcome and should be taken into account when offering treatment.',
        'Approaches include medical therapy and myomectomy (open, laparoscopic and hysteroscopic).',
        'Includes an algorithm for evidence-based management.'
      ],
      summary: null,
      sbas: null
    },
    {
      doi: '10.1111/tog.70058',
      title: 'Early Pregnancy for the On-Call Gynaecologist',
      authors: 'Isabella Laws, Georgia Smith, Jackie Ross',
      pages: '217&ndash;227',
      published: '13 October 2026',
      key: [
        'Early pregnancy presentations form a large part of unscheduled hospital attendance; miscarriage affects one in four pregnancies.',
        'Many Early Pregnancy Assessment Units are largely self-sufficient, which can reduce doctors&rsquo; exposure to counselling and management planning.',
        'Interpreting scan findings and their significance is difficult when it is not part of daily work.',
        'Patients are often anxious; supporting them through diagnostic uncertainty is part of the job.',
        'Reviews current evidence for out-of-hours early pregnancy problems and clarifies ultrasound terminology.'
      ],
      summary: null,
      sbas: null
    },
    {
      doi: '10.1111/tog.70054',
      title: 'Advances in Ultrasound for the Diagnosis of Endometriosis',
      authors: 'Dong Li, Joel Naftalin, Davor Jurkovic',
      pages: '228&ndash;237',
      published: '7 September 2026',
      key: [
        'High-quality ultrasound is highly accurate for ovarian endometriomas and deep endometriosis.',
        'Despite that evidence, UK practice still relies heavily on MRI and laparoscopy for diagnosis.',
        'MRI is valuable but overreliance without integrating ultrasound contributes to diagnostic delay and higher costs.',
        'Wider use of high-quality ultrasound could shorten delays, widen access to medical treatment and avoid invasive tests.'
      ],
      summary: null,
      sbas: null
    },
    {
      doi: '10.1111/tog.70055',
      title: 'Amenorrhoea in Adolescents: A Guide to Management',
      authors: 'Leek Mei Lim, Pallavi Latthe',
      pages: '238&ndash;246',
      published: '5 October 2026',
      key: [
        'Amenorrhoea is the absence or cessation of menses, classified as primary or secondary.',
        'A normal cycle needs a working hypothalamic&ndash;pituitary&ndash;ovarian axis and a patent outflow tract; dysfunction in either causes amenorrhoea.',
        'Most patients are seen by GPs or general gynaecologists rather than paediatric and adolescent gynaecologists, so clear guidance matters.',
        'Summarises current evidence and gives a practical guide to management.'
      ],
      summary: null,
      sbas: null
    }
  ];

  var ALSO = [
    { t: '&lsquo;Mind the Ureter&rsquo;: Tips and Tricks for Ureteric Tracking in Gynaecological Surgery', a: 'Sian Mitchell, Ahmed Ali, Denis Tsepov, Gautam Mehra, Osama Naji, Ahmad Sayasneh', p: '199&ndash;204', doi: '10.1111/tog.70056' },
    { t: 'What&rsquo;s New in Guidance? International Menopause Society Recommendations', a: 'Deborah Bruce', p: '247&ndash;248', doi: '10.1111/tog.70060' },
    { t: 'CPD and SBA Questions for Volume 28 Issue 4', a: 'The journal&rsquo;s own questions for this issue', p: '249&ndash;252', doi: '10.1111/tog.70063' }
  ];

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    var bar = document.getElementById('p2bar');
    var panel = document.getElementById('p2panel');
    if (!bar || !panel) return;

    function esc(s) {
      return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }
    function show(html) {
      panel.innerHTML = html + '<div style="margin-top:10px"><button type="button" class="p2res" id="p2xclose" style="text-align:center">Close</button></div>';
      panel.style.display = 'block';
      var x = document.getElementById('p2xclose');
      if (x) x.onclick = function () { panel.style.display = 'none'; };
      try { panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {}
    }

    function article(a) {
      var url = 'https://doi.org/' + a.doi;
      var h = '<h3>' + a.title + '</h3>';
      h += '<p class="en-sub">' + esc(a.authors) + '<br>' + ISSUE.journal + ', ' + a.published +
        ', pages ' + a.pages + '</p>';
      h += '<h4 class="en-h">Key content</h4><div class="kn-body">';
      a.key.forEach(function (k) {
        h += '<div class="kn-row"><div class="kn-v">' + k + '</div></div>';
      });
      h += '</div>';
      h += '<p class="en-note">' + (a.summary
        ? a.summary
        : 'A full summary and SBAs will be added once the article text is available; below is the article&rsquo;s own key content, as published.') + '</p>';
      h += '<a class="en-next" style="text-align:center;display:block;text-decoration:none" href="' + url +
        '" target="_blank" rel="noopener">Open the article on the journal site</a>';
      h += '<div class="mm-foot">Source: ' + ISSUE.journal + ' ' + ISSUE.volume + ', ' + ISSUE.date +
        ' &middot; doi ' + a.doi + '</div>';
      show(h);
    }

    function index() {
      var h = '<h3>📖 TOG corner</h3><p class="en-sub">' + ISSUE.journal + ' ' + ISSUE.volume +
        ', ' + ISSUE.date + ' &middot; each entry carries the article&rsquo;s own key content</p><div class="en-list">';
      ARTICLES.forEach(function (a, i) {
        h += '<button type="button" class="en-item" data-a="' + i + '"><b>' + a.title + '</b><span>' +
          esc(a.authors.split(',')[0]) + (a.authors.indexOf(',') > -1 ? ' et al.' : '') + ' &middot; pages ' +
          a.pages + ' &middot; ' + a.key.length + ' key points</span></button>';
      });
      h += '</div>';
      h += '<h4 class="en-h">Also in this issue</h4><div class="kn-body">';
      ALSO.forEach(function (o) {
        h += '<div class="kn-row"><div class="kn-v"><a href="https://doi.org/' + o.doi +
          '" target="_blank" rel="noopener" style="color:inherit">' + o.t + '</a><br><span style="font-size:11px;color:#6e6455">' +
          esc(o.a) + ' &middot; pages ' + o.p + '</span></div></div>';
      });
      h += '</div>';
      h += '<div class="mm-foot">Source: ' + ISSUE.journal + ' table of contents, ' + ISSUE.date +
        ' &middot; key content quoted from each article</div>';
      show(h);
      panel.querySelectorAll('.en-item').forEach(function (b) {
        b.onclick = function () { article(ARTICLES[Number(b.getAttribute('data-a'))]); };
      });
    }

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'p2togBtn';
    btn.textContent = '📖 TOG corner';
    bar.appendChild(btn);
    btn.onclick = index;
  });
})();
