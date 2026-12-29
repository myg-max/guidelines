/* ============================================================================
   MRCOG Part 2 bank — study extras bundle
   Built from the separate feature files so the page loads one script and one
   stylesheet. Each feature below is an independent IIFE and adds its own
   toolbar button; the shared classes (.kn-*, .en-*, .mm-*, .ta-*) live in the
   matching stylesheet.
   Order: numbers cards, exam night, mind maps, tell them apart, daily 10.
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
    },
    'Postpartum haemorrhage (PPH)': {
      topics: ['Postpartum haemorrhage'],
      choices: [
        ['Prophylaxis after vaginal birth', 'Oxytocin 10 units IM, or 5 units IV, or 5 units oxytocin plus 500 micrograms ergometrine IM, immediately after birth and before cord clamping (NG235 1.10.11)'],
        ['Prophylaxis at caesarean birth', 'Offer carbetocin by slow IV injection (NG235 1.10.13)'],
        ['First-line treatment after oxytocin alone', 'Ergometrine IM (carboprost if contraindicated), or an oxytocin infusion as soon as IV access is available (NG235 Table 12)'],
        ['First-line treatment after oxytocin plus ergometrine', 'Carboprost IM, or an oxytocin infusion as soon as IV access is available (NG235 Table 12)']
      ],
      traps: [
        ['Tranexamic acid', 'Give in addition to a uterotonic: 1 g IV over 10 minutes, repeated after at least 30 minutes if bleeding continues (NG235 1.10.35)'],
        ['Oxytocin plus ergometrine', 'Contraindicated in severe hypertension, pre-eclampsia, eclampsia, or severe cardiac, hepatic or renal disease (NG235 1.10.9)'],
        ['Prolonged third stage', 'Not completed within 30 minutes of birth with active management, or 60 minutes with physiological management (NG235 1.10.20)'],
        ['Retained placenta', 'No umbilical vein agents, and no routine IV oxytocic unless she is bleeding excessively (NG235 1.10.22&ndash;1.10.24)']
      ]
    },
    'Anaemia and iron deficiency in pregnancy': {
      topics: ['Anaemia in pregnancy'],
      choices: [
        ['Iron deficiency on oral iron', '40&ndash;80 mg elemental iron every morning, with Hb checked at 2&ndash;3 weeks (BSH 2019, grade 2C)'],
        ['Nausea or epigastric discomfort on oral iron', 'Try alternate-day dosing or a preparation with lower iron content; avoid slow-release and enteric-coated forms (BSH 2019, grade 1A)'],
        ['Intolerant of, or not responding to, oral iron', 'Consider IV iron from the second trimester onwards (BSH 2019, grade 2B)'],
        ['Confirmed iron deficiency anaemia after 34 weeks with Hb below 100 g/L', 'Consider IV iron (BSH 2019, grade 1C)']
      ],
      traps: [
        ['Serum ferritin below 30 micrograms/L', 'Indicates iron deficiency; a higher level does not rule it out (BSH 2019, grade 2C)'],
        ['Hb back in the normal range', 'Continue iron for a further 3 months and until at least 6 weeks postpartum (BSH 2019, grade 1D)'],
        ['Hb below 70 g/L, significant symptoms, or gestation beyond 34 weeks', 'Escalate to specialist medical care (BSH 2019, grade 2B)'],
        ['Poor response to oral iron', 'Confirm compliance and look for folate deficiency or malabsorption before escalating (BSH 2019, grade 1A)']
      ]
    },
    'Intrahepatic cholestasis of pregnancy (ICP)': {
      topics: ['Obstetric cholestasis'],
      choices: [
        ['Mild ICP, peak bile acids 19&ndash;39 micromol/L, no other risk factors', 'Consider planned birth by 40 weeks, or ongoing antenatal care (GTG 43 8.1)'],
        ['Moderate ICP, peak bile acids 40&ndash;99 micromol/L', 'Consider planned birth at 38&ndash;39 weeks (GTG 43 8.1)'],
        ['Severe ICP, peak bile acids 100 micromol/L or more', 'Consider planned birth at 35&ndash;36 weeks (GTG 43 8.1)'],
        ['Peak bile acids 100 micromol/L or more in labour', 'Offer continuous electronic fetal monitoring (GTG 43 8.3)']
      ],
      traps: [
        ['Ursodeoxycholic acid', 'Do not offer routinely to reduce adverse perinatal outcomes: it does not prevent stillbirth (GTG 43 7.1)'],
        ['Fetal ultrasound and CTG', 'They do not predict or prevent stillbirth in ICP (GTG 43 6.2)'],
        ['Diagnosis', 'Itching of normal skin with peak random bile acids of 19 micromol/L or more; samples do not need to be fasting (GTG 43 4.1)'],
        ['Postnatal confirmation', 'Confirm at least 4 weeks after birth, with itching resolved and bile acids and LFTs back to normal (GTG 43 4.4, 9)']
      ]
    },
    'Venous thromboembolism (VTE) thromboprophylaxis in pregnancy': {
      topics: ['VTE in pregnancy'],
      choices: [
        ['Four or more current risk factors antenatally', 'Consider prophylactic LMWH throughout pregnancy (GTG 37a, executive summary)'],
        ['Three current risk factors antenatally', 'Consider prophylactic LMWH from 28 weeks (GTG 37a, executive summary)'],
        ['Two or more risk factors postnatally', 'Consider prophylactic LMWH for at least 10 days (GTG 37a, executive summary)'],
        ['Booking BMI 50 kg/m2 or more', 'Offer LMWH during pregnancy and for 6 weeks postpartum (RCOG GTG 37a position statement, 2026)']
      ],
      traps: [
        ['Admitted to hospital while pregnant', 'Offer LMWH unless contraindicated, for example imminent labour or active bleeding (GTG 37a, executive summary)'],
        ['Hyperemesis gravidarum', 'Offer LMWH and give it within 72 hours (NHS MCB, as cited in the RCOG GTG 37a position statement, 2026)'],
        ['Admitted with hyperemesis or another transient condition associated with immobility', 'LMWH for the duration of the increased risk: continue until the transient risk factor has resolved and for a further week (RCOG GTG 37a position statement, 2026)'],
        ['Prophylactic dose', 'Weight-banded, not a flat 40 mg: enoxaparin 40 mg below 100 kg, 60 mg at 100&ndash;129 kg, 80 mg at 130&ndash;169 kg, 0.6 mg/kg at 170 kg or more (RCOG GTG 37a position statement, Table 1)']
      ]
    },
    'Maternal sepsis': {
      topics: ['Sepsis in pregnancy'],
      choices: [
        ['One or more high-risk criteria', 'Senior clinical decision maker assesses immediately, bloods including lactate and cultures, broad-spectrum antibiotics within 1 hour (NG255 1.7.2&ndash;1.7.3)'],
        ['High-risk criteria with lactate above 4 mmol/L or systolic BP 90 mmHg or less', 'IV fluid bolus within 1 hour and referral to critical care (NG255 1.7.4)'],
        ['Two or more moderate-to-high-risk criteria with lactate above 2 mmol/L or acute kidney injury', 'Treat as high risk, with the same 1-hour pathway (NG255 1.7.11)']
      ],
      traps: [
        ['Lactate 2&ndash;4 mmol/L with any high-risk criterion', 'Still a fluid bolus within 1 hour (NG255 1.7.5)'],
        ['Monitoring', 'Continuous, or at least every 30 minutes, using a maternity track-and-trigger system (NG255 1.7.7)'],
        ['No response within 1 hour of an intervention', 'Alert a consultant to attend in person (NG255 1.7.9)'],
        ['Two or more moderate-to-high-risk criteria, lactate 2 mmol/L or less, no acute kidney injury', 'Senior decision maker reviews the need for antibiotics within 3 hours (NG255 1.7.12)']
      ]
    },
    'Contraception timings': {
      topics: ['Contraception'],
      choices: [
        ['Implant, injectable or progestogen-only pill after childbirth', 'Can start at any time, including immediately after delivery (FSRH Contraception After Pregnancy 2017)'],
        ['Intrauterine contraception after childbirth', 'Insert within 10 minutes of placental delivery, or within 48 hours of an uncomplicated birth; after 48 hours wait until 28 days (FSRH CaP 2017)'],
        ['Combined hormonal contraception, not breastfeeding and no VTE risk factors', 'Wait until 21 days after childbirth (FSRH CaP 2017)'],
        ['Emergency contraception', 'Copper IUD is the most effective: insert up to 5 days after the first unprotected sex in the cycle, or up to 5 days after the earliest likely date of ovulation, whichever is later; ulipristal acetate to 120 hours; levonorgestrel to 72 hours (FSRH Emergency Contraception 2017, amended April 2026)']
      ],
      traps: [
        ['CHC with any postnatal VTE risk factor', 'Do not use within 6 weeks of birth, whether breastfeeding or not (FSRH CaP 2017)'],
        ['Ulipristal acetate for emergency contraception', 'Wait 5 days before starting hormonal contraception (FSRH EC 2017, amended April 2026)'],
        ['Emergency contraception after childbirth', 'Needed from day 21; the copper IUD for emergency contraception is safe from 28 days (FSRH CaP 2017)'],
        ['Intrauterine contraception with postpartum sepsis', 'UKMEC category 4: do not insert (FSRH CaP 2017, UKMEC table)']
      ]
    },
    'Menopause & HRT': {
      source: 'NICE NG23 Menopause: identification and management (published 2015, updated November 2024)',
      topics: ['Menopause & HRT'],
      choices: [
        ['Vasomotor symptoms', 'Offer HRT (NG23 1.5.1)'],
        ['HRT and a uterus', 'Offer combined HRT; oestrogen-only only after a total hysterectomy (NG23 1.8.1)'],
        ['HRT contraindicated, or she prefers not to take it', 'Consider menopause-specific CBT; fezolinetant is an option when HRT is unsuitable (NG23 1.5.2&ndash;1.5.3)'],
        ['Genitourinary symptoms', 'Offer vaginal oestrogen; non-hormonal moisturisers or lubricants if it is contraindicated or declined (NG23 1.5.5, 1.5.9)']
      ],
      traps: [
        ['Diagnosing menopause at 45 or over', 'No laboratory tests: 12 months without a period, or symptoms after hysterectomy (NG23 1.3.1, 1.3.4)'],
        ['FSH', 'Not to diagnose menopause on combined or high-dose progestogen contraception; consider it only at 40&ndash;45 with symptoms, or under 40 when premature ovarian insufficiency is suspected (NG23 1.3.5&ndash;1.3.6)'],
        ['SSRIs, SNRIs or clonidine', 'Not first line for vasomotor symptoms alone (NG23 1.5.4)'],
        ['Reviewing HRT', 'At 3 months, then annually; there is no arbitrary limit on how long it can be taken (NG23 1.9.2)'],
        ['Vaginal laser', 'Not offered outside a randomised controlled trial (NG23 1.5.20)']
      ]
    },
    'Heavy menstrual bleeding & AUB': {
      source: 'NICE NG88 Heavy menstrual bleeding: assessment and management (published 2018, updated 2020)',
      topics: ['Heavy menstrual bleeding & AUB'],
      choices: [
        ['No identified pathology, fibroids under 3 cm, or adenomyosis', 'Consider an LNG-IUS as the first treatment (NG88 1.5.2)'],
        ['LNG-IUS declined or unsuitable', 'Tranexamic acid, NSAIDs, combined hormonal contraception or cyclical oral progestogens (NG88 1.5.3)'],
        ['Submucosal fibroids', 'Consider hysteroscopic removal (NG88 1.5.7)'],
        ['Fibroids 3 cm or more in diameter', 'Refer to specialist care for further investigation and treatment options (NG88 1.5.8)']
      ],
      traps: [
        ['Full blood count', 'Do it for every woman with HMB, in parallel with any treatment offered (NG88 1.2.6)'],
        ['LNG-IUS counselling', 'Expect bleeding to change in the first cycles, and wait at least 6 cycles to judge benefit (NG88 1.4.3)'],
        ['Physical examination', 'Not needed before pharmacological treatment unless an LNG-IUS is chosen (NG88 1.2.3)'],
        ['MRI and saline infusion sonography', 'Neither is a first-line investigation for HMB (NG88 1.3)']
      ]
    },
    'Early pregnancy: ectopic & miscarriage': {
      source: 'NICE NG126 Ectopic pregnancy and miscarriage: diagnosis and initial management (published 2019, updated June 2026)',
      topics: ['Early pregnancy: ectopic & miscarriage'],
      choices: [
        ['Stable and pain free, mass under 35 mm, no heartbeat, hCG 1,000 IU/L or less', 'Offer expectant management (NG126 1.14.1)'],
        ['The same criteria with hCG above 1,000 and below 1,500 IU/L', 'Consider expectant management (NG126 1.14.2)'],
        ['No significant pain, unruptured mass under 35 mm, no heartbeat, hCG below 1,500 IU/L', 'Offer systemic methotrexate; offer surgery if she does not want it (NG126 1.15.1)'],
        ['The same criteria with hCG 1,500 to below 5,000 IU/L', 'Offer the choice of methotrexate or surgery (NG126 1.15.3)'],
        ['Confirmed miscarriage', 'Expectant management for 7 to 14 days is first line (NG126 1.10.2)']
      ],
      traps: [
        ['Significant pain, mass 35 mm or more, a visible heartbeat, or hCG 5,000 IU/L or more', 'Surgery is first line (NG126 1.15.2)'],
        ['hCG after methotrexate', 'Days 4 and 7, then weekly until negative (NG126 1.15.4)'],
        ['Vaginal bleeding with a previous miscarriage', 'Vaginal micronised progesterone 400 mg twice daily, continued to 16 weeks if a heartbeat is seen (NG126 1.9.2&ndash;1.9.3)'],
        ['Anti-D at 11+6 weeks or less', 'Do not give it for ectopic pregnancy, miscarriage or threatened miscarriage (NG126 1.18)'],
        ['Anti-D at 12+0 to 12+6 weeks having medical or surgical management', 'Offer at least 250 IU to RhD-negative women (NG126 1.18)']
      ]
    },
    'Multiple pregnancy': {
      source: 'NICE NG137 Twin and triplet pregnancy (published 2019)',
      topics: ['Multiple pregnancy'],
      choices: [
        ['Determining chorionicity', 'At the first trimester scan, ideally 11+2 to 14+1 weeks (NG137 1.1)'],
        ['Uncomplicated DCDA twins', 'Offer planned birth at 37 weeks (NG137 1.9.9)'],
        ['Uncomplicated MCDA twins', 'Offer planned birth at 36 weeks, after considering antenatal corticosteroids (NG137 1.9.10)'],
        ['Uncomplicated MCMA twins', 'Planned birth between 32+0 and 33+6 weeks (NG137 1.9.10)']
      ],
      traps: [
        ['Chorionicity cannot be determined', 'Manage as a monochorionic pregnancy until proven otherwise (NG137 1.1)'],
        ['3D ultrasound', 'Do not use it to determine chorionicity (NG137 1.1)'],
        ['Declining planned birth at the recommended time', 'Weekly specialist review with scan, amniotic fluid and umbilical artery Doppler, plus fortnightly growth scans (NG137 1.9.12)'],
        ['Spontaneous preterm birth', 'About 60 in 100 twin pregnancies give birth before 37 weeks (NG137 1.9)']
      ]
    },
    'Endometriosis': {
      source: 'ESHRE Endometriosis Guideline (2022)',
      topics: ['Endometriosis'],
      choices: [
        ['Suspected endometriosis', 'Use imaging, ultrasound or MRI, in the diagnostic work-up (ESHRE 2022 rec 5)'],
        ['Negative imaging, or empirical treatment unsuccessful or inappropriate', 'Consider laparoscopy for diagnosis and treatment (ESHRE 2022 rec 6)'],
        ['Endometriosis-associated pain', 'Offer hormone treatment: combined hormonal contraceptives, progestogens, GnRH agonists or GnRH antagonists (ESHRE 2022 rec 11)'],
        ['Endometrioma at surgery', 'Perform ovarian cystectomy, not drainage and electrocoagulation (ESHRE 2022 rec 64)']
      ],
      traps: [
        ['Laparoscopy', 'No longer the diagnostic gold standard (ESHRE 2022, table of changes)'],
        ['Biomarkers', 'Do not use endometrial tissue, blood, menstrual or uterine fluid biomarkers to diagnose endometriosis (ESHRE 2022 rec 4)'],
        ['A normal clinical examination', 'Still take further diagnostic steps, including imaging (ESHRE 2022 rec 3)'],
        ['After surgery', 'Offer a 52 mg LNG-IUS or a combined hormonal contraceptive for at least 18&ndash;24 months to prevent recurrence (ESHRE 2022 rec 65)'],
        ['After endometrioma surgery, not trying to conceive', 'Offer long-term hormone treatment to prevent recurrence (ESHRE 2022 rec 66)']
      ]
    },
    'PCOS': {
      source: 'International Evidence-based Guideline for the Assessment and Management of PCOS (2023)',
      topics: ['PCOS'],
      choices: [
        ['Irregular cycles with hyperandrogenism in an adult', 'That combination is enough: ovarian ultrasound is not needed for diagnosis (PCOS 2023 rec 1.4.9)'],
        ['Defining polycystic ovarian morphology in adults', 'AMH may be used instead of ultrasound, but not both (PCOS 2023 rec 1.5.1, 1.5.5)'],
        ['Anovulatory infertility with no other infertility factors', 'Letrozole is the first-line pharmacological treatment for ovulation induction (PCOS 2023 rec 5.3.1)'],
        ['Hirsutism or irregular cycles in a reproductive-age adult', 'Combined oral contraceptive pills can be recommended (PCOS 2023 rec 4.2.1)']
      ],
      traps: [
        ['AMH as a single test', 'Not for diagnosing PCOS, and not yet in adolescents (PCOS 2023 rec 1.5.3&ndash;1.5.4)'],
        ['Letrozole versus clomiphene', 'Use letrozole rather than clomiphene: better ovulation, pregnancy and live birth rates (PCOS 2023 rec 5.4.5.1)'],
        ['Biochemical hyperandrogenism while on the pill', 'Hard to assess; if it is essential, withdraw the pill for at least 3 months and cover contraception (PCOS 2023 practice point 1.2.6)'],
        ['An adolescent with features but not meeting criteria', 'Consider increased risk and reassess at or before full reproductive maturity (PCOS 2023 practice point 1.1.4)']
      ]
    },
    'Urogynaecology': {
      source: 'NICE NG123 Urinary incontinence and pelvic organ prolapse in women (published 2019)',
      topics: ['Urogynaecology'],
      choices: [
        ['Stress or mixed urinary incontinence', 'Offer supervised pelvic floor muscle training for at least 3 months as first line (NG123 1.4.4)'],
        ['Urgency or mixed urinary incontinence', 'Offer bladder training for at least 6 weeks as first line (NG123 1.4.11)'],
        ['Stress incontinence after non-surgical measures have failed, and she wants surgery', 'Offer a choice of colposuspension (open or laparoscopic) or an autologous rectus fascial sling, with the retropubic mid-urethral mesh sling as a further option (NG123 1.5.2)'],
        ['Overactive bladder with genitourinary symptoms of menopause', 'Offer vaginal oestrogen (NG123 1.4.37)']
      ],
      traps: [
        ['Duloxetine', 'Not first line, and not routinely second line: only if she prefers drug treatment to surgery or surgery is unsuitable (NG123 1.4.35)'],
        ['Systemic HRT', 'Do not offer it to treat urinary incontinence (NG123 1.4.36)'],
        ['Top-down retropubic mesh sling and single-incision short sling', 'Only as part of a clinical trial (NG123 1.5)'],
        ['Pelvic floor muscle training dose', 'At least 8 contractions, 3 times a day (NG123 1.4.5)'],
        ['Electrical stimulation and biofeedback', 'Not routine; consider them for women who cannot actively contract the pelvic floor (NG123 1.4.8&ndash;1.4.10)']
      ]
    },
    'Recurrent miscarriage & APS': {
      source: 'ESHRE Guideline on Recurrent Pregnancy Loss (update 2022, published January 2023)',
      topics: ['Recurrent miscarriage & APS'],
      choices: [
        ['Antiphospholipid syndrome with three or more pregnancy losses', 'Low-dose aspirin 75&ndash;100 mg daily from before conception plus prophylactic heparin from a positive pregnancy test (ESHRE RPL 2022 rec 45)'],
        ['Antiphospholipid syndrome with two losses', 'Anticoagulant treatment only within clinical research (ESHRE RPL 2022 rec 46)'],
        ['Overt hypothyroidism', 'Treat with levothyroxine (ESHRE RPL 2022 rec 47)'],
        ['An abnormal fetal or parental karyotype', 'Offer genetic counselling and information on the treatment options (ESHRE RPL 2022 rec 42&ndash;43)']
      ],
      traps: [
        ['Hereditary thrombophilia', 'No antithrombotic prophylaxis outside research or VTE prevention (ESHRE RPL 2022 rec 44)'],
        ['Progesterone for unexplained recurrent loss', 'Insufficient evidence to recommend it (ESHRE RPL 2022 rec 52)'],
        ['Euthyroid women with thyroid antibodies', 'Do not treat with levothyroxine (ESHRE RPL 2022 rec 51)'],
        ['What counts as recurrent loss', 'Two or more pregnancy losses, excluding ectopic and molar pregnancy (ESHRE RPL 2022)'],
        ['Subclinical hypothyroidism', 'Treatment may reduce miscarriage, but the evidence is limited: weigh benefit against risk (ESHRE RPL 2022 rec 48)']
      ]
    },
    'Subfertility & assisted reproduction': {
      source: 'NICE NG257 Fertility problems: assessment and treatment (published 31 March 2026)',
      topics: ['Subfertility & assisted reproduction'],
      choices: [
        ['Access to IVF', 'Offer IVF before the 42nd birthday with a diagnosed cause that other treatment cannot fix, or unexplained infertility after 2 years, or 12 cycles of artificial insemination with at least 6 by IUI (NG257 1.39.3)'],
        ['Under 40 and eligible for IVF', 'Offer an initial 3 full cycles; finish a current cycle if she turns 40 but offer no more (NG257 1.39.6)'],
        ['Hypogonadotropic hypogonadism', 'Offer gonadotrophins with luteinising hormone activity, or gonadotrophin releasing hormone, to induce ovulation (NG257 1.30.2)'],
        ['Ovulatory disorder due to hyperprolactinaemia', 'Offer cabergoline (NG257 1.32.1)']
      ],
      traps: [
        ['Mild tubal disease', 'Consider tubal surgery where the expertise is available (NG257 1.34.1)'],
        ['Gonadotrophin ovulation induction', 'Warn about multiple pregnancy and ovarian hyperstimulation, and monitor with ovarian ultrasound (NG257 1.33.1&ndash;1.33.2)'],
        ['PCOS ovulation induction', 'The 2026 guideline removed its PCOS recommendations because a separate NICE PCOS guideline is in development (NG257 1.31)'],
        ['What counts as a full IVF cycle', 'One episode of ovarian stimulation plus transfer of any fresh and frozen embryos (NG257 1.39.4)']
      ]
    },
    'Shoulder dystocia': {
      source: 'RCOG Green-top Guideline No. 42 Shoulder dystocia (2026 edition)',
      topics: ['Shoulder dystocia'],
      choices: [
        ['Recognition', 'Call for help, discourage maternal pushing, and state clearly that this is shoulder dystocia (GTG 42 6.3.1)'],
        ['First manoeuvres', 'External manoeuvres: McRoberts and suprapubic pressure first (GTG 42 6.3.1)'],
        ['Episiotomy', 'Only if vaginal access cannot easily be achieved for internal manoeuvres (GTG 42 6.3.1)'],
        ['After a previous shoulder dystocia', 'Planned caesarean or vaginal birth can both be appropriate, decided jointly with the woman (GTG 42, key recommendations)']
      ],
      traps: [
        ['Fundal pressure', 'Do not use it (GTG 42 6.3.1)'],
        ['Traction', 'Routine axial traction can be used to diagnose it; any other form or direction of traction should be avoided (GTG 42, key recommendations)'],
        ['Time spent on each manoeuvre', 'There is no need to try each one for 30 seconds: move straight to the next if it fails (GTG 42 6.3.1)'],
        ['Prediction and prevention', 'It cannot be predicted or prevented, so be prepared at every birth (GTG 42, key recommendations)'],
        ['Training', 'All maternity staff should train in shoulder dystocia at least annually (GTG 42, key recommendations)']
      ]
    },
    'Intrapartum care': {
      source: 'NICE NG235 Intrapartum care (published 2023, updated 2026)',
      topics: ['Intrapartum care'],
      choices: [
        ['Suspected delay in the established first stage', 'Assess all aspects of progress: dilatation, descent and rotation, and contraction strength, duration and frequency (NG235 1.8.42)'],
        ['Delay suspected at vaginal examination', 'Repeat the examination 2 hours later and diagnose delay if progress is less than 1 cm (NG235 1.8.45)'],
        ['Delay diagnosed with intact membranes', 'Consider amniotomy, explaining that it shortens labour by about an hour and may increase the strength and pain of contractions (NG235 1.8.46)'],
        ['Birth with forceps or ventouse', 'Offer a single dose of intravenous co-amoxiclav within 6 hours after cord clamping (NG235 1.9.43)']
      ],
      traps: [
        ['Routine amniotomy', 'Do not perform it when labour is progressing without complications or concerns (NG235 1.8)'],
        ['Early amniotomy plus oxytocin', 'Do not use them routinely in combination (NG235 1.8)'],
        ['Amniotomy alone', 'Not a reason to transfer to obstetric-led care (NG235 1.8)'],
        ['No progress 2 hours after amniotomy', 'Diagnose delay and transfer to obstetric-led care (NG235 1.8)']
      ]
    },
    'Postnatal care': {
      source: 'NICE NG194 Postnatal care (published 2021)',
      topics: ['Postnatal care'],
      choices: [
        ['Every postnatal contact', 'Ask about general health and concerns, and cover mental health, physical symptoms, pelvic floor exercises, contraception and safeguarding (NG194 1.2.1)'],
        ['Each midwife contact', 'Assess physical health: infection, pain, bleeding, bladder and bowel, breasts, thromboembolism, anaemia and pre-eclampsia (NG194 1.2.3)'],
        ['First postnatal contact', 'Teach the red flags: heavy bleeding, fever or offensive discharge, leg swelling or breathlessness, and to seek advice without delay (NG194 1.2.4)'],
        ['Confirmed or suspected puerperal sepsis', 'Follow the suspected sepsis in pregnancy guideline, and assess the baby for infection (NG194 1.2)']
      ],
      traps: [
        ['Psychological wellbeing', 'Assess it at every contact, following the antenatal and postnatal mental health guideline (NG194 1.2.2)'],
        ['Persistent or worsening perineal pain in the first weeks', 'May be associated with depression, long-term pain and psychosexual difficulties (NG194 1.2)'],
        ['Ethnicity and deprivation', 'MBRRACE-UK: maternal death risk is up to 4 times higher in black women and more than 2.5 times higher in the most deprived areas (NG194 1.1.2)'],
        ['Pre-eclampsia after birth', 'Still a postnatal concern: it is on the list checked at every midwife contact (NG194 1.2.3)']
      ]
    },
    'Endometrial & ovarian cancer': {
      source: 'NICE NG12 Suspected cancer: recognition and referral (updated 2026)',
      sources: [
        'Referral: NICE NG12 (updated 2026)',
        'Staging &amp; treatment: BGCS uterine cancer guidelines (2021) and BGCS ovarian/tubal/peritoneal guidelines (2017)'
      ],
      topics: ['Endometrial & ovarian cancer'],
      choices: [
        ['40 or over with persistent symptoms suggesting ovarian cancer', 'Measure CA125 in primary care (NG12 1.5.8)'],
        ['39 or under with persistent symptoms', 'Do not rely on CA125 alone: arrange an ultrasound scan (NG12 1.5.6&ndash;1.5.7)'],
        ['55 or over with unexplained post-menopausal bleeding that cannot be attributed to HRT', 'Suspected cancer pathway referral for endometrial cancer (NG12 1.5.12)'],
        ['55 or over with unexplained vaginal discharge, thrombocytosis or visible haematuria', 'Consider an urgent direct access ultrasound scan (NG12 1.5.13)']
      ],
      traps: [
        ['CA125 in the under-40s', 'Not accurate enough in that age group to guide decisions on its own (NG12 1.5.6)'],
        ['An ultrasound scan that suggests ovarian cancer', 'Refer to a gynaecological cancer service on a suspected cancer pathway (NG12 1.5.11)'],
        ['A normal ultrasound with symptoms that persist', 'Investigate other causes and safety-net her, rather than simply reassuring (NG12 1.5.8)'],
        ['Bleeding attributable to HRT', 'The 55-and-over referral is for bleeding that cannot be attributed to HRT (NG12 1.5.12)']
      ],
      factsLabel: 'Staging &amp; treatment',
      facts: [
        ['Endometrial: presumed FIGO IA, endometrioid G1/G2', 'May be operated on by a gynaecologist at a Gynaecological Cancer Diagnostic Unit who is a core member of the SMDT (BGCS uterine 2021, Grade D)'],
        ['Endometrial: serous, clear cell, carcinosarcoma, endometrioid G3, or suspected FIGO IB or above', 'Surgery at a cancer centre by a subspecialty-trained surgeon who is a core member of the SMDT (BGCS uterine 2021, Grade D)'],
        ['Endometrial: staging imaging', 'Chest imaging in all women; CT chest/abdomen/pelvis for high-grade histology or deep myometrial invasion (BGCS uterine 2021, Grade D)'],
        ['Endometrial: nodal staging', 'Sentinel lymph node biopsy should replace lymphadenectomy of non-bulky nodes (BGCS uterine 2021, Grade B)'],
        ['Endometrial: adjuvant radiotherapy', 'EBRT plus brachytherapy for high grade, deep myometrial invasion and/or stage II; brachytherapy alone for low grade stage I without deep invasion (BGCS uterine 2021, Grade B)'],
        ['Ovarian: stage I&ndash;II', 'Aim is complete macroscopic resection with adequate surgical staging (BGCS ovarian 2017, Grade A)'],
        ['Ovarian: adequate staging surgery', 'Washings before manipulating the tumour, bilateral salpingo-oophorectomy, total hysterectomy, peritoneal biopsies from the para-colic and sub-diaphragmatic spaces, omentectomy, and pelvic plus para-aortic node assessment up to the origin of the ovarian vessels (BGCS ovarian 2017, Grade B)'],
        ['Ovarian: mucinous tumour', 'Lymph node dissection is not warranted; appendicectomy should be performed (BGCS ovarian 2017, Grade B)'],
        ['Ovarian: advanced disease', 'Aim at complete cytoreduction of all visible disease if she is fit; bulky nodes removed if that completes clearance (BGCS ovarian 2017, Grade A&ndash;B)'],
        ['Ovarian: neoadjuvant chemotherapy', 'Three cycles of platinum-based chemotherapy then interval debulking is non-inferior to primary debulking, with less morbidity where disease burden is high (BGCS ovarian 2017, Grade A)'],
        ['Ovarian: genetics', 'High-grade serous or G3 endometrioid histology carries a >10% BRCA risk: offer clinical genetics counselling and testing (BGCS ovarian 2017, Grade C)'],
        ['Ovarian: CA125/CEA ratio below 25 with raised CA19-9', 'May indicate a gastrointestinal primary: consider bidirectional endoscopy before upfront debulking (BGCS ovarian 2017, Grade B)']
      ]
    },
    'Antenatal care, placenta & growth': {
      source: 'NICE NG201 Antenatal care (published 2021)',
      topics: ['Antenatal care, placenta & growth'],
      choices: [
        ['The booking appointment', 'By 10 weeks: measure height and weight for BMI, and take blood for full blood count, blood group and rhesus D status (NG201 1.2.12)'],
        ['Dating scan', '11+2 to 14+1 weeks: gestational age, multiple pregnancy, and aneuploidy screening if she opts for it (NG201 1.2.14)'],
        ['Anomaly scan', '18+0 to 20+6 weeks: fetal anomalies and placental location (NG201 1.2.15)'],
        ['The 28-week appointment', 'Full blood count, blood group and antibodies, plus anti-D prophylaxis for rhesus D-negative women not known to be sensitised (NG201 1.2.16)']
      ],
      traps: [
        ['Symphysis-fundal height', 'From 24+0 weeks at every antenatal appointment, but no more often than every 2 weeks, in a singleton pregnancy (NG201 1.2.30)'],
        ['Fundal height measuring small for gestational age', 'Offer an ultrasound scan for fetal growth and wellbeing; how urgent it is depends on additional risk factors (NG201 1.2.32)'],
        ['Unexplained vaginal bleeding with an unknown placental site', 'Offer placental localisation by ultrasound (NG201 1.4.19)'],
        ['Alcohol in pregnancy', 'There is no known safe level: the safest approach is to avoid it altogether (NG201 1.3.10)']
      ]
    },
    'Induction of labour': {
      source: 'NICE NG207 Induced labour (published 2021, updated 2025)',
      topics: ['Labour, birth & general gynaecology'],
      choices: [
        ['Bishop score of 6 or less', 'Offer dinoprostone (vaginal tablet, gel or controlled-release system) or low-dose 25 microgram oral misoprostol (NG207 1.3.7)'],
        ['Bishop score of 6 or less when prostaglandins are unsuitable, or she chooses it', 'Consider a mechanical method such as a balloon catheter or osmotic cervical dilator (NG207 1.3.8)'],
        ['Bishop score of more than 6', 'Offer amniotomy with an intravenous oxytocin infusion (NG207 1.3.9)'],
        ['Membrane sweep', 'Discuss it at antenatal visits after 39+0 weeks and take verbal consent before the examination (NG207 1.3.2)']
      ],
      traps: [
        ['Previous caesarean birth', 'Dinoprostone and misoprostol are contraindicated by their marketing authorisations with a uterine scar; discuss the methods so she can choose (NG207 1.2.17)'],
        ['Uterine hyperstimulation', 'Give no further medication or remove the vaginal product where possible, and consider tocolysis (NG207 1.7.1)'],
        ['A previous low-lying placenta', 'Check previous scans for it before a membrane sweep and before induction (NG207 1.7.6)'],
        ['Preterm prelabour rupture of membranes at term, choosing expectant management', 'Offer induction if labour has not started after about 24 hours, and respect her decision to wait longer (NG207 1.2.14&ndash;1.2.15)']
      ]
    },
    'Cervical screening & cancer': {
      source: 'NHS Cervical Screening Programme: programme and colposcopy management (chapter 2 referral pathways, chapter 4 samples, chapter 6 follow-up)',
      topics: ['Cervical screening & cancer'],
      choices: [
        ['?invasion, high-grade dyskaryosis, ?glandular neoplasia, or borderline changes in endocervical cells', 'Refer on a 2-week-wait pathway: at least 93% must be offered colposcopy within 2 weeks (CSP chapter 2)'],
        ['Low-grade dyskaryosis, borderline squamous changes, persistent hrHPV with negative cytology, or persistent inadequate samples', 'Refer on the 18-week pathway: at least 99% must be offered colposcopy within 6 weeks (CSP chapter 2)'],
        ['An inadequate cytology sample or an unavailable hrHPV result', 'Repeat the sample in no less than 3 months (CSP 4.2)'],
        ['Two consecutive HPV-unavailable or inadequate cytology results, in any combination', 'Refer to colposcopy (CSP 4.2)']
      ],
      traps: [
        ['Inadequate cytology at the 24-month repeat test', 'This is the exception to repeating again: refer to colposcopy (CSP 4.2)'],
        ['Remaining hrHPV positive with negative or inadequate cytology at 24 months', 'Refer to colposcopy (CSP 4.1)'],
        ['A cervix that looks suspicious, or symptoms consistent with cervical cancer', 'Refer to colposcopy to be seen within 2 weeks, in at least 93% of cases (CSP chapter 2)'],
        ['CGIN completely excised at first or repeat excision', 'Test of cure at 6 months, then a second sample 12 months later; if both are hrHPV negative, discharge or recall in 3 years (CSP 6.2)']
      ]
    },
    'Sexual health': {
      source: 'FSRH Clinical Guideline: Emergency Contraception (March 2017, amended April 2026)',
      topics: ['Sexual health'],
      choices: [
        ['She needs emergency contraception', 'The copper IUD is the most effective method; discuss all methods and give oral EC at the time of referral for an IUD in case it cannot be inserted (FSRH EC, Grade C)'],
        ['Ulipristal acetate 30 mg', 'Effective up to 120 hours after unprotected sex (FSRH EC, Grade B)'],
        ['Levonorgestrel 1.5 mg', 'Licensed up to 72 hours, and the evidence suggests it is ineffective more than 96 hours after unprotected sex (FSRH EC, Grade B)'],
        ['Breastfeeding and a single dose of ulipristal acetate', 'No interruption of breastfeeding is necessary (FSRH EC, Grade D)']
      ],
      traps: [
        ['Oral emergency contraception taken after ovulation', 'The available evidence suggests it is ineffective (FSRH EC, Grade B)'],
        ['Higher body weight or BMI', 'May reduce the effectiveness of oral EC, particularly levonorgestrel; the copper IUD is not affected but carries a higher expulsion risk (FSRH EC, Grade C)'],
        ['Enzyme-inducing drugs', 'Offer a copper IUD if appropriate; 3 mg levonorgestrel can be considered but its effectiveness is unknown, and a double dose of ulipristal is not recommended (FSRH EC, Grade D)'],
        ['After oral EC', 'It gives no cover for further unprotected sex: discuss ongoing contraception and how to access it (FSRH EC)']
      ]
    },
    'Fetal monitoring in labour': {
      source: 'NICE NG229 Fetal monitoring in labour (published 2022, updated 2026)',
      topics: ['Labour, birth & general gynaecology'],
      choices: [
        ['Low risk of complications, established first stage', 'Intermittent auscultation immediately after a palpated contraction for at least 1 minute, repeated at least every 15 minutes (NG229 1.2.9)'],
        ['Second stage with intermittent auscultation', 'Auscultate for at least 1 minute after a contraction, repeated at least every 5 minutes (NG229 1.2.10)'],
        ['Fetal heart rate risen 20 beats a minute or more from the start of labour, or a deceleration heard', 'Auscultate more often, for example after 3 consecutive contractions (NG229 1.2.11)'],
        ['CTG started for concerns on auscultation but normal after 20 minutes', 'Return to intermittent auscultation unless she chooses to stay on continuous monitoring (NG229 1.2.13)']
      ],
      traps: [
        ['A pathological CTG', 'Urgent review by an obstetrician and a senior midwife, exclude cord prolapse, abruption or rupture, and start conservative measures (NG229 1.5.7)'],
        ['Still pathological after conservative measures', 'Further urgent review and consider expediting birth, with a very low threshold if risk factors are evolving (NG229 1.5.8)'],
        ['Acute bradycardia or a single prolonged deceleration of 3 minutes or more', 'Seek urgent obstetric review (NG229 1.5.9)'],
        ['Fetal blood sampling', 'NICE was unable to make a recommendation because of limited evidence (NG229 1.7)']
      ]
    },
    'Neonatal resuscitation': {
      source: 'Resuscitation Council UK Guidelines 2025: Newborn life support (algorithm updated February 2026)',
      topics: ['Neonatal resuscitation'],
      choices: [
        ['Breathing inadequate at birth', 'Give 5 inflation breaths at 30 cm H2O with air and look for chest rise, with PEEP 6 cm H2O if possible (NLS 2025)'],
        ['Chest not moving after the inflation breaths', 'Check the mask and head and jaw position, use two-person support, consider SGA, higher inflation pressures, suction or a tracheal tube, then repeat 5 inflation breaths (NLS 2025)'],
        ['Heart rate below 60 after 30 seconds of ventilation breaths', 'Start 15 cycles of 3 chest compressions to 1 ventilation, in 100% oxygen, reassessing every 30 seconds (NLS 2025)'],
        ['Preterm below 32 weeks', 'Place the undried body in a plastic bag with radiant heat; if breathing, consider CPAP 5&ndash;8 cm H2O (NLS 2025)']
      ],
      traps: [
        ['Target pre-ductal SpO2', '70&ndash;75% at 3 minutes, 80&ndash;85% at 5 minutes, 85&ndash;95% at 10 minutes; titrate oxygen to achieve it (NLS 2025)'],
        ['Ventilation once the chest is moving', 'Continue ventilation breaths at 30 per minute (NLS 2025)'],
        ['Heart rate still below 60 despite compressions', 'Continue compressions, obtain vascular access, check blood glucose, and consider drugs, intravascular volume, pneumothorax or congenital abnormality (NLS 2025)'],
        ['The first minute', 'Start the clock, delay cord clamping, stimulate and give thermal care while assessing breathing and heart rate (NLS 2025)']
      ]
    },
    'Ethics consent & governance': {
      source: 'Mental Capacity Act 2005 (England and Wales): sections 1 to 4 and 24 to 26',
      sources: [
        'Capacity: Mental Capacity Act 2005, ss.1-4 and 24-26',
        'Consent: GMC Decision making and consent (2020), seven principles',
        'Children and young people: GMC 0-18 years'
      ],
      topics: ['Ethics consent & governance'],
      choices: [
        ['The five principles', 'Assume capacity, take all practicable steps to help her decide, an unwise decision is not incapacity, act in her best interests, and choose the option least restrictive of her rights (MCA 2005 s.1)'],
        ['A person lacks capacity', 'Unable to make a specific decision at the material time because of an impairment of, or a disturbance in the functioning of, the mind or brain; it does not matter whether that is permanent or temporary (MCA 2005 s.2)'],
        ['Unable to make a decision', 'Cannot understand the relevant information, retain it, use or weigh it, or communicate the decision (MCA 2005 s.3)'],
        ['Determining best interests', 'Consider all relevant circumstances, whether capacity may return, encourage her participation, take account of her past and present wishes, feelings, beliefs and values, and consult the people close to her (MCA 2005 s.4)']
      ],
      traps: [
        ['Life-sustaining treatment and best interests', 'The decision-maker must not be motivated by a desire to bring about her death (MCA 2005 s.4(5))'],
        ['An advance decision refusing life-sustaining treatment', 'Not applicable unless verified by a statement that it applies even if life is at risk, and made in writing, signed and witnessed (MCA 2005 s.25(5)-(6))'],
        ['An advance decision is not valid if', 'She withdrew it while she had capacity, a later lasting power of attorney covers the same treatment, or she did something clearly inconsistent with it (MCA 2005 s.25(2))'],
        ['An advance decision does not apply when', 'She has capacity at the time, the treatment or circumstances differ from those specified, or there are reasonable grounds to believe unanticipated circumstances would have changed her decision (MCA 2005 s.25(3)-(4))']
      ],
      factsLabel: 'Consent: GMC guidance and young people',
      facts: [
        ['GMC principle 1', 'All patients have the right to be involved in decisions about their treatment and care, and to be supported to make informed decisions if they are able (GMC seven principles)'],
        ['GMC principle 4', 'Try to find out what matters to the patient so you can share information about the benefits and harms of the options and reasonable alternatives, including taking no action (GMC seven principles)'],
        ['GMC principle 5', 'Start from the presumption that all adult patients have capacity; a patient can only be judged to lack capacity to a specific decision at a specific time, and only after assessment in line with legal requirements (GMC seven principles)'],
        ['Assessing a young person', 'They must understand the nature, purpose and possible consequences of the investigation or treatment and the consequences of not having it, and be able to retain, use and weigh that information and communicate the decision (GMC 0-18 years, para 24)'],
        ['Age and capacity', 'At 16 a young person can be presumed to have capacity; under 16 they may have capacity depending on their maturity and ability to understand what is involved (GMC 0-18 years, para 25)'],
        ['Complexity matters', 'Capacity to consent to straightforward, relatively risk-free treatment does not necessarily mean capacity to consent to complex treatment with high risks or serious consequences (GMC 0-18 years, para 26)'],
        ['A competent young person refuses treatment', 'Parents cannot override the competent consent of a young person to treatment that is in their best interests; in England, Wales and Northern Ireland the law on overriding a competent refusal is complex, so seek legal advice (GMC 0-18 years, paras 31-32)']
      ]
    },
    'Fetal medicine & antenatal diagnosis': {
      source: 'RCOG Green-top Guideline No. 8: Amniocentesis and chorionic villus sampling (2021)',
      topics: ['Fetal medicine & antenatal diagnosis'],
      choices: [
        ['Additional risk of miscarriage from amniocentesis or CVS', 'Likely to be below 0.5% when performed by an appropriately trained operator (GTG 8, Grade B)'],
        ['Amniocentesis timing', 'Should not be performed before 15+0 weeks (GTG 8, Grade A)'],
        ['CVS timing', 'Should not be performed before 10+0 weeks, and where possible from 11+0 weeks onwards (GTG 8, Grade D and good practice point)'],
        ['Twin pregnancy', 'The additional risk of miscarriage after CVS or amniocentesis is around 1% (GTG 8, Grade B)']
      ],
      traps: [
        ['Blood-borne viruses', 'Review screening, viral load and antigen results and discuss the individualised risk of transmission before an invasive test (GTG 8, Grade C)'],
        ['When CVS is usually performed', '11+0 to 13+6 weeks, or 14+0 to 14+6 if required, with individualised counselling on CVS versus amniocentesis (GTG 8)'],
        ['Consent', 'Informed written consent before either procedure, covering risks, timing and method of communicating results, storage, benefits and alternatives (GTG 8)'],
        ['Diagnostic status', 'CVS and amniocentesis remain the only definitive diagnostic tests for aneuploidy in pregnancy (GTG 8)']
      ]
    },
    'Infections in pregnancy': {
      source: 'RCOG Green-top Guideline No. 13: Chickenpox in pregnancy (2015)',
      topics: ['Infections in pregnancy'],
      choices: [
        ['Non-immune with a significant exposure to chickenpox', 'Offer VZIG as soon as possible: it is effective when given up to 10 days after contact, counted from the appearance of the rash in the index case for continuous exposure (GTG 13, Grade D)'],
        ['Chickenpox rash at 20+0 weeks or beyond', 'Offer oral aciclovir if she presents within 24 hours of the onset of the rash (GTG 13, Grade C)'],
        ['Severe chickenpox in pregnancy', 'Give intravenous aciclovir (GTG 13, Grade D)'],
        ['Uncertain or no previous history of chickenpox, or from a tropical or subtropical country, with exposure', 'Test for VZV immunity before deciding about VZIG (GTG 13, good practice point)']
      ],
      traps: [
        ['VZIG once the rash has appeared', 'No therapeutic benefit once chickenpox has developed, so it should not be used (GTG 13, Grade D)'],
        ['A non-immune woman after VZIG', 'Manage as potentially infectious from 8 to 28 days after exposure; without VZIG, from 8 to 21 days (GTG 13, Grade D)'],
        ['A further exposure three weeks or more after a dose of VZIG', 'A second dose may be required (GTG 13, good practice point)'],
        ['Aciclovir before 20+0 weeks', 'Its use should still be considered, and the risks and benefits discussed because it is not licensed in pregnancy (GTG 13)']
      ]
    },
    'Intrapartum emergencies': {
      source: 'RCOG Green-top Guideline No. 50: Umbilical cord prolapse (2014)',
      topics: ['Intrapartum emergencies'],
      choices: [
        ['Suspected cord prolapse', 'Perform a speculum and/or digital vaginal examination (GTG 50, good practice point)'],
        ['Cord prolapse diagnosed before full dilatation', 'Call for assistance immediately and prepare for immediate birth in theatre (GTG 50, good practice point)'],
        ['To prevent cord compression', 'Elevate the presenting part, either manually or by filling the urinary bladder (GTG 50, Grade D)'],
        ['Vaginal birth not imminent', 'Caesarean section is the recommended mode of birth, to prevent hypoxic acidosis (GTG 50, Grade B)']
      ],
      traps: [
        ['Manual replacement of the prolapsed cord', 'Not recommended: there are insufficient data to evaluate it (GTG 50, Grade D)'],
        ['Loops of cord lying outside the vagina', 'Handle them as little as possible to prevent vasospasm (GTG 50, Grade D)'],
        ['Tocolysis', 'Can be considered while preparing for caesarean section if fetal heart abnormalities persist after mechanical measures, particularly when birth is likely to be delayed (GTG 50, good practice point)'],
        ['Spontaneous rupture of membranes with a normal fetal heart rate and no risk factors', 'A routine vaginal examination is not indicated (GTG 50, good practice point)']
      ]
    },
    'Gynaecological oncology': {
      source: 'RCOG Green-top Guideline No. 62: Management of suspected ovarian masses in premenopausal women (2011) - suspected ovarian masses only',
      topics: ['Gynaecological oncology'],
      choices: [
        ['Suspected ovarian malignancy in a premenopausal woman', 'Calculate the RMI I, the product of the ultrasound score, menopausal status and serum CA125 (GTG 62, level 1+)'],
        ['RMI I threshold', 'A score of 200 gives pooled sensitivity of 78% and specificity of 87% (GTG 62)'],
        ['Benign ovarian mass needing surgery', 'A laparoscopic approach is generally the gold standard (GTG 62)'],
        ['Asymptomatic simple cyst of 30&ndash;50 mm', 'Does not require follow-up (GTG 62, level 4)']
      ],
      traps: [
        ['A simple cyst on ultrasound', 'Up to 20% of borderline ovarian tumours appear as simple cysts (GTG 62)'],
        ['A simple cyst larger than 50 mm', 'Consider further imaging with MRI or surgical intervention, because the whole cyst is hard to examine (GTG 62)'],
        ['Routine CT or MRI for every suspected mass', 'Not recommended for routine assessment of ovarian masses at present (GTG 62)'],
        ['Premenopausal masses in general', 'Many can be managed conservatively, and conservative management should be used where possible (GTG 62)']
      ]
    },
    'Vulval & vaginal disease': {
      source: 'BASHH UK national guideline on the management of vulval conditions (2023)',
      topics: ['Vulval & vaginal disease'],
      choices: [
        ['Lichen sclerosus, first line', 'Clobetasol propionate, with a tapering induction regimen (BASHH vulval 2023, grade 1A)'],
        ['Intolerance to clobetasol propionate', 'Mometasone furoate can be used instead (BASHH vulval 2023)'],
        ['Diagnosis in doubt, or atypical features', 'Biopsy, which is essential in the circumstances the guideline lists (BASHH vulval 2023)'],
        ['Erosive disease needing biopsy', 'Take the biopsy across the edge of the erosion, where the characteristic changes are (BASHH vulval 2023)']
      ],
      traps: [
        ['Not responding to an initial course of treatment', 'Biopsy should be performed (BASHH vulval 2023)'],
        ['Coexisting HSIL or squamous cell carcinoma suspected', 'Biopsy is a necessity (BASHH vulval 2023)'],
        ['Younger women with a typical appearance', 'The diagnosis should ideally still be confirmed with biopsy (BASHH vulval 2023)'],
        ['Severe disease with introital narrowing', 'A dilator coated with clobetasol propionate can be used (BASHH vulval 2023, grade 2D)']
      ]
    },
    'Medical disorders in pregnancy': {
      source: 'RCOG Green-top Guideline No. 68: Epilepsy in pregnancy (2016)',
      topics: ['Medical disorders in pregnancy'],
      choices: [
        ['Folic acid for a woman with epilepsy planning pregnancy', '5 mg a day before conception, continued until at least the end of the first trimester, to reduce major congenital malformation (GTG 68, good practice point)'],
        ['Choosing the antiepileptic drug', 'Use the lowest effective dose of the most appropriate drug (GTG 68, Grade B)'],
        ['Valproate and polytherapy', 'Minimise exposure by changing medication before conception, as advised by an epilepsy specialist after weighing the risks and benefits (GTG 68, good practice point)'],
        ['Antenatal imaging', 'Offer a detailed ultrasound in line with NHS fetal anomaly screening standards (GTG 68, Grade D)']
      ],
      traps: [
        ['Seizure control in pregnancy', 'Two-thirds of women will not have seizure deterioration (GTG 68, Grade C)'],
        ['Routine serum antiepileptic drug levels', 'Not recommended in pregnancy, although individual circumstances may be taken into account (GTG 68, Grade C)'],
        ['Prepregnancy folic acid and cognition', '5 mg a day may also reduce the risk of drug-related cognitive deficits (GTG 68, Grade C)'],
        ['Carbamazepine and lamotrigine exposure', 'Limited evidence suggests they do not appear to affect neurodevelopment, unlike valproate (GTG 68)']
      ]
    },
    'Gynaecological emergencies': {
      source: 'BASHH UK national guideline for the management of pelvic inflammatory disease (2019)',
      topics: ['Gynaecological emergencies'],
      choices: [
        ['First-line treatment of PID', 'Intramuscular ceftriaxone 1 g as a single dose, then oral doxycycline 100 mg twice daily plus metronidazole 400 mg twice daily for 14 days (BASHH PID 2019)'],
        ['Alternative oral regimen', 'Oral ofloxacin 400 mg twice daily plus metronidazole 400 mg twice daily for 14 days (BASHH PID 2019)'],
        ['High risk of gonococcal PID', 'Avoid ofloxacin and moxifloxacin (BASHH PID 2019)'],
        ['Partner notification', 'Contact current male partners and offer advice plus screening for gonorrhoea and chlamydia (Grade 1D); trace contacts within 6 months of symptom onset (Grade 2D)']
      ],
      traps: [
        ['An intrauterine device and PID risk', 'The risk is increased only for 4 to 6 weeks after insertion (BASHH PID 2019)'],
        ['Pyrexia above 38 degrees, tubo-ovarian abscess or pelvic peritonitis', 'Signs that point to more severe disease and to admission (BASHH PID 2019)'],
        ['Levofloxacin', '500 mg once daily for 14 days, a more convenient alternative to ofloxacin (BASHH PID 2019)'],
        ['Why metronidazole is included', 'To improve anaerobic cover, which matters more in severe PID (BASHH PID 2019)']
      ]
    },
    'Fetal medicine & infections in pregnancy': {
      source: 'UKHSA Guidance on the investigation, diagnosis and management of viral illness (plus syphilis), or exposure to viral rash illness, in pregnancy (updated August 2024)',
      topics: ['Fetal medicine & infections in pregnancy'],
      choices: [
        ['Suspected parvovirus B19 rash', 'Test parvovirus B19 specific IgM on the first serum taken from the day after the rash appeared (UKHSA viral rash 2024)'],
        ['Parvovirus IgM detected before 20 weeks', 'Confirm with an alternative assay, such as high levels of B19V DNA or IgG seroconversion on the booking sample (UKHSA)'],
        ['Confirmed parvovirus B19 infection', 'Seek specialist advice, including the need for serial ultrasound scanning and Doppler assessment to prevent progression to hydrops (UKHSA)'],
        ['Hydrops fetalis without a rash history', 'Still investigate for parvovirus, and refer to fetal medicine if that has not already happened (UKHSA)']
      ],
      traps: [
        ['Infection in the first 20 weeks', 'Average excess risk of intrauterine death around 9%; hydrops in 3% of cases between 9 and 20 weeks, about half of whom die (UKHSA)'],
        ['Infection after 20 weeks', 'Rarely associated with hydrops or fetal loss, under 1% (UKHSA)'],
        ['When fetal consequences appear', 'Usually 3 to 5 weeks after the onset of maternal infection, but they can be later (UKHSA)'],
        ['A negative IgM taken more than 4 weeks after the rash', 'It excludes infection only in the 4 weeks before collection, so infection cannot be excluded (UKHSA)']
      ]
    },
    'Adolescent gynaecology': {
      source: 'FSRH CEU Guidance: Contraception for Young People (2019)',
      topics: ['Adolescent gynaecology'],
      choices: [
        ['Under 16 asking for contraception without parental consent in England, Wales or Northern Ireland', 'Follow the Fraser Guidelines as good practice (FSRH young people 2019)'],
        ['Assessing competence', 'The ability to understand the information, weigh the risks and benefits, and express their own wishes (FSRH young people, Grade C)'],
        ['When to assess competence', 'At each visit where it is relevant, and document it, for example for under-16s (FSRH young people, Grade C)'],
        ['Scotland', 'The Age of Legal Capacity (Scotland) Act 1991 applies, and the only criterion is that the child understands the nature and consequence of the treatment (FSRH young people)']
      ],
      traps: [
        ['Assuming incapacity', 'Capacity must not be assumed from age alone or from disability (FSRH young people)'],
        ['Confidentiality', 'The duty owed to a young person is similar to that owed to an adult, and they should always be told the confidentiality policy including when it may need to be broken (FSRH young people, Grade C)'],
        ['The Fraser criteria', 'Include that the young person cannot be persuaded to inform their parents, and that their best interests require the advice or treatment (FSRH young people, Box 2)'],
        ['What competence means', 'Understanding the treatment, its purpose and nature, its benefits, risks and alternatives, the broader consequences, and retaining and weighing the information (FSRH young people, Box 1)']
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

    /* Exam night covers the key-numbers modules and any topic that only has
       verified Choices and Traps, so a topic can be added without inventing
       a numbers card for it. */
    var ITEMS = DATA.map(function (m) { return { title: m.title, source: m.source, rows: m.rows }; });
    Object.keys(EXTRA).forEach(function (k) {
      var have = ITEMS.some(function (it) { return shortTitle(it.title) === k; });
      if (!have) ITEMS.push({ title: k, source: (EXTRA[k] && EXTRA[k].source) || '', rows: [] });
    });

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
      var sub = (ex.sources && ex.sources.length) ? ex.sources.join(' &middot; ') : (mod.source || ex.source || '');
      var html = '<h3>🌙 Exam night — ' + esc(name) + '</h3>';
      html += '<p class="en-sub">' + raw(sub) + '</p>';
      if (mod.rows && mod.rows.length) html += block('Numbers', rowsBlock(mod.rows));
      if (ex.choices && ex.choices.length) html += block('Choices', listBlock(ex.choices));
      if (ex.traps && ex.traps.length) html += block('Common traps', listBlock(ex.traps));
      if (ex.facts && ex.facts.length) html += block(ex.factsLabel || 'Staging &amp; treatment', listBlock(ex.facts));

      var wrong = wrongFor(mod);
      if (moduleTopics(mod).length && (questionsFor(mod).length || wrong.length)) {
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
          var has = false;
          if (sel) { for (var i = 0; i < sel.options.length; i++) { if (sel.options[i].value === moduleTopics(mod)[0]) has = true; } }
          if (sel && has) { sel.value = moduleTopics(mod)[0]; sel.dispatchEvent(new Event('change')); }
          if (typeof showBank === 'function') showBank('sba');
          panel.style.display = 'none';
          if (sel && typeof order !== 'undefined' && typeof render === 'function') { /* the bank rebuilds its own order */ }
        };
        host.appendChild(b);
      }
    }

    function indexPage() {
      var html = '<h3>🌙 Exam night — one page per topic</h3>';
      html += '<p class="en-sub">Numbers, choices, traps and 5 quick questions, all from the guideline behind the topic.</p>';
      html += '<div class="en-list">';
      ITEMS.forEach(function (m, i) {
        var name = shortTitle(m.title);
        var has = EXTRA[name];
        var bits = [];
        if (m.rows && m.rows.length) bits.push('Numbers');
        if (has && has.choices && has.choices.length) bits.push('Choices');
        if (has && has.traps && has.traps.length) bits.push('Traps');
        if (questionsFor(m).length) bits.push('5 SBAs');
        html += '<button type="button" class="en-item" data-m="' + i + '"><b>' + esc(name) + '</b>' +
          '<span>' + bits.join(' · ') + '</span></button>';
      });
      html += '</div>';
      show(html);
      panel.querySelectorAll('.en-item').forEach(function (b) {
        b.onclick = function () { modulePage(ITEMS[Number(b.getAttribute('data-m'))]); };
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
    },
    'Diabetes in pregnancy': {
      root: 'Diabetes in pregnancy',
      sub: 'NICE NG3',
      ref: 'NG3',
      branches: [
        { t: 'Diagnosis of gestational diabetes', d: '75 g 2-hour OGTT: fasting 5.6 mmol/L or more, or 2-hour 7.8 mmol/L or more', r: '1.2' },
        { t: 'Targets', d: 'Fasting below 5.3, 1 hour below 7.8, 2 hours below 6.4 mmol/L, if achievable without hypoglycaemia', r: '1.3.5&ndash;1.3.6' },
        { t: 'Treatment', d: 'Diet and exercise if fasting is below 7; metformin if targets missed in 1&ndash;2 weeks; insulin if metformin is unsuitable or targets still missed', r: '1.2.18&ndash;1.2.21' },
        { t: 'Fasting 7.0 mmol/L or more at diagnosis', d: 'Immediate insulin, with or without metformin', r: '1.2.22' },
        { t: 'Timing of birth', d: 'Type 1 or type 2: elective birth 37+0 to 38+6. Gestational diabetes: no later than 40+6', r: '1.4.2, 1.4.4' },
        { t: 'Steroids and insulin', d: 'Insulin-treated women having steroids need additional insulin by an agreed protocol; no betamimetics', r: '1.3.42&ndash;1.3.43' },
        { t: 'After the birth', d: 'Stop glucose-lowering therapy immediately in gestational diabetes; metformin can continue while breastfeeding in type 2', r: '1.6.3&ndash;1.6.4' }
      ]
    },
    'Postpartum haemorrhage (PPH)': {
      root: 'Postpartum haemorrhage',
      sub: 'NICE NG235',
      ref: 'NG235',
      branches: [
        { t: 'Prevention, vaginal birth', d: 'Oxytocin 10 units IM, or 5 units IV, or 5 units oxytocin plus 500 micrograms ergometrine IM, before cord clamping', r: '1.10.11' },
        { t: 'Prevention, caesarean birth', d: 'Carbetocin by slow IV injection', r: '1.10.13' },
        { t: 'Active versus physiological', d: 'Active management lowers PPH and transfusion; change to active if she bleeds or the placenta is not delivered by 1 hour', r: '1.10.6, 1.10.17' },
        { t: 'First-line treatment', d: 'Chosen by the prophylactic uterotonic already given, from the NG235 uterotonic table', r: 'Table 12' },
        { t: 'Tranexamic acid', d: '1 g IV over 10 minutes in addition to a uterotonic; repeat after at least 30 minutes', r: '1.10.35' },
        { t: 'If bleeding continues', d: 'Coagulation testing, blood products, examination under anaesthetic, empty uterus, repair trauma, balloon tamponade before surgery', r: '1.10.37' }
      ]
    },
    'CTG in labour': {
      root: 'CTG in labour',
      sub: 'NICE NG229',
      ref: 'NG229',
      branches: [
        { t: 'Four features', d: 'Contractions, baseline rate, variability and decelerations, each scored white, amber or red', r: '1.4.32' },
        { t: 'Normal', d: 'No amber or red features', r: '1.4.32' },
        { t: 'Suspicious', d: 'Any one amber feature', r: '1.4.32' },
        { t: 'Pathological', d: 'Any red feature, or two or more amber features', r: '1.4.32' },
        { t: 'Suspicious with risk factors', d: 'Urgent obstetric or senior midwife review; consider fetal scalp stimulation or expediting birth', r: '1.5.6' },
        { t: 'Acute bradycardia or 3-minute deceleration', d: 'Expedite for an acute event; otherwise prepare for birth and expedite at 9 minutes, sooner with risk factors', r: '1.5.9' },
        { t: 'Second stage', d: 'Interpretation is harder: lower the threshold for a second opinion; a 20 bpm rise since the last hourly review is red in active second stage', r: '1.4.34, 1.4.37' }
      ]
    },
    'Anaemia and iron deficiency in pregnancy': {
      root: 'Anaemia and iron deficiency',
      sub: 'British Society for Haematology 2019',
      ref: 'BSH 2019',
      branches: [
        { t: 'Iron deficiency', d: 'Serum ferritin below 30 micrograms/L; a higher level does not rule it out', r: 'grade 2C' },
        { t: 'Oral iron', d: '40&ndash;80 mg elemental iron every morning, with Hb checked at 2&ndash;3 weeks', r: 'grades 2C, 1B' },
        { t: 'If oral iron is not tolerated', d: 'Alternate-day dosing or a lower-iron preparation; avoid slow-release and enteric-coated forms', r: 'grade 1A' },
        { t: 'IV iron', d: 'Consider from the second trimester if intolerant or not responding; consider after 34 weeks if Hb below 100 g/L', r: 'grades 2B, 1C' },
        { t: 'Escalation', d: 'Hb below 70 g/L, significant symptoms, or gestation beyond 34 weeks needs specialist care', r: 'grade 2B' },
        { t: 'After correction', d: 'Continue iron for 3 months and until at least 6 weeks postpartum', r: 'grade 1D' }
      ]
    },
    'Intrahepatic cholestasis of pregnancy (ICP)': {
      root: 'Intrahepatic cholestasis of pregnancy',
      sub: 'RCOG Green-top Guideline No. 43, 2022',
      ref: 'GTG 43',
      branches: [
        { t: 'Diagnosis', d: 'Itching of normal skin with peak random bile acids 19 micromol/L or more; samples need not be fasting', r: '4.1' },
        { t: 'Mild', d: '19&ndash;39 micromol/L: stillbirth risk at background; planned birth by 40 weeks or ongoing care', r: '5.2, 8.1' },
        { t: 'Moderate', d: '40&ndash;99 micromol/L: risk at background until 38&ndash;39 weeks; planned birth at 38&ndash;39 weeks', r: '5.2, 8.1' },
        { t: 'Severe', d: '100 micromol/L or more: risk above background; planned birth at 35&ndash;36 weeks', r: '5.2, 8.1' },
        { t: 'Fetal monitoring', d: 'Ultrasound and CTG do not predict stillbirth; advise awareness of fetal movements', r: '6.2' },
        { t: 'Treatment', d: 'No treatment improves outcome; do not offer ursodeoxycholic acid routinely; emollients and antihistamines for itch', r: '7.1' },
        { t: 'After birth', d: 'Confirm resolution at least 4 weeks after birth; recurrence is more likely in future pregnancies', r: '4.4, 9' }
      ]
    },
    'Venous thromboembolism (VTE) thromboprophylaxis in pregnancy': {
      root: 'VTE thromboprophylaxis',
      sub: 'RCOG GTG 37a with the 2026 position statement',
      ref: 'GTG 37a',
      branches: [
        { t: 'Risk assessment', d: 'At booking or prepregnancy, on every admission, intrapartum and after birth', r: 'executive summary' },
        { t: 'Four or more factors', d: 'Consider LMWH throughout pregnancy; usually 6 weeks postnatally', r: 'executive summary' },
        { t: 'Three factors', d: 'Consider LMWH from 28 weeks; usually 6 weeks postnatally', r: 'executive summary' },
        { t: 'Two or more postnatally', d: 'Consider LMWH for at least 10 days', r: 'executive summary' },
        { t: 'Admitted with HG or immobility', d: 'LMWH within 72 hours for hyperemesis; when admitted, continue until the risk resolves and for a further week', r: 'position statement' },
        { t: 'Dose', d: 'Weight-banded: enoxaparin 40 mg below 100 kg, 60 mg at 100&ndash;129 kg, 80 mg at 130&ndash;169 kg, 0.6 mg/kg at 170 kg or more', r: 'position statement, Table 1' },
        { t: 'Booking BMI 50 or more', d: 'LMWH during pregnancy and for 6 weeks postpartum', r: 'position statement' }
      ]
    },
    'Preterm birth': {
      root: 'Preterm birth',
      sub: 'NICE NG25',
      ref: 'NG25',
      branches: [
        { t: 'Diagnosis at 30+0 or more', d: 'Cervical length 15 mm or less, or fetal fibronectin above 50 ng/ml; never use the two together', r: '1.7.4&ndash;1.7.7' },
        { t: 'P-PROM', d: 'Speculum for pooling; if no pooling, an IGFBP-1 or PAMG-1 test; no nitrazine', r: '1.3.1, 1.3.4' },
        { t: 'P-PROM antibiotics', d: 'Oral erythromycin 250 mg four times a day for up to 10 days or until labour', r: '1.4.1' },
        { t: 'Tocolysis', d: 'Nifedipine at 26+0 to 33+6 (consider 24+0 to 25+6); oxytocin receptor antagonist if contraindicated; no betamimetics', r: '1.8.2&ndash;1.8.5' },
        { t: 'Corticosteroids', d: 'Offer at 24+0 to 33+6, consider at 34+0 to 35+6; one repeat course only, maximum 2 courses', r: '1.9.2&ndash;1.9.5' },
        { t: 'Magnesium sulfate', d: 'Offer at 24+0 to 29+6, consider at 30+0 to 33+6; 4 g over 15 minutes then 1 g/hour until birth or 24 hours', r: '1.10.2&ndash;1.10.4' }
      ]
    },
    'Maternal sepsis': {
      root: 'Maternal sepsis',
      sub: 'NICE NG255',
      ref: 'NG255',
      branches: [
        { t: 'One high-risk criterion', d: 'Senior review, bloods including lactate and cultures, broad-spectrum antibiotics within 1 hour', r: '1.7.2&ndash;1.7.3' },
        { t: 'Lactate above 4 or systolic 90 or less', d: 'IV fluid bolus within 1 hour and referral to critical care', r: '1.7.4' },
        { t: 'Lactate 2&ndash;4 mmol/L', d: 'IV fluid bolus within 1 hour', r: '1.7.5' },
        { t: 'Two or more moderate-to-high-risk criteria', d: 'Lactate above 2 or acute kidney injury means manage as high risk', r: '1.7.11' },
        { t: 'Monitoring', d: 'Continuous or at least every 30 minutes, using a maternity track-and-trigger system', r: '1.7.7' },
        { t: 'Escalation', d: 'Consultant attends in person if there is no response within 1 hour of an intervention', r: '1.7.9' }
      ]
    },
    'Contraception timings': {
      root: 'Contraception timings',
      sub: 'FSRH Contraception After Pregnancy 2017; Emergency Contraception 2017, amended April 2026',
      ref: 'FSRH',
      branches: [
        { t: 'First 21 days', d: 'Contraception is not required; ovulation returns around day 27', r: 'CaP 2017' },
        { t: 'Progestogen-only methods', d: 'Implant, injectable and pill can start at any time, including immediately after delivery', r: 'CaP 2017' },
        { t: 'Intrauterine contraception', d: 'Within 10 minutes of the placenta, or within 48 hours; after 48 hours wait until 28 days', r: 'CaP 2017' },
        { t: 'Combined hormonal contraception', d: 'From 21 days if not breastfeeding and no VTE risk; not within 6 weeks with any VTE risk factor', r: 'CaP 2017' },
        { t: 'Copper IUD for EC', d: 'Up to 5 days after the first unprotected sex in the cycle, or 5 days after the earliest likely ovulation, whichever is later', r: 'EC 2017, amended April 2026' },
        { t: 'Oral EC', d: 'Ulipristal acetate to 120 hours, levonorgestrel to 72 hours', r: 'EC 2017, amended April 2026' },
        { t: 'After ulipristal acetate', d: 'Wait 5 days before starting hormonal contraception', r: 'EC 2017, amended April 2026' }
      ]
    },
    'Menopause & HRT': {
      root: 'Menopause and HRT',
      sub: 'NICE NG23',
      ref: 'NG23',
      branches: [
        { t: 'Diagnosis at 45 or over', d: 'No laboratory tests: vasomotor symptoms with cycle change, or 12 months without a period', r: '1.3.1&ndash;1.3.4' },
        { t: 'When FSH helps', d: 'Only at 40&ndash;45 with symptoms, or under 40 if premature ovarian insufficiency is suspected', r: '1.3.6' },
        { t: 'Vasomotor symptoms', d: 'Offer HRT; consider menopause-specific CBT alongside or instead; fezolinetant when HRT is unsuitable', r: '1.5.1&ndash;1.5.3' },
        { t: 'Which HRT', d: 'Combined HRT with a uterus; oestrogen-only after total hysterectomy', r: '1.8.1' },
        { t: 'Genitourinary symptoms', d: 'Vaginal oestrogen first; non-hormonal if contraindicated; prasterone or ospemifene next', r: '1.5.5&ndash;1.5.11' },
        { t: 'What changes risk', d: 'Breast cancer rises with combined HRT; stroke rises with oral but not transdermal oestrogen; coronary risk does not increase', r: '1.6' },
        { t: 'Review', d: 'At 3 months, then annually, rediscussing benefits and risks each time', r: '1.9.2' }
      ]
    },
    'Heavy menstrual bleeding & AUB': {
      root: 'Heavy menstrual bleeding',
      sub: 'NICE NG88',
      ref: 'NG88',
      branches: [
        { t: 'First treatment', d: 'LNG-IUS for no pathology, fibroids under 3 cm or adenomyosis', r: '1.5.2' },
        { t: 'If LNG-IUS is not suitable', d: 'Tranexamic acid, NSAIDs, combined hormonal contraception or cyclical oral progestogens', r: '1.5.3' },
        { t: 'Baseline test', d: 'Full blood count for every woman, alongside treatment', r: '1.2.6' },
        { t: 'Investigation', d: 'Hysteroscopy or ultrasound first line; MRI and saline infusion sonography are not', r: '1.3' },
        { t: 'Fibroids 3 cm or more', d: 'Refer to specialist care; tranexamic acid and/or NSAIDs while investigations are arranged', r: '1.5.8&ndash;1.5.9' },
        { t: 'Surgery', d: 'Second-generation endometrial ablation or hysterectomy; hysteroscopic removal for submucosal fibroids', r: '1.5.6&ndash;1.5.7' }
      ]
    },
    'Early pregnancy: ectopic & miscarriage': {
      root: 'Ectopic pregnancy and miscarriage',
      sub: 'NICE NG126',
      ref: 'NG126',
      branches: [
        { t: 'Expectant, ectopic', d: 'Stable and pain free, mass under 35 mm, no heartbeat, hCG 1,000 IU/L or less', r: '1.14.1&ndash;1.14.2' },
        { t: 'Methotrexate', d: 'Offered below 1,500 IU/L; a choice between it and surgery from 1,500 to below 5,000', r: '1.15.1, 1.15.3' },
        { t: 'Surgery first line', d: 'Significant pain, mass 35 mm or more, visible heartbeat, or hCG 5,000 or more', r: '1.15.2' },
        { t: 'hCG follow-up', d: 'Expectant: days 2, 4 and 7, looking for a 15% fall. After methotrexate: days 4 and 7, then weekly', r: '1.14.3, 1.15.4' },
        { t: 'Miscarriage', d: 'Expectant management for 7 to 14 days first line; medical management if that is not acceptable', r: '1.10.2&ndash;1.10.3' },
        { t: 'Progesterone', d: 'Vaginal micronised 400 mg twice daily for bleeding with a previous miscarriage, to 16 weeks', r: '1.9.2&ndash;1.9.3' },
        { t: 'Anti-D', d: 'None at 11+6 or less; at 12+0 to 12+6 with medical or surgical management, at least 250 IU', r: '1.18' }
      ]
    },
    'Multiple pregnancy': {
      root: 'Twin and triplet pregnancy',
      sub: 'NICE NG137',
      ref: 'NG137',
      branches: [
        { t: 'Chorionicity', d: 'Determined at the first trimester scan, 11+2 to 14+1; if unclear, manage as monochorionic', r: '1.1' },
        { t: 'Monitoring', d: 'Look for TTTS, growth restriction and TAPS together at every scan', r: '1.2' },
        { t: 'DCDA twins', d: 'Planned birth at 37 weeks', r: '1.9.9' },
        { t: 'MCDA twins', d: 'Planned birth at 36 weeks after considering corticosteroids', r: '1.9.10' },
        { t: 'MCMA twins', d: 'Planned birth between 32+0 and 33+6 weeks', r: '1.9.10' },
        { t: 'Triplets', d: 'Planned birth at 35 weeks for trichorionic or dichorionic triamniotic triplets', r: '1.9.10' },
        { t: 'If planned birth is declined', d: 'Weekly specialist review with fluid and Doppler assessment, plus fortnightly growth scans', r: '1.9.12' }
      ]
    },
    'Endometriosis': {
      root: 'Endometriosis',
      sub: 'ESHRE Guideline 2022',
      ref: 'ESHRE 2022',
      branches: [
        { t: 'Clinical examination', d: 'Look for deep nodules and endometriomas, knowing the accuracy is low', r: 'rec 2' },
        { t: 'Imaging', d: 'Ultrasound or MRI in the work-up, even when the examination is normal', r: 'rec 3, 5' },
        { t: 'Biomarkers', d: 'Not for diagnosis, from tissue, blood or menstrual and uterine fluids', r: 'rec 4' },
        { t: 'Laparoscopy', d: 'Only with negative imaging or failed empirical treatment; histology confirms the lesion', r: 'rec 6, 7' },
        { t: 'Pain', d: 'NSAIDs, and hormone treatment with CHC, progestogens, GnRH agonists or antagonists', r: 'rec 10, 11' },
        { t: 'Surgery', d: 'Cystectomy rather than drainage for an endometrioma, weighing ovarian reserve', r: 'rec 64' },
        { t: 'Secondary prevention', d: '52 mg LNG-IUS or CHC for 18&ndash;24 months after surgery', r: 'rec 65, 66' }
      ]
    },
    'PCOS': {
      root: 'Polycystic ovary syndrome',
      sub: 'International PCOS Guideline 2023',
      ref: 'PCOS 2023',
      branches: [
        { t: 'Diagnosis in adults', d: 'Irregular cycles with hyperandrogenism: ultrasound is not required', r: 'rec 1.4.9' },
        { t: 'AMH', d: 'Alternative to ultrasound in adults, never both, never a single test, not in adolescents', r: 'rec 1.5.1&ndash;1.5.5' },
        { t: 'Hyperandrogenism', d: 'History and examination, with a standardised visual scale such as mFG for hirsutism', r: 'rec 1.3.3' },
        { t: 'Menstrual irregularity and hirsutism', d: 'Combined oral contraceptive pills can be recommended', r: 'rec 4.2.1' },
        { t: 'Ovulation induction', d: 'Letrozole first line, ahead of clomiphene, when there are no other infertility factors', r: 'rec 5.3.1, 5.4.5.1' },
        { t: 'Psychological features', d: 'Psychological therapy can be first line for mental health symptoms', r: 'rec 2.8.1' },
        { t: 'Adolescents', d: 'Features without full criteria mean increased risk, reassessed by reproductive maturity', r: 'PP 1.1.4' }
      ]
    },
    'Urogynaecology': {
      root: 'Urinary incontinence',
      sub: 'NICE NG123',
      ref: 'NG123',
      branches: [
        { t: 'Stress or mixed incontinence', d: 'Supervised pelvic floor muscle training for at least 3 months, 8 contractions three times a day', r: '1.4.4&ndash;1.4.5' },
        { t: 'Urgency or mixed incontinence', d: 'Bladder training for at least 6 weeks first line', r: '1.4.11' },
        { t: 'If bladder training is not enough', d: 'Add an overactive bladder medicine when frequency is troublesome', r: '1.4.12' },
        { t: 'Drug treatment', d: 'Duloxetine is not first line and not routinely second line; no systemic HRT for incontinence', r: '1.4.35&ndash;1.4.36' },
        { t: 'Menopausal genitourinary symptoms with overactive bladder', d: 'Offer vaginal oestrogen', r: '1.4.37' },
        { t: 'Surgery for stress incontinence', d: 'Colposuspension or autologous rectus fascial sling, with the retropubic mesh sling as a further option', r: '1.5.2' },
        { t: 'Mesh safety', d: 'Top-down retropubic and single-incision slings only in trials; mesh complications go to a regional MDT', r: '1.1, 1.5' }
      ]
    },
    'Recurrent miscarriage & APS': {
      root: 'Recurrent pregnancy loss',
      sub: 'ESHRE Guideline 2022',
      ref: 'ESHRE RPL 2022',
      branches: [
        { t: 'Definition', d: 'Two or more pregnancy losses, excluding ectopic and molar pregnancy', r: 'definition' },
        { t: 'APS with three or more losses', d: 'Aspirin 75&ndash;100 mg from before conception plus prophylactic heparin from a positive test', r: 'rec 45' },
        { t: 'APS with two losses', d: 'Anticoagulation only within clinical research', r: 'rec 46' },
        { t: 'Hereditary thrombophilia', d: 'No antithrombotic prophylaxis outside research or VTE prevention', r: 'rec 44' },
        { t: 'Thyroid disease', d: 'Treat overt hypothyroidism; do not treat euthyroid women with thyroid antibodies', r: 'rec 47, 51' },
        { t: 'Progesterone', d: 'Insufficient evidence to recommend it for unexplained recurrent loss', r: 'rec 52' },
        { t: 'Genetics', d: 'Genetic counselling when a fetal or parental karyotype is abnormal', r: 'rec 42&ndash;43' }
      ]
    },
    'Subfertility & assisted reproduction': {
      root: 'Fertility problems',
      sub: 'NICE NG257',
      ref: 'NG257',
      branches: [
        { t: 'Access to IVF', d: 'Before the 42nd birthday with a diagnosed cause, unexplained infertility after 2 years, or 12 cycles of insemination', r: '1.39.3' },
        { t: 'Number of cycles', d: 'Three full cycles if under 40; finish the current cycle if she turns 40, then stop', r: '1.39.6' },
        { t: 'What a cycle is', d: 'One ovarian stimulation and transfer of any fresh and frozen embryos', r: '1.39.4' },
        { t: 'Hypogonadotropic hypogonadism', d: 'Healthy weight and moderated exercise, then gonadotrophins with LH activity or GnRH', r: '1.30.1&ndash;1.30.2' },
        { t: 'Hyperprolactinaemia', d: 'Cabergoline to restore ovulation', r: '1.32.1' },
        { t: 'Tubal disease', d: 'Tubal surgery for mild disease where expertise is available', r: '1.34.1' },
        { t: 'Monitoring stimulation', d: 'Ovarian ultrasound, with counselling about multiple pregnancy and hyperstimulation', r: '1.33.1&ndash;1.33.2' }
      ]
    },
    'Shoulder dystocia': {
      root: 'Shoulder dystocia',
      sub: 'RCOG Green-top Guideline No. 42',
      ref: 'GTG 42',
      branches: [
        { t: 'Prediction', d: 'It cannot be predicted or prevented: be ready at every birth', r: 'key recs' },
        { t: 'Large for gestational age', d: 'Increases the incidence of shoulder dystocia and brachial plexus injury', r: 'key recs' },
        { t: 'Suspected LGA baby', d: 'Discuss expectant care, induction and planned caesarean birth', r: 'key recs' },
        { t: 'Previous shoulder dystocia', d: 'Planned caesarean or vaginal birth can both be appropriate', r: 'key recs' },
        { t: 'Recognition', d: 'Call for help, stop pushing, and name it as shoulder dystocia', r: '6.3.1' },
        { t: 'Manoeuvres', d: 'McRoberts and suprapubic pressure first, episiotomy only for access, never fundal pressure, move on if one fails', r: '6.3.1' },
        { t: 'Afterwards', d: 'Accurate documentation, and annual training for all maternity staff', r: 'key recs, 7' }
      ]
    },
    'Intrapartum care': {
      root: 'Intrapartum care',
      sub: 'NICE NG235',
      ref: 'NG235',
      branches: [
        { t: 'Progress in the first stage', d: 'Delay is less than 2 cm in 4 hours, judged with descent, rotation and contractions', r: '1.8.42' },
        { t: 'Suspected delay', d: 'Repeat the vaginal examination 2 hours later; delay if progress is under 1 cm', r: '1.8.45' },
        { t: 'Amniotomy', d: 'Consider it when delay is diagnosed with intact membranes; it shortens labour by about an hour', r: '1.8.46' },
        { t: 'After amniotomy', d: 'No progress at 2 hours means delay: transfer to obstetric-led care', r: '1.8' },
        { t: 'Operative vaginal birth', d: 'Single dose of IV co-amoxiclav within 6 hours of cord clamping', r: '1.9.43' },
        { t: 'Third stage', d: 'Active management is a package: uterotonic, cord clamping and controlled cord traction', r: '1.10.2' },
        { t: 'Prolonged third stage', d: 'Not complete within 30 minutes with active management, 60 minutes with physiological', r: '1.10.20' }
      ]
    },
    'Postnatal care': {
      root: 'Postnatal care',
      sub: 'NICE NG194',
      ref: 'NG194',
      branches: [
        { t: 'Every contact', d: 'General health, concerns, mental health, pelvic floor, contraception and safeguarding', r: '1.2.1&ndash;1.2.2' },
        { t: 'Physical assessment', d: 'Infection, pain, bleeding, bladder and bowel, breasts, VTE, anaemia and pre-eclampsia', r: '1.2.3' },
        { t: 'Red flags', d: 'Heavy bleeding, fever or offensive discharge, leg swelling or breathlessness', r: '1.2.4' },
        { t: 'Sepsis', d: 'Follow the suspected sepsis guideline and assess the baby for infection', r: '1.2' },
        { t: 'Perineal pain', d: 'Persistent or worsening pain can signal depression and long-term difficulties', r: '1.2' },
        { t: 'Inequalities', d: 'MBRRACE-UK: higher maternal death risk by ethnicity and deprivation', r: '1.1.2' }
      ]
    },
    'Endometrial & ovarian cancer': {
      root: 'Suspected gynaecological cancer',
      sub: 'NICE NG12 · BGCS uterine 2021 · BGCS ovarian 2017',
      ref: 'NG12',
      branches: [
        { t: 'Ovarian symptoms', d: 'Persistent symptoms, including IBS-type symptoms first presenting at 50 or over', r: '1.5.1&ndash;1.5.5' },
        { t: 'Under 40', d: 'Ultrasound scan, not CA125 alone', r: '1.5.6&ndash;1.5.7' },
        { t: '40 or over', d: 'Measure CA125 in primary care', r: '1.5.8' },
        { t: 'Abnormal result', d: 'CA125 above threshold with abnormal ultrasound, or ultrasound suggesting cancer: suspected cancer referral', r: '1.5.11' },
        { t: 'Endometrial, 55 or over', d: 'Unexplained post-menopausal bleeding not from HRT: suspected cancer pathway referral', r: '1.5.12' },
        { t: 'Endometrial, other presentations', d: 'Discharge, thrombocytosis or visible haematuria: consider urgent direct access ultrasound', r: '1.5.13' },
        { t: 'Endometrial surgery', d: 'FIGO IA G1/G2 at a diagnostic unit; high grade or IB+ at a cancer centre; SLNB replaces lymphadenectomy', r: 'BGCS 2021' },
        { t: 'Ovarian surgery', d: 'Stage I-II: complete resection plus full staging. Advanced: complete cytoreduction, or 3 cycles then interval debulking', r: 'BGCS 2017' }
      ]
    },
    'Antenatal care, placenta & growth': {
      root: 'Antenatal care',
      sub: 'NICE NG201',
      ref: 'NG201',
      branches: [
        { t: 'Booking by 10 weeks', d: 'BMI from height and weight, full blood count, blood group and rhesus D status', r: '1.2.12' },
        { t: 'Screening offered', d: 'Infectious diseases, sickle cell and thalassaemia, fetal anomaly; she can accept or decline any part', r: '1.2.13' },
        { t: 'Dating scan', d: '11+2 to 14+1 weeks: gestational age, multiple pregnancy, aneuploidy screening', r: '1.2.14' },
        { t: 'Anomaly scan', d: '18+0 to 20+6 weeks: anomalies and placental location', r: '1.2.15' },
        { t: '28 weeks', d: 'Full blood count, group and antibodies, anti-D if rhesus D-negative and not sensitised', r: '1.2.16' },
        { t: 'Risk assessments at booking', d: 'VTE, gestational diabetes (OGTT at 24+0 to 28+0), pre-eclampsia (aspirin), fetal growth restriction', r: '1.2.18-1.2.29' },
        { t: 'Growth monitoring', d: 'Symphysis-fundal height from 24+0 weeks, no more often than every 2 weeks; scan if small or large', r: '1.2.30-1.2.32' },
        { t: 'Reduced fetal movements', d: 'After 24+0 weeks she can contact maternity services at any time of day or night', r: '1.2.34' }
      ]
    },
    'Induction of labour': {
      root: 'Induced labour',
      sub: 'NICE NG207',
      ref: 'NG207',
      branches: [
        { t: 'Timing', d: 'Risks rise beyond 41+0 weeks; induction from 41+0 may reduce them, weighed against her birth experience', r: '1.2.3-1.2.5' },
        { t: 'Membrane sweep', d: 'Discuss at visits after 39+0 weeks, with verbal consent', r: '1.3.2' },
        { t: 'Bishop score 6 or less', d: 'Dinoprostone tablet, gel or controlled-release system, or low-dose 25 microgram oral misoprostol', r: '1.3.7' },
        { t: 'Bishop score 6 or less, prostaglandins unsuitable', d: 'Balloon catheter or osmotic cervical dilator; also if she chooses a mechanical method', r: '1.3.8' },
        { t: 'Bishop score more than 6', d: 'Amniotomy plus intravenous oxytocin infusion', r: '1.3.9' },
        { t: 'Hyperstimulation', d: 'Stop the medication or remove the vaginal product, and consider tocolysis', r: '1.7.1' },
        { t: 'Previous caesarean birth', d: 'Prostaglandins contraindicated by their marketing authorisations with a uterine scar; discuss the choices', r: '1.2.17' },
        { t: 'Before any sweep or induction', d: 'Check previous scans for a low-lying placenta', r: '1.7.6' }
      ]
    },
    'Cervical screening & cancer': {
      root: 'Cervical screening',
      sub: 'NHS CSP programme and colposcopy management',
      ref: 'CSP',
      branches: [
        { t: '2-week-wait referral', d: '?invasion, high-grade dyskaryosis, ?glandular neoplasia, borderline endocervical changes; 93% offered colposcopy within 2 weeks', r: 'ch.2' },
        { t: '18-week pathway', d: 'Low-grade dyskaryosis, borderline squamous, persistent hrHPV cytology-negative, persistent inadequate; 99% within 6 weeks', r: 'ch.2' },
        { t: 'Inadequate or HPV-unavailable sample', d: 'Repeat in no less than 3 months', r: '4.2' },
        { t: 'Two consecutive inadequate or HPV-unavailable results', d: 'Refer to colposcopy', r: '4.2' },
        { t: '24-month repeat still inadequate', d: 'Exception to repeating again: refer to colposcopy', r: '4.2' },
        { t: 'hrHPV positive, cytology negative at 24 months', d: 'Refer to colposcopy', r: '4.1' },
        { t: 'Test of cure after CGIN excision', d: 'Sample at 6 months, second 12 months later; both negative then discharge or recall in 3 years', r: '6.2' }
      ]
    },
    'Sexual health': {
      root: 'Emergency contraception',
      sub: 'FSRH 2017, amended 2026',
      ref: 'FSRH EC',
      branches: [
        { t: 'Copper IUD', d: 'Most effective method; give oral EC at referral in case insertion fails', r: 'Grade C' },
        { t: 'Ulipristal acetate 30 mg', d: 'Effective up to 120 hours after unprotected sex', r: 'Grade B' },
        { t: 'Levonorgestrel 1.5 mg', d: 'Licensed to 72 hours; ineffective beyond 96 hours', r: 'Grade B' },
        { t: 'After ovulation', d: 'Oral EC is ineffective', r: 'Grade B' },
        { t: 'Weight and BMI', d: 'May reduce oral EC effectiveness, especially levonorgestrel; copper IUD not affected but expulsion risk rises', r: 'Grade C' },
        { t: 'Enzyme-inducing drugs', d: 'Copper IUD if appropriate; 3 mg levonorgestrel considered, double-dose ulipristal not recommended', r: 'Grade D' },
        { t: 'Breastfeeding', d: 'No interruption needed after a single dose of ulipristal acetate', r: 'Grade D' }
      ]
    },
    'Fetal monitoring in labour': {
      root: 'Fetal monitoring',
      sub: 'NICE NG229',
      ref: 'NG229',
      branches: [
        { t: 'Choose the method', d: 'Assess antenatal risk factors at the onset of labour', r: '1.2.5' },
        { t: 'First stage, low risk', d: 'Auscultate for at least 1 minute after a contraction, at least every 15 minutes', r: '1.2.9' },
        { t: 'Second stage, low risk', d: 'At least 1 minute after a contraction, at least every 5 minutes', r: '1.2.10' },
        { t: 'Rising baseline or a deceleration', d: 'Auscultate more often, for example after 3 consecutive contractions', r: '1.2.11' },
        { t: 'Normal CTG', d: 'Continue and repeat a full risk assessment at least hourly', r: '1.5.4' },
        { t: 'Pathological CTG', d: 'Urgent obstetric and senior midwife review; exclude cord prolapse, abruption, rupture', r: '1.5.7' },
        { t: 'Acute bradycardia or 3-minute deceleration', d: 'Urgent obstetric review', r: '1.5.9' },
        { t: 'Fetal blood sampling', d: 'No NICE recommendation: limited evidence', r: '1.7' }
      ]
    },
    'Neonatal resuscitation': {
      root: 'Newborn life support',
      sub: 'Resuscitation Council UK 2025',
      ref: 'NLS 2025',
      branches: [
        { t: 'First minute', d: 'Start the clock, delay cord clamping, stimulate, thermal care, assess breathing and heart rate', r: 'birth' },
        { t: 'Preterm under 32 weeks', d: 'Undried body in a plastic bag plus radiant heat; CPAP 5-8 cm H2O, PIP 25, PEEP 6, over 30% oxygen', r: 'preterm' },
        { t: 'Inadequate breathing', d: '5 inflation breaths at 30 cm H2O with air, PEEP 6, look for chest rise', r: 'inflation' },
        { t: 'Chest not moving', d: 'Mask and airway position, two-person support, consider SGA, higher pressure, suction, tracheal tube', r: 'airway' },
        { t: 'Ventilation', d: 'Once the chest moves, ventilation breaths at 30 per minute', r: 'ventilation' },
        { t: 'Heart rate under 60', d: '15 cycles of 3 compressions to 1 ventilation in 100% oxygen, reassess every 30 seconds', r: 'compressions' },
        { t: 'Oxygen targets', d: 'Pre-ductal SpO2 70-75% at 3 min, 80-85% at 5 min, 85-95% at 10 min', r: 'SpO2' },
        { t: 'Refractory bradycardia', d: 'Vascular access, glucose, drugs, volume, pneumothorax, congenital abnormality', r: 'drugs' }
      ]
    },
    'Ethics consent & governance': {
      root: 'Consent and capacity',
      sub: 'MCA 2005 · GMC 2020 · GMC 0-18 years',
      ref: 'MCA 2005',
      branches: [
        { t: 'Five principles', d: 'Presume capacity, help her decide, unwise is not incapable, best interests, least restrictive option', r: 's.1' },
        { t: 'Lack of capacity', d: 'Impairment of or disturbance in the mind or brain, permanent or temporary', r: 's.2' },
        { t: 'Unable to decide', d: 'Understand, retain, use or weigh, or communicate', r: 's.3' },
        { t: 'Best interests', d: 'All relevant circumstances, possible return of capacity, participation, wishes and beliefs, consult others', r: 's.4' },
        { t: 'Life-sustaining treatment', d: 'No decision motivated by a desire to bring about death', r: 's.4(5)' },
        { t: 'Advance decision', d: 'Made at 18 or over, with capacity; can be withdrawn or altered at any time', r: 's.24' },
        { t: 'Validity and applicability', d: 'Withdrawn, superseded by an LPA, inconsistent acts, capacity at the time, changed circumstances', r: 's.25' },
        { t: 'Refusing life-sustaining treatment', d: 'Needs an explicit statement plus writing, signature and witness', r: 's.25(5)-(6)' },
        { t: 'GMC principles', d: 'Involve the patient, meaningful dialogue, find out what matters, presume adult capacity, overall benefit', r: 'GMC 2020' },
        { t: 'Young people', d: '16 presumed competent; under 16 by maturity; complex decisions need more; a competent refusal cannot be overridden by parents', r: 'GMC 0-18' }
      ]
    },
    'Fetal medicine & antenatal diagnosis': {
      root: 'Invasive prenatal testing',
      sub: 'RCOG Green-top 8 (2021)',
      ref: 'GTG 8',
      branches: [
        { t: 'Why test', d: 'Higher-chance aneuploidy screening, structural anomaly, known inherited disease', r: 'background' },
        { t: 'Miscarriage risk', d: 'Below 0.5% with an appropriately trained operator; around 1% in twins', r: 'Grade B' },
        { t: 'CVS timing', d: 'Not before 10+0; usually 11+0 to 13+6, or 14+0 to 14+6 if required', r: 'Grade D' },
        { t: 'Amniocentesis timing', d: 'Not before 15+0 weeks', r: 'Grade A' },
        { t: 'Consent', d: 'Informed written consent: risks, timing and communication of results, storage, benefits, alternatives', r: 'consent' },
        { t: 'Blood-borne viruses', d: 'Review viral load and antigen results; discuss individualised transmission risk', r: 'Grade C' },
        { t: 'Definitive diagnosis', d: 'Still the only definitive diagnostic tests for aneuploidy in pregnancy', r: 'background' }
      ]
    },
    'Infections in pregnancy': {
      root: 'Chickenpox in pregnancy',
      sub: 'RCOG Green-top 13',
      ref: 'GTG 13',
      branches: [
        { t: 'Check immunity', d: 'Careful history; test VZV immunity if uncertain or from tropical or subtropical countries', r: 'good practice' },
        { t: 'Significant exposure, non-immune', d: 'VZIG as soon as possible, effective up to 10 days after contact', r: 'Grade D' },
        { t: 'Infectious period', d: '8 to 28 days after exposure with VZIG; 8 to 21 days without', r: 'Grade D' },
        { t: 'Rash at 20+0 or beyond', d: 'Oral aciclovir if within 24 hours of rash onset', r: 'Grade C' },
        { t: 'Before 20 weeks', d: 'Aciclovir still considered, with risks and benefits discussed', r: 'Grade C' },
        { t: 'Severe chickenpox', d: 'Intravenous aciclovir', r: 'Grade D' },
        { t: 'VZIG after the rash', d: 'No therapeutic benefit; do not use', r: 'Grade D' },
        { t: 'Re-exposure after 3 weeks', d: 'A second dose of VZIG may be required', r: 'good practice' }
      ]
    },
    'Intrapartum emergencies': {
      root: 'Cord prolapse',
      sub: 'RCOG Green-top 50',
      ref: 'GTG 50',
      branches: [
        { t: 'Diagnosis', d: 'Speculum and/or digital vaginal examination when suspected', r: 'good practice' },
        { t: 'Call for help', d: 'Immediate assistance and preparation for birth in theatre', r: 'good practice' },
        { t: 'Elevate the presenting part', d: 'Manually or by filling the urinary bladder', r: 'Grade D' },
        { t: 'Position', d: 'Knee-chest, or left lateral with head down and a pillow under the left hip', r: 'good practice' },
        { t: 'Handle the cord minimally', d: 'To prevent vasospasm', r: 'Grade D' },
        { t: 'No manual replacement', d: 'Insufficient data; not recommended', r: 'Grade D' },
        { t: 'Tocolysis', d: 'Consider while preparing for caesarean if fetal heart abnormalities persist', r: 'good practice' },
        { t: 'Mode of birth', d: 'Caesarean section if vaginal birth is not imminent', r: 'Grade B' }
      ]
    },
    'Gynaecological oncology': {
      root: 'Suspected ovarian mass',
      sub: 'RCOG Green-top 62',
      ref: 'GTG 62',
      branches: [
        { t: 'Premenopausal masses', d: 'Many can be managed conservatively', r: 'overview' },
        { t: 'Simple cyst 30-50 mm', d: 'Asymptomatic cysts need no follow-up', r: 'level 4' },
        { t: 'Simple cyst over 50 mm', d: 'Consider MRI or surgery', r: 'level 4' },
        { t: 'Risk of malignancy', d: 'RMI I = ultrasound score x menopausal status x CA125', r: 'level 1+' },
        { t: 'RMI threshold', d: '200 gives 78% sensitivity and 87% specificity', r: 'RMI I' },
        { t: 'Benign mass needing surgery', d: 'Laparoscopy is generally the gold standard', r: 'surgery' },
        { t: 'Beware', d: 'Up to 20% of borderline tumours look like simple cysts', r: 'caution' }
      ]
    },
    'Vulval & vaginal disease': {
      root: 'Vulval conditions',
      sub: 'BASHH 2023',
      ref: 'BASHH 2023',
      branches: [
        { t: 'Lichen sclerosus', d: 'Clobetasol propionate first line with tapering induction', r: 'grade 1A' },
        { t: 'Intolerance', d: 'Mometasone furoate as an alternative', r: 'alternative' },
        { t: 'When to biopsy', d: 'Diagnosis in doubt, atypical features, or no response to treatment', r: 'biopsy' },
        { t: 'Erosive disease', d: 'Biopsy across the edge of the erosion', r: 'biopsy' },
        { t: 'Suspected HSIL or SCC', d: 'Biopsy is a necessity', r: 'biopsy' },
        { t: 'Introital narrowing', d: 'Dilator coated with clobetasol propionate', r: 'grade 2D' }
      ]
    },
    'Medical disorders in pregnancy': {
      root: 'Epilepsy in pregnancy',
      sub: 'RCOG Green-top 68',
      ref: 'GTG 68',
      branches: [
        { t: 'Preconception folic acid', d: '5 mg a day before conception and to the end of the first trimester', r: 'good practice' },
        { t: 'Drug choice', d: 'Lowest effective dose of the most appropriate drug', r: 'Grade B' },
        { t: 'Valproate and polytherapy', d: 'Change before conception on specialist advice', r: 'good practice' },
        { t: 'Seizure control', d: 'Two-thirds will not deteriorate in pregnancy', r: 'Grade C' },
        { t: 'Fetal imaging', d: 'Detailed ultrasound to fetal anomaly screening standards', r: 'Grade D' },
        { t: 'Drug levels', d: 'Routine serum monitoring not recommended in pregnancy', r: 'Grade C' },
        { t: 'Neurodevelopment', d: 'Valproate is the concern; carbamazepine and lamotrigine appear not to affect it', r: 'evidence' }
      ]
    },
    'Gynaecological emergencies': {
      root: 'Pelvic inflammatory disease',
      sub: 'BASHH 2019',
      ref: 'BASHH PID',
      branches: [
        { t: 'First line', d: 'Ceftriaxone 1 g IM once, then doxycycline plus metronidazole for 14 days', r: 'regimen' },
        { t: 'Alternative', d: 'Ofloxacin plus metronidazole for 14 days', r: 'regimen' },
        { t: 'Quinolones', d: 'Avoid ofloxacin and moxifloxacin if gonorrhoea risk is high', r: 'caution' },
        { t: 'Levofloxacin', d: '500 mg once daily for 14 days as a convenient alternative', r: 'alternative' },
        { t: 'IUD', d: 'Risk of PID only in the 4 to 6 weeks after insertion', r: 'risk' },
        { t: 'Severe disease', d: 'Pyrexia over 38, tubo-ovarian abscess, pelvic peritonitis', r: 'admission' },
        { t: 'Partners', d: 'Current partners screened; trace contacts within 6 months', r: 'Grades 1D, 2D' }
      ]
    },
    'Fetal medicine & infections in pregnancy': {
      root: 'Viral rash in pregnancy',
      sub: 'UKHSA 2024',
      ref: 'UKHSA',
      branches: [
        { t: 'Which viruses', d: 'Parvovirus B19, rubella, measles and chickenpox', r: 'scope' },
        { t: 'Parvovirus test', d: 'Specific IgM on the first serum from the day after rash onset', r: 'testing' },
        { t: 'Late sampling', d: 'A negative IgM excludes only the 4 weeks before collection', r: 'testing' },
        { t: 'Confirm before 20 weeks', d: 'Alternative assay: high B19V DNA or IgG seroconversion', r: 'confirmation' },
        { t: 'Fetal risk under 20 weeks', d: 'About 9% excess intrauterine death; hydrops in 3% at 9 to 20 weeks', r: 'risk' },
        { t: 'After 20 weeks', d: 'Hydrops or fetal loss under 1%', r: 'risk' },
        { t: 'Timing', d: 'Fetal consequences 3 to 5 weeks after maternal infection', r: 'risk' },
        { t: 'Management', d: 'Specialist advice, serial ultrasound and Doppler; transfusion improves outcome', r: 'management' }
      ]
    },
    'Adolescent gynaecology': {
      root: 'Contraception for young people',
      sub: 'FSRH 2019',
      ref: 'FSRH CEU',
      branches: [
        { t: 'Under 16, England and Wales', d: 'Fraser Guidelines as good practice for treatment without parental consent', r: 'consent' },
        { t: 'Scotland', d: 'Age of Legal Capacity (Scotland) Act 1991: understanding nature and consequence', r: 'consent' },
        { t: 'Competence', d: 'Understand, weigh risks and benefits, express own wishes', r: 'Grade C' },
        { t: 'When to assess', d: 'At each relevant visit, and document it', r: 'Grade C' },
        { t: 'No assumptions', d: 'Never infer incapacity from age alone or disability', r: 'consent' },
        { t: 'Confidentiality', d: 'Same duty as for an adult; explain the policy and its limits', r: 'Grade C' },
        { t: 'Fraser criteria', d: 'Cannot be persuaded to involve parents; best interests require treatment', r: 'Box 2' }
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
          ' <span class="mm-r">' + (m.ref ? m.ref + ' ' : '') + b.r + '</span></div></li>';
      });
      h += '</ul></div>';
      h += '<div class="mm-foot">Source: ' + esc(m.sub) + ' · Dr. Mostafa ElGendy - MRCOG</div>';
      show(h);
    }

    function index() {
      var h = '<h3>🗺 Mind maps — one page per topic</h3><p class="en-sub">The whole topic as a single tree, every branch with its recommendation.</p><div class="en-list">';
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
    },
    {
      key: 'gdm',
      title: 'Gestational and pre-existing diabetes',
      sub: 'NICE NG3 Diabetes in pregnancy',
      cards: [
        {
          name: 'Gestational diabetes',
          color: '#B3476B',
          lines: [
            'Diagnosed on a 75 g OGTT: fasting 5.6 mmol/L or more, or 2-hour 7.8 mmol/L or more',
            'Fasting below 7 at diagnosis: diet and exercise first',
            'Metformin if targets are missed in 1&ndash;2 weeks; insulin if metformin is unsuitable or targets still missed',
            'Fasting 7.0 or more at diagnosis: immediate insulin, with or without metformin',
            'Give birth no later than 40+6 weeks',
            'Stop glucose-lowering therapy immediately after birth'
          ]
        },
        {
          name: 'Type 1 or type 2 diabetes',
          color: '#2F5C9C',
          lines: [
            'Known before pregnancy',
            'Preconception HbA1c below 48 mmol/mol if achievable without hypoglycaemia',
            'Elective birth between 37+0 and 38+6 weeks if there are no other complications',
            'Metformin can resume or continue while breastfeeding in type 2; avoid other oral agents',
            'Isophane insulin is the first choice for long-acting insulin in pregnancy'
          ]
        }
      ],
      tell: [
        ['How it is diagnosed', 'Only gestational diabetes is diagnosed on the OGTT thresholds'],
        ['Timing of birth', '37+0 to 38+6 weeks for pre-existing diabetes; by 40+6 for gestational diabetes'],
        ['After the birth', 'Stop in gestational diabetes; metformin may continue in type 2'],
        ['Glucose targets', 'The same capillary targets apply to both'],
        ['Steroids for fetal lungs', 'Not a contraindication in either; insulin-treated women need extra insulin by an agreed protocol (NG3 1.3.41&ndash;1.3.42)']
      ],
      mgmt: 'Gestational diabetes: diet and exercise, then metformin, then insulin, with birth by 40+6 (NG3 1.2.18&ndash;1.2.21, 1.4.4). Pre-existing diabetes: elective birth at 37+0 to 38+6, or earlier with metabolic or other complications (NG3 1.4.2&ndash;1.4.3).',
      src: 'Source: NICE NG3 Diabetes in pregnancy (recommendations 1.2, 1.3, 1.4, 1.6)'
    },
    {
      key: 'pprom',
      title: 'P-PROM and preterm labour with intact membranes',
      sub: 'NICE NG25 Preterm labour and birth',
      cards: [
        {
          name: 'P-PROM',
          color: '#8C3A6B',
          lines: [
            'Rupture of membranes before the onset of labour, before 37 weeks',
            'Speculum: pooling of amniotic fluid confirms it and no further test is needed',
            'No pooling: use an IGFBP-1 or PAMG-1 test of vaginal fluid; never nitrazine',
            'Oral erythromycin 250 mg four times a day for up to 10 days or until labour',
            'Corticosteroids offered at 24+0 to 33+6 weeks'
          ]
        },
        {
          name: 'Preterm labour, intact membranes',
          color: '#BE8A2F',
          lines: [
            'Symptoms with a clinical assessment that confirms the possibility of preterm labour',
            'At 30+0 weeks or more: cervical length 15 mm or less, or fetal fibronectin above 50 ng/ml, supports the diagnosis',
            'Do not use cervical length and fetal fibronectin together',
            'Nifedipine tocolysis at 26+0 to 33+6 weeks to gain time for steroids and transfer',
            'Corticosteroids offered at 24+0 to 33+6 weeks'
          ]
        }
      ],
      tell: [
        ['What confirms it', 'Pooling of fluid at speculum for P-PROM; a short cervix or positive fibronectin for preterm labour'],
        ['Fibronectin swab', 'Take it before any digital vaginal examination (NG25 1.7.2)'],
        ['Antibiotics', 'Erythromycin for P-PROM; intrapartum antibiotics in preterm labour follow the neonatal infection guideline (NG25 1.4.1, 1.11.1)'],
        ['Tocolysis', 'Nifedipine in preterm labour with intact membranes; P-PROM follows the antibiotic and steroid pathway'],
        ['Both', 'Corticosteroids at 24+0 to 33+6 weeks, and magnesium sulfate for neuroprotection at 24+0 to 29+6']
      ],
      mgmt: 'P-PROM: erythromycin for up to 10 days or until labour, corticosteroids at 24+0 to 33+6 weeks, and magnesium sulfate at 24+0 to 29+6 when birth is planned within 24 hours (NG25 1.4.1, 1.9.2, 1.10.2). Preterm labour with intact membranes: nifedipine at 26+0 to 33+6 weeks, with an oxytocin receptor antagonist if nifedipine is contraindicated, and never a betamimetic (NG25 1.8.3&ndash;1.8.5).',
      src: 'Source: NICE NG25 Preterm labour and birth (recommendations 1.3, 1.4, 1.7, 1.8, 1.9, 1.10)'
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
