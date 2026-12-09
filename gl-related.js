/* My Guidelines: "Related tools" buttons under a guideline, linking to the matching tool in the same suite. */
(function(){
var T={
 emerg:['Emergency card','14-obstetric-emergency-algorithms.html'],
 shock:['Shock Index','5-shock-index-blood-loss-calculator.html'],
 dose:['Drug doses','6-obstetric-drug-dose-calculator.html'],
 vte:['VTE risk','2-vte-risk-calculator-pregnancy.html'],
 calc:['Calculators','14-og-calculators.html'],
 ctg:['CTG Trainer','4-ctg-interpretation-trainer.html'],
 growth:['Growth and EDD','12-fetal-growth-edd-calculator.html'],
 parto:['Partograph','3-digital-partograph.html'],
 tests:['Tests by week','7-pregnancy-tests-by-week.html'],
 stage:['Staging','8-gynaecological-cancer-staging.html'],
 ukmec:['UKMEC','20-ukmec-condition-checker.html'],
 drugs:['Drug safety','1-pregnancy-breastfeeding-drug-reference.html']
};
function E(h,l){return ['emerg',l,h]}
var M={
 'GTG 52':[['emerg','PPH','pph'],['shock'],['dose']],
 'GTG 37a':[['vte']],
 'GTG 37b':[['dose'],['vte']],
 'GTG 10a':[['emerg','Eclampsia','eclampsia'],['dose']],
 'GTG 42':[['emerg','Shoulder dystocia','shoulder']],
 'GTG 50':[['emerg','Cord prolapse','cord']],
 'GTG 56':[['emerg','Maternal collapse','collapse']],
 'GTG 64':[['emerg','Sepsis','sepsis']],
 'GTG 21':[['emerg','Ectopic','ectopic']],
 'GTG 20b':[['emerg','Breech','breech']],
 'GTG 27b':[['emerg','Vasa praevia','vasa']],
 'GTG 63':[['shock'],['emerg','APH','aph']],
 'GTG 47':[['shock']],
 'GTG 22':[['calc','Anti-D','antid']],
 'GTG 31':[['growth']],
 'GTG 57':[['ctg']],
 'NG207':[['calc','Bishop','bishop']],
 'NG229':[['ctg'],['emerg','Fetal distress','fetal']],
 'NG235':[['parto'],['calc','Bishop','bishop'],['emerg','Obstructed labour','obstructed'],['emerg','Retained placenta','retained']],
 'NG201':[['calc','EDD','edd'],['tests']],
 'NG133':[['dose']],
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
function css(){if(document.getElementById('glrtcss'))return;var s=document.createElement('style');s.id='glrtcss';
s.textContent='.rt-b{flex:none;align-self:center;display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:40px;min-height:44px;border:0;background:transparent;color:#1B6F8A;cursor:pointer;padding:0 2px;font:700 9px/1 system-ui,-apple-system,sans-serif}'
+'.rt-b svg{width:20px;height:20px;display:block;margin-bottom:2px}.rt-b[aria-expanded=true] svg{color:#fff;background:#1B6F8A;border-radius:5px;padding:2px;box-sizing:content-box;width:16px;height:16px;margin-bottom:1px}'
+'.rt{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin:0;padding:4px 10px 5px;background:#fff;border-top:1px dashed #d5dde6}.rt[hidden]{display:none}'
+'.rt a{display:inline-flex;align-items:center;padding:2px 8px;border:1px solid #1B6F8A;border-radius:999px;background:#fff;color:#1B6F8A;font:700 11px/1.3 system-ui,-apple-system,sans-serif;text-decoration:none}'
+'.rt a:active{background:#e6f2f6}';
document.head.appendChild(s)}
var ICO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/></svg>';
function panel(k){var o=M[k];if(!o)return null;var d=document.createElement('div');d.className='rt';d.hidden=true;
 o.forEach(function(x){var t=T[x[0]];if(!t)return;var a=document.createElement('a');a.href=t[1]+(x[2]?'#'+x[2]:'');a.textContent=x[1]||t[0];d.appendChild(a)});return d}
function apply(root){css();(root||document).querySelectorAll('.card:not([data-rt])').forEach(function(c){
 var b=c.querySelector('.r .b');if(!b)return;var k=b.textContent.trim();
 if(!M[k]){c.setAttribute('data-rt','0');return}
 var w=c.querySelector('.fv-wrap');if(!w)return;
 var p=panel(k);if(!p)return;c.setAttribute('data-rt','1');
 var btn=document.createElement('button');btn.type='button';btn.className='rt-b';btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Related tools');btn.innerHTML=ICO+'Tools';
 btn.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var o=p.hidden;p.hidden=!o;btn.setAttribute('aria-expanded',o?'true':'false')});
 var star=w.querySelector('.fv-star');w.insertBefore(btn,star||null);
 var det=c.querySelector('details.sum')||c.querySelector('.sum');
 if(det)c.insertBefore(p,det);else c.appendChild(p)})}

/* Mnemonics button on the Key points line. Content labelled (for your review) until verified. */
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
  {t:'Sepsis Six: first-hour bundle, UK Sepsis Trust (for your review)',l:['Give oxygen if needed','Take blood cultures','Give IV broad-spectrum antibiotics','Give IV fluids','Check serial lactate','Measure urine output'],n:'Start all six within the first hour of recognising sepsis.'},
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
 ]};
function mnCss(){if(document.getElementById('glmncss'))return;var s=document.createElement('style');s.id='glmncss';
s.textContent='.mnb{text-decoration:none;position:absolute;top:50%;transform:translateY(-50%);right:10px;display:inline-flex;align-items:center;padding:2px 9px;border-radius:999px;background:#fff;color:#1B6F8A;border:1.5px solid #1B6F8A;font:700 11px/1.4 system-ui,-apple-system,sans-serif;cursor:pointer}.mnb[aria-expanded=true]{background:#1B6F8A;color:#fff}details.sum.hasmn>summary{position:relative;padding-right:100px}'
+'.mnp{margin:0;padding:8px 12px 10px;background:#fff;border-top:1px dashed #d5dde6;font-size:13px;line-height:1.5;color:#1c2733}.mnp[hidden]{display:none}.mnp h4{margin:6px 0 3px;font-size:13px;color:#b42318}.mnp ul{margin:0 0 6px;padding-left:18px}';
document.head.appendChild(s)}
function applyMn(){mnCss();document.querySelectorAll('.card:not([data-mn])').forEach(function(c){var b=c.querySelector('.r .b');if(!b)return;var m=MN[b.textContent.trim()];c.setAttribute('data-mn','1');if(!m)return;
 var d=c.querySelector('details.sum');if(!d)return;var sm=d.querySelector('summary');if(!sm)return;d.classList.add('hasmn');
 var p=document.createElement('div');p.className='mnp';p.hidden=true;
 m.forEach(function(x){var h=document.createElement('h4');h.textContent=x.t;p.appendChild(h);var u=document.createElement('ul');x.l.forEach(function(y){var li=document.createElement('li');li.textContent=y;u.appendChild(li)});p.appendChild(u);if(x.n){var q=document.createElement('div');q.style.cssText='font-size:12px;color:#7a8794;margin:0 0 6px';q.textContent=x.n;p.appendChild(q)}});
 var bt=document.createElement('a');bt.className='mnb';bt.setAttribute('role','button');bt.setAttribute('aria-expanded','false');bt.textContent='Mnemonics';bt.href='#';
 bt.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var o=p.hidden;p.hidden=!o;bt.setAttribute('aria-expanded',o?'true':'false')});
 sm.appendChild(bt);c.insertBefore(p,d)})}
function go(){apply(document);applyMn()}
go();
if(window.MutationObserver){var t=null;new MutationObserver(function(){clearTimeout(t);t=setTimeout(go,50)}).observe(document.body,{childList:true,subtree:true})}
})();
