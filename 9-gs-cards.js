/* ============================================================================
   MRCOG Part 2 Question Bank — Guideline Summary card
   ----------------------------------------------------------------------------
   After a question is answered, a small Guideline Summary card appears under
   the feedback, in Dr. Mostafa's standard infographic style (GDM v10 template).
   One card per topic; a topic with no verified card shows nothing.
   Each card carries a Save button that writes the card to a PNG on the device,
   with his name, the page link and the four-edge watermark on the saved image.

   HOW TO ADD A CARD
   1. Add an object to CARDS with: key, title, sub, items[], src, match[].
      match[] holds the exact topic strings the card is for, lower-case:
        - SBA topics are the filter names, e.g. 'gestational diabetes'
        - EMQ themes are their titles without the leading number,
          e.g. 'hypertensive disorders of pregnancy'
      Leading numbers, & vs and, and — vs - are normalised before matching,
      so 'preterm labour & pprom' and 'preterm labour and pprom' both work.
   2. Check EVERY number and threshold against the current official guideline
      text (NICE recommendations page / RCOG Green-top PDF). Put the exact
      recommendation number on each item's ref.
   3. Never map a card to a topic it does not cover: no generic cards.
   4. Bullets may use <b>...</b> for emphasis and HTML entities (&ge; &lt; etc);
      the on-screen card and the saved image both handle them.

   The machinery below observes the two feedback boxes and does nothing else;
   it never touches question data or the gate.
   ========================================================================== */
(function () {
  'use strict';

  var CARDS = [
    {
      key: 'gdm',
      title: 'Gestational diabetes: when to start insulin',
      sub: 'NICE NG3 · Diabetes in pregnancy',
      items: [
        { h: 'Diagnosing GDM', ref: 'NG3 1.2.8', b: [
          'Fasting plasma glucose <b>&ge;5.6 mmol/L</b>',
          'or 2-hour plasma glucose <b>&ge;7.8 mmol/L</b>'
        ]},
        { h: 'FPG 7.0 mmol/L at diagnosis', ref: 'NG3 1.2.22', b: [
          '<b>Offer</b> immediate insulin, with or without metformin',
          'Plus diet and exercise changes'
        ]},
        { h: 'FPG 6.0&ndash;6.9 at diagnosis', ref: 'NG3 1.2.23', b: [
          '<b>Consider</b> immediate insulin &plusmn; metformin with complications such as macrosomia or hydramnios',
          'Plus diet and exercise changes'
        ]},
        { h: 'Glucose targets', ref: 'NG3 1.3.5&ndash;1.3.6', b: [
          'Fasting <b>&lt;5.3 mmol/L</b>',
          '1 hour after meals <b>&lt;7.8</b> · 2 hours <b>&lt;6.4 mmol/L</b>',
          'On insulin: keep above 4.0 mmol/L'
        ]}
      ],
      src: 'Source: NICE NG3, updated 16 Dec 2020',
      match: ['gestational diabetes']
    },
    {
      key: 'dm-preg',
      title: 'Diabetes in pregnancy: the numbers that decide care',
      sub: 'NICE NG3 · Diabetes in pregnancy',
      items: [
        { h: 'Before pregnancy', ref: 'NG3 1.1.18&ndash;1.1.20', b: [
          'Aim for HbA1c <b>&lt;48 mmol/mol (6.5%)</b> if achievable',
          'Above <b>86 mmol/mol (10%)</b>: strongly advise against pregnancy'
        ]},
        { h: 'Glucose targets', ref: 'NG3 1.3.5&ndash;1.3.6', b: [
          'Fasting <b>&lt;5.3 mmol/L</b>',
          '1 hour after meals <b>&lt;7.8</b> · 2 hours <b>&lt;6.4 mmol/L</b>',
          'On insulin: keep above 4.0 mmol/L'
        ]},
        { h: 'GDM treatment ladder', ref: 'NG3 1.2.18&ndash;1.2.21', b: [
          'FPG <b>&lt;7.0</b> at diagnosis: diet and exercise first',
          'Targets not met in <b>1&ndash;2 weeks</b>: offer metformin',
          'Still not met on metformin: add insulin'
        ]},
        { h: 'After the birth', ref: 'NG3 1.6.3, 1.6.11', b: [
          'Stop glucose-lowering therapy immediately after birth',
          'Fasting plasma glucose test <b>6&ndash;13 weeks</b> postnatal'
        ]}
      ],
      src: 'Source: NICE NG3, updated 16 Dec 2020',
      match: ['diabetes in pregnancy', 'pre-existing diabetes in pregnancy']
    },
    {
      key: 'htn',
      title: 'Hypertension in pregnancy: the NG133 numbers',
      sub: 'NICE NG133 · Hypertension in pregnancy',
      items: [
        { h: 'Treatment threshold', ref: 'NG133 1.3.8', b: [
          'Sustained <b>140/90 mmHg</b> or higher: offer antihypertensive treatment'
        ]},
        { h: 'Prevention of pre-eclampsia', ref: 'NG133 1.1.2&ndash;1.1.3', b: [
          'Aspirin <b>75&ndash;150 mg</b> daily from <b>12 weeks</b> until birth',
          'High risk, or more than 1 moderate risk factor'
        ]},
        { h: 'Target on treatment', ref: 'NG133 1.3.9&ndash;1.3.10', b: [
          'Aim for <b>135/85 mmHg</b>',
          'Labetalol, then nifedipine, then methyldopa'
        ]},
        { h: 'Severe hypertension 160/110', ref: 'NG133 tables 1.4 and 1.5', b: [
          'Admit, and offer treatment to every woman',
          'BP every <b>15&ndash;30 minutes</b> until below 160/110'
        ]}
      ],
      src: 'Source: NICE NG133, updated 17 Apr 2023',
      match: [
        'hypertension in pregnancy',
        'hypertensive disorders of pregnancy',
        'hypertension - postnatal management',
        'severe pre-eclampsia - management decisions'
      ]
    },
    {
      key: 'ctg',
      title: 'CTG in labour: the NG229 numbers',
      sub: 'NICE NG229 · Fetal monitoring in labour',
      items: [
        { h: 'Baseline rate', ref: 'NG229 1.4.15', b: [
          '<b>White: 110&ndash;160</b> beats a minute',
          'Amber: 100&ndash;109, or a rise of 20 or more since the start of labour or the last hourly review',
          '<b>Red: below 100 or above 160</b>'
        ]},
        { h: 'Variability', ref: 'NG229 1.4.18', b: [
          '<b>White: 5&ndash;25</b> beats a minute',
          'Amber: below 5 for 30&ndash;50 minutes, or above 25 for up to 10 minutes',
          '<b>Red: below 5 for over 50 minutes, above 25 for over 10 minutes, or sinusoidal</b>'
        ]},
        { h: 'Overall classification', ref: 'NG229 1.4.32', b: [
          '<b>Normal:</b> all four features white',
          '<b>Suspicious:</b> 1 amber feature',
          '<b>Pathological:</b> any red feature, or 2 or more amber'
        ]},
        { h: 'Prolonged deceleration', ref: 'NG229 1.5.9', b: [
          '<b>3 minutes or more:</b> urgent obstetric review, prepare for birth',
          '<b>Acute event</b> (cord prolapse, abruption, rupture): <b>expedite the birth</b>',
          'Persists to <b>9 minutes</b>: expedite; <b>sooner</b> if significant risk factors',
          'Recovery before 9 minutes: reassess the decision'
        ]}
      ],
      src: 'Source: NICE NG229, updated 25 Mar 2026',
      match: [
        'ctg & fetal monitoring',
        'ctg and fetal monitoring',
        'fetal monitoring - ctg classification (nice ng229)',
        'intrauterine resuscitation - actions for a pathological ctg'
      ]
    },
    {
      key: 'preterm',
      title: 'Preterm labour and PPROM: what to give, and when',
      sub: 'NICE NG25 · Preterm labour and birth',
      items: [
        { h: 'Maternal corticosteroids', ref: 'NG25 1.9.2&ndash;1.9.4', b: [
          '<b>Offer 24+0 to 33+6</b> weeks',
          '<b>Consider 34+0 to 35+6</b> weeks',
          'Single repeat course if more than 7 days and birth likely within 48 hours'
        ]},
        { h: 'Magnesium sulfate', ref: 'NG25 1.10.2&ndash;1.10.3', b: [
          '<b>Offer 24+0 to 29+6</b> weeks',
          '<b>Consider 30+0 to 33+6</b> weeks',
          'Not beyond 24 hours'
        ]},
        { h: 'Tocolysis', ref: 'NG25 1.8.2&ndash;1.8.3', b: [
          'Nifedipine: <b>offer 26+0 to 33+6</b> weeks',
          '<b>Consider at 24+0 to 25+6</b> weeks',
          'Intact membranes'
        ]},
        { h: 'PPROM antibiotics', ref: 'NG25 1.4.1, 1.4.3', b: [
          'Erythromycin <b>250 mg four times a day</b>, max 10 days or until labour',
          'Do not use co-amoxiclav'
        ]}
      ],
      src: 'Source: NICE NG25, updated 10 Jun 2022',
      match: [
        'preterm labour & pprom',
        'preterm labour and pprom',
        'prevention of preterm birth',
        'pprom - management',
        'preterm labour - management in labour'
      ]
    }
  ];

  var COLORS = ['#B3476B', '#2F5C9C', '#BE8A2F', '#8C3A6B', '#1F7A6B', '#C1622E', '#5B3A8C'];
  var PAGE = 'MRCOG Tools by Dr. Mostafa · facebook.com/1587736961080629';
  var AUTHOR = 'Dr. Mostafa ElGendy - MRCOG';

  function norm(s) {
    return String(s == null ? '' : s)
      .toLowerCase()
      .replace(/&amp;/g, 'and')
      .replace(/&/g, 'and')
      .replace(/[\u2014\u2013]/g, '-')
      .replace(/^\s*\d+\.\s*/, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  var MAP = {};
  CARDS.forEach(function (c) {
    (c.match || []).forEach(function (m) { MAP[norm(m)] = c; });
  });

  function esc(s) {
    return String(s).replace(/&(?![a-zA-Z#0-9]+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* ---------- on-screen card ---------- */

  function build(card) {
    var h = '';
    h += '<div class="gs-head"><div class="gs-kicker">Guideline Summary</div>';
    h += '<h4 class="gs-title">' + esc(card.title) + '</h4>';
    h += '<div class="gs-sub">' + esc(card.sub) + '</div></div>';
    h += '<div class="gs-body">';
    card.items.forEach(function (it, i) {
      var c = COLORS[i % COLORS.length];
      h += '<div class="gs-item" style="--c:' + c + '">';
      h += '<div class="gs-bar"><span class="gs-num">' + (i + 1) + '</span>';
      h += '<span class="gs-h">' + it.h + '</span>';
      h += '<span class="gs-ref">' + it.ref + '</span></div><ul>';
      it.b.forEach(function (b) { h += '<li>' + b + '</li>'; });
      h += '</ul></div>';
    });
    h += '</div>';
    h += '<div class="gs-foot"><span class="l">' + esc(card.src) + '</span>';
    h += '<span class="r">' + esc(AUTHOR) + '</span></div>';
    h += '<div class="gs-actions"><button type="button" class="gs-save" data-gs-save="' + card.key + '">' +
         '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M12 3v12m0 0l-4.5-4.5M12 15l4.5-4.5M4 20h16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
         'Save image</button></div>';
    return h;
  }

  function cardAfter(anchor) {
    var n = anchor && anchor.nextElementSibling;
    return (n && n.classList && n.classList.contains('gs')) ? n : null;
  }

  function place(anchor, key) {
    var card = MAP[key];
    var have = cardAfter(anchor);
    if (!card) { if (have) have.parentNode.removeChild(have); return; }
    if (have && have.getAttribute('data-k') === key) return;
    if (have) have.parentNode.removeChild(have);
    var d = document.createElement('section');
    d.className = 'gs';
    d.setAttribute('data-k', key);
    d.setAttribute('aria-label', 'Guideline summary');
    d.innerHTML = build(card);
    anchor.parentNode.insertBefore(d, anchor.nextSibling);
  }

  function topicOf(id) {
    var el = document.getElementById(id);
    return el ? norm(el.textContent) : '';
  }

  function sync() {
    var sbaSec = document.getElementById('sbaSection');
    var emqSec = document.getElementById('emqSection');
    var fb = document.getElementById('feedback');
    var qc = document.getElementById('quizCard');
    if (fb) {
      var shown = fb.classList.contains('show') && qc && !qc.classList.contains('hidden') &&
        !(sbaSec && sbaSec.classList.contains('hidden'));
      place(fb, shown ? topicOf('qTopic') : '');
    }
    var efb = document.getElementById('emqFeedback');
    if (efb) {
      var eshown = efb.classList.contains('show') && !(emqSec && emqSec.classList.contains('hidden'));
      place(efb, eshown ? topicOf('emqThemeTitle') : '');
    }
  }

  var queued = false;
  function queue() {
    if (queued) return;
    queued = true;
    setTimeout(function () { queued = false; sync(); }, 0);
  }

  function watch(el) {
    if (!el || !window.MutationObserver) return;
    new MutationObserver(queue).observe(el, { attributes: true, attributeFilter: ['class'] });
  }

  /* ---------- saved image ---------- */

  var FONT = '"GS-Poppins", Poppins, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
  var INK = '#2B2233', INK_STRONG = '#1E1727', CREAM = '#F6F1EA', LINE = '#E4D9C8';

  function plain(html) {
    var d = document.createElement('div');
    d.innerHTML = html;
    return d.textContent;
  }

  // split an html bullet into runs of {t, bold}
  function runs(html) {
    var out = [];
    var parts = String(html).split(/(<b>|<\/b>)/i);
    var bold = false;
    parts.forEach(function (p) {
      if (/^<b>$/i.test(p)) { bold = true; return; }
      if (/^<\/b>$/i.test(p)) { bold = false; return; }
      var t = plain(p);
      if (t) out.push({ t: t, bold: bold });
    });
    if (!out.length) out.push({ t: plain(html), bold: false });
    return out;
  }

  function rr(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arcTo(x + w, y, x + w, y + r, r);
    ctx.lineTo(x + w, y + h - r);
    ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
    ctx.lineTo(x + r, y + h);
    ctx.arcTo(x, y + h, x, y + h - r, r);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
    ctx.closePath();
  }

  function wrapRuns(ctx, rs, maxW) {
    var lines = [], line = [], w = 0;
    rs.forEach(function (run) {
      ctx.font = (run.bold ? '600 ' : '500 ') + BODY + 'px ' + FONT;
      var words = run.t.split(/(\s+)/);
      words.forEach(function (word) {
        if (!word) return;
        var ww = ctx.measureText(word).width;
        if (/^\s+$/.test(word)) {
          if (line.length) { line.push({ t: ' ', bold: run.bold, w: ctx.measureText(' ').width }); w += ctx.measureText(' ').width; }
          return;
        }
        if (w + ww > maxW && line.length) {
          lines.push(line); line = []; w = 0;
        }
        line.push({ t: word, bold: run.bold, w: ww });
        w += ww;
      });
    });
    if (line.length) lines.push(line);
    return lines;
  }

  function wrapText(ctx, text, font, maxW) {
    ctx.font = font;
    var words = String(text).split(' ');
    var lines = [], line = '';
    words.forEach(function (word) {
      var t = line ? line + ' ' + word : word;
      if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = word; }
      else line = t;
    });
    if (line) lines.push(line);
    return lines;
  }

  var W = 1080, PAD = 46, BODY = 26;
  var S = W / 1080;

  function layout(ctx, card, paint) {
    var x = PAD, w = W - PAD * 2, y = PAD;
    var headPad = 34;
    var kickerFont = '600 19px ' + FONT;
    var titleFont = '700 40px ' + FONT;
    var subFont = '500 22px ' + FONT;

    // header block
    var titleLines = wrapText(ctx, card.title, titleFont, w - headPad * 2);
    var subLines = wrapText(ctx, card.sub, subFont, w - headPad * 2);
    var headH = headPad + 24 + titleLines.length * 48 + 8 + subLines.length * 28 + headPad - 6;

    if (paint) {
      var g = ctx.createLinearGradient(x, y, x + w, y + headH);
      g.addColorStop(0, '#3A1A4C');
      g.addColorStop(0.55, '#4A2560');
      g.addColorStop(1, '#553070');
      ctx.fillStyle = g;
      rr(ctx, x, y, w, headH, 26);
      ctx.fill();

      ctx.textBaseline = 'top';
      ctx.fillStyle = '#C9A6D8';
      ctx.font = kickerFont;
      ctx.fillText('GUIDELINE SUMMARY', x + headPad, y + headPad);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = titleFont;
      var ty = y + headPad + 30;
      titleLines.forEach(function (ln) { ctx.fillText(ln, x + headPad, ty); ty += 48; });

      ctx.fillStyle = '#D9C6E4';
      ctx.font = subFont;
      ty += 4;
      subLines.forEach(function (ln) { ctx.fillText(ln, x + headPad, ty); ty += 28; });
    }
    y += headH + 22;

    // items
    card.items.forEach(function (it, i) {
      var c = COLORS[i % COLORS.length];
      var barH = 58;
      var bullets = [];
      it.b.forEach(function (b) { bullets.push(wrapRuns(ctx, runs(b), w - 46)); });
      var bodyH = 18;
      bullets.forEach(function (ls) { bodyH += ls.length * 38 + 8; });
      var itemH = barH + bodyH;

      if (paint) {
        ctx.fillStyle = '#FFFFFF';
        rr(ctx, x, y, w, itemH, 18);
        ctx.fill();
        ctx.strokeStyle = '#EADFCE';
        ctx.lineWidth = 2;
        rr(ctx, x, y, w, itemH, 18);
        ctx.stroke();

        ctx.save();
        rr(ctx, x, y, w, barH, 18);
        ctx.clip();
        ctx.fillStyle = c;
        ctx.fillRect(x, y, w, barH);
        ctx.restore();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(x + 30, y + barH / 2, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = c;
        ctx.font = '700 20px ' + FONT;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(i + 1), x + 30, y + barH / 2 + 1);
        ctx.textAlign = 'left';

        ctx.font = '600 24px ' + FONT;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(plain(it.h), x + 56, y + barH / 2 + 1);

        ctx.font = '500 18px ' + FONT;
        ctx.fillStyle = 'rgba(255,255,255,.85)';
        ctx.textAlign = 'right';
        ctx.fillText(plain(it.ref), x + w - 22, y + barH / 2 + 1);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';

        var by = y + barH + 16;
        bullets.forEach(function (ls, k) {
          ls.forEach(function (ln, j) {
            var bx = x + 26;
            if (j === 0) {
              ctx.fillStyle = c;
              ctx.beginPath();
              ctx.arc(bx + 2, by + 13, 4, 0, Math.PI * 2);
              ctx.fill();
            }
            var cx = bx + 18;
            ln.forEach(function (run) {
              ctx.font = (run.bold ? '600 ' : '500 ') + BODY + 'px ' + FONT;
              ctx.fillStyle = run.bold ? INK_STRONG : INK;
              ctx.fillText(run.t, cx, by);
              cx += run.w;
            });
            by += 38;
          });
          by += 8;
        });
      }
      y += itemH + 16;
    });

    // footer
    y += 4;
    var footFont = '500 18px ' + FONT;
    if (paint) {
      ctx.strokeStyle = LINE;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 4, y);
      ctx.lineTo(x + w - 4, y);
      ctx.stroke();

      ctx.font = footFont;
      ctx.fillStyle = '#7A6E5E';
      ctx.fillText(plain(card.src), x + 4, y + 16);
      ctx.fillStyle = '#5C5064';
      ctx.textAlign = 'right';
      ctx.fillText(PAGE, x + w - 4, y + 16);
      ctx.textAlign = 'left';
    }
    y += 46;

    return y + PAD;
  }

  function watermark(ctx, H) {
    ctx.save();
    ctx.font = '500 17px ' + FONT;
    ctx.fillStyle = 'rgba(90,55,105,.40)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(AUTHOR, W / 2, 22);
    ctx.fillText(AUTHOR, W / 2, H - 22);
    ctx.save();
    ctx.translate(20, H / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(AUTHOR, 0, 0);
    ctx.restore();
    ctx.save();
    ctx.translate(W - 20, H / 2);
    ctx.rotate(Math.PI / 2);
    ctx.fillText(AUTHOR, 0, 0);
    ctx.restore();
    ctx.restore();
  }

  function renderCard(card) {
    var probe = document.createElement('canvas').getContext('2d');
    var H = Math.round(layout(probe, card, false));
    var c = document.createElement('canvas');
    var dpr = 2;
    c.width = W * dpr;
    c.height = H * dpr;
    var ctx = c.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.fillStyle = CREAM;
    ctx.fillRect(0, 0, W, H);
    ctx.textBaseline = 'top';
    layout(ctx, card, true);
    watermark(ctx, H);
    return c;
  }

  function dataURLtoBlob(u) {
    var parts = u.split(','), mime = /:(.*?);/.exec(parts[0])[1];
    var bin = atob(parts[1]), n = bin.length, arr = new Uint8Array(n);
    for (var i = 0; i < n; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: mime });
  }

  function isIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function saveCard(key) {
    var card = null;
    for (var i = 0; i < CARDS.length; i++) if (CARDS[i].key === key) card = CARDS[i];
    if (!card) return;
    var canvas;
    try { canvas = renderCard(card); } catch (e) { return; }
    var name = 'MRCOG-Tools-guideline-summary-' + key + '.png';
    var url = canvas.toDataURL('image/png');

    if (isIOS() && navigator.canShare && window.File) {
      try {
        var file = new File([dataURLtoBlob(url)], name, { type: 'image/png' });
        if (navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: card.title }).catch(function () { download(url, name); });
          return;
        }
      } catch (e) { /* fall through */ }
    }
    download(url, name);
  }

  function download(url, name) {
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { document.body.removeChild(a); }, 1000);
  }

  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-gs-save]') : null;
    if (!b) return;
    e.preventDefault();
    saveCard(b.getAttribute('data-gs-save'));
  }, true);

  /* ---------- wiring ---------- */

  function init() {
    watch(document.getElementById('feedback'));
    watch(document.getElementById('emqFeedback'));
    var t = document.getElementById('qTopic');
    if (t && window.MutationObserver) {
      new MutationObserver(queue).observe(t, { childList: true, characterData: true, subtree: true });
    }
    document.addEventListener('click', function () { setTimeout(sync, 0); }, false);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') setTimeout(sync, 0);
    }, true);
    if (document.fonts && document.fonts.load) {
      document.fonts.load('500 26px GS-Poppins');
      document.fonts.load('600 26px GS-Poppins');
      document.fonts.load('700 40px GS-Poppins');
    }
    sync();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
