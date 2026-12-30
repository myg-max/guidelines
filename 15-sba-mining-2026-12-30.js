/* Part 1 mining batch 4: twenty original questions on contraception, abortion and early pregnancy loss, fibroids and adenomyosis, hypertensive disease of pregnancy, and fetal growth restriction with Doppler (30 December 2026). */
(function(){
  if (typeof QUESTIONS === "undefined" || QUESTIONS.length <= 50) return;
  var batch = [
  {
    "t": "Reproductive Endocrinology",
    "q": "A 37-year-old woman with a BMI of 27 asks to start the combined oral contraceptive. She smokes 20 cigarettes a day. Her blood pressure is 118/76 mmHg and she has no migraine and no other medical history. What is the most appropriate action?",
    "o": [
      "Start a combined pill containing levonorgestrel and review in 3 months",
      "Start a combined pill containing desogestrel and advise her to stop smoking",
      "Offer a progestogen-only method or a copper intrauterine device instead",
      "Start a combined pill at half the usual dose and check the blood pressure fortnightly",
      "Defer all contraception until she has stopped smoking for 6 weeks"
    ],
    "a": 2,
    "e": "Smoking at age 35 or over with 15 or more cigarettes a day is UKMEC 4 for combined hormonal contraception, so it should not be prescribed. Option 1 would be correct if she smoked fewer than 15 a day, which is UKMEC 3 and still needs a documented reason. Option 2 fails on the same UKMEC 4 criterion, and desogestrel carries a higher venous thromboembolism risk than levonorgestrel anyway. Option 4 is not a recognised strategy: reducing the dose does not remove the cardiovascular risk. Option 5 leaves her unprotected for 6 weeks without need, because progestogen-only methods and the copper device are UKMEC 1 or 2 in a smoker of any age.",
    "s": "https://www.cosrh.org/Common/Uploaded%20files/documents/fsrh-ukmec-full-book-2019.pdf",
    "k": "Smoker aged 35 or more with 15 or more a day is UKMEC 4 for combined hormonal contraception; offer a progestogen-only method or a device."
  },
  {
    "t": "Reproductive Endocrinology",
    "q": "A 29-year-old woman with epilepsy takes carbamazepine. She had unprotected intercourse 48 hours ago and her last period began 16 days ago. She does not want to be pregnant. Which is the most effective option?",
    "o": [
      "Levonorgestrel 1.5 mg by mouth now",
      "Ulipristal acetate 30 mg by mouth now",
      "A copper intrauterine device today",
      "Levonorgestrel 1.5 mg now plus a second dose after 12 hours",
      "No emergency contraception, with a pregnancy test in 3 weeks"
    ],
    "a": 2,
    "e": "Enzyme-inducing drugs such as carbamazepine accelerate the metabolism of both levonorgestrel and ulipristal, so oral emergency contraception is less reliable, and the copper device is the most effective method irrespective of drugs, weight or the 72-hour window. Option 1 would be correct for a woman not taking an enzyme inducer who presents within 72 hours. Option 2 would be correct if she declined a device and took no enzyme inducer, since ulipristal is licensed to 120 hours. Option 4 is not a recommended regimen: doubling the dose does not overcome enzyme induction. Option 5 would only be reasonable if she declined all emergency contraception after counselling.",
    "s": "https://www.cosrh.org/Common/Uploaded%20files/documents/fsrh-ukmec-full-book-2019.pdf",
    "k": "Enzyme inducers reduce oral emergency contraception efficacy; the copper device is unaffected and most effective."
  },
  {
    "t": "Reproductive Endocrinology",
    "q": "A woman weighing 82 kg had unprotected intercourse 96 hours ago. Her last period began 18 days ago and a urinary pregnancy test is negative. She wants emergency contraception. Which option is most appropriate?",
    "o": [
      "Levonorgestrel 1.5 mg by mouth",
      "Levonorgestrel 3 mg as a single dose",
      "Ulipristal acetate 30 mg by mouth",
      "A copper intrauterine device",
      "Medroxyprogesterone acetate 150 mg intramuscularly"
    ],
    "a": 3,
    "e": "She is beyond the 72-hour licence for levonorgestrel, and at 82 kg oral methods are less effective, so the copper device is the best option: it is licensed to 5 days after intercourse and is the most effective emergency method at any weight. Option 1 would be correct if she were under 72 hours and of lower body weight. Option 2 is an unlicensed strategy that is not recommended in place of a device. Option 3 is a reasonable alternative if she declines a device, but it is less effective than the device and also loses efficacy at higher body weight. Option 5 is not an emergency contraceptive.",
    "s": "https://www.cosrh.org/Common/Uploaded%20files/documents/fsrh-ukmec-full-book-2019.pdf",
    "k": "Beyond 72 hours or above about 70 kg, the copper intrauterine device is the most effective emergency contraception."
  },
  {
    "t": "Reproductive Endocrinology",
    "q": "A woman using a 21/7 combined pill containing levonorgestrel misses two consecutive pills in the first week of a new pack. She had unprotected intercourse 2 days before the missed pills. What is the most appropriate advice?",
    "o": [
      "Take the most recent missed pill, continue the pack, use condoms for 7 days and offer emergency contraception",
      "Take both missed pills now, continue the pack and take no additional precautions",
      "Stop the pack, allow a withdrawal bleed and restart a new pack",
      "Take the most recent missed pill and continue the pack, because intercourse happened before the pills were missed",
      "Change to a progestogen-only pill for the rest of the cycle"
    ],
    "a": 0,
    "e": "Missing two pills extends the hormone-free interval and allows escape ovulation, and because the pills were missed in the first week the risk reaches back to intercourse in the preceding week, so emergency contraception is offered. Option 2 is wrong because taking extra pills does not restore protection quickly and barrier cover is still needed for 7 days. Option 3 would be correct if she wanted to shorten the pill-free interval after missed pills in week 3, but stopping now lengthens the gap and increases risk. Option 4 would be correct for pills missed in the third week, where no emergency contraception is needed. Option 5 is unnecessary; the same pack can be continued.",
    "s": "https://www.cosrh.org/Common/Uploaded%20files/documents/fsrh-ukmec-full-book-2019.pdf",
    "k": "Two missed pills in week 1: take the latest missed pill, condoms for 7 days, and emergency contraception if intercourse occurred in the pill-free week."
  },
  {
    "t": "Pathology",
    "q": "A woman at 9 weeks' gestation presents with heavy vaginal bleeding and cramping. The cervix is open with products at the os. Ultrasound shows a gestational sac with no cardiac activity and 20 mm of retained tissue. She is haemodynamically stable with a haemoglobin of 94 g/L. What is the most appropriate management?",
    "o": [
      "Expectant management with a repeat scan in 7 days",
      "Misoprostol 800 micrograms vaginally as a single dose",
      "Mifepristone followed by misoprostol 48 hours later",
      "Surgical vacuum aspiration",
      "Broad-spectrum antibiotics and reassessment in 24 hours"
    ],
    "a": 3,
    "e": "An incomplete miscarriage with heavy bleeding is best treated by surgical evacuation, which is definitive, immediate and avoids further blood loss in a woman already anaemic. Option 1 would be correct with light bleeding, a closed cervix and a woman who prefers to wait. Options 2 and 3 are both valid for an incomplete loss with light bleeding or when surgery is declined, but they take hours to days and are less suitable with active heavy bleeding. Option 5 would be correct if she were septic, with fever, offensive discharge and uterine tenderness, where antibiotics come first and evacuation follows.",
    "s": "https://www.nice.org.uk/guidance/ng140",
    "k": "Incomplete miscarriage with heavy bleeding is managed by surgical evacuation; medical or expectant management suits lighter bleeding."
  },
  {
    "t": "Pathology",
    "q": "A 26-year-old woman who is RhD negative has a medical abortion at 8 weeks with mifepristone and misoprostol. She has no anti-D antibodies. What is the correct anti-D management?",
    "o": [
      "No anti-D is needed at this gestation",
      "Anti-D 250 IU now",
      "Anti-D 500 IU now",
      "Anti-D 1500 IU now",
      "A Kleihauer test first, then anti-D according to the result"
    ],
    "a": 0,
    "e": "After a medical abortion, anti-D is recommended from 10 weeks' gestation, so at 8 weeks it is not required. Options 2, 3 and 4 would all be correct after a surgical abortion at 8 weeks, because surgical evacuation at any gestation is treated as a sensitising event. Option 5 applies to later gestations and to bleeding events where the size of the fetomaternal haemorrhage needs measuring; at 8 weeks a Kleihauer adds nothing.",
    "s": "https://www.nice.org.uk/guidance/ng140",
    "k": "Medical abortion needs anti-D only from 10 weeks; surgical abortion at any gestation is a sensitising event."
  },
  {
    "t": "Pathology",
    "q": "A woman at 26 weeks' gestation requests termination because ultrasound shows a fetal anomaly incompatible with survival. Two doctors agree. Which statement is correct?",
    "o": [
      "Termination cannot be performed after 24 weeks under any ground",
      "Termination is lawful under ground E, which has no gestational limit",
      "Termination is lawful only if continuing the pregnancy threatens her life",
      "Termination requires approval by a hospital ethics committee",
      "Termination is lawful under ground C, because the 24-week limit applies only to ground D"
    ],
    "a": 1,
    "e": "Ground E, that there is a substantial risk of serious handicap, carries no gestational limit, and two doctors must certify it in good faith. Option 1 is wrong because the 24-week limit applies only to grounds C and D. Option 3 describes ground A or B, risk to life or grave permanent injury, which is a different ground and not needed here. Option 4 is not a requirement of the Act. Option 5 is wrong twice: ground C is limited to 24 weeks, and the limit applies to both C and D.",
    "s": "https://www.nice.org.uk/guidance/ng140",
    "k": "Grounds A, B, E and F have no gestational limit; only grounds C and D stop at 24 weeks."
  },
  {
    "t": "Pathology",
    "q": "Three weeks after a medical abortion at 7 weeks, a woman reports ongoing nausea, a positive pregnancy test, left iliac fossa pain and a little bleeding. What is the most important next step?",
    "o": [
      "Reassure her that the pregnancy test can stay positive for 4 weeks",
      "Repeat the pregnancy test in one week",
      "Arrange an ultrasound scan to exclude an ectopic or ongoing pregnancy",
      "Give a further dose of misoprostol",
      "Treat her for pelvic inflammatory disease"
    ],
    "a": 2,
    "e": "Pain, symptoms of pregnancy and a positive test three weeks after a medical abortion require imaging to exclude an ectopic or continuing pregnancy, which changes management urgently. Option 1 would be correct for a woman with no pain and no symptoms whose test is only weakly positive and falling. Option 2 delays a diagnosis that can be made today. Option 4 would be correct for retained products of conception with a confirmed intrauterine location and no ectopic concern. Option 5 would be correct with fever, offensive discharge and cervical motion tenderness, none of which she has.",
    "s": "https://www.nice.org.uk/guidance/ng140",
    "k": "Symptoms plus a positive test three weeks after abortion mean imaging to exclude ectopic or ongoing pregnancy."
  },
  {
    "t": "Pathology",
    "q": "A 34-year-old woman with heavy menstrual bleeding has a 4 cm type 1 submucosal fibroid and is trying to conceive. Which treatment best addresses both the bleeding and her fertility?",
    "o": [
      "A levonorgestrel intrauterine system",
      "Hysteroscopic resection of the fibroid",
      "Uterine artery embolisation",
      "A gonadotrophin-releasing hormone agonist for 6 months",
      "Tranexamic acid during menstruation"
    ],
    "a": 1,
    "e": "A submucosal fibroid that distorts the cavity is the type linked to bleeding and subfertility, and hysteroscopic resection removes it with a short recovery and no uterine scar. Option 1 controls bleeding but does not correct the cavity, and a distorted cavity increases expulsion risk. Option 3 is effective for bleeding and pressure but is not the first choice when future fertility matters, because of ovarian failure and infection risks. Option 4 shrinks fibroids temporarily but is not definitive and is limited to about 6 months by bone loss. Option 5 reduces bleeding without touching the fibroid or fertility.",
    "s": "https://www.nice.org.uk/guidance/ng88",
    "k": "A submucosal fibroid with subfertility is treated by hysteroscopic resection; a device does not correct cavity distortion."
  },
  {
    "t": "Pathology",
    "q": "A 41-year-old woman with a 12 cm intramural fibroid and a haemoglobin of 78 g/L is listed for myomectomy. Which preoperative measure is most appropriate?",
    "o": [
      "Three months of a gonadotrophin-releasing hormone agonist",
      "Three months of ulipristal acetate 5 mg daily",
      "Tranexamic acid until surgery",
      "Iron therapy alone",
      "Proceed to hysterectomy instead"
    ],
    "a": 0,
    "e": "A gonadotrophin-releasing hormone agonist shrinks fibroids by roughly 30 to 50 percent over 3 months, corrects anaemia and reduces intraoperative blood loss, which is exactly what a 12 cm fibroid and a haemoglobin of 78 need. Option 2 also shrinks fibroids, but it is now second line because of rare serious liver injury and needs monitoring, so it is not the first preoperative choice. Option 3 reduces menstrual loss but does not shrink the fibroid within the timeframe. Option 4 is an adjunct and does not address the size or the operative risk. Option 5 removes the option of future fertility and is not a preoperative measure.",
    "s": "https://www.nice.org.uk/guidance/ng88",
    "k": "Three months of a gonadotrophin-releasing hormone agonist shrinks a large fibroid and corrects anaemia before myomectomy."
  },
  {
    "t": "Pathology",
    "q": "A woman at 20 weeks' gestation with a known 8 cm fibroid presents with acute severe abdominal pain, a temperature of 37.9 degrees, and localized uterine tenderness over the fibroid. Ultrasound shows a heterogeneous fibroid with no free fluid, and the CRP is mildly raised. What is the most appropriate management?",
    "o": [
      "Emergency myomectomy",
      "Laparotomy and hysterotomy",
      "Intravenous antibiotics and delivery",
      "Conservative management with analgesia and observation",
      "Uterine artery embolisation"
    ],
    "a": 3,
    "e": "This is red degeneration: pain, low-grade fever and localized tenderness over a fibroid in the second trimester, and it settles with analgesia and observation. Option 1 would be considered only for a pedunculated fibroid that has torqued, which does not fit a tender intramural fibroid with no free fluid, and myomectomy in pregnancy carries a high risk of haemorrhage and loss. Option 2 is not a treatment for degeneration. Option 3 would be correct if she were septic with maternal tachycardia, fetal compromise and a rising CRP. Option 5 is not performed in pregnancy.",
    "s": "https://www.nice.org.uk/guidance/ng88",
    "k": "Red degeneration in pregnancy is managed conservatively with analgesia and observation."
  },
  {
    "t": "Pathology",
    "q": "A 44-year-old woman has heavy painful periods and a bulky, tender uterus. MRI shows a junctional zone of 15 mm with no discrete lesion. Which is the most likely diagnosis and the appropriate first-line treatment?",
    "o": [
      "Submucosal fibroid; hysteroscopic resection",
      "Adenomyosis; levonorgestrel intrauterine system",
      "Endometrial hyperplasia; hysteroscopy and biopsy",
      "Leiomyosarcoma; hysterectomy",
      "Endometrial cancer; staging CT"
    ],
    "a": 1,
    "e": "A thickened junctional zone above 12 mm with a globally bulky, tender uterus and painful heavy periods is adenomyosis, and a levonorgestrel intrauterine system is the mainstay of medical treatment. Option 1 would be correct if imaging showed a discrete intracavitary lesion rather than diffuse junctional thickening. Option 3 presents with irregular bleeding and a thickened endometrium needing histological sampling, which is not the primary finding here. Option 4 is suggested by rapid growth, particularly after the menopause, not by diffuse junctional thickening. Option 5 presents with postmenopausal bleeding.",
    "s": "https://www.nice.org.uk/guidance/ng88",
    "k": "Junctional zone over 12 mm with a bulky tender uterus means adenomyosis; a levonorgestrel intrauterine system is first line."
  },
  {
    "t": "Pathology",
    "q": "A woman at 34 weeks has a blood pressure of 158/104 mmHg on two readings, proteinuria with a protein-to-creatinine ratio of 68 mg/mmol, platelets of 88, and an ALT 2.5 times the upper limit of normal. She has a headache but no visual disturbance, and the CTG is normal. What is the most appropriate management?",
    "o": [
      "Discharge with twice-weekly blood pressure checks",
      "Admit, control the blood pressure, give corticosteroids and magnesium sulphate, and plan delivery",
      "Admit and manage expectantly until 37 weeks",
      "Give aspirin and repeat the bloods in 48 hours",
      "Immediate caesarean section without further treatment"
    ],
    "a": 1,
    "e": "This is pre-eclampsia with severe features at 34 weeks, so she needs admission, antihypertensive treatment, corticosteroids for fetal lungs, magnesium sulphate for seizure prophylaxis and then delivery. Option 1 would be correct for gestational hypertension without severe features. Option 3 would be correct below 37 weeks only when there are no severe features, because the maternal risk of waiting is then acceptable. Option 4 confuses prevention with treatment: aspirin started at 12 weeks reduces risk, it does not treat established disease. Option 5 skips the stabilisation that prevents eclampsia and fetal compromise during anaesthesia.",
    "s": "https://www.nice.org.uk/guidance/ng133",
    "k": "Pre-eclampsia with severe features at 34 weeks: stabilise, give steroids and magnesium, then deliver."
  },
  {
    "t": "Pathology",
    "q": "A woman receiving magnesium sulphate for severe pre-eclampsia becomes drowsy with a respiratory rate of 11 per minute, absent knee reflexes and urine output of 15 mL per hour. What is the immediate action?",
    "o": [
      "Increase the infusion rate",
      "Stop the infusion and give intravenous calcium gluconate",
      "Stop the infusion and give a further bolus of magnesium sulphate",
      "Give intravenous furosemide",
      "Continue the infusion and reassess in one hour"
    ],
    "a": 1,
    "e": "Loss of reflexes, respiratory depression and oliguria are the classic signs of magnesium toxicity, and the action is to stop the infusion and give calcium gluconate 10 percent as the antidote. Option 1 would worsen the toxicity. Option 3 confuses the antidote with more of the drug. Option 4 does not reverse magnesium toxicity; the problem is not fluid overload. Option 5 would be correct only for a woman with normal reflexes and respiratory rate on a therapeutic infusion, where continued treatment is intended.",
    "s": "https://www.nice.org.uk/guidance/ng133",
    "k": "Absent reflexes, respiratory rate under 12 and oliguria mean magnesium toxicity: stop the infusion and give calcium gluconate."
  },
  {
    "t": "Pathology",
    "q": "A woman at 36 weeks presents with right upper quadrant pain, nausea and malaise. Her blood pressure is 128/78 mmHg and urine dipstick shows no protein. Platelets are 72, AST is 190, and LDH is raised with schistocytes on the film. What is the most likely diagnosis?",
    "o": [
      "Acute fatty liver of pregnancy",
      "HELLP syndrome",
      "Viral hepatitis",
      "Acute cholecystitis",
      "Gestational thrombocytopenia"
    ],
    "a": 1,
    "e": "Haemolysis with schistocytes, raised liver enzymes and a platelet count below 100 is HELLP, and it can present without hypertension or proteinuria in about 15 to 20 percent of cases. Option 1 would be likely with hypoglycaemia, coagulopathy, a raised ammonia and fatty infiltration on imaging, rather than isolated haemolysis and thrombocytopenia. Option 3 usually gives much higher transaminases with a viral prodrome and positive serology. Option 4 would show gallstones and a thickened gallbladder wall on ultrasound. Option 5 gives mild thrombocytopenia, usually above 70, with no haemolysis and normal liver enzymes.",
    "s": "https://www.nice.org.uk/guidance/ng133",
    "k": "HELLP can occur with normal blood pressure and no proteinuria; haemolysis, raised liver enzymes and platelets under 100 make the diagnosis."
  },
  {
    "t": "Pathology",
    "q": "Which woman should be offered aspirin 75 to 150 mg from 12 weeks to reduce the risk of pre-eclampsia?",
    "o": [
      "A 40-year-old in her second pregnancy with a BMI of 24 and no other risk factors",
      "A woman whose previous pregnancy ended in pre-eclampsia at 35 weeks",
      "A woman whose sister had pre-eclampsia",
      "A woman with a BMI of 33 and no other risk factors",
      "A woman whose only previous pregnancy was uncomplicated"
    ],
    "a": 1,
    "e": "Hypertensive disease in a previous pregnancy is a single high-risk factor and on its own justifies aspirin from 12 weeks. Option 1 has one moderate factor, age 40 or over, which needs a second moderate factor before aspirin is indicated. Option 3 is family history, also a single moderate factor. Option 4 is obesity, again a single moderate factor. Option 5 has no risk factor at all. Two or more moderate factors, such as age over 40 with a BMI over 30, would qualify, which is why the option with both was written as a second pregnancy with a normal BMI.",
    "s": "https://www.nice.org.uk/guidance/ng133",
    "k": "One high-risk factor, or two moderate factors, justifies aspirin 75 to 150 mg from 12 weeks."
  },
  {
    "t": "Labour & Fetal Physiology",
    "q": "At 32 weeks a fetus has an abdominal circumference below the 10th centile and an estimated fetal weight on the 5th centile. Umbilical artery Doppler shows a normal pulsatility index and the liquor volume is normal. What is the most appropriate next step?",
    "o": [
      "Deliver by caesarean section within 48 hours",
      "Give corticosteroids and plan delivery at 34 weeks",
      "Arrange serial growth scans with Doppler every 2 weeks",
      "Start low-dose aspirin",
      "Reassure her and arrange no further scans"
    ],
    "a": 2,
    "e": "A small fetus with normal umbilical artery Doppler and normal liquor is most likely constitutionally small, and the correct action is surveillance with interval growth and Doppler rather than delivery. Option 1 would be correct with abnormal Doppler and a non-reassuring CTG. Option 2 would be correct for early growth restriction with absent or reversed end-diastolic flow, where the balance tips towards delivery. Option 4 is prevention and should have started at 12 weeks; starting at 32 weeks does not treat established growth restriction. Option 5 risks missing a fetus that later fails to grow.",
    "s": "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/small-for-gestational-age-fetus-and-a-growth-restricted-fetus-investigation-and-care-green-top-guideline-no-31",
    "k": "Small fetus with normal umbilical Doppler: serial growth and Doppler every 2 weeks, not delivery."
  },
  {
    "t": "Labour & Fetal Physiology",
    "q": "A growth-restricted fetus at 30 weeks has absent end-diastolic flow in the umbilical artery. The ductus venosus a-wave is still forward and the CTG is normal. What is the most appropriate management?",
    "o": [
      "Deliver immediately by caesarean section",
      "Admit, give corticosteroids and magnesium sulphate, monitor, and plan delivery around 32 to 34 weeks if Doppler or CTG deteriorates",
      "Discharge with a weekly CTG in the day unit",
      "Repeat the scan in 4 weeks",
      "Give maternal oxygen and reassess in 2 weeks"
    ],
    "a": 1,
    "e": "Absent end-diastolic flow at 30 weeks with a forward ductus venosus a-wave and a normal CTG is a fetus that needs inpatient surveillance, steroids and magnesium for neuroprotection, with delivery usually around 32 to 34 weeks or sooner if the ductus venosus or CTG deteriorates. Option 1 would be correct with reversed end-diastolic flow plus an abnormal ductus venosus or a non-reassuring CTG. Option 3 is unsafe: this degree of Doppler abnormality needs inpatient monitoring. Option 4 is far too infrequent for this Doppler pattern. Option 5 has no proven benefit and delays a decision that may become urgent within days.",
    "s": "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/small-for-gestational-age-fetus-and-a-growth-restricted-fetus-investigation-and-care-green-top-guideline-no-31",
    "k": "Absent end-diastolic flow at 30 weeks: steroids, magnesium, inpatient monitoring, delivery around 32 to 34 weeks."
  },
  {
    "t": "Labour & Fetal Physiology",
    "q": "What does reversed end-diastolic flow in the umbilical artery indicate?",
    "o": [
      "A normal variant in the third trimester",
      "High placental vascular resistance with a markedly increased risk of stillbirth",
      "Fetal anaemia requiring intrauterine transfusion",
      "Umbilical cord compression during labour",
      "Maternal hypotension transmitted to the fetus"
    ],
    "a": 1,
    "e": "Reversed end-diastolic flow means placental vascular resistance is so high that forward flow stops in diastole and reverses, which carries the highest stillbirth risk of any umbilical artery pattern and drives delivery decisions. Option 1 is wrong: it is always abnormal. Option 3 would be indicated by a raised middle cerebral artery peak systolic velocity, not by umbilical artery flow. Option 4 produces variable decelerations in labour rather than a persistently reversed diastolic waveform. Option 5 would produce a transient change that corrects with maternal position and blood pressure, not a fixed pattern on repeated scans.",
    "s": "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/small-for-gestational-age-fetus-and-a-growth-restricted-fetus-investigation-and-care-green-top-guideline-no-31",
    "k": "Reversed end-diastolic flow means severe placental insufficiency and the highest stillbirth risk."
  },
  {
    "t": "Labour & Fetal Physiology",
    "q": "A growth-restricted fetus at 34 weeks has a normal umbilical artery Doppler, but the middle cerebral artery pulsatility index is below the 5th centile and the cerebroplacental ratio is 0.8. What does this indicate?",
    "o": [
      "A normal cerebral circulation, so no additional surveillance is needed",
      "Cerebral vasodilatation with fetal hypoxia and redistribution, indicating closer surveillance",
      "Fetal anaemia requiring cordocentesis",
      "Immediate delivery regardless of the CTG",
      "A measurement error, because the umbilical artery Doppler is normal"
    ],
    "a": 1,
    "e": "A low middle cerebral artery pulsatility index with a cerebroplacental ratio below 1.0 is brain sparing: the fetus has redistributed blood flow to the brain in response to hypoxia, and it identifies a growth-restricted fetus at higher risk even when the umbilical artery looks normal. Option 1 misses that risk. Option 3 would need a raised peak systolic velocity in the middle cerebral artery, not a low pulsatility index. Option 4 is too absolute; the finding increases surveillance and informs timing, but delivery still depends on the whole picture including the CTG and ductus venosus. Option 5 is wrong because the two vessels measure different things.",
    "s": "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/small-for-gestational-age-fetus-and-a-growth-restricted-fetus-investigation-and-care-green-top-guideline-no-31",
    "k": "Brain sparing with a cerebroplacental ratio below 1.0 marks hypoxia and redistribution despite a normal umbilical artery."
  }
];
  batch.forEach(function(q){QUESTIONS.push(q);});
})();
