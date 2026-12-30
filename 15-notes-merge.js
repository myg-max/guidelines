/* MRCOG Part 1 notes: merges overlapping topics into one note each. Runs before 15-notes.js. */
(function(){
var N=window.P1_NOTES,X=window.P1_NOTES_X=window.P1_NOTES_X||{},S=window.P1_SRC=window.P1_SRC||{};
if(!N||window.__p1merged)return;window.__p1merged=1;
function T(t,k){for(var i=0;i<N.length;i++)if(N[i].title===t&&(k==null||k--===0))return N[i]}
function R(n,a,b){if(!n)return;for(var i=0;i<n.pts.length;i++)if(n.pts[i].indexOf(a)>-1){n.pts[i]=n.pts[i].replace(a,b);return}}
function A(n,s){if(n)n.pts.push(s)}
function SRC(n,s){if(n&&n.src.indexOf(s)<0)n.src+='; '+s}
function REN(n,t){if(!n)return;if(X[n.title]){X[t]=X[n.title];delete X[n.title]}n.title=t}
S['BHIVA patient guide: pregnancy and HIV']='https://bhiva.org/wp-content/uploads/2024/10/05_BHIVA_guide_preg_wom_hiv_treatment.pdf';
S['RCOG/BASHH guideline: genital herpes in pregnancy (2024)']='https://www.rcog.org.uk/guidance/browse-all-guidance/other-guidelines-and-reports/management-of-genital-herpes-in-pregnancy';
S['BASHH gonorrhoea guideline 2018']='https://www.bashh.org/resources/14/gonorrhoea_2018/';
S['BASHH chlamydia guideline 2026']='https://www.bashh.org/_userfiles/pages/files/national_guideline_for_the_management_of_infection_chlamydia_trachomatis_2026.pdf';
S['UKHSA: hepatitis B immunoglobulin']='https://www.gov.uk/government/publications/immunoglobulin-when-to-use/hepatitis-b-immunoglobulin-issued-march-2021';
var map={};/* removed or renamed title -> title that now holds it */
function G(old,nw){map[old]=nw}
/* genital tract */
var a=T('Development of the female genital tract');
A(a,'External genitalia: the genital tubercle becomes the clitoris, the urogenital folds the labia minora and the labioscrotal swellings the labia majora.');
A(a,'A transverse vaginal septum comes from failed canalisation or fusion of the vaginal plate.');
G(a.title,'Development of the genital tract');REN(a,'Development of the genital tract');G('Development of the genital tract and fetal circulation','Development of the genital tract');
A(T('Fetal circulation and early development'),'The obliterated umbilical vein becomes the ligamentum teres (round ligament of the liver).');
G('Development of the genital tract and fetal circulation','Development of the genital tract');
/* inheritance */
a=T('Inheritance patterns and chromosomal conditions');
R(a,'Autosomal recessive carriers:','Autosomal recessive (for example cystic fibrosis, sickle cell disease, thalassaemia) carriers:');
R(a,'X-linked recessive: carrier mothers pass the condition to half of their sons.','X-linked recessive (for example Duchenne, haemophilia): carrier mothers pass the condition to half of their sons. Fathers do not pass an X-linked condition to their sons.');
R(a,'Prader-Willi and Angelman are 15q11-q13 deletions, differing by parent of origin (imprinting).','Prader-Willi (paternal copy lost) and Angelman (maternal copy lost) are 15q11-q13 conditions that differ by parent of origin (imprinting). Beckwith-Wiedemann involves 11p15.');
A(a,'Prenatal screening: the combined test at 11+0 to 13+6 weeks uses nuchal translucency, free beta-hCG, PAPP-A and maternal age. NIPT is a screening test, and a high-chance result needs CVS or amniocentesis to confirm.');
SRC(a,'NICE NG201');SRC(a,'RCOG Green-top Guideline No. 8');
G(a.title,'Inheritance, chromosomal conditions and prenatal screening');REN(a,'Inheritance, chromosomal conditions and prenatal screening');G('Inheritance patterns and prenatal screening','Inheritance, chromosomal conditions and prenatal screening');
/* diagnostic accuracy */
a=T('Diagnostic test accuracy');
R(a,'PPV and NPV depend on prevalence:','Likelihood ratios do not change with prevalence. PPV and NPV depend on prevalence:');
A(a,'Treatment effect: ARR = control event rate minus treatment event rate. NNT = 1/ARR. RR = event rate in the treated divided by the control. The odds ratio is used in case-control studies.');
SRC(a,'Kirkwood and Sterne, Essential Medical Statistics');G('Diagnostic test measures',a.title);
/* choosing test */
a=T('Choosing a statistical test',0);
R(a,'(Fisher exact for small counts)','(Fisher exact if expected counts are below 5)');
A(a,'Type I error (alpha) is a false positive and type II error (beta) a false negative. Power = 1 - beta.');
SRC(a,'Kirkwood and Sterne, Essential Medical Statistics');
/* drugs */
a=T('Drugs in pregnancy: key safety points');
A(a,'Methotrexate is a folate antagonist: teratogenic, yet used medically for ectopic pregnancy. For tocolysis, nifedipine is first line (NICE NG25).');
SRC(a,'NICE NG25');G('Drugs in pregnancy: high-yield points',a.title);
/* infections */
a=T('Infections in pregnancy and fetal consequences');
R(a,'fetal varicella syndrome (skin scarring, limb hypoplasia) up to 20 weeks.','fetal varicella syndrome (skin scarring, limb hypoplasia) up to 20 weeks, with a risk of about 0.4% before 12 weeks and about 2% at 13 to 20 weeks.');
R(a,'GBS in the current pregnancy or preterm labour.','GBS in the current pregnancy, preterm labour or fever in labour (38 C or above).');
R(a,'Neonatal herpes risk is highest with primary maternal infection near delivery.','Neonatal herpes risk is highest with primary maternal infection near delivery; planned caesarean is recommended for primary infection in the third trimester, especially within 6 weeks of delivery.');
R(a,'HIV transmission is below 0.5% with a suppressed viral load.','HIV: transmission is below 1% for diagnosed women who receive care, and about 0.1% with an undetectable viral load.');
A(a,'Hepatitis B: babies of HBsAg-positive mothers get the vaccine, plus HBIG if the mother is HBeAg positive or has a high HBV DNA load. Syphilis: benzathine penicillin. Listeria: soft cheese and pate.');
A(a,'Chlamydia: azithromycin (erythromycin is an alternative), no doxycycline, and a test of cure at least 3 weeks after treatment. Gonorrhoea: ceftriaxone 1 g IM.');
SRC(a,'BHIVA patient guide: pregnancy and HIV');SRC(a,'RCOG/BASHH guideline: genital herpes in pregnancy (2024)');SRC(a,'UKHSA: hepatitis B immunoglobulin');SRC(a,'BASHH chlamydia guideline 2026');SRC(a,'BASHH gonorrhoea guideline 2018');
G('Infections in pregnancy: organism, risk, action',a.title);
/* menstrual */
a=T('The menstrual cycle and ovarian hormones');
A(a,'After menopause: low oestradiol and inhibin, high FSH (more than LH). Oestrone from peripheral aromatisation is the main oestrogen.');
A(a,'PCOS (Rotterdam): two of oligo-/anovulation, hyperandrogenism and polycystic ovarian morphology. Letrozole is first-line for ovulation induction in the international guideline.');
SRC(a,'International PCOS guideline 2023');G('Menstrual cycle and the two-cell, two-gonadotrophin model',a.title);
/* maternal adaptation */
a=T('Maternal physiological adaptation to pregnancy');
R(a,'Cardiovascular: cardiac output rises 30% to 50%,','Cardiovascular: cardiac output rises 30% to 50% (from about 5 weeks, stroke volume first, then heart rate),');
R(a,'functional residual capacity falls,','functional residual capacity falls about 20%,');
R(a,'so creatinine and urea fall.','so creatinine (about 45 to 65 micromol/L) and urea fall. Ureteric dilatation (right more than left) raises the risk of pyelonephritis.');
R(a,'Pregnancy is hypercoagulable (','Pregnancy is hypercoagulable and fibrinolysis is reduced (');
A(a,'Reset osmostat: plasma osmolality falls about 10 mOsm/kg and sodium about 5 mmol/L. After 20 weeks the supine uterus compresses the IVC, so use left lateral tilt.');
G('Cardiovascular and haematological changes in pregnancy',a.title);G('Respiratory and renal changes in pregnancy',a.title);
/* two facts the collapsed duplicates held that the survivors lacked (30 Dec 2026) */
R(T('Maternal physiological adaptation to pregnancy'),'respiratory rate is unchanged','respiratory rate, vital capacity and FEV1 are unchanged');
R(T('Infections in pregnancy and fetal consequences'),'Toxoplasmosis: chorioretinitis','Toxoplasmosis (cats and undercooked meat): chorioretinitis');
/* remove merged duplicates */
var rm=[['Cardiovascular and haematological changes in pregnancy'],['Respiratory and renal changes in pregnancy'],['Diagnostic test measures'],['Choosing a statistical test',1],['Inheritance patterns and prenatal screening'],['Drugs in pregnancy: high-yield points'],['Menstrual cycle and the two-cell, two-gonadotrophin model'],['Development of the genital tract and fetal circulation'],['Infections in pregnancy: organism, risk, action']];
for(var i=0;i<rm.length;i++){var k=rm[i][1]==null?0:rm[i][1];for(var j=0;j<N.length;j++)if(N[j].title===rm[i][0]&&k--===0){N.splice(j,1);break}}
/* keep favourites already starred on merged notes */
try{var FK='mrcogP1NotesFavV1',m=JSON.parse(localStorage.getItem(FK)||'{}')||{},ch=0;for(var o in map)if(m[o]&&!m[map[o]]){m[map[o]]=1;ch=1}if(ch)localStorage.setItem(FK,JSON.stringify(m))}catch(e){}
})();
