var P1_ADDITIONS=[
  {
    "t": "Data Interpretation",
    "q": "An audit of a fictional screening pathway reports the results shown below. If only test-positive patients are referred, how many referrals are needed per confirmed case detected?",
    "o": [
      "1.25",
      "2",
      "2.5",
      "5",
      "10"
    ],
    "a": 2,
    "e": "There are 60 + 90 = 150 referrals and 60 confirmed cases among them. Thus 150/60 = 2.5 referrals per case detected. The 20 false negatives are not detected by this pathway.",
    "s": "https://www.ncbi.nlm.nih.gov/books/NBK98249/table/appendix.t1/",
    "k": "Referrals per detected case = all positive tests divided by true positives.",
    "fig": "15-figures/di-01.svg",
    "alt": "Positive: 60 with the condition, 90 without. Negative: 20 with the condition, 830 without."
  },
  {
    "t": "Data Interpretation",
    "q": "Two thresholds for a fictional screening test yield these results in the same cohort. Lower threshold: 84 true positives and 180 false positives. Higher threshold: 70 true positives and 60 false positives. What is the effect of switching to the higher threshold?",
    "o": [
      "14 fewer cases detected and 120 fewer false positives",
      "14 more cases detected and 120 fewer false positives",
      "14 fewer cases detected and 120 more false positives",
      "120 fewer cases detected and 14 fewer false positives",
      "120 more cases detected and 14 more false positives"
    ],
    "a": 0,
    "e": "The higher threshold detects 84 − 70 = 14 fewer cases and produces 180 − 60 = 120 fewer false positives. It trades some sensitivity for improved specificity in this cohort.",
    "s": "https://www.ncbi.nlm.nih.gov/books/NBK98249/table/appendix.t1/",
    "k": "Compare absolute losses and gains between screening thresholds."
  },
  {
    "t": "Data Interpretation",
    "q": "In a fictional randomised study, 18 of 300 patients receiving an intervention and 30 of 300 controls develop the primary outcome. If both rates apply to a similar group of 750 patients, how many fewer events are expected if all 750 receive the intervention rather than standard care?",
    "o": [
      "12",
      "18",
      "25",
      "30",
      "300"
    ],
    "a": 3,
    "e": "The control risk is 10% and intervention risk 6%. The absolute difference is 4 percentage points. Applied to 750 patients, 750 × 0.04 = 30 fewer expected events, assuming these risks apply.",
    "s": "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-06",
    "k": "Multiply the absolute risk reduction by the applicable population size."
  },
  {
    "t": "Data Interpretation",
    "q": "A study reports a risk ratio of 0.76 (95% CI 0.54 to 1.06) for a harmful outcome. Which statement best describes the reported interval?",
    "o": [
      "It excludes no difference",
      "It excludes a relative risk increase of 1%",
      "It ranges from a 46% relative decrease to a 6% relative increase",
      "It proves exactly a 24% relative decrease",
      "It ranges from a 54% relative decrease to a 106% relative increase"
    ],
    "a": 2,
    "e": "Relative change is RR − 1. The bounds are −0.46 and +0.06. The interval crosses the null ratio of 1, so it allows no difference as well as benefit and harm.",
    "s": "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-06",
    "k": "Convert risk-ratio bounds to relative changes by subtracting 1."
  },
  {
    "t": "Data Interpretation",
    "q": "Two trials compare an intervention with standard care. The risk ratio is 0.50 in both. Control risks are 2% in trial A and 12% in trial B. What are the absolute risk reductions in A and B?",
    "o": [
      "1 and 6 percentage points",
      "2 and 12 percentage points",
      "4 and 24 percentage points",
      "50 percentage points in both",
      "1 and 12 percentage points"
    ],
    "a": 0,
    "e": "A risk ratio of 0.50 halves each control risk: 2% becomes 1% and 12% becomes 6%. The reductions are 1 and 6 percentage points respectively.",
    "s": "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-06",
    "k": "The same relative effect can mean different absolute benefits."
  },
  {
    "t": "Genetics",
    "q": "The pedigree shows the first child of I-1 and I-2 has an autosomal recessive condition. II-2 has tested negative for the familial variant and II-3 is not affected but has not been tested. Assume both parents carry one copy of the same variant and penetrance is complete. What is the probability that II-3 carries one copy?",
    "o": [
      "1 in 4",
      "1 in 3",
      "1 in 2",
      "2 in 3",
      "3 in 4"
    ],
    "a": 3,
    "e": "Each child of two heterozygotes has a 1:2:1 chance of carrying zero, one, or two copies. Complete penetrance excludes the two-copy genotype in II-3. Two of the remaining three equally likely allele combinations are heterozygous. The sister’s result does not change this independent probability.",
    "s": "https://medlineplus.gov/genetics/understanding/inheritance/inheritancepatterns/",
    "k": "Among unaffected children of two heterozygotes, the carrier probability is 2 in 3.",
    "fig": "15-figures/pedigree-01.svg",
    "alt": "Generation I: unaffected parents I-1 and I-2. Their children: affected II-1, unaffected II-2 and unaffected II-3."
  },
  {
    "t": "Data Interpretation",
    "q": "A test has the same sensitivity (80%) and specificity (90%) at two clinics. The condition is present in 10% of 1,000 patients at clinic A and 30% of 1,000 at clinic B. How many more true positives per 1,000 tested does clinic B expect?",
    "o": [
      "80",
      "120",
      "140",
      "160",
      "200"
    ],
    "a": 3,
    "e": "Expected true positives are 0.8 × 100 = 80 at A and 0.8 × 300 = 240 at B. The difference is 160 per 1,000 tests.",
    "s": "https://www.ncbi.nlm.nih.gov/books/NBK98249/table/appendix.t1/",
    "k": "Expected true positives = number with the condition × sensitivity."
  },
  {
    "t": "Data Interpretation",
    "q": "Among 180 patients referred after a positive test, 108 have the condition. A redesigned pathway gives 120 referrals, 90 with the condition. By how much does positive predictive value rise?",
    "o": [
      "10 percentage points",
      "15 percentage points",
      "18 percentage points",
      "25 percentage points",
      "40 percentage points"
    ],
    "a": 1,
    "e": "The previous PPV is 108/180 = 60%; the new PPV is 90/120 = 75%. The difference is 15 percentage points.",
    "s": "https://www.ncbi.nlm.nih.gov/books/NBK98249/table/appendix.t1/",
    "k": "Use confirmed cases divided by referrals when every referral follows a positive test."
  },
  {
    "t": "Data Interpretation",
    "q": "In a validation sample, test A and test B both detect 72 of 80 confirmed cases. Among 320 unaffected patients, A yields 48 positive tests and B yields 24. Which property is higher for B?",
    "o": [
      "Sensitivity only",
      "False-positive rate only",
      "False-negative rate only",
      "Specificity only",
      "Neither sensitivity nor specificity"
    ],
    "a": 3,
    "e": "Both tests have sensitivity 72/80 = 90%. B has fewer false positives in the same number of unaffected patients, so its specificity is higher (296/320 versus 272/320).",
    "s": "https://www.ncbi.nlm.nih.gov/books/NBK98249/table/appendix.t1/",
    "k": "Among people without disease, fewer false positives means greater specificity."
  },
  {
    "t": "Data Interpretation",
    "q": "A fictional pilot cohort includes 500 patients with 25 confirmed cases. A test misses five of the cases and has 50 false positives. How many test-negative patients have no disease?",
    "o": [
      "425",
      "450",
      "455",
      "475",
      "480"
    ],
    "a": 0,
    "e": "There are 500 − 25 = 475 patients without disease. Subtract 50 false positives: 425 true negatives.",
    "s": "https://www.ncbi.nlm.nih.gov/books/NBK98249/table/appendix.t1/",
    "k": "True negatives are all unaffected patients minus the false positives."
  },
  {
    "t": "Data Interpretation",
    "q": "In a screening evaluation, 30 patients have a positive result and 15 of them are true positives. Of 90 patients with a negative test, 10 have the condition. Which pair gives sensitivity and specificity, in that order?",
    "o": [
      "50% and 88.9%",
      "60% and 88.9%",
      "60% and 84.2%",
      "50% and 84.2%",
      "84.2% and 60%"
    ],
    "a": 2,
    "e": "There are 15 true positives and 10 false negatives, so sensitivity is 15/25 = 60%. There are 80 true negatives and 15 false positives, so specificity is 80/95 = 84.2%.",
    "s": "https://www.ncbi.nlm.nih.gov/books/NBK98249/table/appendix.t1/",
    "k": "Rebuild the table before choosing the sensitivity and specificity denominators."
  },
  {
    "t": "Data Interpretation",
    "q": "A diagnostic result changes pre-test odds of 1:4 to post-test odds of 1:2. What likelihood ratio does the result have?",
    "o": [
      "0.25",
      "0.5",
      "1",
      "2",
      "4"
    ],
    "a": 3,
    "e": "Divide post-test odds (0.5) by pre-test odds (0.25). The likelihood ratio is 2. The fractions here are odds, not probabilities.",
    "s": "https://www.ncbi.nlm.nih.gov/books/NBK557491/",
    "k": "Likelihood ratio = post-test odds divided by pre-test odds."
  },
  {
    "t": "Data Interpretation",
    "q": "A two-arm surgical safety trial records a complication in 9 of 600 intervention patients and 3 of 600 controls. If these risks apply, approximately how many patients must receive the intervention instead of control for one additional complication?",
    "o": [
      "6",
      "67",
      "100",
      "150",
      "200"
    ],
    "a": 2,
    "e": "The absolute excess is (9 − 3)/600 = 0.01. Its reciprocal is 100.",
    "s": "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-06",
    "k": "Number needed to harm is the reciprocal of the absolute increase in harmful outcome risk."
  },
  {
    "t": "Data Interpretation",
    "q": "A trial reports an adjusted mean difference of −3.0 days in hospital (95% CI −5.4 to −0.6). A reduction of at least 2 days was set as clinically important. What can the interval establish?",
    "o": [
      "It excludes no mean difference but includes reductions smaller than 2 days",
      "It establishes a reduction of at least 2 days",
      "It cannot exclude a mean increase in stay",
      "It proves all treated patients leave 3 days earlier",
      "It proves the reduction is clinically unimportant"
    ],
    "a": 0,
    "e": "The full interval is below zero, but its upper limit is −0.6 days, less than the required two-day reduction. The interval crosses the clinical importance threshold.",
    "s": "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-06",
    "k": "A confidence interval can exclude no effect while including clinically small effects."
  },
  {
    "t": "Data Interpretation",
    "q": "Trial X reports a risk ratio of 0.70 (95% CI 0.40 to 1.23). Trial Y reports 0.70 (95% CI 0.61 to 0.80), using the same outcome. What can you infer from the intervals alone?",
    "o": [
      "X has the larger relative benefit",
      "Y has the larger relative benefit",
      "Y is more precise, but the estimated relative effects are identical",
      "X is evidence of no effect",
      "Their absolute benefits are identical"
    ],
    "a": 2,
    "e": "Both point estimates are 0.70. Y has a narrower interval around that estimate and thus gives a more precise estimated ratio. Baseline risks are not supplied.",
    "s": "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-06",
    "k": "Distinguish the estimated effect from its precision."
  },
  {
    "t": "Data Interpretation",
    "q": "A trial records an adverse event in 2% of the intervention arm and 1% of the control arm. Which pair describes the change from control to intervention?",
    "o": [
      "1% relative increase and 100 percentage point increase",
      "50% relative increase and 1 percentage point increase",
      "100% relative increase and 1 percentage point increase",
      "100% relative increase and 2 percentage point increase",
      "1% relative increase and 1 percentage point increase"
    ],
    "a": 2,
    "e": "The absolute increase is 2% − 1% = 1 percentage point. The risk doubled, a relative increase of (2 − 1)/1 = 100%.",
    "s": "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-06",
    "k": "An absolute change in percentage points differs from a relative percentage change."
  },
  {
    "t": "Data Interpretation",
    "q": "A composite outcome occurs in 25 of 250 patients on treatment and in 40 of 200 controls. Which is the risk ratio for treatment versus control?",
    "o": [
      "0.25",
      "0.44",
      "0.50",
      "0.63",
      "2.00"
    ],
    "a": 2,
    "e": "The treatment risk is 25/250 = 0.10. The control risk is 40/200 = 0.20. The risk ratio is 0.10/0.20 = 0.50, not the ratio of raw event counts.",
    "s": "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-06",
    "k": "Use the event proportion in each arm, not the raw event totals."
  },
  {
    "t": "Data Interpretation",
    "q": "A randomised study finds postoperative nausea in 20 of 100 patients receiving a new regimen and 40 of 100 controls. Which is the odds ratio for the new regimen versus control?",
    "o": [
      "0.25",
      "0.375",
      "0.50",
      "0.66",
      "2.67"
    ],
    "a": 1,
    "e": "The odds are 20/80 versus 40/60. Their ratio is 0.25 divided by 0.667, or 0.375. The risk ratio would be 0.50.",
    "s": "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-06",
    "k": "Divide events by non-events for odds; divide events by all participants for risk."
  },
  {
    "t": "Data Interpretation",
    "q": "Clinic A reports 18 first events over 900 patient-years. Clinic B reports 15 over 500 patient-years. What is B’s incidence rate compared with A’s?",
    "o": [
      "0.6 times",
      "0.83 times",
      "1.2 times",
      "1.5 times",
      "2 times"
    ],
    "a": 3,
    "e": "The rates are 20 and 30 per 1,000 patient-years. The rate ratio for B versus A is 30/20 = 1.5.",
    "s": "https://online.stat.psu.edu/stat507/Lesson04",
    "k": "Compare rates on the same person-time scale."
  },
  {
    "t": "Data Interpretation",
    "q": "Three initially unaffected patients are followed until first diagnosis, withdrawal, or study end. One is diagnosed after 2 months, one withdraws after 4 months, and one remains unaffected through 12 months. What is the observed incidence rate?",
    "o": [
      "1 per 12 person-months",
      "1 per 14 person-months",
      "1 per 18 person-months",
      "1 per 30 person-months",
      "1 per 36 person-months"
    ],
    "a": 2,
    "e": "The observation at risk totals 2 + 4 + 12 = 18 person-months. One first diagnosis occurred in that time.",
    "s": "https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section2.html",
    "k": "Count person-time only until the event, withdrawal or the end of follow-up."
  },
  {
    "t": "Data Interpretation",
    "q": "Two wards record 3 incidents over 150 bed-days and 17 over 850 bed-days in the same month. The incidents use the same definition. What is the combined rate?",
    "o": [
      "2 per 1,000 bed-days",
      "10 per 1,000 bed-days",
      "17 per 1,000 bed-days",
      "20 per 1,000 bed-days",
      "40 per 1,000 bed-days"
    ],
    "a": 3,
    "e": "Combine numerator and denominator: (3 + 17)/(150 + 850) = 20/1,000 bed-days.",
    "s": "https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section2.html",
    "k": "For a crude combined rate, sum the event counts and exposure times."
  },
  {
    "t": "Data Interpretation",
    "q": "A service lists 500 patients on Monday. Fifty have a condition at that point. During the next month, 18 of the initially unaffected patients develop the condition and nobody is lost. What is the one-month incidence proportion?",
    "o": [
      "3.6%",
      "4.0%",
      "10.0%",
      "13.6%",
      "36.0%"
    ],
    "a": 1,
    "e": "The at-risk group excludes the 50 existing cases. Eighteen new cases among 450 initially unaffected people gives 18/450 = 4%.",
    "s": "https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section2.html",
    "k": "The incidence proportion denominator starts with those who could become a new case."
  },
  {
    "t": "Data Interpretation",
    "q": "An intervention group has 12 infections in 800 catheter-days. The comparator has 20 infections in 1,000 catheter-days. What is the absolute rate reduction, expressed per 1,000 catheter-days?",
    "o": [
      "2",
      "5",
      "8",
      "15",
      "25"
    ],
    "a": 1,
    "e": "The new regimen rate is 15 per 1,000 and the comparison rate is 20 per 1,000. The comparator minus intervention rate is 5 per 1,000 catheter-days.",
    "s": "https://online.stat.psu.edu/stat507/Lesson04",
    "k": "A rate difference retains the original rate units."
  },
  {
    "t": "Data Interpretation",
    "q": "A fictional trial measures a prespecified adverse outcome in 120 treatment and 120 control participants. Each group has six events, but outcomes are missing for 18 control participants and none in treatment. In a sensitivity analysis assigning an event to every missing control outcome, what is the risk difference (treatment minus control)?",
    "o": [
      "−20 percentage points",
      "−15 percentage points",
      "−5 percentage points",
      "0 percentage points",
      "+15 percentage points"
    ],
    "a": 1,
    "e": "Treatment risk is 6/120 = 5%; estimated control risk under the stated assumption is (6 + 18)/120 = 20%. Treatment minus control is −15 percentage points. This is a sensitivity analysis, not an estimate of what occurred.",
    "s": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3581575/",
    "k": "State imputation assumptions explicitly and keep the assigned group denominators."
  },
  {
    "t": "Data Interpretation",
    "q": "A study reports an odds ratio for complications of 0.40 for treatment versus control. If the same analysis is expressed as control versus treatment, what is the odds ratio?",
    "o": [
      "0.60",
      "1.40",
      "2.00",
      "2.50",
      "4.00"
    ],
    "a": 3,
    "e": "Reversing the order of groups takes the reciprocal of the ratio: 1/0.40 = 2.5.",
    "s": "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-06",
    "k": "Changing the reference group inverts the odds ratio."
  },
  {
    "t": "Data Interpretation",
    "q": "Two equally sized groups start a preventive trial. Withdrawals are 12% in the intervention arm and 3% in the control arm, and most intervention withdrawals reported early adverse effects. Which concern is strongest when reading a complete-case estimate of harms?",
    "o": [
      "The complete-case estimate may undercount harms in the treatment arm",
      "The intervention arm must have had fewer harms",
      "Withdrawals improve the precision of the estimate",
      "Balanced allocation prevents missing-outcome bias",
      "Withdrawal fixes confounding by baseline risk"
    ],
    "a": 0,
    "e": "If patients with early harms are more likely to drop out of the intervention arm, analysing only patients with complete data can omit some harms selectively.",
    "s": "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-08",
    "k": "Differential missingness linked to the outcome can bias complete-case results."
  },
  {
    "t": "Data Interpretation",
    "q": "Two subgroup estimates are RR 0.68 (95% CI 0.48 to 0.97) and RR 0.73 (95% CI 0.47 to 1.13). Which analysis directly addresses whether the treatment effects differ between subgroups?",
    "o": [
      "Test each subgroup separately and compare the P values",
      "Test the subgroup-by-treatment interaction",
      "Use only the subgroup whose interval crosses one",
      "Use the overall event count with no subgroup information",
      "Prefer the subgroup with the wider interval"
    ],
    "a": 1,
    "e": "One subgroup crossing the null and another not crossing it is not evidence of a difference between them. A test of interaction directly assesses the difference.",
    "s": "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-10",
    "k": "Assess subgroup differences with an interaction test, not differing significance labels."
  },
  {
    "t": "Data Interpretation",
    "q": "A review finds pooled RR 0.80 (95% CI 0.67 to 0.95), but the 95% prediction interval is 0.56 to 1.15. Which conclusion fits both results?",
    "o": [
      "Both intervals exclude no effect",
      "The pooled mean favours treatment, but an effect in a similar study could lie on either side of no effect",
      "The prediction interval rules out harm in similar settings",
      "Each included study must favour treatment",
      "The average risk is reduced by 80%"
    ],
    "a": 1,
    "e": "The CI for the mean effect lies below 1. The prediction interval crosses 1 and reflects between-study variation under the model.",
    "s": "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-10",
    "k": "A prediction interval represents variation in effects across similar settings."
  },
  {
    "t": "Data Interpretation",
    "q": "In the fictional forest plot below, which individual study excludes the null risk ratio at the 95% level?",
    "o": [
      "A only",
      "B only",
      "C only",
      "A and B",
      "None"
    ],
    "a": 1,
    "e": "The vertical line at RR 1 is the null. Only B has both confidence limits below 1; A and C cross the line.",
    "s": "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-10",
    "k": "For a ratio, look for whether the study’s confidence interval crosses 1.",
    "fig": "15-figures/di-forest.svg",
    "alt": "Forest plot on a log ratio scale. Null line 1. Study A interval 0.56 to 1.08; B interval 0.61 to 0.92; C interval 0.78 to 1.30."
  },
  {
    "t": "Data Interpretation",
    "q": "A diagnostic test has an LR− of 0.25. In a referred population, the odds of disease before testing are 4:1. If the result is negative, what are the odds afterwards?",
    "o": [
      "1:4",
      "1:2",
      "1:1",
      "2:1",
      "4:1"
    ],
    "a": 2,
    "e": "Multiply pre-test odds of 4 by 0.25. Post-test odds are 1, or 1:1 (a probability of 50%). A negative result need not rule out a condition at high prior odds.",
    "s": "https://www.ncbi.nlm.nih.gov/books/NBK557491/",
    "k": "Multiply prior odds by LR− to interpret a negative result."
  },
  {
    "t": "Data Interpretation",
    "q": "In a fictional two-step screening pathway, 120 patients screen positive. A confirmatory test is accepted by 90; 45 of those are confirmed as having the condition. With no further follow-up, which statement is justified?",
    "o": [
      "The initial test has a PPV of exactly 37.5%",
      "The initial test has a PPV of exactly 50%",
      "Sensitivity is 75%",
      "Half of those accepting confirmation had the condition; the true PPV for all 120 positives cannot be determined",
      "Specificity is 50%"
    ],
    "a": 3,
    "e": "Forty-five of 90 verified positives had the condition. Disease status is unknown for 30 positives who did not take the confirmatory test; they could have zero to 30 additional true positives.",
    "s": "https://www.ncbi.nlm.nih.gov/books/NBK557491/",
    "k": "When confirmation is incomplete, a verified positive subgroup need not represent all positive results."
  },
  {
    "t": "Labour & Fetal Physiology",
    "q": "This original schematic shows external tocodynamometry over 10 minutes. Peaks are distinct, with reduced resting time between contractions. Under NICE NG229, how is the contractions feature categorised?",
    "o": [
      "White",
      "Amber",
      "Red",
      "Cannot be categorised without a fetal heart trace",
      "Cannot be categorised without intrauterine pressure measurement"
    ],
    "a": 1,
    "e": "There are five contractions in 10 minutes and reduced resting time. NICE NG229 1.4.12 classifies this contractions feature as amber. The overall CTG classification requires the other features.",
    "s": "https://www.nice.org.uk/guidance/ng229/chapter/recommendations",
    "k": "Five or more contractions in 10 minutes with reduced resting time is amber for contractions.",
    "fig": "15-figures/ctg-toco.svg",
    "alt": "Schematic external toco trace over 10 minutes with distinct peaks at 1, 3, 5, 7 and 9 minutes."
  }
];
