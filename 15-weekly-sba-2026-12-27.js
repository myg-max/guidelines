/* 27 December 2026: weekly Part 1 batch, six original SBAs (two paired clinical contexts). */
(function(){
  if (typeof QUESTIONS === "undefined" || QUESTIONS.length <= 50) return;
  var batch = [
 {
  "t": "Breast & Lactation",
  "q": "Nine days after an uncomplicated vaginal birth, a woman who is exclusively breastfeeding has a temperature of 38.6 °C with rigors and flu-like aching. Her left breast has a tender, wedge-shaped red area with no fluctuance. She has fed and hand expressed frequently for the past 24 hours and the pain is worsening. Which is the most appropriate management?",
  "o": [
   "Stop breastfeeding from the affected breast until the fever has settled",
   "Admit for intravenous antibiotics and ultrasound-guided aspiration",
   "Continue breastfeeding or expressing and start oral flucloxacillin, with review if there is no improvement after 24 to 48 hours",
   "Continue feeding and expressing only, without an antibiotic",
   "Start cabergoline to suppress lactation"
  ],
  "a": 2,
  "e": "This is bacterial lactational mastitis: a tender segmental red area with systemic upset, worsening despite 24 hours of effective milk removal. Continuing milk removal is the central step, because stasis drives the inflammation; stopping feeding worsens it and does not shorten the illness. Flucloxacillin 500 mg four times daily is the usual first-line agent against Staphylococcus aureus, with a macrolide if penicillin-allergic, and review at 24 to 48 hours. Failure to improve then should prompt imaging for an abscess. Aspiration is for a collection, not for cellulitic mastitis, and suppressing lactation is not a treatment for mastitis. Milder inflammatory mastitis without systemic upset can settle with milk removal, cold packs and analgesia, reserving antibiotics for bacterial mastitis.",
  "s": "https://www.nhs.uk/conditions/mastitis/",
  "k": "In lactational mastitis keep the milk moving and add flucloxacillin; do not stop breastfeeding.",
  "s2": "https://www.bfmed.org/assets/DOCUMENTS/PROTOCOLS/36-mitchell-et-al-2022-academy-of-breastfeeding-medicine-clinical-protocol-36-the-mastitis-spectrum-revised-2022.pdf"
 },
 {
  "t": "Breast & Lactation",
  "q": "Six weeks after birth, a woman reports that her right breast has become larger and firmer over three weeks. The skin over the breast is red and thickened with an orange-peel appearance. She completed a two-week course of flucloxacillin one week ago with no improvement. She is afebrile, the breast is not tender and there is no fluctuant area. Which is the most appropriate next step?",
  "o": [
   "A further two-week course of flucloxacillin",
   "Ultrasound-guided aspiration of the affected area",
   "Reassurance that this is resolving lactational mastitis",
   "Arrange mammography in six months",
   "Referral to the breast clinic on a suspected cancer pathway"
  ],
  "a": 4,
  "e": "Diffuse firm enlargement with peau d'orange, no fever, no focal tenderness and no response to antibiotics points away from infection and towards inflammatory breast cancer. Inflammatory breast cancer presents with rapid onset of erythema, oedema and peau d'orange, often without a discrete lump; it is a clinical diagnosis, and imaging with ultrasound and core biopsy follows referral. NICE NG12 advises considering a suspected cancer pathway referral for breast cancer in people with skin changes that suggest breast cancer. Another antibiotic course, aspiration or a delayed mammogram would all postpone diagnosis. Mastitis that does not respond to antibiotics, or that recurs in the same segment, also needs assessment for an underlying mass.",
  "s": "https://www.nice.org.uk/guidance/ng12/chapter/Recommendations",
  "k": "A red, firm breast that is afebrile, non-tender and unresponsive to antibiotics needs urgent cancer referral, not more antibiotics.",
  "s2": "https://www.ncbi.nlm.nih.gov/books/NBK564324/"
 },
 {
  "t": "Labour & Fetal Physiology",
  "q": "A woman attends for a growth scan at 32+2 weeks. The estimated fetal weight is on the 8th centile and the abdominal circumference on the 9th centile, both consistent with her dates. The umbilical artery pulsatility index is on the 50th centile, the amniotic fluid volume is normal and growth velocity since the 28-week scan has been normal. She is well, with blood pressure 112/70 mmHg and no proteinuria. Which is the most appropriate plan?",
  "o": [
   "Continue two-weekly biometry and umbilical artery Doppler, with birth considered at 39+0 weeks",
   "Give antenatal corticosteroids and plan birth within 48 hours",
   "Arrange induction of labour at 37+0 weeks",
   "Repeat the growth scan in four weeks and otherwise continue routine antenatal care",
   "Offer caesarean birth at 34 weeks after a course of corticosteroids"
  ],
  "a": 0,
  "e": "A fetus below the 10th centile is small for gestational age; growth restriction means pathological restriction of growth, and small size alone does not settle that question. If growth restriction has been excluded, as it is here with a normal umbilical artery pulsatility index, normal liquor, normal growth velocity and no maternal disease, the fetus follows the small-for-gestational-age pathway, and those features are reassessed at each scan. In small-for-gestational-age fetuses, RCOG Green-top Guideline 31 recommends biometry every two weeks, with umbilical artery Doppler at diagnosis and at least every two weeks thereafter. When growth restriction is excluded and the estimated fetal weight is between the 3rd and 10th centiles, birth before 39+0 weeks is recommended only if another feature is present, such as maternal disease, reduced fetal movements, abnormal Doppler, falling growth velocity or an abnormal cardiotocograph. Birth is then considered at 39+0 weeks and should be completed by 39+6. A four-week interval belongs to routine moderate-risk surveillance, not to a fetus already below the 10th centile.",
  "s": "https://www.rcog.org.uk/gtg31",
  "k": "If FGR has been excluded, a fetus below the 10th centile with a normal Doppler, normal liquor and normal growth velocity follows the SGA pathway: scan every two weeks, plan birth around 39 weeks, and reassess if any reassuring feature changes."
 },
 {
  "t": "Labour & Fetal Physiology",
  "q": "A growth scan at 34+3 weeks shows an estimated fetal weight on the 4th centile. The umbilical artery pulsatility index is above the 95th centile. The amniotic fluid volume and cardiotocograph are normal, she has no medical condition and her blood pressure is normal. Which is the most appropriate plan for the timing of birth?",
  "o": [
   "Continue surveillance and plan birth at 39+0 weeks",
   "Arrange immediate caesarean birth",
   "Give antenatal corticosteroids and plan birth at 34+6 weeks",
   "Plan birth from 37+0 weeks, to be completed by 37+6 weeks",
   "Plan birth at 41 weeks if surveillance remains normal"
  ],
  "a": 3,
  "e": "This fetus meets the consensus definition of late fetal growth restriction: at or after 32 weeks, an estimated fetal weight below the 10th centile together with an umbilical artery pulsatility index above the 95th centile satisfies two of the guideline's Table 1 criteria. For late growth restriction, Green-top Guideline 31 recommends that birth be initiated from 37+0 weeks and completed by 37+6 weeks, because stillbirth risk rises with advancing gestation while the risks of prematurity fall. Continuing to 39 weeks is the plan for a small-for-gestational-age fetus in whom growth restriction has been excluded, not for this one. Immediate birth at 34 weeks is not indicated while the cardiotocograph and liquor volume are normal; the fetus needs continued surveillance of growth and wellbeing until birth.",
  "s": "https://www.rcog.org.uk/gtg31",
  "k": "Late growth restriction: birth from 37+0 to 37+6 weeks, with continued surveillance until then."
 },
 {
  "t": "Clinical Governance & Audit",
  "q": "A maternity unit wants to reduce the number of retained vaginal swabs. The team introduces a new swab-count checklist on one theatre list, records checklist compliance and the number of count discrepancies for two weeks, then modifies the checklist and tests it on two further lists before introducing it in every theatre. Which approach does this describe?",
  "o": [
   "A clinical audit cycle",
   "Plan, do, study, act cycles",
   "Root cause analysis",
   "A never-event review",
   "A case-control study"
  ],
  "a": 1,
  "e": "Testing a change on a small scale, measuring the effect, adapting the change and testing it again before wider spread is the plan, do, study, act cycle within the model for improvement. A clinical audit cycle measures practice against an agreed standard and re-audits after a change, but it does not itself build repeated small-scale tests of a change. Root cause analysis and never-event review are retrospective investigations of an incident that has already caused harm or a serious patient safety event, not a prospective test of an improvement. The distinguishing feature here is the repeated test-and-adapt loop before implementation.",
  "s": "https://aqua.nhs.uk/wp-content/uploads/2023/07/qsir-pdsa-cycles-model-for-improvement.pdf",
  "k": "Small-scale test, measure, adapt and retest before spread is a PDSA cycle; audit compares practice with a standard."
 },
 {
  "t": "Immunology & Haematology",
  "q": "A woman in her first pregnancy is group O, RhD negative, and her antenatal antibody screen has been negative throughout. Her baby, born at term, is group A, RhD positive, and develops jaundice at 18 hours with a bilirubin above the treatment threshold. The baby's direct antiglobulin test is weakly positive. Which mechanism best explains the jaundice?",
  "o": [
   "Placental transfer of maternal IgM anti-A",
   "Anti-D produced during this pregnancy",
   "Anti-Kell alloimmunisation",
   "Physiological jaundice of the newborn",
   "Placental transfer of maternal IgG anti-A"
  ],
  "a": 4,
  "e": "Group O mothers have pre-existing anti-A and anti-B, and the IgG fraction crosses the placenta and coats fetal red cells; this is why ABO haemolytic disease can affect a first pregnancy, unlike Rh disease, which needs sensitisation first. IgM anti-A is a pentamer and does not cross the placenta. A negative antibody screen excludes anti-D and other clinically significant red cell antibodies, and anti-D cannot appear before sensitisation. Physiological jaundice appears after 24 hours and rarely exceeds a treatment threshold at 18 hours. ABO disease is usually mild, with a weakly positive direct antiglobulin test and spherocytes on the film, and it does not respond to anti-D prophylaxis.",
  "s": "https://www.ncbi.nlm.nih.gov/books/NBK557423/",
  "k": "Group O mother, first pregnancy, early jaundice, negative antibody screen: IgG anti-A, not anti-D."
 }
];
  batch.forEach(function(q){ QUESTIONS.push(q); });
})();
