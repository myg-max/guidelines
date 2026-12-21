/* 21 December 2026: reviewed Part 1 clinical-scenario pilot. */
(function(){
  if (typeof QUESTIONS === "undefined" || QUESTIONS.length <= 50) return;
  var batch = [
  {
    "t": "Physiology of Pregnancy",
    "q": "At 27 weeks, a woman with no diabetes risk factors has 1+ glucose on a routine urine dipstick for the first time. A 75-g oral glucose tolerance test performed that week for a separate reason showed a fasting plasma glucose of 4.6 mmol/L and a 2-hour value of 6.2 mmol/L. She feels well. Which physiological change best explains the urine finding despite these plasma results?",
    "o": [
      "Increased efficiency of proximal tubular glucose reabsorption",
      "Reduced efficiency of renal tubular glucose reabsorption during pregnancy",
      "Increased secretion of glucose by the distal renal tubule",
      "Decreased glomerular filtration of glucose",
      "Increased protein binding of glucose in maternal plasma"
    ],
    "a": 1,
    "e": "Glucose is filtered and normally largely reabsorbed in the proximal tubule. Glucose can appear in the urine at normal blood glucose concentrations in pregnancy because renal glucose reabsorption is less efficient. Neither increased reabsorption nor reduced filtration explains the finding, and distal secretion and protein binding are not the mechanism. The given OGTT values are below the NICE diagnostic thresholds of 5.6 mmol/L fasting and 7.8 mmol/L at 2 hours. A urine dipstick alone does not diagnose gestational diabetes.",
    "s": "https://www.nice.org.uk/guidance/ng3/chapter/Recommendations",
    "k": "Glycosuria can occur at normal plasma glucose in pregnancy; a urine dipstick is not a glucose tolerance test.",
    "s2": "https://ncbi.nlm.nih.gov/pmc/articles/PMC4089195/"
  },
  {
    "t": "Physiology of Pregnancy",
    "q": "At 27 weeks, a woman with no diabetes risk factors has 1+ glucose on a routine urine dipstick. The preceding antenatal visit also showed 1+ glucose. She has not had an oral glucose tolerance test in this pregnancy. What is the most appropriate next step for these findings under NICE NG3?",
    "o": [
      "Diagnose gestational diabetes from the two urine results",
      "Wait until a dipstick reads 3+ before considering further testing",
      "Request HbA1c alone to rule out gestational diabetes",
      "Consider testing with a 75-g 2-hour oral glucose tolerance test",
      "Start insulin and check the response before deciding on a diagnosis"
    ],
    "a": 3,
    "e": "NICE recommends considering further testing to exclude gestational diabetes after 2+ glycosuria on one occasion or 1+ on at least two occasions. These two readings meet the second trigger. The 75-g 2-hour OGTT is the NICE test for gestational diabetes. The urine readings do not establish the diagnosis or justify insulin, and HbA1c alone is not an appropriate substitute.",
    "s": "https://www.nice.org.uk/guidance/ng3/chapter/Recommendations",
    "k": "Under NICE NG3, 1+ glycosuria twice or 2+ once prompts consideration of further testing, not a diabetes diagnosis."
  },
  {
    "t": "Neonatal Physiology",
    "q": "A baby born at 39 weeks has visible jaundice 14 hours after birth. The baby is feeding well and seems otherwise well. A transcutaneous bilirubinometer is available. What is the most appropriate initial investigation?",
    "o": [
      "Serum bilirubin urgently, within 2 hours",
      "Transcutaneous bilirubin urgently, within 2 hours",
      "Serum bilirubin at the routine newborn review in 24 hours",
      "Direct antiglobulin test first, using its result to decide whether bilirubin measurement is needed",
      "No immediate test if the baby is feeding normally"
    ],
    "a": 0,
    "e": "Suspected jaundice in the first 24 hours requires urgent serum bilirubin within 2 hours, regardless of how well the baby appears. Also arrange urgent medical review as soon as possible and within 6 hours to look for a pathological cause. A transcutaneous reading is not the recommended first measurement at this age. A direct antiglobulin test may help establish a cause but does not replace or delay bilirubin measurement.",
    "s": "https://www.nice.org.uk/guidance/cg98/chapter/recommendations",
    "k": "Visible jaundice in the first 24 hours: serum bilirubin within 2 hours, with urgent medical review."
  },
  {
    "t": "Neonatal Physiology",
    "q": "A baby born at 39 weeks develops visible jaundice for the first time at 58 hours of age. The baby is feeding well and has not received phototherapy. A transcutaneous bilirubinometer is available. What is the most appropriate first measurement under NICE CG98?",
    "o": [
      "A visual estimate alone, repeated in 6 hours",
      "Serum bilirubin first because all visible jaundice requires an initial blood sample",
      "Transcutaneous bilirubin measurement within 6 hours",
      "Direct antiglobulin test alone, without a bilirubin measurement",
      "No measurement unless jaundice is still present at 14 days"
    ],
    "a": 2,
    "e": "NICE recommends measuring bilirubin within 6 hours in babies older than 24 hours with suspected or obvious jaundice. At 35 weeks' gestation or more, a transcutaneous bilirubinometer is the initial method if available. Confirm a transcutaneous reading over 250 micromol/L in serum; use serum measurement at or above the age-specific treatment threshold and for subsequent measurements. Visual assessment alone does not measure bilirubin, and a well-looking baby still needs measurement.",
    "s": "https://www.nice.org.uk/guidance/cg98/chapter/recommendations",
    "k": "In a baby born at 35 weeks or later who is more than 24 hours old, use transcutaneous bilirubin first if available, then confirm in serum when indicated."
  },
  {
    "t": "Labour & Fetal Physiology",
    "q": "Six hours after catheter removal following a forceps birth under epidural analgesia, a woman has not passed urine. She has a strong urge to void, suprapubic pain, and a palpable bladder. Her pulse is 82 beats/min and blood pressure is 114/72 mmHg, with no excessive bleeding. A bedside bladder scanner is available. What is the best initial step?",
    "o": [
      "Give a rapid intravenous fluid bolus and reassess in four hours",
      "Give a diuretic to stimulate urine production",
      "Reassure her and leave her until the next routine review",
      "Send a urine culture before assessing the bladder",
      "Assess bladder volume promptly with a bedside bladder scan and manage retention according to the result"
    ],
    "a": 4,
    "e": "Inability to void with a painful palpable bladder, particularly after instrumental birth and epidural analgesia, suggests acute urinary retention. Assess bladder volume promptly and act on the local retention pathway, including catheter drainage when indicated. Giving fluids or diuretics does not address a full bladder, and waiting or prioritising a culture could delay relief of distension.",
    "s": "https://www.rightdecisions.scot.nhs.uk/maternity-gynaecology-guidelines/maternity/common-obstetric-problems-intrapartum-labour-ward/bladder-care-intrapartum-and-postnatal-1160/",
    "k": "No void plus a painful, palpable bladder suggests retention; assess and address bladder distension promptly."
  },
  {
    "t": "Pathology",
    "q": "An hour after vaginal birth, an indwelling catheter has drained 8 mL of urine. The catheter is patent and the bladder is not distended. Measured blood loss is 1,100 mL and bleeding continues. She is pale, with pulse 132 beats/min and blood pressure 78/44 mmHg. What is the immediate priority?",
    "o": [
      "Activate the major obstetric haemorrhage response and start immediate resuscitation while addressing the bleeding",
      "Replace the patent catheter and wait for another hourly urine measurement",
      "Give intravenous furosemide to increase urine output",
      "Obtain a renal ultrasound before treating the bleeding",
      "Encourage oral fluids and observe for a spontaneous void"
    ],
    "a": 0,
    "e": "Active bleeding, marked tachycardia and hypotension indicate haemorrhagic shock. The low urine output with a patent catheter and an empty bladder is consistent with reduced renal perfusion. Call the obstetric haemorrhage team, begin resuscitation and address the source in parallel. Catheter replacement, a diuretic, imaging or oral fluids would delay treatment of the cause.",
    "s": "https://www.nice.org.uk/guidance/ng235/resources/management-of-postpartum-haemorrhage-visual-summary-pdf-13187003437",
    "k": "Oliguria with active bleeding and circulatory shock is a marker of poor perfusion; treat the haemorrhage, not the urine number."
  }
];
  batch.forEach(function(q){ QUESTIONS.push(q); });
})();
