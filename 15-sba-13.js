/* MRCOG Part 1: additional Data Interpretation questions (Muse, merged 2026-12-15).
   Deduplicated against the live bank (original 1032 + Instinct's 30 Data Interpretation
   + 2 illustrated): of Muse's 40, only these 9 test a skill not already covered.
   Wiring mirrors 15-p1-data-interpretation.js: this file is loaded after 15-gate.js,
   so on the free plan QUESTIONS has already been trimmed to 50 and nothing is added;
   on the full plan the questions are appended. The EMQ_THEMES guard keeps them out of
   the free-trial mock bank rebuild in 15-mock.js (which re-evaluates 15-sba-*.js
   files in isolation), exactly like P1_ADDITIONS, so saved mock migration is unchanged.
   Full-plan mocks use QUESTIONS and therefore include these questions. */
var P1_DI_EXTRA=[
 {
  "t": "Data Interpretation",
  "q": "A test for ectopic pregnancy has sensitivity 90% and specificity 80%. What is the negative likelihood ratio (LR-)?",
  "o": [
   "0.125",
   "4.5",
   "0.10",
   "0.20",
   "1.125"
  ],
  "a": 0,
  "e": "LR- = (1 - sensitivity) / specificity = (1 - 0.90)/0.80 = 0.10/0.80 = 0.125. A negative result substantially reduces the odds of disease.",
  "s": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11838712/",
  "k": "LR− = (1 − sensitivity) / specificity; values well below 1 lower the odds after a negative result.",
  "why": [
   "Correct: (1-0.90)/0.80=0.10/0.80=0.125.",
   "This is LR+, sensitivity/(1-specificity).",
   "This is 1-sensitivity alone, without dividing by specificity.",
   "This is 1-specificity, the false-positive rate.",
   "This is sensitivity/specificity, not LR-."
  ]
 },
 {
  "t": "Data Interpretation",
  "q": "In a case-control study of endometriosis and prior exposure: cases: 40 exposed, 60 unexposed; controls: 20 exposed, 80 unexposed. What is the odds ratio?",
  "o": [
   "1.0",
   "2.0",
   "0.38",
   "2.67",
   "4.0"
  ],
  "a": 3,
  "e": "OR = (40/60) / (20/80) = (40 x 80)/(60 x 20) = 3200/1200 = 2.67. The odds of exposure are about 2.7 times higher in cases than controls.",
  "s": "Source: Kirkwood BR and Sterne JAC. Essential Medical Statistics, 2nd edition, Blackwell — epidemiological measures and study design",
  "k": "Case-control odds ratio = (exposed cases × unexposed controls) / (unexposed cases × exposed controls).",
  "why": [
   "An OR of 1 would mean equal exposure odds in cases and controls.",
   "This is the ratio of exposed cases to exposed controls (40/20), ignoring the unexposed.",
   "This is approximately the inverse, 1/2.67.",
   "Correct: (40x80)/(60x20)=3200/1200=2.67.",
   "This incorrectly compares only selected cells of the table."
  ]
 },
 {
  "t": "Data Interpretation",
  "q": "An adverse effect occurs in 3% of treated women and 1% of controls. What is the number needed to harm (NNH)?",
  "o": [
   "33",
   "50",
   "100",
   "2",
   "150"
  ],
  "a": 1,
  "e": "Absolute risk increase = 3% minus 1% = 2 percentage points (0.02). NNH = 1/0.02 = 50: one expected additional harm per 50 women treated instead of receiving control over the same follow-up period.",
  "s": "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-15",
  "k": "NNH = 1 / absolute risk increase. State the comparator and follow-up period.",
  "why": [
   "This is 1/0.03, ignoring the background risk in controls.",
   "Correct: 1/(0.03-0.01)=1/0.02=50.",
   "This is 1/0.01, the control risk alone.",
   "This is the absolute risk increase in percentage points, not its reciprocal.",
   "This would correspond to an absolute increase of about 0.67%."
  ]
 },
 {
  "t": "Data Interpretation",
  "q": "A screening programme preferentially detects slow-growing, indolent tumours, while fast-growing tumours present clinically between screens. Screen-detected cases therefore have a better prognosis. What is this called?",
  "o": [
   "Lead-time bias",
   "Recall bias",
   "Selection bias",
   "Length-time bias",
   "Immortal time bias"
  ],
  "a": 3,
  "e": "Length-time bias: screening is more likely to catch disease with a long preclinical detectable phase, i.e. slow-growing disease with intrinsically better prognosis, making screening look more effective than it is.",
  "s": "https://www.cancer.gov/about-cancer/screening/research/what-screening-statistics-mean",
  "k": "Length-time bias: screening preferentially detects slow-growing disease with a better prognosis.",
  "why": [
   "Lead-time bias is earlier diagnosis without changed death date.",
   "Recall bias is differential memory of exposure.",
   "Selection bias is about who enters or remains in a study.",
   "Correct: preferential detection of slow-growing disease is length-time bias.",
   "Immortal time bias arises from misclassifying follow-up time in cohort studies."
  ]
 },
 {
  "t": "Data Interpretation",
  "q": "A measurement has a standard deviation of 20 in a sample of 100 women. What is the standard error of the mean (SEM)?",
  "o": [
   "20",
   "0.2",
   "200",
   "10",
   "2"
  ],
  "a": 4,
  "e": "SEM = SD / sqrt(n) = 20 / sqrt(100) = 20/10 = 2. The SEM describes precision of the sample mean, whereas the SD describes spread of individual values.",
  "s": "https://itl.nist.gov/div898/handbook/eda/section3/eda352.htm",
  "k": "Standard error of the mean = standard deviation / √n.",
  "why": [
   "This is the SD itself, not the SEM.",
   "This divides by n instead of sqrt(n): 20/100.",
   "This multiplies instead of dividing.",
   "This divides by 2 rather than sqrt(100)=10.",
   "Correct: 20/sqrt(100)=20/10=2."
  ]
 },
 {
  "t": "Data Interpretation",
  "q": "Birthweight in a population is approximately normally distributed with mean 100 units and standard deviation 15 units on a standardised scale. Approximately 95% of values lie within which range?",
  "o": [
   "85 to 115",
   "70 to 130",
   "55 to 145",
   "100 to 130",
   "40 to 160"
  ],
  "a": 1,
  "e": "For a normal distribution about 95% of values lie within mean +/- 2 SD (more precisely 1.96 SD). Here 100 +/- 2x15 = 100 +/- 30, i.e. 70 to 130. Mean +/- 1 SD (85 to 115) contains about 68%.",
  "s": "https://itl.nist.gov/div898/handbook/pmc/section5/pmc51.htm",
  "k": "About 95% of a normal distribution lies within mean ± 2 standard deviations.",
  "why": [
   "This is mean +/- 1 SD, containing about 68% of values.",
   "Correct: mean +/- 2 SD = 100 +/- 30 = 70 to 130, about 95%.",
   "This is mean +/- 3 SD, containing about 99.7%.",
   "This is only the upper half of the interval.",
   "This is mean +/- 4 SD, far wider than 95%."
  ]
 },
 {
  "t": "Data Interpretation",
  "q": "A diagnostic test has an area under the ROC curve (AUC) of 0.85. How should this be interpreted?",
  "o": [
   "Good discrimination; an AUC of 0.5 would indicate no discrimination beyond chance",
   "The test is correct in 85% of individual patients in every population",
   "Sensitivity and specificity are both 85% at every threshold",
   "An AUC of 0.5 indicates a perfect test",
   "The positive predictive value is 85%"
  ],
  "a": 0,
  "e": "ROC AUC summarises ranking across thresholds. It equals the probability that a randomly chosen person with the condition scores higher than one without it, plus half the probability of a tie. An AUC of 0.5 is chance-level aggregate discrimination in the stated direction, 1.0 is perfect and values below 0.5 are possible when ranking tends in the opposite direction. An AUC of 0.85 indicates good discrimination, not calibration, predictive value or percent correct.",
  "s": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11838712/",
  "k": "ROC AUC measures ranking, not calibration or percent correct: probability of correctly ordered pairs plus half the tie probability.",
  "why": [
   "Correct: AUC 0.85 is good discrimination and 0.5 is chance.",
   "AUC is a ranking/discrimination measure, not overall percent correct in a population.",
   "Sensitivity and specificity vary with the chosen threshold along the curve.",
   "An AUC of 0.5 is chance; 1.0 is perfect.",
   "PPV depends on prevalence and threshold, and is not the AUC."
  ]
 },
 {
  "t": "Data Interpretation",
  "q": "On a Kaplan-Meier survival plot after treatment for gynaecological cancer, what do the steps down and the small vertical ticks represent, and how are two curves usually compared?",
  "o": [
   "Steps are censoring; ticks are deaths; compared by t-test",
   "Steps are recruitment; ticks are deaths; compared by chi-squared test",
   "Steps are deaths; ticks are recruitment; compared by correlation",
   "Steps are censoring; ticks are recruitment; compared by ANOVA",
   "Steps are events (e.g. deaths); ticks are censored observations; curves compared by the log-rank test"
  ],
  "a": 4,
  "e": "In Kaplan-Meier plots the curve steps down at each event time; censored patients (alive/lost at last follow-up) are shown as ticks and leave the risk set without an event. The log-rank test compares whole survival curves.",
  "s": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7941573/",
  "k": "Kaplan–Meier steps are events, ticks are censored observations, and curves are compared with the log-rank test.",
  "why": [
   "Steps are events, not censoring, and a t-test ignores censoring.",
   "Steps are events during follow-up, not recruitment.",
   "Ticks are censored observations, not recruitment, and correlation does not compare survival curves.",
   "Steps mark events, not censoring. Ticks mark censoring, not recruitment; censored participants leave the risk set then without an event. ANOVA is not the standard comparison.",
   "Correct: steps=events, ticks=censored, log-rank test compares curves."
  ]
 },
 {
  "t": "Data Interpretation",
  "q": "In a box plot of haemoglobin values, what do the line inside the box, the box itself, and points beyond the whiskers represent?",
  "o": [
   "Mean; standard deviation; censored values",
   "Median; interquartile range; outliers",
   "Mode; range; missing values",
   "Median; 95% confidence interval; censored values",
   "Mean; interquartile range; true values that must be deleted"
  ],
  "a": 1,
  "e": "The line is the median; the box spans Q1 to Q3 (the IQR). Tukey whiskers extend to the most extreme observed values within the fences Q1 minus 1.5 times IQR and Q3 plus 1.5 times IQR. Values beyond the fences are plotted as potential outliers. Investigate them, do not automatically delete them. Other box plots may use different whisker rules.",
  "s": "https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm",
  "k": "Tukey box plot: median line, IQR box, whiskers to the last observations within 1.5 IQR fences, potential outliers beyond.",
  "why": [
   "The line is the median, not the mean, and points are outliers, not censored values.",
   "Correct: line=median, box=IQR, points beyond whiskers=outliers.",
   "The line is not the mode and the box is not the full range.",
   "The box is the IQR, not a confidence interval for the mean.",
   "The line is the median, and outliers must not be deleted automatically."
  ],
  "revisedStem": "In a Tukey box plot of haemoglobin values, what do the line inside the box, the box itself and points beyond the whiskers represent?"
 }
];
if(typeof QUESTIONS!=="undefined"&&typeof EMQ_THEMES!=="undefined"&&QUESTIONS.length>50){QUESTIONS.push.apply(QUESTIONS,P1_DI_EXTRA);}
