PS.cholestasis = { name:"Derya Yilmaz, 30 — 34 weeks, severe itching, peak bile acids 112 µmol/L.",
steps:[
 { say:"This itching is driving me mad — my palms and soles, all night, every night. There’s not even a rash. What is wrong with me?",
   do:"Scratching her palms; exhausted from broken sleep.",
   pts:[["gather","Confirm the classic pattern (palms/soles, worse at night, no rash)","palms|soles|night|rash"],
        ["reason","Explain intrahepatic cholestasis in plain language","cholestasis|liver|bile"],
        ["gather","Ask about dark urine, pale stools, jaundice, and the baby’s movements","urine|stools|yellow|jaundice|movements"]],
   model:"That pattern — palms and soles, worse at night, and no rash — is very characteristic, and your blood tests confirm it: this is intrahepatic cholestasis of pregnancy, a liver condition that appears in pregnancy and settles after the baby is born. The liver isn’t clearing bile acids properly, so they build up in your blood and cause the itching. Two quick checks: has your urine gone dark or your stools pale, any yellowing of your eyes — and how has the baby been moving?",
   ch:[["Confirm the classic itch pattern, explain cholestasis in plain language, and ask about urine, stools, jaundice and fetal movements.",2],["“Your bloods confirm obstetric cholestasis — a pregnancy liver condition that causes the itching.”",1],["“It’s a common pregnancy itch — antihistamines should help you sleep.”",0]],
   react:["Movements are fine, nothing else like that. But I read it can kill the baby. My bile acids were 112 — what does that number actually mean?","What does 112 mean? I read it can cause stillbirth."] },
 { say:"I read this condition can cause stillbirth. My bile acids were 112 — what does that number actually mean for my baby?",
   do:"Has read the frightening version; needs the stratified truth.",
   pts:[["reason","Give the bile acid bands (19–39 mild, 40–99 moderate, ≥100 severe)","19|40|100|bands|mild|moderate|severe"],
        ["comm","Frame the risk honestly: the increase in stillbirth risk is mainly at ≥100","risk|stillbirth|mainly|higher"],
        ["comm","Reassure that most women with cholestasis have healthy babies","most|healthy|well"]],
   model:"I’m glad you asked me rather than sitting with the internet version. Bile acids are grouped: 19 to 39 is mild, 40 to 99 is moderate, and 100 or above is the severe range — your peak of 112 puts you in that top group. Here is the honest picture: most women with cholestasis, even in the higher bands, have healthy babies. But the research shows the risk of stillbirth does rise once levels reach 100 or more, and below that it looks much the same as any pregnancy. That single fact is what changes your plan — not panic, but a deliberate decision about when the baby is born.",
   ch:[["Give the bile acid bands, state her 112 is in the severe range, and frame the stillbirth risk honestly (increased mainly at ≥100).",2],["“Above 100 is the severe range, where the stillbirth risk rises — that’s why we’ll plan an earlier birth.”",1],["“At 112 the risk to the baby is significant, so we take it very seriously.”",0]],
   react:["So the baby needs to come early? How early? I’m only 34 weeks.","Does that mean she has to be born early?"] },
 { say:"Does that mean she has to be born early? How early are we talking — I’m only 34 weeks now.",
   do:"Bracing herself; needs the shared decision framed properly.",
   pts:[["reason","State planned birth at 35–36 weeks is discussed/offered at peak bile acids ≥100","35|36 weeks"],
        ["reason","Frame the balance: prematurity risks versus stillbirth risk","prematur|balance|versus|against"],
        ["safety","Weekly LFTs and bile acids meanwhile, and movement awareness","weekly|blood|movements"]],
   model:"With a peak level over 100, national guidance is that we discuss and offer a planned birth at 35 to 36 weeks — so in one to two weeks for you. It’s a balance, and I’ll lay it out honestly: being born at 35 to 36 weeks carries small risks — a chance of needing some help with breathing and a short special-care stay. Set against that is the stillbirth risk of continuing with bile acids at your level, which grows as the weeks pass. Most consultants, and the guideline, judge that at 35 to 36 weeks the balance tips towards birth. It’s a shared decision and we’ll make it with the consultant this week. Meanwhile: blood tests every week, and if her movements reduce at any point, you come in the same day.",
   ch:[["State planned birth at 35–36 weeks for peak bile acids ≥100, frame the prematurity-versus-stillbirth balance as a shared decision, with weekly bloods meanwhile.",2],["“At your level we’d offer delivery at 35 to 36 weeks, weighing early birth against the stillbirth risk.”",1],["“Yes — we’ll induce you this week to be safe.”",0]],
   react:["35 to 36 weeks I can accept. Is there a tablet for the itching meanwhile? I haven’t slept in days.","Is there anything for the itch? I’m desperate for sleep."] },
 { say:"Is there anything for the itching meanwhile? I haven’t slept properly in days — I’m desperate.",
   do:"Exhausted; wants relief, and honesty about what the tablet can’t do.",
   challenge:true,
   pts:[["reason","Offer ursodeoxycholic acid — may help the itch for some women","ursodeoxycholic|tablet"],
        ["reason","Be honest: it does NOT reduce stillbirth (PITCHES), so it doesn’t change the birth plan","not reduce|doesn't reduce|stillbirth|pitch"],
        ["comm","Add practical measures (emollients, loose clothing, cool room)","cream|emollient|loose|cool"]],
   model:"There is a tablet — ursodeoxycholic acid — and I’m happy to prescribe it, because it does ease the itching for some women. But I owe you the whole truth about it: the big trial of this drug showed it does not reduce stillbirth or other complications for the baby. So it may help you sleep, but it doesn’t make the pregnancy safer, and it doesn’t change the plan for birth at 35 to 36 weeks — please don’t let a better night’s sleep convince you the risk has gone. Alongside it: plain emollient creams, loose cotton clothing and a cool bedroom genuinely help. And if the itching suddenly worsens or the baby’s movements reduce, you come in — don’t wait for the weekly bloods.",
   ch:[["Offer ursodeoxycholic acid for itch with the honest caveat that it does not reduce stillbirth (PITCHES), plus practical measures.",2],["“There’s a tablet that can help the itch, though it doesn’t change the delivery plan.”",1],["“Yes — the tablet lowers the bile acids and protects the baby, so we may not need an early delivery after all.”",0]],
   react:["I appreciate you not overselling it. When do I see the consultant about the birth date?","Thank you — honest answers help more than false hope."] }
],
history:[["Where exactly is the itching, and when is it worst?","Palms and soles mainly, some on my tummy. Nights are unbearable — I scratch till I bleed."],
 ["Any rash?","None. My skin looks completely normal, which makes people think I’m exaggerating."],
 ["Dark urine, pale stools, yellowing?","No — none of that. Just the itching."],
 ["How is the baby moving?","Normally — very active in the evenings, as usual."],
 ["Have you had this before, or gallstones?","No. First pregnancy. My mother said she itched terribly with me, though."],
 ["Any medicines or allergies?","Just pregnancy vitamins. No allergies."]],
ice:[["What did you think was causing the itch? (her idea)","An allergy — I changed my washing powder twice before I mentioned it to anyone."],
 ["What worries you most? (her concern)","Stillbirth. The word is in my head day and night since I read about it."],
 ["What were you expecting today? (her expectation)","A cream and a blood test. Not a conversation about delivering at 35 weeks."]]};

PS.preterm = { name:"Sophie Lambert, 26 — first baby, 29+3 weeks, preterm labour, cervix 2 cm. No NICU cot in this unit tonight.",
steps:[
 { say:"The pains are coming every few minutes and they said my cervix is opening. It’s far too early — what’s happening to my baby?",
   do:"Frightened, gripping the bed during contractions.",
   pts:[["comm","Explain plainly: labour may be starting early; the team is acting now","early|labour|acting|now"],
        ["safety","Name the priorities: steroids for the baby’s lungs, and assessment","steroid|lungs|assess"],
        ["gather","Ask about liquor, bleeding, infection symptoms, movements","waters|bleeding|temperature|movements"]],
   model:"Sophie, I’ll explain exactly what’s happening. At 29 weeks your cervix has started to open with regular contractions, which means labour may be starting much too early. We’re acting on several fronts at once: checking you and the baby, looking for any infection, and starting treatments that help the baby if she is born early — the first is a steroid injection to mature her lungs. Quick questions while we work: have your waters broken, any bleeding or feeling feverish, and how has the baby been moving?",
   ch:[["Explain preterm labour plainly, name steroids as the first treatment, and ask about liquor, bleeding, infection and movements.",2],["“You’re in preterm labour. We’ll give steroids for the baby’s lungs and monitor you both closely.”",1],["“Try to relax — contractions at this stage often settle on their own.”",0]],
   react:["Waters haven’t broken. What are these other medicines for — someone mentioned magnesium and a tablet to slow it down?","What else will you give me?"] },
 { say:"What are all these medicines for? Someone mentioned steroid injections, magnesium, and a tablet to slow the contractions.",
   do:"Needs each drug’s purpose, not just its name.",
   pts:[["reason","Steroids: mature the baby’s lungs","steroid|lungs"],
        ["reason","Magnesium sulfate: protects the baby’s brain (neuroprotection) below 30 weeks","magnesium|brain|protect"],
        ["reason","Nifedipine tocolysis: buys 24–48 hours for steroids and transfer — doesn’t stop labour for good","nifedipine|delay|48 hours|buy time"]],
   model:"Each one has a specific job. The steroid injections mature the baby’s lungs, so if she’s born early she can breathe more easily — they work best over the next 24 to 48 hours. The magnesium drip protects the baby’s brain: at under 30 weeks it reduces the chance of cerebral palsy, and we monitor you closely while it runs because it can make you feel hot and flushed. The tablet, nifedipine, relaxes the womb to slow the contractions — its job is to buy us those 24 to 48 hours for the steroids to work and for the transfer I’m about to explain. It isn’t expected to stop labour altogether, and I’d rather you heard that from me now.",
   ch:[["Explain steroids for lungs, magnesium for brain protection under 30 weeks, and nifedipine tocolysis to buy 24–48 hours.",2],["“Steroids for her lungs, magnesium to protect her brain, and nifedipine to slow things down for a day or two.”",1],["“They’re all standard medicines to stop the labour and help the baby.”",0]],
   react:["Transfer? What do you mean, transfer? Why can’t I stay here?","Why would I need to move hospitals?"] },
 { say:"Transfer? Why can’t I just stay here and have her here? This is my hospital — my partner has only just got here.",
   do:"Distressed at the idea of moving mid-labour; the challenge to handle.",
   challenge:true,
   pts:[["comm","Acknowledge how frightening and disruptive this feels","understand|frightening|disruptive|sorry"],
        ["reason","Explain this unit has no intensive care cot tonight; the receiving unit does","cot|intensive care|no cot|specialist"],
        ["reason","Explain in-utero transfer is safer for the baby than transfer after birth","before she is born|in-utero|inside|safer"]],
   model:"I know this feels like the worst possible moment to move, and I’m sorry — if staying were safest, I’d keep you here without hesitation. The problem is simple: a baby born at 29 weeks will very likely need neonatal intensive care, and tonight this unit has no intensive care cot available. The hospital we’re arranging has one ready for her. And transferring her now, still inside you, is genuinely safer than transferring a fragile newborn in an ambulance after birth — your womb is the best transport incubator there is. You’d travel with a midwife, your notes and treatment timings go with you, and your partner can follow straight away.",
   ch:[["Acknowledge the distress, explain there is no NICU cot here tonight, and that in-utero transfer is safer for the baby than postnatal transfer.",2],["“Our neonatal unit is full tonight — the receiving hospital has a cot, and transferring before birth is safest for her.”",1],["“Hospital policy — babies under 30 weeks can’t be delivered here. The ambulance is being arranged.”",0]],
   react:["(Crying) Okay. If it’s best for her. Will the contractions stop on the journey? What if she comes in the ambulance?","Okay — if it keeps her safe. What if she’s born on the way?"] },
 { say:"What if she is born on the way? That’s the thing I’m most frightened of now.",
   do:"Needs a concrete, honest contingency answer.",
   pts:[["safety","Explain the escort, equipment and that transfer only proceeds if the team judge it safe","escort|midwife|safe|assess"],
        ["comm","Be honest: the risk exists but the plan minimises it; she won’t be alone","honest|not alone|with you"],
        ["prof","Explain handover: receiving team, steroids/magnesium timings documented","handover|documented|timings|receiving"]],
   model:"Honest answer: that risk is exactly what the team weighs before any transfer, and if we judged birth to be imminent we would not set off — you’d stay and deliver here with the neonatal team called to you. If we do travel, you won’t be alone for a second: a midwife escorts you with monitoring and emergency equipment, the tocolysis is working to slow things, and the receiving team has your full handover — including the exact times of your steroids and magnesium, so nothing is repeated or missed. The plan is built around the fear you’ve just named; it isn’t an afterthought.",
   ch:[["Explain the transfer only proceeds if judged safe, with a midwife escort and full documented handover of drug timings.",2],["“You’ll have a midwife with you the whole way, and the other hospital will have all your details.”",1],["“That’s very unlikely — try not to think about it.”",0]],
   react:["All right. I trust you. Please ring my partner and explain it to him as well.","Thank you. Please make sure my partner knows everything."] }
],
history:[["Have your waters broken? Any bleeding?","No — waters intact, no bleeding. Just the pains, every four minutes or so."],
 ["Any signs of infection — fever, shivering, pain passing urine?","I feel a bit hot, but that might be fear. Urine’s been fine."],
 ["How has the baby been moving?","Normally — she was kicking away this morning."],
 ["Any previous surgery to your cervix, or treatment on it?","No, nothing. First pregnancy, no procedures."],
 ["Any allergies or medical problems?","No allergies. I’m fit and well normally."],
 ["Who is with you?","My partner — he’s just arrived, he’s parking. Please include him in everything."]],
ice:[["What did you think the pains were? (her idea)","Braxton Hicks. Everyone said practice contractions were normal — these felt different, stronger."],
 ["What worries you most? (her concern)","Her being born at 29 weeks, miles from home, before the steroids even work."],
 ["What were you expecting today? (her expectation)","To be monitored for an hour and sent home with reassurance."]]};

PS.collapse = { name:"Mrs Funmi Adeyemi is unconscious — in this station you speak with the midwife at the bedside and, later, her partner. The ‘patient voice’ lines are theirs.",
steps:[
 { say:"(The midwife, doing compressions) She just collapsed — she’s not breathing properly and I can’t feel a pulse. Compressions are going. What do you need?",
   do:"Resuscitation in progress; the room is filling.",
   pts:[["safety","Confirm the arrest call / help is coming (2222, consultant, anaesthetist, neonatal team)","2222|arrest team|help|consultant|anaesthetist"],
        ["safety","Direct uterine displacement to the left during CPR","uterus|displace|left|tilt"],
        ["safety","Allocate roles and protect compressions (airway, drugs, scribe)","roles|airway|scribe|compressions"]],
   model:"Good compressions — don’t stop. This is a maternal cardiac arrest: confirm the 2222 call is out for the arrest team, consultant obstetrician, anaesthetist and neonatal team. I need one person displacing her uterus manually to the left throughout — that restores blood return to her heart. Roles: you on compressions, swap every two minutes; anaesthetist to the airway for early intubation; two large-bore cannulae above the diaphragm; a scribe calling out times. While we work — tell me what happened in the minutes before she collapsed.",
   ch:[["Confirm the arrest call, direct continuous manual uterine displacement to the left, and allocate resuscitation roles while gathering the history.",2],["“Keep compressions going — displace the uterus to the left, and get me IV access and the anaesthetist.”",1],["“Let’s get her onto the bed properly and tilt the whole bed first, then continue.”",0]],
   react:["She’d complained of breathlessness, then went grey. Her bloods this morning were fine. What else can it be?","She was breathless, then collapsed. No bleeding that we saw."] },
 { say:"(The midwife) She’d been breathless for an hour. No bleeding, no fit that we saw. What are you thinking caused it?",
   do:"CPR ongoing; defibrillator attached — non-shockable rhythm.",
   pts:[["reason","Work through reversible causes including obstetric ones (haemorrhage, eclampsia, AFE, sepsis, PE)","haemorrhage|eclampsia|emboli|sepsis|pulmonary|causes"],
        ["safety","Ask about drugs given (magnesium, anaesthetics, local anaesthetic toxicity) and recent events","magnesium|anaesthetic|drugs|epidural"],
        ["safety","Give adrenaline per ALS and keep interruptions minimal","adrenaline|als|protocol"]],
   model:"Work the causes systematically while CPR continues: the four Hs and four Ts, plus the obstetric list — concealed haemorrhage, eclampsia, amniotic fluid embolism, sepsis, a massive pulmonary embolism, and anaesthetic causes like a high block or local anaesthetic toxicity. Breathlessness beforehand makes me think of embolism — amniotic fluid or thrombotic — or a cardiac cause. Tell me exactly what drugs she’s had in the last hour, including any magnesium or epidural top-ups. Adrenaline per ALS protocol, minimal interruptions, and bloods including a gas sent now.",
   ch:[["Work through reversible causes including the obstetric list, ask specifically about drugs given, and continue ALS with adrenaline.",2],["“Think 4 Hs and 4 Ts plus obstetric causes — haemorrhage, eclampsia, embolism, sepsis. What drugs has she had?”",1],["“Most likely a pulmonary embolism — let’s thrombolyse her now.”",0]],
   react:["No drugs except antihypertensives yesterday. We’re at three minutes with no response — what’s the plan?","Three minutes now, still no pulse. What next?"] },
 { say:"(The midwife) We’re coming up to four minutes of CPR with no return of circulation. What’s your decision?",
   do:"The pivotal decision point of the station.",
   challenge:true,
   pts:[["safety","State the rule: start perimortem caesarean by 4 minutes, deliver by 5","4 minutes|four minutes|5 minutes|five minutes"],
        ["reason","Explain its purpose is maternal resuscitation — emptying the uterus restores venous return","mother|resuscitation|venous return|empty"],
        ["safety","Do it where she lies, continuing CPR, with neonatal team receiving the baby","here|where she is|continue cpr|neonatal"]],
   model:"Perimortem caesarean — now. The rule is start by four minutes, baby delivered by five, and we are there. Everyone must understand why: this is for her resuscitation — emptying the uterus relieves the pressure on her great vessels and can restore her circulation; it also gives the baby its only chance. We do it here, where she lies, with CPR continuing throughout — we do not waste minutes moving to theatre. Scalpel to me, someone call out the time, neonatal team ready to receive the baby.",
   ch:[["State the 4/5-minute rule, explain the caesarean is primarily for maternal resuscitation, and perform it at the bedside with CPR continuing.",2],["“We need to deliver the baby now by caesarean — it will help her circulation and give the baby a chance.”",1],["“Let’s move her to theatre for a proper caesarean — it’s only down the corridor.”",0]],
   react:["(After delivery and continued resuscitation) We have a pulse — she’s got an output. What now?","She has an output! What do you want next?"] },
 { say:"(Her partner, an hour later, in the relatives’ room) Nobody will tell me anything straight. Is my wife going to live? And the baby?",
   do:"Partner, shaking; needs honesty, not false hope or evasion.",
   pts:[["comm","Explain what happened and what was done, in plain language and in order","collapsed|heart stopped|caesarean|intensive care"],
        ["comm","Be honest about uncertainty — she is critically ill; the next hours matter","honest|can't promise|critical|uncertain"],
        ["prof","Explain intensive care, the search for the cause, and that he will be kept updated and can see her","intensive care|cause|update|see her"]],
   model:"I’ll tell you everything straight. Your wife’s heart stopped on the ward. The team resuscitated her immediately, and because emptying her womb helps the mother’s circulation in pregnancy, we delivered your baby by caesarean within minutes, during the resuscitation — your baby is with the neonatal team. Her heart did restart, and she is now in intensive care, critically ill, on a ventilator. I can’t promise you she will recover — the next hours are crucial, and the intensive care team is looking for the exact cause so it can be treated. You can see her shortly, I’ll come with you, and you will be updated by a named doctor whenever anything changes. I am so sorry this has happened.",
   ch:[["Explain events in order in plain language, be honest about the critical uncertainty, and set out ICU care, cause-finding and updates.",2],["“She arrested, we resuscitated her and delivered the baby during it. She’s in intensive care now and critically ill.”",1],["“She’s stable now — try not to worry, these things often turn out fine.”",0]],
   react:["Thank you for not lying to me. Can I see them both?","Thank you. Please — take me to her."] }
],
history:[["What happened just before she collapsed?","She’d been breathless for about an hour, then said she felt strange and went grey. No warning beyond that."],
 ["Any bleeding, seizure activity or chest pain?","No bleeding seen, no fitting. She did grab her chest once, thinking about it."],
 ["What drugs has she had today?","Only her usual blood pressure tablets yesterday. Nothing today — no epidural, no magnesium."],
 ["What’s her medical history?","Hypertension in this pregnancy, controlled. No heart problems known. BMI 34."],
 ["Has she been unwell — fever, cough, leg pain?","She mentioned a swollen left calf two days ago. Nobody flagged it, I’m afraid."],
 ["Who is her next of kin?","Her husband — he’s on his way in, driving. Please, someone meet him at the door."]],
ice:[["What does the team think happened? (the working idea)","With breathlessness, chest pain and a swollen calf — a massive pulmonary embolism is high on the list."],
 ["What worries everyone most? (the concern)","That she arrested for several minutes — the brain injury risk depends on how good the CPR was."],
 ["What does her partner expect? (his expectation)","Straight answers, to see his wife and baby, and a named person who updates him."]]};

PS.epilepsy = { name:"Hannah Weiss, 27 — epilepsy on lamotrigine, last seizure 14 months ago, 9 weeks pregnant.",
steps:[
 { say:"I’ve read that my tablets can damage the baby. And someone at the clinic said social services get involved with epileptic mothers. I nearly didn’t come today.",
   do:"Defensive and close to tears; arms wrapped around herself.",
   pts:[["comm","Reassure her: no basis for the social services fear; most women with epilepsy have healthy babies","healthy|most women|social services|no basis"],
        ["gather","Ask about her seizures, medication and adherence","seizures|lamotrigine|dose|take"],
        ["comm","Acknowledge the fear without dismissing it","understand|frightening|worry"]],
   model:"I’m really glad you did come, Hannah, and let me deal with that fear first: there is no basis for social services being involved because a mother has epilepsy — that simply isn’t a thing. And the bigger picture is reassuring: the large majority of women with epilepsy have straightforward pregnancies and healthy babies. Before we talk tablets, tell me about your epilepsy: what your seizures are like, when the last one was, your exact lamotrigine dose — and honestly, do you ever miss doses?",
   ch:[["Reassure her about social services and healthy outcomes, then take the seizure and medication history.",2],["“Most women with epilepsy have healthy babies — tell me about your seizures and your lamotrigine.”",1],["“Lamotrigine is one of the safer ones — you don’t need to worry.”",0]],
   react:["Fourteen months seizure-free. But should I stop the tablets anyway, just for the first few months while the baby’s forming?","Could I stop them for the first trimester, while the baby forms?"] },
 { say:"Couldn’t I just stop the lamotrigine for the first three months, while the baby is forming? Then start again after?",
   do:"The dangerous suggestion — made from love, not ignorance.",
   challenge:true,
   pts:[["safety","Advise clearly: never stop abruptly — seizure risk to her and the baby","never stop|abruptly|seizure|dangerous"],
        ["reason","Explain lamotrigine is among the lowest-risk anti-seizure medicines for malformations","lamotrigine|lowest|lower risk|malformation"],
        ["reason","Explain uncontrolled convulsions harm the baby (oxygen) and risk her life (SUDEP)","oxygen|convulsion|sudep|sudden"]],
   model:"I understand exactly why you’re asking — you’re trying to protect your baby. But stopping would do the opposite. Stopping suddenly can trigger seizures, and a convulsion starves the baby of oxygen and can injure you both. The greatest danger in epilepsy in pregnancy isn’t this tablet: sudden unexpected death in epilepsy — SUDEP — is the main epilepsy-related cause of mothers dying, and it happens with uncontrolled seizures and missed medication. Lamotrigine is actually one of the lowest-risk anti-seizure medicines for causing malformations. The safest thing for your baby is a seizure-free mother on the lowest effective dose — and that’s what we’ll aim for together, with neurology.",
   ch:[["Advise never to stop abruptly, explain lamotrigine’s low malformation risk, and that uncontrolled seizures/SUDEP are the greater danger.",2],["“Please don’t stop — a seizure would be far more dangerous for the baby than lamotrigine.”",1],["“That’s really not a good idea — you need to stay on it, I’m afraid.”",0]],
   react:["Okay — I won’t stop. Is there anything else I should be taking? And will the dose stay the same?","What about vitamins — and my dose?"] },
 { say:"Is there anything else I should be taking? And will my dose stay the same all pregnancy?",
   do:"Engaged now; practical questions.",
   pts:[["safety","Folic acid 5 mg daily (higher dose on anti-seizure medication)","folic acid|5 mg|five"],
        ["reason","Explain pregnancy speeds lamotrigine clearance — levels can fall, monitoring and dose adjustment","levels|clearance|fall|monitor|dose"],
        ["prof","Explain joint care with neurology and dose review after birth","neurology|joint|after birth|postnatal"]],
   model:"Two things. First, folic acid — but at the higher dose: 5 milligrams daily, because anti-seizure medication increases the need. It should ideally have started before conception; start today and continue to 12 weeks. Second, your dose may not stay the same: pregnancy makes the body clear lamotrigine faster, so your blood levels can fall and seizures can creep back. That’s why you’re in a joint clinic — we and the neurology team will check levels if there’s any hint of seizures, adjust the dose if needed, and review it again after the birth, when clearance slows down and the dose may need to come back down to stop you feeling toxic.",
   ch:[["Prescribe folic acid 5 mg, explain pregnancy lowers lamotrigine levels requiring monitoring, and describe joint neurology care with postnatal dose review.",2],["“Folic acid 5 mg, and we’ll monitor your lamotrigine levels with neurology through the pregnancy.”",1],["“Just the usual pregnancy vitamins — and we’ll keep the dose as it is unless you have a fit.”",0]],
   react:["And after the baby’s born — can I breastfeed on lamotrigine? And is it safe to bath the baby? I live alone in the week.","What about afterwards — feeding, bathing, being alone?"] },
 { say:"Afterwards — can I breastfeed? And is it safe for me to bath the baby? My partner works away in the week, so I’m alone a lot.",
   do:"Practical postnatal safety — the part candidates forget.",
   pts:[["reason","Breastfeeding is compatible with most anti-seizure medication, including lamotrigine — encourage it","breastfeed|compatible|encourage"],
        ["safety","Postnatal safety rules: never bath the baby alone, change/feed at floor level, protect her sleep","never bath|floor|sleep|alone"],
        ["safety","Plan support for the nights he is away; sleep deprivation is a seizure trigger","support|help|night|sleep deprivation"]],
   model:"Yes — breastfeeding is compatible with lamotrigine and most anti-seizure medicines, and we’d encourage it. The safety planning matters more than the feeding choice, and I’ll be specific: never bath the baby alone — use a baby bath with another adult present, or sponge-bath at floor level. Change and feed the baby at floor level where you can, so if a seizure ever happened the baby can’t fall. And protect your sleep like it’s medicine — because for you it is: sleep deprivation is your biggest seizure trigger. With your partner away in the week, let’s plan now who can do some nights — family, or him adjusting work around the birth. That planning is part of your prescription, not a luxury.",
   ch:[["Encourage breastfeeding on lamotrigine, give the postnatal safety rules (never bath baby alone, floor-level care), and plan sleep protection with support.",2],["“Breastfeeding is fine on lamotrigine. You must never bath the baby alone, and we’ll plan help so you get sleep.”",1],["“Breastfeeding is fine — and just be sensible about baths and tiredness.”",0]],
   react:["Nobody’s ever explained it like that. Thank you — I feel like there’s an actual plan.","Thank you. I feel much less frightened now."] }
],
history:[["Tell me about your seizures.","Tonic-clonic — full convulsions. Always when I’m overtired or I’ve missed tablets, looking back."],
 ["When was the last one, and how often before that?","Fourteen months ago. Before the lamotrigine dose was sorted, maybe twice a year."],
 ["Do you ever miss doses?","Occasionally, if I stay at my sister’s and forget the strip. I know, I know."],
 ["Do you drive?","Yes — I’ve been seizure-free over a year, so I’m legal. Driving is my independence."],
 ["Any other medicines or allergies?","Just lamotrigine. No allergies."],
 ["Who is at home?","My partner — but he works away Monday to Thursday. My mum is twenty minutes away."]],
ice:[["What did you think the tablets do to babies? (her idea)","I’d read they cause cleft palates and heart problems — I pictured the worst."],
 ["What worries you most? (her concern)","Having a seizure while I’m holding the baby — and people judging me as an unfit mother."],
 ["What were you expecting today? (her expectation)","To be told to come off my medication, honestly. I had my argument ready."]]};

PS.t1dm = { name:"Lucy Grant, 29 — type 1 diabetes for 12 years on an insulin pump, HbA1c 58, background retinopathy, 10 weeks pregnant.",
steps:[
 { say:"I’ve had diabetes since I was seventeen — I know my pump better than anyone. What I don’t know is what pregnancy changes. Where do we start?",
   do:"Confident about her diabetes; new to pregnancy. Treat her as the expert she is.",
   pts:[["comm","Acknowledge her expertise and frame joint, team-based care","expert|team|together|joint"],
        ["gather","Ask about control, hypos and awareness, complications","hbA1c|hypo|awareness|eyes|kidneys"],
        ["reason","Outline the plan areas: targets, eyes, kidneys, scans, birth timing","targets|retinal|kidney|scans|birth"]],
   model:"We start by recognising you’re the expert on your diabetes — my team’s job is to add the pregnancy layer, not take over. This will be joint care: obstetrician, diabetologist, specialist nurse and midwife, with you. To plan properly I need your current picture: your recent HbA1c and its trend, how often you hypo and whether you feel them coming, and where things stand with your eyes and kidneys. Then I’ll map out the pregnancy plan: glucose targets, eye and kidney checks, the baby’s scans, and when we’d aim for the birth.",
   ch:[["Acknowledge her expertise, take the diabetes history (control, hypos, complications), and outline the joint plan.",2],["“Tell me about your control and any hypos — then I’ll set out the pregnancy plan.”",1],["“Pregnancy means much tighter control — the diabetes team will adjust your pump settings.”",0]],
   react:["My HbA1c is 58 — not perfect. What should it be, and what are the actual glucose targets? I work in numbers.","58 at the moment. What are the targets, exactly?"] },
 { say:"My HbA1c is 58 — I know that’s not perfect. What should it actually be in pregnancy, and what are the day-to-day targets? I work in numbers.",
   do:"Wants precise figures — this station rewards them.",
   pts:[["reason","Day-to-day targets: fasting <5.3, 1-hour post-meal <7.8 (or 2-hour <6.4)","5.3|7.8|6.4"],
        ["reason","HbA1c aim below 48 if achievable without problematic hypos","48|hypo"],
        ["safety","Offer continuous glucose monitoring (all type 1 women in pregnancy)","continuous glucose|cgm|sensor|libre"]],
   model:"Numbers it is. Day to day: fasting below 5.3, and one hour after meals below 7.8 — or two hours after meals below 6.4, if you prefer that timing. For HbA1c, the aim is below 48 if you can get there without problematic hypos — we never chase the number at the cost of dangerous lows, and at 58 you’re not far off; it’s a direction, not a judgement. And you should be offered continuous glucose monitoring for the whole pregnancy — every woman with type 1 diabetes is, under current guidance — which usually makes hitting these targets much more manageable with a pump.",
   ch:[["Give NG3 targets (fasting <5.3, 1-hour <7.8 or 2-hour <6.4), HbA1c aim <48 without problematic hypos, and offer CGM.",2],["“Targets are fasting under 5.3 and under 7.8 an hour after meals; HbA1c ideally under 48.”",1],["“We aim for an HbA1c in the non-diabetic range and tight control throughout.”",0]],
   react:["That’s doable with a sensor. What about my eyes? They said ‘background changes’ last year and it’s worried me since.","What about my eyes — and kidneys?"] },
 { say:"My eye screening last year showed ‘background retinopathy’. Does pregnancy make that worse? And what about my kidneys?",
   do:"A specific anxiety she has carried for a year.",
   pts:[["reason","Explain pregnancy can accelerate retinopathy; screening at booking, 16–20 weeks (because background changes exist) and 28 weeks","retinopathy|screening|booking|16|28 weeks"],
        ["safety","Renal checks at booking (bloods and urine albumin:creatinine)","kidney|renal|urine|albumin|creatinine"],
        ["safety","Aspirin 75–150 mg from 12 weeks for pre-eclampsia prevention, and folic acid 5 mg to 12 weeks","aspirin|150|folic acid|5 mg"]],
   model:"Pregnancy can speed up retinopathy — that’s a real effect, partly from the pregnancy itself and partly from tightening glucose control quickly, which is another reason your care is joint. So the schedule is: a retinal assessment now at booking, another at 28 weeks — and because you already have background changes, an extra one at 16 to 20 weeks. Most background changes stay background, but we watch rather than assume. Kidneys: blood tests and a urine albumin-to-creatinine ratio at booking, so we have your baseline. Two prescriptions to add: folic acid at the higher 5 milligram dose until 12 weeks, and aspirin 150 milligrams at night from 12 weeks until the birth, because diabetes raises your pre-eclampsia risk.",
   ch:[["Explain the retinal schedule (booking, extra 16–20 weeks with background retinopathy, 28 weeks), booking renal checks, aspirin 75–150 mg and folic acid 5 mg.",2],["“Eye checks at booking and 28 weeks — extra at 16–20 because you have background changes. Kidneys checked at booking; start aspirin and high-dose folic acid.”",1],["“We’ll arrange eye screening once in pregnancy and keep an eye on your kidneys with blood tests.”",0]],
   react:["And the baby — extra scans? And when would I actually be delivered? I’ve heard diabetics don’t go to term.","And the birth itself — when, and how?"] },
 { say:"When would I actually be delivered? I’ve heard women with type 1 never go to term. And does the baby need extra scans?",
   do:"Final piece of the plan: fetal surveillance and birth timing.",
   pts:[["reason","Detailed anomaly scan at 20 weeks including the baby’s heart, then growth scans from 28 weeks","anomaly|heart|20 weeks|growth scans|28"],
        ["reason","Planned birth between 37 and 38+6 weeks for type 1 diabetes","37|38 weeks"],
        ["safety","Intrapartum glucose management and neonatal awareness of baby’s low blood sugar","labour|glucose|neonatal|baby's blood sugar|hypoglycaemia"]],
   model:"The baby gets a detailed anomaly scan at 18 to 20 weeks with particular attention to the heart, because diabetes raises the chance of cardiac abnormalities — then growth scans from 28 weeks, since babies of diabetic mothers can grow large, or occasionally the placenta underperforms. And you’ve heard right about timing: for type 1 diabetes, we offer a planned birth between 37 weeks and 38 weeks plus 6 days — usually induction, or a caesarean if there’s another reason. In labour your glucose is checked hourly and insulin adjusted to keep you in range, because that protects the baby from low blood sugar after birth; the baby team will know to check the baby’s sugars. After delivery your insulin needs drop sharply — we’ll agree your reduced doses before the birth, so you’re not hypo-ing with a newborn.",
   ch:[["Cover the 20-week anomaly scan with cardiac views, growth scans from 28 weeks, planned birth at 37–38+6, and intrapartum/neonatal glucose planning.",2],["“Anomaly scan at 20 weeks, growth scans from 28, and a planned birth around 37 to 38 weeks.”",1],["“We’ll induce you at 38 weeks and scan the baby a couple of times along the way.”",0]],
   react:["That’s a proper plan. One less thing to lie awake about — thank you.","Thank you — that’s the clearest anyone’s been."] }
],
history:[["How are your hypos — how often, and do you feel them?","Two or three mild ones a week. I feel them coming — sweaty, shaky — awareness is good."],
 ["Any kidney problems or thyroid issues?","Kidneys were fine last year. Thyroid normal. Just the background eye changes."],
 ["Were you on folic acid before conceiving?","Only the standard dose, I’m afraid — nobody told me 5 milligrams until today."],
 ["Do you smoke?","No — never have."],
 ["How do you feel about tighter targets?","Honestly? Determined. But I’m frightened of more hypos, especially driving."],
 ["Who supports you?","My husband — he’s brilliant with the night-time hypos. He’ll want to be at the big appointments."]],
ice:[["What did you think pregnancy with type 1 would be like? (her idea)","That the diabetes team would take over my pump and treat me like a child. I’m relieved that’s not the plan."],
 ["What worries you most? (her concern)","The baby’s heart — and my eyes getting worse. In that order."],
 ["What were you expecting today? (her expectation)","A list of rules. Not an actual partnership."]]};

PS.accreta = { name:"Valentina Rossi, 38 — 34 weeks, three previous caesareans, suspected placenta accreta with praevia. Consent discussion.",
steps:[
 { say:"The specialist scan said my placenta has ‘grown into the scar’. I don’t really understand what that means. Explain it to me simply, please.",
   do:"Calm on the surface; has clearly been rehearsing questions.",
   pts:[["comm","Explain accreta in plain language — placenta grown into the womb muscle at the scar","grown into|muscle|scar|attached"],
        ["reason","Explain it may not separate after birth, causing severe bleeding","not separate|come away|bleeding"],
        ["comm","Check what she already understands first / invite questions","understand|questions|tell me"]],
   model:"Simply, then. Normally the placenta attaches to the lining of the womb and peels away cleanly after the baby is born. In your case — because the placenta is lying over your previous caesarean scars — it has grown deeper, into the muscle of the womb itself. That’s what ‘accreta’ means. The danger comes at delivery: a placenta that has grown in may not separate, and trying to remove it can cause very heavy bleeding. Everything about your plan — the specialist centre, the team, the timing — is built around controlling that one moment. Stop me whenever you need to; what questions does that raise?",
   ch:[["Explain accreta plainly — placenta grown into the scar muscle, may not separate, risking severe bleeding — and invite questions.",2],["“The placenta has attached too deeply into your old scar, so it may not come away normally after the birth.”",1],["“It’s called placenta accreta spectrum — the placenta is abnormally adherent, which complicates the third stage.”",0]],
   react:["So how will the baby be born, then? And when? I’m 34 weeks now.","When and how will she be born?"] },
 { say:"How will she be born, and when? And why does it have to be at the big hospital, not here?",
   do:"Wants the logistics and the reasoning.",
   pts:[["reason","Planned delivery at a specialist centre at 36+1 to 37+0 weeks if no bleeding or preterm risk","36|37|specialist centre"],
        ["safety","Name the team and preparations: senior surgeon and anaesthetist, blood in theatre, cell salvage, ICU bed","surgeon|anaesthetist|blood|cell salvage|intensive care"],
        ["reason","Explain the likely operation: caesarean, placenta left in place, hysterectomy if accreta confirmed","leave the placenta|in place|hysterectomy"]],
   model:"The plan is a planned caesarean at about 35 to 36 weeks — soon — at the specialist centre, because they have everything this operation might need in one place: a surgeon who does accreta surgery regularly, a senior anaesthetist, blood products already in theatre, a machine that recycles your own blood (cell salvage), urology surgeons on standby because the placenta sits near the bladder, and an intensive care bed booked. At the operation, the baby is delivered through an incision that avoids the placenta. If the accreta is confirmed, the safest course is usually to leave the placenta exactly where it is and remove the womb with it inside — a caesarean hysterectomy — rather than pulling at a placenta that cannot separate.",
   ch:[["Describe planned caesarean at 36+1 to 37+0 weeks in a specialist centre with the full team, blood, cell salvage and ICU, and the leave-in-situ hysterectomy principle.",2],["“A planned caesarean at the specialist centre at around 36 to 37 weeks, with a big team and blood ready — and possibly a hysterectomy.”",1],["“You’ll have a caesarean at the regional centre where they’re better equipped.”",0]],
   react:["A hysterectomy. (Long pause.) I have four children — I think I’m done. But I need to hear the risks of the operation itself. All of them.","Tell me the risks. All of them, honestly."] },
 { say:"Tell me the risks of the operation. All of them — I’d rather be frightened now than surprised later.",
   do:"Direct; testing the completeness of the consent.",
   pts:[["reason","Major bleeding and massive transfusion","massive|transfusion|bleeding|units of blood"],
        ["reason","Bladder injury and possible repair; ureteric injury","bladder|repair|ureter"],
        ["safety","Intensive care admission, general anaesthetic, VTE, and a small risk to life","intensive care|anaesthetic|clot|life|die"],
        ["gather","Ask about any objection to blood transfusion","transfusion|objection|blood products|jehovah"]],
   model:"All of them, then. Major bleeding is the central risk — you could need a large transfusion, many units of blood and blood products; that’s why they’re in the room from the start. The placenta lies against the bladder, so the bladder can be injured and need repair by the urology team; rarely a temporary drainage bag or stoma is needed. The ureters — the kidney tubes — can also be injured. You should expect to wake up in intensive care, at least for the first night, and the anaesthetic may be a general one. There are the usual risks of clots and infection afterwards. And I must say this plainly: even with all this planning, there is a small risk to your life from this condition — the planning exists to make that risk as small as humanly possible. One specific question I ask everyone: do you have any objection to receiving blood or blood products? Now is the time it must be in your notes.",
   ch:[["Consent for massive transfusion, bladder/ureteric injury and repair, ICU, general anaesthesia, VTE and a small risk to life; ask explicitly about transfusion objections.",2],["“Risks include major bleeding needing transfusion, bladder injury, intensive care, and the hysterectomy itself.”",1],["“The main risk is bleeding — but you’ll be in the best hands.”",0]],
   react:["No objections to blood — if I need it, I need it. Can my husband be told all of this too? And can I have a few days to think?","I need my husband to hear this as well."] },
 { say:"I need my husband to hear all of this too — he’ll be the one waiting outside that theatre. And I’d like a couple of days to think before I sign. Is that allowed?",
   do:"Reasonable requests; the consent process done properly.",
   challenge:true,
   pts:[["prof","Agree to both: partner included, time to decide — within the timeframe the 35–36 week plan allows","yes|of course|partner|time|days"],
        ["prof","Offer written information and a second meeting; document the discussion","written|leaflet|second meeting|document"],
        ["safety","Safety-net the interval: any bleeding or labour — straight in, and the plan activates early","bleeding|labour|straight in|immediately"]],
   model:"Of course — both are not just allowed, they’re how this should be done. We’ll arrange a joint meeting with your husband, with the consultant, and go through everything again with time for his questions. You’ll have written information to take away, and a second appointment to sign the consent once you’ve both had time to think — we have room for that within the 35 to 36 week window, and the decision stays yours. One condition from me for the waiting days: any bleeding, pain or contractions, you come straight in and the plan simply starts early — no phoning ahead for permission. And whatever you decide, the plan will be written in your notes and flagged to every team who might meet you, day or night.",
   ch:[["Agree to partner involvement and time to decide, offer written information and a second consent meeting, and safety-net the interval.",2],["“Yes — we’ll meet again with your husband, and I’ll give you written information. Any bleeding meanwhile, come straight in.”",1],["“Ideally we’d sign today, but I can give you until the pre-op appointment.”",0]],
   react:["Thank you. That’s how it should be done. I’ll bring him on Thursday.","Thank you, doctor. Thursday, with my husband."] }
],
history:[["Tell me about your previous caesareans.","Three — all emergencies in different ways. Recoveries were fine. The last one they mentioned ‘a lot of scar tissue’."],
 ["Is your family complete?","Yes. Four children — we were done after this one whatever happened, if I’m honest. It still feels like a big thing, though."],
 ["Any objections to blood transfusion?","None at all. If I need blood, give me blood."],
 ["Any medical problems or allergies?","Mild asthma as a child, nothing now. No allergies."],
 ["How are you sleeping since the scan?","Badly. I keep picturing the operation going wrong. The not-knowing is the worst part."],
 ["Who is at home?","My husband, and my mother has moved in to help with the children."]],
ice:[["What did you think ‘accreta’ meant? (her idea)","I thought it just meant the placenta was low. I had no idea it could mean losing my womb."],
 ["What worries you most? (her concern)","Not waking up. My children losing their mother — that’s the thought I can’t shake."],
 ["What were you expecting today? (her expectation)","A date for a caesarean. Not a conversation like this — but I’m glad it’s happening."]]};

PS.recurrentmisc = { name:"Emma Sullivan, 36 — three consecutive first-trimester miscarriages, the last six weeks ago. Partner present.",
steps:[
 { say:"Three times. Three times I’ve watched a positive test turn into nothing. Is there something wrong with me? Will it ever work?",
   do:"Tearful from the first sentence; partner’s hand on her back.",
   pts:[["comm","Respond to the grief first; dismantle self-blame","not your fault|sorry|grief|understand"],
        ["reason","Give honest hope: even after three losses, most couples do go on to succeed","most|majority|good chance|succeed"],
        ["gather","Ask about the losses (gestations, whether a heartbeat was seen)","how many weeks|heartbeat|each time"]],
   model:"Emma, I’m so sorry — three losses is a grief most people around you will underestimate, and nothing about it is your fault. Let me give you the honest headline before the detail: yes, it can work. Even after three miscarriages, the majority of couples do go on to have a baby — especially with a proper work-up and support. To investigate well, I need the story of each loss: how many weeks you were, whether a scan ever showed a heartbeat, and how each was managed. Those details genuinely point the investigation in different directions.",
   ch:[["Acknowledge her grief, remove blame, give honest hope, and take the history of each loss.",2],["“I’m sorry. Most couples in your position do succeed eventually — tell me about each pregnancy.”",1],["“Three losses means we can offer tests now — let’s go through the list.”",0]],
   react:["Eight weeks, seven weeks, and nine weeks — the last one had a heartbeat at seven. What tests are there, actually?","What tests can you actually do?"] },
 { say:"What tests are there, actually? I want everything tested — chromosomes, clotting, all of it. I can’t go through a fourth time blind.",
   do:"Demanding completeness; needs the panel explained with its limits.",
   pts:[["reason","Antiphospholipid antibodies — the key treatable cause, repeated 12 weeks apart","antiphospholipid|antibodies|12 weeks"],
        ["reason","Genetics of pregnancy tissue (and parental karyotype if abnormal)","tissue|karyotype|genetic|chromosome"],
        ["reason","Uterine scan (3D) and thyroid function","uterus|scan|thyroid"],
        ["safety","State inherited thrombophilia screening is NOT routinely recommended","thrombophilia|not routinely|not recommended"]],
   model:"Here is the full panel, and what each is for. The most important is a blood test for antiphospholipid antibodies — a clotting condition that is the main treatable cause of recurrent miscarriage; it’s done twice, twelve weeks apart, because one positive isn’t enough to diagnose it. Second, genetics: if there is a next loss, testing the pregnancy tissue tells us if it was a chromosome problem — which is actually the commonest single explanation — and if that result is abnormal in a particular way, we test both your chromosomes from blood samples. Third, a detailed scan of the womb, ideally 3D, to check its shape. And thyroid blood tests. One thing I won’t order, because the evidence says it doesn’t help: routine inherited thrombophilia screening — it produces anxiety and treatments that don’t improve outcomes. Everything on this list is here because it can change what we do.",
   ch:[["Set out the GTG 17 panel — antiphospholipid antibodies twice 12 weeks apart, tissue genetics ± parental karyotype, 3D uterine scan, TFTs — and state inherited thrombophilia screening is not routine.",2],["“Blood tests for antiphospholipid syndrome, a womb scan, thyroid tests, and genetic testing of any future pregnancy tissue.”",1],["“We can test for everything — full thrombophilia screen, chromosomes, the lot.”",0]],
   react:["And if they all come back normal? Because that’s what I’m expecting, and then what — we just try again and hope?","And if everything’s normal?"] },
 { say:"And if they all come back normal? Then what — we just try again and cross our fingers? I don’t think I can do ‘cross your fingers’ again.",
   do:"The ‘unexplained’ conversation — where hope is won or lost.",
   challenge:true,
   pts:[["comm","Explain unexplained is common (about half) and is not hopeless","half|common|unexplained|not hopeless"],
        ["reason","Explain supportive care itself improves outcomes — early scans, regular contact","supportive|early scan|contact|support"],
        ["prof","Give a concrete next-pregnancy plan (early referral, 6–7 week scan, named contact)","plan|6|7 weeks|contact|refer"]],
   model:"About half of couples get no abnormal result — and I need you to hear what that actually means: ‘unexplained’ recurrent miscarriage has a good prognosis, not a bad one. With supportive care alone, most couples in that group succeed next time. And supportive care is not crossing fingers — it’s a plan. The moment you have a positive test, you contact us directly; we scan at six to seven weeks; you’re seen regularly by this clinic through the first trimester, because that structured support is itself associated with better outcomes. You will never be left alone with a test stick and your fears again. That’s a promise I can actually keep.",
   ch:[["Explain unexplained recurrent miscarriage is common and carries a good prognosis, with a concrete supportive-care plan for the next pregnancy.",2],["“Normal results are common — and with early scans and regular support, most couples still succeed.”",1],["“Then it’s likely just bad luck with chromosomes, and we’d hope for better luck next time.”",0]],
   react:["That helps more than you know. Is there any treatment that actually works, though — if that clotting one is positive?","What if the clotting test IS positive?"] },
 { say:"If that clotting antibody test does come back positive — is there actually a treatment that works? I need to know there’s something real.",
   do:"Needs the APS treatment stated plainly.",
   pts:[["reason","Antiphospholipid syndrome treatment: low-dose aspirin plus heparin (LMWH) injections in pregnancy","aspirin|heparin|injections"],
        ["reason","State it substantially improves live birth rates","improves|live birth|success"],
        ["safety","Lifestyle optimisation meanwhile: smoking, weight, alcohol, folic acid","smoking|weight|alcohol|folic acid"]],
   model:"Yes — this one is real. If antiphospholipid syndrome is confirmed, treatment in the next pregnancy is low-dose aspirin plus a daily heparin injection — a blood-thinning injection you give yourself, which sounds worse than it is. That combination substantially improves the chance of a live birth compared with no treatment; it’s one of the clearest wins in this whole field. While we wait for results, the unglamorous things still count: folic acid, not smoking, keeping alcohol low and working towards a healthy weight — for both of you. I’ll write all of this down, including the plan for the next positive test, and I’ll give you the details for Tommy’s and the Miscarriage Association — their recurrent miscarriage support is excellent.",
   ch:[["State APS treatment plainly — aspirin plus LMWH substantially improves live birth rates — plus lifestyle optimisation and written information.",2],["“Yes — aspirin plus heparin injections in pregnancy improve the live birth rate in antiphospholipid syndrome.”",1],["“There are treatments we can try, like aspirin and steroids, depending on results.”",0]],
   react:["For the first time in a year, I feel like there’s a plan. Thank you.","Thank you. Both of us needed that."] }
],
history:[["Tell me about each loss.","Eight weeks — no heartbeat ever seen. Seven weeks — same. Nine weeks — we saw a heartbeat at seven, then it stopped."],
 ["Any blood clots in you or your family?","No clots. My mother had two miscarriages too, actually — nobody ever investigated her."],
 ["Any autoimmune symptoms — rashes, joint pains, mouth ulcers?","I get mouth ulcers when I’m run down. Nothing diagnosed."],
 ["How are your periods?","Regular, every 29 days. Always have been."],
 ["Lifestyle — smoking, alcohol, weight?","Neither of us smokes. A glass of wine at weekends. My BMI is 27, I know it could be better."],
 ["How are you both coping?","Badly, if I’m honest. Everyone around us is having babies. We stopped going to family things."]],
ice:[["What do you think is wrong? (her idea)","That my body is rejecting the pregnancies — that my immune system is attacking them."],
 ["What worries you most? (her concern)","That we’ll never know why, and it will just keep happening until I’m too old."],
 ["What were you expecting today? (her expectation)","A blood form and a leaflet. Not an actual plan."]]};

PS.molar = { name:"Grace Mbeki, 30 — complete hydatidiform mole on histology after evacuation 2 weeks ago. Thought it was a miscarriage.",
steps:[
 { say:"The letter said the tissue results are back and I needed to come in. It was a miscarriage, wasn’t it? Why does a miscarriage need a special appointment?",
   do:"Puzzled more than upset — yet. Has no idea what’s coming.",
   pts:[["comm","Break the news gently: the pregnancy was a molar pregnancy, explained plainly","molar|mole|placental tissue|fertilisation"],
        ["comm","Make clear it could never have become a baby and wasn’t her fault","never|not your fault|couldn't"],
        ["comm","Give her time; check what she’s taking in","time|questions|take in"]],
   model:"Grace, I’m glad you came — and I need to explain something unexpected. The pregnancy wasn’t a straightforward miscarriage. When the tissue was examined, it showed what’s called a molar pregnancy: at the moment of fertilisation, the genetic material combined abnormally, so instead of a baby developing, the placental tissue grew as a cluster of fluid-filled sacs. It could never have become a baby, and nothing you did — nothing — caused it. I know that’s a lot to hear when you were already grieving a miscarriage. Take a moment; I’ll answer anything.",
   ch:[["Explain the molar pregnancy plainly and gently — abnormal fertilisation, placental tissue only, never a viable baby, not her fault.",2],["“The tissue showed a molar pregnancy — abnormal growth of the placenta rather than a baby.”",1],["“Histology confirmed a complete hydatidiform mole, so you’ll need trophoblastic follow-up.”",0]],
   react:["A mole? Like… a growth? Is it cancer? I don’t understand what happens now.","Is it cancer? What happens now?"] },
 { say:"A ‘mole’? Is it cancer? What happens now — more surgery?",
   do:"The word has frightened her; needs the follow-up system explained.",
   pts:[["reason","Explain it is not cancer, but needs monitoring because tissue can persist","not cancer|persist|monitor"],
        ["reason","Explain registration with a specialist trophoblastic centre and serial hCG blood/urine tests","registered|centre|hcg|hormone|blood tests"],
        ["comm","Explain no further surgery is usually needed — follow-up is blood tests","blood tests|no surgery|usually"]],
   model:"It is not cancer — I want that clear. A molar pregnancy is abnormal tissue growth, and in most women the evacuation you’ve already had is the only treatment needed. What happens now is careful monitoring, because in a minority of women a little molar tissue persists. You’ll be registered with the specialist trophoblastic screening centre — they coordinate this for the whole country — and you’ll have regular blood tests, sometimes urine tests, measuring the pregnancy hormone, hCG. We watch it fall to zero. As long as it falls steadily, nothing more is needed. The centre handles the schedule and contacts you directly; you don’t have to chase anyone.",
   ch:[["Explain it is not cancer, that she’ll be registered with a trophoblastic centre, and that follow-up is serial hCG until it reaches zero.",2],["“Not cancer — but you’ll be registered with a specialist centre for hormone blood tests until they’re back to normal.”",1],["“It’s a type of gestational trophoblastic disease — the screening centre will write to you.”",0]],
   react:["And if the hormone doesn’t fall? You said ‘a minority’. What happens to them?","What if mine doesn’t fall to zero?"] },
 { say:"What if my hormone level doesn’t fall? What happens to the minority you mentioned?",
   do:"Needs the GTN risk and the chemotherapy truth — including the hopeful part.",
   pts:[["reason","State the risk after a complete mole: about 15% need treatment for persistent disease (GTN)","15|fifteen|per cent"],
        ["reason","Explain treatment is chemotherapy if hCG plateaus or rises","chemotherapy|plateau|rises"],
        ["comm","Give the reassurance: cure rates approach 100%","cure|100|almost always"]],
   model:"Honest answer: after a complete mole like yours, roughly 15 in 100 women find the hormone level stops falling or starts rising, which means some molar tissue is still active — that’s called gestational trophoblastic neoplasia. If that happened, the treatment is chemotherapy, usually at the specialist centre. And here is the part I most want you to remember: this is one of the most curable conditions in all of medicine — cure rates approach 100 per cent, even when it has spread. So the monitoring isn’t there because we expect disaster; it’s there because if you’re in that 15 per cent, we will catch it early and cure it. That’s a genuinely hopeful sentence, and it’s true.",
   ch:[["State the ~15% GTN risk after a complete mole, that treatment is chemotherapy, and that cure rates approach 100%.",2],["“About 15% need chemotherapy for persistent disease — and it’s almost always curable.”",1],["“A small number need further treatment at the specialist centre.”",0]],
   react:["That’s… actually reassuring. But when can we try again for a baby? That’s all I really want.","When can we try for a baby again?"] },
 { say:"When can we try again for a baby? That’s all I really want, doctor. Please don’t say ‘never’.",
   do:"The question the whole consultation has been building towards.",
   challenge:true,
   pts:[["safety","Explain she must wait until follow-up is complete, and why (a new pregnancy’s hCG would make monitoring uninterpretable)","wait|follow-up complete|hcg|confuse|interpret"],
        ["reason","Give the follow-up duration logic (hCG normal within 56 days → 6 months from evacuation; slower → 6 months from normalisation)","56 days|6 months|six months"],
        ["safety","Advise reliable contraception meanwhile","contraception|reliable"]],
   model:"Not ‘never’ — ‘not yet’, and I’ll explain exactly why and how long. While we’re following your hCG, a new pregnancy would produce the same hormone and make the results impossible to interpret — we couldn’t tell a healthy pregnancy from persistent disease. So reliable contraception until follow-up is complete is essential, not bureaucratic. How long depends on your levels: if your hCG reaches normal within 56 days of the evacuation, follow-up finishes six months from the evacuation. If it takes longer to normalise, follow-up runs six months from the day it became normal. After that, you can try again — and molar pregnancies rarely recur. After any future pregnancy, the centre will ask for hCG checks at six and ten weeks after it ends, just to be certain everything is clear.",
   ch:[["Explain she must wait until follow-up completes because pregnancy hCG would make monitoring uninterpretable, give the 56-day/6-month duration rules, and advise reliable contraception.",2],["“Once follow-up is complete — usually about six months — you can try again. Contraception is essential until then.”",1],["“You’ll need to wait a while — the centre will tell you when it’s safe.”",0]],
   react:["Six months I can do — as long as it’s not forever. Thank you for explaining it like a person, not a textbook.","Thank you. I understand now — and I can wait, knowing why."] }
],
history:[["How have you been since the operation?","Physically fine — the bleeding stopped within a week. Emotionally… it’s been hard."],
 ["Any ongoing symptoms — bleeding, cough, breathlessness?","No bleeding now. No cough. I feel normal, which is why this is so strange."],
 ["What contraception are you using now?","Nothing yet. We haven’t… it hasn’t been on our minds. I see now that it needs to be."],
 ["Was this your first pregnancy?","Yes. We’d been trying for eight months. That’s why this hurts so much."],
 ["Any medical problems or allergies?","No. Fit and well. No allergies."],
 ["Who knows about the miscarriage?","Just my husband and my sister. I told work it was ‘an operation’."]],
ice:[["What did you think the appointment was for? (her idea)","Routine results — I thought they’d say ‘all clear, try again when you’re ready’."],
 ["What worries you most? (her concern)","The word chemotherapy — and that trying again gets pushed further and further away."],
 ["What were you expecting today? (her expectation)","Five minutes and a pat on the hand. Not a national screening centre."]]};

PS.torsion = { name:"Amber Cole, 24 — 6 hours of severe right-sided pelvic pain with vomiting; 7 cm dermoid cyst; pregnancy test negative.",
steps:[
 { say:"The pain is unbearable — it came from nowhere and I keep being sick. The scan person said the blood flow to my ovary looks fine, so why does it still hurt this much?",
   do:"Rocking on the trolley, in obvious severe pain; has not yet had strong analgesia.",
   pts:[["safety","Acknowledge the pain and give strong analgesia/antiemetic now — don’t make her wait","painkillers|analgesia|morphine|anti-sickness"],
        ["reason","Explain suspected torsion — the ovary has twisted on its stalk","twisted|torsion|stalk"],
        ["reason","Explain a ‘normal Doppler’ does not rule torsion out","doppler|doesn't rule out|not exclude|flow can be present"]],
   model:"First — you need proper pain relief now, not after more talking: I’m giving you morphine and an anti-sickness injection while we speak. Now, the explanation. With a cyst that size, the ovary can twist on its stalk — that’s called torsion — and twisting cuts off its blood supply, which is exactly the kind of pain you’re describing: sudden, severe, with vomiting. About the scan: I know it said the blood flow looked present, but that does not rule torsion out. The ovary has more than one blood supply, and torsion can twist and untwist — women with completely ‘normal’ Dopplers are found to have twisted ovaries in theatre. Your symptoms and that cyst outweigh the Doppler report.",
   ch:[["Give analgesia immediately, explain torsion, and state clearly that present Doppler flow does not exclude it.",2],["“You need morphine now. I suspect the ovary has twisted — a normal Doppler doesn’t rule that out.”",1],["“The scan is reassuring about blood flow, but we’ll keep you in for observation and repeat it later.”",0]],
   react:["(Breathing through the morphine) So what are you going to do? An operation? Tonight?","An operation? You mean tonight?"] },
 { say:"An operation — tonight? Can’t it wait until morning when I’ve had time to think? I’m terrified of surgery.",
   do:"Frightened; needs the time-critical reasoning, kindly.",
   challenge:true,
   pts:[["reason","Explain time is ovary: the longer the twist, the greater the risk of losing the ovary","time|hours|lose the ovary|blood supply"],
        ["comm","Acknowledge her fear and explain laparoscopy is keyhole and usually quick","keyhole|laparoscopy|frightened|understand"],
        ["safety","Explain the aim is to save the ovary — untwist and conserve","save|untwist|conserve|keep"]],
   model:"I understand the fear — but this is one of the few gynaecological emergencies where hours genuinely matter. Every hour the ovary stays twisted, the chance of saving it falls; by morning it could be dead tissue, and then the operation becomes removing it instead of saving it. Tonight, the operation is keyhole surgery — small cuts, a camera — and the aim is the opposite of what you’re picturing: we untwist the ovary, watch its blood supply return, and keep it. Waiting doesn’t make the operation smaller; it makes the outcome worse. That’s why I’m recommending we go tonight, and I’ll stay involved until you’re asleep.",
   ch:[["Explain the time-critical threat to the ovary, that laparoscopy aims to untwist and conserve it, and acknowledge her fear.",2],["“It can’t safely wait — the ovary’s blood supply is cut off, and tonight’s keyhole surgery aims to save it.”",1],["“Ovarian torsion is an emergency — theatre tonight is standard, I’m afraid.”",0]],
   react:["All right — tonight. But tell me honestly: what’s the worst case? Could I lose the ovary?","What’s the worst case, honestly?"] },
 { say:"Tell me honestly — what’s the worst case? Could I lose the ovary? And would that mean I can’t have children?",
   do:"Needs the full consent picture, including the fertility answer.",
   pts:[["reason","Consent: detorsion and conservation usual; cystectomy possible; oophorectomy only if the ovary is necrotic","untwist|conserve|cystectomy|remove the ovary|necrotic|dead"],
        ["reason","Standard risks: bleeding, infection, injury to bowel/bladder, conversion to open surgery, anaesthetic","bleeding|infection|bowel|bladder|open"],
        ["comm","Fertility reassurance: even losing one ovary leaves good natural fertility","fertility|children|other ovary"]],
   model:"Honestly, then. The plan in theatre: untwist the ovary and give it time to recover — even ovaries that look dark and damaged usually recover, and at your age we conserve them whenever there’s any doubt. The cyst that caused this may be removed at the same operation, or left for a planned procedure if the ovary is very swollen. The worst case is that the ovary is frankly dead — necrotic — and has to be removed; I need your consent for that possibility before you’re asleep. The general risks are bleeding, infection, injury to bowel, bladder or blood vessels, possibly converting to an open operation, and the anaesthetic itself. And the fertility answer, plainly: even in that worst case, one healthy ovary is enough for natural conception — women conceive readily with one. Losing an ovary at 24 is something we’ll fight to avoid, but it would not end your chances of children.",
   ch:[["Consent for detorsion/conservation, possible cystectomy, oophorectomy only if necrotic, plus standard risks — and reassure her about fertility with one ovary.",2],["“Worst case, if the ovary is dead, it has to come out — but you can still conceive with one ovary.”",1],["“We’ll do our best to save it — sign here and we’ll get going.”",0]],
   react:["Okay. I consent — do whatever you find. Will someone tell me afterwards what actually happened in there?","I consent. Just tell me everything afterwards."] },
 { say:"I consent. Afterwards — will someone actually tell me what you found and what you did? Last time I was in hospital nobody explained anything.",
   do:"Closing request; simple, and often forgotten.",
   pts:[["prof","Promise a clear post-operative explanation and written summary","explain|afterwards|written|summary"],
        ["prof","Mention histology follow-up for the cyst and recurrence advice","histology|results|follow-up"],
        ["safety","Confirm consultant and theatre have been informed and timings documented","consultant|theatre|documented"]],
   model:"Yes — that’s a promise. After the operation I’ll come and tell you exactly what we found: whether it was twisted, how the ovary looked, what we did, with the timings — all of it documented in your notes, and you’ll get a written summary before you go home. If the cyst is removed, its tissue goes to the laboratory and you’ll get the result and a follow-up plan, including what to watch for in future, since a cyst on the other side is possible. The consultant and theatre team have already been told — we’re ready when you are.",
   ch:[["Promise a full post-operative explanation with written summary, histology follow-up, and confirm consultant/theatre escalation is done.",2],["“Yes — I’ll explain everything afterwards and you’ll get it in writing.”",1],["“The ward team will go through it with you tomorrow.”",0]],
   react:["Thank you. Let’s just get it done, then.","Thank you — let’s do it."] }
],
history:[["When did the pain start, and how?","Six hours ago — like a switch. One minute fine, then agony in my right side. It comes in waves on top of a constant pain."],
 ["Any fever, urinary symptoms, or bowel changes?","No fever. Weeing is fine. I’ve been sick four times — that’s the pain, I think."],
 ["When was your last period? Any chance of pregnancy?","Two weeks ago. And the test here was negative — I’m on the pill anyway."],
 ["Tell me about the cyst.","A dermoid, they said — 7 centimetres. Found last year. I was on a waiting list to discuss removing it, ironically."],
 ["Any previous operations or allergies?","Appendix out at fifteen. Allergic to nothing."],
 ["Have you had pain like this before, milder?","Twice, briefly — an hour or so, then it went. I thought it was period pain coming early."]],
ice:[["What did you think the pain was? (her idea)","Appendicitis again — or the cyst bursting. Twisting never crossed my mind."],
 ["What worries you most? (her concern)","Losing the ovary at 24 — and nobody believing how bad the pain was."],
 ["What were you expecting today? (her expectation)","Strong painkillers and a plan to remove the cyst in a few months."]]};

PS.psychosis = { name:"Hannah Doyle, 29 — day 5 after her first baby. You are speaking mainly with her partner; Hannah is on the ward, agitated.",
steps:[
 { say:"(Her partner) She hasn’t slept in three nights. She keeps saying the baby is ‘chosen’ and that the cameras on the ward are watching her. This isn’t Hannah. What is happening to her?",
   do:"Partner exhausted and frightened; Hannah can be heard, agitated, in the background.",
   pts:[["comm","Explain this sounds like postpartum psychosis — a recognised illness of the days after birth","postpartum psychosis|psychosis|illness"],
        ["comm","Say clearly it is not her fault and not a failure as a mother","not her fault|failure|not her fault"],
        ["gather","Ask about onset, sleep, previous mental illness — especially bipolar — and family history","bipolar|previous|family|sleep|started"]],
   model:"Thank you for telling the midwife — what you’re describing has a name, and recognising it early matters enormously. This sounds like postpartum psychosis: an illness that can appear in the first days after childbirth, with exactly this picture — no sleep, racing thoughts, and fixed false beliefs, like the baby being ‘chosen’ or being watched. I want two things clear from the start: this is a recognised medical illness, and it is not Hannah failing as a mother. Before I examine her, your observations are gold: when exactly did it start, has she had any mental illness before — especially bipolar disorder — and is there any family history?",
   ch:[["Name postpartum psychosis, absolve her of blame, and take the history including bipolar and family history from the partner.",2],["“This sounds like postpartum psychosis — a treatable illness after birth. Has she had bipolar or mental health problems before?”",1],["“She may be developing postnatal depression — we’ll keep a close eye on her.”",0]],
   react:["Her sister has bipolar, actually. Is Hannah dangerous to the baby? She won’t let the staff near him.","Is she a danger to the baby? Be straight with me."] },
 { say:"Is she a danger to the baby? She won’t let any of the staff examine him and she’s clutching him constantly. Be straight with me.",
   do:"The risk question — must be answered directly, without either alarm or complacency.",
   pts:[["safety","State the immediate rule: mother and baby are not left alone together until she is assessed","not left alone|supervised|with her|observation"],
        ["comm","Be honest: risk exists in this illness, which is exactly why supervision and urgent treatment happen now","risk|honest|why"],
        ["gather","Ask whether she has expressed any thoughts of harming herself or the baby","thoughts|harm|hurt|voices"]],
   model:"Straight answer: in this illness, a mother’s beliefs can involve the baby, and that does carry risk — which is precisely why we act now rather than watching. The rule from this moment is that Hannah and the baby are not left alone together until the specialists have assessed her; a member of staff or you will be with them at all times, and I’ll arrange that before I leave this room. That is protection for both of them, not punishment. I also need to ask directly, because it changes the urgency: has she said anything about harming herself, or the baby, or hearing voices telling her to do things?",
   ch:[["State the never-alone rule immediately, answer the risk question honestly, and ask directly about harm thoughts and voices.",2],["“Until she’s assessed, she won’t be left alone with the baby — and I need to ask if she’s mentioned harming herself or him.”",1],["“Mothers with this illness very rarely harm their babies — try not to worry.”",0]],
   react:["Nothing about harming — she’s obsessed with protecting him, if anything. What happens now? Hospital? Will they take the baby away?","What happens now? Will they separate her from the baby?"] },
 { say:"What happens now? Will she have to go into a psychiatric hospital — and will they take the baby away from her? That would destroy her.",
   do:"The separation fear — the answer is a mother and baby unit.",
   challenge:true,
   pts:[["safety","Explain same-day urgent perinatal psychiatry assessment — this is a psychiatric emergency","psychiatry|today|same day|emergency|urgent"],
        ["reason","Explain admission is usually to a mother and baby unit — they stay together, safely supervised","mother and baby unit|together|admitted together"],
        ["reason","Outline treatment: antipsychotic medication, sleep restoration, specialist care","antipsychotic|medication|sleep"]],
   model:"Here is what happens now. This is treated as a psychiatric emergency: the perinatal psychiatry team will assess her today, not next week. She will very likely need admission — but listen to the important part: the aim is a mother and baby unit, a specialist ward where she is admitted together with the baby, with staff supporting and supervising their care around the clock. The whole design of those units is to treat the mother without separating her from her baby, because separation itself harms recovery. Treatment is usually antipsychotic medication, help to restore sleep — which is powerful medicine in itself — and specialist nursing. Nobody is ‘taking the baby away’; the plan is to keep them together, safely.",
   ch:[["Explain same-day perinatal psychiatry assessment and admission to a mother and baby unit where they stay together, with antipsychotic treatment and sleep restoration.",2],["“Psychiatry will see her today. If she’s admitted, it should be to a mother and baby unit so they stay together.”",1],["“She’ll probably need a psychiatric admission — social services will advise about the baby.”",0]],
   react:["Together — that’s what she’d want, if she could think straight. Will she get better? And could it happen again with another baby?","Will she recover? And if we have another child?"] },
 { say:"Will she actually get better? And if we ever have another baby — would this happen again?",
   do:"Needs prognosis and recurrence honesty, plus the follow-up web of care.",
   pts:[["reason","Prognosis: most women recover well with treatment","most|recover|well"],
        ["reason","Recurrence risk is high after future births — future pregnancies need pre-conception planning with the perinatal team","again|recurrence|future|planning|pre-conception"],
        ["prof","Inform GP, health visitor and perinatal team; support for the partner too","gp|health visitor|perinatal|support"]],
   model:"Two honest answers. First: most women with postpartum psychosis recover well with treatment — it takes weeks to months rather than days, and there can be a difficult patch as she comes to terms with having been ill, but the outlook is genuinely good, and she will be supported through all of it. Second: yes, the risk of it happening again after another baby is high — roughly one in two — and there’s also a link with bipolar disorder over her lifetime, which her sister’s history makes more relevant. That doesn’t mean no more children; it means any future pregnancy is planned in advance with the perinatal mental health team, with a relapse plan ready from day one. For now: I’ll inform her GP and health visitor, the perinatal team will coordinate her care, and you — you need support and sleep too, and we’ll talk about that before you go home tonight.",
   ch:[["Give the prognosis (most recover well), the high recurrence risk with pre-conception perinatal planning for future pregnancies, and the GP/health visitor/perinatal notifications plus partner support.",2],["“Most women recover well. It could recur after another baby, so future pregnancies need specialist planning.”",1],["“She should recover — and I’d advise against more pregnancies, to be safe.”",0]],
   react:["Thank you. For the first time in three days I feel like someone actually knows what this is.","Thank you, doctor. Please — let’s get her that help today."] }
],
history:[["When did this start?","Day three, roughly. She just stopped sleeping — said she didn’t need it. Then the talking started, faster and faster."],
 ["Has she had mental health problems before?","Anxiety in her twenties, treated briefly. Never anything like this. Her sister has bipolar disorder."],
 ["Has she said anything about harming herself or the baby?","No — the opposite. She thinks everyone else is the threat. She says the baby is ‘chosen’ and must be protected."],
 ["Is she eating and drinking?","Barely. She’s too busy — she says she has ‘work to do’ for the baby. She hasn’t sat down in days, I swear."],
 ["Any physical problems — fever, pain?","No fever that I know. She’s refused her observations today, which isn’t like her either."],
 ["How are you coping?","I haven’t slept either. I knew something was badly wrong — I’m just glad someone believes me."]],
ice:[["What does her partner think is happening? (his idea)","At first, hormones and exhaustion — ‘baby blues’. By last night he knew it was something else entirely."],
 ["What worries him most? (his concern)","That she’ll be separated from the baby — or that she’ll do something in this state that she’d never forgive herself for."],
 ["What was he expecting today? (his expectation)","To be told it was normal new-mother tiredness. He was frightened of exactly that dismissal."]]};

function el(html){ var d=document.createElement("div"); d.innerHTML=html; return d.firstElementChild; }
function esc(s){ return s.replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
function listItems(arr){ return arr.map(function(x){ return "<li>"+esc(x)+"</li>"; }).join(""); }

/* ================= TABS ================= */
var tabBtns = document.querySelectorAll(".tab-btn");
tabBtns.forEach(function(btn){
  btn.addEventListener("click", function(){
    tabBtns.forEach(function(b){ b.setAttribute("aria-selected","false"); });
    btn.setAttribute("aria-selected","true");
    document.querySelectorAll("section.panel").forEach(function(p){ p.classList.remove("active"); });
    document.getElementById("panel-"+btn.getAttribute("data-tab")).classList.add("active");
    window.scrollTo({top:0, behavior:"smooth"});
  });
});

/* ================= VOICE (browser text-to-speech) ================= */
var patientVoiceOn = true;
var simVoiceOn = true;

/* Voice settings — remembered on this device only (local storage). */
var VOICE_KEY = "mrcogP3Voice.v1";
var voiceSettings = { uri:"", rate:0.95, pitch:1 };
(function loadVoiceSettings(){
  try{
    var raw = localStorage.getItem(VOICE_KEY);
    if(!raw) return;
    var o = JSON.parse(raw);
    if(!o) return;
    if(typeof o.uri === "string") voiceSettings.uri = o.uri;
    if(typeof o.rate === "number" && isFinite(o.rate)) voiceSettings.rate = Math.min(1, Math.max(0.5, o.rate));
    if(typeof o.pitch === "number" && isFinite(o.pitch)) voiceSettings.pitch = Math.min(1.5, Math.max(0.5, o.pitch));
  }catch(e){}
})();
function saveVoiceSettings(){ try{ localStorage.setItem(VOICE_KEY, JSON.stringify(voiceSettings)); }catch(e){} }

/* The patient is a woman living in the UK, so a British (en-GB) female voice
   always wins. Known novelty / low-quality voices are deprioritised so a
   robotic default is never picked while a better voice exists. */
var FEMALE_NAMES = ["female","zira","samantha","aria","jenny","libby","sonia","maisie","hazel","susan","kate","serena","fiona","moira","tessa","karen","veena","catherine","joanna","salli","kimberly","amy","emma","nicole","olivia","ava","allison","nicky","heera","priya","lekha","victoria","martha","google us english"];
var MALE_NAMES = ["male","daniel","david","ryan","george","arthur","brian","thomas","alex","fred","ralph","albert","bruce","tom","aaron","james","oliver"];
var LOWQ_NAMES = ["espeak","pico","festival","flite","zarvox","albert","bad news","bahh","bells","boing","bubbles","cellos","deranged","good news","hysterical","pipe organ","trinoids","whisper","junior","ralph"];
function voiceLang(v){ return String(v.lang || "").toLowerCase().replace(/_/g,"-"); }
function isEnglishVoice(v){ return voiceLang(v).indexOf("en") === 0; }
function isGBVoice(v){ var l = voiceLang(v); return l === "en-gb" || l.indexOf("en-gb-") === 0; }
function nameHas(v, list){ var n = String(v.name || "").toLowerCase(); for(var i=0;i<list.length;i++){ if(n.indexOf(list[i]) >= 0) return true; } return false; }
function isFemaleVoice(v){
  var n = String(v.name || "").toLowerCase();
  if(n.indexOf("female") >= 0) return true;
  if(n.indexOf("male") >= 0) return false;
  if(nameHas(v, MALE_NAMES)) return false;
  return nameHas(v, FEMALE_NAMES);
}
function isLowQVoice(v){ return nameHas(v, LOWQ_NAMES); }
function isUKFemale(v){ return isEnglishVoice(v) && isGBVoice(v) && isFemaleVoice(v); }
var NATURAL_NAMES = ["natural","neural","online","enhanced","premium","siri"];
function voiceScore(v){
  if(!isEnglishVoice(v)) return -100;
  var s = 10;
  if(isGBVoice(v)) s += 40;
  if(isFemaleVoice(v)) s += 30;
  var n = String(v.name || "").toLowerCase();
  if(nameHas(v, NATURAL_NAMES)) s += 25;
  if(n.indexOf("google") >= 0 || n.indexOf("microsoft") >= 0 || n.indexOf("samantha") >= 0) s += 8;
  if(isLowQVoice(v)) s -= 60;
  return s;
}
function allVoices(){
  if(!("speechSynthesis" in window)) return [];
  try{ return window.speechSynthesis.getVoices() || []; }catch(e){ return []; }
}
function pickVoice(){
  var vs = allVoices();
  if(!vs.length) return null;
  if(voiceSettings.uri){
    for(var i=0;i<vs.length;i++){ if(vs[i].voiceURI === voiceSettings.uri) return vs[i]; }
  }
  var best = null, bestScore = -Infinity;
  for(var j=0;j<vs.length;j++){ var s = voiceScore(vs[j]); if(s > bestScore){ bestScore = s; best = vs[j]; } }
  return best || vs[0];
}
var speakGen = 0;
function splitSpeech(text){
  var clean = String(text).replace(/[“”]/g,"").replace(/\s+/g," ").trim();
  if(!clean) return [];
  var parts = clean.match(/[^.!?…]+[.!?…]*[”’)\]\)]*\s*/g) || [clean];
  var out = [];
  parts.forEach(function(p){
    p = p.trim(); if(!p) return;
    while(p.length > 180){
      var cut = p.lastIndexOf(",", 180);
      if(cut < 60) cut = p.lastIndexOf(" ", 180);
      if(cut < 40) cut = 180;
      out.push(p.slice(0, cut + 1).trim());
      p = p.slice(cut + 1).trim();
    }
    if(p) out.push(p);
  });
  return out;
}
var VOICE_FIX_HINT = 'Update or install "Speech Recognition and Synthesis from Google" from the Play Store, then in your device Settings search for "Text-to-speech", choose Google as the preferred engine, and reload this page.';
var voicesPrimed = false;
function speakAs(text, force, onstate){
  if(!("speechSynthesis" in window) || !text){ if(onstate){ try{ onstate("unsupported", ""); }catch(e){} } return; }
  if(!force && !patientVoiceOn) return;
  var gen = ++speakGen;
  var state = function(s, extra){ if(gen === speakGen && onstate){ try{ onstate(s, extra); }catch(e){} } };
  try{
    var synth = window.speechSynthesis;
    /* Chrome on Android can silently drop an utterance queued in the same tick
       as cancel(), and can leave the synthesiser stuck paused. Resume, cancel,
       then speak on a short delay. */
    try{ synth.resume(); }catch(e){}
    try{ synth.cancel(); }catch(e){}
    setTimeout(function(){
      if(gen !== speakGen) return;
      var chunks = splitSpeech(text);
      if(!chunks.length){ state("error", "empty"); return; }
      var v = pickVoice();
      var i = 0;
      var finished = false;
      var retriedDefault = false;
      var anyPlayed = false;
      var errored = false;
      var lastError = "";
      var nudges = 0;
      var resumePing = setInterval(function(){
        if(gen !== speakGen || finished){ clearInterval(resumePing); return; }
        try{ synth.resume(); }catch(e){}
      }, 4000);
      var finish = function(){
        if(finished) return;
        finished = true;
        clearInterval(resumePing);
        if(anyPlayed) state("done", "");
        else if(errored) state("done-with-errors", lastError);
        else state("error", "engine-stuck");
      };
      var watchdog = null;
      var clearWatch = function(){ if(watchdog){ clearTimeout(watchdog); watchdog = null; } };
      var next = function(){
        if(gen !== speakGen) return;
        if(i >= chunks.length){ finish(); return; }
        var thisIdx = i;
        var u = new SpeechSynthesisUtterance(chunks[thisIdx]);
        if(v) u.voice = v;
        u.lang = (v && v.lang) ? v.lang : "en-GB";
        u.rate = voiceSettings.rate; u.pitch = voiceSettings.pitch;
        var nudged = false;
        u.onstart = function(){ clearWatch(); anyPlayed = true; state("playing"); };
        u.onend = function(){ clearWatch(); if(gen !== speakGen) return; i++; setTimeout(next, 120); };
        u.onerror = function(ev){
          clearWatch();
          if(gen !== speakGen) return;
          errored = true;
          lastError = (ev && ev.error) ? String(ev.error) : "unknown";
          /* A voice object can go stale on Android Chrome and fail the whole
             queue — retry this chunk once with the device default voice. */
          if(!retriedDefault && v){ retriedDefault = true; v = null; setTimeout(next, 150); return; }
          i++;
          setTimeout(next, 120);
        };
        try{
          synth.speak(u);
          state("queued");
          watchdog = setTimeout(function(){
            if(gen !== speakGen || finished || nudged) return;
            try{
              if(!synth.speaking && !synth.pending){
                /* The engine dropped the utterance without any callback
                   (a known Android Chrome failure) — re-queue it, up to 3 times. */
                if(nudges >= 3){ errored = true; lastError = "engine-stuck"; finish(); return; }
                nudges++; nudged = true;
                synth.cancel();
                setTimeout(function(){ if(gen === speakGen && !finished) next(); }, 100);
              } else {
                synth.resume();
              }
            }catch(e){}
          }, 900);
        }catch(e){
          errored = true; lastError = "speak-failed";
          i++; setTimeout(next, 120);
        }
      };
      next();
    }, 60);
  }catch(e){ state("error", "exception"); }
}

/* ================= PRE-RECORDED PATIENT AUDIO ================= */
/* The patient’s voice is a real pre-recorded British voice — the same on every
   device, with nothing to install. Device text-to-speech stays as an automatic
   fallback if a recording is missing or cannot play. */
var AUDIO_MAP = (typeof AUDIO_MANIFEST !== "undefined" && AUDIO_MANIFEST) ? AUDIO_MANIFEST : {};
var audioUnits = {};
var audioCurrent = null;
function playClip(unit, key, fallbackText, force, onstate){
  var m = AUDIO_MAP[unit];
  var seg = (m && m.s) ? m.s[key] : null;
  if(!m || !seg){ speakAs(fallbackText, force, onstate); return; }
  if(!force && !patientVoiceOn) return;
  var gen = ++speakGen;
  var state = function(s, extra){ if(gen === speakGen && onstate){ try{ onstate(s, extra); }catch(e){} } };
  try{ if("speechSynthesis" in window){ try{ window.speechSynthesis.cancel(); }catch(e){} } }catch(e){}
  if(audioCurrent){ try{ audioCurrent.el.pause(); }catch(e){} audioCurrent = null; }
  var rec = audioUnits[unit];
  if(!rec){
    rec = audioUnits[unit] = { el:new Audio(m.f), broken:false };
    rec.el.preload = "auto";
  }
  if(rec.broken){ speakAs(fallbackText, force, onstate); return; }
  var el = rec.el;
  var finished = false;
  var cleanup = function(){
    if(finished) return;
    finished = true;
    el.removeEventListener("timeupdate", onTime);
    el.removeEventListener("error", onErr);
    try{ el.pause(); }catch(e){}
    if(audioCurrent && audioCurrent.gen === gen) audioCurrent = null;
  };
  var onTime = function(){
    if(gen !== speakGen || finished) return;
    if(el.currentTime >= seg[1] - 0.05){ cleanup(); state("done", ""); }
  };
  var onErr = function(){
    if(gen !== speakGen) return;
    cleanup();
    rec.broken = true;
    speakAs(fallbackText, force, onstate);
  };
  el.addEventListener("timeupdate", onTime);
  el.addEventListener("error", onErr);
  try{ el.playbackRate = voiceSettings.rate; }catch(e){}
  audioCurrent = { unit:unit, el:el, gen:gen };
  var begin = function(){
    if(gen !== speakGen){ cleanup(); return; }
    try{ el.currentTime = seg[0]; }catch(e){}
    var p;
    try{ p = el.play(); }catch(e){ onErr(); return; }
    state("queued");
    if(p && typeof p.then === "function"){
      p.then(function(){ if(gen === speakGen && !finished) state("playing"); })
       .catch(function(){ if(gen === speakGen) onErr(); });
    } else {
      state("playing");
    }
  };
  if(el.readyState >= 1){ begin(); }
  else {
    var onMeta = function(){ el.removeEventListener("loadedmetadata", onMeta); if(!finished) begin(); };
    el.addEventListener("loadedmetadata", onMeta);
    try{ el.load(); }catch(e){}
  }
}

function speak(text){ speakAs(text, false); }
function speakPreview(text){
  var st = document.getElementById("voice-test-status");
  var set = function(msg, cls){ if(!st) return; st.textContent = msg; st.className = "vp-test-note" + (cls ? " " + cls : ""); };
  playClip("ps-pe", "say-0", text, true, function(s, extra){
    if(s === "queued") set("Playing…", "ok");
    else if(s === "playing") set("Playing… you should hear the patient now.", "ok");
    else if(s === "done") set("Finished playing. If you heard nothing: check the phone is not on silent and the media volume is up, then tap Test voice again. Still silent? " + VOICE_FIX_HINT, "");
    else if(s === "done-with-errors") set("Your device had trouble playing the voice (" + extra + "). " + VOICE_FIX_HINT, "warn");
    else set("The voice could not play on this device. " + VOICE_FIX_HINT, "warn");
  });
}
function stopSpeak(){ speakGen++; if(audioCurrent){ try{ audioCurrent.el.pause(); }catch(e){} audioCurrent = null; } if("speechSynthesis" in window){ try{ window.speechSynthesis.cancel(); }catch(e){} } }

/* ================= VOICE SETTINGS PANEL ================= */
var TEST_LINE = "Hello doctor, thank you for seeing me. I've been feeling really worried about this, and I just want to understand what is going to happen next.";
function voiceGroup(v){ if(isGBVoice(v)) return isFemaleVoice(v) ? 0 : 1; return isFemaleVoice(v) ? 2 : 3; }
function sortedEnglishVoices(){
  return allVoices().filter(isEnglishVoice).slice().sort(function(a,b){
    var g = voiceGroup(a) - voiceGroup(b);
    if(g) return g;
    return voiceScore(b) - voiceScore(a);
  });
}
function refreshVoicePanel(){
  var sel = document.getElementById("voice-select");
  var note = document.getElementById("voice-note");
  if(!sel || !note) return;
  if(!("speechSynthesis" in window)){
    sel.innerHTML = ""; sel.disabled = true;
    note.className = "vp-note warn";
    note.textContent = "This browser does not support text-to-speech, so the patient cannot speak aloud here. Try Chrome on Android or on a computer, which includes Google voices.";
    return;
  }
  var vs = sortedEnglishVoices();
  var current = pickVoice();
  sel.disabled = false;
  sel.innerHTML = "";
  if(!vs.length){
    var o = document.createElement("option");
    o.value = ""; o.textContent = "No English voices found on this device yet…";
    sel.appendChild(o);
  } else {
    var labels = ["UK English — female voices (recommended)","UK English — other voices","Other English — female voices","Other English voices"];
    var groups = {};
    vs.forEach(function(v){
      var g = voiceGroup(v);
      if(!groups[g]){
        var og = document.createElement("optgroup");
        og.label = labels[g];
        sel.appendChild(og);
        groups[g] = og;
      }
      var opt = document.createElement("option");
      opt.value = v.voiceURI;
      opt.textContent = v.name + " (" + v.lang + ")";
      groups[g].appendChild(opt);
    });
    if(current) sel.value = current.voiceURI;
  }
  var anyUKF = false;
  for(var i=0;i<vs.length;i++){ if(isUKFemale(vs[i])){ anyUKF = true; break; } }
  if(!allVoices().length){
    if(voicesPrimed){
      note.className = "vp-note warn";
      note.textContent = "No text-to-speech voices were found on this device, so the patient cannot speak aloud here yet. " + VOICE_FIX_HINT;
    } else {
      note.className = "vp-note";
      note.textContent = "Loading the voices installed on your device…";
    }
  } else if(current && isUKFemale(current)){
    note.className = "vp-note ok";
    note.textContent = "Good — the patient will speak with a British female voice: " + current.name + " (" + current.lang + "). Use Test voice to hear her.";
  } else if(!anyUKF){
    note.className = "vp-note warn";
    note.textContent = "No natural British (UK) female voice was found on this device — try installing Google Text-to-Speech voices: open your device’s text-to-speech settings (Settings → Accessibility → Text-to-speech output, or search Settings for “Text-to-speech”), choose Google Text-to-Speech as the engine, and download the English (United Kingdom) female voice. Until then the patient will use the best voice available, which may sound American or robotic.";
  } else {
    note.className = "vp-note warn";
    note.textContent = "A British female voice is installed on this device, but the voice selected above is not it. Choose the UK female voice at the top of the list so the patient sounds like a woman living in the UK.";
  }
}
(function initVoicePanel(){
  var sel = document.getElementById("voice-select");
  var rate = document.getElementById("voice-rate");
  var pitch = document.getElementById("voice-pitch");
  var rateVal = document.getElementById("voice-rate-val");
  var pitchVal = document.getElementById("voice-pitch-val");
  var test = document.getElementById("voice-test");
  function fmt(v){ return String(Math.round(v * 100) / 100); }
  if(rate && rateVal){ rate.value = voiceSettings.rate; rateVal.textContent = fmt(voiceSettings.rate) + "×"; }
  if(pitch && pitchVal){ pitch.value = voiceSettings.pitch; pitchVal.textContent = fmt(voiceSettings.pitch); }
  if(sel){
    sel.addEventListener("change", function(){
      voiceSettings.uri = sel.value;
      saveVoiceSettings();
      refreshVoicePanel();
    });
  }
  if(rate){
    rate.addEventListener("input", function(){
      voiceSettings.rate = parseFloat(rate.value);
      if(rateVal) rateVal.textContent = fmt(voiceSettings.rate) + "×";
      if(audioCurrent){ try{ audioCurrent.el.playbackRate = voiceSettings.rate; }catch(e){} }
      saveVoiceSettings();
    });
  }
  if(pitch){
    pitch.addEventListener("input", function(){
      voiceSettings.pitch = parseFloat(pitch.value);
      if(pitchVal) pitchVal.textContent = fmt(voiceSettings.pitch);
      saveVoiceSettings();
    });
  }
  if(test){ test.addEventListener("click", function(){ speakPreview(TEST_LINE); }); }
  refreshVoicePanel();
})();
if("speechSynthesis" in window){
  try{ window.speechSynthesis.onvoiceschanged = function(){ refreshVoicePanel(); }; }catch(e){}
  /* Android Chrome often populates the voice list late and may never fire
     voiceschanged — poll briefly so the picker and Test voice work. */
  (function primeVoices(){
    var tries = 0;
    var t = setInterval(function(){
      tries++;
      var got = 0;
      try{ got = (window.speechSynthesis.getVoices() || []).length; }catch(e){}
      if(got || tries >= 16){
        clearInterval(t);
        voicesPrimed = true;
        refreshVoicePanel();
      }
    }, 250);
  })();
}
var SPEAKER_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.6 5.4a9 9 0 0 1 0 13.2"/></svg>';
var PSLINES = {};
document.addEventListener("click", function(ev){
  var b = ev.target && ev.target.closest ? ev.target.closest("[data-listen]") : null;
  if(!b) return;
  var parts = b.getAttribute("data-listen").split(":");
  if(parts[0] === "comm"){
    var ci = parseInt(parts[1],10), li = parseInt(parts[2],10);
    var cc = COMM[ci];
    var clines = cc ? (cc.patient || COMM_PATIENT[ci]) : null;
    if(clines && clines[li]) playClip("comm-"+ci, "line-"+li, clines[li][1], false);
    return;
  }
  var arr = PSLINES[parts[0]] || [];
  var lidx = parseInt(parts[1],10);
  var line = arr[lidx];
  if(line) playClip("ps-"+parts[0], "say-"+lidx, line, false);
});

/* ================= PATIENT SCRIPT RENDERING ================= */
function buildPScript(s){
  var ps = PS[s.id];
  if(!ps) return "";
  PSLINES[s.id] = [];
  function listenBtn(text){
    PSLINES[s.id].push(text);
    return '<button class="listen-btn" type="button" data-listen="'+s.id+":"+(PSLINES[s.id].length-1)+'">'+SPEAKER_SVG+'Listen</button>';
  }
  var h = '<h4>Patient script — for the role-player</h4><div class="ps-box">';
  h += '<p><b>Who you are:</b> '+esc(ps.name)+' Read the lines aloud as written; every line has a Listen button so you can hear it spoken. React honestly to how the candidate handles you.</p>';
  h += '<p style="margin-bottom:2px;"><b>How she opens the consultation:</b></p>';
  h += '<div class="pline"><div class="pline-text"><blockquote>“'+esc(ps.steps[0].say)+'”</blockquote><i>'+esc(ps.steps[0].do)+'</i></div>'+listenBtn(ps.steps[0].say)+'</div>';
  if(ps.steps[0].react) h += '<p class="ps-react"><b>If handled well:</b> “'+esc(ps.steps[0].react[0])+'”<br /><b>If handled poorly:</b> “'+esc(ps.steps[0].react[1])+'”</p>';
  h += '<p style="margin:12px 0 2px;"><b>Her answers when the candidate takes the history:</b></p><ul class="qa-list">';
  ps.history.forEach(function(qa){ h += '<li><span class="q">'+esc(qa[0])+'</span> — “'+esc(qa[1])+'”</li>'; });
  h += '</ul>';
  h += '<p style="margin:12px 0 2px;"><b>As the consultation unfolds — her questions, feelings and reactions:</b></p>';
  for(var i=1;i<ps.steps.length;i++){
    var st = ps.steps[i];
    h += '<div class="pline"><div class="pline-text"><blockquote>“'+esc(st.say)+'”</blockquote><i>'+esc(st.do)+(st.challenge?' <b>(The challenging moment — hesitate, push back, make the candidate work.)</b>':'')+'</i></div>'+listenBtn(st.say)+'</div>';
    if(st.react) h += '<p class="ps-react"><b>If handled well:</b> “'+esc(st.react[0])+'”<br /><b>If handled poorly:</b> “'+esc(st.react[1])+'”</p>';
  }
  h += '<p style="margin:12px 0 2px;"><b>If the candidate asks… (answer consistently):</b></p><ul class="qa-list">';
  ps.ice.forEach(function(qa){ h += '<li><span class="q">'+esc(qa[0])+'</span> — “'+esc(qa[1])+'”</li>'; });
  h += '</ul></div>';
  h += '<div class="timer-row"><button class="btn" type="button" data-practice="'+s.id+'">Start guided voice practice with this patient</button></div>';
  h += '<p class="src">In guided practice the patient speaks each line aloud; you reply by speaking into the microphone (or typing / choosing if your browser has no speech recognition). Your replies are scored against this station’s mark scheme, and the finished session is saved under “My sessions” on this device.</p>';
  return h;
}

/* ================= SESSION STORAGE (this device only) ================= */
var SESS_KEY = "mrcogP3Sessions.v1";
function loadSessions(){ try{ var raw = localStorage.getItem(SESS_KEY); var arr = raw ? JSON.parse(raw) : []; return Array.isArray(arr) ? arr : []; }catch(e){ return []; } }
function storeSession(rec){ try{ var arr = loadSessions(); arr.push(rec); localStorage.setItem(SESS_KEY, JSON.stringify(arr)); }catch(e){} renderSessions(); }
function renderSessions(){
  var box = document.getElementById("session-list");
  if(!box) return;
  var arr = loadSessions().slice().reverse();
  document.getElementById("session-empty").classList.toggle("hidden", arr.length>0);
  box.innerHTML = "";
  arr.forEach(function(r){
    var d = new Date(r.d);
    var when = isNaN(d.getTime()) ? "" : d.toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"})+" · "+d.toLocaleTimeString(undefined,{hour:"2-digit",minute:"2-digit"});
    var doms = r.detail ? r.detail : Object.keys(DOMAIN_NAMES).map(function(k){ return DOMAIN_NAMES[k]+": "+(r.dom && r.dom[k]!=null ? r.dom[k]+"%" : "—"); }).join(" · ");
    var mode = r.mode==="mock" ? "Mock exam" : (r.mode==="voice" ? "Voice conversation" : (r.mode==="typed" ? "Typed replies" : "Reply options"));
    box.appendChild(el('<div class="sess-item"><div class="sess-top"><b>'+esc(r.title)+'</b><span class="sess-date">'+esc(when)+' · '+esc(mode)+'</span><span class="sess-score">'+esc(String(r.overall))+'%</span></div><div class="sess-doms">'+esc(doms)+'</div></div>'));
  });
}

/* ================= GUIDED VOICE PRACTICE ================= */
var SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
var prac = null;
var recog = null;
var recogActive = false;

function pracStage(){ return document.getElementById("practice-stage"); }
function normText(t){ return String(t||"").toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9\s'\.\-]/g," ").replace(/\s+/g," "); }
function scoreSpoken(step, text){
  var t = normText(text);
  var hit = [], missed = [];
  step.pts.forEach(function(p){
    var alts = p[2].split("|");
    var ok = false;
    for(var i=0;i<alts.length;i++){ if(t.indexOf(normText(alts[i]).trim())>=0){ ok = true; break; } }
    (ok ? hit : missed).push(p);
  });
  return { frac: step.pts.length ? hit.length/step.pts.length : 1, hit:hit, missed:missed };
}
function stopRecog(){ if(recog && recogActive){ try{ recog.stop(); }catch(e){} } recogActive = false; }

function startPractice(id){
  var st = null;
  STATIONS.forEach(function(x){ if(x.id===id) st = x; });
  var ps = PS[id];
  if(!st || !ps) return;
  stopRecog(); stopSpeak();
  prac = { id:id, station:st, ps:ps, step:0, results:[], domMax:{}, domGot:{}, mode:"options", saved:false };
  ps.steps.forEach(function(step){ step.pts.forEach(function(p){ prac.domMax[p[0]] = (prac.domMax[p[0]]||0)+1; }); });
  var stage = pracStage();
  stage.classList.add("on");
  showPracStep();
  stage.scrollIntoView({behavior:"smooth", block:"start"});
}

function showPracStep(){
  var stage = pracStage();
  var step = prac.ps.steps[prac.step];
  var total = prac.ps.steps.length;
  var srNote = SR ? "Speech recognition is available on this browser — tap the microphone and speak your reply. Recognition works best in Chrome; your browser may ask for microphone permission." :
    "Speech recognition is not available on this browser or device, so the microphone is disabled — type your reply instead, or pick one of the reply options. The conversation and scoring work exactly the same.";
  stage.innerHTML =
    '<div class="ps-head"><h3>Guided voice practice — '+esc(prac.station.title)+'</h3>'+
      '<button class="listen-btn" type="button" id="prac-voice-toggle" aria-pressed="'+(patientVoiceOn?"false":"true")+'">Patient voice: '+(patientVoiceOn?"on":"off")+'</button>'+
      '<button class="btn ghost small" type="button" id="prac-voice-settings">Voice settings</button>'+
      '<button class="btn ghost small" type="button" id="prac-exit">End practice</button></div>'+
    '<div class="sim-meta"><span class="tag">Step '+(prac.step+1)+' of '+total+'</span><span class="tag type">'+esc(prac.station.domain)+'</span></div>'+
    '<div class="progress-track"><div class="progress-fill" style="width:'+(prac.step/total*100)+'%"></div></div>'+
    '<div class="bubble"><div class="patient-name">'+esc(prac.ps.name)+'</div>'+
      '<p class="p-say">“'+esc(step.say)+'”</p><p class="p-do">'+esc(step.do)+'</p>'+
      '<button class="listen-btn" type="button" id="prac-replay">'+SPEAKER_SVG+'Hear her say it again</button></div>'+
    '<div class="mic-zone"><p class="mic-status" id="prac-status">'+esc(srNote)+'</p>'+
      '<div class="transcript-box" id="prac-transcript"><span style="color:var(--ink-2)">Your spoken reply will appear here as you talk…</span></div>'+
      '<div class="mic-row">'+
        (SR ? '<button class="mic-btn" type="button" id="prac-mic">'+SPEAKER_SVG+'Tap to speak your reply</button><button class="btn" type="button" id="prac-done" disabled>I’m done — send my reply</button>' : '<button class="mic-btn" type="button" disabled style="opacity:.45">Microphone unavailable on this browser</button>')+
      '</div>'+
      '<div class="mic-row" style="margin-top:10px">'+
        '<button class="btn ghost small" type="button" id="prac-type-toggle">Type my reply instead</button>'+
        '<button class="btn ghost small" type="button" id="prac-ch-toggle">Show reply options</button>'+
      '</div>'+
      '<div class="typed-row" id="prac-typed"><textarea id="prac-text" placeholder="Type exactly what you would say to her…" aria-label="Type your reply"></textarea>'+
      '<div class="mic-row" style="margin-top:8px"><button class="btn" type="button" id="prac-send-text">Send my typed reply</button></div></div>'+
      '<div class="choices" id="prac-choices" style="display:none;margin-top:10px"></div>'+
    '</div>'+
    '<div class="step-feedback" id="prac-feedback"></div>'+
    '<div class="sim-next-row" id="prac-next-row"><button class="btn" type="button" id="prac-next">'+(prac.step===total-1 ? "Finish — see my evaluation" : "Next — she replies")+'</button></div>';

  document.getElementById("prac-exit").addEventListener("click", endPracticeEarly);
  document.getElementById("prac-voice-toggle").addEventListener("click", function(){
    patientVoiceOn = !patientVoiceOn;
    this.textContent = "Patient voice: "+(patientVoiceOn?"on":"off");
    this.setAttribute("aria-pressed", patientVoiceOn ? "false" : "true");
    if(!patientVoiceOn) stopSpeak(); else playClip("ps-"+prac.id, "say-"+prac.step, step.say, false);
  });
  document.getElementById("prac-voice-settings").addEventListener("click", function(){
    var p = document.getElementById("voice-panel");
    if(p) p.scrollIntoView({behavior:"smooth", block:"start"});
    var vs = document.getElementById("voice-select");
    if(vs) setTimeout(function(){ try{ vs.focus({preventScroll:true}); }catch(e){} }, 500);
  });
  document.getElementById("prac-replay").addEventListener("click", function(){ playClip("ps-"+prac.id, "say-"+prac.step, step.say, false); });
  document.getElementById("prac-type-toggle").addEventListener("click", function(){ document.getElementById("prac-typed").classList.toggle("on"); });
  document.getElementById("prac-send-text").addEventListener("click", function(){
    var v = document.getElementById("prac-text").value.trim();
    if(!v){ document.getElementById("prac-status").textContent = "Type your reply first — say it as you would say it to her."; return; }
    prac.mode = "typed"; submitSpoken(v);
  });
  document.getElementById("prac-ch-toggle").addEventListener("click", function(){
    var box = document.getElementById("prac-choices");
    if(box.style.display!=="none"){ box.style.display="none"; return; }
    box.style.display="grid"; box.innerHTML = "";
    step.ch.forEach(function(c, ci){
      var b = el('<button class="choice" type="button">'+esc(c[0])+'</button>');
      b.addEventListener("click", function(){ submitChoice(ci); });
      box.appendChild(b);
    });
  });
  document.getElementById("prac-next").addEventListener("click", function(){
    if(prac.step < prac.ps.steps.length-1){ prac.step++; showPracStep(); }
    else { showEvaluation(); }
  });
  playClip("ps-"+prac.id, "say-"+prac.step, step.say, false);
  var micBtn = document.getElementById("prac-mic");
  if(micBtn && SR){
    micBtn.addEventListener("click", function(){
      if(recogActive){ stopRecog(); return; }
      startListening();
    });
    document.getElementById("prac-done").addEventListener("click", function(){
      stopRecog();
      var t = (prac._finalText||"").trim();
      if(!t){ document.getElementById("prac-status").textContent = "I didn’t catch anything — tap the microphone and try again, or type your reply."; return; }
      prac.mode = "voice"; submitSpoken(t);
    });
  }
}

function startListening(){
  var step = prac.ps.steps[prac.step];
  var status = document.getElementById("prac-status");
  var box = document.getElementById("prac-transcript");
  var micBtn = document.getElementById("prac-mic");
  var doneBtn = document.getElementById("prac-done");
  prac._finalText = "";
  try{ recog = new SR(); }catch(e){ status.textContent = "Speech recognition could not start on this device — please type your reply or use the reply options."; return; }
  recog.lang = "en-GB";
  recog.interimResults = true;
  recog.continuous = true;
  recog.maxAlternatives = 1;
  var silenceTimer = null;
  function armSilence(){
    if(silenceTimer) clearTimeout(silenceTimer);
    silenceTimer = setTimeout(function(){
      if(recogActive){
        stopRecog();
        var t = (prac._finalText||"").trim();
        status.textContent = t ? "You paused — I’ve sent that as your reply." : "I didn’t catch anything — tap the microphone and try again, or type your reply.";
        if(t){ prac.mode = "voice"; submitSpoken(t); }
      }
    }, 3500);
  }
  recog.onresult = function(ev){
    var interim = "";
    for(var i=ev.resultIndex;i<ev.results.length;i++){
      if(ev.results[i].isFinal) prac._finalText += ev.results[i][0].transcript + " ";
      else interim += ev.results[i][0].transcript;
    }
    box.innerHTML = esc(prac._finalText) + '<span class="interim">'+esc(interim)+'</span>';
    armSilence();
  };
  recog.onerror = function(ev){
    recogActive = false;
    micBtn.classList.remove("recording"); micBtn.innerHTML = SPEAKER_SVG+"Tap to speak your reply";
    if(ev.error === "not-allowed" || ev.error === "service-not-allowed"){
      status.textContent = "Microphone permission was refused. Allow microphone access in your browser settings, or type your reply / use the reply options instead.";
    } else if(ev.error !== "aborted"){
      status.textContent = "Recognition problem (“"+esc(String(ev.error))+"”) — you can type your reply or use the reply options instead.";
    }
  };
  recog.onend = function(){
    recogActive = false;
    micBtn.classList.remove("recording"); micBtn.innerHTML = SPEAKER_SVG+"Tap to speak your reply";
    if(silenceTimer) clearTimeout(silenceTimer);
  };
  try{
    recog.start();
    recogActive = true;
    micBtn.classList.add("recording"); micBtn.innerHTML = SPEAKER_SVG+"Listening… tap to stop";
    status.textContent = "Listening — speak your reply to her now. She answers as soon as you pause, or tap “I’m done”.";
    status.classList.add("live");
    if(doneBtn) doneBtn.disabled = false;
    armSilence();
  }catch(e){
    status.textContent = "Speech recognition could not start — please type your reply or use the reply options.";
  }
}

function lockPracInputs(){
  ["prac-mic","prac-done","prac-send-text","prac-type-toggle","prac-ch-toggle"].forEach(function(id){
    var n = document.getElementById(id); if(n) n.disabled = true;
  });
  var ch = document.getElementById("prac-choices");
  if(ch) ch.querySelectorAll(".choice").forEach(function(b){ b.disabled = true; });
}
function applyStepScore(step, frac, hitLabels, missedLabels){
  step.pts.forEach(function(p){
    var credit = (hitLabels.indexOf(p[1])>=0) ? 1 : (frac>0 && frac<1 && hitLabels.length===0 ? frac : 0);
    prac.domGot[p[0]] = (prac.domGot[p[0]]||0) + credit;
  });
  prac.results.push({ step:step, frac:frac, hit:hitLabels, missed:missedLabels });
}
function showStepFeedback(frac, hit, missed, chosenText){
  var fb = document.getElementById("prac-feedback");
  var step = prac.ps.steps[prac.step];
  var pct = Math.round(frac*100);
  var cls = frac>=0.75 ? "good" : (frac>=0.4 ? "mid" : "bad");
  var verdict = frac>=0.75 ? "Strong reply" : (frac>=0.4 ? "Partly there" : "Key points missed");
  var reaction = frac>=0.4 ? step.react[0] : step.react[1];
  var h = "<b>"+verdict+" — "+pct+"% of this step’s mark points</b>";
  if(chosenText) h += "<br /><span style='color:var(--ink-2)'>You said: “"+esc(chosenText)+"”</span>";
  if(hit.length) h += '<div class="missed"><b>You covered:</b> '+hit.map(esc).join("; ")+'.</div>';
  if(missed.length) h += '<div class="missed"><b>Missed:</b> '+missed.map(esc).join("; ")+'.</div>';
  h += '<div class="missed"><b>Model reply:</b> “'+esc(step.model)+'”</div>';
  h += '<div class="missed"><b>She responds:</b> “'+esc(reaction)+'”</div>';
  fb.className = "step-feedback show "+(cls==="good"?"good":cls==="mid"?"mid":"bad");
  fb.style.background = cls==="good" ? "var(--green-bg)" : (cls==="mid" ? "var(--amber-bg)" : "var(--red-bg)");
  fb.innerHTML = h;
  document.getElementById("prac-next-row").classList.add("show");
  playClip("ps-"+prac.id, "react-"+prac.step+"-"+(frac>=0.4?"0":"1"), reaction, false);
}
function submitSpoken(text){
  stopRecog();
  var step = prac.ps.steps[prac.step];
  var r = scoreSpoken(step, text);
  applyStepScore(step, r.frac, r.hit.map(function(p){return p[1];}), r.missed.map(function(p){return p[1];}));
  lockPracInputs();
  document.getElementById("prac-status").textContent = "Reply scored.";
  document.getElementById("prac-status").classList.remove("live");
  showStepFeedback(r.frac, r.hit.map(function(p){return p[1];}), r.missed.map(function(p){return p[1];}), text);
}
function submitChoice(ci){
  var step = prac.ps.steps[prac.step];
  var c = step.ch[ci];
  var frac = c[1]/2;
  var allLabels = step.pts.map(function(p){ return p[1]; });
  applyStepScore(step, frac, frac===1 ? allLabels : [], frac===1 ? [] : allLabels);
  lockPracInputs();
  showStepFeedback(frac, frac===1 ? allLabels : [], frac===1 ? [] : allLabels, c[0]);
}
function endPracticeEarly(){
  stopRecog(); stopSpeak();
  prac = null;
  var stage = pracStage();
  stage.classList.remove("on"); stage.innerHTML = "";
  window.scrollTo({top:0, behavior:"smooth"});
}
function showEvaluation(){
  stopRecog(); stopSpeak();
  var stage = pracStage();
  var domPct = {}, totalGot = 0, totalMax = 0;
  Object.keys(DOMAIN_NAMES).forEach(function(k){
    var mx = prac.domMax[k]||0, gt = prac.domGot[k]||0;
    totalMax += mx; totalGot += gt;
    domPct[k] = mx ? Math.round(gt/mx*100) : null;
  });
  var overall = totalMax ? Math.round(totalGot/totalMax*100) : 0;
  if(!prac.saved){
    prac.saved = true;
    storeSession({ d:new Date().toISOString(), station:prac.id, title:prac.station.title, overall:overall, dom:domPct, mode:prac.mode });
  }
  var rows = Object.keys(DOMAIN_NAMES).map(function(k){
    var v = domPct[k];
    return "<tr><th>"+DOMAIN_NAMES[k]+'</th><td><div class="bar-track"><div class="bar-fill" style="width:'+(v==null?0:v)+'%"></div></div></td><td class="score-cell">'+(v==null?"—":v+"%")+"</td></tr>";
  }).join("");
  var strong = Object.keys(DOMAIN_NAMES).filter(function(k){ return domPct[k]!=null && domPct[k]>=70; });
  var weak = Object.keys(DOMAIN_NAMES).filter(function(k){ return domPct[k]!=null && domPct[k]<70; });
  var wellSteps = prac.results.map(function(r,i){ return r.frac>=0.75 ? (i+1) : null; }).filter(function(x){ return x; });
  var modelFix = prac.results.map(function(r,i){ return r.frac<0.6 ? {n:i+1, r:r} : null; }).filter(function(x){ return x; });
  var verdict = overall>=80 ? "Exam-ready. Safe, structured and patient-centred throughout." :
    overall>=60 ? "A solid pass-level performance — sharpen the weaker domains below." :
    overall>=40 ? "Borderline. Several mark points were missed — study the model replies and run it again." :
    "Below the standard expected. Work through the model replies carefully, then re-run the conversation.";
  var h = '<div class="ps-head"><h3>Your evaluation — '+esc(prac.station.title)+'</h3></div>';
  h += '<p class="result-score">'+overall+'%</p><p style="color:var(--ink-2);margin-bottom:10px;">'+esc(verdict)+' This session has been saved under “My sessions” on this device.</p>';
  h += '<table class="eval-domains"><tbody>'+rows+'</tbody></table>';
  h += '<h4>What went well</h4><ul>';
  if(strong.length) h += '<li>Strong domains: '+strong.map(function(k){ return DOMAIN_NAMES[k]+" ("+domPct[k]+"%)"; }).join(", ")+'.</li>';
  if(wellSteps.length) h += '<li>Steps handled well: '+wellSteps.map(function(n){ return "step "+n; }).join(", ")+'.</li>';
  if(!strong.length && !wellSteps.length) h += '<li>You completed the full conversation and engaged with every step — the foundation is there; the model replies below show the level to aim at.</li>';
  h += '</ul><h4>What to improve</h4><ul>';
  if(weak.length) weak.forEach(function(k){ h += '<li>'+DOMAIN_NAMES[k]+' ('+domPct[k]+'%) — revisit the missed points listed step by step below.</li>'; });
  if(!weak.length) h += '<li>No domain fell below 70% — polish by comparing your wording with the model replies.</li>';
  var allMissed = [];
  prac.results.forEach(function(r,i){ r.missed.forEach(function(m){ allMissed.push("Step "+(i+1)+": "+m); }); });
  if(allMissed.length) h += '<li>Missed mark points: '+allMissed.map(esc).join("; ")+'.</li>';
  h += '</ul>';
  if(modelFix.length){
    h += '<h4>Model answers for the steps that scored lowest</h4><ol>';
    modelFix.forEach(function(mf){
      h += '<li><span class="mp-q" style="font-weight:700;display:block;">Step '+mf.n+' — she said: “'+esc(mf.r.step.say)+'”</span>Model reply: “'+esc(mf.r.step.model)+'”</li>';
    });
    h += '</ol>';
  }
  h += '<div class="timer-row"><button class="btn" type="button" id="prac-again">Practise this station again</button>'+
       '<button class="btn ghost" type="button" id="prac-done-btn">Back to the station bank</button></div>';
  stage.innerHTML = h;
  stage.scrollIntoView({behavior:"smooth", block:"start"});
  document.getElementById("prac-again").addEventListener("click", function(){ startPractice(prac.id); });
  document.getElementById("prac-done-btn").addEventListener("click", endPracticeEarly);
}
document.getElementById("session-clear").addEventListener("click", function(){
  try{ localStorage.removeItem(SESS_KEY); }catch(e){}
  renderSessions();
});
renderSessions();

/* ================= STATION BANK ================= */
var DOMAINS = ["All domains"];
STATIONS.forEach(function(s){ if(DOMAINS.indexOf(s.domain)<0) DOMAINS.push(s.domain); });
var activeDomain = "All domains";
var filtersBox = document.getElementById("station-filters");
DOMAINS.forEach(function(d){
  var b = el('<button class="chip" aria-pressed="'+(d==="All domains")+'">'+esc(d)+'</button>');
  b.addEventListener("click", function(){
    activeDomain = d;
    filtersBox.querySelectorAll(".chip").forEach(function(c){ c.setAttribute("aria-pressed","false"); });
    b.setAttribute("aria-pressed","true");
    renderStations();
  });
  filtersBox.appendChild(b);
});
document.getElementById("station-search").addEventListener("input", renderStations);

var timers = {}; /* stationId -> {left, handle, disp} */
function fmtTime(sec){ var m=Math.floor(Math.abs(sec)/60), s=Math.abs(sec)%60; return (sec<0?"-":"")+(m<10?"0":"")+m+":"+(s<10?"0":"")+s; }


/* Guideline source links - verified URLs, open in new tab */
var P3_SRCLINKS = [
  [/\bNG(\d{1,3})\b/, function(m){ return "https://www.nice.org.uk/guidance/ng" + m[1].toLowerCase(); }],
  [/\bCG(\d{1,3})\b/, function(m){ return "https://www.nice.org.uk/guidance/cg" + m[1].toLowerCase(); }],
  [/Fertility problems/, "https://www.nice.org.uk/guidance/ng257"],
  [/UKMEC|UK Medical Eligibility Criteria/, "https://www.fsrh.org/standards-and-guidance/ukmec/"],
  [/No\.\s*21\b/, "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/diagnosis-and-management-of-ectopic-pregnancy-green-top-guideline-no-21/"],
  [/No\.\s*26\b/, "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/assisted-vaginal-birth-green-top-guideline-no-26/"],
  [/No\.\s*27a?\b/, "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/placenta-praevia-and-placenta-accreta-diagnosis-and-management-green-top-guideline-no-27a/"],
  [/No\.\s*31\b/, "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/small-for-gestational-age-fetus-and-a-growth-restricted-fetus-investigation-and-care-green-top-guideline-no-31/"],
  [/No\.\s*38\b/, "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/gestational-trophoblastic-disease-green-top-guideline-no-38/"],
  [/No\.\s*42\b/, "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/shoulder-dystocia-green-top-guideline-no-42/"],
  [/No\.\s*45\b/, "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/birth-after-previous-caesarean-birth-green-top-guideline-no-45/"],
  [/No\.\s*50\b/, "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/umbilical-cord-prolapse-green-top-guideline-no-50/"],
  [/No\.\s*52\b/, "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/prevention-and-management-of-postpartum-haemorrhage-green-top-guideline-no-52/"],
  [/No\.\s*56\b/, "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/maternal-collapse-in-pregnancy-and-the-puerperium-green-top-guideline-no-56/"],
  [/No\.\s*57\b/, "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/reduced-fetal-movements-green-top-guideline-no-57/"],
  [/No\.\s*37a\b/, "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/reducing-the-risk-of-thrombosis-and-embolism-during-pregnancy-and-the-puerperium-green-top-guideline-no-37a/"],
  [/No\.\s*73\b/, "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/care-of-women-presenting-with-suspected-preterm-prelabour-rupture-of-membranes-from-24plus0-weeks-of-gestation-green-top-guideline-no-73/"],
  [/No\.\s*62\b/, "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/management-of-suspected-ovarian-masses-in-premenopausal-women-green-top-guideline-no-62/"],
  [/No\.\s*63\b/, "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/antepartum-haemorrhage-green-top-guideline-no-63/"],
  [/RCOG Green-top/, "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/"]
];
function srcHtml(t){
  var out = esc(t), links = [];
  P3_SRCLINKS.forEach(function(p){
    var m = t.match(p[0]);
    if(!m) return;
    var u = typeof p[1] === "function" ? p[1](m) : p[1];
    if(links.indexOf(u) < 0) links.push(u);
  });
  if(!links.length) return out;
  return out + ' <span class="srclinks">' + links.map(function(u){
    var host = u.replace(/^https?:\/\//, "").split("/")[0];
    var label = host + (u.indexOf("green-top-guideline-no-") >= 0 ? " (guideline)" : "");
    return '<a href="' + u + '" target="_blank" rel="noopener noreferrer">' + label + ' \u2197</a>';
  }).join(" ") + "</span>";
}

function renderStations(){
  var q = document.getElementById("station-search").value.trim().toLowerCase();
  var list = document.getElementById("station-list");
  list.innerHTML = "";
  var shown = 0;
  STATIONS.forEach(function(s, idx){
    if(activeDomain!=="All domains" && s.domain!==activeDomain) return;
    var hay = (s.title+" "+s.domain+" "+s.type+" "+s.scenario+" "+s.source+" "+s.instructions+" "+JSON.stringify([s.tasks,s.marks,s.model,s.tips])).toLowerCase();
    if(q && hay.indexOf(q)<0) return;
    shown++;
    var marksRows = s.marks.map(function(m){ return "<tr><th>"+esc(m[0])+"</th><td>"+esc(m[1])+"</td></tr>"; }).join("");
    var card = el(
      '<article class="card">'+
        '<div class="card-head">'+
          '<div class="card-tags"><span class="tag">'+esc(s.domain)+'</span><span class="tag type">'+esc(s.type)+'</span><span class="tag time">Station '+(idx+1)+' · '+esc(s.time)+'</span></div>'+
          '<h3>'+esc(s.title)+'</h3>'+
          '<p class="scenario">'+esc(s.scenario)+'</p>'+
        '</div>'+
        '<button class="card-toggle" aria-expanded="false">Open station — instructions, mark scheme &amp; model approach <span class="chev" aria-hidden="true">▾</span></button>'+
        '<div class="card-body">'+
          '<h4>Candidate instructions</h4><div class="instr">'+esc(s.instructions)+'</div>'+
          '<h4>Your tasks</h4><ul>'+listItems(s.tasks)+'</ul>'+
          '<h4>Mark scheme by domain</h4><p class="p3-nb" style="margin:0 0 10px;padding:8px 10px;border-left:4px solid #e0a100;background:#fff4d6;color:#3b2e00;font-size:.88rem;border-radius:6px"><b>Not an official RCOG mark scheme.</b> These points are our own study checklist, built from the cited guidelines. RCOG publishes no mark scheme; the five domains are the official RCOG Part 3 domains.</p><table class="marks"><tbody>'+marksRows+'</tbody></table>'+
          '<h4>Model approach</h4><ol>'+listItems(s.model)+'</ol>'+
          '<h4>Examiner tips</h4><div class="tips"><ul>'+listItems(s.tips)+'</ul></div>'+
          buildPScript(s)+
          '<h4>Practice timer</h4>'+
          '<div class="timer-row"><span class="timer-display" data-timer="'+s.id+'">10:00</span>'+
            '<button class="btn small" data-tstart="'+s.id+'">Start 10:00</button>'+
            '<button class="btn ghost small" data-treset="'+s.id+'">Reset</button></div>'+
          '<p class="src">Source: '+srcHtml(s.source)+' Always check the current version of the guideline.</p>'+
        '</div>'+
      '</article>');
    var toggle = card.querySelector(".card-toggle");
    var body = card.querySelector(".card-body");
    toggle.addEventListener("click", function(){
      var open = body.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.firstChild.textContent = open ? "Close station " : "Open station — instructions, mark scheme & model approach ";
    });
    list.appendChild(card);
  });
  document.getElementById("station-empty").classList.toggle("hidden", shown>0);
  /* wire timers */
  list.querySelectorAll("[data-tstart]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var id = btn.getAttribute("data-tstart");
      var disp = list.querySelector('[data-timer="'+id+'"]');
      if(timers[id] && timers[id].handle){ clearInterval(timers[id].handle); }
      timers[id] = { left:600, handle:null };
      btn.disabled = true;
      timers[id].handle = setInterval(function(){
        timers[id].left--;
        disp.textContent = fmtTime(timers[id].left);
        disp.classList.toggle("overtime", timers[id].left<0);
        if(timers[id].left<=-60){ clearInterval(timers[id].handle); btn.disabled=false; }
      }, 1000);
    });
  });
  list.querySelectorAll("[data-practice]").forEach(function(btn){
    btn.addEventListener("click", function(){ startPractice(btn.getAttribute("data-practice")); });
  });
  list.querySelectorAll("[data-treset]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var id = btn.getAttribute("data-treset");
      var disp = list.querySelector('[data-timer="'+id+'"]');
      if(timers[id] && timers[id].handle){ clearInterval(timers[id].handle); }
      timers[id] = { left:600, handle:null };
      disp.textContent = "10:00"; disp.classList.remove("overtime");
      var sb = list.querySelector('[data-tstart="'+id+'"]'); if(sb) sb.disabled=false;
    });
  });
}
renderStations();

/* ================= COMMUNICATION TRAINER ================= */
(function(){
  var box = document.getElementById("comm-list");
  var lastGroup = null;
  COMM.forEach(function(c, i){
    if(c.group!==lastGroup){
      lastGroup = c.group;
      box.appendChild(el('<h3 class="comm-group">'+esc(c.group)+'</h3>'));
    }
    var card = el(
      '<article class="card">'+
        '<div class="card-head">'+
          '<div class="card-tags"><span class="tag">'+esc(c.group)+'</span><span class="tag type">Scenario '+(i+1)+' of '+COMM.length+'</span></div>'+
          '<h3>'+esc(c.title)+'</h3>'+
          '<p class="scenario">'+esc(c.setting)+'</p>'+
        '</div>'+
        '<button class="card-toggle" aria-expanded="false">Framework, key phrases, pitfalls &amp; examiner points <span class="chev" aria-hidden="true">▾</span></button>'+
        '<div class="card-body">'+
          '<h4>Structured framework — '+esc(c.frameworkName)+'</h4>'+
          '<ol class="framework">'+c.framework.map(function(f){ return "<li><b>"+esc(f[0])+"</b>"+esc(f[1])+"</li>"; }).join("")+'</ol>'+
          '<h4>Key phrases that score</h4><ul class="phrases">'+listItems(c.phrases)+'</ul>'+
          '<h4>Common pitfalls to avoid</h4><div class="pitfalls"><ul>'+listItems(c.pitfalls)+'</ul></div>'+
          commPatientHTML(c, i)+
          '<h4>What the examiner is looking for</h4><ul>'+listItems(c.marks)+'</ul>'+
          '<p class="src">Source: '+srcHtml(c.source)+'</p>'+
        '</div>'+
      '</article>');
    var toggle = card.querySelector(".card-toggle");
    var body = card.querySelector(".card-body");
    toggle.addEventListener("click", function(){
      var open = body.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.firstChild.textContent = open ? "Close scenario " : "Framework, key phrases, pitfalls & examiner points ";
    });
    box.appendChild(card);
  });
})();

/* ================= SIMULATOR ================= */
var simState = null;
(function(){
  var picker = document.getElementById("sim-picker");
  SIMS.forEach(function(sim){
    var b = el('<button class="sim-pick" aria-pressed="false"><b>'+esc(sim.title)+'</b><span>'+esc(sim.sub)+' · '+sim.steps.length+' steps</span></button>');
    b.addEventListener("click", function(){
      picker.querySelectorAll(".sim-pick").forEach(function(x){ x.setAttribute("aria-pressed","false"); });
      b.setAttribute("aria-pressed","true");
      startSim(sim);
      document.getElementById("sim-stage").scrollIntoView({behavior:"smooth", block:"start"});
    });
    picker.appendChild(b);
  });
  document.getElementById("sim-next").addEventListener("click", nextStep);
  var muteBtn = document.getElementById("sim-mute");
  muteBtn.addEventListener("click", function(){
    simVoiceOn = !simVoiceOn;
    muteBtn.textContent = "Patient voice: "+(simVoiceOn?"on":"off");
    muteBtn.setAttribute("aria-pressed", simVoiceOn ? "false" : "true");
    if(!simVoiceOn) stopSpeak();
    else if(simState && !document.getElementById("sim-result").classList.contains("show")){ playClip(simState.sim.id, "says-"+simState.step, simState.sim.steps[simState.step].says, false); }
  });
  document.getElementById("sim-restart").addEventListener("click", function(){ if(simState) startSim(simState.sim); });
  document.getElementById("sim-change").addEventListener("click", function(){
    document.getElementById("sim-stage").classList.remove("on");
    document.getElementById("sim-picker").scrollIntoView({behavior:"smooth", block:"start"});
  });
})();

function startSim(sim){
  simState = { sim:sim, step:0, score:0, max:sim.steps.length*2, path:[] };
  document.getElementById("sim-stage").classList.add("on");
  document.getElementById("sim-result").classList.remove("show");
  showStep();
}
function showStep(){
  var st = simState, step = st.sim.steps[st.step];
  document.getElementById("sim-step-label").textContent = "Step "+(st.step+1)+" of "+st.sim.steps.length;
  document.getElementById("sim-score").textContent = "Score: "+st.score+" / "+st.max;
  document.getElementById("sim-progress").style.width = (st.step/st.sim.steps.length*100)+"%";
  document.getElementById("sim-patient-name").textContent = st.sim.sub;
  document.getElementById("sim-patient-says").textContent = step.says;
  document.getElementById("sim-context").textContent = step.context;
  var fb = document.getElementById("sim-feedback");
  fb.className = "feedback"; fb.innerHTML = "";
  document.getElementById("sim-next-row").classList.remove("show");
  document.getElementById("sim-result").classList.remove("show");
  var box = document.getElementById("sim-choices");
  box.innerHTML = "";
  /* shuffle choices deterministically per step so position is not a clue, but stable */
  var order = step.choices.map(function(c,i){ return i; });
  var seed = (st.step*7 + st.sim.id.length*3) % 3;
  order = order.slice(seed).concat(order.slice(0,seed));
  order.forEach(function(ci){
    var c = step.choices[ci];
    var b = el('<button class="choice">'+esc(c.t)+'</button>');
    b.addEventListener("click", function(){ pickChoice(b, c, step); });
    box.appendChild(b);
  });
  if(simVoiceOn){ playClip(st.sim.id, "says-"+st.step, step.says, false); }
}
function pickChoice(btn, choice, step){
  var st = simState;
  st.score += choice.pts;
  st.path.push({ q:step.says, best:step.choices.reduce(function(a,c){ return c.pts>a.pts?c:a; }, step.choices[0]), picked:choice });
  document.querySelectorAll("#sim-choices .choice").forEach(function(x){ x.disabled = true; });
  var cls = choice.pts===2 ? "good" : (choice.pts===1 ? "mid" : "bad");
  btn.classList.add("picked-"+cls);
  document.getElementById("sim-score").textContent = "Score: "+st.score+" / "+st.max;
  document.getElementById("sim-progress").style.width = ((st.step+1)/st.sim.steps.length*100)+"%";
  var fb = document.getElementById("sim-feedback");
  fb.className = "feedback show "+cls;
  fb.innerHTML = "<b>"+(choice.pts===2 ? "Best response" : (choice.pts===1 ? "Acceptable — but not the best" : "Poor / unsafe"))+' <span class="pts">(+'+choice.pts+" points)</span></b>"+esc(choice.fb);
  var nextBtn = document.getElementById("sim-next");
  nextBtn.textContent = (st.step === st.sim.steps.length-1) ? "See my result" : "Next step";
  document.getElementById("sim-next-row").classList.add("show");
}
function nextStep(){
  var st = simState;
  if(st.step < st.sim.steps.length-1){ st.step++; showStep(); }
  else { showResult(); }
}
function showResult(){
  var st = simState;
  document.getElementById("sim-choices").innerHTML = "";
  document.getElementById("sim-feedback").className = "feedback";
  document.getElementById("sim-next-row").classList.remove("show");
  document.getElementById("sim-patient-says").textContent = "Scenario complete — review the model path below.";
  document.getElementById("sim-context").textContent = st.sim.modelNote;
  var pct = Math.round(st.score/st.max*100);
  document.getElementById("sim-final-score").textContent = st.score+" / "+st.max+"  ("+pct+"%)";
  document.getElementById("sim-final-verdict").textContent =
    pct>=85 ? "Exam-ready performance. Your choices were safe, structured and patient-centred throughout." :
    pct>=60 ? "A pass-level performance with room to sharpen. Review the steps where you dropped points below." :
    pct>=40 ? "Borderline. Several choices would lose marks or raise safety concerns — study the model path and try again." :
             "Below the standard expected. Work through the model path carefully, then re-run the scenario.";
  var mp = document.getElementById("sim-model-path");
  mp.innerHTML = "";
  st.path.forEach(function(p, i){
    var li = el('<li><span class="mp-q">Step '+(i+1)+': '+esc(p.q)+'</span>Model answer: '+esc(p.best.t)+(p.picked!==p.best ? '<br><span style="color:var(--red)">You chose: '+esc(p.picked.t)+' (+'+p.picked.pts+')</span>' : '<br><span style="color:var(--green)">You chose the model answer.</span>')+'</li>');
    mp.appendChild(li);
  });
  document.getElementById("sim-result").classList.add("show");
  document.getElementById("sim-result").scrollIntoView({behavior:"smooth", block:"start"});
}

/* ================= TRACKER ================= */
(function(){
  var box = document.getElementById("track-groups");
  var total = 0;
  TRACK.forEach(function(g){
    var wrap = el
('<div class="track-group"><h3>'+esc(g.group)+'</h3></div>');
    g.items.forEach(function(it){
      total++;
      var lab = el('<label class="track-item"><input type="checkbox" /><span class="ti-text"><b>'+esc(it[0])+'</b><span>'+esc(it[1])+'</span></span></label>');
      var cb = lab.querySelector("input");
      cb.addEventListener("change", function(){
        lab.classList.toggle("done", cb.checked);
        updateTrack();
      });
      wrap.appendChild(lab);
    });
    box.appendChild(wrap);
  });
  function updateTrack(){
    var done = box.querySelectorAll('input[type="checkbox"]:checked').length;
    var pct = total ? Math.round(done/total*100) : 0;
    document.getElementById("track-pct").textContent = pct+"%";
    document.getElementById("track-progress").style.width = pct+"%";
    document.getElementById("track-count").textContent = done+" of "+total+" areas practised this session"+(done===total && total>0 ? " — full round complete. Well done." : "");
  }
  document.getElementById("track-reset").addEventListener("click", function(){
    box.querySelectorAll('input[type="checkbox"]').forEach(function(cb){ cb.checked = false; });
    box.querySelectorAll(".track-item").forEach(function(l){ l.classList.remove("done"); });
    updateTrack();
  });
  updateTrack();
})();

/* ================= VIVA QUESTION BANK =================
   Three oral questions per station, each with a model answer and the key
   points an examiner listens for. Every fact, dose and threshold below is
   taken from the station's own verified content and its named source
   (shown on the card). */
