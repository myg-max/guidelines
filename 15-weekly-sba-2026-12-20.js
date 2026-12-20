/* 20 December 2026: reviewed Part 1 weekly SBA batch. */
(function(){
  if (typeof QUESTIONS === "undefined" || QUESTIONS.length <= 50) return;
  var batch = [
  {
    "t": "Data Interpretation",
    "q": "A retrospective audit compares a new postoperative physiotherapy pathway with usual care after major gynaecological surgery. Patients are classified before surgery as at high or low risk of delayed mobilisation. The numbers who did not walk by postoperative day 1 are: High risk: 36 of 90 on the new pathway; 5 of 10 with usual care. Low risk: 1 of 10 on the new pathway; 18 of 90 with usual care. Overall: 37 of 100 on the new pathway; 23 of 100 with usual care. Which is the best interpretation of the reversal between the crude and stratified results?",
    "o": [
      "Baseline risk modifies the effect on the risk-difference scale because the direction of association differs between the two risk groups.",
      "The new pathway is associated with more delayed mobilisation in each risk group.",
      "The new-pathway group contains more high-risk patients, so the crude comparison is distorted by baseline risk.",
      "The crude comparison is preferable because the two pathways include equal numbers of patients overall.",
      "The stratified rates prove that the new pathway prevents delayed mobilisation."
    ],
    "a": 2,
    "e": "The crude rate is higher on the new pathway (37% vs 23%). Within each stratum the association reverses: 40% vs 50% in high-risk patients and 10% vs 20% in low-risk patients. Both stratum-specific risk differences are −10 percentage points, so the data do not show effect modification on that scale. The new pathway included 90 high-risk patients; usual care included only 10. Equal total group sizes do not balance that difference. As this was a retrospective audit, stratification for one variable does not establish causality.",
    "s": "https://www.cdc.gov/field-epi-manual/php/chapters/analyze-interpret-data.html",
    "k": "A baseline imbalance can reverse the crude association even when both strata point in the same direction."
  },
  {
    "t": "Data Interpretation",
    "q": "Twenty maternity units are randomly allocated to use either a new postnatal discharge checklist or their usual checklist. Each unit contributes records for 100 women. Within a unit, outcomes are positively correlated. The investigators analyse all 2,000 records as if the women's outcomes were independent. Compared with an analysis that properly accounts for clustering, what is the likely problem with the reported 95% confidence interval for the treatment effect?",
    "o": [
      "It is too wide because the number of maternity units has been overestimated.",
      "Its width is unaffected because all units contribute the same number of women.",
      "Its width is unaffected because the maternity units were randomly allocated.",
      "It is too narrow because the effective amount of independent information is overestimated.",
      "It cannot be calculated because randomisation was at unit level."
    ],
    "a": 3,
    "e": "Outcomes from women at the same maternity unit share information. With positive within-unit correlation, treating 2,000 records as independent typically underestimates the standard error and makes the interval too narrow. Equal unit sizes and random allocation do not remove that correlation. An analysis at the unit level or an appropriately specified cluster-adjusted individual-level analysis can produce an interval.",
    "s": "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-23",
    "k": "Ignoring positive within-cluster correlation makes a cluster trial look more precise than it is."
  },
  {
    "t": "Data Interpretation",
    "q": "In a fictional trial of screening for a gynaecological cancer, one group is invited for screening and the other receives usual care. Among those diagnosed, five-year survival from diagnosis is higher in the invited group. In the explanation being tested, screening moves the date of diagnosis earlier for affected women but does not change their date of death. What explains the apparent gain in survival?",
    "o": [
      "Lead-time bias",
      "Length bias",
      "Overdiagnosis",
      "Confounding by baseline cancer risk",
      "Loss-to-follow-up bias"
    ],
    "a": 0,
    "e": "Starting the survival clock at an earlier diagnosis adds time to measured survival without extending life. Length bias is preferential detection of slower-growing disease. Overdiagnosis is detection of disease that would not have become clinically apparent in the person's lifetime. The scenario does not rely on unequal baseline risk or loss to follow-up. To assess whether screening saves lives, compare cancer-specific mortality in the randomised groups, not survival from diagnosis among cases.",
    "s": "https://www.cancer.gov/about-cancer/screening/research/what-screening-statistics-mean",
    "k": "Earlier diagnosis can increase measured survival without postponing death."
  },
  {
    "t": "Biochemistry",
    "q": "At a preconception visit, a woman has macrocytosis, borderline serum vitamin B12 and folate results, and normal renal function. Which additional finding most strongly favours vitamin B12 deficiency over isolated folate deficiency?",
    "o": [
      "Raised plasma homocysteine",
      "Hypersegmented neutrophils",
      "A low reticulocyte count",
      "Macro-ovalocytes on the blood film",
      "Raised serum methylmalonic acid"
    ],
    "a": 4,
    "e": "Vitamin B12 is a cofactor for methylmalonyl-CoA mutase, which converts L-methylmalonyl-CoA to succinyl-CoA. B12 deficiency can therefore raise methylmalonic acid; isolated folate deficiency does not block this reaction. Homocysteine can rise in either deficiency, and either can produce a megaloblastic blood film and an inappropriately low reticulocyte count. Renal impairment can also raise methylmalonic acid, which is why renal function is specified.",
    "s": "https://ods.od.nih.gov/factsheets/vitaminb12-healthprofessional/",
    "k": "In this differential, raised methylmalonic acid favours B12 deficiency; raised homocysteine does not distinguish B12 from folate deficiency."
  },
  {
    "t": "Biochemistry",
    "q": "A woman has metabolic acidosis after gynaecological surgery. Serum sodium is 140 mmol/L, potassium 4 mmol/L, chloride 103 mmol/L and bicarbonate 13 mmol/L. Serum albumin is normal. The laboratory calculates the anion gap without potassium and uses a reference interval of 4–13 mmol/L. Which result is correct?",
    "o": [
      "13 mmol/L, within range",
      "24 mmol/L, elevated",
      "28 mmol/L, elevated",
      "37 mmol/L, elevated",
      "50 mmol/L, elevated"
    ],
    "a": 1,
    "e": "The potassium-free anion gap is sodium − (chloride + bicarbonate) = 140 − (103 + 13) = 24 mmol/L. That is above the stated upper limit. A result of 28 mmol/L would include potassium. The value of 37 mmol/L omits bicarbonate; 50 mmol/L results from adding rather than subtracting it. The 13 mmol/L value is the bicarbonate result, not the gap. The raised gap indicates excess unmeasured anions but does not by itself identify their source.",
    "s": "https://www.rcpa.edu.au/manuals/rcpa-manual/pathology-tests/a/anion-gap",
    "k": "Without potassium, the anion gap is Na − (Cl + HCO₃); interpret it against the laboratory's own interval."
  },
  {
    "t": "Biochemistry",
    "q": "A woman attending a fertility clinic takes a high-dose biotin supplement. Her serum sample gives normal thyroid results on a platform unaffected by biotin. The laboratory runs the same sample on a susceptible streptavidin–biotin platform that uses a sandwich assay for TSH and a competitive assay for free T4. Which pattern of interference is expected on the susceptible platform?",
    "o": [
      "Falsely raised TSH and falsely lowered free T4",
      "Falsely lowered TSH and falsely lowered free T4",
      "Falsely raised TSH and falsely raised free T4",
      "Falsely lowered TSH and falsely raised free T4",
      "True suppression of TSH and true elevation of free T4"
    ],
    "a": 3,
    "e": "Excess biotin can block capture of assay complexes on streptavidin, reducing the measured signal. In the susceptible sandwich assay, signal rises with TSH concentration, so reduced signal reads as falsely low TSH. In the susceptible competitive assay, signal falls as free T4 concentration rises, so reduced signal reads as falsely high free T4. The discrepancy on the same sample reflects the assay design rather than a real change in thyroid function. Not all testing platforms are susceptible.",
    "s": "https://myadlm.org/science-and-research/academy-guidance/biotin-interference-in-laboratory-tests",
    "k": "On susceptible assays, biotin can mimic hyperthyroidism: falsely low TSH and falsely high free T4.",
    "s2": "https://www.thyroid.org/patient-thyroid-information/ct-for-patients/january-2022/vol-15-issue-1-p-7-8/"
  }
];
  batch.forEach(function(q){ QUESTIONS.push(q); });
})();
