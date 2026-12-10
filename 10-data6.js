var VIVA = [
/* --- Severe pre-eclampsia (NICE NG133) --- */
{s:"pe", q:"What blood pressure defines severe hypertension in pregnancy, and how do you treat it?",
 a:"A BP of 160/110 mmHg or above is severe hypertension and must be treated urgently. First-line is oral labetalol — avoided if she is asthmatic — with nifedipine or methyldopa as alternatives, and intravenous treatment if the oral route is unsuitable (per local protocol). The NG133 target is a BP of 135/85 mmHg or less.",
 k:["Threshold: ≥160/110 mmHg = severe","Oral labetalol first line (avoid in asthma)","Target BP 135/85 mmHg or less (NG133)","Alternatives: nifedipine, methyldopa; IV treatment per local protocol"]},
{s:"pe", q:"Which drug do you give for seizure prophylaxis in severe pre-eclampsia, and how do you protect her lungs?",
 a:"Magnesium sulfate — a loading dose followed by a maintenance infusion, with monitoring for toxicity. To reduce the risk of pulmonary oedema, keep a careful fluid balance (follow the local fluid limit), with a catheter and hourly urine output monitoring.",
 k:["Magnesium sulfate: loading dose, then maintenance infusion","Monitor for magnesium toxicity","Careful fluid balance (local limit)","Hourly urine output via catheter"]},
{s:"pe", q:"A woman at 34 weeks has severe pre-eclampsia with a platelet count of 92 and raised transaminases. What is the plan for birth?",
 a:"Recommend planned birth once she is stabilised, after corticosteroids for fetal lung maturity, as a shared decision. The mode of birth depends on the clinical circumstances — caesarean if induction looks unfavourable or her condition deteriorates. Blood pressure monitoring continues closely after birth, because pre-eclampsia can worsen postnatally.",
 k:["Stabilise first, then planned birth at 34 weeks with severe features","Corticosteroids for fetal lung maturity","Mode of birth by circumstances; caesarean if induction unfavourable or deterioration","Close postnatal BP monitoring and GP follow-up"]},
/* --- Gestational diabetes (NICE NG3) --- */
{s:"gdm", q:"What are the diagnostic thresholds for gestational diabetes on a 75 g OGTT?",
 a:"Per NICE NG3, gestational diabetes is diagnosed if the fasting glucose is 5.6 mmol/L or above, or the 2-hour value is 7.8 mmol/L or above, on a 75 g oral glucose tolerance test.",
 k:["75 g OGTT","Fasting ≥5.6 mmol/L","2-hour ≥7.8 mmol/L","Source: NICE NG3"]},
{s:"gdm", q:"What blood glucose targets do you set for a woman with gestational diabetes, and what is the treatment ladder?",
 a:"Targets are fasting below 5.3 mmol/L, 1-hour post-meal below 7.8 mmol/L and 2-hour below 6.4 mmol/L, checked every day, fasting and 1 hour after meals. Start with diet and activity and review in 1–2 weeks; if targets are not met, offer metformin; add or switch to insulin if still uncontrolled — or start insulin at diagnosis, with or without metformin, if the fasting glucose is 7.0 mmol/L or above.",
 k:["Targets: fasting <5.3, 1-hour <7.8, 2-hour <6.4 mmol/L","Diet and activity first, review in 1–2 weeks","Then metformin, then insulin","Fasting ≥7.0 mmol/L at diagnosis → insulin straight away"]},
{s:"gdm", q:"How do you plan the birth and the postnatal follow-up in gestational diabetes?",
 a:"Serial growth scans run from 28 weeks, and birth is planned by 40+6 weeks — offer induction of labour or elective caesarean if she has not given birth by then. After birth, glucose-lowering treatment stops; check a fasting glucose at 6–13 weeks and then have an annual test for diabetes, because of the high risk of type 2 diabetes.",
 k:["Growth scans from 28 weeks","Birth by 40+6 weeks","Stop glucose-lowering treatment after birth","Fasting glucose at 6–13 weeks, then an annual diabetes test"]},
/* --- Reduced fetal movements (RCOG GTG 57) --- */
{s:"rfm", q:"A woman reports reduced fetal movements. Is listening with a hand-held Doppler adequate assessment?",
 a:"No. A hand-held Doppler or Pinard only confirms a heartbeat at that moment and is not sufficient assessment. She needs a CTG — computerised CTG where available — alongside a focused history, examination, BP and urinalysis.",
 k:["Doppler/Pinard alone is NOT sufficient","CTG (computerised where available)","Focused history, BP, urinalysis, fundal height","Never send her away for ‘wasting time’"]},
{s:"rfm", q:"When is an ultrasound scan indicated in reduced fetal movements?",
 a:"Ultrasound for growth, liquor volume and umbilical artery Doppler is indicated when the episode is recurrent, as in this case, or when other risk factors or abnormal findings are present. A single episode with a normal CTG and no risk factors may not need a scan.",
 k:["Growth, liquor volume, umbilical artery Doppler","Indicated in recurrent RFM","Review growth trajectory and stillbirth risk factors","CTG remains the first-line test"]},
{s:"rfm", q:"This is her second episode of reduced movements at 38 weeks and all investigations are normal. What do you offer?",
 a:"If assessment is normal, reassure her: GTG 57 gives no indication to expedite birth, and expediting (including from 39+0 weeks) is an individual decision made with her. Review for predisposing causes because this is recurrent. Whatever she decides, safety-net clearly: if movements reduce again she must come straight back the same day, day or night, and give her the RCOG patient leaflet on fetal movements.",
 k:["Normal assessment: no indication to expedite birth (GTG 57)","Review causes; individual decision with her","Safety-net: return the same day if it recurs","RCOG fetal movements leaflet"]},
/* --- Shoulder dystocia (RCOG GTG 42) --- */
{s:"shoulder", q:"Talk me through HELPERR in shoulder dystocia.",
 a:"H — Help: declare the emergency, call the senior obstetrician, anaesthetist, neonatologist and extra midwives, note the time and ask her to stop pushing. E — Evaluate for episiotomy, only to gain access for internal manoeuvres. L — Legs into McRoberts position with routine axial traction. P — Pressure: suprapubic pressure from behind the fetal back. E — Enter: internal rotation manoeuvres such as Rubin II or Wood's screw. R — Remove the posterior arm. R — Roll onto all fours and repeat.",
 k:["Declare it, call for help, note the time, stop pushing","McRoberts resolves a large proportion","Suprapubic — never fundal — pressure","Episiotomy only for access, it does not release the shoulder"]},
{s:"shoulder", q:"What must you never do when managing shoulder dystocia?",
 a:"Never apply fundal pressure — it worsens impaction and risks uterine rupture. Traction should be routine and axial, in line with the fetal spine, not excessive or downward. And do not keep her pushing against an undelivered shoulder while you set up — she stops pushing until the manoeuvres begin.",
 k:["Never fundal pressure","Routine axial traction only","Ask her to stop pushing initially","Work through the manoeuvres in sequence, do not panic-repeat one step"]},
{s:"shoulder", q:"The baby is delivered after shoulder dystocia. What do you do next?",
 a:"Examine carefully for perineal trauma and anticipate a postpartum haemorrhage. The neonatal team assesses the baby for Erb's palsy and clavicular or humeral fracture. Document everything meticulously — timings, manoeuvres, who was present — and debrief the parents. For future pregnancies, discuss the recurrence risk and offer a discussion about planned caesarean, particularly after a difficult delivery or injury.",
 k:["Check perineum; anticipate PPH","Neonatal check: Erb's palsy, clavicle/humerus fracture","Meticulous documentation and parental debrief","Future pregnancies: recurrence discussion, offer planned caesarean discussion"]},
/* --- Cord prolapse (RCOG GTG 50) --- */
{s:"cord", q:"You diagnose cord prolapse. What are your immediate actions?",
 a:"Call for help immediately — senior obstetrician, anaesthetist, theatre team and neonatologist. Keep your examining hand in the vagina, manually elevating the presenting part off the cord until the baby is delivered, and handle the cord as little as possible because handling causes vasospasm. Move her into knee–chest or exaggerated Sims position, stop any oxytocin infusion, and consider terbutaline 0.25 mg subcutaneously to abolish contractions.",
 k:["Call for help; keep the presenting part manually elevated","Minimal cord handling — vasospasm","Knee–chest or exaggerated Sims position","Stop oxytocin; terbutaline 0.25 mg SC"]},
{s:"cord", q:"Theatre is not immediately available in a cord prolapse. What buys you time?",
 a:"Fill the bladder with 500–750 mL of saline via a urinary catheter — the full bladder elevates the presenting part off the cord. Continue manual elevation and positioning meanwhile, and remember to empty the bladder before the caesarean section.",
 k:["Bladder filling: 500–750 mL saline via catheter","Continue manual elevation","Empty the bladder before caesarean","Keep monitoring and communicate with the woman"]},
{s:"cord", q:"How is the baby delivered in cord prolapse, and under what anaesthetic?",
 a:"Unless she is fully dilated with delivery imminent — when an assisted vaginal birth may be faster — proceed to a category 1 caesarean section, usually under general anaesthesia, maintaining manual elevation of the presenting part until the baby is out. Afterwards: cord gases, neonatal review, full documentation and a debrief.",
 k:["Category 1 caesarean unless vaginal birth is imminent and faster","Usually general anaesthesia","Maintain elevation until delivery","Cord gases, documentation, debrief"]},
/* --- Pathological CTG (NICE NG229) --- */
{s:"ctg", q:"What does DR C BRAVADO stand for in CTG interpretation?",
 a:"Determine Risk, Contractions, Baseline Rate, Variability, Accelerations, Decelerations, and Overall impression — a structured order that stops you fixating on one feature of the trace.",
 k:["Determine Risk, Contractions","Baseline Rate, Variability","Accelerations, Decelerations","Overall impression"]},
{s:"ctg", q:"Classify this CTG: baseline 168 bpm, variability under 5 bpm with recurrent late decelerations.",
 a:"The baseline of 168 is a red feature — under NG229, red is below 100 or above 160 bpm; the old 161–180 amber band was dropped. Variability under 5 bpm is amber while it lasts 30–50 minutes and red only beyond 50 minutes, though reduced variability combined with a rise in baseline is a strong indicator of compromise. Any late deceleration is red, regardless of how many contractions they occur with. A single red feature makes the trace pathological.",
 k:["Baseline above 160 (or below 100) = red","Variability <5 bpm: amber 30–50 min, red over 50 min","Any late deceleration = red","Any 1 red feature = pathological trace"]},
{s:"ctg", q:"What is intrauterine resuscitation, and what must it not delay here?",
 a:"Stop the oxytocin infusion, turn her to full left lateral, give IV fluids cautiously if she is hypotensive, correct epidural-related hypotension, consider terbutaline if hyperstimulation persists, and check the maternal pulse so you are not confusing the two heart rates. Escalate to the consultant at once. With a pathological trace, thick meconium and a cervix at 7 cm, the decision is to expedite birth by category 1 caesarean — fetal blood sampling must not be used to watch and wait here.",
 k:["Stop oxytocin; full left lateral; fluids if hypotensive","Consider terbutaline for hyperstimulation; check maternal pulse","Escalate to consultant, anaesthetist, neonatal team","Expedite birth — FBS must not delay delivery"]},
/* --- Postpartum haemorrhage (RCOG GTG 52) --- */
{s:"pph", q:"Which uterotonics do you use for an atonic postpartum haemorrhage, and at what doses?",
 a:"Oxytocin 5 units IV slowly, or an infusion of 40 units in 500 mL. Ergometrine 500 micrograms IM — avoided in hypertension or pre-eclampsia. Carboprost 250 micrograms IM, repeated at 15-minute intervals to a maximum of 8 doses — avoided in asthma. Rub up a contraction while the drugs are drawn up, and work through the 4 Ts in parallel.",
 k:["Oxytocin 5 units IV slowly (or 40 units in 500 mL infusion)","Ergometrine 500 micrograms IM — avoid in hypertension","Carboprost 250 micrograms IM, 15-minutely, max 8 doses — avoid in asthma","Declare the emergency and activate the major haemorrhage protocol"]},
{s:"pph", q:"What is the role and timing of tranexamic acid in postpartum haemorrhage?",
 a:"Give tranexamic acid 1 g IV as soon as possible after the birth, and within 3 hours — the WOMAN trial showed reduced death from bleeding when it is given in that window, and RCOG GTG 52 recommends it. It is an adjunct, never a substitute for uterotonics, resuscitation and escalation.",
 k:["Tranexamic acid 1 g IV","As soon as possible, within 3 hours of birth","Evidence: WOMAN trial; recommended in GTG 52","Adjunct — resuscitation and uterotonics continue"]},
{s:"pph", q:"What are the 4 Ts of postpartum haemorrhage?",
 a:"Tone — uterine atony, the commonest cause. Tissue — retained placenta or products, so check the placenta is complete. Trauma — perineal, vaginal or cervical tears. Thrombin — coagulopathy. Examine systematically for all four while resuscitation proceeds, rather than assuming atony and stopping there.",
 k:["Tone: atony","Tissue: retained placenta/products — check the placenta","Trauma: genital tract tears","Thrombin: coagulopathy"]},
/* --- Fourth-degree tear (RCOG GTG 29) --- */
{s:"oasi", q:"How and where should a fourth-degree tear be repaired?",
 a:"In theatre, under a spinal or general anaesthetic, by an experienced clinician. The anorectal mucosa and the internal and external anal sphincters are repaired in layers — overlapping or end-to-end technique for the external sphincter — followed by careful perineal repair and a rectal examination to confirm the repair is intact.",
 k:["Theatre, spinal or general anaesthetic, experienced clinician","Layered repair: mucosa, internal then external sphincter","Rectal examination after repair","Not a delivery-room repair under local infiltration"]},
{s:"oasi", q:"What does postnatal care after a fourth-degree tear include?",
 a:"Broad-spectrum antibiotics, laxatives to keep the stool soft for about 10 days, adequate analgesia, a catheter until she is mobile, and pelvic floor physiotherapy. She is followed up in a dedicated perineal clinic at 6–12 weeks, with endoanal ultrasound and manometry if she has symptoms.",
 k:["Broad-spectrum antibiotics; laxatives ≈10 days","Analgesia; catheter until mobile","Pelvic floor physiotherapy","Perineal clinic at 6–12 weeks; USS/manometry if symptomatic"]},
{s:"oasi", q:"A woman who had a fourth-degree tear asks whether she must have a caesarean next time. What do you tell her?",
 a:"There is no automatic need for caesarean. If she is asymptomatic with normal investigations, a vaginal birth can be supported. Elective caesarean is discussed if she has symptoms, abnormal investigations, or after an informed discussion of the recurrence risk — it is a shared decision, documented, with a debrief and written information offered now.",
 k:["No automatic caesarean","Asymptomatic + normal investigations → vaginal birth can be supported","Caesarean discussed if symptomatic or abnormal investigations","Shared decision, documented, RCOG leaflet offered"]},
/* --- Ruptured ectopic pregnancy (RCOG GTG 21; NICE NG126) --- */
{s:"ectopic", q:"Salpingectomy or salpingotomy for a ruptured ectopic — and why?",
 a:"The standard operation is salpingectomy — removing the affected tube. Salpingotomy, conserving the tube, carries risks of persistent trophoblast and recurrent ectopic pregnancy and requires hCG follow-up afterwards, so it is reserved for selected cases. Surgery is usually laparoscopic if she stabilises, converting to open surgery if needed.",
 k:["Salpingectomy is the standard operation","Salpingotomy: persistent trophoblast + recurrence risk","Salpingotomy requires hCG follow-up","Laparoscopy if stable; convert if needed"]},
{s:"ectopic", q:"What are the key postoperative steps after surgery for a ruptured ectopic pregnancy?",
 a:"Anti-D immunoglobulin if she is RhD-negative, histology confirmation of the specimen, a contraception discussion before discharge, written information, and a debrief that makes space for grief — she has lost a pregnancy as well as nearly her life. Resuscitation, consultant involvement and theatre run in parallel from the start.",
 k:["Anti-D if RhD-negative","Histology confirmation","Contraception discussion before discharge","Debrief — acknowledge the pregnancy loss"]},
{s:"ectopic", q:"What do you advise about future pregnancies after an ectopic?",
 a:"With one healthy remaining tube, her chances of natural conception remain good. Because the recurrence risk is increased, she can self-refer to an early pregnancy assessment service in any future pregnancy (NG126).",
 k:["Good natural conception chances with one healthy tube","Increased recurrence risk","Can self-refer to early pregnancy assessment in future pregnancies (NG126)","Advise early contact with the early pregnancy unit"]},
/* --- Missed miscarriage (NICE NG126) --- */
{s:"miscarriage", q:"What is the medical management regimen for a missed miscarriage?",
 a:"Per NICE NG126: mifepristone first, then misoprostol 48 hours later. It is usually managed at home if she is under 10 weeks and has support, with an antiemetic and analgesia provided. She does a pregnancy test at 3 weeks to confirm the miscarriage is complete.",
 k:["Mifepristone, then misoprostol 48 hours later","Home management if <10 weeks with support","Antiemetic and analgesia provided","Pregnancy test at 3 weeks to confirm completion"]},
{s:"miscarriage", q:"What does expectant management of a missed miscarriage involve?",
 a:"Waiting for the miscarriage to complete naturally, usually within 7–14 days. It avoids intervention, but the timing is unpredictable and she will have pain and bleeding at home, so she needs clear return instructions and a 24-hour contact number. A follow-up scan or pregnancy test confirms completion.",
 k:["Natural completion, usually within 7–14 days","Unpredictable timing; pain and bleeding at home","24-hour contact and clear return advice","Follow-up scan/test confirms completion"]},
{s:"miscarriage", q:"What surgical option do you offer for a missed miscarriage, and what are its trade-offs?",
 a:"Manual vacuum aspiration of the uterus — a short procedure under local or general anaesthesia. It is the most predictable option with the highest completion rate. The small risks are infection, bleeding, uterine perforation and retained tissue. Offer it even-handedly alongside expectant and medical management, and do not pressure her to decide immediately.",
 k:["Manual vacuum aspiration, local or general anaesthetic","Most predictable; highest completion rate","Risks: infection, bleeding, perforation, retained tissue","Offer all three options without pressure"]},
/* --- Postmenopausal bleeding (NICE NG12) --- */
{s:"pmb", q:"What endometrial thickness on transvaginal ultrasound is reassuring in postmenopausal bleeding?",
 a:"A thin endometrium — commonly under 4 mm — makes endometrial cancer unlikely. A thickened or irregular endometrium, or fluid or a polyp, leads to endometrial sampling: a pipelle biopsy in clinic, or hysteroscopy with targeted biopsy if the pipelle fails, is insufficient, or a polyp is suspected.",
 k:["TVUS is first-line","<4 mm makes cancer unlikely","Thickened/irregular → endometrial sampling","Hysteroscopy if pipelle fails or polyp suspected"]},
{s:"pmb", q:"A 58-year-old has postmenopausal bleeding. What pathway and timescale apply?",
 a:"Because she is over 55 with postmenopausal bleeding, she goes on the urgent suspected cancer pathway under NICE NG12, with assessment within 28 days of referral under the faster diagnosis standard. Reassure her honestly: most women on this pathway do not turn out to have cancer, but speed matters for those who do.",
 k:["Urgent suspected cancer pathway (NICE NG12)","Assessment within 28 days — faster diagnosis standard","Most women on the pathway do not have cancer","Speculum examination and screening status still checked"]},
{s:"pmb", q:"Her investigations were normal, but the bleeding recurs three months later. What now?",
 a:"She must be re-assessed — persistent or recurrent postmenopausal bleeding needs hysteroscopy even if a previous scan was normal. Safety-netting this at the first visit is essential: normal investigations do not close the door if the symptom comes back.",
 k:["Recurrent PMB → come back, do not be reassured away","Hysteroscopy even after a previously normal scan","Safety-netting given at the first consultation","Copy the plan to her GP"]},
/* --- Heavy menstrual bleeding (NICE NG88) --- */
{s:"hmb", q:"What is the most effective medical treatment for heavy menstrual bleeding, and how do you counsel about it?",
 a:"The levonorgestrel intrauterine system is the most effective medical option, and NG88 says to consider it first: it markedly reduces bleeding with a local, low-dose hormone effect inside the uterus and lasts for years. Counsel that irregular spotting is common in the first months and can last beyond 6 months, so judge the effect after at least 6 cycles.",
 k:["LNG-IUS: most effective medical option","Local low-dose hormone, much lower blood levels than tablets","Irregular spotting in the first months","Judge effect after at least 6 cycles"]},
{s:"hmb", q:"She declines hormones. What non-hormonal options can you offer?",
 a:"Tranexamic acid and non-steroidal anti-inflammatory drugs are genuinely effective non-hormonal options and can be combined with treatment of her iron-deficiency anaemia. Her choice must be respected — declining the LNG-IUS is her right, and the consultation should agree a plan, a 3-month review, and safety-netting for worsening symptoms.",
 k:["Tranexamic acid ± NSAID","Respect refusal of hormonal treatment","Agree plan and review (3 months)","Safety-net: breathlessness, palpitations, flooding"]},
{s:"hmb", q:"Her bloods show iron-deficiency anaemia. How does that change your management?",
 a:"The anaemia itself needs treatment — oral iron — and it explains her fatigue. Recheck haemoglobin and ferritin at review. Treating the bleeding alone and ignoring the anaemia is a common way to lose marks: manage both the cause and the consequence.",
 k:["Treat the anaemia: oral iron","Recheck Hb and ferritin at review","Anaemia explains her fatigue","Manage bleeding and anaemia together"]},
/* --- Primary infertility (NICE fertility guideline) --- */
{s:"fertility", q:"What are the core investigations for a couple with primary infertility?",
 a:"Semen analysis, repeated if abnormal. A day-21 serum progesterone to confirm ovulation. Tubal patency testing by hysterosalpingogram, once chlamydia screening is negative. Further tests — ovarian reserve, prolactin, thyroid — only if clinically indicated, not as a blanket panel.",
 k:["Semen analysis (repeat if abnormal)","Day-21 progesterone for ovulation","HSG after negative chlamydia screen","Targeted tests only, not a blanket panel"]},
{s:"fertility", q:"What lifestyle advice do you give a couple trying to conceive?",
 a:"Folic acid 400 micrograms daily before conception and for the first 12 weeks of pregnancy. Intercourse every 2–3 days throughout the cycle rather than timing it to ovulation kits. Stop smoking, keep alcohol low, and optimise weight — for both partners.",
 k:["Folic acid 400 micrograms daily","Intercourse every 2–3 days, not kit-timed","Stop smoking; low alcohol; optimise weight","Advice applies to both partners"]},
{s:"fertility", q:"When does NICE say a couple with unexplained infertility should be offered IVF?",
 a:"After 2 years in total without conceiving. Be honest that NHS funding criteria vary locally and that success is age-dependent — IVF is not the first step, and unexplained infertility is a common outcome of the work-up, not a dead end.",
 k:["IVF after 2 years total for unexplained infertility","Funding criteria vary locally","Success is age-dependent","Unexplained infertility is common"]},
/* --- Stress urinary incontinence (NICE NG123) --- */
{s:"sui", q:"What is the first-line treatment for stress urinary incontinence, and how is it prescribed?",
 a:"At least 3 months of supervised pelvic floor muscle training with a specialist physiotherapist — a programme of at least 8 contractions three times a day. Surgery works best on a prepared pelvic floor, so conservative treatment genuinely comes first, alongside weight management and attention to caffeine, fluids and constipation.",
 k:["≥3 months supervised pelvic floor muscle training","At least 8 contractions, three times a day","Specialist physiotherapist","Surgery only after conservative treatment"]},
{s:"sui", q:"Which surgical options are discussed for stress incontinence, and in what setting?",
 a:"As a choice, without needing urodynamics for most women with demonstrable stress incontinence: a retropubic mid-urethral mesh sling, colposuspension, or an autologous rectus fascial sling — comparing success rates, recovery and risks for her individual case.",
 k:["Offered as a choice","Urodynamics not needed for most","Retropubic mesh sling, colposuspension, autologous rectus fascial sling","Compare success, recovery and risks"]},
{s:"sui", q:"What must mesh consent include, and where does duloxetine fit?",
 a:"Mesh consent must be explicit: a retropubic mesh sling is a permanent implant that can cause long-term pain and mesh exposure, and complete removal might not be possible. Give written implant details, record the operation in the national registry with her consent, and discuss the case in the local MDT. Duloxetine is not first-line; it is reserved for women who prefer not to have surgery, after counselling about nausea and discontinuation effects.",
 k:["Mesh risks: permanent implant, long-term pain, exposure, removal may be incomplete","Written implant details, national registry, local MDT","Duloxetine not first-line","Duloxetine: counsel nausea and discontinuation effects"]},
/* --- Antepartum haemorrhage / placenta praevia (GTG 63; GTG 27) --- */
{s:"aph", q:"Placenta praevia is confirmed on scan after a bleed. Which examination must you avoid?",
 a:"A digital vaginal examination — it can provoke catastrophic haemorrhage from the praevia. A gentle speculum examination is used only if the diagnosis is in doubt, and only with resuscitation available.",
 k:["No digital vaginal examination","Speculum only if diagnosis in doubt, with resuscitation ready","ABCDE, two cannulae, FBC, coagulation, group & save","Continuous observations and CTG"]},
{s:"aph", q:"What adjuncts do you give on admission with an antepartum haemorrhage from praevia?",
 a:"Anti-D immunoglobulin if she is RhD-negative, with a Kleihauer test to guide the dose, and corticosteroids for fetal lung maturity because birth may need to be expedited. She is admitted for observation — recurrent, heavier bleeds are common, and home is not safe, explained with reasoning rather than as an order.",
 k:["Anti-D if RhD-negative, Kleihauer-guided","Corticosteroids for fetal lung maturity","Admit for observation","Explain why home is unsafe"]},
{s:"aph", q:"How and when do you plan the birth for a major placenta praevia in a woman with a previous caesarean?",
 a:"By caesarean section, with planned birth considered no later than 37+6 weeks if she remains stable (timing tailored to her symptoms) — earlier if bleeding recurs or labour starts. It is consultant-led, with a senior anaesthetist and crossmatched blood in theatre, and consent must include possible hysterectomy, because a praevia over a previous scar carries an accreta risk.",
 k:["Caesarean; planned birth no later than 37+6 if stable","Consultant-led; senior anaesthetist; crossmatched blood","Consent includes possible hysterectomy","Earlier birth if bleeding recurs or labour starts"]},
/* --- Sepsis in labour (RCOG GTG 64) --- */
{s:"sepsis", q:"What is the Sepsis Six, and how quickly must it happen?",
 a:"Within one hour: (1) high-flow oxygen to target saturations; (2) blood cultures and bloods including lactate, FBC, CRP and coagulation; (3) IV broad-spectrum antibiotics per local policy, checking allergies; (4) IV fluid resuscitation; (5) measure lactate and reassess the response; (6) monitor urine output. Escalate in parallel — consultant, anaesthetist, critical care outreach and microbiology.",
 k:["All six within one hour","Oxygen, cultures + lactate, IV antibiotics, IV fluids","Monitor urine output; reassess lactate","Escalate: consultant, anaesthetist, critical care, microbiology"]},
{s:"sepsis", q:"Her lactate is 4.5 mmol/L and she remains hypotensive after fluids. What does that mean?",
 a:"A lactate of 4 mmol/L or more needs immediate escalation and critical care involvement; hypotension that persists despite fluids needs the same, and septic shock means persistent hypotension needing vasopressors with lactate above 2 despite adequate fluids. Continue resuscitation, reassess the response, and involve the neonatal team, because the baby is also at risk.",
 k:["Lactate ≥4 mmol/L = septic shock territory","Persistent hypotension despite fluids → critical care mandatory","Neonatal team involved","Document timings; debrief afterwards"]},
{s:"sepsis", q:"The CTG shows a fetal tachycardia in a septic woman in labour. How do you respond?",
 a:"The fetal tachycardia reflects the maternal sepsis and fever — treat the mother first, with continuous CTG monitoring. If chorioamnionitis is confirmed, plan to expedite the birth: the source of the infection is the uterus, and delivery is part of source control.",
 k:["Fetal tachycardia mirrors maternal sepsis/fever","Treat the mother; continuous CTG","Chorioamnionitis → expedite birth","Delivery is source control"]},
/* --- VBAC (RCOG GTG 45) --- */
{s:"vbac", q:"What is the success rate of planned VBAC after one caesarean?",
 a:"About 72–75% of women planning VBAC after one previous caesarean achieve a vaginal birth. Individual prediction is tempered by the previous indication — a previous labour that reached 8 cm is somewhat favourable, but failure to progress as the indication tempers the estimate.",
 k:["Success ≈72–75% after one caesarean","Previous indication modifies prediction","Establish suitability first: one lower-segment scar, no classical scar or previous rupture","Give the RCOG birth-after-caesarean leaflet"]},
{s:"vbac", q:"What is the risk of uterine scar rupture in a planned VBAC labour?",
 a:"About 0.5% — roughly 1 in 200 planned VBAC labours. It is an emergency for mother and baby, and there is also a small increase in perinatal risk compared with a planned repeat caesarean, balanced against the surgical risks and future-pregnancy risks of repeat caesarean.",
 k:["Scar rupture ≈0.5% of planned VBAC labours","An emergency for mother and baby","Small increase in perinatal risk vs planned repeat CS","Repeat CS risks rise with each future pregnancy"]},
{s:"vbac", q:"She chooses VBAC. What is the intrapartum plan?",
 a:"Birth in a consultant-led unit with continuous CTG monitoring, IV access and a group & save, and a low threshold for senior review. If induction or augmentation is ever needed, that is a consultant decision, because it raises the rupture risk. The discussion and her decision are documented — and the decision is hers, and can be revisited.",
 k:["Consultant-led unit; continuous CTG","IV access; group & save","Induction/augmentation = consultant decision","Document the discussion; decision is hers"]},
/* --- Breech and ECV (GTG 20a; GTG 20b) --- */
{s:"breech", q:"When is external cephalic version offered, and how is it done?",
 a:"ECV is offered from 36 weeks in a first pregnancy and from 37 weeks in women who have given birth before, provided there are no contraindications. Under ultrasound guidance and monitoring, the baby is gently turned by pressure on the abdomen to head-down; tocolysis may be used to relax the uterus, and a CTG is done before and after.",
 k:["From 36 weeks (nulliparous) / 37 weeks (parous)","Ultrasound guidance and monitoring; tocolysis may be used","CTG before and after","Check contraindications first — e.g. praevia, ruptured membranes"]},
{s:"breech", q:"What are the success rate and risks of ECV?",
 a:"On average about 50% succeed, somewhat lower in first pregnancies. It can be uncomfortable. Temporary changes in the baby's heartbeat are the commonest problem, and the chance of needing an emergency caesarean because of the procedure is about 0.5%.",
 k:["Success ≈50% (lower in first pregnancies)","Can be uncomfortable","Transient fetal heart changes commonest","Emergency caesarean about 0.5%"]},
{s:"breech", q:"ECV has failed and the breech persists at term. What options do you discuss?",
 a:"Planned caesarean — the usual recommendation, as it reduces perinatal mortality and early neonatal morbidity — versus planned vaginal breech birth, which remains an option in selected cases with favourable features and an experienced team. Agree a follow-up scan and a birth-planning appointment, with written information.",
 k:["Planned CS is the usual recommendation","Planned vaginal breech birth: selected cases only","Favourable features and experienced team required","Follow-up scan and birth-planning appointment"]},
/* --- Twin pregnancy (NICE NG137) --- */
{s:"twins", q:"How are monochorionic diamniotic twins monitored, and what are you looking for?",
 a:"Ultrasound scans every two weeks from 16 weeks, checking each baby's growth, the deepest vertical pool of fluid around each baby, bladder visibility and Dopplers. Because the twins share one placenta with connecting vessels, the key condition is twin–twin transfusion syndrome — one twin getting too little blood and fluid, the other too much — alongside growth discordance and selective growth restriction.",
 k:["Scans every 2 weeks from 16 weeks","Growth, deepest vertical pool, bladder, Dopplers","Watching for TTTS, discordance, selective FGR","TTTS warning signs: sudden abdominal growth, tightness, breathlessness"]},
{s:"twins", q:"When is planned birth offered for each type of twin pregnancy?",
 a:"For uncomplicated monochorionic diamniotic twins, planned birth is offered at 36 weeks; dichorionic diamniotic twins at 37 weeks; and monochorionic monoamniotic twins are delivered by caesarean at 32 to 33+6 weeks — earlier than singletons because the risks of continuing the pregnancy rise.",
 k:["MCDA: 36 weeks","DCDA: 37 weeks","MCMA: caesarean at 32–33+6 weeks","Source: NICE NG137"]},
{s:"twins", q:"How is twin–twin transfusion syndrome treated, and where?",
 a:"By referral to a fetal medicine centre. The main treatment is fetoscopic laser ablation of the connecting vessels on the shared placenta — the anastomoses that cause the transfusion imbalance.",
 k:["Fetal medicine centre referral","Fetoscopic laser ablation of connecting vessels","Do not attempt to manage TTTS in a district unit","Warn her about the symptoms that mean attend immediately"]},
/* --- Fetal growth restriction (RCOG GTG 31) --- */
{s:"fgr", q:"What surveillance do you use in fetal growth restriction?",
 a:"Umbilical artery Doppler is the primary tool, with fetal biometry every two weeks when FGR or SGA is diagnosed (GTG 31). Middle cerebral artery Doppler adds information, and in early, severe FGR, ductus venosus Doppler and computerised CTG short-term variation are used to time delivery.",
 k:["Umbilical artery Doppler is primary","Biometry every 2 weeks (GTG 31)","MCA Doppler; DV Doppler and cCTG STV in early severe FGR","Smoking cessation can still improve placental function"]},
{s:"fgr", q:"How do umbilical artery Doppler findings drive the timing of birth in FGR?",
 a:"With positive end-diastolic flow and stable surveillance, the pregnancy can usually continue with close tertiary-unit monitoring, with the timing of birth individualised. Absent or reversed flow, or an abnormal ductus venosus or computerised CTG, signals more severe early-onset FGR managed with the fetal medicine and neonatal teams; in late FGR birth is initiated from 37+0 to be completed by 37+6 weeks. Magnesium sulfate is given for neuroprotection if very preterm delivery is planned.",
 k:["Positive EDF → close tertiary-unit monitoring, timing individualised","Absent/reversed EDF → more severe early FGR, individualised timing","Late FGR → birth initiated from 37+0, completed by 37+6","MgSO4 for neuroprotection if very preterm"]},
{s:"fgr", q:"Does aspirin treat established fetal growth restriction?",
 a:"No. Low-dose aspirin is preventive in at-risk women when started in early pregnancy — it is not a treatment for established FGR, and no medication reverses it. Management is surveillance, treating hypertension, screening for infective or chromosomal causes where indicated, smoking cessation support, and Doppler-led timing of birth.",
 k:["Aspirin prevents; it does not treat","No drug reverses established FGR","Surveillance and Doppler-led delivery timing","Same-day assessment if movements reduce"]},
/* --- Intrahepatic cholestasis (RCOG GTG 43, 2022) --- */
{s:"cholestasis", q:"How are bile acid levels stratified in intrahepatic cholestasis of pregnancy?",
 a:"By peak bile acids: 19–39 µmol/L is mild, 40–99 is moderate, and 100 or above is severe. The stratification matters because the stillbirth risk rises at the severe level, which changes the plan for timing of birth.",
 k:["19–39 mild; 40–99 moderate; ≥100 severe (µmol/L)","Stratify by PEAK level","Diagnosis: itch (palms/soles, worse at night, no rash) + abnormal LFTs and bile acids","Weekly LFTs and bile acids; consultant-led care"]},
{s:"cholestasis", q:"Her peak bile acids are 112 µmol/L. What do you discuss about timing of birth?",
 a:"At a peak of 100 or more, the risk of stillbirth is increased, so discuss and offer planned birth at 35–36 weeks, per GTG 43 — balancing the risks of prematurity against the stillbirth risk, as a shared decision. Safety-net clearly: reduced fetal movements means same-day assessment.",
 k:["Stillbirth risk rises at peak ≥100 µmol/L","Discuss/offer planned birth at 35–36 weeks","Shared decision: prematurity vs stillbirth risk","Safety-net reduced movements — same day"]},
{s:"cholestasis", q:"How do you counsel honestly about ursodeoxycholic acid?",
 a:"It may help the itch for some women, but the large PITCHES trial showed it does not reduce stillbirth or other adverse outcomes — so it is not a substitute for monitoring and timed birth. Emollients and loose clothing help symptoms. After birth, confirm LFTs and bile acids normalise, usually by 6 weeks, and discuss the high recurrence rate and that oestrogen-containing contraception may re-trigger itching.",
 k:["UDCA may help itch — PITCHES: no reduction in adverse outcomes","Not a substitute for monitoring and timed birth","Confirm LFTs/bile acids normalise by ≈6 weeks","High recurrence; oestrogen contraception may re-trigger itch"]},
/* --- Preterm labour (NICE NG25) --- */
{s:"preterm", q:"At what gestations do you offer magnesium sulfate for fetal neuroprotection?",
 a:"Offer IV magnesium sulfate when preterm birth is imminent or established below 30 weeks, and consider it between 30 and 33+6 weeks, with maternal monitoring for toxicity. At 29 weeks, as in this case, it is clearly indicated alongside corticosteroids.",
 k:["Offer below 30 weeks","Consider 30 to 33+6 weeks","Given when birth is imminent/established","Monitor the mother for toxicity"]},
{s:"preterm", q:"What is the role of tocolysis in preterm labour, and which drug is first-line?",
 a:"Nifedipine is first-line. Its purpose is to delay birth by 24–48 hours — long enough to complete corticosteroids and achieve an in-utero transfer. It is not expected to stop labour for good, and she should be told that honestly.",
 k:["Nifedipine first-line","Buys 24–48 hours","Time for steroids and in-utero transfer","Not a long-term stop — counsel honestly"]},
{s:"preterm", q:"Do you give antibiotics in preterm labour with intact membranes and no signs of infection?",
 a:"No. Antibiotics are not indicated for preterm labour with intact membranes and no infection — the evidence shows no benefit and possible harm. Treat infection if it is actually present, and assess properly: observations, speculum examination, urinalysis and an infection screen.",
 k:["Not indicated with intact membranes and no infection","No benefit; possible harm","Treat infection only if present","Avoid repeated digital examinations"]},
/* --- Maternal collapse (RCOG GTG 56) --- */
{s:"collapse", q:"How does CPR change in a pregnant woman?",
 a:"Compressions run at the standard 100–120 per minute, but the uterus is manually displaced to the left throughout — aortocaval compression impairs venous return, and manual displacement is preferred to tilt because it keeps the chest accessible. The airway needs early intubation by the most experienced anaesthetist: pregnant women desaturate fast and aspiration risk is high. Defibrillation uses standard adult energies, and cannulae go above the diaphragm.",
 k:["100–120 compressions/minute, minimal interruptions","Manual left uterine displacement throughout","Early intubation by the most experienced anaesthetist","Standard defibrillation energies; access above the diaphragm"]},
{s:"collapse", q:"When do you perform a perimortem caesarean section, and why?",
 a:"If there is no return of spontaneous circulation by 4 minutes, start the caesarean immediately and deliver the baby by 5 minutes. Its primary purpose is maternal resuscitation — emptying the uterus restores venous return. It is performed at the site of the arrest, not after transfer to theatre.",
 k:["Start by 4 minutes if no ROSC; deliver by 5 minutes","Primary purpose: maternal resuscitation","At the site of arrest","Do not delay for fetal indications or transfer"]},
{s:"collapse", q:"Which reversible causes do you actively treat during a maternal arrest?",
 a:"Haemorrhage — fluids and blood. Magnesium toxicity — stop the magnesium and consider calcium. Massive pulmonary embolism — the thrombolysis or thrombectomy pathway. Local anaesthetic toxicity — intralipid. Treat causes as they are found, in parallel with compressions, and involve critical care from the start.",
 k:["Haemorrhage: fluids/blood","Magnesium toxicity: stop Mg, consider calcium","Massive PE: thrombolysis/thrombectomy pathway","Local anaesthetic toxicity: intralipid"]},
/* --- Epilepsy in pregnancy (RCOG GTG 68) --- */
{s:"epilepsy", q:"Why must a woman with epilepsy not stop her lamotrigine in pregnancy?",
 a:"Because the risk from uncontrolled tonic–clonic seizures — injury, hypoxia and sudden unexpected death in epilepsy — outweighs the risk of lamotrigine, which has one of the lowest major congenital malformation rates among anti-seizure medications. She must never stop it suddenly. Valproate is the medication of greatest concern.",
 k:["Uncontrolled seizures are the greater risk","Lamotrigine: among the lowest malformation rates","Never stop suddenly","Valproate is the medication of greatest concern"]},
{s:"epilepsy", q:"What folic acid dose do you prescribe for a woman taking anti-seizure medication?",
 a:"Folic acid 5 mg daily, ideally started before conception and continued through the first 12 weeks of pregnancy.",
 k:["5 mg daily","Ideally pre-conception","Continue through the first 12 weeks","Applies to women on anti-seizure medication"]},
{s:"epilepsy", q:"What is the main epilepsy-related cause of maternal death, and what monitoring does pregnancy require?",
 a:"Sudden unexpected death in epilepsy — SUDEP — usually in the context of uncontrolled seizures and poor adherence, which is why medication, sleep and support are emphasised. Pregnancy also speeds up lamotrigine clearance, so levels can fall: check levels if seizures recur or per neurology advice, adjust the dose, and review again after delivery as clearance normalises.",
 k:["SUDEP — usually with uncontrolled seizures/poor adherence","Pregnancy increases lamotrigine clearance","Check levels if seizures recur; adjust dose","Postnatal review as clearance normalises"]},
/* --- Type 1 diabetes (NICE NG3) --- */
{s:"t1dm", q:"What glucose targets and HbA1c aim do you set in pre-existing diabetes?",
 a:"The NG3 targets: fasting below 5.3 mmol/L, 1 hour after meals below 7.8 mmol/L, or 2 hours below 6.4 mmol/L. Aim for an HbA1c below 48 mmol/mol if that is achievable without disabling hypoglycaemia, measured each trimester. Continuous glucose monitoring is offered to all women with type 1 diabetes in pregnancy.",
 k:["Fasting <5.3; 1-hour <7.8; 2-hour <6.4 mmol/L","HbA1c aim <48 mmol/mol if safe","HbA1c each trimester","CGM offered to all with type 1 diabetes"]},
{s:"t1dm", q:"What does the booking package for a woman with type 1 diabetes include?",
 a:"Folic acid 5 mg daily to 12 weeks; aspirin 150 mg at night from 12 weeks until birth for pre-eclampsia prophylaxis; digital retinal screening at booking and at 28 weeks — with an extra assessment at 16–20 weeks if she has background retinopathy; and renal function with a urinary albumin:creatinine ratio at booking. Care is in a joint diabetes–obstetric clinic.",
 k:["Folic acid 5 mg to 12 weeks","Aspirin 150 mg at night, 12 weeks to birth","Retinal screening: booking, 28 weeks (+16–20 if retinopathy)","Renal: U&E and urine ACR at booking"]},
{s:"t1dm", q:"When do you plan the birth for a woman with type 1 diabetes, and what happens afterwards?",
 a:"Offer elective birth — induction or planned caesarean as indicated — between 37 and 38+6 weeks. In labour, glucose is monitored hourly, with a variable-rate insulin infusion if needed, and the neonatal team is aware because of neonatal hypoglycaemia. After birth, insulin requirements fall sharply, so doses are reduced to avoid hypoglycaemia.",
 k:["Elective birth at 37 to 38+6 weeks","Hourly glucose in labour; VRII if needed","Neonatal team aware — hypoglycaemia","Postnatal insulin needs fall sharply"]},
/* --- Placenta accreta spectrum (GTG 27) --- */
{s:"accreta", q:"When and where should a woman with placenta accreta spectrum give birth?",
 a:"At a specialist centre, with planned birth at 36+1 to 37+0 weeks if there are no preterm-birth risk factors or bleeding — sooner if she bleeds or labours. The team includes a consultant surgeon experienced in accreta, a senior anaesthetist, urology if the bladder is involved, crossmatched blood in the room, cell salvage and an intensive care bed booked.",
 k:["Specialist centre; planned birth 36+1 to 37+0 if no bleeding or preterm risk","Steroids if earlier birth is needed","Experienced surgeon, senior anaesthetist, urology if bladder involved, ICU bed","Crossmatched blood and cell salvage ready"]},
{s:"accreta", q:"What is the operation if accreta is confirmed at caesarean?",
 a:"The caesarean is made through an incision avoiding the placenta where possible. If accreta is confirmed, the usual safest plan is to leave the placenta in place and remove the uterus with it — a caesarean hysterectomy — rather than attempting to pull the placenta away, which can cause catastrophic bleeding.",
 k:["Incision avoiding the placenta where possible","Leave the placenta in situ; caesarean hysterectomy","Never force placental separation","Plan agreed and flagged to the whole on-call team"]},
{s:"accreta", q:"What specifics must consent for a planned caesarean hysterectomy cover?",
 a:"Hysterectomy and the end of fertility; major haemorrhage and massive transfusion; bladder injury with possible repair or, rarely, a stoma; ureteric injury; intensive care admission; general anaesthesia; VTE; and a small risk to life. Ask explicitly about any objections to transfusion and document them — and never assume her family is complete: explore how she feels about hysterectomy and offer time and a second meeting.",
 k:["Hysterectomy and loss of fertility","Massive transfusion; bladder/ureteric injury; ICU; small risk to life","Ask about transfusion objections and document","Explore her priorities; offer time and a second meeting"]},
/* --- Recurrent miscarriage (RCOG GTG 17) --- */
{s:"recurrentmisc", q:"What investigations do you offer after recurrent miscarriage?",
 a:"Per GTG 17: antiphospholipid antibodies — lupus anticoagulant, anticardiolipin and anti-β2 glycoprotein I — on two occasions 12 weeks apart, because antiphospholipid syndrome is the most important treatable cause. Genetic testing of pregnancy tissue from the third or a subsequent loss, with parental karyotyping if the tissue result is abnormal. Pelvic ultrasound, ideally 3D, for uterine anomalies, and thyroid function tests. Inherited thrombophilia screening is not routinely recommended.",
 k:["Antiphospholipid antibodies ×2, 12 weeks apart","Pregnancy tissue genetics from the 3rd loss; parental karyotype if abnormal","Pelvic USS (ideally 3D); thyroid function","Inherited thrombophilia screening NOT routine"]},
{s:"recurrentmisc", q:"What treatment do you offer in the next pregnancy if antiphospholipid syndrome is confirmed?",
 a:"Low-dose aspirin plus prophylactic-dose heparin (LMWH) from a positive pregnancy test, which substantially improves the live birth rate.",
 k:["Low-dose aspirin + prophylactic LMWH","Start from a positive pregnancy test","Substantially improves live birth rate","APS is the most important treatable cause"]},
{s:"recurrentmisc", q:"Her investigations are all normal. What do you tell her about the outlook and the next pregnancy?",
 a:"Be honest: roughly half of couples get no clear answer — but unexplained is not hopeless, because with supportive care alone the majority go on to have a successful pregnancy. The plan regardless of results: early referral, a scan at 6–7 weeks, regular supportive contact with the early pregnancy or recurrent miscarriage clinic, folic acid, and optimising weight, smoking and alcohol now.",
 k:["≈Half of couples get no clear answer","Majority succeed with supportive care alone","Early referral; scan at 6–7 weeks; regular supportive contact","Address the grief; include her partner"]},
/* --- Molar pregnancy (RCOG GTG 38) --- */
{s:"molar", q:"How is a molar pregnancy followed up in the UK?",
 a:"All molar pregnancies are registered with a specialist trophoblastic screening centre, which coordinates follow-up with regular blood and/or urine hCG measurements. If the hCG returns to normal within 56 days of the evacuation, follow-up continues for 6 months from the evacuation; if it takes longer to normalise, follow-up runs for 6 months from the date it became normal.",
 k:["Registered with a trophoblastic centre","Serial hCG until normal","Normal within 56 days → 6 months from evacuation","Slower to normalise → 6 months from normalisation"]},
{s:"molar", q:"What risk do you explain after a complete mole, and what happens if it occurs?",
 a:"In about 15 in 100 women after a complete mole, some molar tissue persists or grows again — gestational trophoblastic neoplasia. If her hCG plateaus or rises, she is referred for chemotherapy, and the reassuring truth is that this condition is one of the most curable treated with chemotherapy.",
 k:["GTN in ≈15 in 100 after a complete mole","Trigger: hCG plateaus or rises","Treatment: chemotherapy via the centre","Highly curable — say so plainly"]},
{s:"molar", q:"When can she try to conceive again after a molar pregnancy?",
 a:"Not until follow-up is complete — a new pregnancy's hCG would make the monitoring impossible to interpret, so reliable contraception in the meantime is essential. After any future pregnancy, her hCG is checked again, typically at 6 and 10 weeks after the end of that pregnancy, to confirm there is no recurrence.",
 k:["No conception until follow-up complete","Reliable contraception meanwhile","Tell the centre about any future pregnancy (no routine hCG if no chemotherapy)","Give the centre's contact details and red flags"]},
/* --- Ovarian torsion (RCOG GTG 62) --- */
{s:"torsion", q:"The ultrasound reports Doppler flow present in the ovary. Does that exclude torsion?",
 a:"No. Ovarian torsion is a clinical diagnosis. The ovary has a dual blood supply and torsion can be intermittent, so present Doppler flow does not exclude it. The picture here — sudden severe unilateral pain with vomiting and a known 7 cm dermoid cyst — is classic, and waiting for imaging certainty risks losing the ovary.",
 k:["Torsion is a clinical diagnosis","Present Doppler flow does NOT exclude it","Dual blood supply; intermittent torsion","Do not delay for imaging certainty"]},
{s:"torsion", q:"What is the definitive management of suspected ovarian torsion?",
 a:"Urgent diagnostic laparoscopy — tonight, not tomorrow. Untwist the ovary (detorsion) and assess viability: even a blue-black ovary usually recovers function and should be conserved at her age. An ovarian cystectomy may be done at the same operation or staged if the ovary is very oedematous; oophorectomy is only for frankly necrotic tissue.",
 k:["Urgent laparoscopy tonight","Detorsion; conserve the ovary — even blue-black ovaries usually recover","Cystectomy same operation or staged","Oophorectomy only if frankly necrotic"]},
{s:"torsion", q:"What must the consent for this laparoscopy cover?",
 a:"Laparoscopy itself; detorsion and assessment of viability; ovarian cystectomy, possibly staged; oophorectomy if the tissue is necrotic; and the standard risks — bleeding, infection, injury to bowel, bladder or vessels, conversion to open surgery, anaesthetic risks and VTE. The fertility message runs through it: the aim is to save the ovary, and even in the worst case one healthy ovary leaves good natural fertility.",
 k:["Detorsion, cystectomy (possibly staged), possible oophorectomy","Bowel/bladder/vessel injury; conversion to open surgery","Bleeding, infection, anaesthetic risks, VTE","Aim: ovarian conservation; one ovary still gives good fertility"]},
/* --- Postpartum psychosis (NICE NG192) --- */
{s:"psychosis", q:"When does postpartum psychosis typically present, and with what features?",
 a:"Typically within the first days to two weeks after birth. The features here are textbook: several nights without sleep, racing, pressured speech, grandiose and persecutory delusional ideas — here involving the baby — and agitation. The strongest risk factor is previous bipolar disorder or psychosis, and there may be a family history, as with her sister's bipolar disorder.",
 k:["Onset: first days to 2 weeks after birth","Insomnia, pressured speech, delusions, agitation","Strongest risk factor: previous bipolar/psychosis","Take the partner's account seriously"]},
{s:"psychosis", q:"What are your immediate safety and escalation steps for suspected postpartum psychosis?",
 a:"This is a psychiatric emergency: urgent perinatal psychiatry review today, with the consultant obstetrician informed. She must not be left alone with the baby until assessed; increase ward observation, keep the environment calm, and do not challenge the delusions head-on. Admission is expected — ideally to a mother and baby unit so she is not separated from her baby — with a physical work-up in parallel to exclude organic causes.",
 k:["Psychiatric emergency — perinatal psychiatry today","Never left alone with the baby until assessed","Admission, ideally a mother and baby unit","Physical work-up in parallel; do not challenge delusions"]},
/* --- VTE thromboprophylaxis (Green-top No. 37a + 2026 position statement) --- */
{s:"vte", q:"A woman's booking BMI is 52 kg/m\u00b2 with no other risk factors. What thromboprophylaxis does she need, and for how long?",
 a:"Offer her daily low molecular weight heparin now, throughout the whole pregnancy and for 6 weeks after birth. Under the 2026 RCOG position statement, which aligns Green-top No. 37a with the NHS England Maternal Care Bundle, a booking BMI of 50 kg/m\u00b2 or more on its own meets the treatment threshold. The risk assessment is still repeated at every admission and again after birth. The full updated guideline is expected in 2027.",
 k:["Booking BMI \u2265 50 kg/m\u00b2 alone = LMWH throughout pregnancy","Continue for 6 weeks postpartum","2026 position statement aligning GTG 37a with the NHS Maternal Care Bundle","Re-assess at every admission and after birth"]},
{s:"vte", q:"How is prophylactic enoxaparin dosed by weight under the revised recommendations?",
 a:"Below 100 kg: 40 mg once daily. 100 to 129 kg: 60 mg daily. 130 to 169 kg: 80 mg daily. 170 kg or more: 0.6 mg/kg/day. The higher doses may be given in two divided doses. Equivalent dalteparin doses are 5000, 7500 and 10 000 units daily (75 units/kg/day at 170 kg or more) and tinzaparin 4500, 7000 and 9000 units daily. This weight-banded table replaced the dosing in the current edition of Green-top No. 37a.",
 k:["<100 kg: enoxaparin 40 mg daily","100\u2013129 kg: 60 mg; 130\u2013169 kg: 80 mg daily","\u2265 170 kg: 0.6 mg/kg/day","Higher doses may be divided twice daily"]},
{s:"vte", q:"A woman is admitted with hyperemesis gravidarum at 9 weeks. What does the Maternal Care Bundle require regarding VTE prevention?",
 a:"Hyperemesis gravidarum is specifically highlighted as a VTE risk factor: she should be offered LMWH and receive it within 72 hours. The RCOG applies the same principle to any transient risk factor causing hospitalisation with prolonged immobility \u2014 continue LMWH for the duration of the increased risk and for one week after it resolves.",
 k:["Hyperemesis = VTE risk factor in the MCB","Offer LMWH, given within 72 hours","Any admission with prolonged immobility counts the same way","Continue for the risk period plus 1 week"]},
/* --- PPROM (Green-top No. 73 / NICE NG25) --- */
{s:"pprom", q:"How do you diagnose preterm prelabour rupture of membranes, and which examination must you avoid?",
 a:"With a sterile speculum examination: pooling of amniotic fluid in the vagina confirms PPROM and no further diagnostic test is needed. Avoid digital vaginal examination until she is in established labour, because it increases the risk of ascending infection. Once diagnosed, screen for infection with maternal observations, C-reactive protein, white cell count and CTG monitoring of the fetal heart.",
 k:["Sterile speculum \u2014 pooling confirms, no test needed","No digital vaginal examination (infection risk)","Surveillance: temperature/pulse, CRP, WCC, CTG"]},
{s:"pprom", q:"Which antibiotic follows a diagnosis of PPROM, which drug must you avoid, and why?",
 a:"Offer oral erythromycin 250 mg four times a day for a maximum of 10 days, or until she is in established labour, whichever is sooner \u2014 an oral penicillin if erythromycin is contraindicated or not tolerated. Do not offer co-amoxiclav for prophylaxis (NG25).",
 k:["Oral erythromycin 250 mg QDS, max 10 days or until labour","Oral penicillin if erythromycin unsuitable","Co-amoxiclav must not be offered (NG25)"]},
{s:"pprom", q:"Until what gestation is expectant management offered after PPROM, and which treatment is not recommended?",
 a:"With no contraindication to continuing the pregnancy, offer expectant management until 37+0 weeks \u2014 outcomes are better than with early birth, and timing is then individualised with each woman. Tocolysis is not recommended. Birth is expedited at any point if chorioamnionitis, abruption or fetal compromise develops.",
 k:["Expectant management to 37+0 weeks (GTG 73)","Better outcomes than early birth","Tocolysis not recommended","Deliver if infection, bleeding or fetal compromise"]},
/* --- FGR growth charts (GTG 31, 2026 update) --- */
{s:"fgr", q:"Which fetal growth chart standards are supported after the 2026 update of Green-top No. 31?",
 a:"Four estimated fetal weight standards are now supported: Hadlock, WHO, FMF and GROW. In line with current evidence the guideline does not recommend any one over another, and NHS England has stopped using INTERGROWTH. In practice, use one consistent standard locally so serial measurements are comparable.",
 k:["Hadlock, WHO, FMF and GROW all supported","No single chart recommended over another","NHS England no longer uses INTERGROWTH","Use one consistent local standard"]},
/* --- T1DM technology (2026 NICE draft) --- */
{s:"t1dm", q:"What new technology should be offered to women with type 1 diabetes who are planning or having a pregnancy, according to 2026 NICE draft guidance?",
 a:"A pregnancy-specific hybrid closed loop system \u2014 the \u2018artificial pancreas\u2019 \u2014 offered from the point of pregnancy planning, with training and support from the specialist multidisciplinary team. Women can continue it during labour and birth if that is agreed in advance and it is safe, can keep using it for at least 6 months after birth, and the option is revisited with anyone who initially declines. The system must be licensed for pregnancy, allow pregnancy glucose targets, and deliver at least 5% more time in the safe range than standard care.",
 k:["Pregnancy-specific hybrid closed loop from pregnancy planning","Specialist-team training; may continue in labour and birth","Continue at least 6 months postpartum","Revisit with women who initially decline"]},
/* --- Placenta accreta spectrum (GTG 27a, 2026 update) --- */
{s:"accreta", q:"Beyond previous caesarean and placenta praevia, what does the 2026 guideline recognise as risk factors for placenta accreta spectrum?",
 a:"Other forms of uterine surgical trauma: curettage, hysteroscopic surgery, endometrial ablation, uterine artery embolisation and myomectomy. Caesarean scar ectopic pregnancy is also recognised as a precursor to both placenta praevia and accreta spectrum, which is why early risk identification at booking and the 18\u201320 week scan is now emphasised, with high-probability cases planned with an expert MDT in a specialist centre.",
 k:["Curettage, hysteroscopy, ablation, UAE, myomectomy","Caesarean scar ectopic is a recognised precursor","Early risk identification at booking and anomaly scan","Specialist-centre MDT care for high-probability cases"]},
{s:"psychosis", q:"Her partner asks: will she recover, and could it happen again?",
 a:"Most women with postpartum psychosis recover well with treatment — over weeks to months rather than days — and she will be supported throughout. Honestly, the risk of recurrence after a future birth is high, around one in two, and there is a lifetime association with bipolar disorder. That does not mean no more children: it means any future pregnancy is planned in advance with the perinatal mental health team, with a relapse plan ready from day one.",
 k:["Most recover well — weeks to months","Recurrence after future births ≈1 in 2","Lifetime bipolar association","Future pregnancy: pre-conception perinatal planning"]},
  {s:"pe", q:"She is admitted with severe hypertension at 34 weeks. How do you monitor her, and what is the blood pressure target?",
a:"Admit and treat all women with severe hypertension. Measure blood pressure every 15 to 30 minutes until it is below 160/110 mmHg, then at least 4 times daily while she is an inpatient. Repeat full blood count, liver function and renal function 3 times a week in severe pre-eclampsia, and image the fetus every 2 weeks if severe hypertension persists. The treatment target is 135/85 mmHg or less (NICE NG133).",
k:["Admit; treat all severe hypertension","BP every 15-30 min until below 160/110, then at least 4 times daily","Bloods 3 times a week; fetal scan every 2 weeks if severe hypertension persists","Target 135/85 mmHg or less"]},
  {s:"sepsis", q:"Which investigations matter before antibiotics in suspected maternal sepsis, and can antibiotics wait for the results?",
a:"Take two sets of blood cultures (aerobic and anaerobic bottles, sequentially within minutes of each other) before antibiotics, but start empirical treatment without waiting for any microbiology results. Women at high risk of sepsis, with or without septic shock, should receive intravenous broad-spectrum antibiotics within one hour. Do not defer imaging, such as chest X-ray or pelvic imaging, because of the pregnancy (Green-top No. 64).",
k:["Two sets of blood cultures before antibiotics, but never delay treatment","IV broad-spectrum antibiotics within 1 hour if high risk","Do not wait for microbiology results","Do not defer imaging because of pregnancy"]},
  {s:"aph", q:"She has a major placenta praevia and is bleeding heavily. What are your blood component targets if haemorrhage continues?",
a:"Activate the major haemorrhage pathway and monitor full blood count and a coagulation screen including fibrinogen, with observations every 15 minutes. If no haemostatic results are available and bleeding continues, give fresh frozen plasma 12-15 ml/kg after 4 units of red cells; order components early because thawing takes time. Keep plasma fibrinogen above 2 g/l using cryoprecipitate, and transfuse platelets when the count is below 75 x 10^9/l. Consider tranexamic acid in PPH management (Green-top No. 52).",
k:["FBC and coagulation including fibrinogen; obs every 15 minutes","FFP 12-15 ml/kg after 4 units of red cells if no results and bleeding continues","Fibrinogen above 2 g/l; cryoprecipitate for replacement","Platelets if count below 75 x 10^9/l; order components early"]},
  {s:"shoulder", q:"After a difficult shoulder dystocia, she asks what complications it could have caused. What maternal rates do you quote, and how do manoeuvre numbers affect them?",
a:"Postpartum haemorrhage occurs in about 11% of shoulder dystocia births and obstetric anal sphincter injury in about 3.8%, and their incidence remains unchanged by the number or type of manoeuvres required to effect birth. Brachial plexus injury is one of the most important fetal complications. A head-to-body delivery time of more than 60 seconds has been proposed as a diagnostic criterion, but these data are not routinely collected (Green-top No. 42).",
k:["PPH about 11%; OASI about 3.8%","Rates unchanged by the number or type of manoeuvres","Brachial plexus injury is the key fetal complication","Head-to-body interval over 60 seconds proposed but not routinely collected"]}
];

function stationById(id){
  for(var i=0;i<STATIONS.length;i++){ if(STATIONS[i].id===id) return STATIONS[i]; }
  return null;
}

/* ================= MOCK OSCE EXAM ================= */
var MOCK_READ_SECS = 120;   /* 2 minutes reading — RCOG Part 3 format */
var MOCK_TASK_SECS = 600;   /* 10 minutes for the task */
var mockLen = 14, mockMode = "random", mockDomainSel = "All domains";
var mock = null;
var audioCtx = null;

function ensureAudio(){
  try{
    if(!audioCtx){
      var AC = window.AudioContext || window.webkitAudioContext;
      if(AC) audioCtx = new AC();
    }
    if(audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  }catch(e){}
}
function bell(rings){
  ensureAudio();
  if(!audioCtx) return;
  try{
    for(var i=0;i<(rings||1);i++){
      (function(delay){
        var t0 = audioCtx.currentTime + delay;
        [1318.5, 1760].forEach(function(f, j){
          var o = audioCtx.createOscillator(), g = audioCtx.createGain();
          o.type = "sine"; o.frequency.value = f;
          g.gain.setValueAtTime(0.0001, t0);
          g.gain.exponentialRampToValueAtTime(j===0 ? 0.22 : 0.1, t0 + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.1);
          o.connect(g); g.connect(audioCtx.destination);
          o.start(t0); o.stop(t0 + 1.2);
        });
      })(i * 1.4);
    }
  }catch(e){}
}
function shuffleArr(a){
  a = a.slice();
  for(var i=a.length-1;i>0;i--){ var j = Math.floor(Math.random()*(i+1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function mockVerdict(pct){
  return pct >= 75 ? "Clear pass" : (pct >= 50 ? "Borderline" : "Fail");
}
function mockVerdictCls(pct){
  return pct >= 75 ? "pass" : (pct >= 50 ? "border" : "fail");
}
function mockRoot(){ return document.getElementById("mock-root"); }

function renderMockSetup(note){
  stopMockTimer();
  mock = null;
  var root = mockRoot();
  if(!root) return;
  var lenChips = [8,10,14].map(function(n){
    return '<button class="chip" type="button" data-mock-len="'+n+'" aria-pressed="'+(mockLen===n)+'">'+n+' stations'+(n===14 ? " — full exam circuit" : "")+'</button>';
  }).join("");
  var modeChips =
    '<button class="chip" type="button" data-mock-mode="random" aria-pressed="'+(mockMode==="random")+'">Random stations</button>'+
    '<button class="chip" type="button" data-mock-mode="domain" aria-pressed="'+(mockMode==="domain")+'">Pick by domain</button>';
  var domChips = DOMAINS.map(function(d){
    return '<button class="chip" type="button" data-mock-dom="'+esc(d)+'" aria-pressed="'+(mockDomainSel===d)+'">'+esc(d)+'</button>';
  }).join("");
  root.innerHTML =
    '<div class="viva-controls">'+
      (note ? '<p class="vp-note warn" role="status">'+esc(note)+'</p>' : '')+
      '<div class="setup-group"><p class="sg-label">Circuit length</p><div class="filters" style="margin-bottom:0;">'+lenChips+'</div></div>'+
      '<div class="setup-group"><p class="sg-label">How should the stations be chosen?</p><div class="filters" style="margin-bottom:0;">'+modeChips+'</div></div>'+
      '<div class="setup-group" id="mock-dom-group" style="display:'+(mockMode==="domain" ? "block" : "none")+'"><p class="sg-label">Domain — stations are drawn from this domain first</p><div class="filters" style="margin-bottom:0;">'+domChips+'</div></div>'+
      '<p style="color:var(--ink-2);font-size:.92rem;margin-bottom:14px;">Each station runs exactly like the real exam: <b>2 minutes of reading time</b>, then <b>10 minutes for the task</b>. A bell rings when the time is up and the circuit moves on automatically. The mark scheme and model approach stay hidden until the station ends — then you mark yourself honestly against the mark scheme before the next station begins. Stay on this tab while the circuit is running.</p>'+
      '<button class="btn" type="button" id="mock-start">Start the circuit</button>'+
    '</div>';
  root.querySelectorAll("[data-mock-len]").forEach(function(b){
    b.addEventListener("click", function(){ mockLen = parseInt(b.getAttribute("data-mock-len"), 10); renderMockSetup(); });
  });
  root.querySelectorAll("[data-mock-mode]").forEach(function(b){
    b.addEventListener("click", function(){ mockMode = b.getAttribute("data-mock-mode"); renderMockSetup(); });
  });
  root.querySelectorAll("[data-mock-dom]").forEach(function(b){
    b.addEventListener("click", function(){ mockDomainSel = b.getAttribute("data-mock-dom"); renderMockSetup(); });
  });
  document.getElementById("mock-start").addEventListener("click", startMock);
}

function buildCircuit(){
  if(mockMode === "domain" && mockDomainSel !== "All domains"){
    var inD = shuffleArr(STATIONS.filter(function(s){ return s.domain === mockDomainSel; }));
    var outD = shuffleArr(STATIONS.filter(function(s){ return s.domain !== mockDomainSel; }));
    return inD.concat(outD).slice(0, mockLen);
  }
  return shuffleArr(STATIONS).slice(0, mockLen);
}

function startMock(){
  ensureAudio();
  var list = buildCircuit();
  mock = { list:list, idx:0, results:[], phase:"reading", left:MOCK_READ_SECS, handle:null, paused:false, saved:false, filledNote:"" };
  if(mockMode === "domain" && mockDomainSel !== "All domains"){
    var inCount = list.filter(function(s){ return s.domain === mockDomainSel; }).length;
    if(inCount < list.length) mock.filledNote = "Only "+inCount+" station"+(inCount===1 ? "" : "s")+" in the bank cover "+mockDomainSel+", so the rest of the circuit was filled with random stations.";
  }
  showMockPhase();
}

function stopMockTimer(){ if(mock && mock.handle){ clearInterval(mock.handle); mock.handle = null; } }

function showMockPhase(){
  stopMockTimer();
  var root = mockRoot();
  var st = mock.list[mock.idx];
  var isRead = mock.phase === "reading";
  var h =
    '<div class="mock-stage">'+
      '<div class="phase-banner"><span class="tag">Station '+(mock.idx+1)+' of '+mock.list.length+'</span>'+
      '<span class="tag type">'+esc(st.domain)+'</span>'+
      '<span class="phase-name">'+(isRead ? "Reading time" : "Task time — the station is running")+'</span></div>'+
      '<div class="progress-track"><div class="progress-fill" style="width:'+(((isRead ? MOCK_READ_SECS : MOCK_TASK_SECS) - mock.left) / (isRead ? MOCK_READ_SECS : MOCK_TASK_SECS) * 100)+'%"></div></div>'+
      '<div class="mock-clock" id="mock-clock" role="timer" aria-live="off">'+fmtTime(mock.left)+'</div>'+
      '<div class="card-tags"><span class="tag">'+esc(st.type)+'</span></div>'+
      '<h3 style="font-size:1.18rem;margin-bottom:6px;">'+esc(st.title)+'</h3>'+
      '<p class="scenario" style="color:var(--ink-2);margin-bottom:10px;">'+esc(st.scenario)+'</p>'+
      '<h4 style="font-family:inherit;font-size:.8rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--teal-dark);margin:14px 0 6px;">Candidate instructions</h4>'+
      '<div class="instr">'+esc(st.instructions)+'</div>';
  if(!isRead){
    h += '<h4 style="font-family:inherit;font-size:.8rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--teal-dark);margin:14px 0 6px;">Your tasks</h4><ul style="margin:0;padding-left:20px;">'+listItems(st.tasks)+'</ul>'+
         '<p style="color:var(--ink-2);font-size:.92rem;margin-top:12px;">Perform the station out loud now — speak to the patient or examiner as you would in the exam. The mark scheme appears when the bell rings.</p>';
  } else {
    h += '<p style="color:var(--ink-2);font-size:.92rem;margin-top:12px;">Read and plan. When the reading time ends, the bell rings and the 10-minute task begins automatically.</p>';
  }
  h += '<div class="timer-row">'+
         '<button class="btn ghost small" type="button" id="mock-pause">'+(mock.paused ? "Resume timer" : "Pause timer")+'</button>'+
         (isRead ? '<button class="btn ghost small" type="button" id="mock-skip-read">Skip reading — start the task</button>' : '')+
         '<button class="btn ghost small" type="button" id="mock-end">End circuit</button>'+
       '</div>'+
    '</div>';
  root.innerHTML = h;
  root.querySelector(".mock-stage").scrollIntoView({behavior:"smooth", block:"start"});
  document.getElementById("mock-pause").addEventListener("click", function(){
    mock.paused = !mock.paused;
    this.textContent = mock.paused ? "Resume timer" : "Pause timer";
  });
  var skip = document.getElementById("mock-skip-read");
  if(skip) skip.addEventListener("click", function(){ bell(1); mock.phase = "task"; mock.left = MOCK_TASK_SECS; mock.paused = false; showMockPhase(); });
  document.getElementById("mock-end").addEventListener("click", endMockEarly);
  mock.handle = setInterval(mockTick, 1000);
}
function mockTick(){
  if(!mock || mock.paused) return;
  mock.left--;
  var clock = document.getElementById("mock-clock");
  if(clock){
    clock.textContent = fmtTime(Math.max(mock.left, 0));
    clock.classList.toggle("low", mock.left <= 60 && mock.phase === "task");
    var total = mock.phase === "reading" ? MOCK_READ_SECS : MOCK_TASK_SECS;
    var bar = mockRoot().querySelector(".progress-fill");
    if(bar) bar.style.width = ((total - mock.left) / total * 100) + "%";
  }
  if(mock.left <= 0){
    if(mock.phase === "reading"){
      bell(1);
      mock.phase = "task"; mock.left = MOCK_TASK_SECS;
      showMockPhase();
    } else {
      bell(2);
      showMockMarking();
    }
  }
}

function showMockMarking(){
  stopMockTimer();
  var root = mockRoot();
  var st = mock.list[mock.idx];
  var items = st.marks.map(function(m, i){
    return '<label class="track-item"><input type="checkbox" class="mock-mark" data-mi="'+i+'" /><span class="ti-text"><b>'+esc(m[0])+'</b><span>'+esc(m[1])+'</span></span></label>';
  }).join("");
  var last = mock.idx === mock.list.length - 1;
  root.innerHTML =
    '<div class="mock-stage">'+
      '<div class="phase-banner"><span class="tag">Station '+(mock.idx+1)+' of '+mock.list.length+'</span><span class="phase-name">Time is up — mark yourself</span></div>'+
      '<h3 style="font-size:1.18rem;margin-bottom:6px;">'+esc(st.title)+'</h3>'+
      '<p style="color:var(--ink-2);margin-bottom:14px;">Tick every mark-scheme point you genuinely covered in the station. Be honest — the report at the end is only useful if the marking is. Unticked points count as not covered.</p>'+
      '<div class="mark-list">'+items+'</div>'+
      '<div class="timer-row"><button class="btn" type="button" id="mock-submit-marks">'+(last ? "Submit marks — see my report" : "Submit marks — next station")+'</button>'+
      '<button class="btn ghost small" type="button" id="mock-end2">End circuit here</button></div>'+
    '</div>';
  root.querySelector(".mock-stage").scrollIntoView({behavior:"smooth", block:"start"});
  document.getElementById("mock-submit-marks").addEventListener("click", submitMockMarks);
  document.getElementById("mock-end2").addEventListener("click", endMockEarly);
}

function submitMockMarks(){
  var st = mock.list[mock.idx];
  var boxes = mockRoot().querySelectorAll(".mock-mark");
  var got = [], ticked = 0;
  boxes.forEach(function(b, i){ var on = b.checked ? 1 : 0; got.push(on); ticked += on; });
  var pct = st.marks.length ? Math.round(ticked / st.marks.length * 100) : 0;
  mock.results.push({ id:st.id, title:st.title, domain:st.domain, pct:pct, got:got,
    marks: st.marks.map(function(m, i){ return { label:m[0], got:got[i] ? 1 : 0 }; }) });
  mock.idx++;
  if(mock.idx >= mock.list.length){ showMockReport(); }
  else { mock.phase = "reading"; mock.left = MOCK_READ_SECS; mock.paused = false; showMockPhase(); }
}

function endMockEarly(){
  stopMockTimer();
  if(mock && mock.results.length){ showMockReport(); }
  else renderMockSetup("Circuit ended before any station was marked — nothing was saved.");
}

function showMockReport(){
  stopMockTimer();
  var root = mockRoot();
  var res = mock.results;
  var totalGot = 0, totalMax = 0;
  var labelGot = {}, labelMax = {};
  res.forEach(function(r){
    r.marks.forEach(function(m){
      labelMax[m.label] = (labelMax[m.label] || 0) + 1;
      labelGot[m.label] = (labelGot[m.label] || 0) + m.got;
      totalMax++; totalGot += m.got;
    });
  });
  var overall = totalMax ? Math.round(totalGot / totalMax * 100) : 0;
  var labelPct = {};
  Object.keys(labelMax).forEach(function(k){ labelPct[k] = Math.round(labelGot[k] / labelMax[k] * 100); });
  var sortedLabels = Object.keys(labelPct).sort(function(a, b){ return labelPct[b] - labelPct[a]; });
  var strengths = sortedLabels.filter(function(k){ return labelPct[k] >= 75; });
  var weakest = sortedLabels.slice().sort(function(a, b){ return labelPct[a] - labelPct[b]; }).filter(function(k){ return labelPct[k] < 75; }).slice(0, 3);
  if(!weakest.length && sortedLabels.length) weakest = sortedLabels.slice().sort(function(a, b){ return labelPct[a] - labelPct[b]; }).slice(0, 2);
  var passes = res.filter(function(r){ return r.pct >= 75; }).length;
  var borders = res.filter(function(r){ return r.pct >= 50 && r.pct < 75; }).length;
  var fails = res.filter(function(r){ return r.pct < 50; }).length;

  if(!mock.saved){
    mock.saved = true;
    var domMap = { gather:"Information gathering", comm:"Communication with patients and their relatives", reason:"Applied clinical knowledge", safety:"Patient safety", prof:"Communication with colleagues" };
    var domObj = {};
    Object.keys(domMap).forEach(function(k){ if(labelPct[domMap[k]] != null) domObj[k] = labelPct[domMap[k]]; });
    var detailStr = Object.keys(domMap).map(function(k){ return domMap[k]+": "+(labelPct[domMap[k]] != null ? labelPct[domMap[k]]+"%" : "—"); }).join(" · ");
    storeSession({ d:new Date().toISOString(), kind:"mock", mode:"mock",
      title:"Mock OSCE circuit — "+res.length+" station"+(res.length===1 ? "" : "s")+" ("+passes+" clear pass, "+borders+" borderline, "+fails+" fail)",
      overall:overall, dom:domObj, detail:detailStr });
  }

  var h = '<div class="mock-stage">';
  h += '<div class="phase-banner"><span class="phase-name">Circuit complete — your report</span></div>';
  if(mock.filledNote) h += '<p class="vp-note" role="note">'+esc(mock.filledNote)+'</p>';
  h += '<p class="result-score">'+overall+'%</p>';
  h += '<p style="color:var(--ink-2);margin-bottom:6px;">'+passes+' clear pass · '+borders+' borderline · '+fails+' fail across '+res.length+' station'+(res.length===1 ? "" : "s")+'. This report has been saved under “My sessions” on this device.</p>';
  h += '<p style="color:var(--ink-2);font-size:.9rem;margin-bottom:14px;">Verdicts use this app’s self-marking bands — clear pass ≥75%, borderline 50–74%, fail below 50% of the station’s mark-scheme points. The RCOG sets the real pass mark by its own standard-setting procedure and does not publish a percentage, so treat these bands as a revision guide, not an exam prediction.</p>';

  h += '<h4 style="font-family:inherit;font-size:.8rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--teal-dark);margin:16px 0 6px;">Score by station</h4>';
  h += '<table class="report-table"><tbody>' + res.map(function(r, i){
    return '<tr><td>'+(i+1)+'. '+esc(r.title)+' <span class="tag" style="margin-left:4px;">'+esc(r.domain)+'</span></td><td class="score-cell">'+r.pct+'%</td><td><span class="verdict '+mockVerdictCls(r.pct)+'">'+mockVerdict(r.pct)+'</span></td></tr>';
  }).join("") + '</tbody></table>';

  h += '<h4 style="font-family:inherit;font-size:.8rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--teal-dark);margin:16px 0 6px;">Mark-scheme domain totals</h4>';
  h += '<table class="eval-domains"><tbody>' + sortedLabels.map(function(k){
    return '<tr><th>'+esc(k)+'</th><td><div class="bar-track"><div class="bar-fill" style="width:'+labelPct[k]+'%"></div></div></td><td class="score-cell">'+labelPct[k]+'%</td></tr>';
  }).join("") + '</tbody></table>';

  h += '<h4 style="font-family:inherit;font-size:.8rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--teal-dark);margin:16px 0 6px;">Strengths</h4><ul style="margin:0;padding-left:20px;">';
  if(strengths.length) strengths.forEach(function(k){ h += '<li>'+esc(k)+' — '+labelPct[k]+'% of points covered across the circuit.</li>'; });
  else h += '<li>No mark-scheme domain reached 75% this time — the model approaches below show the standard to aim at.</li>';
  h += '</ul>';

  h += '<h4 style="font-family:inherit;font-size:.8rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--teal-dark);margin:16px 0 6px;">Weakest domains — revise these first</h4><ul style="margin:0;padding-left:20px;">';
  weakest.forEach(function(k){ h += '<li>'+esc(k)+' — '+labelPct[k]+'%. Re-run stations and watch for these points in the mark schemes.</li>'; });
  h += '</ul>';

  var below = res.filter(function(r){ return r.pct < 75; });
  if(below.length){
    h += '<h4 style="font-family:inherit;font-size:.8rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--teal-dark);margin:18px 0 6px;">Model approach for stations below a clear pass</h4>';
    below.forEach(function(r){
      var st = stationById(r.id);
      if(!st) return;
      h += '<p style="margin:12px 0 4px;"><b>'+esc(st.title)+'</b> — you scored '+r.pct+'% ('+mockVerdict(r.pct)+')</p><ol style="margin:0;padding-left:20px;">'+listItems(st.model)+'</ol>';
    });
  }
  h += '<div class="timer-row"><button class="btn" type="button" id="mock-again">Run a new circuit</button></div>';
  h += '</div>';
  root.innerHTML = h;
  root.querySelector(".mock-stage").scrollIntoView({behavior:"smooth", block:"start"});
  document.getElementById("mock-again").addEventListener("click", function(){ renderMockSetup(); });
}
renderMockSetup();

/* ================= VIVA FLASHCARDS ================= */
var vivaStationSel = "all", vivaDomainSel = "All domains", vivaShuffleOn = false;
var viva = null;

function vivaRoot(){ return document.getElementById("viva-root"); }
function vivaPool(){
  return VIVA.filter(function(v){
    var st = stationById(v.s);
    if(!st) return false;
    if(vivaStationSel !== "all" && v.s !== vivaStationSel) return false;
    if(vivaDomainSel !== "All domains" && st.domain !== vivaDomainSel) return false;
    return true;
  });
}
function renderVivaHome(){
  viva = null;
  var root = vivaRoot();
  if(!root) return;
  var stationOpts = '<option value="all">All stations ('+VIVA.length+' questions)</option>' + STATIONS.map(function(s){
    var n = VIVA.filter(function(v){ return v.s === s.id; }).length;
    return '<option value="'+s.id+'"'+(vivaStationSel === s.id ? " selected" : "")+'>'+esc(s.title)+' ('+n+')</option>';
  }).join("");
  var domChips = DOMAINS.map(function(d){
    return '<button class="chip" type="button" data-viva-dom="'+esc(d)+'" aria-pressed="'+(vivaDomainSel===d)+'">'+esc(d)+'</button>';
  }).join("");
  root.innerHTML =
    '<div class="viva-controls">'+
      '<label for="viva-station-sel" style="font-weight:700;font-size:.92rem;display:block;margin-bottom:6px;">Filter by station</label>'+
      '<select id="viva-station-sel">'+stationOpts+'</select>'+
      '<p style="font-weight:700;font-size:.92rem;margin-bottom:8px;">Filter by domain</p>'+
      '<div class="filters">'+domChips+'</div>'+
      '<div class="filters" style="margin-bottom:14px;"><button class="chip" type="button" id="viva-shuffle" aria-pressed="'+vivaShuffleOn+'">Shuffle the deck</button></div>'+
      '<button class="btn" type="button" id="viva-start">Start viva round</button>'+
      '<span style="margin-left:10px;color:var(--ink-2);font-size:.92rem;" id="viva-pool-note"></span>'+
    '</div><div id="viva-area"></div>';
  var sel = document.getElementById("viva-station-sel");
  sel.value = vivaStationSel;
  sel.addEventListener("change", function(){ vivaStationSel = sel.value; renderVivaHome(); });
  root.querySelectorAll("[data-viva-dom]").forEach(function(b){
    b.addEventListener("click", function(){ vivaDomainSel = b.getAttribute("data-viva-dom"); renderVivaHome(); });
  });
  document.getElementById("viva-shuffle").addEventListener("click", function(){
    vivaShuffleOn = !vivaShuffleOn;
    this.setAttribute("aria-pressed", vivaShuffleOn ? "true" : "false");
  });
  document.getElementById("viva-pool-note").textContent = vivaPool().length + " questions in this round";
  document.getElementById("viva-start").addEventListener("click", startVivaRound);
}
function startVivaRound(){
  var pool = vivaPool();
  if(vivaShuffleOn) pool = shuffleArr(pool);
  if(!pool.length) return;
  viva = { deck:pool, pos:0, score:0, correct:0, partial:0, incorrect:0, revealed:false, retry:[] };
  renderVivaCard();
}
function vivaScoreHTML(){
  var answered = viva.correct + viva.partial + viva.incorrect;
  var pct = answered ? Math.round(viva.score / answered * 100) : 0;
  return '<div class="viva-scorebar"><span>Viva score: <b>'+pct+'%</b></span><span>Correct: '+viva.correct+'</span><span>Partial: '+viva.partial+'</span><span>Incorrect: '+viva.incorrect+'</span><span>Answered: '+answered+' of '+viva.deck.length+'</span></div>';
}
function renderVivaCard(){
  var area = document.getElementById("viva-area");
  if(!area || !viva) return;
  var v = viva.deck[viva.pos];
  var st = stationById(v.s);
  viva.revealed = false;
  area.innerHTML =
    vivaScoreHTML()+
    '<div class="viva-card">'+
      '<div class="card-tags"><span class="tag">Question '+(viva.pos+1)+' of '+viva.deck.length+'</span><span class="tag type">'+esc(st ? st.domain : "")+'</span><span class="tag time">'+esc(st ? st.title : "")+'</span></div>'+
      '<p class="viva-q">'+esc(v.q)+'</p>'+
      '<p style="color:var(--ink-2);font-size:.92rem;margin-bottom:12px;">Answer out loud first — as if the examiner is sitting opposite you — then reveal the model answer.</p>'+
      '<button class="btn" type="button" id="viva-reveal">Reveal model answer</button>'+
      '<div class="viva-answer" id="viva-answer">'+
        '<h4>Model answer</h4><p>'+esc(v.a)+'</p>'+
        '<h4>Key points the examiner listens for</h4><ul>'+listItems(v.k)+'</ul>'+
        '<p class="src">Source: '+srcHtml(st ? st.source : "")+' Always check the current version of the guideline.</p>'+
      '</div>'+
      '<div class="viva-mark-row" id="viva-mark-row">'+
        '<span style="width:100%;font-weight:700;font-size:.92rem;">How did you do?</span>'+
        '<button class="btn correct" type="button" data-viva-mark="1">Correct</button>'+
        '<button class="btn partial" type="button" data-viva-mark="0.5">Partial</button>'+
        '<button class="btn incorrect" type="button" data-viva-mark="0">Incorrect</button>'+
      '</div>'+
    '</div>';
  area.querySelector(".viva-card").scrollIntoView({behavior:"smooth", block:"start"});
  document.getElementById("viva-reveal").addEventListener("click", function(){
    viva.revealed = true;
    document.getElementById("viva-answer").classList.add("open");
    document.getElementById("viva-mark-row").classList.add("open");
    this.disabled = true;
  });
  area.querySelectorAll("[data-viva-mark]").forEach(function(b){
    b.addEventListener("click", function(){
      var val = parseFloat(b.getAttribute("data-viva-mark"));
      viva.score += val;
      if(val === 1) viva.correct++;
      else if(val === 0.5){ viva.partial++; viva.retry.push(v); }
      else { viva.incorrect++; viva.retry.push(v); }
      viva.pos++;
      if(viva.pos >= viva.deck.length) renderVivaSummary();
      else renderVivaCard();
    });
  });
}
function renderVivaSummary(){
  var area = document.getElementById("viva-area");
  if(!area || !viva) return;
  var answered = viva.correct + viva.partial + viva.incorrect;
  var pct = answered ? Math.round(viva.score / answered * 100) : 0;
  var verdict = pct >= 80 ? "Exam-ready viva performance — crisp, accurate and complete." :
    pct >= 60 ? "A solid pass level — polish the partial and missed answers below." :
    pct >= 40 ? "Borderline — the knowledge is partly there; work through the retries before the exam." :
    "Below the standard expected — use the retry round and the linked stations to rebuild.";
  var h = vivaScoreHTML()+
    '<div class="viva-card"><h3 style="font-size:1.2rem;margin-bottom:6px;">Round complete</h3>'+
    '<p class="result-score">'+pct+'%</p>'+
    '<p style="color:var(--ink-2);margin-bottom:14px;">'+esc(verdict)+'</p>';
  if(viva.retry.length){
    h += '<p style="margin-bottom:12px;">You marked '+viva.retry.length+' question'+(viva.retry.length===1 ? "" : "s")+' partial or incorrect — run them again while they are fresh.</p>'+
         '<div class="timer-row"><button class="btn" type="button" id="viva-retry-btn">Retry the partial &amp; incorrect ones ('+viva.retry.length+')</button></div>';
  }
  h += '<div class="timer-row"><button class="btn '+(viva.retry.length ? "ghost" : "")+'" type="button" id="viva-again-btn">Restart this round</button>'+
       '<button class="btn ghost" type="button" id="viva-filters-btn">Change filters</button></div></div>';
  area.innerHTML = h;
  area.querySelector(".viva-card").scrollIntoView({behavior:"smooth", block:"start"});
  var rb = document.getElementById("viva-retry-btn");
  if(rb) rb.addEventListener("click", function(){
    var deck = vivaShuffleOn ? shuffleArr(viva.retry) : viva.retry.slice();
    viva = { deck:deck, pos:0, score:0, correct:0, partial:0, incorrect:0, revealed:false, retry:[] };
    renderVivaCard();
  });
  document.getElementById("viva-again-btn").addEventListener("click", startVivaRound);
  document.getElementById("viva-filters-btn").addEventListener("click", renderVivaHome);
}
renderVivaHome();
