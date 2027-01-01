var SUMS_URL="https://raw.githubusercontent.com/myg-max/guidelines-data/main/sums.json";
var DATA_VER="20270101d"; /* bumped when the payload must be re-fetched past any cache */
var REFRESH_URL="https://raw.githubusercontent.com/myg-max/guidelines-data/main/data.json";
var D=window.DATA,DATE=window.DATA_DATE;
try{var sv=JSON.parse(localStorage.getItem("gl_data")||"null");if(sv&&sv.data&&sv.data.gtg){D=sv.data;DATE=sv.date||DATE;}}catch(e){}
var TABS=[["gtg","Green-top"],["nice","NICE"],["cosrh","CoSRH"],["bashh","BASHH"],["consent","Consent"],["tog","TOG"],["sip","SIPs"],["pil","Leaflets"]];
if(window.ESC25)TABS.splice(2,0,["esc","ESC"]);else if(tab==="esc")tab="gtg";
if(window.HYST||window.LAP)TABS.splice(3,0,["hys","Laparoscopy and Hysteroscopy"]);else if(tab==="hys")tab="gtg";
if((D&&D.fetal)||(window.DATA&&window.DATA.fetal))TABS.splice(4,0,["fetal","Fetal medicine"]);else if(tab==="fetal")tab="gtg";if((D&&D.pcos)||(window.DATA&&window.DATA.pcos))TABS.splice(5,0,["pcos","PCOS and PMOS"]);else if(tab==="pcos")tab="gtg";
var SM=window.SUMS||{};
/* Standalone TOG fetal medicine recap, My Guidelines only. */
var FMTOG={url:"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059",title:"Spotlight on fetal medicine",panel:"<ul class=\"fm-teaching\" data-u=\"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059\"><li><span class=\"hd\">AI SUPPORTS THE SCAN:</span> Check the views yourself. A flag is not a diagnosis.</li><li><span class=\"hd\">GROWTH IS A TRAJECTORY:</span> Read centiles with interval growth, Doppler and maternal risk.</li><li><span class=\"hd\">SCREENING IS NOT DIAGNOSIS:</span> Confirm high-risk cfDNA results. Consider rapid exome with genetics for selected anomalies.</li><li><span class=\"hd\">ASK WHAT MRI WILL ANSWER:</span> Use expert neurosonography first for suspected brain anomalies.</li><li><span class=\"hd\">REFER EARLY WHEN TIMING MATTERS:</span> Primary early CMV, TTTS and selected structural anomalies need specialist review. Fetal treatment has trade-offs.</li></ul>"};
/* TOG reference text only. Preserve source-provided summaries when present. */
var TOG2026KEYS={
 "https://obgyn.onlinelibrary.wiley.com/doi/10.1111/tog.70057": [
  "SOURCE NOTE: Bailie and colleagues, TOG October 2026, DOI 10.1111/tog.70057. Independent teaching cross-checked against ASRM myoma guidance and NICE NG88; NG88 addresses heavy menstrual bleeding, not fertility benefit.",
  "MAP THE CAVITY: Use transvaginal ultrasound to record number, size, location and relationship to the endometrial cavity. Consider targeted cavity assessment if the contour is uncertain, and MRI when complex anatomy needs mapping before intervention.",
  "FIGO TYPE MATTERS: Type 0 is pedunculated inside the cavity, type 1 is less than 50% intramural and type 2 is at least 50% intramural. Type 3 touches the endometrium without distorting the cavity. Do not treat all intramural fibroids as equivalent to a cavity-distorting lesion.",
  "CAVITY DISTORTION: Discuss myomectomy if a cavity-distorting fibroid may contribute to infertility. Hysteroscopic removal of submucosal fibroids can improve clinical pregnancy rates; evidence for live birth and miscarriage outcomes is less certain.",
  "NO DISTORTION: Do not routinely remove asymptomatic, non-cavity-distorting fibroids solely to improve fertility. A subserosal fibroid alone is not a proven fertility indication for surgery; symptoms and limited access for egg retrieval are separate considerations.",
  "FERTILITY FIT: Review age, ovarian reserve, ovulation, tubal factors and semen results before attributing infertility to a fibroid. Balance a clear surgical objective against risks and the time it may take away from fertility treatment.",
  "CHOOSE THE ROUTE: Consider hysteroscopy for suitable submucosal lesions; deep or multiple lesions may need a staged procedure or a different route. Explain bleeding, adhesions, recurrence and any implications of a uterine scar for a future pregnancy.",
  "BLEEDING AND ANAEMIA: Assess and treat anaemia before surgery; choose bleeding treatment around current pregnancy plans. Do not present uterine artery embolisation or ablation as fertility-equivalent to myomectomy; counselling should cover limited pregnancy evidence."
 ],
 "https://obgyn.onlinelibrary.wiley.com/doi/10.1111/tog.70054": [
  "SOURCE NOTE: TOG October 2026, DOI 10.1111/tog.70054. Independent teaching based on the published article abstract, NICE NG73, the 2024 SRU consensus and the international imaging consensus.",
  "FIRST SCAN: Offer transvaginal ultrasound in suspected endometriosis, even if the examination is normal. Consider a transabdominal pelvic scan when transvaginal ultrasound is declined or unsuitable.",
  "DYNAMIC ASSESSMENT: Where staff are trained, assess ovarian position and mobility and use the sliding sign to assess posterior mobility. An absent sliding sign suggests adhesions or posterior cul-de-sac obliteration; it is not a stand-alone diagnosis.",
  "DISEASE MAPPING: Record endometriomas and signs of deep disease by site. Look for involvement of the bowel, bladder or ureter; tell the specialist team which areas were not assessed or not adequately seen.",
  "NORMAL SCAN LIMITS: A normal ultrasound does not exclude endometriosis. Superficial disease may not be visible; do not rule it out after a normal examination or scan. Use symptoms and their impact to guide further assessment and referral.",
  "SPECIALIST IMAGING: Use specialist transvaginal ultrasound or pelvic MRI to assess suspected deep endometriosis and map its extent. NICE advises that these scans be planned and interpreted by someone with specialist gynaecological imaging expertise.",
  "REFERRAL: Refer suspected or confirmed endometrioma, deep endometriosis or disease outside the pelvis to an endometriosis specialist service. Consider laparoscopy if clinically appropriate even when ultrasound or MRI is normal."
 ],
 "https://obgyn.onlinelibrary.wiley.com/doi/10.1111/tog.70055": [
  "SOURCE NOTE: Lim and Latthe, TOG October 2026, DOI 10.1111/tog.70055. Independent teaching based on the published abstract, ASRM amenorrhoea guidance, the Endocrine Society FHA guideline and the international adolescent PCOS guideline.",
  "WHEN TO ASSESS: Investigate no menarche by age 15 years with otherwise normal development, or absent breast development by age 13 years. Investigate secondary amenorrhoea after over 3 months of previously regular cycles or 6 months of previously irregular cycles; do not wait when red flags are present.",
  "PREGNANCY AND SAFETY: Exclude pregnancy when possible and clinically relevant. Pain or bleeding with a positive test needs assessment for ectopic pregnancy. Cyclic pain without bleeding raises concern for genital outflow obstruction.",
  "FIRST VISIT: Offer a confidential, age-appropriate history. Ask about puberty, periods, weight change, nutrition, exercise, stress, medication, galactorrhoea and androgen symptoms; tailor the examination to consent and clinical need.",
  "INITIAL TESTS: After pregnancy testing, common first tests are TSH, prolactin and FSH; interpret estradiol with gonadotropins and pubertal stage. Use pelvic ultrasound when uterine anatomy or outflow obstruction is in question; assess androgens when clinically indicated.",
  "ENERGY DEFICIT: Functional hypothalamic amenorrhoea is a diagnosis of exclusion. Correct low energy availability with nutrition, exercise adjustment and psychological support as needed. Severe bradycardia, hypotension, orthostasis or electrolyte disturbance warrants urgent assessment.",
  "ADOLESCENT PCOS: Diagnose only when menstrual irregularity is abnormal for years since menarche and clinical or biochemical hyperandrogenism is present, after excluding mimics. Do not use ovarian morphology on ultrasound or AMH to diagnose PCOS in adolescents.",
  "LOW OESTROGEN: Persistent amenorrhoea with elevated FSH and low estradiol warrants specialist assessment for ovarian insufficiency. Consider bone health, pubertal development and fertility counselling rather than treating the absent bleed alone."
 ],
 "https://obgyn.onlinelibrary.wiley.com/doi/10.1111/tog.70060": [
  "SOURCE NOTE: Bruce, TOG October 2026, DOI 10.1111/tog.70060. Independent teaching from the IMS living recommendations and NICE NG23; UK practice points are identified below.",
  "CLINICAL DIAGNOSIS: In otherwise healthy people aged 45 years or older with typical symptoms, diagnose perimenopause or menopause clinically rather than ordering routine hormone tests. Consider FSH at ages 40 to 45 with symptoms and cycle change, or under 40 when menopause is suspected.",
  "START WITH THE GOAL: Offer HRT for bothersome vasomotor symptoms when suitable. Individualise timing, regimen, route and duration. IMS describes a generally favourable balance for appropriate women starting before age 60 years or within 10 years of menopause; this is not a universal eligibility or stopping rule.",
  "PROTECT THE ENDOMETRIUM: Offer combined HRT if the uterus is present and oestrogen-only HRT after total hysterectomy, unless individual circumstances require specialist advice. Consider transdermal rather than oral HRT when venous thromboembolism risk is increased.",
  "GENITOURINARY SYMPTOMS: Offer vaginal oestrogen when appropriate; moisturisers and lubricants can be used with it or as alternatives. Use the NICE breast cancer pathway for people with a personal history of breast cancer, including specialist discussion for aromatase inhibitor users.",
  "NOT FOR PREVENTION: Do not offer HRT for primary or secondary prevention of cardiovascular disease or for dementia prevention. Discuss bone health, physical activity, and relevant cardiovascular risks as separate parts of menopause care.",
  "REVIEW AND BLEEDING: Review treatment at 3 months and annually thereafter, or sooner for problems. Explain expected bleeding when starting or changing systemic HRT and when to seek review. Assess unscheduled bleeding against the current UK pathway instead of assuming it is benign."
 ],
 "https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059": [
  "SOURCE NOTE: Spotlight on fetal medicine, TOG October 2026, DOI 10.1111/tog.70059. Revision of the existing My Guidelines Key points.",
  "AI SUPPORTS THE SCAN: Check the views yourself. A flag is not a diagnosis.",
  "GROWTH IS A TRAJECTORY: Read centiles with interval growth, Doppler and maternal risk.",
  "SCREENING IS NOT DIAGNOSIS: Confirm high-risk cfDNA results. Consider rapid exome with genetics for selected anomalies.",
  "ASK WHAT MRI WILL ANSWER: Use expert neurosonography first for suspected brain anomalies.",
  "REFER EARLY WHEN TIMING MATTERS: Primary early CMV, TTTS and selected structural anomalies need specialist review. Fetal treatment has trade-offs."
 ]
};
Object.keys(TOG2026KEYS).forEach(function(u){if(!SM[u])SM[u]=TOG2026KEYS[u]});


// RCOG SIP 58 second edition: preserve the current catalogue entry and replace only the known website-only summary.
var SIP58_REVIEW={"url":"https://www.rcog.org.uk/guidance/browse-all-guidance/scientific-impact-papers/diagnostic-biomarkers-for-predicting-adverse-early-pregnancy-outcomes-scientific-impact-paper-no-58/","full":"https://obgyn.onlinelibrary.wiley.com/doi/10.1111/1471-0528.70338","nice":"https://www.nice.org.uk/guidance/ng126/chapter/diagnosis-of-viable-intrauterine-pregnancy-and-of-tubal-ectopic-pregnancy","points":["SOURCE NOTE: RCOG Scientific Impact Paper No. 58, 2026 Second Edition. This is an evidence review, not a Green-top Guideline. BJOG first published it online on 22 November 2026; RCOG last reviewed its page on 25 November 2026.","ULTRASOUND FIRST: Transvaginal ultrasound is the test of choice for assessing pregnancy location and development. A pregnancy of unknown location (PUL) means a positive pregnancy test without an intrauterine or ectopic pregnancy identified on transvaginal ultrasound. (BJOG §1)","ONE hCG RESULT: Do not use a single serum hCG value, or a discriminatory threshold, to determine location or diagnose viability. A viable intrauterine pregnancy may not yet be visible despite a high hCG. (BJOG §2.1 and §5)","SERIAL hCG: Use the trend to plan PUL follow-up, not to diagnose or exclude ectopic pregnancy. Ectopic pregnancies can show rises or falls that look like other outcomes. Serial hCG is also used to monitor resolution of ectopic or molar pregnancy when clinically indicated. (BJOG §2 and §5)","PROGESTERONE: The paper reviews studied algorithms that use serum progesterone to identify lower-risk PUL. Do not use it alone to determine pregnancy location or diagnose pregnancy failure. Proposed thresholds are not in UK national guidance. Do not use serum progesterone to guide PUL triage when the patient is taking progesterone supplementation. (BJOG §3 and §5)","OTHER BIOMARKERS: None covered in the paper has shown sufficient prospective clinical accuracy to replace current tests for location or viability. Research findings are not routine care recommendations. (BJOG §4 and §5)"]};
function sip58Legacy(a){return Array.isArray(a)&&typeof a[0]==='string'&&a[0].indexOf('The full Scientific Impact Paper (PDF) was not read')>=0}
function sip58Edition(i){return i.k==='sip'&&i.b==='SIP 58'&&i.s==='2026 Second Edition'&&i.u===SIP58_REVIEW.url}
function sip58Links(){return '<p class="sip58-refs"><a href="'+esc(SIP58_REVIEW.full)+'" target="_blank" rel="noopener noreferrer">Full second edition on BJOG ↗</a> · <a href="'+esc(SIP58_REVIEW.nice)+'" target="_blank" rel="noopener noreferrer">NICE NG126 ↗</a></p>'}
if(!SM[SIP58_REVIEW.url]||sip58Legacy(SM[SIP58_REVIEW.url]))SM[SIP58_REVIEW.url]=SIP58_REVIEW.points.slice();

/* Two reviewed GLP-1 cards: use these rows for bundled, saved and refreshed data. */
var GLP14CARDS={"https://www.cosrh.org/Common/Uploaded%20files/documents/Patient-information-GLP-1-agonists-and-contraception.pdf":["About this leaflet: The February 2025 FSRH patient leaflet covers the medicines available when it was written. It does not cover Foundayo (orforglipron). The UK update below draws on newer MHRA guidance and the individual medicine information.","If you take the pill and use Mounjaro (tirzepatide): The MHRA advises adding condoms for four weeks after starting and four weeks after each dose increase, or switching to a non-oral method such as the coil or implant. The 2025 leaflet gives the same four-week advice when switching from another GLP-1 medicine to tirzepatide. Ask a clinician or pharmacist when a new method starts protecting you.","If you take the pill and use Foundayo (orforglipron): Follow the product-specific UK instructions: add condoms or switch to a non-oral contraceptive method for 30 days after starting and 30 days after each dose increase. The MHRA's general patient guide says four weeks; Foundayo's own leaflet and prescribing information specify 30 days.","Other medicines and missed pills: The 2025 leaflet did not recommend extra protection solely because of semaglutide, dulaglutide, liraglutide, exenatide or lixisenatide. Vomiting soon after taking the pill or severe diarrhoea lasting more than 24 hours can still reduce protection. Follow your own pill's missed-pill instructions and ask a pharmacist or clinician if symptoms continue.","Emergency contraception: Seek advice promptly and tell the clinician which GLP-1 medicine you take. It is not known whether these medicines affect emergency contraceptive pills. The copper coil is the most effective emergency method when suitable.","Pregnancy: Use effective contraception if you could become pregnant. These medicines should not be used in pregnancy. If you think you might be pregnant, contact a healthcare professional straight away. If you are planning pregnancy, agree with your prescriber when to stop the medicine and how long to wait before trying."],"https://www.cosrh.org/Common/Uploaded%20files/documents/CEU-statement-GLP-1-agonists-and-contraception.pdf":["Scope: The FSRH Clinical Effectiveness Unit statement, published by CoSRH in February 2025, reviewed six medicines and did not assess orforglipron. The November 2026 UK update below is separate. Evidence on oral contraceptive interactions in the original statement was largely pharmacokinetic, not based on contraceptive failure rates.","Tirzepatide (Mounjaro): The MHRA's patient guidance advises oral contraceptive users to add a barrier method for four weeks after initiation and four weeks after each dose escalation, or switch to a non-oral method. The Mounjaro UK SmPC specifically flags possible reduced efficacy in people with overweight or obesity. Check when a replacement method becomes effective.","Orforglipron (Foundayo): The UK SmPC (sections 4.5\u20134.6) and patient leaflet advise oral hormonal contraceptive users to switch to a non-oral method or add a barrier method for 30 days after initiation and for 30 days after each dose escalation. The MHRA general page summarises this as four weeks; use the 30-day product-specific interval for Foundayo.","Other agents reviewed in 2025: FSRH did not recommend extra barrier protection solely because of semaglutide, dulaglutide, exenatide, lixisenatide or liraglutide. Check individual product instructions for oral medicine timing; the 2025 statement notes that the contraceptive pill should be taken at least one hour before exenatide injection. Vomiting soon after pill-taking or severe diarrhoea for more than 24 hours can affect protection: follow the specific pill's missed-pill guidance and consider a non-oral method if symptoms persist.","Emergency contraception: There is no direct evidence on whether GLP-1 medicines affect oral emergency contraception. Offer the copper IUD when appropriate and use current emergency contraception guidance for oral options.","Preconception: Advise effective contraception during treatment and review the product-specific washout before trying to conceive. The current MHRA patient guide lists at least two months for semaglutide, at least one month for tirzepatide and at least three weeks for orforglipron; the Foundayo UK SmPC also specifies at least three weeks. The 2025 statement lists 12 weeks for exenatide; check the current formulation's product information. If pregnancy occurs or is suspected, arrange prompt prescriber review."]};
var GLP14REFS={"https://www.cosrh.org/Common/Uploaded%20files/documents/Patient-information-GLP-1-agonists-and-contraception.pdf":[["February 2025 patient leaflet","https://www.cosrh.org/Common/Uploaded%20files/documents/Patient-information-GLP-1-agonists-and-contraception.pdf"],["MHRA patient guidance (updated 23 November 2026)","https://www.gov.uk/government/publications/glp-1-medicines-for-weight-loss-and-diabetes-what-you-need-to-know/glp-1-medicines-for-weight-loss-and-diabetes-what-you-need-to-know"],["Foundayo UK patient leaflet","https://www.medicines.org.uk/emc/product/102531/pil"]],"https://www.cosrh.org/Common/Uploaded%20files/documents/CEU-statement-GLP-1-agonists-and-contraception.pdf":[["February 2025 FSRH statement (PDF)","https://www.cosrh.org/Common/Uploaded%20files/documents/CEU-statement-GLP-1-agonists-and-contraception.pdf"],["MHRA patient guidance (updated 23 November 2026)","https://www.gov.uk/government/publications/glp-1-medicines-for-weight-loss-and-diabetes-what-you-need-to-know/glp-1-medicines-for-weight-loss-and-diabetes-what-you-need-to-know"],["Mounjaro UK prescribing information","https://www.medicines.org.uk/emc/product/15482/smpc"],["Foundayo UK prescribing information (emc 19 November 2026)","https://www.medicines.org.uk/emc/product/102532/smpc"]]};
var GLP14FOUNDAYO=["If you take the pill and use Foundayo (orforglipron): Follow the product-specific UK instructions: add condoms or switch to a non-oral contraceptive method for 30 days after starting and 30 days after each dose increase. The MHRA's general patient guide says four weeks; Foundayo's own leaflet and prescribing information specify 30 days.","Orforglipron (Foundayo): The UK SmPC (sections 4.5\u20134.6) and patient leaflet advise oral hormonal contraceptive users to switch to a non-oral method or add a barrier method for 30 days after initiation and for 30 days after each dose escalation. The MHRA general page summarises this as four weeks; use the 30-day product-specific interval for Foundayo."];
function fixGlp14(sums){Object.keys(GLP14CARDS).forEach(function(u){sums[u]=GLP14CARDS[u].slice()})}
fixGlp14(SM);

var MHRA26PREFIX="MHRA SAFETY UPDATE (7 DECEMBER 2026): ", MHRA26URL="https://www.gov.uk/drug-safety-update/progestogen-containing-medicines-be-aware-of-a-small-increased-risk-of-meningioma-with-certain-products";
var GLP26PREFIX="MHRA GLP-1 UPDATE (23 NOVEMBER 2026): ", GLP26URL="https://www.gov.uk/government/publications/glp-1-medicines-for-weight-loss-and-diabetes-what-you-need-to-know/glp-1-medicines-for-weight-loss-and-diabetes-what-you-need-to-know";
var PP26PREFIX="COSRH EC UPDATE (APRIL 2026): ", PP26URL="https://cosrh.org/Common/Uploaded%20files/documents/fsrh-guideline-emergency-contraception03dec2020-amendedjuly2023-11jul.pdf";
var PAS26URL="https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/placenta-praevia-and-placenta-accreta-diagnosis-and-management-green-top-guideline-no-27a/", PAS26PREFIX="RCOG GTG 27A UPDATE (JUNE 2026): ";
var VTE26URL="https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/reducing-the-risk-of-thrombosis-and-embolism-during-pregnancy-and-the-puerperium-green-top-guideline-no-37a/", VTE26PDF="https://www.rcog.org.uk/media/bzkdicre/position-statement-gtg37a-final-version.pdf", VTE26PREFIX="RCOG GTG 37A INTERIM UPDATE (SEPTEMBER 2026): ";
var FGR26URL="https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/small-for-gestational-age-fetus-and-a-growth-restricted-fetus-investigation-and-care-green-top-guideline-no-31/", FGR26NEWS="https://www.rcog.org.uk/news/rcog-the-investigation-and-management-of-the-small-for-gestational-age-fetus-green-top-guideline-update/", FGR26PREFIX="RCOG GTG 31 UPDATE (JULY 2026): ";
var PPH52URL="https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/prevention-and-management-of-postpartum-haemorrhage-green-top-guideline-no-52/", PPHWHOURl="https://www.who.int/publications/i/item/9789240115637", PPHNICEURL="https://www.nice.org.uk/guidance/ng235/resources/intrapartum-care-pdf-66143897812933", PPHWHOPREFIX="WHO POSTPARTUM HAEMORRHAGE GUIDANCE (2025): ", PPHNICEPREFIX="NICE NG235 POSTPARTUM HAEMORRHAGE GUIDANCE: ";
var SEPS64URL="https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/identification-and-management-of-maternal-sepsis-during-and-following-pregnancy-green-top-guideline-no-64/", SEPS64NICE="https://www.nice.org.uk/guidance/ng255/chapter/Managing-suspected-sepsis", SEPS64PREFIX="NICE NG255 MATERNAL SEPSIS SAFETY NOTE: ";
var TOGHGURL="https://obgyn.onlinelibrary.wiley.com/doi/10.1111/tog.12574", TOGHGOLD="HYPEREMESIS: affects 0.3 to 1.0% of pregnancies; definition includes weight loss over 5% of pre-pregnancy weight, electrolyte imbalance and ketonuria. 2016 Cochrane review: fewer women needed extra antiemetics versus placebo; no difference versus metoclopramide; no effect on preterm birth, stillbirth, miscarriage or neonatal death. Reasonable as a complementary option with low-quality evidence.", TOGHGNOTE="RCOG GTG 69 UPDATE: For diagnosis and severity assessment of hyperemesis gravidarum, use current RCOG guidance, not the older criteria in this summary. Ketonuria does not indicate dehydration and should not be used to assess severity.", TOGHGPREFIX="RCOG GTG 69 UPDATE: ";
function fixTogHgSummary(sums){if(!/^\/guidelines(?:\/|\/index\.html)?$/.test(location.pathname))return;var a=sums[TOGHGURL];if(!Array.isArray(a))return;var i=a.indexOf(TOGHGOLD);if(i!==-1)a[i]=TOGHGNOTE;}
function safetyUpdate(x){
 if(x===TOGHGNOTE)return {p:TOGHGPREFIX,u:"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/1471-0528.17739",t:"RCOG Green-top Guideline No. 69: hyperemesis"};
 if(GLP14FOUNDAYO.indexOf(x)>=0)return {p:"",u:"https://www.medicines.org.uk/emc/product/102532/smpc",t:"Foundayo: UK product-specific contraception advice",hideInline:true};
 if(x.indexOf(SEPS64PREFIX)===0)return {p:SEPS64PREFIX,u:SEPS64NICE,t:"NICE NG255: managing suspected maternal sepsis"};
 if(x.indexOf(PPHWHOPREFIX)===0)return {p:PPHWHOPREFIX,u:PPHWHOURl,t:"WHO consolidated postpartum haemorrhage guidance, 2025"};
 if(x.indexOf(PPHNICEPREFIX)===0)return {p:PPHNICEPREFIX,u:PPHNICEURL,t:"NICE NG235, recommendation 1.10.35"};
 if(x.indexOf(FGR26PREFIX)===0)return {p:FGR26PREFIX,u:FGR26NEWS,t:"RCOG growth-chart update, July 2026"};
 if(x.indexOf(VTE26PREFIX)===0)return {p:VTE26PREFIX,u:VTE26PDF,t:"Current RCOG interim guidance, September 2026"};
 if(x.indexOf(PAS26PREFIX)===0)return {p:PAS26PREFIX,u:PAS26URL,t:"Current RCOG guideline, June 2026"};
 if(x.indexOf(MHRA26PREFIX)===0)return {p:MHRA26PREFIX,u:MHRA26URL,t:"MHRA safety update, 7 December 2026"};
 if(x.indexOf(GLP26PREFIX)===0)return {p:GLP26PREFIX,u:GLP26URL,t:"MHRA GLP-1 update, 23 November 2026"};
 if(x.indexOf(PP26PREFIX)===0)return {p:PP26PREFIX,u:PP26URL,t:"CoSRH emergency contraception update, April 2026"};
 return null;
}
var MHRA26NOTES={};
Object.keys(SM).forEach(function(u){var a=SM[u],n=Array.isArray(a)&&a.find(safetyUpdate);if(n)MHRA26NOTES[u]=n});
fixTogHgSummary(SM);
function mergeSums(sums){fixGlp14(sums);fixTogHgSummary(sums);for(var u in sums){
 var a=sums[u],n=MHRA26NOTES[u];if(u===SIP58_REVIEW.url&&sip58Legacy(a))continue;if(n&&Array.isArray(a)&&!a.some(safetyUpdate)){
  // Do not reintroduce the superseded clinical advice from an older cached copy.
  if((n.indexOf(GLP26PREFIX)===0||n.indexOf(PP26PREFIX)===0)&&SM[u].some(safetyUpdate))continue;
  a=a.concat(n);
 }SM[u]=a;
}}
function fixGtg34Summary(sums){var b=sums["https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/ovarian-cysts-in-postmenopausal-women-green-top-guideline-no-34/"];if(!Array.isArray(b))return;var j=b.indexOf("SURGERY WHEN INDICATED: the standard is oophorectomy (usually bilateral with hysterectomy in postmenopausal women having surgery), by laparoscopy where feasible; tissue diagnosis guides any onward oncology pathway.");if(j!==-1)b[j]="SURGERY WHEN INDICATED: women at low risk of malignancy (RMI I below 200) may be suitable for laparoscopy. Laparoscopic management should comprise bilateral salpingo-oophorectomy rather than cystectomy; discuss removal of both ovaries with the woman. Counsel before surgery that evidence of malignancy requires full staging laparotomy.";var i=b.findIndex(function(x){return /^CONSERVATIVE MANAGEMENT \(updated December 2025\):/.test(x)});if(i!==-1)b.splice.apply(b,[i,1].concat(["NO ROUTINE FOLLOW-UP: asymptomatic, simple, unilateral, unilocular cysts of 3 cm or less need no routine follow-up (December 2025 amendment).", "CONSERVATIVE MANAGEMENT: asymptomatic, simple, unilateral, unilocular cyst, >3 to ≤5 cm, normal CA125 and RMI I below 200: consider observation; repeat CA125 and TVS ± TAS at 4–6 months.", "DISCHARGE AFTER 1 YEAR: consider discharge if the cyst is unchanged or smaller and CA125 remains normal, taking account of the woman's wishes and surgical fitness.", "SIMPLE CYST ON TVS: round or oval, thin or imperceptible wall, posterior acoustic enhancement, anechoic fluid and no septations or nodules (section 4.4.1)."]));}
try{var ss=JSON.parse(localStorage.getItem("gl_sums")||"null");if(ss&&ss.sums){for(var _k in ss.sums){if(!(_k in SM))SM[_k]=ss.sums[_k]}}}catch(e){}
fixGtg34Summary(SM);
function fixGtg57Summary(sums){var b=sums["https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/reduced-fetal-movements-green-top-guideline-no-57/"];if(!Array.isArray(b))return;var pairs=[["ultrasound after 28+0 weeks in defined situations [B]", "after 28+0 weeks consider ultrasound for persistent RFM despite normal CTG or extra FGR/stillbirth risks, checking for a scan in the prior 2 weeks [B]"], ["after 28+0 weeks, scan if the perception of RFM persists despite a normal CTG, if there are additional risk factors for FGR or stillbirth, and if no scan in the previous 2 weeks.", "after 28+0 weeks, consider a scan for RFM despite normal CTG or extra FGR/stillbirth risk, if no scan in the prior 2 weeks. No recent scan is not, by itself, an indication."]];for(var i=0;i<b.length;i++)if(typeof b[i]==="string")for(var j=0;j<pairs.length;j++)b[i]=b[i].replace(pairs[j][0],pairs[j][1]);}
fixGtg57Summary(SM);
function redirectGtg27a(sums){sums[PAS26URL]=["SOURCE NOTE: RCOG Green-top Guideline No. 27a, Placenta Praevia and Placenta Accreta Spectrum: Diagnosis and Management, fifth edition, June 2026.",PAS26PREFIX+"The in-app summary, timing table, pathway and recording are under review. Use the current RCOG guideline. For high-probability placenta accreta spectrum, plan the timing of birth with the specialist multidisciplinary team; the published summary and detailed recommendation give different windows."];}
redirectGtg27a(SM);
function redirectGtg37a(sums){sums[VTE26URL]=["SOURCE NOTE: RCOG Green-top Guideline No. 37a (2015), with interim amendments in the September 2026 position statement pending a full update.", "RCOG GTG 37A INTERIM UPDATE (SEPTEMBER 2026): Use the current position statement for risk scoring and LMWH dosing. The old in-app table, pathway and recording are under review. Follow the NHS England Maternal Care Bundle for the first trimester, miscarriage or termination, and for dosing before the first midwife booking appointment. From booking onwards use the amended RCOG Appendix I and Table 1.", "BOOKING BMI 50 KG/M² OR MORE: Offer LMWH thromboprophylaxis during pregnancy and for six weeks postpartum. This is not the older 10-day rule.", "HOSPITAL ADMISSION WITH PROLONGED IMMOBILITY: For hyperemesis or another transient cause of prolonged immobility requiring admission, continue LMWH through the increased-risk period and for one further week after the factor resolves. Assess bleeding risk and refer to the statement and local protocol."];}
redirectGtg37a(SM);
function addGtg31Update(sums){var r=sums[FGR26URL];if(Array.isArray(r)&&!r.some(function(t){return typeof t==="string"&&t.indexOf(FGR26PREFIX)===0}))r.splice(1,0,FGR26PREFIX+"In England, NHS maternity units were asked to stop using INTERGROWTH-21st estimated fetal weight charts. RCOG recognizes Hadlock, WHO, FMF and GROW without endorsing one over the others. Check local chart policy.");}
addGtg31Update(SM);
var NG257URL="https://www.nice.org.uk/guidance/ng257/",NG257TOG26=["TOG 2026 REVIEW UPDATE - UNEXPLAINED INFERTILITY (Raperport et al, 'Unexplained infertility: an update', TOG 2026;28:100-108, doi 10.1111/tog.70037): unexplained infertility accounts for up to 30% of infertility. ESHRE 2023 defines it as no conception after at least 12 months of regular unprotected intercourse, with apparently normal ovarian function, fallopian tubes, uterus, cervix and pelvis, female age 40 or under, adequate coital frequency, and normal testicular function, genito-urinary anatomy and ejaculate.", "Proposed causes (TOG 2026): reduced oocyte quality (age over 37 proposed as an independent diagnostic criterion), subtle male factors such as sperm function defects and DNA fragmentation not captured by routine analysis, subclinical endometriosis (25% of stage 1-2 disease is asymptomatic), ovulatory PCOS with insulin resistance, reduced endometrial receptivity and obesity. Newer hypotheses: coeliac disease (a 6-fold increased risk in unexplained infertility), collapsing zona pellucida, imbalanced adaptive immunity, altered uterine peristalsis and psychological barriers.", "Workup before the diagnosis (TOG 2026, ESHRE minimum standard): confirm ovulation (regular cycles usually sufficient; mid-luteal progesterone, UK cut-off 30 nmol/L on day 21 of a 28-day cycle or 7 days after an LH surge; basal body temperature and endometrial biopsy not recommended), semen analysis to WHO 2021 standards, repeated if abnormal (no routine sperm DNA fragmentation testing), tubal patency (HyCoSy comparable to laparoscopy and superior to HSG for tubal blockage; laparoscopy first-line only when pelvic pathology is suspected) and uterine cavity assessment (3D ultrasound is the gold standard; exclude submucosal fibroids).", "Prognosis and treatment (TOG 2026): the Hunault model (female age, duration and type of subfertility, sperm motility, referral status, post-coital test) predicts natural conception over the next year and helps guide expectant management vs IUI vs IVF; average spontaneous chances are about 2% to 4% per cycle, or 15% in a year. Cochrane evidence: no overall IUI benefit without unacceptably high multiple birth rates, but in couples with a poor natural-conception prognosis stimulated IUI probably improves livebirth (OR 4.48) and so does IVF (OR 4.99), with no clear difference between them. IVF beat stimulated IUI overall (RR 1.53) but not in women under 38 (RR 1.01); the benefit was significant over 38 (RR 2.15). Evidence does not support IVF first-line for all.", "NICE vs ESHRE on IUI (TOG 2026): the review notes NICE guidance did not accept IUI for unexplained infertility and referred couples for IVF after 2 years, while ESHRE 2023 supports ovarian-stimulation IUI as first-line. NG257 (above) now advises, after 2 years, discussing and either considering up to 4 cycles of IUI with gonadotrophin stimulation or offering IVF."];
function addNg257Tog26(sums){var r=sums[NG257URL];if(!Array.isArray(r)||r.some(function(t){return typeof t==="string"&&t.indexOf("TOG 2026 REVIEW UPDATE")===0}))return;var i=r.findIndex(function(t){return typeof t==="string"&&t.indexOf("Unexplained infertility:")===0});if(i<0)i=r.length-1;r.splice.apply(r,[i+1,0].concat(NG257TOG26));}
addNg257Tog26(SM);
function redirectGtg52(sums){sums[PPH52URL]=["SOURCE NOTE: RCOG Green-top Guideline No. 52, second edition (2016/2017). RCOG is developing replacement guidance (52a and 52b).", "NICE NG235 POSTPARTUM HAEMORRHAGE GUIDANCE: For UK intrapartum care, see recommendation 1.10.35 for treatment of continuing postpartum haemorrhage.", "WHO POSTPARTUM HAEMORRHAGE GUIDANCE (2025): The in-app recording, treatment summary and pathways are under review. Use current WHO guidance and your local emergency protocol; the older RCOG text predates the WOMAN trial. WHO recommends early tranexamic acid as part of first-response treatment, within 3 hours of birth. Do not use the old trauma infusion schedule for postpartum haemorrhage."];}
redirectGtg52(SM);
function redirectGtg64(sums){sums[SEPS64URL]=["SOURCE NOTE: RCOG Green-top Guideline No. 64, Identification and Management of Maternal Sepsis during and following Pregnancy, second edition.", "NICE NG255 MATERNAL SEPSIS SAFETY NOTE: The older in-app treatment summary, inline pathway and recording are under review. For suspected sepsis in pregnancy or after a recent pregnancy, use the current NICE NG255 risk-based pathway and your local obstetric sepsis protocol. Do not use the old in-app wording to decide antibiotic or fluid timing. Use the RCOG topic link for the separate Green-top guideline."];}
redirectGtg64(SM);
if(window.DIAGS)delete window.DIAGS[SEPS64URL];
if(window.TABLES)delete window.TABLES[SEPS64URL];
if(window.DIAGS)delete window.DIAGS[PPH52URL];
if(window.TABLES)delete window.TABLES[PPH52URL];
if(window.DIAGS)delete window.DIAGS[VTE26URL];
if(window.TABLES)delete window.TABLES[VTE26URL];
if(window.DIAGS)delete window.DIAGS[PAS26URL];
if(window.TABLES)delete window.TABLES[PAS26URL];
if(window.DIAGS)window.DIAGS["https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/ovarian-cysts-in-postmenopausal-women-green-top-guideline-no-34/"]="<div class=\"dg\"><div class=\"dgt\">Pathway at a glance (tap a box)</div><details class=\"dn g\"><summary>Postmenopausal woman with an ovarian cyst</summary><div class=\"dd\">Assess with serum CA125 + transvaginal ultrasound; history, family history, full examination; calculate RMI I.</div></details><div class=\"da\">&#9660;</div><details class=\"dn y\"><summary>Simple, unilateral, unilocular, 3 cm or less, asymptomatic</summary><div class=\"dd\">Low malignancy risk: NO follow-up needed (December 2025 update).</div></details><div class=\"da\">&#9660;</div><details class=\"dn y\"><summary>Asymptomatic, simple, unilateral, unilocular, over 3 cm up to 5 cm, normal CA125 and RMI I below 200</summary><div class=\"dd\">Consider conservative management: repeat CA125 and TVS ± TAS at 4–6 months. Consider discharge at 1 year if unchanged or smaller, with normal CA125, taking account of wishes and surgical fitness.</div></details><div class=\"da\">&#9660;</div><details class=\"dn r\"><summary>Symptomatic cyst or suspicious/persistent complex mass</summary><div class=\"dd\">Surgical evaluation.</div></details><div class=\"da\">&#9660;</div><details class=\"dn r\"><summary>RMI I 200 or more</summary><div class=\"dd\">Refer to gynaecological oncology MDT (sensitivity 78%, specificity 87% at this threshold).</div></details><div class=\"dsrc\">Own diagram of RCOG GTG 34 (2016, updated 2025). Not a copy of any RCOG figure.</div></div>";
if(window.DIAGS&&typeof window.DIAGS["https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/reduced-fetal-movements-green-top-guideline-no-57/"]==="string")window.DIAGS["https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/reduced-fetal-movements-green-top-guideline-no-57/"]=window.DIAGS["https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/reduced-fetal-movements-green-top-guideline-no-57/"].replace("Ultrasound for estimated fetal weight, amniotic fluid volume and umbilical artery Doppler.","Check for ultrasound in the prior 2 weeks when deciding whether to repeat it. If indicated, assess estimated fetal weight, amniotic fluid volume and umbilical artery Doppler.");
var AL=[];try{AL=JSON.parse(localStorage.getItem("gl_alerts")||"[]")}catch(e){}
var tab=localStorage.getItem("gl_tab")||"gtg";
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function bl(x,u){var L=(window.BLUE||{})[u];if(!L)return x;L.forEach(function(p){var k=x.indexOf(p);if(k>=0){x=x.slice(0,k)+'\u0004'+p+'\u0005'+x.slice(k+p.length)}});return x}
function wb(x,k,n){var b=k===0||!/[A-Za-z0-9]/.test(x[k-1]);var a=k+n>=x.length||!/[A-Za-z0-9]/.test(x[k+n]);return b&&a}
function qh(x){var QW=(window.QR||'').split(/\s+/).filter(function(w){return w.length>1});if(!QW.length)return x;var lx=x.toLowerCase(),iv=[];QW.forEach(function(w){var p=0;for(;;){var k=lx.indexOf(w,p);if(k<0)break;if(wb(lx,k,w.length))iv.push([k,k+w.length]);p=k+w.length}});if(!iv.length)return x;iv.sort(function(a,b){return b[0]-a[0]});var le=1e18;iv.forEach(function(v){if(v[1]<=le){le=v[0];x=x.slice(0,v[0])+'\u0006'+x.slice(v[0],v[1])+'\u0007'+x.slice(v[1])}});return x}
var AUTOB=/\b(?:should(?: not)? (?:be )?[a-z]+|must (?:be )?[a-z]+|offer|advise|recommend(?:ed|s)?|first-line|is indicated|are indicated|consider)\b[^.;:()]{6,90}/i;
function ab(x){if(x.indexOf('\u0004')>=0||/^SOURCE NOTE/.test(x))return x;var hm=/^[A-Z0-9][A-Z0-9 \/,'()&+\-]{2,}?(?: \((?:[A-Z]|GPP)\))?:\s/.exec(x),st=hm?hm[0].length:0,r=x.slice(st),m=AUTOB.exec(r);if(!m)return x;var k=st+m.index;return x.slice(0,k)+'\u0004'+m[0]+'\u0005'+x.slice(k+m[0].length)}
function hlText(x){return esc(qh(String(x))).replace(/\u0006/g,'<mark class="qh">').replace(/\u0007/g,'</mark>')}
function hlHtml(h){if(!window.QR)return h;var words=window.QR.split(/\s+/).filter(function(w){return w.length>1});if(!words.length)return h;var skip=0;return String(h).split(/(<[^>]+>)/).map(function(part){if(part.charAt(0)==='<'){if(/^<(script|style)[\s>]/i.test(part))skip++;else if(/^<\/(script|style)>/i.test(part)&&skip>0)skip--;return part}if(skip||!part)return part;var low=part.toLowerCase(),iv=[];words.forEach(function(w){var p=0;for(;;){var k=low.indexOf(w,p);if(k<0)break;if(wb(low,k,w.length))iv.push([k,k+w.length]);p=k+w.length}});if(!iv.length)return part;iv.sort(function(a,b){return a[0]-b[0]||b[1]-a[1]});var out='',last=0;iv.forEach(function(v){if(v[0]<last)return;out+=part.slice(last,v[0])+'<mark class="qh">'+part.slice(v[0],v[1])+'</mark>';last=v[1]});return out+part.slice(last)}).join('')}
function fmt(x,u){x=bl(x,u);x=ab(x);x=qh(x);var h=esc(x);h=h.replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');h=h.replace(/==([^=]+)==/g,'<mark>$1</mark>');h=h.replace(/(^|\s)\*([^*\n]+)\*(?=\s|$|[.,;:)])/g,'$1<i>$2</i>');h=xrf(h);h=h.replace(/\u0004/g,'<span class="pbx">').replace(/\u0005/g,'</span>').replace(/\u0006/g,'<mark class="qh">').replace(/\u0007/g,'</mark>');h=h.replace(HDRE,'<span class="hd">$1:</span>');return pal(h)}
var HDRE=/^([A-Z0-9](?:[A-Z0-9 \/,'()+\-]|&amp;|&#39;){2,}?(?: \((?:[A-Z]|GPP)\))?):(?=\s)/;
var PAL=[[/\((?:[A-D]|P|GPP)\)/g,'pr'],[/\b(first-line|second-line|third-line|first line|second line)\b/gi,'pt'],[/\b(\d+(?:\.\d+)?(?:\+\d+)?(?:\s?[-\u2013]\s?\d+(?:\.\d+)?(?:\+\d+)?)?\s?(?:mg\/kg|mg|mcg|micrograms?|kg|g\/dl|g\/l|g|IU|units|mL|ml|mmol\/L|mmHg|mm|cm|%|weeks?|hours?|minutes?|days?|months?|years?|yrs?|bpm|mIU\/ml|ng\/ml|x 10\^9\/l|-fold|fold|kPa|\/min|centile))(?![A-Za-z0-9])/g,'pg'],[/\b(avoid|contraindicated|do not|must not|never|urgent(?:ly)?|immediate(?:ly)?|emergency|high risk|risk of|caution|warning|fatal|life-threatening|should not|not recommended|stop|discontinue|withhold|teratogenic|harmful|serious|death|mortality|increased risk|higher risk|unsafe|dangerous|adverse)\b/gi,'po']];
function pal(h){var parts=h.split(/(<[^>]+>)/),inA=0,inB=0;for(var i=0;i<parts.length;i++){var p=parts[i];if(p.charAt(0)==='<'){if(/^<a[\s>]/i.test(p))inA++;else if(/^<\/a>/i.test(p))inA--;else if(/^<b>/i.test(p)||/^<span class="pbx">/.test(p)||/^<span class="hd">/.test(p))inB++;else if(/^<\/b>/i.test(p))inB--;else if(/^<\/span>/.test(p)&&inB>0)inB--;continue}if(inA>0||inB>0||!p)continue;PAL.forEach(function(r){p=p.replace(r[0],function(s){return '\u0001'+r[1]+'\u0002'+s+'\u0003'})});parts[i]=p.replace(/\u0001(\w+)\u0002/g,'<span class="$1">').replace(/\u0003/g,'</span>')}return parts.join('')}
function flat(k){var a=flat0(k);a.forEach(function(i){i.key=k+"|"+((k=="tog"||k=="pil")?i.t:i.b)});return a}
function flat0(k){
 var a=[];
 if(k==="esc")return window.ESC25?[window.ESC25.item()]:[];
 if(k==="hys"){var hyso=[];if(window.LAP)hyso.push(window.LAP.item());if(window.HYST)hyso.push(window.HYST.item());return hyso}
 if(k=="gtg"||k=="nice"||k=="cosrh"||k=="bashh"||k=="consent"||k=="fetal"||k=="pcos"){var groups=D[k]||window.DATA[k]||[];var needsCG150=k==="nice"&&!groups.some(function(g){return g.items.some(function(i){return i.num==="CG150"})});groups.forEach(function(g){var items=g.items;if(needsCG150&&g.label==="Medical conditions and emergencies"){var group=(window.DATA.nice||[]).find(function(x){return x.label===g.label});var cg150=group&&group.items.find(function(i){return i.num==="CG150"});if(cg150)items=[cg150].concat(items)}items.forEach(function(i){a.push({k:k,g:g.label,b:(k=="gtg"?"GTG "+i.num:i.num),t:i.title,s:i.archived?"Archived":"",u:i.url})})})}
 else if(k=="tog"){var rows=D.tog.slice();
  // Official October 2026 TOG catalogue entries; no teaching media.
  [{"title":"The Management of Uterine Fibroids in Patients With Fertility Aspirations","year":"2026","url":"https://obgyn.onlinelibrary.wiley.com/doi/10.1111/tog.70057"},{"title":"Advances in Ultrasound for the Diagnosis of Endometriosis","year":"2026","url":"https://obgyn.onlinelibrary.wiley.com/doi/10.1111/tog.70054"},{"title":"Amenorrhoea in Adolescents: A Guide to Management","year":"2026","url":"https://obgyn.onlinelibrary.wiley.com/doi/10.1111/tog.70055"},{"title":"What's New in Guidance? International Menopause Society Recommendations","year":"2026","url":"https://obgyn.onlinelibrary.wiley.com/doi/10.1111/tog.70060"}].forEach(function(item){
   var doi=item.url.split("/doi/")[1].toLowerCase();
   if(!rows.some(function(row){return String(row.url||"").toLowerCase().split(/[?#]/)[0].replace(/\/+$/g,"").split("/").slice(-2).join("/")===doi;})) rows.push(item);
  });
  var ureterEntry=(window.DATA.tog||[]).find(function(i){return i.url==='https://doi.org/10.1111/tog.70056'});if(ureterEntry&&!rows.some(function(i){return /\/10\.1111\/tog\.70056(?:[/?#]|$)/i.test(i.url||'')}))rows.unshift(ureterEntry);rows=rows.filter(function(i){return !/\/10\.1111\/tog\.70059(?:[/?#]|$)/i.test(i.url||'')});rows.unshift({year:2026,title:FMTOG.title,url:FMTOG.url});rows.sort(function(x,y){return (y.year||0)-(x.year||0)}).forEach(function(i){a.push({k:k,g:i.year,b:i.year,t:i.title,s:i.url===FMTOG.url?"The Obstetrician & Gynaecologist (TOG) · October 2026 · Teaching images and recap":"TOG · Wiley (full text may need a subscription)",u:i.url})})}
 else if(k=="sip"){D.sip.forEach(function(i){a.push({k:k,g:"",b:"SIP "+i.num,t:i.title,s:i.archived?"Archived":(i.year||""),u:i.url})})}
 else{D.pil.forEach(function(i){a.push({k:k,g:i.year,b:"PIL",t:i.title,s:i.archived?"Archived":"Patient leaflet · RCOG",u:i.url})})}
 return a}
function deepOn(){var e=document.getElementById("deepq");return !!(e&&e.checked)}
function stripHtml(x){return String(x||"").replace(/<[^>]+>/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/\s+/g," ")}
function pearlText(i){try{var by=(window.FLOW_BY_URL||{})[i.u]||[],man=window.FLOW_MANIFEST||[],out=[];by.forEach(function(e){var m=man.filter(function(x){return x.slug===e.slug})[0]||e;out.push([m.title,m.subtitle,m.guideline_title,m.source_line,(m.keywords||[]).join(" "),m.alt].join(" "))});return out.join(" ")}catch(e){return ""}}
function deepParts(i){if(i.k==="esc"&&window.ESC25)return window.ESC25.deep();if(i.k==="lap"&&window.LAP)return window.LAP.deep();if(i.k==="hys"&&window.HYST)return window.HYST.deep();var parts=[];if(i.k==="tog"&&i.u===FMTOG.url)parts.push({src:"TOG teaching",txt:stripHtml(FMTOG.panel)});(SM[i.u]||[]).forEach(function(x){parts.push({src:"Key points",txt:String(x).replace(/\*\*/g,"").replace(/==/g,"")})});var xd=stripHtml(((window.TABLES&&window.TABLES[i.u])||"")+" "+((window.DIAGS&&window.DIAGS[i.u])||""));if(xd.trim())parts.push({src:"Guideline content",txt:xd});var pt=pearlText(i);if(pt.trim())parts.push({src:"Clinical Pearls",txt:pt});return parts}
function qmatch(h,q){h=h.toLowerCase();return q.split(/\s+/).filter(Boolean).every(function(w){var p=0;for(;;){var k=h.indexOf(w,p);if(k<0)return false;if(wb(h,k,w.length))return true;p=k+w.length}})}
function titleMatch(i,q){return qmatch(i.b+" "+i.t,q)}
function match(i,q){if(titleMatch(i,q))return true;if(!deepOn())return false;var h=deepParts(i).map(function(x){return x.txt}).join(" ");return qmatch((i.b+" "+i.t+" "+h),q)}
function deepSnippet(i){if(!deepOn()||!window.QR||titleMatch(i,window.QR))return "";var words=window.QR.split(/\s+/).filter(Boolean),parts=deepParts(i);for(var j=0;j<parts.length;j++){var txt=parts[j].txt,low=txt.toLowerCase(),best=-1,bw="";words.forEach(function(w){var k=low.indexOf(w);if(k>=0&&(best<0||k<best)){best=k;bw=w}});if(best>=0){var a=Math.max(0,best-70),b=Math.min(txt.length,best+bw.length+110),sn=(a?"…":"")+txt.slice(a,b).trim()+(b<txt.length?"…":"");return '<div class="dsnip"><b>'+esc(parts[j].src)+' · '+hlText(i.b)+':</b> '+hlText(sn)+'</div>'}}return ""}
if(!document.getElementById('qhcss')){var qst=document.createElement('style');qst.id='qhcss';qst.textContent='.dsnip{font-size:13px;line-height:1.45;background:#fff8db;border:1px solid #f0df9a;border-radius:8px;padding:7px 9px;margin:6px 10px;color:#4a3f12}mark.qh{background:#FFEB3B!important;color:inherit;font-weight:inherit;padding:0 1px;border-radius:2px}';document.head.appendChild(qst)}
function row0(i){return '<a class="r k-'+i.k+'" id="i-'+encodeURIComponent(i.key)+'" href="'+esc(i.u)+'"'+(sip58Edition(i)?' target="_blank" rel="noopener noreferrer"':'')+'><span class="b">'+hlText(i.b)+'</span><span><div class="t">'+hlText(i.t)+'</div>'+(i.s?'<div class="s">'+hlText(i.s)+'</div>':'')+'</span></a>'}
var sip58Style=document.createElement('style');sip58Style.textContent='.sip58-refs{font-size:13px}.sip58-refs a{color:#245888;font-weight:700}';document.head.appendChild(sip58Style);
function altype(i){for(var x=0;x<AL.length;x++)if(AL[x].key==i.key)return AL[x].t;return ""}
function kpEntry(h){
 var label=/^(<span class="hd">[^<]+:<\/span>|<b>[^<:]{2,70}<\/b>:|<b>[^<:]{2,70}:<\/b>|[A-Za-z][A-Za-z0-9 &;,'’()–/+\-]{2,60}:)(?=\s)/.exec(h);
 var isSource=/^(?:<b>|<span class="hd">)?SOURCE NOTE/i.test(h);
 var inner=label&&!isSource?'<div class="kp-topic">'+label[0]+'</div><div class="kp-detail">'+h.slice(label[0].length)+'</div>':'<div class="kp-detail kp-full'+(isSource?' kp-source':'')+'">'+h+'</div>';
 return '<li class="kp-entry">'+inner+'</li>';
}
function kpPanel(ul){return '<div class="tb kp-table"><div class="tbt">Key points</div><div class="kp-tbw"><div class="kp-head" aria-hidden="true"><span>Point</span><span>Details</span></div>'+ul+'</div></div>'}
function kpExisting(h){return kpPanel(h.replace(/<li>([\s\S]*?)<\/li>/g,function(_,content){return kpEntry(content)}))}
function row(i){if(i.k==="esc"&&window.ESC25)return window.ESC25.row(i,deepSnippet(i));if(i.k==="lap"&&window.LAP)return window.LAP.row(i,deepSnippet(i));if(i.k==="hys"&&window.HYST)return window.HYST.row(i,deepSnippet(i));if(i.k==="tog"&&i.u===FMTOG.url){var hm=row0(i).replace(' href="',' target="_blank" rel="noopener noreferrer" href="');return '<div class="card k-tog" data-fm-topic>'+hm+deepSnippet(i)+'<details class="sum"><summary>Key points</summary><div class="sw">'+kpExisting(FMTOG.panel)+'</div></details><div class="rcrow"><button type="button" class="rcb1" data-rcard="'+encodeURIComponent(i.key)+'" data-rcurl="'+esc(i.u)+'">Revision card</button></div></div>';}var at=altype(i),h=row0(i);if(at)h=h.replace('<span class="b">','<span class="nw">'+at.toUpperCase()+'</span><span class="b">');
 var m=SM[i.u],xd=hlHtml(((window.TABLES&&window.TABLES[i.u])||'')+((window.DIAGS&&window.DIAGS[i.u])||''));
 if(!m&&!xd)return '<div class="card k-'+i.k+'">'+h+deepSnippet(i)+'<div class="sum soon">Summary coming soon</div></div>';
 var GN=(window.GLN||{notes:{},hl:{}}),hasN=!!(GN.notes&&GN.notes[i.u]);
 var hasAudio=!!(window.RC_AUDIO&&window.RC_AUDIO[i.u]);
 var rcr=m?'<div class="rcrow"><button type="button" class="rcb1" data-rcard="'+encodeURIComponent(i.key)+'" data-rcurl="'+esc(i.u)+'"'+(hasAudio?' data-rc-combined="1"':'')+'>'+(hasAudio?'Revision card and Listen':'Revision card')+'</button>'+(hasN?'<span class="gnmark" title="You have a note on this">\u270E</span>':'')+'</div>':'';
 var gnw=m?'<div class="gnw"><div class="gnhint">Tap a key point to highlight it. Your notes and highlights are saved on this device.</div><textarea class="gnote" data-u="'+esc(i.u)+'" rows="2" placeholder="My notes on this guideline">'+esc((GN.notes||{})[i.u]||'')+'</textarea></div>':'';
 return '<div class="card k-'+i.k+'">'+h+deepSnippet(i)+'<details class="sum"><summary>'+(m?'Key points':'Pathway chart')+'</summary><div class="sw">'+(m?kpPanel('<ul data-u="'+esc(i.u)+'">'+m.map(function(x){return kpEntry(fmt(x,i.u)+(safetyUpdate(x)?' <a href="'+safetyUpdate(x).u+'" target="_blank" rel="noopener">Update source</a>':''))}).join('')+'</ul>')+(GLP14REFS[i.u]?'<p>Reference links: '+GLP14REFS[i.u].map(function(r){return '<a href="'+esc(r[1])+'" target="_blank" rel="noopener">'+esc(r[0])+'</a>'}).join('; ')+'</p>':''):'')+xd+(sip58Edition(i)?sip58Links():'')+gnw+'</div></details>'+rcr+'</div>'}
function banner(){if(!AL.length)return "";
 var nm={};TABS.forEach(function(t){nm[t[0]]=t[1]});nm.qb="Question bank";
 var g={},order=[];
 AL.forEach(function(a){var p=(a.key||"").split("|")[0]||"";var e=g[p];if(!e){e=g[p]={n:0,u:0,y:{}};order.push(p)}
  if(a.t=="Updated")e.u++;else e.n++;
  var m=/^(\d{4})/.exec(a.l||"");if(m)e.y[m[1]]=1});
 var h='<div class="alert"><b>Something new in your guidelines. Tap the red Refresh button to update</b>';
 order.forEach(function(p){var e=g[p],ys=Object.keys(e.y).sort().reverse(),line;
  if(p=="qb"){line="+"+(e.n+e.u)+" question"+((e.n+e.u)>1?"s":"")}
  else{var parts=[];if(e.n)parts.push(e.n+" new");if(e.u)parts.push(e.u+" updated");
   line=parts.join(", ")+" article"+((e.n+e.u)>1?"s":"");if(ys.length)line+=" ("+ys.join(", ")+")"}
  h+='<div class="al"><span class="kchip k-'+esc(p)+'">'+esc(nm[p]||p)+'</span> '+esc(line)+'</div>'});
 return h+'<button id="aldis">Got it</button></div>'}
if(!document.getElementById('kchipcss')){var st=document.createElement('style');st.id='kchipcss';st.textContent='.al .kchip{display:inline-block;font-size:10px;font-weight:700;background:var(--c,#E8A317);color:#fff;border-radius:6px;padding:1px 6px;margin-right:4px}';document.head.appendChild(st)}
function render(){
 var q=document.getElementById("q").value.trim().toLowerCase(),out="",tot=0,counts={};window.QR=q;
 TABS.forEach(function(t){var a=flat(t[0]);counts[t[0]]=q?a.filter(function(i){return match(i,q)}).length:a.length});
 var th="";TABS.forEach(function(t){th+='<button class="tab k-'+t[0]+(!q&&tab==t[0]?" on":"")+'" data-t="'+t[0]+'">'+t[1]+'<small>'+counts[t[0]]+'</small></button>'});
 document.getElementById("tabs").innerHTML=th;
 var keys=q?TABS.map(function(t){return t[0]}):[tab];
 if(q&&deepOn()){
  var all=[];keys.forEach(function(k){flat(k).forEach(function(i){if(match(i,q))all.push(i)})});
  all.sort(function(x,y){return (titleMatch(y,q)?1:0)-(titleMatch(x,q)?1:0)});
  var seenT=false,seenD=false;
  all.forEach(function(i){tot++;var tm=titleMatch(i,q);
   if(tm&&!seenT){out+='<h3>Title matches</h3>';seenT=true}
   if(!tm&&!seenD){out+='<h3>Deep matches inside guidelines</h3>';seenD=true}
   out+=row(i)});
 }else keys.forEach(function(k){
  var a=flat(k);if(q)a=a.filter(function(i){return match(i,q)});if(!a.length)return;
  if(q)out+='<h3 class="k-'+k+'">'+TABS.filter(function(t){return t[0]==k})[0][1]+'</h3>';
  var last=null;a.forEach(function(i){tot++;if(i.g&&i.g!==last){out+=(q?'<h2>':'<h3 class="k-'+k+'">')+hlText(i.g)+(q?'</h2>':'</h3>');last=i.g}out+=row(i)})});
 if(!tot)out='<div class="none">Nothing matches "'+esc(q)+'".</div>';
 document.getElementById("list").innerHTML=(q?"":banner())+out;var ad=document.getElementById("aldis");if(ad)ad.onclick=function(){AL=[];localStorage.setItem("gl_alerts","[]");render()};
 document.getElementById("sub").textContent=(q?tot+" matches · "+(deepOn()?"Deep search":"Titles only")+" · ":"")+"Links checked "+DATE+(window.Android?" · works offline":"");
 document.querySelectorAll(".tab").forEach(function(b){b.onclick=function(){document.getElementById("q").value="";tab=b.getAttribute("data-t");localStorage.setItem("gl_tab",tab);render();window.scrollTo(0,0)}})}
document.getElementById("q").oninput=render;var dq=document.getElementById("deepq");if(dq){try{dq.checked=localStorage.getItem("gl_deep")==="1"}catch(e){}dq.onchange=function(){try{localStorage.setItem("gl_deep",dq.checked?"1":"0")}catch(e){}var ph=document.getElementById("q");if(ph)ph.placeholder=dq.checked?"Deep search inside guidelines":"Search titles only";render()};var ph0=document.getElementById("q");if(ph0)ph0.placeholder=dq.checked?"Deep search inside guidelines":"Search titles only"}
document.addEventListener('toggle',function(e){var d=e.target;if(d&&d.matches&&d.matches('details.sum')&&d.open&&window.QR){setTimeout(function(){var m=d.querySelector('mark.qh');if(m)m.scrollIntoView({block:'center',behavior:'smooth'})},80)}},true);
window.appBack=function(){var q=document.getElementById("q");if(q.value){q.value="";render();return true}return false};
var rb=document.getElementById("refresh"),rm=document.getElementById("rmsg");
if(!REFRESH_URL||!window.Android){document.getElementById("refreshrow").style.display="none"}
var cbq=[],busy=false;
function pump(){if(busy||!cbq.length)return;busy=true;var j=cbq.shift();window.__cb=function(t,e){busy=false;j[1](t,e);pump()};Android.fetch(j[0])}
function load(url,cb){
 if(window.Android){cbq.push([url,cb]);pump()}
 else if(window.fetch){fetch(url,{cache:"no-cache"}).then(function(r){if(!r.ok)throw 1;return r.text()}).then(function(t){cb(t,false)}).catch(function(){cb("",true)})}
 else cb("",true)}
window.onFetched=function(t,e){if(window.__cb)window.__cb(t,e)};
function idx(d){var m={};["gtg","nice","cosrh","bashh","consent","tog","sip","pil"].forEach(function(k){var sv=D;D=d;flat(k).forEach(function(i){m[i.key]=i});D=sv});return m}
function diff(nd){var o=idx(D),n=idx(nd),r=[];
 for(var k in n){var a=o[k],b=n[k];if(!a)r.push({t:"New",key:k,l:b.b+": "+b.t});
  else if(a.u!==b.u||a.t!==b.t||a.s!==b.s)r.push({t:"Updated",key:k,l:b.b+": "+b.t})}
 return r}
function syncAll(manual){
 if(manual)rm.textContent="Checking...";
 load(REFRESH_URL+"?v="+DATA_VER,function(t,e){
  var ok=false;
  if(!e){try{var j=JSON.parse(t);if(!j.data||!j.data.gtg)throw 1;
   var ch=diff(j.data);if(ch.length){AL=ch.concat(AL).slice(0,40);localStorage.setItem("gl_alerts",JSON.stringify(AL))}
   D=j.data;DATE=j.date||DATE;localStorage.setItem("gl_data",JSON.stringify(j));ok=true;window.__SYNCED=1;render()}catch(x){}}
  load(SUMS_URL+"?v="+DATA_VER,function(t2,e2){
   var ok2=false;
   if(!e2){try{var j2=JSON.parse(t2);if(!j2.sums)throw 1;fixGtg34Summary(j2.sums);fixGtg57Summary(j2.sums);redirectGtg27a(j2.sums);redirectGtg37a(j2.sums);addGtg31Update(j2.sums);addNg257Tog26(j2.sums);redirectGtg52(j2.sums);redirectGtg64(j2.sums);mergeSums(j2.sums);localStorage.setItem("gl_sums",JSON.stringify(j2));ok2=true;window.__SYNCED=1;render()}catch(x){}}
   if(manual)rm.textContent=(ok||ok2)?"Updated.":(e&&e2?"No connection. Using the saved list.":"Update file not valid. Using the saved list.")})})}
/* Optional web summary batches. Bundled/cached/refreshed summaries always take precedence. */
function loadSummaryAddOns(){
 if(window.Android||!window.fetch||!window.crypto||!window.crypto.subtle||typeof TextDecoder!=='function'||typeof AbortController!=='function')return;
 var root='/guidelines/sum-addons/', limit=256*1024, own=Object.prototype.hasOwnProperty;
 function bytes(file){
  var ctrl=new AbortController(), timer=setTimeout(function(){ctrl.abort()},5000);
  return fetch(root+file,{cache:'no-cache',credentials:'same-origin',redirect:'error',signal:ctrl.signal}).then(function(r){
   if(!r.ok||Number(r.headers.get('content-length'))>limit)throw Error('summary file unavailable');
   return r.arrayBuffer();
  }).then(function(b){if(!b.byteLength||b.byteLength>limit)throw Error('invalid summary file size');return b}).finally(function(){clearTimeout(timer)});
 }
 function json(b){return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(b))}
 function batch(item){
  if(!item||typeof item.file!=='string'||!/^[a-z0-9][a-z0-9-]{0,79}\.json$/.test(item.file)||item.file==='manifest.json'||typeof item.sha256!=='string'||!/^[a-f0-9]{64}$/.test(item.sha256))return Promise.resolve(null);
  return bytes(item.file).then(function(b){return crypto.subtle.digest('SHA-256',b).then(function(hash){
   var hex=Array.from(new Uint8Array(hash),function(v){return ('0'+v.toString(16)).slice(-2)}).join('');
   if(hex!==item.sha256)throw Error('summary file checksum mismatch');
   var d=json(b);
   if(!d||typeof d!=='object'||Array.isArray(d))throw Error('invalid summary file');
   var keys=Object.keys(d);
   if(!keys.length||!keys.every(function(u){
    var url;try{url=new URL(u)}catch(e){return false}
    var a=d[u];return url.protocol==='https:'&&!url.username&&!url.password&&Array.isArray(a)&&a.length>0&&a.every(function(x){return typeof x==='string'&&x.trim().length>0});
   }))throw Error('invalid summary entry');
   return d;
  })}).catch(function(){return null});
 }
 bytes('manifest.json').then(json).then(function(m){
  if(!m||m.version!==1||!Array.isArray(m.batches)||m.batches.length>32)return [];
  return Promise.all(m.batches.map(batch));
 }).then(function(list){
  var changed=false;
  list.forEach(function(d){if(!d)return;Object.keys(d).forEach(function(u){if(!own.call(SM,u)){SM[u]=d[u];changed=true}})});
  // Updating the data must not close an open topic, overlay or active input.
  // The next ordinary render will include add-ons when there is an active view.
  if(changed&&!document.querySelector('#list details[open],#list [aria-expanded="true"],#fcOv:not([hidden])')&&!document.activeElement.closest('#list'))render();
 }).catch(function(){});
}
rb.onclick=function(){syncAll(true)};
window.__SYNCED=0;
if(navigator.onLine===false){render()}
else{document.getElementById("list").innerHTML='<div class="none">Loading the latest guidelines...</div>';
 setTimeout(function(){if(!window.__SYNCED)render()},6000)}
syncAll(false);
loadSummaryAddOns();

(function(){var h=document.querySelector("header"),t=document.getElementById("tabs");if(!h||!t)return;
var c=document.createElement("details");c.id="calc";
c.innerHTML='<summary>Pregnancy calculator</summary><div class="cb"><label for="lmp">First day of last period (LMP)</label><input type="date" id="lmp"><div id="cres"></div></div>';
h.insertBefore(c,t);
var L=document.getElementById("lmp"),R=document.getElementById("cres");
function iso(d){return d.getUTCFullYear()+"-"+("0"+(d.getUTCMonth()+1)).slice(-2)+"-"+("0"+d.getUTCDate()).slice(-2)}
var n=new Date();var today=Date.UTC(n.getFullYear(),n.getMonth(),n.getDate());L.max=iso(new Date(today));
function go(){var v=L.value;if(!v){R.innerHTML="";return}try{localStorage.setItem("gl_lmp",v)}catch(e){}
var p=v.split("-"),l=Date.UTC(+p[0],+p[1]-1,+p[2]),d=Math.round((today-l)/864e5);
if(d<0){R.innerHTML='<div class="cw">LMP is in the future</div>';return}
var e=new Date(l+280*864e5),M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
var s=M[e.getUTCMonth()]+" "+e.getUTCDate()+", "+e.getUTCFullYear();
var w=Math.floor(d/7),dd=d%7,x=d>300?'<div class="cw">Over 42 weeks. Check the date.</div>':"";
R.innerHTML='<div class="cr"><div><span>Gestational age</span><b>'+w+'w + '+dd+'d</b></div><div><span>EDD</span><b>'+s+'</b></div></div><div class="cn">EDD = LMP + 280 days (Naegele). Assumes a 28-day cycle.</div>'+x}
L.onchange=go;L.oninput=go;try{var sv=localStorage.getItem("gl_lmp");if(sv){L.value=sv;go()}}catch(e){}})();

/* ---------- in-app cross-reference links ---------- */
var __XI=null,XB=[];
function nrm(s){return String(s).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
function xidx(){if(__XI)return __XI;var g={},c={},n={},p=[];
 flat('gtg').forEach(function(i){g[i.b.replace(/^GTG\s*/i,'').replace(/\s/g,'').toUpperCase()]=i.key});
 flat('consent').forEach(function(i){c[i.b.replace(/\s/g,'').toUpperCase()]=i.key});
 flat('nice').forEach(function(i){n[i.b.replace(/\s/g,'').toUpperCase()]=i.key});
 flat('pil').forEach(function(i){p.push([nrm(i.t),i.key])});
 __XI={gtg:g,consent:c,nice:n,pil:p};return __XI}
function xlink(k,label){return '<a class="xrf" href="#" data-ref="'+encodeURIComponent(k)+'">'+label+'</a>'}
function xin(h,off){return h.lastIndexOf('<a class="xrf"',off)>h.lastIndexOf('</a>',off)}
function xpil(t){var XI=xidx(),n=nrm(t);for(var i=0;i<XI.pil.length;i++){if(XI.pil[i][0]===n)return XI.pil[i][1]}for(var i=0;i<XI.pil.length;i++){if(XI.pil[i][0].indexOf(n)===0||n.indexOf(XI.pil[i][0])===0)return XI.pil[i][1]}return null}
function xrf(h){
 if(!h)return h;
 if(!/No\.|NG\d|GTG|Green-top|Consent Advice|leaflet/i.test(h))return h;
 var XI=xidx();
 h=h.replace(/\b(Green-top(?: Guideline)?s?|GTG)\s*(?:No\.?\s*)?(\d{1,3}[a-z]?)\b/gi,function(m,p1,n,off){if(xin(h,off))return m;var k=XI.gtg[String(n).toUpperCase()];return k?xlink(k,m):m});
 if(/Green-top|GTG/i.test(h))h=h.replace(/\bNo\.\s*(\d{1,3}[a-z]?)\b/gi,function(m,n,off){if(xin(h,off))return m;var k=XI.gtg[String(n).toUpperCase()];return k?xlink(k,m):m});
 h=h.replace(/\bConsent Advice\s*(?:No\.?\s*)?(\d{1,2}[ab]?)\b/gi,function(m,n,off){if(xin(h,off))return m;var k=XI.consent['CA'+String(n).toUpperCase()];return k?xlink(k,m):m});
 h=h.replace(/\bNG(\d{1,3})\b/g,function(m,n,off){if(xin(h,off))return m;var k=XI.nice['NG'+n];return k?xlink(k,m):m});
 h=h.replace(/patient (?:information )?leaflet '([^']+)'/gi,function(m,t,off){if(xin(h,off))return m;var k=xpil(t);return k?xlink(k,m):m});
 return h}
function xbShow(){var b=document.getElementById('xback');if(b)b.style.display=XB.length?'block':'none'}
function xjump(key){
 var k=key.split('|')[0],items=flat(k),it=null;
 for(var i=0;i<items.length;i++)if(items[i].key===key){it=items[i];break}
 if(!it)return;
 XB.push({t:tab,y:window.scrollY});
 var q=document.getElementById('q');if(q)q.value='';
 tab=k;try{localStorage.setItem('gl_tab',k)}catch(e){}
 render();
 var el=document.getElementById('i-'+encodeURIComponent(key));
 if(el){el.scrollIntoView({block:'center'});var card=el.closest('.card')||el;card.classList.add('flash');setTimeout(function(){card.classList.remove('flash')},2300)}
 xbShow()}
;(function(){
 var st=document.createElement('style');
 st.textContent='.xrf{color:#0b63d6;font-weight:600;text-decoration:underline}.r.flash,.card.flash{animation:xflash 2.3s}@keyframes xflash{0%{background:#fff1a8}100%{background:transparent}}#xback{position:fixed;left:10px;bottom:10px;z-index:70;background:#0b63d6;color:#fff;border:0;border-radius:20px;padding:9px 15px;font-size:14px;font-family:inherit;box-shadow:0 2px 8px rgba(0,0,0,.3);display:none;cursor:pointer}';
 document.head.appendChild(st);
 var b=document.createElement('button');b.id='xback';b.type='button';b.textContent='\u2039 Back';
 b.onclick=function(){var s=XB.pop();if(!s){xbShow();return}var q=document.getElementById('q');if(q)q.value='';tab=s.t;try{localStorage.setItem('gl_tab',s.t)}catch(e){}render();window.scrollTo(0,s.y);xbShow()};
 document.body.appendChild(b);
 document.addEventListener('click',function(e){
  var a=e.target&&e.target.closest?e.target.closest('a.xrf'):null;
  if(!a)return;e.preventDefault();
  xjump(decodeURIComponent(a.getAttribute('data-ref')))});
 var __r=render;render=function(){__XI=null;__r()};
 render()})()
