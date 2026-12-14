/* MRCOG Part 1: CTG questions (added 2026-12-15).
   Wiring mirrors 15-sba-13.js: loaded after 15-gate.js, so on the free plan
   QUESTIONS has already been trimmed to 50 and nothing is added; on the full
   plan the questions are appended. The EMQ_THEMES guard keeps them out of the
   free-trial mock bank rebuild in 15-mock.js, so mock migration is unchanged.
   Topic 'Labour & Fetal Physiology' maps to the Physiology & Biophysics module. */
var P1_CTG_EXTRA=[
 {
  "t": "Labour & Fetal Physiology",
  "q": "In labour the CTG shows contractions 3 in 10 minutes, baseline 138 beats/minute, variability 9 beats/minute and accelerations, with no decelerations. How is the trace categorised overall?",
  "o": [
   "Pathological",
   "Suspicious",
   "Normal",
   "Unclassifiable without fetal blood sampling",
   "Abnormal because accelerations are present"
  ],
  "a": 2,
  "e": "All four features are white: contractions fewer than 5 in 10 minutes, stable baseline 110-160, variability 5-25 and no decelerations. A trace with no amber or red feature is normal; accelerations are reassuring.",
  "s": "Source: NICE Guideline NG229, Fetal monitoring in labour",
  "k": "Normal CTG = all four NG229 features white.",
  "why": [
   "Pathological needs a red feature or two amber features; none is present.",
   "Suspicious needs one amber feature; none is present.",
   "Correct: all four features are white, so the trace is normal.",
   "Fetal blood sampling is not needed to classify a normal trace.",
   "Accelerations are reassuring, not abnormal."
  ]
 },
 {
  "t": "Labour & Fetal Physiology",
  "q": "Which baseline fetal heart rate is categorised red in NICE NG229?",
  "o": [
   "112 beats/minute, stable",
   "100 beats/minute, stable throughout with normal variability",
   "145 beats/minute after a rise of 10 beats/minute",
   "165 beats/minute",
   "155 beats/minute, stable"
  ],
  "a": 3,
  "e": "Baseline below 100 or above 160 beats/minute is red. A stable 110-160 is white; 100-109, a rise of 20 or more, or an undeterminable baseline is amber.",
  "s": "Source: NICE Guideline NG229, Fetal monitoring in labour",
  "k": "Baseline red: below 100 or above 160 beats/minute.",
  "why": [
   "112 stable is within the white 110-160 range.",
   "100-109 is amber, not red.",
   "145 is white and a 10 beat rise is below the amber threshold of 20.",
   "Correct: above 160 beats/minute is a red baseline feature.",
   "155 stable is white."
  ]
 },
 {
  "t": "Labour & Fetal Physiology",
  "q": "Baseline variability has been below 5 beats/minute for 60 minutes in labour. How is the variability feature categorised?",
  "o": [
   "White",
   "Amber",
   "Red",
   "Normal if accelerations were present earlier",
   "Unclassifiable"
  ],
  "a": 2,
  "e": "Variability below 5 beats/minute for 30-50 minutes is amber; for more than 50 minutes it is red. A sinusoidal pattern and variability above 25 for more than 10 minutes are also red.",
  "s": "Source: NICE Guideline NG229, Fetal monitoring in labour",
  "k": "Variability below 5 for over 50 minutes is red.",
  "why": [
   "White variability is 5-25 beats/minute.",
   "Amber is below 5 for 30-50 minutes; 60 minutes exceeds that.",
   "Correct: below 5 for more than 50 minutes is red.",
   "Earlier accelerations do not change the current variability category.",
   "Duration and bandwidth are given, so it can be categorised."
  ]
 },
 {
  "t": "Labour & Fetal Physiology",
  "q": "Decelerations mirror each contraction, starting early and recovering by the end of the contraction, with no other CTG changes. What is the usual mechanism and category?",
  "o": [
   "Cord compression; amber",
   "Head compression; white",
   "Uteroplacental insufficiency; red",
   "Maternal hypotension; amber",
   "Fetal sleep; white"
  ],
  "a": 1,
  "e": "Early decelerations mirror contractions and are caused by fetal head compression. They are uncommon and benign when unaccompanied by other changes, and the decelerations feature is white.",
  "s": "Source: NICE Guideline NG229, Fetal monitoring in labour",
  "k": "Early decelerations = head compression, white.",
  "why": [
   "Cord compression causes variable decelerations, not this mirrored pattern.",
   "Correct: early decelerations reflect head compression and are white.",
   "Uteroplacental insufficiency causes late decelerations.",
   "Hypotension would not produce decelerations mirroring every contraction in this way.",
   "Sleep reduces variability; it does not cause early decelerations."
  ]
 },
 {
  "t": "Labour & Fetal Physiology",
  "q": "Rapid decelerations vary in timing and shape relative to contractions, recover quickly and show shouldering. What is the most likely mechanism?",
  "o": [
   "Umbilical cord compression",
   "Fetal head compression",
   "Uteroplacental insufficiency",
   "Maternal fever",
   "Fetal anaemia"
  ],
  "a": 0,
  "e": "Variable decelerations have rapid falls with variable timing and are caused mainly by umbilical cord compression. Without concerning characteristics such as duration over 60 seconds or slow return, they are white.",
  "s": "Source: NICE Guideline NG229, Fetal monitoring in labour",
  "k": "Variable decelerations = cord compression.",
  "why": [
   "Correct: variable timing and rapid recovery point to cord compression.",
   "Head compression causes early decelerations mirroring contractions.",
   "Uteroplacental insufficiency causes late decelerations.",
   "Fever raises baseline rate rather than causing variable decelerations.",
   "Anaemia can cause a sinusoidal pattern, not variable decelerations."
  ]
 },
 {
  "t": "Labour & Fetal Physiology",
  "q": "Which is a concerning characteristic of variable decelerations in NG229?",
  "o": [
   "Shouldering present",
   "Duration more than 60 seconds",
   "Rapid return to baseline",
   "Variability preserved within the deceleration",
   "Depth of 20 beats/minute"
  ],
  "a": 1,
  "e": "Concerning characteristics are duration over 60 seconds, reduced variability within the deceleration, slow or absent return to baseline, and loss of previously present shouldering.",
  "s": "Source: NICE Guideline NG229, Fetal monitoring in labour",
  "k": "Concerning variable: over 60 seconds, reduced variability within, slow return, lost shouldering.",
  "why": [
   "Shouldering present is reassuring; losing it is concerning.",
   "Correct: lasting more than 60 seconds is a concerning characteristic.",
   "Rapid return is reassuring; slow or absent return is concerning.",
   "Preserved variability within is reassuring; reduced variability is concerning.",
   "Depth alone is not one of the listed concerning characteristics."
  ]
 },
 {
  "t": "Labour & Fetal Physiology",
  "q": "Repetitive late decelerations have been present for 40 minutes, with baseline 150 and variability 6 beats/minute. How is the decelerations feature categorised?",
  "o": [
   "White",
   "Amber",
   "Red",
   "Normal because variability is preserved",
   "Unclassifiable without scalp stimulation"
  ],
  "a": 2,
  "e": "Repetitive late decelerations for less than 30 minutes are amber; for more than 30 minutes they are red, making the overall trace pathological. Late decelerations reflect uteroplacental insufficiency.",
  "s": "Source: NICE Guideline NG229, Fetal monitoring in labour",
  "k": "Repetitive late decelerations over 30 minutes are red.",
  "why": [
   "White decelerations are none, early, or variable without concerning characteristics.",
   "Amber applies to repetitive late decelerations for less than 30 minutes.",
   "Correct: repetitive late decelerations beyond 30 minutes are red.",
   "Preserved variability does not downgrade the decelerations feature.",
   "The feature is categorised from the trace; scalp stimulation informs management."
  ]
 },
 {
  "t": "Labour & Fetal Physiology",
  "q": "A trace has one amber feature and one red feature. What is the overall categorisation?",
  "o": [
   "Normal",
   "Suspicious",
   "Pathological",
   "Reassuring if accelerations are present",
   "Depends only on baseline rate"
  ],
  "a": 2,
  "e": "Overall: normal is all white, suspicious is any one amber, and pathological is any one red feature or two or more amber features.",
  "s": "Source: NICE Guideline NG229, Fetal monitoring in labour",
  "k": "One red or two amber features = pathological.",
  "why": [
   "Normal requires all four features white.",
   "Suspicious is one amber with no red feature.",
   "Correct: any single red feature makes the trace pathological.",
   "Accelerations are considered alongside, but do not cancel a red feature.",
   "All four features count, not baseline alone."
  ]
 },
 {
  "t": "Labour & Fetal Physiology",
  "q": "A trace has two amber features and no red feature. What is the overall categorisation?",
  "o": [
   "Normal",
   "Suspicious",
   "Pathological",
   "Normal if the woman is low risk",
   "Suspicious only in the second stage"
  ],
  "a": 2,
  "e": "Two or more amber features make the trace pathological even without a red feature; one amber alone is suspicious.",
  "s": "Source: NICE Guideline NG229, Fetal monitoring in labour",
  "k": "Two amber features = pathological.",
  "why": [
   "Normal requires no amber or red features.",
   "One amber alone is suspicious; two ambers go further.",
   "Correct: two or more amber features are pathological.",
   "Risk status informs management but not the categorisation rule.",
   "The rule applies in all stages of labour."
  ]
 },
 {
  "t": "Labour & Fetal Physiology",
  "q": "Five contractions in 10 minutes with reduced resting time are seen on oxytocin, with a suspicious trace. What is the most appropriate first action?",
  "o": [
   "Give maternal facial oxygen",
   "Reduce or stop the oxytocin",
   "Give intravenous fluids routinely",
   "Perform fetal blood sampling immediately",
   "Continue oxytocin and review in an hour"
  ],
  "a": 1,
  "e": "Five or more contractions in 10 minutes is an amber contractions feature. Reduce contraction frequency by reducing or stopping oxytocin, consider a tocolytic, and assess the whole picture. Maternal oxygen and routine fluids are not recommended for CTG abnormalities alone.",
  "s": "Source: NICE Guideline NG229, Fetal monitoring in labour",
  "k": "Excessive contractions: reduce or stop oxytocin first.",
  "why": [
   "NG229 says do not offer maternal facial oxygen for fetal heart rate abnormalities.",
   "Correct: reducing or stopping oxytocin treats the likely cause.",
   "Fluids are for hypotension or sepsis, not routine CTG treatment.",
   "Scalp sampling does not come before correcting hyperstimulation.",
   "Continuing oxytocin risks worsening reduced placental perfusion."
  ]
 },
 {
  "t": "Labour & Fetal Physiology",
  "q": "Which statement about maternal oxygen in NG229 conservative measures is correct?",
  "o": [
   "Offer facial oxygen for any pathological trace",
   "Do not offer maternal facial oxygen to treat fetal heart rate abnormalities",
   "Oxygen replaces the need to stop oxytocin",
   "Oxygen is first-line for reduced variability",
   "Oxygen is recommended with intravenous fluids"
  ],
  "a": 1,
  "e": "NG229 explicitly advises not to offer maternal facial oxygen therapy as part of conservative measures for fetal heart rate abnormalities because it may harm the baby; treat the underlying cause instead.",
  "s": "Source: NICE Guideline NG229, Fetal monitoring in labour",
  "k": "No maternal facial oxygen for CTG abnormalities alone.",
  "why": [
   "Oxygen is specifically not recommended for this indication.",
   "Correct: NG229 advises against maternal facial oxygen for CTG abnormalities.",
   "Stopping oxytocin for hyperstimulation remains essential.",
   "Reduced variability needs cause assessment, not oxygen.",
   "Neither oxygen nor routine fluids is recommended for CTG changes alone."
  ]
 },
 {
  "t": "Labour & Fetal Physiology",
  "q": "Digital fetal scalp stimulation during a pathological trace produces an acceleration with sustained improvement. How should this be interpreted?",
  "o": [
   "Proof of acidosis",
   "Reassuring sign; continue close monitoring and reassess",
   "Indication for immediate caesarean birth",
   "Invalid unless followed by blood sampling",
   "Sign of maternal pulse recording"
  ],
  "a": 1,
  "e": "An acceleration after digital fetal scalp stimulation with sustained improvement is reassuring. No acceleration is worrying and expedited birth may be necessary. Document the outcome.",
  "s": "Source: NICE Guideline NG229, Fetal monitoring in labour",
  "k": "Acceleration after scalp stimulation is reassuring; none is worrying.",
  "why": [
   "An acceleration argues against significant acidosis, not for it.",
   "Correct: acceleration with sustained improvement is reassuring, with continued monitoring.",
   "A reassuring response does not mandate immediate caesarean birth.",
   "NG229 uses the stimulation response itself; blood sampling has no NICE recommendation.",
   "Scalp stimulation response is a fetal response, not maternal pulse artefact."
  ]
 },
 {
  "t": "Labour & Fetal Physiology",
  "q": "What is the NICE NG229 position on fetal blood sampling?",
  "o": [
   "Recommended for every pathological trace",
   "Recommended against in all cases",
   "Unable to make a recommendation because of limited evidence",
   "Required before expediting birth",
   "Only recommended before 34 weeks"
  ],
  "a": 2,
  "e": "NG229 states NICE is unable to make a recommendation about fetal blood sampling because of limited evidence, so use follows local policy and must not delay birth in acute compromise.",
  "s": "Source: NICE Guideline NG229, Fetal monitoring in labour",
  "k": "Fetal blood sampling: no NICE recommendation, limited evidence.",
  "why": [
   "It is not mandated for every pathological trace.",
   "It is not recommended against either.",
   "Correct: limited evidence means no recommendation either way.",
   "Expedited birth must not wait for sampling in acute compromise.",
   "Prematurity is a caution or contraindication where sampling is used, not an indication."
  ]
 },
 {
  "t": "Labour & Fetal Physiology",
  "q": "A single prolonged deceleration has lasted 4 minutes. What is the appropriate response?",
  "o": [
   "Routine hourly review",
   "Urgent obstetric help, conservative measures, exclude acute events and prepare to expedite birth if it persists",
   "Maternal oxygen and reassess in 30 minutes",
   "Increase oxytocin",
   "Document and continue usual care"
  ],
  "a": 1,
  "e": "A single prolonged deceleration of 3 minutes or more is a red feature. Seek urgent obstetric help, start conservative measures, exclude cord prolapse, abruption and uterine rupture, and expedite birth if bradycardia persists, reassessing if it recovers.",
  "s": "Source: NICE Guideline NG229, Fetal monitoring in labour",
  "k": "Prolonged deceleration 3 minutes or more: urgent help and prepare to expedite.",
  "why": [
   "This is a red feature needing urgent action, not routine review.",
   "Correct: urgent review, conservative measures, exclude acute events, prepare to expedite.",
   "Oxygen is not recommended and 30 minutes is too long to wait.",
   "Increasing oxytocin could worsen fetal compromise.",
   "Usual care is unsafe with a prolonged deceleration."
  ]
 },
 {
  "t": "Labour & Fetal Physiology",
  "q": "At 30 weeks a CTG shows baseline 155 beats/minute, variability 4 beats/minute and no accelerations. What is the best interpretation?",
  "o": [
   "Definitely pathological; expedite birth",
   "Apply term thresholds cautiously: preterm traces have higher baseline, less variability and fewer accelerations, so involve senior decision-makers",
   "Normal because preterm traces need no review",
   "Maternal pulse until proven otherwise",
   "Sinusoidal pattern"
  ],
  "a": 1,
  "e": "Before term the baseline tends to be higher and variability and accelerations are less developed, so NG229 term categories must be applied cautiously with senior input and the whole clinical picture, rather than triggering automatic expedited birth.",
  "s": "Source: NICE Guideline NG229, Fetal monitoring in labour",
  "k": "Preterm CTG: higher baseline, lower variability, fewer accelerations \u2014 interpret cautiously.",
  "why": [
   "These values alone at 30 weeks do not mandate expedited birth.",
   "Correct: preterm physiology changes the trace; senior, contextual interpretation is needed.",
   "Preterm traces still need review and documentation.",
   "Maternal pulse should be checked, but this pattern fits preterm physiology.",
   "No sinusoidal pattern is described."
  ]
 }
];
if(typeof QUESTIONS!=="undefined"&&typeof EMQ_THEMES!=="undefined"&&QUESTIONS.length>50){QUESTIONS.push.apply(QUESTIONS,P1_CTG_EXTRA);}
