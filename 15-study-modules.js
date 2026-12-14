/* MRCOG Part 1 study grouping. Leave question stems and legacy topics unchanged. */
(function(){
'use strict';
var groups={
  'Anatomy':['Anatomy'],
  'Embryology':['Embryology','Placenta & Fetal Development'],
  'Genetics':['Genetics'],
  'Physiology & Biophysics':['Physiology','Labour & Fetal Physiology','Biophysics & Imaging','Physiology of Pregnancy','Bone, Menopause & General Physiology','Cardiovascular Physiology','Physiology of Labour','Neonatal Physiology','Breast & Lactation','Liver & Gastrointestinal'],
  'Reproductive Endocrinology':['Reproductive Endocrinology','Endocrinology','Menstrual Cycle & Contraception'],
  'Biochemistry':['Biochemistry','Biochemistry & Acid-base'],
  'Microbiology & Immunology':['Microbiology','Microbiology & Immunology','Immunology'],
  'Pathology & Haematology':['Pathology','Haematology','Immunology & Haematology'],
  'Pharmacology':['Pharmacology'],
  'Statistics & Epidemiology':['Statistics','Statistics & Epidemiology','Epidemiology & Statistics'],
  'Clinical Practice & Governance':['Ethics & Law','Ethics, Consent & Governance','Neonatal & Childhood','Clinical Governance & Audit'],
  'Data Interpretation':['Data Interpretation']
};
var lookup=Object.create(null);
Object.keys(groups).forEach(function(m){groups[m].forEach(function(t){lookup[t]=m;});});
window.p1Modules=Object.keys(groups);
window.p1Module=function(q){return lookup[q.t]||q.t;};
})();
/* Short revision prompts; not a substitute for the full explanations. */
window.p1ModuleSummary={
  'Anatomy':['Trace each pelvic nerve from its roots to its target and predict the deficit when it is injured.','Follow the ureter through the pelvis and identify where it passes beneath the uterine artery.','Revise organ-specific routes of pelvic lymphatic drainage rather than assuming a single drainage basin.'],
  'Embryology':['Separate the fetal and maternal contributions to the placenta.','When interpreting a congenital anomaly, identify the developmental step that failed: formation, fusion or resorption.','Compare derivatives of the paramesonephric ducts, mesonephric ducts and urogenital sinus.'],
  'Genetics':['Draw a pedigree and condition on the person’s phenotype before assigning a Mendelian probability.','Distinguish chromosomal number changes from structural rearrangements.','A screening result estimates risk; it does not by itself establish a fetal diagnosis.'],
  'Physiology & Biophysics':['Distinguish normal maternal physiological adaptation from a pathological change.','Read the axes, units and time window before interpreting a physiological trace.','Link each labour or lactation hormone to the specific process it affects.'],
  'Reproductive Endocrinology':['Separate endocrine feedback from the direct effect of a hormone on its target.','Place the LH surge and progesterone rise in the correct sequence around ovulation.','When interpreting gonadotrophins, assess them alongside the relevant ovarian hormone level and life stage.'],
  'Biochemistry':['In an acid–base question, identify the primary disturbance before evaluating compensation.','Trace the substrate and product at a blocked enzyme step.','Distinguish a measured concentration from a rate or percentage change.'],
  'Microbiology & Immunology':['Match the specimen and test to the suspected organism and the timing of the illness.','Distinguish IgG-mediated transplacental effects from local mucosal defence.','Separate colonisation from infection and innate defence from adaptive responses.'],
  'Pathology & Haematology':['Link the histological change to its clinical pattern rather than relying on a single keyword.','Compare the blood count, blood film and coagulation results before identifying the process.','Distinguish the mechanisms of anaemia: reduced production, blood loss and increased destruction.'],
  'Pharmacology':['Link the drug’s target to the therapeutic effect and important adverse effects.','Distinguish volume of distribution, clearance and half-life.','Separate loading-dose reasoning from maintenance-dose reasoning.'],
  'Statistics & Epidemiology':['Check the denominator before comparing risks, odds or rates.','The null is 1 for a ratio and 0 for a difference.','Consider the direction of bias and whether the confidence interval includes clinically important effects.'],
  'Clinical Practice & Governance':['Assess consent and capacity for the specific decision, rather than assuming incapacity from disagreement.','Distinguish an audit of practice against a standard from a study designed to generate new evidence.','Check which legal and professional framework the question specifies.'],
  'Data Interpretation':['For a diagnostic table, use the denominator that matches the question: disease status for sensitivity and specificity, test result for predictive values.','Compare absolute and relative changes separately, and label percentage points correctly.','In a forest plot, compare each confidence interval with the null line before interpreting it.','For incidence rates, use person-time at risk and report the units.']
};
