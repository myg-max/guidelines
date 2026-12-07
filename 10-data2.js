var SIMS = [
{
  id:"sim-pmb", title:"Postmenopausal bleeding — taking the history",
  sub:"Mrs Margaret Ellis, 61 · New patient clinic",
  intro:"Mrs Ellis was referred by her GP with bleeding 8 years after her menopause. She is sitting opposite you, clearly anxious.",
  steps:[
    { says:"“Hello doctor. I've been bleeding again — three times this month. It stopped years ago, so this can't be right, can it?”",
      context:"She has not yet been examined. Start the consultation.",
      choices:[
        { t:"“Let's not worry yet — bleeding at your age is usually just thinning of the tissues. We'll do a quick scan sometime.”", pts:0, fb:"Unsafe. Postmenopausal bleeding must never be dismissed or pre-diagnosed as atrophy before investigation — a minority is due to endometrial cancer, and false reassurance delays diagnosis." },
        { t:"Introduce yourself, acknowledge her worry, and ask her to tell you in her own words what has been happening.", pts:2, fb:"Best start. An open opening builds rapport, lets her tell the story, and surfaces her real concerns — exactly what the information-gathering domain rewards." },
        { t:"Go straight to a list of closed questions: “How much blood? Any pain? Any discharge?”", pts:1, fb:"Acceptable content, but a closed-question barrage this early misses her narrative and her fear. Open first, then focus." }
      ]},
    { says:"“It's just spotting really, on the paper. No pain. But my sister had womb cancer, so I've been lying awake…”",
      context:"She has mentioned a family history and is tearful.",
      choices:[
        { t:"Acknowledge her fear, then ask specifically about endometrial cancer risk factors: weight, diabetes, age at menopause, tamoxifen use, and family history of womb or bowel cancer.", pts:2, fb:"Excellent — empathy first, then targeted risk-factor history (obesity, diabetes, late menopause, tamoxifen, Lynch syndrome) which genuinely refines her risk." },
        { t:"“Try not to think about your sister — every case is different.” Change the subject to her blood pressure tablets.", pts:0, fb:"Poor. This shuts down a legitimate concern and sounds dismissive. Her sister's history is clinically relevant as well as emotionally important." },
        { t:"Ask whether the bleeding happens after intercourse and whether she has any discharge or weight loss.", pts:1, fb:"Good focused questions — postcoital bleeding and systemic symptoms matter — but you have not acknowledged the fear she just voiced, which costs communication marks." }
      ]},
    { says:"“I'm 61, my periods stopped at 53. I do have diabetes, and I know I'm overweight. I never took HRT. What will you actually do to check me?”",
      context:"Time to explain the investigation plan.",
      choices:[
        { t:"“We'll arrange a scan of the womb. If that's normal, you don't need anything else.”", pts:0, fb:"Unsafe. A normal scan does not end the pathway if bleeding persists, and she may need endometrial sampling regardless. Never promise a single test will settle it." },
        { t:"Explain you will examine her (including looking at the cervix), arrange a transvaginal scan to measure the womb lining, and that a thickened lining means a small biopsy of the womb lining, sometimes with a camera test (hysteroscopy).", pts:2, fb:"Correct and complete: examination plus TVS endometrial thickness, with pipelle biopsy/hysteroscopy if thickened (commonly ≥4 mm) — the standard PMB pathway." },
        { t:"“We'll refer you to the cancer clinic and they'll sort everything out.”", pts:1, fb:"She is already in the right clinic, and ‘cancer clinic’ without explanation will frighten her. She needs the actual plan, explained in plain language." }
      ]},
    { says:"“So be honest with me, doctor — is it cancer?”",
      context:"She looks you in the eye. Answer honestly.",
      choices:[
        { t:"“I can't tell you that yet, and it would be wrong to guess. Most women we investigate for this do not have cancer — but a small number do, which is exactly why we check everyone quickly and thoroughly.”", pts:2, fb:"Model answer: honest about uncertainty, names cancer plainly, balances with the true base rate, and justifies the urgent pathway." },
        { t:"“Almost certainly not — try not to worry.”", pts:0, fb:"False reassurance. If she does have cancer, this destroys trust and is a recognised source of complaints and litigation." },
        { t:"“With your weight and diabetes, cancer is quite likely, I'm afraid.”", pts:0, fb:"Equally wrong in the opposite direction — you cannot predict her individual result, and this causes needless terror. Risk factors are not a diagnosis." }
      ]},
    { says:"“All right. And how long will all this take? I don't want to be waiting weeks not knowing.”",
      context:"Close the consultation properly.",
      choices:[
        { t:"Explain she is on the urgent suspected cancer pathway (assessment within 28 days), give written information and a contact number, tell her to return sooner if bleeding becomes heavy, and copy the plan to her GP.", pts:2, fb:"Perfect close: pathway timescale (NICE NG12), written information, safety-netting and GP communication all covered." },
        { t:"“These things take as long as they take, unfortunately.”", pts:0, fb:"Vague and unhelpful. She is entitled to know the pathway standard and what to do while waiting." },
        { t:"Give her the scan date verbally and end the consultation.", pts:1, fb:"Partly there, but no written information, no safety-netting and no explanation of the urgent pathway — all scored elements." }
      ]}
  ],
  modelNote:"The model path: open empathetically → targeted risk-factor history → explain examination, TVS and biopsy pathway → honest, balanced answer about cancer → urgent-pathway timescale with written information and safety-netting."
},
{
  id:"sim-steril", title:"Requesting sterilisation — counselling a 29-year-old",
  sub:"Miss Danielle Price, 29 · Contraception clinic",
  intro:"Danielle has two children and attends asking to be sterilised. She says she is ‘100% certain’ she wants no more children.",
  steps:[
    { says:"“I want my tubes tied, doctor. Two kids is enough — I've thought about it and my mind is made up.”",
      context:"Begin the counselling consultation.",
      choices:[
        { t:"“Fine — I'll add you to the waiting list for laparoscopic sterilisation.”", pts:0, fb:"Too fast. Consent for sterilisation requires structured counselling: permanence, failure rate, alternatives including LARC and vasectomy, and regret risk — especially under 30." },
        { t:"Acknowledge her certainty respectfully, then explain that because sterilisation is permanent, you need to explore her circumstances, her understanding, and all the alternatives before referring.", pts:2, fb:"Correct approach — validates her autonomy while fulfilling the counselling duty set out in RCOG Consent Advice No. 3." },
        { t:"“You're far too young — no surgeon will agree to that. Let's just do the implant.”", pts:0, fb:"Paternalistic and wrong. Age alone is not a refusal criterion; her choice must be explored, not dismissed. This also destroys rapport." }
      ]},
    { says:"“I just don't want any more hormones or things inside me. The pill makes me feel awful. What are the actual chances it fails?”",
      context:"She wants numbers and has concerns about other methods.",
      choices:[
        { t:"“Sterilisation basically never fails.”", pts:0, fb:"False. Laparoscopic tubal occlusion has a lifetime failure rate of about 1 in 200, and if it fails the pregnancy is more likely to be ectopic. She must know this to consent validly." },
        { t:"Explain: laparoscopic sterilisation fails in about 1 in 200 women over a lifetime, and a pregnancy after sterilisation has a higher chance of being ectopic; also explain that the implant and hormonal coil are actually as effective as sterilisation, fully reversible, and need no operation.", pts:2, fb:"Model answer — accurate failure rate, ectopic warning, and the key comparison: LARC methods match sterilisation for effectiveness without permanence or surgery." },
        { t:"“All methods can fail — nothing is 100%.”", pts:1, fb:"True but too vague to support informed consent. She asked for the actual figure; give it." }
      ]},
    { says:"“My partner won't even discuss a vasectomy. Typical. So it's down to me, isn't it?”",
      context:"She sounds frustrated. Her partner is not present.",
      choices:[
        { t:"Explore how she feels about that, and gently make sure the decision is hers and freely made; offer written information about vasectomy she can share, noting it is simpler, safer and more effective than female sterilisation.", pts:2, fb:"Excellent — checks for coercion (in either direction), keeps the decision hers, and corrects the record: vasectomy is safer, done under local anaesthetic, and more effective." },
        { t:"“Men are all the same. Let's book your operation then.”", pts:0, fb:"Unprofessional collusion and it skips the alternatives discussion. You are counselling, not taking sides." },
        { t:"“We can't proceed unless your partner agrees.”", pts:0, fb:"Wrong. Her partner's consent is not required for her own procedure. His views may matter to her, but the legal and ethical decision is hers alone." }
      ]},
    { says:"“What would the operation actually involve? And what if I changed my mind in five years?”",
      context:"Answer both parts honestly.",
      choices:[
        { t:"Explain keyhole surgery under general anaesthetic, clips on the tubes, day-case, small risks (bleeding, infection, injury to bowel/bladder/blood vessels, anaesthetic); and be honest that reversal is unreliable and not usually available on the NHS, so it must be treated as permanent — regret is commoner in women sterilised under 30.", pts:2, fb:"Complete: procedure, risks, permanence, reversal reality and the under-30 regret association — all core Consent Advice No. 3 points." },
        { t:"“If you changed your mind you could just have it reversed.”", pts:0, fb:"Misleading. Reversal has modest success rates, is rarely NHS-funded, and IVF may be the realistic option. Never soften permanence to close the deal." },
        { t:"Describe the operation in detail but avoid the regret question — she said she is certain.", pts:1, fb:"Half the answer. Exploring ‘what if’ is not doubting her; it is what valid consent for an irreversible procedure requires." }
      ]},
    { says:"“Hmm. I didn't realise the implant worked as well as the operation. Can I think about it?”",
      context:"She is reconsidering. Close the consultation.",
      choices:[
        { t:"Welcome the pause, give written information on sterilisation and LARC, provide interim contraception so she is covered while deciding, and arrange follow-up — making clear the door stays open either way.", pts:2, fb:"Perfect close: no pressure, written information, no contraceptive gap, and a follow-up route. This is what good sterilisation counselling looks like." },
        { t:"“Of course — but the waiting list is long, so I'll refer you now just in case.”", pts:1, fb:"Pragmatic but risks momentum carrying her into surgery by default. If you refer, the counselling record must be explicit and she must re-confirm." },
        { t:"“Take your time,” and end the appointment without arranging any contraception.", pts:0, fb:"Unsafe gap: she leaves with no method in place while ‘thinking about it’ — precisely how unintended pregnancies happen." }
      ]}
  ],
  modelNote:"The model path: validate autonomy → structured counselling (1 in 200 failure, ectopic risk) → LARC comparison and vasectomy facts → honest permanence/regret discussion → unpressured close with interim contraception and written information."
},
{
  id:"sim-misc", title:"Missed miscarriage — breaking the news and discussing options",
  sub:"Mrs Fatima Noor, 32 · Early pregnancy unit",
  intro:"Fatima's 11-week scan shows a pregnancy of 24 mm crown–rump length with no heartbeat — a missed miscarriage. She had no symptoms and came alone.",
  steps:[
    { says:"She is looking at the dark scan screen. “Why has the sonographer gone quiet? Is something wrong?”",
      context:"You have been called in to speak to her. The diagnosis is confirmed.",
      choices:[
        { t:"“The pregnancy hasn't developed properly, I'm afraid — these things happen. The doctor will discuss removing it.”", pts:0, fb:"Cold, euphemistic and factually sloppy. She deserves clear, kind language: her baby has died. ‘Removing it’ is not acceptable phrasing." },
        { t:"Sit down, introduce yourself, and say gently: “I'm very sorry, I have sad news. The scan shows your baby's heart has stopped beating. Your baby has died.” Then stop and give her time.", pts:2, fb:"Model delivery: warning, clear unambiguous words, then silence and space for emotion — the core of breaking bad news well." },
        { t:"“Let's wait for your husband to get here before we discuss the scan.”", pts:1, fb:"She is asking you directly now; withholding the result is cruel. Offer to call her husband to join, but answer her question." }
      ]},
    { says:"Through tears: “But I still feel pregnant. My sickness only stopped last week. How can the baby be dead? Are you sure?”",
      context:"She is questioning the diagnosis.",
      choices:[
        { t:"Explain that hormone levels fall slowly, so pregnancy symptoms can persist; explain the scan criteria are definitive (a baby measuring over 7 mm with no heartbeat), and offer a second sonographer's confirmation and to show her the scan if she wishes.", pts:2, fb:"Excellent — validates her experience, explains the physiology, states the NICE diagnostic criteria, and offers verification, which rebuilds trust." },
        { t:"“The scan doesn't lie. You'll need to accept it so we can plan.”", pts:0, fb:"Brutal and counterproductive. Doubt is a normal grief reaction, not defiance." },
        { t:"“We could repeat the scan in a week just to be extra sure.”", pts:1, fb:"Kind thought, but with CRL 24 mm and no heartbeat the criteria are already met; an unnecessary week of limbo prolongs distress. A same-day second opinion is the right offer." }
      ]},
    { says:"“What happens now? Do I have to have an operation?”",
      context:"Move to management options when she is ready.",
      choices:[
        { t:"“Most women just have the surgery — it's quickest. I'll book you in.”", pts:0, fb:"Directive and incomplete. NICE NG126 requires all three options — expectant, medical and surgical — to be offered and discussed for informed choice." },
        { t:"Explain there are three options and she can choose: wait for it to pass naturally over 7–14 days, take tablets (mifepristone then misoprostol) to bring it on, or a short operation to remove the pregnancy tissue — and outline what each involves.", pts:2, fb:"Correct: all three NG126 options, neutrally presented, with the choice genuinely hers." },
        { t:"Describe only medical management, since that is what your unit usually recommends.", pts:1, fb:"Incomplete consent. Unit habit is not a substitute for offering the full range of options." }
      ]},
    { says:"“I think I'd rather take the tablets and be at home. But what if something goes wrong?”",
      context:"She is choosing medical management. Safety-net her.",
      choices:[
        { t:"Explain what to expect (pain like strong period cramps, heavy bleeding with clots for some hours), give painkillers and anti-sickness medicine, a 24-hour contact number, clear return warnings (soaking pads rapidly, severe pain, fever, feeling faint or unwell), and a pregnancy test to do in 3 weeks to confirm it is complete.", pts:2, fb:"Complete safety-netting: expectations, analgesia, 24-hour access, red flags, and the 3-week urine pregnancy test required by NG126." },
        { t:"“Nothing usually goes wrong — just take paracetamol and rest.”", pts:0, fb:"Inadequate. Medical management at home without red-flag advice and a contact route is a safety failure." },
        { t:"Give her the tablets and a leaflet, and tell her to see her GP if she has problems.", pts:1, fb:"A leaflet helps, but she needs the red flags explained verbally, a 24-hour number (GPs are not a 24-hour route), and the 3-week test arranged." }
      ]},
    { says:"“One more thing… was it something I did? I had a glass of wine before I knew I was pregnant.”",
      context:"Close the consultation.",
      choices:[
        { t:"Reassure her clearly: early miscarriage is common (about 1 in 5 pregnancies) and is usually due to a chromosome problem in the baby from conception — not caused by a glass of wine, work, exercise or anything she did; offer written information and support contacts such as the Miscarriage Association.", pts:2, fb:"Model close — addresses guilt with accurate, compassionate information and signposts support." },
        { t:"“We'll never know, so try not to dwell on it.”", pts:1, fb:"Not false, but it leaves her guilt unanswered when good evidence-based reassurance exists." },
        { t:"“Alcohol isn't great in pregnancy, but it's done now.”", pts:0, fb:"Implies blame for a loss that was not her fault. This kind of comment is remembered for years." }
      ]}
  ],
  modelNote:"The model path: clear, kind delivery of the news → explain persistent symptoms and diagnostic certainty → offer all three NG126 options → full safety-netting for home medical management → dismantle self-blame and signpost support."
},
{
  id:"sim-ctg", title:"The anxious mother and the abnormal CTG — communicating under pressure",
  sub:"Mrs Hannah Wright, 24 · Labour ward, 7 cm dilated",
  intro:"Hannah's CTG is pathological (raised baseline, reduced variability, recurrent late decelerations) despite stopping oxytocin and repositioning. You are recommending a category 1 caesarean section.",
  steps:[
    { says:"Hannah is frightened; the room has filled with people. “What's happening? Why is everyone rushing?”",
      context:"You have about a minute to communicate before transfer to theatre.",
      choices:[
        { t:"Say nothing and focus on the transfer — there is no time to talk.", pts:0, fb:"Unsafe communication. Even in a category 1 emergency, a frightened woman who does not understand what is happening cannot meaningfully consent, and silence terrifies." },
        { t:"Pause at the bedside, use her name, and say: “Hannah, your baby's heart tracing is showing us your baby is not coping with labour. I recommend we deliver your baby now by caesarean. I'll explain everything as we go — you are safe and we are looking after you both.”", pts:2, fb:"Model emergency communication: her name, the problem in plain language, the plan, reassurance, and a promise of ongoing explanation — all in seconds." },
        { t:"“The CTG is pathological with late decelerations and reduced variability, so we're doing a category one section.”", pts:1, fb:"Accurate but jargon-laden. She hears none of it. Translate: ‘your baby is not coping’." }
      ]},
    { says:"“A caesarean? I really didn't want one. Can't we just wait and see if the tracing gets better?”",
      context:"Conservative measures have already failed. Answer her.",
      choices:[
        { t:"“We don't have time to discuss it — we need to go now.”", pts:0, fb:"She has capacity and is asking a reasonable question. Emergency consent still requires explanation and agreement; overriding her without discussion risks both trust and legality." },
        { t:"“I understand — this wasn't your plan. We've already tried turning you, stopping the drip and giving fluids, and the tracing hasn't recovered. Waiting risks your baby being harmed by lack of oxygen. That's why I recommend we go now — but it is your decision, and I'll support you.”", pts:2, fb:"Excellent: validates her birth plan, summarises what has been tried, states the risk of delay honestly, recommends clearly, and respects her autonomy." },
        { t:"“If you refuse, you'll have to sign a form and the baby could be brain-damaged — it's your responsibility.”", pts:0, fb:"Coercive and threatening. Consent obtained by frightening a labouring woman is neither ethical nor valid." }
      ]},
    { says:"“Okay… okay, do it. But I'm terrified of being put to sleep.”",
      context:"She has consented. The anaesthetist is present.",
      choices:[
        { t:"Reassure her and hand over to the anaesthetist to explain: a spinal anaesthetic is usually possible (she can be awake and her partner present); general anaesthetic is used only if a spinal is not possible or there is no time — and either way she will feel no pain.", pts:2, fb:"Correct — spinal is first choice even for most category 1 sections; introduce the anaesthetist as the expert and answer the actual fear." },
        { t:"“You'll definitely be asleep, it's quicker.”", pts:0, fb:"Not necessarily true and dismisses her fear. GA is a fallback, not the default plan to announce." },
        { t:"“Don't worry about that now — sign the form.”", pts:1, fb:"The consent form matters, but her stated fear deserves a 20-second answer before signatures." }
      ]},
    { says:"Her partner catches your arm in the corridor: “Will the baby be all right? Tell me straight.”",
      context:"The baby has not yet been delivered. Be honest.",
      choices:[
        { t:"“The baby will be fine, don't worry.”", pts:0, fb:"A promise you cannot keep. If the baby is born compromised, this false guarantee destroys trust and features in complaints." },
        { t:"“Straight answer: your baby has been short of oxygen during labour, which is why we're acting fast. The children's team will be in theatre to look after the baby straight away, and I will update you both as soon as the baby is born. I can't promise the outcome, but everything that can be done is being done.”", pts:2, fb:"Honest, specific and humane: the risk, the plan, the neonatal team, and no false promises." },
        { t:"“I can't discuss that with you — only with Hannah.”", pts:0, fb:"Wrong. He is her chosen companion and clearly has her support; excluding him is neither required nor kind. (Confidential details are another matter — this is not one.)" }
      ]}
  ],
  modelNote:"The model path: communicate even at speed → justify the recommendation with what has already been tried, while respecting autonomy → address the anaesthetic fear accurately → honest, promise-free update to the partner."
},
{
  id:"sim-contra", title:"Contraception after a migraine history — the unsafe prescription",
  sub:"Miss Zara Ahmed, 22 · GP surgery",
  intro:"Zara attends asking to restart the combined oral contraceptive pill, which suited her well two years ago. She mentions, in passing, ‘the odd migraine’.",
  steps:[
    { says:"“Can I just go back on the combined pill? It worked fine for me before, and my skin was better on it.”",
      context:"Before prescribing, what do you need?",
      choices:[
        { t:"“Of course — I'll reissue it. Your blood pressure was fine last time.”", pts:0, fb:"Unsafe prescribing. ‘The odd migraine’ is an unexamined red flag: migraine with aura makes combined hormonal contraception UKMEC category 4 — an unacceptable health risk (stroke). Never reissue without a fresh history." },
        { t:"Ask her to describe the migraines in detail: does she get warning signs first — flashing lights, zigzag lines, numbness or speech disturbance — before the headache?", pts:2, fb:"Exactly right. The single discriminating question is aura. Migraine with aura = CHC category 4; without aura = category 2 (benefits generally outweigh risks)." },
        { t:"Take her blood pressure and weight, then prescribe if both are normal.", pts:1, fb:"BP and BMI are part of safe CHC prescribing, but they do not answer the migraine question — the dangerous omission remains." }
      ]},
    { says:"“Yes, actually — I get zigzag lines in one eye for about twenty minutes, then the headache hits. That's normal for migraine, isn't it?”",
      context:"She has described classic visual aura. Respond.",
      choices:[
        { t:"Explain that this is migraine with aura, and with aura the combined pill is not safe for her because it raises the risk of stroke; the good news is there are equally effective methods that are safe, and you will go through them together.", pts:2, fb:"Model answer: names the diagnosis, states the UKMEC 4 position and the reason (ischaemic stroke risk), and immediately pivots to safe alternatives rather than leaving her with a bare refusal." },
        { t:"“That's aura — but since you're young and don't smoke, the pill is probably still fine.”", pts:0, fb:"Dangerous. UKMEC category 4 means the risk is unacceptable; youth does not neutralise it. This prescription could cause a stroke." },
        { t:"“You can't have any hormonal contraception at all, then.”", pts:0, fb:"Incorrect over-restriction. Progestogen-only methods (implant, injection, POP) and the hormonal coil are category 1–2 with migraine with aura; the copper coil is hormone-free. She has plenty of safe options." }
      ]},
    { says:"“Okay, no pill. I definitely don't want to get pregnant — what's the most effective thing I can actually have?”",
      context:"Discuss alternatives, prioritising effectiveness as she requests.",
      choices:[
        { t:"Recommend the contraceptive implant or a coil (hormonal or copper): all are over 99% effective, safe with migraine with aura, and ‘fit and forget’; explain the main trade-offs (irregular bleeding with the implant, heavier periods with the copper coil, lighter periods with the hormonal coil).", pts:2, fb:"Correct: LARC first for someone prioritising effectiveness, all UKMEC-safe in migraine with aura, with honest trade-offs." },
        { t:"Offer the progestogen-only pill, since it is ‘the pill but safer’.", pts:1, fb:"Safe with aura (category 1), but the POP is user-dependent with typical-use failures — she asked for the most effective method, so LARC should lead the discussion." },
        { t:"Suggest condoms alone, as they have no hormones and no risks.", pts:0, fb:"Fails her stated priority: condoms alone have a typical-use failure rate of about 13 in 100 women per year. Safe, but not ‘the most effective thing’." }
      ]},
    { says:"“The implant sounds good. One thing — I'm on carbamazepine for epilepsy. Does that matter?”",
      context:"A new, crucial piece of information.",
      choices:[
        { t:"“No, that won't affect the implant.”", pts:0, fb:"Wrong and unsafe. Carbamazepine is an enzyme-inducing drug that reduces implant (and POP/CHC) effectiveness — UKMEC category 3 for the implant. Missing this could cause an unintended pregnancy." },
        { t:"Explain it matters a lot: carbamazepine speeds up breakdown of the implant's hormone and makes it unreliable; the methods unaffected are the copper coil, the hormonal coil and the injection — so one of those would be the safe, effective choice, and you'll liaise with her epilepsy team.", pts:2, fb:"Excellent catch and correct pharmacology: enzyme inducers do not reduce the effectiveness of the IUD, LNG-IUS or depot injection. Also flag the epilepsy-team liaison (folate, drug interactions)." },
        { t:"“Just use condoms as well as the implant and you'll be fine.”", pts:1, fb:"Doubling up reduces risk but papers over a category-3 interaction when unaffected, equally effective methods exist. Offer the better option first." }
      ]}
  ],
  modelNote:"The model path: never reissue CHC without a fresh history → identify aura (UKMEC 4, stroke risk) → offer safe LARC alternatives → spot the enzyme-inducer interaction and switch to an unaffected method."
}
];

/* ================= EXPANSION: SIMULATOR SCENARIOS 6–11 ================= */
SIMS.push(
{
  id:"sim-sepsis", title:"Sepsis in labour — the first hour",
  sub:"Mrs Tanya Reid, 28 · Labour ward, waters broken 18 hours",
  intro:"Tanya is shivering, temperature 38.9 °C, pulse 128, lactate 3.2 mmol/L. The CTG shows fetal tachycardia. She looks frightened.",
  steps:[
    { says:"“I feel absolutely terrible — shivering and burning at the same time. Is this just labour?”",
      context:"Her observations are in front of you. What do you do first?",
      choices:[
        { t:"Reassure her it is probably a urine infection, give paracetamol, and review in an hour.", pts:0, fb:"Unsafe. Fever, tachycardia, tachypnoea and lactate 3.2 after prolonged rupture of membranes is sepsis — the bundle must start now, not in an hour." },
        { t:"Tell her plainly she has a serious infection (sepsis), call for senior help, and start the sepsis six: oxygen, blood cultures and lactate, IV antibiotics, fluids, urine output and continuous observations.", pts:2, fb:"Correct — recognition, honest communication, escalation and the sepsis six within one hour (GTG 64) is the complete first move." },
        { t:"Start IV fluids and take blood cultures, then wait for the registrar before deciding on antibiotics.", pts:1, fb:"Partly right, but antibiotics are time-critical — they should not wait for a second opinion when sepsis is this clear." }
      ]},
    { says:"“Is my baby infected too? His heartbeat sounds so fast on the monitor.”",
      context:"Answer her question and set the fetal plan.",
      choices:[
        { t:"“Babies’ heart rates vary — don’t watch the monitor.”", pts:0, fb:"Dismissive and wrong. Fetal tachycardia here mirrors maternal sepsis and matters." },
        { t:"Explain his fast heartbeat reflects her fever and infection; the antibiotics treat him too, the neonatal team will assess him at birth, and if the womb is infected, delivering him is part of the treatment.", pts:2, fb:"Complete: mechanism, shared treatment, neonatal involvement and delivery as source control." },
        { t:"“He may be — the baby team will check him after he’s born.”", pts:1, fb:"True but incomplete: you missed the chance to explain why his heart rate is fast and that delivery may be part of her treatment." }
      ]},
    { says:"Her partner: “She’s getting worse, not better — she’s drowsy now. What are you actually doing about it?”",
      context:"Her lactate on repeat is 4.1 mmol/L. She is hypotensive despite fluids.",
      choices:[
        { t:"“Sepsis takes time — the antibiotics need a few hours to work. We’ll recheck at the next round.”", pts:0, fb:"Dangerous. A lactate of 4 or more, or hypotension despite fluids, needs escalation and critical care now, not patience." },
        { t:"Escalate immediately: consultant, anaesthetist and critical care; HDU-level care; continue resuscitation, reassess the source and expedite delivery planning.", pts:2, fb:"Correct. Rising lactate ≥4 mmol/L defines severe sepsis/septic shock physiology — critical care involvement is mandatory (GTG 64)." },
        { t:"Give another litre of fluid quickly and repeat the lactate in an hour.", pts:1, fb:"Fluids alone without escalation miss the point — she is deteriorating despite them." }
      ]},
    { says:"“Will I be okay? I’ve read about sepsis killing new mothers.”",
      context:"She is now in HDU with the full team involved. Close honestly.",
      choices:[
        { t:"“You’ll be fine — you’re young and fit.”", pts:0, fb:"A promise you cannot make in septic shock. False reassurance destroys trust if she deteriorates." },
        { t:"Be honest: sepsis can be life-threatening, which is why the full team is here and treatment started within the hour; you are tracking her response with observations and lactate, and you will keep them both updated.", pts:2, fb:"Honest, specific and humane — the risk named, the response described, no false guarantees." },
        { t:"“Let’s not talk about that now — concentrate on the baby.”", pts:1, fb:"She asked a direct question about her own life. Deflection is not kindness." }
      ]}
  ],
  modelNote:"The model path: recognise sepsis and start the sepsis six within the hour → explain fetal tachycardia and delivery as source control → escalate on lactate ≥4/septic shock to critical care → honest, promise-free communication."
},
{
  id:"sim-mtx", title:"Stable ectopic pregnancy — methotrexate counselling",
  sub:"Miss Laura Green, 27 · Early pregnancy unit, pain-free",
  intro:"Laura has an unruptured right tubal ectopic pregnancy: mass 28 mm, no fetal heartbeat, hCG 1,200 IU/L, haemodynamically stable and pain-free. She can attend follow-up reliably.",
  steps:[
    { says:"“You said the pregnancy is in my tube. But I feel completely fine — why can’t I just go home and let nature take its course?”",
      context:"Explain why treatment is needed despite her feeling well.",
      choices:[
        { t:"“You’re right — if you feel well, we can just watch it.”", pts:0, fb:"Unsafe. An ectopic can rupture without warning even from a low hCG; ‘feeling fine’ is not a management plan." },
        { t:"Explain that ectopics can rupture unpredictably and bleed internally, which is why a confirmed ectopic needs active treatment or very structured follow-up — feeling well today doesn’t predict tomorrow.", pts:2, fb:"Correct rationale: rupture risk is the reason asymptomatic ectopics are treated, not watched casually." },
        { t:"“Because hospital policy says every ectopic gets treated.”", pts:1, fb:"True-ish, but policy without reasoning is poor counselling — she deserves the actual risk explained." }
      ]},
    { says:"“What are my options, then? I’d really rather avoid surgery if I can.”",
      context:"She meets the standard methotrexate criteria. Set out the choices.",
      choices:[
        { t:"Offer methotrexate as first-line for her situation (stable, unruptured, mass under 35 mm, no heartbeat, hCG under 1,500, able to attend follow-up), and explain surgery remains an alternative she can choose.", pts:2, fb:"Correct — she meets all the classic NICE/GTG methotrexate criteria, and choice still matters: surgery must be offered as an option, not hidden." },
        { t:"“Surgery is the gold standard — let’s book your laparoscopy.”", pts:0, fb:"Ignores her stated preference and the guideline position: methotrexate is first-line when criteria are met." },
        { t:"“Methotrexate — it’s a simple injection and then you’re done.”", pts:1, fb:"Right drug, wrong framing: ‘simple and done’ omits the follow-up burden, side effects and failure rate she must consent to." }
      ]},
    { says:"“What does the methotrexate actually involve? And what if it doesn’t work?”",
      context:"Consent her properly for medical management.",
      choices:[
        { t:"Explain: a single injection (sometimes a second dose), blood hCG checks on days 4 and 7 then weekly until negative, abdominal pain is common in the first days, avoid alcohol, folic acid and intercourse during treatment, and if levels don’t fall by the required amount or she ruptures, surgery follows.", pts:2, fb:"Complete consent: the day 4/7 hCG protocol, expected pain, lifestyle restrictions, and the surgical escape route." },
        { t:"“One injection, blood tests for a couple of weeks, and it works in most women.”", pts:1, fb:"Broadly right but too vague for consent — the day 4 and 7 checks and the ≥15% fall rule are the details that matter." },
        { t:"“It dissolves the pregnancy over a few days with no side effects worth mentioning.”", pts:0, fb:"Misleading. Pain, a prolonged follow-up, possible second dose and possible surgery are all ‘worth mentioning’ — that is the consent." }
      ]},
    { says:"“One more thing — when can I try for a baby again? And will this happen again?”",
      context:"Close the consultation.",
      choices:[
        { t:"Advise waiting 3 months after methotrexate before conceiving (folate effects), self-referral to an early pregnancy assessment service in future pregnancies, and honest recurrence counselling: the risk of another ectopic is increased.", pts:2, fb:"Correct on all three: the 3-month wait after methotrexate, early pregnancy assessment next time, and honest recurrence risk." },
        { t:"“As soon as the hCG is negative you can try again.”", pts:0, fb:"Wrong and unsafe — methotrexate is a folate antagonist; guidance is to wait 3 months before conceiving." },
        { t:"“Give it six months to be safe, and book a scan when you’re pregnant.”", pts:1, fb:"Safe direction but imprecise: the methotrexate wait is 3 months, and early pregnancy assessment self-referral should be specified." }
      ]}
  ],
  modelNote:"The model path: explain why a well woman still needs treatment → offer methotrexate as first-line when criteria are met (with surgery as her alternative) → consent fully (day 4/7 hCG, pain, restrictions, surgical escape) → 3-month wait before conceiving and a 6-week scan next time."
},
{
  id:"sim-dv", title:"The bruise she can’t explain — domestic abuse enquiry",
  sub:"Mrs Amara Diallo, 28 · Antenatal clinic, 22 weeks — alone for the first time",
  intro:"Amara’s partner usually answers every question for her. Today he is parking the car. There is fading bruising on her upper arm.",
  steps:[
    { says:"She is quiet and watches the door. “He’ll be back in a minute. We’re fine — everything’s fine.”",
      context:"You have perhaps two minutes alone with her. Open the conversation.",
      choices:[
        { t:"Use the time for routine observations only — it would be wrong to pry.", pts:0, fb:"A missed opportunity. Routine enquiry about domestic abuse in pregnancy is recommended practice — and she may not be alone again." },
        { t:"Frame it as routine: “We ask everyone in this clinic — because pregnancy can be a time when things get harder at home — is everything all right? Has anyone hurt you or made you feel frightened?”", pts:2, fb:"Model opening: universal framing removes stigma, and the question is direct enough to answer honestly." },
        { t:"Point at the bruise: “Did he do that to you?”", pts:1, fb:"Direct, but accusatory and it names a conclusion she hasn’t offered — she may shut down. Frame first, then ask." }
      ]},
    { says:"(Long pause) “…He doesn’t hit me, exactly. He grabbed my arm. It was my fault — I’d been nagging him about money.”",
      context:"A partial disclosure, with self-blame. Respond.",
      choices:[
        { t:"“If he only grabbed you once, perhaps it was a one-off — couples argue.”", pts:0, fb:"Minimising colludes with the abuse narrative and closes the door she just opened." },
        { t:"Believe and validate: “Thank you for telling me. It is not your fault — no one deserves to be hurt or frightened, and nagging never justifies it. Can you tell me a bit more about what happens when he ‘loses it’?”", pts:2, fb:"Belief, blame removal and a gentle open follow-up — the response that keeps disclosures coming." },
        { t:"Immediately phone the safeguarding team and tell her a referral is being made about her partner.", pts:1, fb:"Safeguarding involvement may be right — but doing it over her head, instantly, without explanation or consent discussion, can endanger her and destroy trust." }
      ]},
    { says:"“If I tell you more, will you have to tell him? Or the police? He’d go mad if he knew I’d spoken to anyone.”",
      context:"Answer the confidentiality question accurately.",
      choices:[
        { t:"“Everything you say stays between us — I promise, no one will know.”", pts:0, fb:"A promise you may have to break. Safeguarding duties have limits (risk to her, children, or others) — promising absolutes is dishonest and dangerous." },
        { t:"Explain honestly: what she says is confidential within the care team and you would never tell her partner; the limit is serious risk — if you feared for her life or a child’s safety you might need to share information to protect them, and you would tell her first and involve her in every step.", pts:2, fb:"Accurate and trust-preserving: partner never informed, limits named honestly, her involvement promised." },
        { t:"“I’m afraid everything gets documented and shared — that’s the system.”", pts:1, fb:"Overstates it into a deterrent. Routine documentation within the care team is different from broadcasting — nuance matters here." }
      ]},
    { says:"The door handle turns — her partner is back. She whispers: “Please — not now. Act normal.”",
      context:"Close safely in the seconds you have.",
      choices:[
        { t:"Quickly agree, give her the clinic card with a discreet note of the safe contact route you discussed, and arrange her next appointment in a way that creates another alone opportunity — then greet her partner normally.", pts:2, fb:"Safe close: no confrontation, a discreet contact route, and a planned next opportunity. Her safety outranks your wish to ‘do more’ today." },
        { t:"Tell the partner you need Amara alone for an examination and continue the conversation now.", pts:0, fb:"Risky improvisation — a sudden exclusion after he returns can itself trigger suspicion and retaliation at home." },
        { t:"End the topic and say nothing further, making a note to ask again at some future visit.", pts:1, fb:"Safe in the moment, but without a discreet contact route or a planned follow-up, ‘some future visit’ may never be alone again." }
      ]}
  ],
  modelNote:"The model path: routine, universal framing while she is alone → believe, validate and remove blame → honest confidentiality with its limits (partner never told) → a safe close with a discreet contact route and a planned next opportunity."
},
{
  id:"sim-complaint", title:"The complaint meeting — ‘no one explained anything’",
  sub:"Mrs Laura Bennett, 32 · Six weeks after an emergency caesarean under general anaesthetic",
  intro:"Laura has complained in writing: during her emergency caesarean she felt ‘things were done to me without explanation’. You were the consultant that night. She sits down with her letter in her hand.",
  steps:[
    { says:"“I woke up and my baby was already born. Nobody has ever explained that night to me. I missed my own daughter’s birth.”",
      context:"Open the meeting.",
      choices:[
        { t:"“The baby’s heart rate dropped dangerously — the team had no choice, and the outcome was a healthy baby. That’s what matters.”", pts:0, fb:"Clinically true, humanly disastrous as an opener. She has told you what matters to her — being uninformed and missing the birth — and you have talked over it." },
        { t:"Thank her for coming, let her finish, and apologise for her experience: “I’m sorry you were left frightened and uninformed — whatever the clinical reasons, that should not have happened. Tell me the whole story as you remember it.”", pts:2, fb:"Model opening: listening first, a sincere apology for her experience (not an admission of negligence), and an invitation to be heard fully." },
        { t:"Open her notes and walk through the timeline of the night chronologically.", pts:1, fb:"The timeline matters — but later. Facts before feelings is the classic complaints-meeting error." }
      ]},
    { says:"“Why did I have to be put to sleep? Everyone since has just said ‘it was an emergency’. That’s not an explanation.”",
      context:"Now give the explanation — from the records.",
      choices:[
        { t:"Explain from the notes: the instrumental birth was attempted for fetal compromise, abandoned when it failed, and a general anaesthetic was chosen because the baby needed delivery faster than a spinal could safely be sited — then check what else she wants to know.", pts:2, fb:"A real explanation: what was tried, why it changed, and why GA specifically — the detail her letter actually asked for." },
        { t:"“A spinal would have taken too long — that’s standard in a category 1.”", pts:1, fb:"Accurate but skeletal. She asked why, in her case — category labels are not an explanation to a layperson." },
        { t:"“The anaesthetist made that call — I can ask them to write to you.”", pts:0, fb:"Passing the question sideways. You were the consultant that night; ownership is the point of the meeting." }
      ]},
    { says:"“I don’t want this happening to the next woman. What will actually change — not ‘lessons will be learned’. Specifically.”",
      context:"Agree concrete actions and next steps.",
      choices:[
        { t:"Name specifics: a communication checklist for emergency theatre transfers (a named person explains each step to the woman), this case discussed at the departmental governance meeting, a written response to her letter within the agreed timescale, and her named contact.", pts:2, fb:"Concrete changes, a governance route, a written response with a timescale, and a named contact — exactly what ‘specifically’ demands." },
        { t:"“I’ll raise it at our next team meeting and we’ll reflect on it.”", pts:1, fb:"Well-meant but vaporous — precisely the ‘lessons will be learned’ she has just rejected." },
        { t:"“Honestly, in a true emergency there may not always be time to explain — that’s the reality of obstetrics.”", pts:0, fb:"Defensive realism that confirms her worst belief about the department. Even in emergencies, a running commentary is possible — the simulator scenario on CTG communication makes exactly this point." }
      ]},
    { says:"“Thank you for actually listening. Will I get all of this in writing?”",
      context:"Close the meeting properly.",
      choices:[
        { t:"Confirm: a written summary of this meeting and the formal response to her complaint will be sent within the agreed timescale, the meeting is documented factually in her notes, and she has your named contact for anything further.", pts:2, fb:"Written follow-up, factual documentation and a named contact — the close that prevents a second complaint." },
        { t:"“It’s all in your notes if you ever want to request them.”", pts:1, fb:"Technically true, practically unhelpful — she asked for a proactive written response, which the complaints process provides." },
        { t:"“I think we’ve covered everything verbally — a letter would just repeat it.”", pts:0, fb:"Verbal-only closure is how complaint meetings generate second complaints. The written response is not optional garnish." }
      ]}
  ],
  modelNote:"The model path: listen first and apologise for her experience → explain the timeline and the GA decision from the records → agree specific changes, governance review and a written response with timescales → close with documentation and a named contact."
},
{
  id:"sim-vbac2", title:"‘My mother says the scar will burst’ — VBAC counselling",
  sub:"Mrs Ingrid Johansson, 31 · Antenatal clinic, 28 weeks, one previous caesarean",
  intro:"Ingrid reached 8 cm in her first labour before an emergency caesarean for failure to progress. She leans towards trying for a vaginal birth but is being heavily lobbied at home.",
  steps:[
    { says:"“I’d like to try naturally — but my mum is terrified the scar will burst. She rings me about it every night. What are the actual numbers?”",
      context:"Give her the figures she can take home.",
      choices:[
        { t:"“Scar rupture is very rare — your mum is worrying over almost nothing.”", pts:0, fb:"Wrong in tone and fact. Rupture is uncommon but real (~0.5%) and catastrophic when it happens; dismissing it leaves her defenceless at home." },
        { t:"Give the pair of numbers: about 72–75 in 100 women planning VBAC after one caesarean succeed, and scar rupture happens in about 1 in 200 (roughly 0.5%) planned VBAC labours — serious when it happens, which is why VBAC labour is in a consultant unit with continuous monitoring.", pts:2, fb:"Both headline GTG 45 numbers, accurately framed, with the safety system that accompanies the risk." },
        { t:"“Most women succeed at VBAC. The rupture risk is under one per cent.”", pts:1, fb:"Directionally right but vague — she asked for actual numbers to take home to a frightened grandmother." }
      ]},
    { says:"“And what about the other option? Mum says a planned caesarean is ‘the safe choice’. Is it?”",
      context:"Present the repeat caesarean side honestly.",
      choices:[
        { t:"“It is the safer option for the baby, yes — that’s why most grandmothers favour it.”", pts:0, fb:"One-sided. Planned caesarean avoids rupture risk but adds surgical risks and, crucially, escalating risks in every future pregnancy (praevia, accreta) — she plans more children." },
        { t:"Explain it is a different risk profile, not a risk-free one: planned surgery avoids labour rupture risk but brings bleeding, infection, injury, slower recovery — and each caesarean raises the chance of placenta praevia and accreta in future pregnancies.", pts:2, fb:"The balanced Montgomery picture: different risks, not safe-versus-risky — including the future-pregnancy consequences families never hear about." },
        { t:"“Both options have risks — it’s swings and roundabouts, really.”", pts:1, fb:"True but content-free. She needs the actual risks enumerated to weigh them." }
      ]},
    { says:"“If I do try, how would labour be managed? I don’t want to feel like a ticking time bomb on a monitor.”",
      context:"Describe the VBAC labour plan.",
      choices:[
        { t:"Describe: consultant-led unit, continuous electronic fetal monitoring, IV access and blood grouped and saved, low threshold for senior review or theatre — framed as a safety net, not a countdown.", pts:2, fb:"The GTG 45 intrapartum package, framed the way she needs to hear it: surveillance as reassurance, not suspicion." },
        { t:"“Much like a normal labour, just with a monitor on throughout.”", pts:1, fb:"Understates it — the unit, IV access and low escalation threshold are the substance of the plan." },
        { t:"“You’d be induced at 40 weeks to keep things controlled.”", pts:0, fb:"Wrong emphasis — induction in VBAC raises rupture risk and is a consultant-led decision, not a routine ‘control’ measure." }
      ]},
    { says:"“Okay. I’m going to try. But please write it all down — Mum needs to read it, not just hear it from me.”",
      context:"Close the consultation.",
      choices:[
        { t:"Document the discussion and plan in her notes, give the RCOG patient leaflet on birth after previous caesarean, and agree to confirm the decision again later in pregnancy — it remains hers to revisit.", pts:2, fb:"Documentation, written information for the family audience she actually has, and the decision explicitly left open for review." },
        { t:"“I’ll note ‘VBAC agreed’ in the plan.”", pts:1, fb:"The decision is recorded but the reasoning and the family communication — the actual problems in this consultation — are unaddressed." },
        { t:"“Tell your mum the doctors know best — that should settle it.”", pts:0, fb:"Authority as a substitute for information. It settles nothing and isn’t true to shared decision-making." }
      ]}
  ],
  modelNote:"The model path: quote both GTG 45 numbers (success ~72–75%, rupture ~0.5%) → present repeat caesarean as a different risk profile including future pregnancies → describe the monitored consultant-unit labour plan → document, give written information, and leave the decision open for review."
},
{
  id:"sim-teen", title:"‘Don’t tell my mum’ — contraception at 15",
  sub:"Miss Tia Reynolds, 15 · GP surgery, alone",
  intro:"Tia is asking for the contraceptive pill. Her boyfriend is 17. She is frightened of her mother finding out.",
  steps:[
    { says:"“I need the pill. Please don’t tell my mum — she’d literally kill me. You’re not allowed to tell her, are you?”",
      context:"Set the confidentiality frame before she discloses more.",
      choices:[
        { t:"“I promise — everything you say here stays between us.”", pts:0, fb:"A promise you cannot lawfully keep. If she discloses serious risk, you may have to share — promising absolutes now means breaking trust later." },
        { t:"Explain the frame first: “What you tell me is confidential — I won’t tell your mum. The only exception is if I’m seriously worried about your safety; then I might need to share information to protect you, and I would tell you first.”", pts:2, fb:"The correct frame: confidentiality with honest limits, stated before disclosure — the foundation of the whole consultation." },
        { t:"“I can’t prescribe anything without a parent knowing, I’m afraid.”", pts:0, fb:"Wrong. A Fraser-competent young person can be prescribed contraception confidentially — refusing drives her to unprotected sex or a friend’s pills." }
      ]},
    { says:"“My boyfriend’s 17. Is that illegal? Are you going to report us?”",
      context:"Assess competence and safeguarding while answering her question.",
      choices:[
        { t:"Answer and explore together: sex under 16 is technically unlawful but the focus here is her safety, not prosecution; then ask the safeguarding questions — does she feel pressured, are there gifts, alcohol, secrecy, or anyone else involved?", pts:2, fb:"Accurate reassurance plus the essential exploitation screen — an age gap alone isn’t abuse, but you must look." },
        { t:"“That’s a police matter, not mine — let’s just sort the pill.”", pts:0, fb:"Abdication. Safeguarding assessment is precisely your matter in this consultation." },
        { t:"“At 15 with a 17-year-old, I have to make a safeguarding referral today.”", pts:1, fb:"Over-reaction without assessment: referral decisions follow the safeguarding picture, not an automatic age-gap rule — and a reflex referral may end her engagement with services." }
      ]},
    { says:"“I do want it. I’m not stupid — I know what the pill does and I know I’ll keep seeing him whatever anyone says. I just don’t want to get pregnant.”",
      context:"She is demonstrating several Fraser criteria in one sentence. Complete the assessment and plan.",
      choices:[
        { t:"Complete and document the Fraser assessment (understanding, encouraged to involve a parent, consequences understood, likely to continue regardless, contraception in her best interests), then provide care: pregnancy test, STI screen, condoms, and discuss the implant — nothing to remember daily and nothing to find at home.", pts:2, fb:"Full house: documented Fraser competence plus genuinely suitable care — LARC fits her real-life circumstances better than daily pills." },
        { t:"Prescribe the combined pill today with a leaflet.", pts:1, fb:"Lawful if she’s Fraser-competent — but you haven’t documented the assessment, tested for pregnancy, screened for STIs, or considered the method she can actually sustain." },
        { t:"“Come back with your mum and we’ll sort it properly.”", pts:0, fb:"She has told you she will continue regardless. Sending her away unprotected is the worst outcome on the table." }
      ]},
    { says:"“The implant sounds better, actually. But what if my mum sees the bruise from it and asks?”",
      context:"Close with practical honesty and an open door.",
      choices:[
        { t:"Be practical: a small bruise for a few days, usually on the inner upper arm and easily covered; offer to help her tell her mum — many are more understanding than feared — but confirm the choice and confidentiality remain hers; arrange fitting and follow-up she can attend safely.", pts:2, fb:"Honest practicalities, parental involvement encouraged but not coerced, and a concrete, safe plan." },
        { t:"“Just wear long sleeves for a week — she’ll never know.”", pts:1, fb:"Pragmatic, but it skips the supported-disclosure offer and any follow-up planning." },
        { t:"“If you’re that worried about the bruise, the pill is easier to hide.”", pts:0, fb:"Steering her back to the method she is least likely to use reliably, for concealment reasons — her effectiveness needs come first." }
      ]}
  ],
  modelNote:"The model path: confidentiality with honest limits, stated first → safeguarding screen within a non-alarmist answer → documented Fraser assessment plus pregnancy test, STI screen and LARC → practical close with supported disclosure offered, never forced."
}
);

/* ================= EXPANSION: SIMULATOR SCENARIOS 12–19 ================= */
SIMS.push(
{
  id:"sim-iol", title:"Counselling about induction of labour",
  sub:"Mrs Emily Carter, 30 · Antenatal clinic, 41+1 weeks, first baby",
  intro:"Emily is past her due date with an uncomplicated pregnancy. Induction of labour has been offered. She has read alarming stories online and is undecided.",
  steps:[
    { says:"“Why are you offering to induce me at all? I thought babies come when they are ready.”",
      context:"Explain the reason for the offer.",
      choices:[
        { t:"“Because after 41 weeks the hospital insists — it is policy, so there is not much choice.”", pts:0, fb:"Wrong framing. NICE NG207 recommends offering induction, not imposing it — her choice, made with the reasons explained, is the whole point of the consultation." },
        { t:"Explain that as pregnancy goes beyond 41 weeks the risk of stillbirth rises slowly, the placenta works less well, and NICE NG207 recommends offering induction at around 41 weeks to reduce that risk — while expectant waiting with extra monitoring is also an option she can choose.", pts:2, fb:"Model answer: the true rationale (rising stillbirth risk in prolonged pregnancy), the guideline recommendation, and the alternative named in the same breath." },
        { t:"“Your baby is probably getting too big now, so we should get labour started.”", pts:1, fb:"Size alone is not the indication here and guessing at it frightens her. The indication is prolonged pregnancy itself." }
      ]},
    { says:"“What would induction actually involve? Is it just a drip?”",
      context:"Describe the process step by step.",
      choices:[
        { t:"Describe the usual sequence: an examination and CTG first, a membrane sweep may be offered, then ripening of the cervix with a prostaglandin pessary or gel or a mechanical balloon, breaking the waters once the cervix opens, and an oxytocin drip only if contractions do not follow — explaining it can take a day or more.", pts:2, fb:"Complete and accurate NG207 pathway: assessment, sweep, prostaglandin or balloon ripening, amniotomy, then oxytocin if needed — with an honest timescale." },
        { t:"“Yes — you go on the drip and the baby comes the same day.”", pts:0, fb:"Misleading. The drip is usually the last step, not the first, and induction commonly takes longer than a day. False timescales are a common source of complaints." },
        { t:"“We give you a tablet and wait — that is all there is to it.”", pts:1, fb:"Part of the story only. She has not heard about examination, monitoring, possible amniotomy or the drip, so this is not informed consent." }
      ]},
    { says:"“And what are the risks? The stories I read said induction makes a caesarean much more likely and the contractions unbearable.”",
      context:"Give a balanced account of risks and pain.",
      choices:[
        { t:"“Those stories are exaggerated — induction is completely safe and no different from natural labour.”", pts:0, fb:"False reassurance. Induced contractions can be stronger and more painful, continuous monitoring is needed, and hyperstimulation, failed induction and instrumental birth are real material risks she must hear about." },
        { t:"Be balanced: contractions from the drip can come on more strongly, so the full range of pain relief including an epidural is available; the uterus can occasionally contract too much (hyperstimulation), which is why the baby is monitored continuously; induction can fail, and a caesarean may then be recommended; and overall, offering induction at 41 weeks does not increase the chance of caesarean compared with waiting.", pts:2, fb:"Balanced Montgomery-standard answer: pain, hyperstimulation, continuous monitoring, failed induction — and the reassuring evidence on caesarean rates presented honestly rather than as a scare story either way." },
        { t:"“There is a higher chance of a caesarean and of forceps, yes — that is the price of safety.”", pts:1, fb:"Partly true about instrumental birth, but presented without the comparison with expectant management and without pain relief options — a one-sided account." }
      ]},
    { says:"“I think I need a day to talk it over with my partner. Is that all right, or am I risking the baby by waiting?”",
      context:"Close the consultation safely.",
      choices:[
        { t:"Support the pause: a short delay to decide is reasonable, give the RCOG/NICE patient information on induction, explain that if she declines she will be offered increased monitoring (at least twice-weekly CTG and ultrasound assessment of liquor volume), and safety-net her to call at once for reduced movements, bleeding or leaking waters.", pts:2, fb:"Perfect close: her decision respected, written information, the NG207 expectant-monitoring offer, and clear safety-netting." },
        { t:"“If you wait, you are going against medical advice and will have to sign a form.”", pts:0, fb:"Coercive and inaccurate. Declining induction is a legitimate choice with a defined monitoring pathway, not a refusal to be documented punitively." },
        { t:"“Take as long as you like — just book in when you feel ready.”", pts:1, fb:"Kind but unsafe: no written information, no monitoring offer and no safety-netting while she waits." }
      ]}
  ],
  modelNote:"The model path: explain the prolonged-pregnancy rationale and the NG207 offer → describe the full induction sequence honestly → balanced risks (pain, hyperstimulation, failed induction) with pain-relief options → respect a pause, offer expectant monitoring and safety-net. Source: NICE NG207 Inducing labour."
},
{
  id:"sim-anomaly", title:"Breaking news of a possible fetal anomaly",
  sub:"Mrs Chloe Bennett, 27 · Fetal medicine waiting area, after the 20-week scan",
  intro:"The anomaly scan has shown findings that raise the possibility of a chromosomal condition. The sonographer has asked you to speak to Chloe and her partner. Nothing has been confirmed.",
  steps:[
    { says:"“The sonographer went very quiet and then left the room. Please just tell me — is something wrong with my baby?”",
      context:"Deliver the first explanation.",
      choices:[
        { t:"“The scan is probably fine — sonographers often double-check measurements. Try not to worry.”", pts:0, fb:"False reassurance she will discover was untrue within the hour. Honesty, paced kindly, is the standard — evasion destroys trust at the moment she needs it most." },
        { t:"Sit down, use the SPIKES approach: explain gently that the scan has shown some features that can sometimes be a sign of a chromosome condition, that this is not a diagnosis, and that the next step is a specialist fetal medicine scan and a fuller discussion of testing.", pts:2, fb:"Model delivery: warning given, plain language, uncertainty stated honestly, and a clear next step — bad news broken without either bluntness or evasion." },
        { t:"“The scan suggests Down syndrome. The fetal medicine team will explain your options, including termination.”", pts:1, fb:"Too fast and too certain: scan findings raise a possibility, they do not make the diagnosis, and raising termination before she has absorbed the news or had confirmatory testing is poor sequencing." }
      ]},
    { says:"“How can we know for sure? I need certainty, not ‘possibilities’.”",
      context:"Explain screening versus diagnostic testing.",
      choices:[
        { t:"Explain the difference: blood screening tests (including NIPT) estimate chance but cannot give a definite answer; only a diagnostic test on placental or fluid cells — CVS or amniocentesis — confirms it, and those carry a small additional risk of miscarriage of about 0.5%, which she must weigh against her need for certainty.", pts:2, fb:"Accurate and complete: screening versus diagnosis is the key distinction, and the procedure-related loss rate of about 0.5% (RCOG) is the material risk for consent." },
        { t:"“The NIPT blood test will tell us for definite — it is 99% accurate.”", pts:0, fb:"Wrong and a classic trap. NIPT is a highly accurate screening test, not a diagnostic one; a high-chance NIPT result still needs diagnostic confirmation before irreversible decisions." },
        { t:"“An amniocentesis will give a definite answer.” (Say nothing about any risk.)", pts:1, fb:"True about certainty, incomplete as consent: omitting the miscarriage risk fails the Montgomery standard." }
      ]},
    { says:"Her partner: “If it is confirmed… what choices would we actually have? Please do not judge us.”",
      context:"Discuss options non-directively.",
      choices:[
        { t:"Reassure them there is no judgement, and set out all options neutrally: continuing the pregnancy with support and a planned birth, preparing with neonatal and support organisations, or ending the pregnancy — explaining you will support whichever decision they make and that there is time to decide.", pts:2, fb:"Non-directive, complete and supportive: all lawful options named without steering, support signposted, and no artificial time pressure." },
        { t:"“Most couples in your position choose to end the pregnancy, if that helps you decide.”", pts:0, fb:"Directive steering dressed as information. What ‘most couples’ do must never be used to push a decision of this weight." },
        { t:"“Let us not talk about that until we have a definite result.”", pts:1, fb:"Understandable caution, but they asked directly and are entitled to know the landscape now; deferring everything increases their distress." }
      ]},
    { says:"“I cannot take this in. What happens next, and who can we talk to? I do not want to just go home with this.”",
      context:"Close with a concrete plan and support.",
      choices:[
        { t:"Give a written summary and the fetal medicine appointment (urgent referral, usually within a few working days), offer ARC (Antenatal Results and Choices) contact details, a named midwife contact, and a follow-up call — and check what support they have at home tonight.", pts:2, fb:"Complete close: urgent fetal medicine referral, written information, ARC support, a named contact and attention to tonight — not just the pathway." },
        { t:"“The fetal medicine team will write to you with an appointment.”", pts:1, fb:"The referral happens, but a letter-only plan leaves a distressed couple unsupported in the interval — no contacts, no written summary, no follow-up." },
        { t:"“Go home and try to rest — worrying will not change anything.”", pts:0, fb:"Dismissive. She has told you exactly what she needs — a plan and someone to talk to — and this gives her neither." }
      ]}
  ],
  modelNote:"The model path: SPIKES delivery of uncertain news → screening versus diagnostic testing explained (NIPT is not diagnostic; amniocentesis/CVS loss risk about 0.5%) → all options presented non-directively → urgent fetal medicine referral with written information and ARC support. Sources: RCOG guidance on amniocentesis and CVS; NHS Fetal Anomaly Screening Programme."
},
{
  id:"sim-cs-consent", title:"Consent for a planned caesarean section",
  sub:"Mrs Rachel Doyle, 35 · Antenatal clinic, breech presentation at 37 weeks",
  intro:"External cephalic version has been declined. Rachel has chosen a planned caesarean section and attends for consent. She says she has ‘read the form already’ and wants to ‘just sign’.",
  steps:[
    { says:"“I have read the consent form in the waiting room. Can I just sign it so we can book the date?”",
      context:"Respond to the request to skip the discussion.",
      choices:[
        { t:"“Of course — sign here and I will book you in for 39 weeks.”", pts:0, fb:"A signature is not consent. Montgomery requires a dialogue about material risks, benefits and alternatives for this woman — a form signed in a corridor would not withstand scrutiny." },
        { t:"Explain warmly that the signature is the last step, not the consent itself: you need a short conversation about what the operation involves, its material risks and benefits, and the alternatives, so her decision is properly informed — then she signs.", pts:2, fb:"Correct: consent is a process, not a form. Framing the discussion as protection for her decision, not bureaucracy, keeps rapport." },
        { t:"“Legally I have to read you the whole risk list — bear with me.” Then read the form aloud word for word.", pts:1, fb:"Information is delivered, but a recited list is not a dialogue: no tailoring to her circumstances and no check of understanding." }
      ]},
    { says:"“All right — what are the risks to me, honestly? Not the one-in-a-million ones.”",
      context:"Give the material risks of caesarean section.",
      choices:[
        { t:"Cover the material risks in plain language: heavier bleeding sometimes needing transfusion, wound and womb infection, a blood clot in the legs or lungs (with preventive measures given), injury to the bladder, slower recovery, and that serious complications are more likely if the caesarean becomes an emergency.", pts:2, fb:"The RCOG Consent Advice No. 7 material risks, honestly framed, with VTE prevention mentioned — neither minimised nor catastrophised." },
        { t:"“It is a very routine operation — the risks are minimal, honestly.”", pts:0, fb:"‘Routine’ is not a risk discussion. Bleeding, infection and thrombosis are common enough to be material to any reasonable woman deciding." },
        { t:"List every rare catastrophe in detail — ureteric injury, hysterectomy, intensive care, death — without any sense of frequency.", pts:1, fb:"Rare serious risks do belong in consent, but with frequency context; an unweighted catastrophe list frightens rather than informs." }
      ]},
    { says:"“And for the baby? And does this affect my next pregnancy? We do want another.”",
      context:"Cover fetal and future-pregnancy implications.",
      choices:[
        { t:"Explain both: babies born by planned caesarean before labour have a higher chance of temporary breathing difficulty needing neonatal support, and small cuts to the baby’s skin occasionally happen; for the future, a uterine scar raises the chance of scar rupture in a later labour and of the placenta implanting low or into the scar (praevia/accreta), which is why the number of caesareans matters.", pts:2, fb:"Complete: neonatal respiratory morbidity and skin laceration, plus the future-pregnancy scar consequences — the part of caesarean consent most often under-discussed." },
        { t:"“Caesarean is safest for the baby — that is the main thing.”", pts:0, fb:"One-sided. Planned caesarean avoids some risks but adds neonatal breathing problems; ‘safest’ without qualification is not balanced consent." },
        { t:"“Next time you can just choose another caesarean, so it does not really matter.”", pts:1, fb:"It does matter: each repeat caesarean compounds surgical and placental risks. Her future family plans make this material information now." }
      ]},
    { says:"“Okay, I understand. I still want the caesarean. When will it be, and what happens on the day?”",
      context:"Confirm the decision and close.",
      choices:[
        { t:"Confirm her decision is recorded with the discussion, book for around 39 weeks (to reduce the baby’s breathing problems), explain the pre-operative routine (fasting, antacid, bloods, stockings and blood-thinning injections afterwards), and give written information and a contact number.", pts:2, fb:"Proper close: documented informed decision, correct timing at about 39 weeks, practical preparation and VTE prophylaxis all covered." },
        { t:"“We will do it this week at 37 weeks — sooner is safer for a breech.”", pts:0, fb:"Wrong timing without another indication: planned caesarean is usually at 39 weeks precisely to reduce neonatal respiratory morbidity." },
        { t:"Take the signed form and end the appointment.", pts:1, fb:"The consent is now valid, but she leaves without timing, preparation or written information — an incomplete close." }
      ]}
  ],
  modelNote:"The model path: consent as dialogue, not signature → material maternal risks (bleeding, infection, VTE, bladder injury) → baby and future-pregnancy scar risks → documented decision, planned at about 39 weeks with preparation and written information. Source: RCOG Consent Advice No. 7 Caesarean Section."
},
{
  id:"sim-rfm2", title:"Reduced fetal movements at 39 weeks",
  sub:"Mrs Grace Mwangi, 33 · Day assessment unit, second episode this pregnancy",
  intro:"Grace reports she has felt only two movements since yesterday evening. Her first episode at 36 weeks settled after a normal CTG. She apologises repeatedly for ‘wasting your time again’.",
  steps:[
    { says:"“I am sorry to be back again. He is usually so active in the evenings. Since yesterday I have felt almost nothing. You must think I am paranoid.”",
      context:"Open the consultation.",
      choices:[
        { t:"“Let us check the heartbeat with the Doppler — if we hear it, you can relax and go home.”", pts:0, fb:"Unsafe. Auscultation alone does not assess fetal wellbeing in reduced fetal movements; RCOG GTG 57 is explicit that a heartbeat check is not sufficient assessment." },
        { t:"Reassure her first that she has done exactly the right thing and is never wasting time, then take a focused history: when movements were last normal, her baby’s usual pattern, and any pain, bleeding, leaking fluid or contractions.", pts:2, fb:"Model opening: validation that encourages future presentation, then the focused history that distinguishes placental problems and labour." },
        { t:"“Second time now — we will probably need to induce you today.”", pts:1, fb:"Induction may well be discussed at term with recurrent episodes, but announcing it before any assessment skips the history and investigations that justify it." }
      ]},
    { says:"“His pattern has definitely changed — it is not just that he is running out of room, is it? My friend said movements slow down at the end.”",
      context:"Correct a common myth and explain assessment.",
      choices:[
        { t:"Correct the myth clearly: movements do not normally reduce in late pregnancy and babies do not ‘run out of room’; a change from his usual pattern is exactly what matters, and today she needs a CTG recording and, because this is a repeat episode, an ultrasound scan for growth, fluid volume and blood flow.", pts:2, fb:"Correct on both counts: the GTG 57 myth-busting (frequency does not fall near term) and the recurrent-episode investigation set — CTG plus ultrasound with Doppler." },
        { t:"“Your friend has a point — there is less room now, so movements feel different.”", pts:0, fb:"Perpetuating a dangerous myth. Type of movement may change; frequency should not fall, and accepting this explanation is how stillbirths are missed." },
        { t:"“We will do a CTG for twenty minutes and if it is normal, that settles it.”", pts:1, fb:"A normal CTG is reassuring for now, but with recurrent RFM at 39 weeks it does not ‘settle it’ — ultrasound assessment and a birth discussion are also indicated." }
      ]},
    { says:"The CTG is normal and the scan shows normal growth, fluid and Doppler. “So everything is fine? Can I just go home and stop worrying?”",
      context:"Discuss the plan after normal investigations.",
      choices:[
        { t:"Explain the results are reassuring today, but be honest that normal tests do not guarantee the baby’s wellbeing for the rest of the pregnancy; GTG 57 gives no indication to expedite birth when assessment is normal, so expediting (including from 39+0 weeks) is an individual decision made with her, alongside a review for predisposing causes because this is her second episode.", pts:2, fb:"Balanced and guideline-based: honest limits of testing, and the GTG 57 position that expediting birth is an individual shared decision, not an automatic recommendation." },
        { t:"“Yes — all normal, so there is nothing to worry about at all now.”", pts:0, fb:"Over-reassurance. A normal CTG and scan are a snapshot; telling her to ‘stop worrying’ discourages her from returning if it happens again — the highest-risk message you could send." },
        { t:"“You must be induced today — recurrent episodes mean the baby is in danger.”", pts:1, fb:"Overstates certainty in the other direction: induction should be offered and recommended for discussion, not imposed as an emergency when all investigations are normal." }
      ]},
    { says:"“I would rather wait and see if he picks up. But I am frightened I will miss something at home.”",
      context:"Close with a safe expectant plan.",
      choices:[
        { t:"Respect her choice, agree a clear plan: return immediately, day or night, if movements reduce again or she has pain, bleeding or leaking fluid; give the RCOG patient leaflet on baby’s movements, document the discussion, and arrange consultant review and a follow-up plan rather than open-ended waiting.", pts:2, fb:"Safe expectant close: explicit safety-netting, written information, documentation and a defined review — her autonomy respected without abandoning safety." },
        { t:"“That is against my advice — I will document that you refused.”", pts:0, fb:"Punitive framing of a lawful choice. Document the discussion, yes — but as shared decision-making with a safety plan, not as blame insurance." },
        { t:"“Fine — come back in a week for your routine appointment.”", pts:1, fb:"A week of unmonitored waiting with no safety-netting advice is not a plan for recurrent RFM at term." }
      ]}
  ],
  modelNote:"The model path: validate presentation → correct the ‘running out of room’ myth → CTG, with ultrasound if RFM persists, risk factors exist or no scan in 2 weeks → honest limits of normal tests → review of causes, individual decision on timing of birth and a safety-netted plan. Source: RCOG Green-top Guideline No. 57 Reduced Fetal Movements."
},
{
  id:"sim-epb", title:"Early pregnancy bleeding at 7 weeks",
  sub:"Miss Sophie Lane, 29 · Early pregnancy unit, light bleeding and cramps",
  intro:"Sophie is 7 weeks pregnant by dates, with two days of light vaginal bleeding and mild cramps. She had a miscarriage last year. She is haemodynamically stable and has not yet had a scan.",
  steps:[
    { says:"“I am bleeding. I lost my last baby at eight weeks — please tell me I am not losing this one too.”",
      context:"Begin the assessment.",
      choices:[
        { t:"“Light bleeding is very common and usually settles — try not to assume the worst.”", pts:1, fb:"Statistically kind but premature: bleeding in early pregnancy needs assessment to exclude ectopic pregnancy before any reassurance is given." },
        { t:"Acknowledge her fear and her previous loss, then assess systematically: amount and duration of bleeding, pain (including one-sided or shoulder-tip pain), dizziness, last period and cycle, and arrange an urgent ultrasound scan to confirm the pregnancy is in the womb and whether a heartbeat is present.", pts:2, fb:"Model start: empathy for the previous loss, the ectopic red-flag history, and the scan that actually answers her question — location and viability (NICE NG126)." },
        { t:"“There is a real chance this is another miscarriage, I am afraid. Prepare yourself.”", pts:0, fb:"A verdict before a single investigation. Bleeding at 7 weeks has several causes, including a pregnancy that continues normally — do not diagnose loss without a scan." }
      ]},
    { says:"The scan shows an intrauterine pregnancy with a fetal heartbeat; the bleeding is a threatened miscarriage. “So the baby is alive — but why am I bleeding? Will it stop?”",
      context:"Explain the findings and outlook.",
      choices:[
        { t:"Explain honestly: a heartbeat is a good sign, bleeding in early pregnancy is common and often settles without a cause being found, but it does raise the chance of miscarriage, so she needs clear advice on when to come back — heavier bleeding, severe pain, dizziness or feeling unwell.", pts:2, fb:"Honest prognosis with safety-netting: neither a guarantee nor a death sentence, and the return advice is explicit." },
        { t:"“The baby is fine — the bleeding is nothing to worry about now.”", pts:0, fb:"Over-reassurance. A threatened miscarriage can still progress; she must know the warning signs and feel able to return." },
        { t:"“Bed rest for two weeks will give it the best chance — cancel work.”", pts:1, fb:"Well-meant but not evidence-based: bed rest is not recommended for threatened miscarriage and carries its own harms, including thrombosis and deconditioning." }
      ]},
    { says:"“Is there any treatment? Last time nobody offered me anything at all. I read something about progesterone.”",
      context:"She has a previous miscarriage, a confirmed intrauterine pregnancy with a heartbeat, and ongoing bleeding.",
      choices:[
        { t:"Explain that she meets the NICE NG126 criteria for vaginal micronised progesterone 400 mg twice daily — bleeding in early pregnancy, a confirmed intrauterine pregnancy with a heartbeat, and a previous miscarriage — continued until 16 weeks if a heartbeat is still confirmed, and explain it is offered because it may reduce her miscarriage risk.", pts:2, fb:"Precisely the NG126 progesterone indication: current bleeding + previous miscarriage + intrauterine pregnancy with heartbeat, 400 mg twice daily until 16 weeks." },
        { t:"“Progesterone does not work — the article you read was misleading.”", pts:0, fb:"Out of date. Following the PRISM trial evidence, NICE NG126 recommends progesterone for exactly her combination of circumstances." },
        { t:"“We can try progesterone — it will not do any harm.” (Offer it without checking her history or the scan criteria.)", pts:1, fb:"Right drug, wrong process: it is indicated for her, but the offer should be criteria-based and explained, not casual." }
      ]},
    { says:"“One more thing — I am rhesus negative. Do I need that injection, the anti-D?”",
      context:"Answer accurately for threatened miscarriage.",
      choices:[
        { t:"Explain that anti-D is not offered for a threatened or complete miscarriage in early pregnancy, nor for painless bleeding managed without surgery — it is reserved for situations such as surgical management or ectopic pregnancy, so she does not need it today.", pts:2, fb:"Correct per NICE NG126: anti-D is not indicated for threatened miscarriage; knowing when NOT to give it scores as surely as knowing when to give it." },
        { t:"“Yes — every rhesus-negative woman who bleeds in pregnancy needs anti-D.”", pts:0, fb:"Incorrect for this situation and a common misconception: threatened miscarriage before 12 weeks managed expectantly is not an indication." },
        { t:"“I am not sure — I will give it anyway, just in case.”", pts:1, fb:"‘Just in case’ prescribing of a blood product without indication is poor practice; check the guideline instead of guessing." }
      ]}
  ],
  modelNote:"The model path: assess and scan before reassuring (exclude ectopic) → honest explanation of threatened miscarriage with safety-netting → progesterone offered on the exact NG126 criteria → anti-D correctly withheld for threatened miscarriage. Source: NICE NG126 Ectopic pregnancy and miscarriage."
},
{
  id:"sim-hrt", title:"Discussing HRT with a menopausal woman",
  sub:"Mrs Diane Foster, 52 · GP surgery, last period 14 months ago",
  intro:"Diane has disabling hot flushes and night sweats, broken sleep and low mood. Her mother had breast cancer at 68. She says she is ‘terrified of HRT’ after reading headlines, but ‘cannot go on like this’.",
  steps:[
    { says:"“I have not slept properly in a year. But everything I read says HRT causes breast cancer. Why would I take that risk?”",
      context:"Open the discussion.",
      choices:[
        { t:"“The headlines were based on old studies — modern HRT is basically safe, so you should not worry.”", pts:0, fb:"Dismissive and inaccurate. Combined HRT does carry a small increased risk of breast cancer with longer use; she deserves the balanced NICE NG23 picture, not a sales pitch." },
        { t:"Acknowledge both her symptoms and her fear, then frame the discussion: you will go through the benefits and the risks in absolute terms for a woman of her age, including her family history, so she can weigh them against how much the symptoms are affecting her life.", pts:2, fb:"Model opening: validates the fear, promises absolute (not relative) risks, and centres her quality of life — the heart of NG23 counselling." },
        { t:"“Given your mother’s history, I would avoid HRT altogether, to be safe.”", pts:1, fb:"Over-cautious: a mother diagnosed at 68 does not by itself contraindicate HRT, and withholding effective treatment without a discussion fails her too." }
      ]},
    { says:"“What difference does the type make? A friend told me the patches are safer than tablets.”",
      context:"Explain formulations and the womb-protection issue.",
      choices:[
        { t:"Explain her friend is right about clots: tablets slightly raise the risk of a blood clot, while patches and gels through the skin do not appear to increase clot risk above her own baseline; and because she still has her womb, she needs a progestogen alongside oestrogen to protect the womb lining — oestrogen alone is only for women who have had a hysterectomy.", pts:2, fb:"Both key NG23 points accurately made: transdermal oestrogen and venous thromboembolism risk, and endometrial protection with a progestogen when the uterus is present." },
        { t:"“All HRT is much the same — we will start with the standard tablet.”", pts:0, fb:"Wrong on route (VTE risk differs) and silent on endometrial protection — the two prescribing decisions that matter most here." },
        { t:"“Patches avoid the clot risk, so patches it is — one hormone is all you need.”", pts:1, fb:"Half right: the route point is correct, but ‘one hormone’ in a woman with a uterus risks endometrial hyperplasia and cancer. She needs combined HRT." }
      ]},
    { says:"“And the breast cancer question — give it to me straight. Numbers, not ‘small risk’.”",
      context:"Give the balanced breast cancer counselling.",
      choices:[
        { t:"Be straight: for women in their 50s, taking combined HRT for around 5 years is associated with a small increase in breast cancer diagnoses — roughly a few extra cases per 1,000 women — the risk rises with duration and falls after stopping, oestrogen-only HRT carries a smaller increase, and this sits alongside benefits for her symptoms, sleep, mood and bone health.", pts:2, fb:"Honest absolute-risk framing in the NG23 style: combined versus oestrogen-only, duration-dependence, reversibility after stopping, and benefits in the same conversation." },
        { t:"“There is no proven link — those studies were flawed.”", pts:0, fb:"Factually wrong. The association with combined HRT is established; denying it destroys credibility if she reads anything further." },
        { t:"“HRT doubles your risk of breast cancer.”", pts:0, fb:"A relative-risk soundbite without absolute numbers — technically derived from older data and practically guaranteed to frighten her out of a balanced decision." }
      ]},
    { says:"“Okay — I will try the patch and gel combination. What should I expect, and when do we review it?”",
      context:"Agree the starting plan and follow-up.",
      choices:[
        { t:"Set expectations: flushes usually improve within weeks; some irregular bleeding is common in the first 3–6 months of combined HRT, but bleeding that starts after 6 months, or returns after settling, must be reported and will be investigated; review at 3 months, then annually, re-weighing benefits and risks each time.", pts:2, fb:"Complete NG23 plan: onset of benefit, the unscheduled-bleeding rule (common early, investigate if new after 6 months), and the 3-month then annual review structure." },
        { t:"“Take it indefinitely — once you start, there is no need to keep reviewing it.”", pts:0, fb:"Unsafe. HRT needs scheduled review of dose, route, ongoing need and bleeding pattern; ‘indefinitely without review’ is not a plan." },
        { t:"“Come back in a year and we will see how you are doing.”", pts:1, fb:"A review exists, but the first review should be at about 3 months, and she leaves without the unscheduled-bleeding safety-net." }
      ]}
  ],
  modelNote:"The model path: validate fear and use absolute risks → route matters (transdermal and VTE) and a uterus needs a progestogen → balanced breast cancer counselling (combined versus oestrogen-only, duration, reversibility) → 3-month then annual review with the unscheduled-bleeding rule. Source: NICE NG23 Menopause: identification and management."
},
{
  id:"sim-smear", title:"Explaining an abnormal cervical screening result",
  sub:"Miss Hannah Cole, 31 · GP surgery, first abnormal result",
  intro:"Hannah’s routine cervical screening has come back HPV positive with abnormal cells (low-grade dyskaryosis). She has been referred for colposcopy. She arrives convinced she has cancer and ashamed she has ‘caught something’.",
  steps:[
    { says:"“My letter says HPV positive and abnormal cells. That means cancer, does it not? I have been crying since it arrived.”",
      context:"Explain the result accurately and kindly.",
      choices:[
        { t:"“Abnormal cells usually turn into cancer if they are left — that is why we treat them quickly.”", pts:0, fb:"Frighteningly overstated. Most low-grade changes resolve on their own; screening finds cell changes years before any cancer could develop — that is its purpose." },
        { t:"Explain clearly: the test is designed to find early cell changes, not cancer; HPV is a very common virus that most sexually active adults acquire at some point and which usually clears on its own; her result means some cells have changed and need a closer look at colposcopy — it does not mean she has cancer.", pts:2, fb:"Model explanation: screening purpose, HPV normality, and the meaning of low-grade changes — accurate, and it directly answers the cancer fear." },
        { t:"“It is just an abnormal smear — the colposcopy clinic will sort it out.”", pts:1, fb:"Reassuring in tone but explains nothing: she still does not know what HPV is, why she has it, or what colposcopy is for." }
      ]},
    { says:"“HPV — so this is a sexually transmitted infection? Does that mean my partner has been unfaithful?”",
      context:"Address the stigma and relationship question.",
      choices:[
        { t:"Explain that HPV can lie dormant for many years, is passed by skin-to-skin contact, and cannot be used to judge when it was acquired or from whom — so this result says nothing about faithfulness; there is no routine test or treatment for a partner, and condoms reduce but do not eliminate transmission.", pts:2, fb:"Accurate and relationship-protecting: latency explained, blame removed, partner facts correct." },
        { t:"“It is sexually transmitted, yes — you may want to talk to your partner about that.”", pts:0, fb:"A loaded half-answer that invites a false conclusion about infidelity and can do real harm to her relationship." },
        { t:"“Do not worry about how you got it — it does not matter.”", pts:1, fb:"Kindly meant, but she asked a specific question; the dormancy explanation is what actually relieves the anxiety." }
      ]},
    { says:"“What actually happens at colposcopy? Will they treat me there and then? I am scared it will hurt.”",
      context:"Describe the appointment honestly.",
      choices:[
        { t:"Describe it: like a screening test but with a microscope camera to look closely at the cervix, a liquid is applied to highlight any changed areas, a small biopsy may be taken (brief cramping), and if higher-grade changes are seen, treatment to remove the area (a loop excision, LLETZ) may be offered, sometimes the same day, with local anaesthetic.", pts:2, fb:"Complete, honest preparation: what she will feel, the biopsy, and the possibility of same-visit LLETZ — no surprises on the day." },
        { t:"“It is just a closer look — nothing will be done.”", pts:0, fb:"False: biopsies are common and treatment is sometimes offered at the same visit. She would feel ambushed." },        { t:"“They will probably remove the abnormal area with a laser while you wait.”", pts:1, fb:"Wrong detail (loop excision, not routine laser) and it presents treatment as certain when her changes are low-grade and may simply be monitored." }
      ]},
    { says:"“If I do need that treatment — we want a baby next year. Will it affect that?”",
      context:"Close with the fertility/pregnancy implications and follow-up.",
      choices:[
        { t:"Reassure with the facts: most women need no treatment at all for low-grade changes; if LLETZ is needed it does not affect fertility, though removing tissue from the cervix is associated with a small increase in the chance of a preterm birth in a future pregnancy, which is one reason treatment is only offered when the changes warrant it; she will have follow-up testing (test of cure) afterwards.", pts:2, fb:"Balanced and accurate: fertility preserved, the small preterm-birth association stated honestly, conservative management of low-grade changes justified, and follow-up named." },
        { t:"“Treatment will not affect pregnancy at all — do not give it a thought.”", pts:0, fb:"Over-reassurance: there is a small association with preterm birth after excisional treatment, and it is a material fact for a woman planning pregnancy." },
        { t:"“You should delay trying for a baby for a few years, just to be safe.”", pts:1, fb:"Unsupported restriction: neither low-grade changes nor a single LLETZ requires delaying pregnancy for years." }
      ]}
  ],
  modelNote:"The model path: screening finds changes, not cancer, and HPV is near-universal and usually transient → dormancy explained, infidelity myth dismantled → colposcopy and possible LLETZ described honestly → fertility preserved with the small preterm-birth association and test-of-cure follow-up. Source: NHS Cervical Screening Programme / colposcopy guidance (BSCCP)."
},
{
  id:"sim-pncontra", title:"Contraception after birth — the postnatal ward",
  sub:"Mrs Aisha Khan, 26 · Day 2 after a vaginal birth, breastfeeding",
  intro:"Aisha is breastfeeding her healthy baby and asks about contraception before discharge. She says: ‘Surely I cannot get pregnant while I am breastfeeding?’",
  steps:[
    { says:"“I am breastfeeding round the clock — I cannot get pregnant yet, can I? My periods have not even come back.”",
      context:"Correct the assumption accurately.",
      choices:[
        { t:"“Breastfeeding is nature’s contraception — you are covered until your periods return.”", pts:0, fb:"Dangerously wrong as a blanket statement. Ovulation precedes the first period, and breastfeeding only works as contraception under strict conditions." },
        { t:"Explain that she can ovulate and conceive before her first period, and that breastfeeding is a reliable method (the lactational amenorrhoea method) only while all three apply: baby under 6 months, fully or nearly fully breastfeeding, and no periods — outside those conditions she needs another method, and fertility can return from 21 days after birth.", pts:2, fb:"The LAM criteria stated in full, with the key facts — ovulation before the first period and fertility returning from day 21." },
        { t:"“You should start contraception today, whatever you choose — breastfeeding makes no difference at all.”", pts:1, fb:"Too absolute: LAM genuinely is over 98% effective when all three criteria are met. Overstating undermines your credibility on everything else." }
      ]},
    { says:"“I would like something long-lasting that I do not have to think about. What can I have while breastfeeding?”",
      context:"Discuss long-acting options and breastfeeding safety.",
      choices:[
        { t:"Recommend the implant or a coil: the implant can be fitted now, before discharge, is safe while breastfeeding and lasts 3 years; a coil can be fitted within 48 hours of birth or from 4 weeks, and the hormonal coil and copper coil are also compatible with breastfeeding.", pts:2, fb:"Correct LARC counselling: implant immediately postpartum, coil timing (within 48 hours or from 4 weeks), all compatible with breastfeeding (CoSRH/UKMEC)." },
        { t:"“The combined pill is the easiest long-term option — start it this week.”", pts:0, fb:"Wrong twice over: it is not long-acting or forgettable, and combined hormonal contraception should not be started in the first weeks after birth because of clot risk, and is avoided while breastfeeding in the early weeks." },
        { t:"“Nothing long-acting can be started until your 6-week check.”", pts:1, fb:"An unnecessary delay that leaves her unprotected in exactly the window when fertility returns — the implant can be fitted today." }
      ]},
    { says:"“My sister said the injection made her put on weight and took ages to wear off. Is that true?”",
      context:"Discuss the injectable fairly.",
      choices:[
        { t:"Be balanced: the depot injection is safe while breastfeeding and very effective, some women do gain weight on it, and return of fertility after stopping can be delayed by up to about a year — so it suits women who do not plan another pregnancy soon; it also does not protect against infections, like all the methods discussed.", pts:2, fb:"Fair account: effectiveness and breastfeeding safety, the weight and delayed-return points she actually asked about, and the STI caveat." },
        { t:"“That is a myth — the injection has no effect on weight or future fertility.”", pts:0, fb:"Denying two recognised effects. Delayed return of fertility after the depot injection is well documented and material to her planning." },
        { t:"“Then avoid it — the implant does the same job with no downsides.”", pts:1, fb:"The implant has its own trade-offs (irregular bleeding is common). Steering by selective facts is not shared decision-making." }
      ]},
    { says:"“Let us go with the implant today. Is there anything else I should know before I go home?”",
      context:"Confirm the plan and close the postnatal contraception discussion.",
      choices:[
        { t:"Confirm: fit the implant before discharge, explain irregular bleeding is the commonest side effect and it can be removed at any time, remind her it does not protect against sexually transmitted infections, and document the discussion with written information to take home.", pts:2, fb:"Complete close: procedure arranged, main side effect and removability explained, STI caveat, documentation and written information." },
        { t:"“I will add you to the clinic list for fitting in six weeks.”", pts:0, fb:"She asked for it today and it can be fitted today — a six-week delay re-opens exactly the unprotected window this consultation exists to close." },
        { t:"Book the fitting and hand her a leaflet as she leaves.", pts:1, fb:"The fitting is arranged, but the side-effect counselling, removability and STI points — all scored elements — were skipped." }
      ]}
  ],
  modelNote:"The model path: LAM explained with all three criteria and fertility returning from day 21 → LARC offered immediately (implant now; coil within 48 hours or from 4 weeks), all breastfeeding-safe → the injection discussed fairly (weight, delayed return of fertility) → implant fitted before discharge with side effects, removability and documentation. Sources: CoSRH Postnatal Sexual Health guidance; UKMEC."
}
);

/* ================= DATA: TRACKER ================= */
var TRACK = [
{ group:"Core domains", items:[
  ["Antenatal care","e.g. pre-eclampsia, GDM results, reduced fetal movements"],
  ["Intrapartum care","e.g. CTG interpretation, shoulder dystocia, cord prolapse"],
  ["Postnatal care","e.g. PPH, perineal trauma (OASI), postnatal sepsis"],
  ["Early pregnancy","e.g. ectopic pregnancy, miscarriage options"],
  ["Gynaecology","e.g. heavy menstrual bleeding, postmenopausal bleeding"],
  ["Fertility","e.g. infertility work-up, ovulation induction counselling"],
  ["Oncology","e.g. PMB pathway, breaking a cancer diagnosis"],
  ["Urogynaecology","e.g. stress incontinence, prolapse counselling"]
]},
{ group:"Station types", items:[
  ["History taking","Focused history with risk-factor identification"],
  ["Counselling & shared decision-making","Options presented even-handedly, patient priorities first"],
  ["Breaking bad news","SPIKES framework, unambiguous language, paced information"],
  ["Taking consent","Montgomery standard: material risks, benefits, alternatives"],
  ["Emergency management","Declare it, call for help, structured sequence, closed-loop communication"],
  ["Data interpretation","CTG classification, results and scan findings explained systematically"],
  ["Structured discussion with examiner","Management plans defended with guideline references"],
  ["Teaching / explaining a procedure","To a patient, student or colleague, with checking of understanding"]
]},
{ group:"Assessed skills (self-review)", items:[
  ["Patient safety","Escalation, safety-netting, ‘never do’ items stated"],
  ["Communication with patients and their relatives","Plain language, chunked, teach-back, empathy, partner involvement, honesty without false reassurance"],
  ["Communication with colleagues","SBAR handover, closed-loop instructions, escalation and documentation"],
  ["Information gathering","Open then focused questions; risk factors; ICE explored"],
  ["Applied clinical knowledge","Differential, guideline thresholds and numbers quoted and applied to the case"]
]}
];

/* ================= EXPANSION: STATIONS 15–30 ================= */
