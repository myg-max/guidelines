/* My Guidelines: "Related tools" buttons under a guideline, linking to the matching tool in the same suite. */
(function(){
var T={
 emerg:['Emergency card','14-obstetric-emergency-algorithms.html'],
 shock:['Shock Index','14-og-calculators.html','shock'],
 apgar:['APGAR','14-og-calculators.html','apgar'],
 vte:['VTE risk','14-og-calculators.html','vte'],
 calc:['Calculators','14-og-calculators.html'],
 ctg:['CTG Trainer','4-ctg-interpretation-trainer.html'],
 growth:['Growth and EDD','12-fetal-growth-edd-calculator.html'],
 parto:['Partograph','3-digital-partograph.html'],
 tests:['Tests by week','7-pregnancy-tests-by-week.html'],
 stage:['Staging','8-gynaecological-cancer-staging.html'],
 ukmec:['UKMEC','20-ukmec-condition-checker.html'],
 drugs:['My O&G Drugs','1-pregnancy-breastfeeding-drug-reference.html']
};
function E(h,l){return ['emerg',l,h]}
var M={
 'GTG 52':[['emerg','PPH','pph'],['shock'],['drugs']],
 'GTG 37a':[['vte']],
 'GTG 37b':[['drugs'],['vte']],
 'GTG 10a':[['emerg','Eclampsia','eclampsia'],['drugs']],
 'GTG 42':[['emerg','Shoulder dystocia','shoulder']],
 'GTG 50':[['emerg','Cord prolapse','cord']],
 'GTG 56':[['emerg','Maternal collapse','collapse']],
 'GTG 64':[['emerg','Sepsis','sepsis']],
 'GTG 21':[['emerg','Ectopic','ectopic']],
 'GTG 20b':[['emerg','Breech','breech']],
 'GTG 27b':[['emerg','Vasa praevia','vasa']],
 'GTG 63':[['shock'],['emerg','APH','aph']],
 'GTG 47':[['shock']],
 'SIP 78':[['apgar']],
 'GTG 22':[['calc','Anti-D','antid']],
 'GTG 31':[['growth']],
 'GTG 57':[['ctg']],
 'NG207':[['calc','Bishop','bishop']],
 'NG229':[['ctg'],['emerg','Fetal distress','fetal']],
 'NG235':[['parto'],['calc','Bishop','bishop'],['emerg','Obstructed labour','obstructed'],['emerg','Retained placenta','retained']],
 'NG201':[['calc','EDD','edd'],['tests']],
 'NG133':[['drugs']],
 'NG89':[['vte']],
 'NG158':[['vte']],
 'NG255':[['emerg','Sepsis','sepsis']],
 'NG126':[['emerg','Ectopic','ectopic'],['emerg','Miscarriage','miscarriage']],
 'NG12':[['stage']],
 'CG122':[['stage']],
 'CG30':[['ukmec']],
 'NG194':[['calc','Postnatal VTE','vte']],
 'GTG 73':[['emerg','Preterm and PPROM','preterm']],
 'GTG 44':[['emerg','Preterm and PPROM','preterm']],
 'GTG 1b':[['emerg','Preterm labour','preterm']],
 'GTG 27a':[['emerg','Placenta accreta','accreta']],
 'GTG 27':[['emerg','Placenta accreta','accreta']],
 'GTG 69':[['emerg','Hyperemesis','hg']],
 'GTG 5':[['emerg','OHSS','ohss']],
 'GTG 25':[['emerg','Miscarriage','miscarriage']],
 'GTG 40':[['ukmec']],
 'GTG 68':[['drugs']],
 'GTG 76':[['drugs']],
 'GTG 54a':[['drugs']],
 'GTG 54b':[['drugs']],
 'GTG 13':[['drugs']],
 'GTG 39':[['drugs']],
 'GTG 30':[['drugs']],
 'NG137':[['emerg','Twin delivery','twins']],
 'NG25':[['emerg','Preterm labour','preterm']],
 'CG192':[['drugs']],
 'UKMEC':[['ukmec']],
 'CHC':[['ukmec']],
 'POP':[['ukmec']],
 'IMP':[['ukmec']],
 'POI':[['ukmec']],
 'IUC':[['ukmec']],
 'EC':[['ukmec'],['emerg','Emergency contraception','ec']],
 'PP':[['ukmec']],
 '40+':[['ukmec']],
 'CARD':[['ukmec']],
 'IBD':[['ukmec']],
 'OBE':[['ukmec']],
 'CA 6a':[['calc','Anti-D','antid']],
 'CA 6b':[['calc','Anti-D','antid']],
 'CA 8':[['emerg','Ectopic','ectopic']]
};
/* Cross-links to verified topic IDs in Algorithms & Flowcharts. */
var ALGO={
 'GTG 5':[59],'GTG 8':[61],'GTG 12':[56],'GTG 13':[32],'GTG 17':[43],
 'GTG 20a':[17],'GTG 20b':[17],'GTG 21':[5],'GTG 26':[52],
 'GTG 27a':[51],'GTG 27b':[42],'GTG 29':[20],'GTG 31':[18],'GTG 34':[29],
 'GTG 36':[33],'GTG 37a':[15],'GTG 37b':[50],'GTG 38':[44],'GTG 41':[46],
 'GTG 42':[3],'GTG 43':[13],'GTG 45':[19],'GTG 46':[65],'GTG 47':[40],
 'GTG 48':[47],'GTG 49':[64],'GTG 50':[12],'GTG 52':[2],'GTG 53':[77],
 'GTG 54a':[53],'GTG 54b':[53],'GTG 55':[41],'GTG 56':[49],'GTG 57':[1],
 'GTG 59':[63],'GTG 62':[29],'GTG 63':[10],'GTG 64':[11],'GTG 67':[45],
 'GTG 68':[39],'GTG 69':[14],'GTG 70':[66],'GTG 71':[57],'GTG 72':[37],
 'GTG 73':[16],'GTG 74':[35],'GTG 75':[36],'GTG 76':[38],'GTG 77':[62],
 'NG3':[4],'NG12':[75],'NG23':[25],'NG25':[9],'NG73':[26],'NG88':[24,27],
 'NG121':[74],'NG123':[48],'NG126':[5,23],'NG133':[7,6],'NG137':[21],
 'NG140':[68],'NG192':[34],'NG194':[70],'NG195':[71],'NG201':[69],
 'NG207':[8],'NG229':[22],'NG235':[73,2],'NG247':[76],'NG255':[11],
 'NG257':[67],'CG192':[72],'40+':[78],'POI':[79]
};
var ALGON={2:'Postpartum haemorrhage',5:'Ectopic pregnancy',6:'Eclampsia',7:'Pre-eclampsia',23:'Miscarriage',24:'Heavy menstrual bleeding',27:'Fibroids',73:'Intrapartum care'};
function css(){if(document.getElementById('glrtcss'))return;var s=document.createElement('style');s.id='glrtcss';
s.textContent='.rt-b{flex:none;align-self:center;display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:40px;min-height:44px;border:0;background:transparent;color:#1B6F8A;cursor:pointer;padding:0 2px;font:700 9px/1 system-ui,-apple-system,sans-serif}'
+'.rt-b svg{width:20px;height:20px;display:block;margin-bottom:2px}.rt-b[aria-expanded=true] svg{color:#fff;background:#1B6F8A;border-radius:5px;padding:2px;box-sizing:content-box;width:16px;height:16px;margin-bottom:1px}'
+'.rt{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin:0;padding:4px 10px 5px;background:#fff;border-top:1px dashed #d5dde6}.rt[hidden]{display:none}'
+'.rt a{display:inline-flex;align-items:center;padding:2px 8px;border:1px solid #1B6F8A;border-radius:999px;background:#fff;color:#1B6F8A;font:700 11px/1.3 system-ui,-apple-system,sans-serif;text-decoration:none}'
+'.rt a:active{background:#e6f2f6}.rt a.rt-algo{background:#e0f2fe;min-height:34px}';
document.head.appendChild(s)}
var ICO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/></svg>';
function entriesFor(k){var o=(M[k]||[]).slice();var has=0;o.forEach(function(x){if(x[0]=='drugs')has=1});if(!has)o.push(['drugs']);return o}
function panel(k,archived){var o=entriesFor(k);if(!o.length)return null;var d=document.createElement('div');d.className='rt';d.hidden=true;
 if(!archived&&ALGO[k])ALGO[k].forEach(function(id){var a=document.createElement('a');a.href='21-algorithms-flowcharts.html#/a/'+id;a.textContent=ALGO[k].length>1?'Algorithm: '+ALGON[id]:'Algorithm & flowchart';a.className='rt-algo';d.appendChild(a)});
 o.forEach(function(x){var t=T[x[0]];if(!t)return;var a=document.createElement('a');a.href=t[1]+((x[2]||t[2])?'#'+(x[2]||t[2]):'');a.textContent=x[1]||t[0];d.appendChild(a)});return d}
function apply(root){css();(root||document).querySelectorAll('.card:not([data-rt])').forEach(function(c){
 var b=c.querySelector('.r .b');if(!b)return;var k=b.textContent.trim();
 if(!M[k]&&c.querySelector('.sum.arch')){c.setAttribute('data-rt','0');return}
 var w=c.querySelector('.fv-wrap');if(!w)return;
 var p=panel(k,!!(c.querySelector('.r .s')&&c.querySelector('.r .s').textContent.trim()==='Archived'));if(!p)return;c.setAttribute('data-rt','1');
 var btn=document.createElement('button');btn.type='button';btn.className='rt-b';btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Related tools');btn.innerHTML=ICO+'Tools';
 btn.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var o=p.hidden;p.hidden=!o;btn.setAttribute('aria-expanded',o?'true':'false')});
 var star=w.querySelector('.fv-star');w.insertBefore(btn,star||null);
 var det=c.querySelector('details.sum')||c.querySelector('.sum');
 if(det)c.insertBefore(p,det);else c.appendChild(p)})}

/* Mnemonics button on the Key points line. Content labelled (for your review) until verified. */
var mnew={"NG201":{"t":"Palpate, scan, discuss: antenatal breech (revision aid)","l":["Palpate: offer abdominal palpation at every antenatal appointment after 36+0 weeks in singleton pregnancies.","Scan: offer ultrasound if breech is suspected on palpation.","Discuss: if breech is confirmed after 36+0 weeks in an uncomplicated singleton pregnancy, discuss external cephalic version (ECV), vaginal breech birth and planned caesarean, including benefits, risks and implications."],"n":"Offer ECV if head-down vaginal birth is preferred; use NG192 for eligibility and exclusions.","source":"NICE NG201 1.2.36-38","href":"https://www.nice.org.uk/guidance/ng201/chapter/recommendations","topic":"https://www.nice.org.uk/guidance/ng201/"},"NG194":{"t":"Ask, examine, refer: perineal healing (revision aid)","l":["Ask at each postnatal contact about healing concerns, persistent or worsening pain, more pain relief, strong or unpleasant-smelling discharge, swelling and wound breakdown.","Examine: offer or arrange a midwife or doctor examination if there are concerns or the woman asks for reassurance.","Refer urgently to specialist maternity services if the wound breaks down or healing concerns persist. Wound breakdown must be seen the same day."],"source":"NICE NG194 1.2.15, 1.2.18 and 1.2.20","href":"https://www.nice.org.uk/guidance/ng194/chapter/Recommendations","topic":"https://www.nice.org.uk/guidance/ng194/"},"NG235":{"t":"Chart, check, call: peripartum hyponatraemia (revision aid)","l":["Chart fluid balance for concerns about intake or output, abnormal or absent bladder sensation, inability to void, IV fluids or oxytocin, or conditions such as haemorrhage or pre-eclampsia.","Check: at positive balance of 1,500 mL or more OR clinical concern, request obstetric review and offer sodium testing. Do not wait for the result to escalate suspected symptomatic hyponatraemia.","Call: if hyponatraemia is confirmed (<130 mmol/L), follow the local protocol and inform the consultant obstetrician, consultant anaesthetist, neonatal team and delivery suite coordinator as soon as possible, immediately if symptomatic or sodium <125 mmol/L."],"n":"If in a midwifery-led setting at the review/testing trigger, advise transfer to an obstetric setting.","source":"NICE NG235 1.8.25-31","href":"https://www.nice.org.uk/guidance/ng235/chapter/recommendations","topic":"https://www.nice.org.uk/guidance/ng235/"},"GTG 57":{"t":"Listen, measure, trace, scan: the RFM ladder (revision aid)","l":["Listen: handheld Doppler first, to exclude fetal death at any gestation.","Measure: symphysis-fundal height, blood pressure and urinalysis.","Trace: computerised CTG once 26+0 weeks, after the heartbeat is confirmed.","Scan: after 28+0 weeks, ultrasound is part of the preliminary investigations when movements stay reduced despite a normal CTG, there are additional risk factors for FGR or stillbirth, and no scan was done in the preceding two weeks."],"n":"No formal kick counting (insufficient evidence). Tell her to report any decrease or stop in movements; a second episode means contacting the maternity unit again. No objective compromise means no indication to expedite birth, and any decision to expedite is made individually with the woman; after 39+0 weeks, expediting for reduced movements does not appear to increase risk to her or the baby.","topic":"https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/reduced-fetal-movements-green-top-guideline-no-57/","source":"RCOG GTG 57, 2nd edition 2026","href":"https://obgyn.onlinelibrary.wiley.com/doi/10.1111/1471-0528.70198"},"GTG 75":{"t":"H-U-R: the three cervical cerclages (revision aid)","l":["History-indicated: offer after three or more previous preterm births (singleton).","Ultrasound-indicated: in a singleton pregnancy after a spontaneous second-trimester loss or spontaneous preterm birth, watch the cervix on serial scans; offer the stitch when it is 25 mm or less before 24 weeks. Above 25 mm the risk is low, funnelling alone does not count, and an incidental short cervix with no other risk factors is not an indication.","Rescue: with a dilated cervix and exposed membranes it may delay birth by about 34 days on average, but not with active labour, clinical infection, ongoing bleeding, or ruptured membranes; evidence for better neonatal outcomes is limited."],"n":"After a failed transvaginal cerclage, transabdominal cerclage can be discussed. Place the stitch as high as practical.","topic":"https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/cervical-cerclage-green-top-guideline-no-75/","source":"RCOG GTG 75, 2022 (reviewed 2025)","href":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/1471-0528.17003"},"GTG 17":{"t":"CATS: the four tests that count in recurrent miscarriage (revision aid)","l":["Chromosomes: offer analysis of pregnancy tissue from the third miscarriage and any second-trimester miscarriage; parental karyotypes if tissue shows an unbalanced abnormality or is unavailable.","Antiphospholipid: lupus anticoagulant and anticardiolipin antibodies, tested before pregnancy.","Thyroid: thyroid function and TPO antibodies.","Shape: uterine anatomy, ideally 3D ultrasound."],"n":"Recurrent means three or more first-trimester miscarriages; use discretion to evaluate after two. Not routine: inherited thrombophilia screen (protein C, antithrombin, MTHFR), NK cells/HLA/cytokines, infection screen, sperm DNA. Antiphospholipid syndrome: aspirin plus heparin from the positive test to at least 34 weeks. In recurrent miscarriage with bleeding in early pregnancy, consider vaginal progesterone 400 mg twice daily until 16 weeks.","topic":"https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/recurrent-miscarriage-green-top-guideline-no-17/","source":"RCOG GTG 17, 4th edition 2023","href":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/1471-0528.17515"},"GTG 36":{"t":"BUMP: four GBS prophylaxis reminders (revision aid)","l":["Baby before: a previous baby with early- or late-onset GBS disease.","Urine: GBS bacteriuria this pregnancy means IAP in labour; a diagnosed GBS urinary infection is treated at diagnosis AND still gets IAP.","Maybe from before: GBS found in a previous pregnancy - discuss IAP now, or test late in pregnancy and give IAP if still positive (carriage this time is about 50%).","Preterm: confirmed preterm labour gets IAP whatever the carrier status."],"n":"Also offer IAP for GBS detected on vaginal or rectal testing in this pregnancy. GBS-specific IAP is separate from usual caesarean surgical prophylaxis: it is not needed for a planned caesarean with intact membranes and no labour. The UK does not screen everyone routinely. First-line GBS-specific IAP is intravenous benzylpenicillin unless there is a relevant penicillin allergy.","topic":"https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/prevention-of-early-onset-group-b-streptococcal-disease-green-top-guideline-no-36/","source":"RCOG GTG 36, 2017","href":"https://obgyn.onlinelibrary.wiley.com/doi/10.1111/1471-0528.14821"},"GTG 55":{"t":"M then M: first-line induction after late IUFD (revision aid)","l":["Mifepristone first: usually first-line in combination with a prostaglandin.","Misoprostol follows: start it 24-48 hours after the mifepristone, then dose by gestation (see Key points). With a prior caesarean or transmural scar after 28+0 weeks, evidence does not support a specific regimen."],"n":"With more than two lower-segment caesareans or an atypical uterine scar, the safety of induction is unknown. Vaginal birth is recommended for most women; discuss individual options. Full investigation can identify a possible or probable cause in up to three-quarters; offer cytogenetic testing after written consent.","topic":"https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/care-of-late-intrauterine-fetal-death-and-stillbirth-green-top-guideline-no-55/","source":"RCOG GTG 55, 2nd edition 2024","href":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/1471-0528.17844"},"GTG 13":{"t":"Check immunity, then think day 7: varicella exposure in pregnancy (revision aid)","l":["Check: assess significant exposure and susceptibility promptly.","Day 7: oral aciclovir or valaciclovir is first-choice PEP for susceptible pregnant contacts at any gestation. Start on day 7 after first exposure; if presenting later, a 7-day course can start up to day 14."],"n":"If oral antivirals cannot be used, check varicella antibodies and consult the current UKHSA IVIG pathway and local specialist team. IVIG is an alternative, not the next step after antivirals. The former intramuscular VZIG product was withdrawn in September 2024. Report a new rash promptly.","topic":"https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/chickenpox-in-pregnancy-green-top-guideline-no-13/","source":"UKHSA England varicella/shingles PEP guidance, updated 19 March 2026","href":"https://www.gov.uk/government/publications/post-exposure-prophylaxis-for-chickenpox-and-shingles/guidelines-on-post-exposure-prophylaxis-pep-for-varicella-or-shingles-january-2023"},"NG192":{"t":"Routine plan? Think 39 (revision aid)","l":["Routine planned caesarean birth: at 39+0 weeks or later.","Earlier birth may be needed for a maternal or fetal indication. Do not use this reminder to delay indicated birth."],"n":"NICE: birth by planned caesarean before 39 weeks can increase respiratory problems for the baby.","source":"NICE NG192, recommendation 1.4.1","href":"https://www.nice.org.uk/guidance/ng192/chapter/recommendations#timing-of-planned-caesarean-birth","topic":"https://www.nice.org.uk/guidance/ng192/"}};
var MN={
 'GTG 52':[
  {t:'4 Ts: causes of PPH (for your review)',l:['Tone: uterine atony (the most common cause)','Tissue: retained placenta or membranes','Trauma: genital tract trauma, uterine rupture or inversion','Thrombin: coagulopathy']},
  {t:'PARTUM: who is at risk of PPH (for your review)',l:['Prolonged labour, Polyhydramnios or Previous caesarean','Antepartum haemorrhage','Recent (previous) PPH','Twins','Uterine fibroids','Multiparity']},
  {t:'HAEMOSTASIS: stepwise management of atonic PPH (for your review)',l:['H: Ask for help','A: Assess (vital parameters, blood loss) and resuscitate','E: Establish aetiology, ensure availability of blood, ecbolics','M: Massage the uterus','O: Oxytocin infusion and prostaglandins','S: Shift to theatre: exclude retained products and trauma; bimanual compression','T: Tamponade balloon or uterine packing','A: Apply compression sutures (B-Lynch)','S: Systematic pelvic devascularisation','I: Interventional radiology','S: Subtotal or total hysterectomy']},
  {t:'ACHE: uterotonic cautions (our own mnemonic, for your review)',l:['Asthma: no Carboprost','Hypertension: no Ergometrine']}
 ],
 'GTG 56':[
  {t:'4 Hs and 4 Ts: reversible causes of collapse (for your review)',l:['Hypoxia','Hypovolaemia','Hyper/hypokalaemia and other metabolic causes','Hypothermia','Thrombosis (coronary or pulmonary)','Tension pneumothorax','Tamponade (cardiac)','Toxins'],n:'In pregnancy, also consider eclampsia and intracranial haemorrhage.'},
  {t:'HEPARINS: pregnancy-specific causes of collapse (for your review)',l:['Haemorrhage','Eclampsia','Pulmonary embolism','Amniotic fluid embolism','Regional anaesthetic complications','Infarction (heart attack)','Neurogenic shock','Septic shock']}
 ],
 'GTG 64':[
  {t:'6 Fs: where puerperal fever comes from (for your review)',l:['Fundus: endometritis','Foley (catheter): urine infection','Flap: wound infection','Full breast: mastitis','Femoral vein: DVT','Fumes: chest infection']}
 ],
 'GTG 42':[
  {t:'HELPERR: shoulder dystocia (for your review)',l:['H: Call for Help','E: Evaluate for episiotomy','L: Legs (McRoberts position)','P: Suprapubic Pressure','E: Enter the pelvis (internal manoeuvres)','R: Remove the posterior arm','R: Roll the woman onto all fours'],n:'Widely used, but not in the current RCOG GTG 42 algorithm. Last resorts in GTG 42: Zavanelli manoeuvre with caesarean, or deliberate clavicle fracture. Never pull on the head; never use fundal pressure.'},
  {t:'HMP-PRR: the GTG 42 order (our own mnemonic, for your review)',l:['Help: call the team; ask the mother to stop pushing','McRoberts: thighs to abdomen','Pressure: suprapubic','Pull: deliver the posterior arm','Rotate: internal rotation','Roll: onto all fours']}
 ],
 'GTG 50':[
  {t:'CORD: first actions in cord prolapse (our own mnemonic, for your review)',l:['Call for help','Off-load the cord: lift the presenting part with a vaginal hand; do not handle the cord','Reposition: knee-chest or left lateral, head down','Deliver urgently: usually category 1 caesarean'],n:'If delivery will be delayed, fill the bladder to keep the presenting part lifted.'}
 ],
 'NG229':[
  {t:'DR C BRAVADO: read a CTG (for your review)',l:['Define risk','Contractions','Baseline rate (normal 110-160)','Variability (normal 5-25)','Accelerations','Decelerations','Overall impression']},
  {t:'VEAL CHOP: what the decelerations mean (for your review)',l:['Variable: cord compression','Early: head compression','Accelerations: OK (reassuring)','Late: placental insufficiency']}
 ],
 'NG207':[
  {t:'BISHOP: cervical score before induction (for your review)',l:['Dilatation','Effacement','Station','Consistency','Position'],n:'A score of 6 or less means the cervix is unfavourable: offer ripening.'}
 ],
 'GTG 31':[
  {t:'IUGR: why babies grow small (for your review)',l:['Inherited: chromosomal and genetic','Uterus: placental insufficiency','General: maternal smoking, poor nutrition, illness','Rubella and other congenital infections']}
 ],
 'NG137':[
  {t:'HI, PAPA: complications of multiple pregnancy (for your review)',l:['Hydramnios','IUGR','Preterm labour','Antepartum haemorrhage','Pre-eclampsia','Abortion (early pregnancy loss)']}
 ],
 'CG30':[
  {t:'ACHES: danger signs on the combined pill (for your review)',l:['Abdominal pain','Chest pain','Headache (severe)','Eye problems (blurred vision)','Severe leg pain']},
  {t:'PAINS: IUD warning signs (for your review)',l:['Period that is late','Abdominal cramps','Increased temperature','Noticeable discharge','Spotting']}
 ],
 'NG126':[
  {t:'TAPES: who gets an ectopic (our own mnemonic, for your review)',l:['Tubal surgery or previous ectopic','Age over 35','PID (pelvic infection)','Extra help conceiving (fertility treatment)','Smoking'],n:'About half of ectopics have no risk factor; an IUD in situ also raises risk.'},
  {t:'RIBCAGE: causes of recurrent miscarriage (for your review)',l:['Radiation','Immune: antiphospholipid','Bugs (infection)','Cervical weakness','Anatomical: uterine septum','Genetic: parental translocation','Endocrine']}
 ],
 'GTG 63':[
  {t:'Praevia is Painless; abruPtion is Painful (for your review)',l:['Praevia: painless bright-red bleeding','Abruption: painful bleeding with a tender, hard uterus']}
 ],
 'GTG 27a':[
  {t:'The praevia rule (for your review)',l:['No vaginal examination until ultrasound has excluded praevia']}
 ],
 'GTG 43':[
  {t:'Itch without a rash (our own mnemonic, for your review)',l:['Palms and soles','Worse at night','Think cholestasis: check bile acids']}
 ],
 'NG23':[
  {t:'HAVOC: what menopause brings (for your review)',l:['Hot flushes and night sweats','Atrophy of the vagina','Vaginal dryness (urogenital symptoms)','Osteoporosis','Cardiovascular risk']}
 ],
 'NG257':[
  {t:'Rotterdam: 2 of 3 makes PCOS (for your review)',l:['Oligo- or anovulation','Hyperandrogenism (clinical or on blood tests)','polycystic Ovaries on ultrasound'],n:'Diagnose after excluding other causes such as thyroid disease and high prolactin.'}
 ],
 'NG73':[
  {t:'The 3 Ds of endometriosis (for your review)',l:['Dysmenorrhoea','Dyspareunia','Dyschezia (cyclical pain opening bowels)'],n:'Also cyclical urinary symptoms and infertility.'}
 ],
 'NG88':[
  {t:'PALM-COEIN: causes of abnormal uterine bleeding (for your review)',l:['Polyp','Adenomyosis','Leiomyoma (fibroids)','Malignancy','Coagulopathy','Ovulatory dysfunction','Endometrial','Iatrogenic','Not otherwise classified'],n:'PALM are structural causes; COEIN are non-structural.'}
 ],
 'CG122':[
  {t:'BEAT: ovarian cancer symptoms (for your review)',l:['Bloating that does not come and go','Eating difficulty, feeling full quickly','Abdominal or pelvic pain most days','Toilet changes (urine or bowel)']}
 ],
 'GTG 37a':[
  {t:"Virchow's triad: why clots form (for your review)",l:['Slow flow: stasis (immobility, pregnancy)','Sticky blood: hypercoagulability (pregnancy is itself a risk)','Strained vessel wall: injury, surgery, previous DVT']}
 ],
 'GTG 37b':[
  {t:"Virchow's triad: why clots form (for your review)",l:['Slow flow: stasis (immobility, pregnancy)','Sticky blood: hypercoagulability (pregnancy is itself a risk)','Strained vessel wall: injury, surgery, previous DVT']}
 ],
 'GTG 69':[
  {t:"PUQE: three questions that score nausea and vomiting (for your review)",l:["Hours of nausea in the last 24 hours", "Number of vomiting episodes", "Number of episodes of retching"],n:"Each question scores 1 to 5, total 3 to 15. 6 or less is mild, 7 to 12 moderate, 13 or more severe."},
  {t:"Hyperemesis: the 3 criteria (for your review)",l:["Weight loss of more than 5% of pre-pregnancy weight", "Dehydration (ketonuria)", "Electrolyte imbalance"],n:"With prolonged nausea and vomiting that cannot be explained by another cause."},
  {t:"COA: Wernicke's triad (for your review)",l:["Confusion", "Ophthalmoplegia (nystagmus)", "Ataxia"],n:"Give thiamine to women with prolonged vomiting, and before any glucose-containing fluid."},
  {t:"1-2-3: the antiemetic ladder (our own mnemonic, for your review)",l:["1: antihistamine (cyclizine) or phenothiazine (prochlorperazine, promethazine)", "2: metoclopramide or ondansetron", "3: corticosteroids, for refractory cases only"],n:"Move up a step only if the step before has failed."}
 ],
 'NG3':[
  {t:"5-6 and 7-8: diagnosing gestational diabetes on a 75 g OGTT (our own mnemonic, for your review)",l:["Fasting glucose 5.6 mmol/L or more", "2-hour glucose 7.8 mmol/L or more"],n:"Either value makes the diagnosis."},
  {t:"5.3, 7.8, 6.4: self-monitoring targets (our own mnemonic, for your review)",l:["Fasting: below 5.3 mmol/L", "1 hour after meals: below 7.8 mmol/L", "2 hours after meals (only if 1 hour is not possible): below 6.4 mmol/L"],n:"Read them in time order: fasting, then 1 hour, then 2 hours."},
  {t:"BBEEF: who needs a glucose tolerance test (our own mnemonic, for your review)",l:["Big baby before (4.5 kg or more)", "BMI above 30", "Ethnic origin with a high diabetes prevalence", "Earlier gestational diabetes", "Family history: a first-degree relative with diabetes"]},
  {t:"The rule of 7: where to start treatment (our own mnemonic, for your review)",l:["Fasting glucose 7 or more at diagnosis: start insulin, with or without metformin, straight away", "Fasting glucose below 7: try diet and exercise for 1 to 2 weeks first, then add metformin, then insulin"]}
 ],
 'NG25':[
  {t:"STAMP: before a preterm birth (our own mnemonic, for your review)",l:["Steroids: antenatal corticosteroids", "Tocolysis: nifedipine", "Antibiotics: for ruptured membranes, and GBS prophylaxis in labour per local policy", "Magnesium sulfate: neuroprotection", "Place: in-utero transfer to a unit with the right neonatal care"],n:"Steroids: offer from 24+0 to 33+6 weeks; consider from 34+0 to 35+6; discuss from 22+0 to 23+6. Magnesium sulfate: offer from 24+0 to 29+6; consider from 30+0 to 33+6; discuss from 23+0 to 23+6. Nifedipine (intact membranes): offer from 26+0 to 33+6; consider from 24+0 to 25+6."}
 ],
 'GTG 73':[
  {t:"PPROM: first steps (our own mnemonic, for your review)",l:["Preferably a speculum examination: avoid digital examination", "Prophylactic erythromycin for 10 days (or until labour)", "Reassess for infection: temperature, pulse, CRP, white cell count, fetal heart rate, liquor", "Offer antenatal steroids", "Magnesium sulfate for neuroprotection from 24+0 to 29+6 weeks"],n:"Avoid co-amoxiclav: it is linked with neonatal necrotising enterocolitis."}
 ],
 'GTG 20a':[
  {t:"CRAMMP: do not turn the baby (ECV contraindications, our own mnemonic, for your review)",l:["Caesarean needed anyway (for example major placenta praevia)", "Rhesus isoimmunisation", "APH: bleeding now or within the last week", "Membranes ruptured", "Multiple pregnancy (except after the first twin is born)", "Pathological CTG or fetal monitoring"]},
  {t:"36 for the first, 37 for the rest (for your review)",l:["First baby (nulliparous): ECV may be offered from 36+0 weeks", "Everyone at term: ECV should be offered from 37+0 weeks"]}
 ],
 'GTG 20b':[
  {t:"Frank, Complete, Footling: types of breech (for your review)",l:["Frank: hips flexed, knees extended (legs up in front)", "Complete: hips and knees both flexed (sitting cross-legged)", "Footling: one or both feet below the buttocks"]},
  {t:"Hands off, Lovset, Mauriceau: vaginal breech delivery (for your review)",l:["Hands off the breech until the umbilicus is born", "Lovset: for the arms", "Mauriceau-Smellie-Veit (or forceps): for the head"]}
 ],
 'NG133':[
  {t:"4 g then 1 g an hour: magnesium sulfate regimen (for your review)",l:["Loading dose: 4 g IV by infusion pump over 5 to 10 minutes", "Maintenance: 1 g per hour IV, continued for 24 hours after the last seizure"],n:"Check the dose tool for the exact regimen and for recurrent seizures."},
  {t:"ROR: magnesium toxicity (our own mnemonic, for your review)",l:["Reflexes: loss of patellar reflexes comes first", "Output: low urine output", "Respiration: slow breathing"],n:"Antidote: calcium gluconate 1 g (10 mL of 10%) IV, given slowly. Stop the infusion."}
 ],
 'GTG 29':[
  {t:"A less than half, B bigger than half, C complete: grading anal sphincter tears (for your review)",l:["3a: less than 50% of the external anal sphincter torn", "3b: more than 50% of the external anal sphincter torn", "3c: external and internal anal sphincters both torn"],n:"Grade 4: the anal sphincter complex (external and internal) and the anorectal mucosa are torn."},
  {t:"After repair of a sphincter tear: two drugs, no bulking agent (for your review)",l:["Broad-spectrum antibiotics", "Postoperative laxatives", "No routine bulking agents with the laxatives"]}
 ],
 'GTG 26':[
  {t:"3 pulls and stop (for your review)",l:["Vacuum: a maximum of 3 pulls to bring the head onto the perineum, then up to 3 gentle pulls to ease it out", "Forceps: stop if birth is not imminent after 3 pulls of a correctly applied instrument"]},
  {t:"PAD: why the first two pulls fail (our own mnemonic, for your review)",l:["Position: the fetal head position was wrongly diagnosed", "Application: the instrument is badly placed", "Disproportion: cephalopelvic disproportion"],n:"If there is minimal descent with the first two pulls, an experienced operator re-evaluates and changes approach or stops. A less experienced operator stops and seeks a second opinion."}
 ],
 'GTG 32':[
  {t:"CDM: outpatient treatment of PID (our own mnemonic, for your review)",l:["C: ceftriaxone 1 g IM, single dose", "D: doxycycline 100 mg twice daily for 14 days", "M: metronidazole 400 mg twice daily for 14 days"],n:"From the BASHH 2019 PID guideline. Metronidazole may be stopped in mild or moderate PID if it is not tolerated."}
 ],
 'GTG 22':[
  {t:"72, 28/34 and 250/500: anti-D (our own mnemonic, for your review)",l:["72: give anti-D within 72 hours of a sensitising event or of the birth of an RhD-positive baby (if that is missed, it can still be given up to 10 days after an event)", "28/34: routine prophylaxis for RhD-negative women is one dose at about 28 weeks, or two doses at 28 and 34 weeks", "250/500: minimum dose is 250 IU for events from 12 to 20 weeks, and 500 IU for events after 20 weeks and after birth"],n:"Sensitising events include chorionic villus sampling, amniocentesis, external cephalic version, termination, late miscarriage, antepartum haemorrhage and abdominal trauma. After 20 weeks and after birth, test for fetal-maternal haemorrhage. Doses follow the BSH guideline; check the product for the routine dose."}
 ],
 'GTG 21':[
  {t:"1500, 1000, 5000: hCG numbers in ectopic pregnancy (our own mnemonic, for your review)",l:["1,500: expectant management is an option only for a stable woman with a falling hCG that started below 1,500 iu/l", "1,000: methotrexate works best below 1,000 iu/l (81 to 98% success)", "5,000: methotrexate succeeds in only 38% above 5,000 iu/l"],n:"A single low hCG never excludes ectopic pregnancy."},
  {t:"-ectomy when the other tube is healthy (our own mnemonic, for your review)",l:["Healthy other tube: salpingECTomy (take the tube out)", "After a salpingotomy: follow the hCG, because trophoblast can persist"],n:"Methotrexate is never first-visit treatment unless the diagnosis is absolutely clear and a viable intrauterine pregnancy is excluded."}
 ],
 'EC':[
  {t:"5-5-3: how long each emergency contraception works (our own mnemonic, for your review)",l:["5: copper IUD, up to 5 days after the first unprotected sex (or 5 days after the earliest likely ovulation, whichever is later)", "5: ulipristal, effective up to 120 hours (5 days)", "3: levonorgestrel, licensed to 72 hours (3 days); not effective beyond 96 hours"],n:"The copper IUD is the most effective, and gives ongoing contraception."},
  {t:"UPA waits 5, LNG goes now (our own mnemonic, for your review)",l:["After levonorgestrel: start hormonal contraception straight away, with condoms until it works", "After ulipristal: wait 5 days before starting, with condoms or abstinence meanwhile", "Never take levonorgestrel in the 5 days after ulipristal"]},
  {t:"26 and 70: when levonorgestrel may need a double dose (our own mnemonic, for your review)",l:["BMI over 26 kg/m2, or weight over 70 kg, and ulipristal unsuitable: consider 3 mg levonorgestrel", "Reconsider the copper IUD first"],n:"Enzyme inducers also weaken oral emergency contraception: offer a copper IUD."}
 ],
 'GTG 68':[
  {t:"5 mg and 1 mg: epilepsy drugs and the baby (our own mnemonic, for your review)",l:["Folic acid 5 mg daily, from at least 3 months before conception to at least the end of the first trimester", "Vitamin K 1 mg IM for every baby of a mother on enzyme-inducing antiepileptic drugs"]},
  {t:"Which drug, which defect (for your review)",l:["Valproate: neural tube defects, facial cleft, hypospadias", "Phenytoin and phenobarbital: cardiac malformations", "Phenytoin and carbamazepine: cleft palate"],n:"Valproate also harms long-term neurodevelopment, and its malformation rate is 10.7 per 100 against 2.3 per 100 without epilepsy. This guideline is from 2016: check the current valproate rules."},
  {t:"CLD: contraception that enzyme inducers cannot weaken (our own mnemonic, for your review)",l:["Copper IUD", "LNG-IUS", "DMPA injection"],n:"Enzyme-inducing drugs weaken the pill, patch, ring and implant."},
  {t:"Lorazepam 0.1 mg/kg: a seizure in labour (for your review)",l:["Stop the seizure quickly: a benzodiazepine is first choice", "With IV access: lorazepam 0.1 mg/kg (usually 4 mg), with a further dose after 10 to 20 minutes; diazepam 5 to 10 mg slowly IV is the alternative", "A seizure in the second half of pregnancy that is not clearly epilepsy: treat as eclampsia (magnesium sulphate) until proven otherwise"]}
 ]
};
function mnCss(){if(document.getElementById('glmncss'))return;var s=document.createElement('style');s.id='glmncss';
s.textContent='.mnb{text-decoration:none;position:absolute;top:50%;transform:translateY(-50%);right:10px;display:inline-flex;align-items:center;padding:2px 9px;border-radius:999px;background:#fff;color:#1B6F8A;border:1.5px solid #1B6F8A;font:700 11px/1.4 system-ui,-apple-system,sans-serif;cursor:pointer}.mnb[aria-expanded=true]{background:#1B6F8A;color:#fff}details.sum.hasmn>summary{position:relative;padding-right:100px}'
+'.mnp{margin:0;padding:8px 12px 10px;background:#fff;border-top:1px dashed #d5dde6;font-size:13px;line-height:1.5;color:#1c2733}.mnp[hidden]{display:none}.mnp h4{margin:6px 0 3px;font-size:13px;color:#b42318}.mnp ul{margin:0 0 6px;padding-left:18px}';
document.head.appendChild(s)}
function applyMn(){mnCss();document.querySelectorAll('.card:not([data-mn])').forEach(function(c){var b=c.querySelector('.r .b');if(!b)return;var m=MN[b.textContent.trim()];var x=mnew[b.textContent.trim()];var a=c.querySelector('a.r[href]');if(x&&a&&a.href===x.topic&&/^\/guidelines(?:\/|\/index\.html)?$/.test(location.pathname))m=[x];if(m&&b.textContent.trim()==="GTG 52"&&/^\/guidelines(?:\/|\/index\.html)?$/.test(location.pathname))m=m.filter(function(x){return x.t.indexOf("HAEMOSTASIS: stepwise management of atonic PPH")!==0;});if(m&&b.textContent.trim()==="GTG 69"&&a&&a.href==="https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/the-management-of-nausea-and-vomiting-of-pregnancy-and-hyperemesis-gravidarum-green-top-guideline-no-69/"&&/^\/guidelines(?:\/|\/index\.html)?$/.test(location.pathname))m=m.filter(function(x){return x.t.indexOf("Hyperemesis: the 3 criteria")!==0;});c.setAttribute('data-mn','1');if(!m)return;
 var d=c.querySelector('details.sum');if(!d)return;var sm=d.querySelector('summary');if(!sm)return;d.classList.add('hasmn');
 var p=document.createElement('div');p.className='mnp';p.hidden=true;
 m.forEach(function(x){var h=document.createElement('h4');h.textContent=x.t;p.appendChild(h);var u=document.createElement('ul');x.l.forEach(function(y){var li=document.createElement('li');li.textContent=y;u.appendChild(li)});p.appendChild(u);if(x.n){var q=document.createElement('div');q.style.cssText='font-size:12px;color:#7a8794;margin:0 0 6px';q.textContent=x.n;p.appendChild(q)}if(x.href){var cite=document.createElement('a');cite.href=x.href;cite.target='_blank';cite.rel='noopener noreferrer';cite.textContent=x.source;p.appendChild(cite)}});
 var bt=document.createElement('a');bt.className='mnb';bt.setAttribute('role','button');bt.setAttribute('aria-expanded','false');bt.textContent='Mnemonics';bt.href='#';
 bt.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var o=p.hidden;p.hidden=!o;bt.setAttribute('aria-expanded',o?'true':'false')});
 sm.appendChild(bt);c.insertBefore(p,d)})}
function go(){apply(document);applyMn()}
go();
if(window.MutationObserver){var t=null;new MutationObserver(function(){clearTimeout(t);t=setTimeout(go,50)}).observe(document.body,{childList:true,subtree:true})}
})();
