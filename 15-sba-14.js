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
  "e": "All four features are white, so this is a normal trace. Confirmed fetal accelerations are reassuring; their absence alone on an otherwise normal trace does not indicate acidosis. In second stage, apparent accelerations are most likely maternal pulse: distinguish fetal and maternal rates at least every 5 minutes, and follow NICE escalation if they cannot be distinguished.",
  "s": "https://www.nice.org.uk/guidance/ng229/chapter/Recommendations",
  "k": "Normal CTG = all four NG229 features white.",
  "why": [
   "Pathological needs a red feature or two amber features; none is present.",
   "Suspicious needs one amber feature; none is present.",
   "Correct: all four features are white, so the trace is normal.",
   "Fetal blood sampling is not needed to classify a normal trace.",
   "Confirmed fetal accelerations in this first-stage trace are reassuring, not an abnormal feature."
  ],
  "revisedStem": "In first-stage labour, the CTG shows 3 contractions in 10 minutes, a fetal baseline of 138 bpm, variability 9 bpm and fetal accelerations, with no decelerations. How is the trace categorised overall?"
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
  "e": "A first-stage baseline below 100 or above 160 bpm is red. A stable 110-160 bpm is white; 100-109 bpm, a rise of at least 20 bpm since labour started or the previous hourly review, or an undetermined baseline is amber. With a stable 100-109 bpm throughout labour, usual care can continue only if variability is normal and there are no variable or late decelerations. A rise of at least 20 bpm is red in active second stage.",
  "s": "https://www.nice.org.uk/guidance/ng229/chapter/Recommendations",
  "k": "Baseline red: below 100 or above 160 beats/minute.",
  "why": [
   "112 stable is within the white 110-160 range.",
   "100-109 is amber, not red.",
   "In first stage, a baseline of 145 bpm after a rise of 10 bpm does not meet the 20 bpm amber rise criterion.",
   "Correct: above 160 beats/minute is a red baseline feature.",
   "155 stable is white."
  ],
  "revisedStem": "In the first stage of labour, which baseline fetal heart rate finding is categorised red under NICE NG229?"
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
  "e": "A late deceleration starts in the middle or near the end of a contraction, reaches its nadir more than 20 seconds after the contraction peak, and ends after the contraction. NICE NG229 classifies all late decelerations as red, regardless of duration or repetition. Time and repetition thresholds for concerning variable decelerations do not apply to late decelerations.",
  "s": "https://www.nice.org.uk/guidance/ng229/chapter/Recommendations",
  "k": "All late decelerations are red, regardless of duration or repetition.",
  "why": [
   "White decelerations are none, early, or variable without concerning characteristics.",
   "Amber timing rules for concerning variable decelerations do not apply to late decelerations.",
   "Correct: a clearly late deceleration is red even if seen only once.",
   "Preserved variability does not downgrade the decelerations feature.",
   "The feature is categorised from the trace; scalp stimulation informs management."
  ],
  "revisedStem": "During labour, one clearly late deceleration is seen on a short section of CTG. How is the decelerations feature categorised under NICE NG229?"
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
  "e": "At least 5 contractions in 10 minutes with reduced resting time, or hypertonus, is amber. At least 5 contractions in 10 minutes calls for full risk assessment and action to reduce frequency. Reduce or stop oxytocin if in use; for excessive contraction frequency offer a tocolytic as indicated (NICE suggests subcutaneous terbutaline 0.25 mg). Do not give maternal oxygen for fetal heart rate abnormalities alone; maternal hypoxia or preoxygenation are separate indications.",
  "s": "https://www.nice.org.uk/guidance/ng229/chapter/Recommendations",
  "k": "At least 5 contractions in 10 minutes: assess and reduce frequency. Reduce or stop oxytocin if in use and offer tocolysis for excessive contractions as indicated.",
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
  "e": "For a suspicious trace with antenatal or intrapartum risk factors for fetal compromise, consider digital fetal scalp stimulation. An acceleration with sustained CTG improvement supports continued monitoring of fetal heart rate and the clinical picture. No acceleration is concerning and expedited birth may be necessary. For a pathological trace, obtain urgent obstetric and senior midwifery review, exclude acute events and start indicated conservative measures. If it remains pathological, obtain further urgent review and consider expediting birth, with a very low threshold when risk factors are evolving.",
  "s": "https://www.nice.org.uk/guidance/ng229/chapter/Recommendations",
  "k": "On a suspicious CTG with risk factors, acceleration with sustained improvement supports continued monitoring. No acceleration is concerning.",
  "why": [
   "An acceleration argues against significant acidosis, not for it.",
   "Correct: in this setting, continue monitoring the fetal heart rate and the clinical picture after an acceleration with sustained improvement.",
   "The response supports continued monitoring in this scenario; a persistently pathological trace requires separate urgent escalation.",
   "NG229 uses the stimulation response itself; blood sampling has no NICE recommendation.",
   "Scalp stimulation response is a fetal response, not maternal pulse artefact."
  ],
  "revisedStem": "A woman has a suspicious intrapartum CTG and risk factors for fetal compromise. Digital fetal scalp stimulation gives a fetal heart rate acceleration with sustained improvement in the trace. How should this be interpreted?"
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
  "e": "NG229 1.7.1 makes no general recommendation on fetal blood sampling because evidence is limited. NG25 1.12.9-1.12.11 says not to sample below 34+0 weeks. At 34+0 to 36+6 weeks, discuss possible use if benefits are likely to outweigh risks. When offering sampling, explain that caesarean birth is likely if a sample cannot be obtained. Sampling must not delay acutely indicated birth.",
  "s": "https://www.nice.org.uk/guidance/ng229/chapter/Recommendations",
  "k": "Fetal blood sampling: no NICE recommendation, limited evidence.",
  "why": [
   "It is not mandated for every pathological trace.",
   "It is not recommended against either.",
   "Correct: limited evidence means no recommendation either way.",
   "Expedited birth must not wait for sampling in acute compromise.",
   "NG25 says not to sample below 34+0 weeks; at 34+0 to 36+6 weeks discuss possible use only if benefits are likely to outweigh risks."
  ]
 },
 {
  "t": "Labour & Fetal Physiology",
  "q": "A single prolonged deceleration has lasted 4 minutes. What is the appropriate response?",
  "o": [
   "Routine hourly review",
   "Urgent obstetric review, assess for acute events, start indicated measures and prepare urgent birth",
   "Maternal oxygen and reassess in 30 minutes",
   "Increase oxytocin",
   "Document and continue usual care"
  ],
  "a": 1,
  "e": "For acute bradycardia or a single prolonged deceleration lasting 3 minutes or more, urgently seek obstetric review. Expedite birth if an acute event is found (such as cord prolapse, suspected abruption or suspected rupture). Address likely causes, start indicated conservative measures and prepare urgent birth with paediatric or neonatal support. Expedite if bradycardia persists for 9 minutes, or earlier with significant risk factors. If FHR recovers within 9 minutes, reassess the decision in light of other risk factors and discuss it with the woman.",
  "s": "https://www.nice.org.uk/guidance/ng229/chapter/Recommendations",
  "k": "At 3 minutes seek urgent obstetric review and prepare urgent birth. Expedite for an acute event, or for ongoing bradycardia at 9 minutes or earlier with significant risk factors.",
  "why": [
   "This is a red feature needing urgent action, not routine review.",
   "Correct: get urgent review and prepare for birth. Expedite if there is an acute event or if bradycardia persists for 9 minutes, sooner with significant risk factors.",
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
   "Confirm the fetal signal, assess the clinical picture and trend, and involve a senior decision-maker",
   "Normal because preterm traces need no review",
   "Maternal pulse until proven otherwise",
   "Sinusoidal pattern"
  ],
  "a": 1,
  "e": "NG25 1.12.3 says evidence on individual CTG features as signs of hypoxia or acidosis in preterm labour is limited and broadly consistent with term evidence. An abnormal trace does not by itself prove hypoxia or acidosis. Distinguish fetal from maternal heart rate, assess the whole picture and trend, and seek senior review for persistent or evolving concerns. Do not dismiss low variability simply because the baby is preterm.",
  "s": "https://www.nice.org.uk/guidance/ng25/chapter/Recommendations",
  "k": "In preterm labour, verify the fetal signal and assess the whole picture and trend. Do not dismiss persistent or worsening low variability as prematurity.",
  "why": [
   "These values alone at 30 weeks do not mandate expedited birth.",
   "Correct: check signal and trends and seek senior review; evidence on individual CTG signs in preterm labour is limited.",
   "Preterm traces still need review and documentation.",
   "Check and distinguish maternal and fetal heart rates; the pattern alone neither proves maternal artefact nor makes the trace normal.",
   "No sinusoidal pattern is described."
  ],
  "revisedStem": "A woman is in labour at 30 weeks. Over the past 20 minutes CTG variability has fallen to 4 bpm; baseline is 155 bpm and there are no accelerations. What is the best next interpretation or action?"
 }
];
if(typeof QUESTIONS!=="undefined"&&typeof EMQ_THEMES!=="undefined"&&QUESTIONS.length>50){QUESTIONS.push.apply(QUESTIONS,P1_CTG_EXTRA);}
