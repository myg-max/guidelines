/* Advanced EMQs: one long case with numeric data, one question, 12-13 closely matched options.
   Marked adv:1 so they stay out of the timed mock exams. To add one, push a theme with a single stem. */
EMQ_THEMES.push(
{ adv:1, title:"Advanced case: intrahepatic cholestasis, timing of birth",
  instr:"Read the case and choose the single most appropriate plan from the options.",
  source:"RCOG Green-top Guideline No. 43 (2022): Intrahepatic cholestasis of pregnancy, sections 6.2 and 8.1, Appendices 2 and 3",
  options:[
    "Discuss and consider planned birth at 35+0 to 36+6 weeks, with continuous electronic fetal monitoring in labour",
    "Consider planned birth at 38+0 to 39+0 weeks",
    "Consider planned birth by 40+0 weeks",
    "Start ursodeoxycholic acid to prevent stillbirth and await spontaneous labour",
    "Arrange twice-weekly CTG and ultrasound to prevent stillbirth and continue to term",
    "Induce labour immediately, today",
    "Repeat bile acids weekly and plan birth only if the transaminases double again",
    "Request liver ultrasound and a viral hepatitis screen before any decision on timing",
    "Offer planned caesarean section at 37+0 weeks because of the stillbirth risk",
    "Advise that birth should be planned when the itch becomes intolerable",
    "Admit for daily bile acids until they fall below 40 micromol/L",
    "Treat as pruritus gravidarum with emollients and chlorphenamine and review at term",
    "Offer planned birth at 37+0 to 38+6 weeks"
  ],
  stems:[
    { q:"A 31-year-old primigravida at 34+2 weeks, with an otherwise uncomplicated singleton pregnancy, reports 10 days of generalised itching, worst on the palms and soles. There is no rash, only excoriations. Her bile acids were 24 micromol/L at 31+0 weeks and are 118 micromol/L today. ALT is 96 IU/L (40 IU/L at booking), bilirubin and clotting are normal. Blood pressure is 118/72 mmHg with no proteinuria. Growth, liquor volume and CTG are normal. She asks what can be done to prevent stillbirth. What is the most appropriate plan?",
      a:0, why:"Peak bile acids of 100 micromol/L or more define severe ICP. In GTG 43 (2022) the stillbirth risk in severe ICP is higher than in the general population (3.44%) and rises from 35 to 36 weeks, so planned birth at 35+0 to 36+6 weeks should be considered after individual counselling (section 8.1, Appendices 2 and 3), with continuous electronic fetal monitoring in labour. For comparison: mild ICP (19 to 39) consider birth by 40 weeks, moderate (40 to 99) consider 38 to 39 weeks. Ursodeoxycholic acid should not be offered to reduce adverse perinatal outcomes [Grade A]. Ultrasound and CTG do not predict or prevent stillbirth in ICP [Grade D, section 6.2]. Comorbidities such as pre-eclampsia, diabetes or a multiple pregnancy increase the risk and may bring birth earlier. Additional liver tests are for atypical features only." }
  ] },
{ adv:1, title:"Advanced case: fetal growth restriction with absent end-diastolic flow",
  instr:"Read the case and choose the single most appropriate plan from the options.",
  source:"RCOG Green-top Guideline No. 31 (2024): Investigation and care of a small-for-gestational-age fetus and a growth restricted fetus, sections 10.2.2, 11.1 and 11.3",
  options:[
    "Continue close surveillance with computerised CTG, give antenatal corticosteroids and plan birth no later than 34+0 weeks",
    "Plan birth at 36+0 to 36+6 weeks",
    "Plan birth from 37+0 weeks, to be completed by 37+6 weeks",
    "Immediate caesarean section today because the Doppler is abnormal",
    "Use the abnormal middle cerebral artery pulsatility index to time birth now",
    "Repeat the scan in 2 weeks and plan birth at 38+0 weeks",
    "Plan birth at 35+0 to 35+6 weeks",
    "Admit for bed rest and repeat the Doppler in 1 week",
    "Plan birth only if short-term variation falls below 3.5 ms, otherwise continue to 37+0 weeks",
    "Plan elective caesarean section at 37+0 weeks because of the abnormal Doppler",
    "Continue the pregnancy to 40+0 weeks with weekly Doppler",
    "Plan birth within 48 hours only if the ductus venosus a-wave becomes absent",
    "Induce labour today with continuous fetal heart rate monitoring from the first contraction"
  ],
  stems:[
    { q:"A 30-year-old woman, para 1, is scanned at 33+0 weeks for a symphysis-fundal height below the 10th centile. Estimated fetal weight is on the 1st centile and abdominal circumference is below the 3rd centile (40th centile at 28 weeks). Amniotic fluid is normal. Umbilical artery Doppler shows absent end-diastolic flow, middle cerebral artery pulsatility index is below the 5th centile and the ductus venosus a-wave is forward. Computerised CTG short-term variation is 6.1 ms, fetal movements are normal and blood pressure is 112/70 mmHg. She has not had antenatal corticosteroids. What is the most appropriate plan?",
      a:0, why:"In FGR diagnosed at 32 weeks or later, GTG 31 (2024, section 10.2.2) says birth should follow fetal wellbeing assessment, and for an umbilical artery Doppler with absent end-diastolic flow, birth is considered at 32 weeks and is absolute by 34 weeks. Until then she needs close surveillance (the Doppler is pre-critical, cCTG and Doppler at short intervals). Offer antenatal corticosteroids between 24+0 and 34+6 weeks, ideally 48 hours before birth [Grade A, section 11.1], and consider magnesium sulfate for neuroprotection up to 33+6 weeks [Grade B, section 11.3]. Other triggers for birth: repeated unprovoked decelerations, cCTG short-term variation below 3.5 ms at 32+0 to 33+6 weeks (below 4.5 ms from 34+0), or a raised umbilical artery PI at 36+0 to 36+6. Birth at 37+0 to 37+6 applies to FGR at term. The cerebral Doppler (MCA, CPR, UCR) can inform monitoring but should not be used to decide birth before 37 weeks [Grade D]." }
  ] },
{ adv:1, title:"Advanced case: pre-eclampsia at 35 weeks, timing of birth",
  instr:"Read the case and choose the single most appropriate plan from the options.",
  source:"NICE NG133 (2019, updated 2023): Hypertension in pregnancy, recommendations 1.5.7 and 1.5.8 (Table 3)",
  options:[
    "Continue surveillance with a senior obstetrician, consider antenatal corticosteroids, and initiate birth within 24 to 48 hours once she reaches 37+0 weeks",
    "Give intravenous magnesium sulfate and induce labour within 24 to 48 hours",
    "Initiate birth within 24 to 48 hours now, because pre-eclampsia is confirmed",
    "Add nifedipine and magnesium sulfate, and plan caesarean section at 36+0 weeks",
    "Continue surveillance and plan birth at 38+0 weeks",
    "Continue surveillance and await spontaneous labour up to 40+0 weeks",
    "Stop labetalol, manage as gestational hypertension and review weekly",
    "Review weekly without recording any thresholds for planned early birth",
    "Plan birth at 36+0 weeks after corticosteroids and magnesium sulfate",
    "Admit for daily blood pressure checks and discharge once it is below 140/90 mmHg",
    "Plan induction at 37+0 weeks and give magnesium sulfate in labour only if BP reaches 160/110 mmHg",
    "Offer planned birth now because the protein:creatinine ratio is above 30 mg/mmol"
  ],
  stems:[
    { q:"A 33-year-old woman, para 1, is reviewed at 35+2 weeks. Pre-eclampsia was diagnosed at 34+4 weeks. Blood pressure is 154/102 mmHg on labetalol 200 mg three times daily, urine dipstick protein 2+ and protein:creatinine ratio 68 mg/mmol. Platelets are 188 x 10^9/L (192 last week), ALT 28 IU/L, creatinine 61 micromol/L and oxygen saturation 98% on air. She has no headache or visual symptoms. Umbilical artery Doppler is normal, the CTG is reactive and estimated fetal weight is on the 45th centile. What is the most appropriate plan?",
      a:0, why:"NICE NG133 Table 3 (rec 1.5.8): from 34 weeks to 36+6 weeks, continue surveillance unless there is an indication for planned early birth (rec 1.5.7); if early birth is being considered, weigh maternal and fetal condition, risk factors and neonatal cot availability, and consider antenatal corticosteroids. From 37 weeks, initiate birth within 24 to 48 hours. Record maternal and fetal thresholds for planned early birth and involve a senior obstetrician. None of the 1.5.7 triggers is present here: BP is controlled on one drug (the trigger is 3 or more classes), oxygen saturation is not below 90%, bloods are stable, no neurological features, no abruption, and Doppler and CTG are normal. Before 34 weeks the advice is magnesium sulfate and corticosteroids if early birth is planned. The level of proteinuria does not decide timing." }
  ] },
{ adv:1, title:"Advanced case: gestational diabetes with fasting glucose 6.4 and polyhydramnios",
  instr:"Read the case and choose the single most appropriate initial management from the options.",
  source:"NICE NG3 (2015, updated 2020): Diabetes in pregnancy, recommendations 1.2.8, 1.2.18 to 1.2.23 and 1.4.4 to 1.4.5",
  options:[
    "Consider immediate insulin, with or without metformin, plus diet and exercise advice",
    "Diet and exercise alone for 1 to 2 weeks, then metformin if targets are not met",
    "Metformin alone and review in 2 weeks",
    "Glibenclamide alone",
    "Insulin alone, with no change in diet",
    "Metformin plus diet and exercise advice",
    "Admit for an intravenous insulin infusion",
    "Repeat the glucose tolerance test in 2 weeks before any treatment",
    "Plan caesarean section at 38+0 weeks because of the estimated fetal weight",
    "Induce labour at 37+0 to 38+6 weeks, as for type 1 and type 2 diabetes",
    "Defer treatment until the fasting glucose is 7.0 mmol/L or above",
    "No treatment while the HbA1c is below 48 mmol/mol"
  ],
  stems:[
    { q:"A 36-year-old woman, para 2, BMI 33 kg/m2, has a 75 g oral glucose tolerance test at 27+4 weeks: fasting plasma glucose 6.4 mmol/L and 2-hour glucose 9.1 mmol/L. Ultrasound shows an estimated fetal weight on the 96th centile and polyhydramnios (amniotic fluid index above the 95th centile). HbA1c is 41 mmol/mol, urine ketones are negative and she has no earlier diagnosis of diabetes. What is the most appropriate initial management?",
      a:0, why:"She meets the NG3 criteria for gestational diabetes (fasting 5.6 mmol/L or above, or 2-hour 7.8 mmol/L or above; rec 1.2.8). With fasting glucose below 7.0 mmol/L the usual path is a trial of diet and exercise for 1 to 2 weeks, then metformin (recs 1.2.18 and 1.2.19). But with a fasting level of 6.0 to 6.9 mmol/L and complications such as macrosomia or hydramnios, NG3 says to consider immediate insulin, with or without metformin, together with diet and exercise changes (rec 1.2.23). Fasting 7.0 or above means immediate insulin (rec 1.2.22). Birth for gestational diabetes should be no later than 40+6 weeks, and earlier birth can be considered with maternal or fetal complications (recs 1.4.4 and 1.4.5). The 37+0 to 38+6 window is for type 1 and type 2 diabetes. HbA1c is not used to guide control in the second and third trimesters (rec 1.3.11)." }
  ] },
{ adv:1, title:"Advanced case: asymptomatic simple ovarian cyst, follow-up",
  instr:"Read the case and choose the single most appropriate management from the options.",
  source:"RCOG/BSGE Green-top Guideline No. 62 (2011): Management of suspected ovarian masses in premenopausal women, section 6.1",
  options:[
    "Yearly ultrasound follow-up",
    "Discharge with no follow-up",
    "MRI of the pelvis or surgical removal",
    "Laparoscopic ovarian cystectomy",
    "Ultrasound-guided aspiration of the cyst",
    "Combined oral contraceptive pill for 3 months to shrink the cyst",
    "Refer to the gynaecological oncology multidisciplinary team",
    "Repeat CA-125 every 6 months",
    "Laparotomy and unilateral oophorectomy",
    "Diagnostic laparoscopy with cyst fluid cytology",
    "Bilateral salpingo-oophorectomy",
    "Repeat the transvaginal scan every 3 months for 2 years"
  ],
  stems:[
    { q:"A 29-year-old woman, para 1, with regular cycles and no symptoms has a 58 mm cyst in the right ovary on transvaginal ultrasound arranged for a routine coil check. The cyst is unilocular, thin walled, has anechoic content, no solid areas or papillary projections, no internal flow, and there is no free fluid. The left ovary is normal. Serum CA-125 is 22 IU/mL. What is the most appropriate management?",
      a:0, why:"This is a simple cyst with benign (B-rule) features. GTG 62 (2011, section 6.1) says simple cysts under 50 mm generally need no follow-up, because most are physiological and resolve within about 3 cycles. Simple cysts of 50 to 70 mm should have yearly ultrasound follow-up [Grade C], and larger simple cysts should be considered for further imaging (MRI) or surgery. The RMI I (U x M x CA-125) would be 0 here because the ultrasound score is 0. Aspiration is less effective and recurrence is high [Grade B, section 6.6], and the combined oral contraceptive pill does not promote resolution of functional cysts [Grade A, section 6.3]. Persistent or growing cysts are unlikely to be functional and may then warrant surgery (section 6.2)." }
  ] }
);
