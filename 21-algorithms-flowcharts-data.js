// {g:} green = time (weeks, minutes). {b:} bold navy = doses, values. {r:} red = warnings. {t:} teal = go-path.

var algos = [
    {
        id: 2, title: 'Postpartum haemorrhage', sub: 'From 500 ml to the surgical ladder', cat: 'Intrapartum and emergencies', code: 'GTG 52 + NG235', checked: '9 Dec 2026',
        src: 'RCOG Green-top 52 (2017) + NICE NG235 (2023)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/prevention-and-management-of-postpartum-haemorrhage-green-top-guideline-no-52/',
        blocks: [
            { k: 'trigger', text: 'Bleeding of {b:500 ml} or more after the birth. Major PPH: over {b:1,000 ml}.' },
            { k: 'route', title: 'PREVENTION AND PREPARATION', lines: [
                '{c:Risk factors antenatal or intrapartum:} modify the care plan; deliver in a hospital with a blood bank. [D]',
                'Investigate and treat antenatal anaemia. [D]',
                '{c:Active third stage:} discuss benefits and choices. For vaginal birth, choose prophylactic oxytocin or oxytocin with ergometrine as appropriate. At caesarean, offer carbetocin slow IV for prevention. [NICE NG235 1.10.9 to 1.10.13]',
                '{c:Increased risk after vaginal birth:} consider oxytocin with ergometrine if not contraindicated. Treating established bleeding is a separate step. [NICE NG235]',
            ], more: [
                { h: 'What does not work', lines: ['{r:Uterine massage is of no benefit in preventing PPH. [A]}', 'Higher doses of prophylactic oxytocin are unlikely to add benefit. [A]'] },
            ] },
            { k: 'step', chip: 'CALL', sub: 'FOR HELP', lines: [
                'Senior midwife, obstetrician, anaesthetist; alert the haematologist. [NG235]',
                '{r:Major obstetric haemorrhage call at 1,000 ml or more.}',
                'Team leader, scribe, runner. Blood loss and temperature every {g:15 min}.',
                '{r:Do not wait for 1,000 ml before calling for help.}',
            ], more: [
                { h: 'Why escalate early', lines: ['PPH remains a leading cause of maternal death; early senior help and clear roles shorten the time to treatment. [GTG 52]', 'Warn theatre, porters and blood bank early if the bleeding is not settling. [GTG 52]'] },
                { h: 'Who comes, by severity', lines: ['Minor PPH ({b:500 to 1,000 ml}, no shock): midwife in charge plus first-line obstetric and anaesthetic staff. [GPP]', 'Major PPH (over {b:1,000 ml}, or ongoing bleeding or shock): the full multidisciplinary senior team. [GPP]'] },
                { h: 'Communication', lines: ['Keep the woman and her birth partner informed from the outset. [GPP]'] },
            ] },
            { k: 'step', chip: 'RESUSCITATE', sub: 'ABCDE', lines: [
                'Lie flat, legs up. Oxygen {b:15 L/min}, aim SpO₂ {b:94 to 98%}.',
                'Two IV lines {b:14 to 16 G}. Warm {b:2 L} balanced crystalloid.',
                'Take {b:20 ml} blood: FBC, clotting with fibrinogen, cross-match {b:4 units}.',
                'Serial blood gas every {g:15 to 30 min}; point-of-care Hb, clotting, lactate.',
                '{c:Targets:} Hb above {b:90 g/L}, fibrinogen above {b:2 g/L}, platelets above {b:75 x 10⁹/L}.',
            ], more: [
                { h: 'Fluids and oxygen', lines: ['First {b:2 L} warmed isotonic crystalloid, then up to {b:1.5 L} colloid until blood arrives; total clear fluids up to {b:3.5 L}. [GTG 52]', '{r:Never use hydroxyethyl starch.} [GTG 52]', 'Oxygen {b:10 to 15 L/min} by facemask. [GTG 52]'] },
                { h: 'Blood products', lines: ['Fibrinogen above {b:2 g/L}, replaced with cryoprecipitate. [GTG 52]', 'Platelets when below {b:75 x 10⁹/L}. [GTG 52]', 'FFP {b:12 to 15 ml/kg} after {b:4 units} of red cells if bleeding continues and clotting results are not back. [GTG 52]', 'Consider early FFP with suspected coagulopathy, such as abruption or amniotic fluid embolism. [GTG 52]'] },
                { h: 'Pitfalls', lines: ['{r:Do not use special blood filters - they slow the infusion.} [GTG 52]', 'Cell salvage can be used at caesarean and at vaginal birth. [GTG 52]'] },
                { h: 'Emergency blood', lines: ['Major haemorrhage protocols must include immediate group O, RhD-negative, K-negative units, switching to group-specific blood as soon as feasible. [D]', 'Transfusion decisions rest on clinical and haematological assessment together; there are no firm criteria. [GPP]', 'Order components early: thawing always means a short delay in supply. [GTG 52]', '{r:Recombinant factor VIIa is not recommended outside a clinical trial.} [GPP]'] },
                { h: 'Minor PPH differs', lines: ['Minor PPH without shock: one {b:14 G} cannula, urgent {b:20 ml} venepuncture (group and screen, FBC, clotting with fibrinogen), observations every {g:15 min}, warmed crystalloid. [GPP]', 'Major PPH adds: continuous monitoring, Foley catheter, consider an arterial line, renal and liver baseline. [D]'] },
            ] },
            { k: 'route', title: 'FIND THE CAUSE: THE 4 Ts', lines: [
                '{b:Tone, Tissue, Trauma, Thrombin.}',
                'Empty the bladder and catheterise.',
                'Rub up the fundus; bimanual compression.',
                'Check the placenta and the whole genital tract.',
            ], more: [
                { h: 'How to do it', lines: ['Rub up the fundus: circle a cupped hand over it until it firms; massage stimulates the myometrium to contract. [NG235]', 'Tissue: check the placenta for missing cotyledons; if incomplete, prepare for manual removal. [NG235]', 'Trauma: good light and exposure; inspect cervix, vaginal walls and perineum, and repair. [GTG 52]', 'Bimanual compression: one fist in the vagina presses up on the lower segment while the other hand presses the fundus down onto it. [GTG 52]'] },
                { h: 'Pitfalls', lines: ['A full bladder stops the uterus contracting - empty it and catheterise. [NG235]', 'An atonic uterus does not exclude trauma or retained tissue: work through all four causes. [GTG 52]', 'Estimated loss is usually an underestimate; concealed bleeding (for example a broad ligament haematoma) can shock with little visible loss. [GTG 52]'] },
            ] },
            { k: 'split',
                l: { t: 'ATONIC UTERUS', lines: ['Uterotonics in turn, counting drugs already given in the third stage. See the dose box below.'] },
                r: { t: 'NOT ATONIC', lines: ['Tissue: empty the uterus.', 'Trauma: examine and repair.', 'Thrombin: correct coagulopathy to the targets above.', 'Tranexamic acid {b:1 g} IV if not yet given.'] } },
            { k: 'doses', title: 'UTEROTONICS AND TRANEXAMIC ACID', lines: [
                'Oxytocin {b:5 units} slow IV (or {b:10 units} IM). Repeat if needed.',
                'Ergometrine {b:0.5 mg} IM. {r:Never repeat. Avoid in hypertension.}',
                'Oxytocin + ergometrine {b:5 units/0.5 mg} IM.',
                'Tranexamic acid {b:1 g} slow IV; second {b:1 g} after {g:30 min} if needed. Best within {g:3 hours} of birth. [WOMAN]',
                'Misoprostol {b:800 micrograms} SL or PR, one dose.',
                'Oxytocin infusion {b:40 units in 500 ml} over {g:4 hours}.',
                'Carboprost {b:250 micrograms} IM every {g:15 min}, max {b:8 doses}. {r:Caution in asthma.}',
                '{r:Carbetocin is not a treatment option in NICE Table 12.} Choose the uterotonic according to what was given for prophylaxis and check contraindications. [NG235]',
            ], more: [
                { h: 'Tranexamic acid evidence', lines: ['WOMAN trial, Lancet 2017: 20,000 women in 21 countries; TXA {b:1 g} IV cut deaths from bleeding ({b:1.5%} vs {b:1.9%}) with no rise in thromboembolism.', 'Works best within {g:3 hours} of birth; no benefit shown after {g:3 hours}.', 'Second {b:1 g} if bleeding continues after {g:30 min} or restarts within {g:24 hours}.'] },
                { h: 'How each drug works', lines: ['Oxytocin and carbetocin stimulate the myometrium to contract; carbetocin is longer acting. [GTG 52]', 'Carboprost (prostaglandin F2-alpha) and misoprostol (prostaglandin E1) contract the uterus. [GTG 52]', 'Ergometrine produces a sustained tonic contraction. [BNF]', 'Tranexamic acid is an antifibrinolytic: it stabilises the clot already forming. [BNF]', 'Count drugs already given in the third stage before repeating. [GTG 52]'] },
            ] },
            { k: 'step', chip: 'STILL BLEEDING', sub: 'THEATRE', lines: [
                'Examine under anaesthetic; empty the uterus; repair trauma.',
                'Balloon tamponade first line for atony, then B-Lynch suture, artery ligation or embolisation.',
                '{r:Hysterectomy sooner rather than later, with a second experienced clinician.}',
                'Loss over {b:1,500 ml}: consultant attends in person.',
            ], more: [
                { h: 'Balloon tamponade: how', lines: ['First-line surgical step when atony is the main cause. [GTG 52]', 'Pass the catheter through the cervix, inflate with warm saline until resistance is felt or bleeding slows, and leave it draining so ongoing loss is seen. (Technique detail, for your review.)'] },
                { h: 'B-Lynch and the surgical ladder', lines: ['If tamponade fails: brace suture (B-Lynch) compresses the uterus front to back over the fundus; keep a laminated diagram in theatre. [GTG 52]', 'Then uterine or internal iliac artery ligation, or radiological embolisation where available. [GTG 52]', '{r:Hysterectomy sooner rather than later, especially with placenta accreta or uterine rupture.} [GTG 52]'] },
            ] },
            { k: 'final', lines: ['Bleeding controlled: MEOWS chart, HDU or ITU as needed. Document fluids, blood and products. Offer a debrief.'] },
            { k: 'route', title: 'SECONDARY PPH (24 HOURS TO 12 WEEKS)', lines: [
                'High vaginal and endocervical swabs; antimicrobials when endometritis is suspected. [D]',
                'Pelvic ultrasound may help with retained products, but the diagnosis is unreliable. [C]',
                'Evacuation of retained tissue only by, or supervised by, an experienced clinician. [D]',
            ], more: [
                { h: 'Governance', lines: ['Loss over {b:1,500 ml}: formal clinical incident review. [D]', 'PPH training should be multiprofessional and include team rehearsals. [B]'] },
            ] },
        ],
        trap: 'Visual estimation under-reads the true loss. {r:Treat the clinical picture, not the measured number.} [GTG 52]',
        walk: [
            { q: 'Bleeding of {b:500 ml} or more after the birth?', sub: 'Or the clinical picture says she is losing too much.', yes: 1, no: 6 },
            { q: 'Help called and resuscitation started?', sub: 'Senior midwife, obstetrician, anaesthetist; major obstetric haemorrhage call at {b:1,000 ml}. Oxygen, two {b:14 to 16 G} lines, bloods, warmed crystalloid.', yes: 2, no: 7 },
            { q: 'Uterus soft (atonic) after emptying the bladder and rubbing up the fundus?', sub: 'The 4 Ts: Tone, Tissue, Trauma, Thrombin.', yes: 5, no: 3 },
            { q: 'Retained tissue or an incomplete placenta?', yes: 8, no: 4 },
            { q: 'Genital tract trauma?', sub: 'Check the whole tract.', yes: 9, no: 10 },
            { q: 'Settled with oxytocin, ergometrine, misoprostol or carboprost, plus tranexamic acid {b:1 g}?', sub: 'Count the drugs already given in the third stage.', yes: 11, no: 12 },
            { end: 'Under {b:500 ml} and stable: visual estimates under-read the true loss. {r:Treat the clinical picture, not the number.} [GTG 52]', tone: 'blue' },
            { end: 'Do this first: call senior help, lie her flat, oxygen {b:15 L/min}, two IV lines, {b:20 ml} blood (FBC, clotting with fibrinogen, cross-match {b:4 units}), warmed crystalloid. Blood loss and temperature every {g:15 min}. Then return to the algorithm.', tone: 'red' },
            { end: 'Tissue: empty the uterus. Prepare for manual removal under anaesthetic if the placenta is incomplete. [NG235]', tone: 'amber' },
            { end: 'Trauma: examine and repair. Tranexamic acid {b:1 g} IV if not yet given. [NG235]', tone: 'amber' },
            { end: 'Thrombin: correct coagulopathy to Hb above {b:90 g/L}, fibrinogen above {b:2 g/L}, platelets above {b:75 x 10⁹/L}. Tranexamic acid {b:1 g} IV if not yet given. [GTG 52]', tone: 'amber' },
            { end: 'Controlled: MEOWS chart, HDU or ITU as needed. Document fluids, blood and products. Offer a debrief. [GTG 52]', tone: 'green' },
            { end: 'Theatre: examine under anaesthetic, empty the uterus, repair trauma. Balloon tamponade first line for atony, then B-Lynch, artery ligation or embolisation. {r:Hysterectomy sooner rather than later, with a second experienced clinician.} Over {b:1,500 ml}: consultant attends. [GTG 52]', tone: 'red' },
        ],
        quiz: { q: 'Atonic uterus and ongoing PPH after vaginal birth. What should guide selection of the next uterotonic?', opts: ['Always repeat the prophylactic drug', 'Use the prior prophylaxis and contraindications to choose from NICE Table 12', 'Always start carbetocin', 'Wait until blood loss reaches 1,000 ml'], a: 1, why: 'NICE Table 12 links uterotonic choice in atonic PPH to what was already given in the third stage. Check contraindications and treat promptly. [NG235]', ref: 'NICE NG235' },
        pearls: [
            'Tranexamic acid cuts deaths from bleeding ({b:1.5%} vs {b:1.9%}), greatest benefit within {g:3 hours} of birth: WOMAN trial, Lancet 2017. [A]',
            'Use the current NICE Table 12 for atony: check which uterotonic was used for prophylaxis; carbetocin is not listed for treatment. [NG235]',
            '{c:Carboprost:} caution in asthma; contraindicated in cardiac and pulmonary disease. [BNF]',
            '{c:Estimated blood loss is usually an underestimate:} watch pulse, BP and symptoms. [GTG 52]',
            'No hydroxyethyl starch; no special blood filters (they slow infusion). [GTG 52]',
        ],
    },
    {
        id: 3, title: 'Shoulder dystocia', sub: 'McRoberts to internal manoeuvres, early', cat: 'Intrapartum and emergencies', code: 'GTG 42', checked: '9 Dec 2026',
        src: 'RCOG Green-top 42, 3rd ed (2026)', href: 'https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/1471-0528.70258',
        blocks: [
            { k: 'trigger', text: 'The head is born but routine axial traction fails to deliver the shoulders.' },
            { k: 'route', title: 'BEFORE IT HAPPENS', lines: [
                '{c:It cannot be predicted or prevented:} stay vigilant and prepared in every birth. [C]',
                'Suspected LGA (EFW over the {b:90th} centile or over {b:4000 g} at {g:36+0} or more): give her information on expectant care, induction and planned caesarean. [D]',
                '{c:Previous shoulder dystocia:} planned caesarean or vaginal birth can both be appropriate - decide jointly. [GPP]',
                'All maternity staff train in shoulder dystocia at least annually. [GPP]',
            ], more: [
                { h: 'The numbers behind counselling', lines: ['LGA is associated with a higher incidence of shoulder dystocia and neonatal brachial plexus injury. [C]', 'Recurrence after a previous shoulder dystocia is reported at {b:1% to 25%} - about {b:ten times} the background rate. [GTG 42]', 'The Big Baby RCT ({b:2893} women, EFW over the {b:90th} centile) informs the discussion on early-term induction for suspected LGA. [GTG 42]'] },
            ] },
            { k: 'step', chip: 'CALL', sub: 'NOTE THE TIME', lines: [
                '{c:Summon help immediately:} extra midwives, senior obstetrician, neonatal resuscitation team, anaesthetist.',
                'Stop maternal pushing - it impacts the shoulders further. Stop the oxytocin infusion.',
                '{r:No fundal pressure: it raises brachial plexus injury and can rupture the uterus. [D]}',
                '{r:Only routine axial traction on the head; any other traction or direction is avoided. [D]}',
            ], more: [
                { h: 'Why the clock matters', lines: ['CESDI: {b:47%} of the babies who died did so within {g:5 minutes} of the head being born. [GTG 42]', 'Hypoxic injury is rare when the head-to-body interval is under {g:5 minutes} (HIE risk {b:0.5%}); it climbs steeply as the interval stretches. [GTG 42]', 'Clear early communication of the problem improves outcomes; manage systematically. [GPP]'] },
                { h: 'Away from hospital', lines: ['In a stand-alone midwifery-led unit or home birth, call a paramedic ambulance as well. [GTG 42]'] },
            ] },
            { k: 'step', chip: 'McROBERTS', sub: '+ SUPRAPUBIC', lines: [
                'Lay her flat, pillows out; an assistant on each side hyper-flexes her thighs onto her abdomen. [D]',
                '{c:Add suprapubic pressure:} from the side of the fetal back, downward and lateral just above the symphysis (CPR hands). [D]',
                'Test with routine axial traction. Unsuccessful: move straight to the next manoeuvre - no fixed {g:30 s} wait. [D]',
            ], more: [
                { h: 'How McRoberts works', lines: ['It straightens the lumbosacral angle, rotates the pelvis cephalad and widens the relative antero-posterior diameter. [GTG 42]', 'Systematic review success rates: McRoberts with or without suprapubic pressure {b:56%}; internal rotation {b:62.4%}; posterior arm delivery {b:86.1%}. [GTG 42]'] },
                { h: 'Suprapubic technique', lines: ['It reduces the fetal bisacromial diameter and rotates the anterior shoulder into the wider oblique diameter. [GTG 42]', 'A separate assistant applies it; rocking or continuous pressure both appear in the literature. [GTG 42]'] },
            ] },
            { k: 'step', chip: 'INTERNAL', sub: 'MANOEUVRES, EARLY', lines: [
                'Bring her to the end of the bed; enter the whole hand posteriorly into the sacral hollow. [D]',
                'Rotate the shoulders about {b:20°} into the oblique diameter (Woods or Rubin), with directed suprapubic pressure from outside.',
                '{c:Or deliver the posterior arm:} grasp the wrist and withdraw it in a straight line.',
                '{r:McRoberts alone is less effective than once thought: go internal early. [GTG 42, 3rd ed]}',
            ], more: [
                { h: 'Choosing the manoeuvre', lines: ['Posterior arm delivery succeeded in {b:86.1%} of attempts in the systematic review - the highest single rate; some favour it first, particularly with a raised BMI. [GTG 42]', 'Humeral fracture is reported in {b:2% to 12%} of posterior arm deliveries; training reduces the rate. [GTG 42]', 'Rotational methods succeed in {b:62.4%} and carry lower fracture and injury rates. [GTG 42]'] },
                { h: 'Episiotomy', lines: ['It does not relieve the bony obstruction and does not reduce brachial plexus injury; cut one only when vaginal access for internal manoeuvres needs it. [D]'] },
            ] },
            { k: 'step', chip: 'FURTHER', sub: 'OPTIONS', lines: [
                'All-fours position if she is mobile, has no epidural and staff are few: {b:83%} success in one case series.',
                'Digital axillary traction of the posterior arm when standard manoeuvres have failed. [D]',
                '{r:Last resorts, weighing maternal morbidity [GPP]}: Zavanelli (head replaced, caesarean birth - {b:89%} success in case series), symphysiotomy, cleidotomy, abdominal rescue.',
            ], more: [
                {"h": "KEEP THE RESPONSE COORDINATED", "lines": ["Name shoulder dystocia clearly to the arriving team. Document the head and body birth times and which manoeuvres were used in which order. [RCOG GTG 42, 2026]", "There is no required 30-second wait at each manoeuvre. If one does not release the shoulders, move promptly to the next appropriate manoeuvre and avoid fundal pressure. [RCOG GTG 42, 2026]"]},
            ] },
            { k: 'final', lines: ['Delivered: neonatal review. Expect postpartum haemorrhage in {b:11%} and anal sphincter injury in {b:3.8%}.', 'Brachial plexus injury complicates {b:2.3% to 16%} of cases; most resolve - under {b:10%} leave permanent dysfunction beyond {g:12 months}.', 'Documentation accurate and comprehensive [GPP]: times, manoeuvres in order, which shoulder was anterior, who was present.'] },
        ],
        trap: '{r:Fundal pressure is never part of the drill} - it worsens impaction and injury. Suprapubic pressure only. [GTG 42]',
        walk: [
            { q: 'Head born but routine axial traction fails to deliver the shoulders?', sub: 'Shoulder dystocia. Note the time.', yes: 1, no: 4 },
            { q: 'Help summoned, pushing stopped, oxytocin off?', sub: 'Extra midwives, senior obstetrician, neonatal team, anaesthetist. {r:No fundal pressure.}', yes: 2, no: 5 },
            { q: 'McRoberts plus suprapubic pressure done and shoulders delivered with routine axial traction?', sub: 'Both thighs hyper-flexed; suprapubic pressure from the side of the fetal back. No fixed {g:30 s} wait.', yes: 7, no: 3 },
            { q: 'Internal manoeuvres done early and shoulders delivered?', sub: 'Enter posteriorly; rotate about {b:20°} (Woods or Rubin) or deliver the posterior arm.', yes: 7, no: 6 },
            { end: 'Not shoulder dystocia. Continue routine care.', tone: 'blue' },
            { end: 'Do this first: call everyone, stop pushing, stop the oxytocin infusion, note the time. {r:Only routine axial traction on the head; no fundal pressure.} [D]', tone: 'red' },
            { end: 'Further options: all-fours if mobile with no epidural; digital axillary traction of the posterior arm. {r:Last resorts, weighing maternal morbidity [GPP]:} Zavanelli, symphysiotomy, cleidotomy, abdominal rescue. [GTG 42]', tone: 'red' },
            { end: 'Delivered: neonatal review. Expect PPH in {b:11%} and anal sphincter injury in {b:3.8%}. Brachial plexus injury {b:2.3% to 16%}, most resolve. Document, debrief, and review. [GTG 42]', tone: 'green' },
        ],
        quiz: { q: 'The head delivers but the shoulders do not. First manoeuvre?', opts: ['Fundal pressure', 'McRoberts position with suprapubic pressure', 'Internal rotation of the posterior shoulder', 'Delivery of the posterior arm'], a: 1, why: 'McRoberts plus suprapubic pressure is first line; internal manoeuvres follow only if it fails. [GTG 42]', ref: 'RCOG GTG 42' },
        pearls: [
            'Head-to-body interval under {g:5 min} carries a very low risk of hypoxic injury. [GTG 42]',
            '{c:Early recourse to internal manoeuvres is now advised:} suprapubic pressure and McRoberts succeed less often than once taught. [GTG 42, 3rd ed]',
            '{c:Posterior arm delivery:} enter posteriorly, grasp the wrist, withdraw in a straight line.',
            '{c:It cannot be predicted or prevented:} all maternity staff train for it at least annually. [GTG 42]',
        ],
    },
    {
        id: 4, title: 'Diabetes in pregnancy', sub: 'Pre-existing and gestational, booking to birth', cat: 'Antenatal', code: 'NG3', checked: '9 Dec 2026',
        src: 'NICE NG3 (2020)', href: 'https://www.nice.org.uk/guidance/ng3/chapter/Recommendations',
        blocks: [
            { k: 'trigger', text: 'Pre-existing diabetes in pregnancy, or GDM risk factors at booking.' },
            { k: 'route', title: 'PRECONCEPTION (PRE-EXISTING)', lines: [
                'Folic acid {b:5 mg} daily until {g:12 weeks}; aim for HbA1c below {b:48 mmol/mol (6.5%)} before pregnancy; contraception until control is good. [NG3]',
                '{r:Stop ACE inhibitors and ARBs, and stop statins, before conception or as soon as pregnancy is confirmed. [NG3 1.1.24-25]}',
                'Retinal assessment at the first preconception appointment (unless done in the last {g:6 months}) - defer rapid glucose optimisation until after it. Renal assessment with albuminuria before stopping contraception; nephrologist if creatinine {b:120 micromol/L} or more. [NG3 1.1.30-33]',
            ], more: [
                { h: 'Insulin safety alert', lines: ['Insulin detemir (Levemir) is being discontinued from the end of December 2026: do not start pregnant women on it, and review anyone already using it for an alternative. [National Patient Safety Alert, in NG3]'] },
            ] },
            { k: 'route', title: 'GDM RISK FACTORS AT BOOKING', lines: [
                'BMI {b:30} or more; previous baby {b:4.5 kg} or more; previous GDM; first-degree relative with diabetes; high-prevalence ethnicity.',
                '{c:Any one factor:} 75-g 2-hour OGTT at {g:24 to 28 weeks}.',
                '{c:Previous GDM:} offer early glucose self-monitoring or an OGTT as soon as possible after booking. If the early OGTT is normal, repeat at {g:24 to 28 weeks}. [NG3]',
                '{r:Do not use HbA1c or standalone glucose tests to assess risk.} Routine glycosuria of 2+ once or 1+ twice warrants consideration of further testing. [NG3]',
            ], more: [
                {"h": "DISTINGUISH RISK ASSESSMENT FROM DIAGNOSTIC TESTING", "lines": ["At booking, check previous GDM independently from the other risk factors. It is the group offered early glucose self-monitoring or a prompt OGTT rather than routinely waiting until 24 to 28 weeks. [NICE NG3]", "Glycosuria on routine checks is not diagnostic. Consider further testing at 2+ on one occasion or 1+ on at least two occasions. [NICE NG3]"]},
            ] },
            { k: 'split',
                l: { t: 'PRE-EXISTING (TYPE 1 OR 2)', lines: [
                    'Folic acid {b:5 mg} daily until {g:12 weeks}; HbA1c below {b:48 mmol/mol} before pregnancy.',
                    'Retinal assessment at booking, at {g:16 to 20 weeks} if retinopathy, and at {g:28 weeks}; renal assessment if not done in the last {g:3 months}. [NG3]',
                    'Anomaly scan at {g:20 weeks} including the fetal heart ({b:4 chambers, outflow tracts, 3 vessels}). [NG3]',
                    'Growth and liquor scans every {g:4 weeks}, {g:28 to 36 weeks}. Isophane (NPH) first-choice basal insulin.',
                    '{c:Uncomplicated:} elective birth {g:37+0 to 38+6}.',
                ] },
                r: { t: 'GESTATIONAL', lines: [
                    '{c:Diagnose:} fasting {b:5.6} or more, or 2-hour {b:7.8 mmol/L} or more.',
                    'Refer to a dietitian; exercise such as a {g:30-minute} walk after meals. [NG3 1.2.16-17]',
                    'Fasting under {b:7.0}: diet and exercise; targets unmet in {g:1 to 2 weeks} → metformin; add insulin if still unmet. [NG3 1.2.18-21]',
                    'Fasting {b:7.0} or more, or {b:6.0 to 6.9} with macrosomia or hydramnios: insulin at once, with or without metformin. [NG3 1.2.22-23]',
                    'Birth no later than {g:40+6}.',
                ] } },
            { k: 'step', chip: 'TARGETS', sub: 'ALL DIABETES', lines: [
                'Fasting {b:5.3}; 1-hour {b:7.8}; 2-hour {b:6.4 mmol/L}.',
                '{c:On insulin:} keep above {b:4 mmol/L}.',
            ], more: [
                { h: 'Self-monitoring', lines: ['Type 1: test fasting, pre-meal, {g:1-hour} post-meal and bedtime every day. Type 2 or GDM on multiple daily insulin: the same profile. [NG3 1.3.1-2]', 'Type 1: offer blood ketone strips and a meter; test for ketonaemia and seek urgent advice if hyperglycaemic or unwell. Test ketones urgently in ANY pregnant diabetic who is hyperglycaemic or unwell. Suspected DKA: immediate admission for level {b:2} critical care. [NG3 1.3.21-24]'] },
            ] },
            { k: 'step', chip: 'LABOUR', sub: 'GLUCOSE CONTROL', lines: [
                'Hourly capillary glucose, keep {b:4 to 7 mmol/L}; IV dextrose + insulin infusion if outside that.',
                '{c:Under general anaesthesia:} glucose every {g:30 min}.',
                'Birth only where 24-hour neonatal resuscitation is available.',
                'Baby blood glucose at {g:2 to 4 hours} after birth.',
            ], more: [
                { h: 'Special situations', lines: ['Type 1 diabetes: consider IV dextrose and insulin from the onset of established labour. [NG3]', 'Steroids for fetal lung maturation are NOT withheld in diabetes: give extra insulin by an agreed protocol and monitor closely. Tocolysis is not withheld either. [NG3]', 'Type 1 diabetes: offer real-time continuous glucose monitoring (rtCGM) in pregnancy. [NG3]'] },
            ] },
            { k: 'step', chip: 'NEONATE', sub: 'HYPOGLYCAEMIA', lines: [
                'Feed within {g:30 minutes} of birth, then every {g:2 to 3 hours} until pre-feed glucose holds at {b:2.0 mmol/L} or more. [NG3 1.5.9]',
                'Tube feeding or IV dextrose only if below {b:2.0 mmol/L} on {b:2 consecutive} readings despite feeding support, abnormal signs, or the baby cannot feed. IV dextrose at once with clinical signs of hypoglycaemia. [NG3 1.5.10-11]',
                'Babies stay with their mothers; no community transfer before {g:24 hours} old and feeding well with maintained glucose. [NG3 1.5.6]',
            ], more: [
                {"h": "KEEP FEEDS AND GLUCOSE CHECKS COORDINATED", "lines": ["Start feeding early and record feeding and test times. Use a quality-controlled neonatal glucose method for the first check at two to four hours after birth. [NICE NG3]", "A symptomatic or unwell baby needs immediate assessment and treatment. Confirm stable glucose and adequate feeding before transfer to community care. [NICE NG3]"]},
            ] },
            { k: 'final', lines: ['After birth: stop GDM therapy at once [NG3 1.6.3]; pre-existing diabetes reduces insulin immediately, with a meal or snack before breastfeeds (hypoglycaemia risk). GDM: glucose before discharge, then fasting glucose at {g:6 to 13 weeks}.', 'Type 2 breastfeeding: metformin is fine immediately; avoid other oral agents. Remind GDM mothers of hyperglycaemia symptoms, recurrence risk, and testing when planning the next pregnancy. [NG3 1.6]'] },
        ],
        trap: 'Do not apply non-pregnant cut-offs to the OGTT: GDM is diagnosed at fasting {b:5.6 mmol/L} or {g:2-hour} {b:7.8 mmol/L} - lower thresholds than outside pregnancy. [NG3]',
        walk: [
            { q: 'Pre-existing diabetes (type 1 or 2)?', yes: 1, no: 4 },
            { q: 'Preconception or early pregnancy: folic acid {b:5 mg}, HbA1c below {b:48 mmol/mol}, ACE inhibitor, ARB and statin stopped, retinal assessment done?', sub: 'Folic acid until {g:12 weeks}. [NG3]', yes: 2, no: 7 },
            { q: 'Antenatal care in place?', sub: 'Anomaly scan at {g:20 weeks} with 4 chambers, outflow tracts and 3 vessels; growth and liquor scans every {g:4 weeks} from {g:28 to 36}; retinal review at {g:28 weeks}.', yes: 3, no: 8 },
            { q: 'Any complication (renal, retinopathy, poor control, macrosomia)?', sub: 'Uncomplicated pre-existing diabetes: elective birth {g:37+0 to 38+6}.', yes: 9, no: 10 },
            { q: 'GDM risk factor at booking?', sub: 'BMI {b:30}+, previous baby {b:4.5 kg}+, previous GDM, first-degree relative, high-prevalence ethnicity.', yes: 5, no: 14 },
            { q: 'OGTT (75 g) fasting {b:5.6} or more, or 2-hour {b:7.8 mmol/L} or more?', sub: 'OGTT at {g:24 to 28 weeks}; previous GDM: early self-monitoring or early OGTT, with repeat OGTT at {g:24 to 28} if the early OGTT is normal.', yes: 6, no: 11 },
            { q: 'Fasting {b:7.0} or more, or {b:6.0 to 6.9} with macrosomia or hydramnios?', yes: 12, no: 13 },
            { end: 'Do this first: folic acid {b:5 mg} daily, aim HbA1c below {b:48 mmol/mol}, contraception until control is good; stop ACE inhibitors, ARBs and statins; retinal and renal assessment before stopping contraception. [NG3]', tone: 'amber' },
            { end: 'Complete the antenatal checks: anomaly scan including the fetal heart, growth and liquor every {g:4 weeks}, retinal review. Isophane (NPH) is the first-choice basal insulin. [NG3]', tone: 'amber' },
            { end: 'Complicated pre-existing diabetes: individualised birth timing; consider earlier birth if there are metabolic or other maternal or fetal complications. [NG3]', tone: 'red' },
            { end: 'Uncomplicated: elective birth {g:37+0 to 38+6}. Labour: hourly glucose, keep {b:4 to 7 mmol/L}, dextrose and insulin infusion if outside. [NG3]', tone: 'green' },
            { end: 'OGTT below both thresholds (fasting under {b:5.6}, 2-hour under {b:7.8 mmol/L}): no GDM on this test. Repeat at 24 to 28 weeks if this was an early OGTT for previous GDM. [NG3]', tone: 'blue' },
            { end: 'Insulin at once, with or without metformin. Diet advice and exercise. Birth no later than {g:40+6}. [NG3 1.2.22-23]', tone: 'red' },
            { end: 'GDM, fasting under {b:7.0}: dietitian, {g:30-minute} walk after meals; if targets are unmet in {g:1 to 2 weeks}, metformin, then add insulin. Targets: fasting {b:5.3}, 1-hour {b:7.8}, 2-hour {b:6.4}. Birth no later than {g:40+6}. [NG3]', tone: 'amber' },
            { end: 'No routine risk-based OGTT if no risk factor at booking. Consider further testing if glycosuria at routine checks is 2+ once or 1+ on at least two occasions. [NG3]', tone: 'blue' },
        ],
        quiz: { q: 'A {b:75 g} OGTT at {g:24 to 28 weeks}: which result diagnoses gestational diabetes?', opts: ['Fasting {b:5.3 mmol/L}', 'Fasting {b:5.6 mmol/L}', '{g:2-hour} {b:7.0 mmol/L}', 'Only a {g:2-hour} of {b:11.1 mmol/L}'], a: 1, why: 'NG3 thresholds: fasting {b:5.6 mmol/L} or more, or {g:2-hour} {b:7.8 mmol/L} or more. [NG3 1.1]', ref: 'NICE NG3' },
        pearls: [
            '{c:OGTT diagnostic thresholds:} fasting {b:5.6}, 2-hour {b:7.8 mmol/L}.',
            '{c:Preconception HbA1c target:} below {b:48 mmol/mol (6.5%)}; folic acid {b:5 mg}.',
            'Metformin is the first-line drug in GDM; isophane the first-choice basal insulin.',
            'GDM treatment stops the moment the baby is born; test fasting glucose at {g:6 to 13 weeks}.',
        ],
    },
    {
        id: 1, title: 'Reduced fetal movements', sub: 'Exclude death, exclude compromise, find the cause', cat: 'Antenatal', code: 'GTG 57', checked: '9 Dec 2026',
        src: 'RCOG Green-top 57 (2026)', href: 'https://obgyn.onlinelibrary.wiley.com/doi/10.1111/1471-0528.70198',
        blocks: [
            { k: 'trigger', text: 'A woman reports reduced or changed fetal movements - including a sudden frantic, vigorous spell followed by a reduction.' },
            { k: 'step', chip: 'LISTEN', sub: 'HANDHELD DOPPLER', lines: [
                'Auscultate with a handheld Doppler, in the community or in hospital. [C]',
                'Check the rate against her pulse to tell the fetal heart from hers.',
                '{r:Fetal heart not heard: urgent ultrasound to confirm or exclude fetal death.}',
                '{c:No Doppler available, or a phone or virtual contact:} send her to the maternity unit now. [C]',
            ], more: [
                { h: 'Why this comes first', lines: ['RFM is the presenting symptom for about {b:half} of intrauterine fetal deaths; death itself is found in under {b:1%} of presentations. [GTG 57]', 'Once the heartbeat is confirmed, the aim shifts to excluding compromise and finding pregnancies at risk. [GTG 57]'] },
            ] },
            { k: 'step', chip: 'ASSESS', sub: 'HISTORY + EXAM', lines: [
                'How long movements have been reduced, any absent movements, first or recurrent episode; risk factors for stillbirth and FGR. [C]',
                'Symphysis-fundal height plotted on a growth chart (if she is not having serial scans), blood pressure, urinalysis. [C]',
                '{r:Do not attribute RFM to a raised BMI. [B]}',
                '{r:Do not attribute a change in movements to an anterior placenta. [C]}',
            ], more: [
                { h: 'The association', lines: ['RFM is linked to fetal growth restriction, an SGA fetus, placental insufficiency and congenital anomalies. [C]'] },
                { h: 'Risk factors with their odds', lines: ['Smoking aOR {b:2.96}; past medical history (diabetes, hypertension) aOR {b:2.35}; previous SGA baby or stillbirth aOR {b:2.10}; recurrent RFM aOR {b:1.60 to 8.04}; SFH below the {b:10th} centile aOR {b:15.43}. [GTG 57]'] },
                { h: 'Perception traps', lines: ['Movements do not decrease towards term - the myth that they do delays presentation. [GTG 57]', 'About {b:8%} of women who had a stillbirth had misread contractions as movements. [GTG 57]', 'Corticosteroids can dampen movements and CTG variability for about {g:2 days}. [GTG 57]', 'She feels {b:31} general movements an hour on average at term (range {b:16 to 45}); quiet spells over {g:90 minutes} are not normal sleep. [GTG 57]'] },
            ] },
            { k: 'step', chip: 'CTG', sub: 'FROM 26+0', lines: [
                'Computerised CTG to exclude acute fetal compromise once viability is confirmed, from {g:26+0 weeks}. [B]',
                '{r:CTG abnormal: discuss with a senior obstetrician; the birth decision weighs gestation against the degree of anomaly. [GPP]}',
                '{c:Suspected acute compromise:} expedite birth. Lesser concern: continue CTG with frequent reassessment (NICE CTG guidance).',
            ], more: [
                { h: 'Why computerised', lines: ['Objective analysis beats the eye: computerised interpretation after {g:26 weeks} predicts umbilical acidosis and low Apgar scores. [B]', 'A reactive trace carries a stillbirth rate of {b:1.9 per 1000}; a non-reactive one, {b:26 per 1000}. [GTG 57]', 'An abnormal CTG at presentation multiplies the odds of adverse outcome about {b:7-fold} (pooled aOR {b:3.65}). [GTG 57]'] },
                { h: 'Fetomaternal haemorrhage', lines: ['A non-reassuring or sinusoidal trace raises FMH: confirm with middle cerebral artery Doppler (sensitivity {b:100%}) or Kleihauer, and discuss with a senior obstetrician. [C]', 'Large FMH is rare - under {b:0.5%} of pregnancies - but RFM can be its presenting symptom. [GTG 57]'] },
            ] },
            { k: 'route', title: 'ULTRASOUND AFTER 28+0: CHECK INDICATION AND RECENT SCANS', lines: [
                'RFM persists despite a normal CTG. [B]',
                'Additional risk factors for FGR or stillbirth also support an ultrasound assessment. [GTG 57]',
                'Check for a suitable scan within the previous {g:2 weeks} when deciding whether to repeat it. No recent scan is not, by itself, an indication. [GTG 57]',
                'Scan at the earliest opportunity [GPP]: growth (AC and EFW), liquor volume, umbilical artery Doppler [C]; morphology if never done. [A]',
            ], more: [
                { h: 'Why not scan everyone', lines: ['AFFIRM ({b:385,552} women, 33 hospitals): scanning all RFM did not reduce stillbirth but did raise induction and caesarean rates; it takes {b:48} scans to find one extra SGA baby. So scan by indication. [GTG 57]'] },
                { h: 'What the scan adds', lines: ['The CTG excludes acute compromise; the scan looks for the chronic cause: growth restriction, low liquor and placental insufficiency on Doppler. [GTG 57]', 'Biophysical profile: insufficient evidence for routine use in RFM; fetal death after a normal BPP is rare. [B]', 'Cerebroplacental ratio: at {g:37 weeks} or more with normal growth, revealing a CPR below {b:1.1} to guide birth reduced severe neonatal morbidity (one RCT). [GTG 57]'] },
            ] },
            { k: 'split',
                l: { t: 'COMPROMISE FOUND', lines: ['SGA fetus, oligohydramnios or abnormal umbilical artery Doppler: manage under GTG 31 (SGA / FGR). [GPP]'] },
                r: { t: 'NO COMPROMISE', lines: ['Reassure: no indication to expedite birth. [A]', 'One episode with normal tests: adverse outcome is unlikely. [B]', 'At {g:39+0} or more, expediting birth does not appear to raise risk; decide individually with her. [A]', 'No kick charts after normal investigations - no data to support them. [C]'] } },
            { k: 'route', title: 'RECURRENT RFM (SECOND EPISODE OR MORE)', lines: [
                'Review the case to exclude predisposing causes. [C]',
                'Review gestation, CTG, risk factors and recent ultrasound when deciding on repeat imaging. [GTG 57]',
                '{c:Risk climbs:} stillbirth {b:1.4%} versus {b:0.6%}, FGR {b:44%} versus {b:10%} compared with a single episode. [GPP]',
                '{c:Induction at term with normal tests:} an individual decision by an experienced obstetrician, made with her.',
            ], more: [
                { h: 'What counts as recurrent', lines: ['No universal definition; one UK consensus uses {b:two or more} episodes within {g:21 days} after {g:26 weeks}. [GTG 57]'] },
            ] },
            { k: 'route', title: 'BEFORE 26+0, OR MOVEMENTS NEVER FELT', lines: [
                'Before {g:24+0}: confirm the heartbeat by Doppler. [GPP]',
                '{g:24+0 to 26+0}: Doppler plus a full stillbirth and early-FGR risk history; no routine CTG or USS unless FGR is suspected. [GPP]',
                'Never felt movements by {g:24 weeks}: anomaly scan if not already done, and consider fetal medicine referral - neuromuscular conditions present this way. [GPP]',
            ], more: [
                {"h": "BEFORE THE ROUTINE CTG THRESHOLD", "lines": ["Confirm the fetal heartbeat and review gestation and risk factors rather than using the later-pregnancy CTG pathway before 26 weeks. Escalate if the fetal heart cannot be identified. [RCOG GTG 57]", "If movements have never been felt by 24 weeks, confirm that the anomaly scan has been done and consider fetal medicine review. Give clear advice to call again if movements reduce or stop. [RCOG GTG 57]"]},
            ] },
            { k: 'route', title: 'SPECIAL SITUATIONS', lines: [
                '{c:Multiple pregnancy:} determine chorionicity [C] - RFM can herald twin-to-twin transfusion; CTG, growth, liquor and umbilical artery Doppler. [C]',
                'Excessive movements after {g:28 weeks}: a single frantic spell is linked to stillbirth [B]; CTG - normal: reassure; abnormal: senior review. [C]',
            ], more: [
                { h: 'Twins: the evidence', lines: ['In dichorionic twins after {g:34 weeks}, RFM was followed by perinatal death in {b:5 of 166} cases versus none of the controls. [GTG 57]'] },
            ] },
            { k: 'final', lines: ['Teach the pattern, not a number: regular movements mean wellbeing [B]; there is no evidence for counting to a set number. [A]', 'Audit standard: {b:100%} of confirmed RFM after {g:28+0} receive a CTG, and {b:100%} with persisting RFM or risk factors receive a scan. [GTG 57]'] },
        ],
        trap: 'A normal CTG does not close the episode. If movements stay reduced after {g:28+0}, review indications for ultrasound with Doppler and any suitable recent scan. Do not reassure on the trace alone. [GTG 57]',
        walk: [
            { q: 'Reduced or changed fetal movements reported?', sub: 'Including a sudden frantic spell then a reduction.', yes: 1, no: 6 },
            { q: 'Fetal heart heard on handheld Doppler (checked against her pulse)?', sub: 'No Doppler or a phone contact: send her to the unit now.', yes: 2, no: 7 },
            { q: '{g:26+0 weeks} or more?', yes: 3, no: 8 },
            { q: 'Computerised CTG normal?', sub: 'History, symphysis-fundal height, blood pressure, urinalysis first. {r:Do not blame raised BMI or an anterior placenta.}', yes: 4, no: 9 },
            { q: 'After {g:28+0}: is growth, fluid and Doppler ultrasound indicated after reviewing persistent RFM, additional risk factors and any suitable scan in the last {g:2 weeks}?', yes: 5, no: 11 },
            { q: 'Ultrasound shows SGA, oligohydramnios or abnormal umbilical artery Doppler?', sub: 'Growth (AC, EFW), liquor, umbilical artery Doppler.', yes: 10, no: 11 },
            { end: 'No RFM complaint. Reassure and advise her to report any change in movements. [GTG 57]', tone: 'blue' },
            { end: '{r:Urgent ultrasound to confirm or exclude fetal death.} [GTG 57]', tone: 'red' },
            { end: 'Before {g:26+0}: confirm the heartbeat. {g:24+0 to 26+0}: Doppler plus a full stillbirth and early-FGR risk history, no routine CTG or scan unless FGR suspected. Never felt movements by {g:24 weeks}: anomaly scan and consider fetal medicine. [GPP]', tone: 'amber' },
            { end: 'Abnormal CTG: discuss with a senior obstetrician. Suspected acute compromise: expedite birth. Lesser concern: continue CTG with frequent reassessment. [GPP]', tone: 'red' },
            { end: 'Compromise found: manage under GTG 31 (SGA / FGR). [GPP]', tone: 'red' },
            { end: 'No compromise: reassure, no indication to expedite birth. [A] Advise her to contact maternity services again if movements reduce or stop. For recurrent RFM, review causes and the need for repeat imaging; individualise decisions about birth. Stillbirth {b:1.4%} versus {b:0.6%}. [GPP]', tone: 'green' },
        ],
        quiz: { q: 'A woman at {g:31 weeks} reports reduced movements for the second time and has not had a recent growth scan. Her CTG is normal. What next?', opts: ['Reassure and discharge - the CTG is normal', 'Ultrasound scan for growth, liquor and Doppler', 'Repeat the CTG in one week', 'A kick chart for two weeks'], a: 1, why: 'With recurrent RFM after {g:28+0} and no suitable recent scan, a normal CTG is not enough: arrange ultrasound with Doppler. [B]', ref: 'RCOG GTG 57' },
        pearls: [
            'From {g:26+0}: computerised CTG. After {g:28+0} with persisting RFM or additional risk: consider ultrasound with Doppler, taking any suitable scan in the last two weeks into account. [B]',
            '{c:A reactive CTG:} stillbirth {b:1.9 per 1000}. Non-reactive: {b:26 per 1000}. [GTG 57]',
            '{c:Recurrent RFM:} FGR risk jumps from {b:10%} to {b:44%}. [GTG 57]',
            'Movements do not decrease near term - and a frantic spell followed by quiet is a warning, not a reassurance. [B]',
        ],
    },
    {
        id: 5, title: 'Ectopic pregnancy', sub: 'Expectant, methotrexate or surgery', cat: 'Early pregnancy', code: 'NG126 + GTG 21', checked: '9 Dec 2026',
        src: 'NICE NG126 + RCOG GTG 21', href: 'https://www.nice.org.uk/guidance/ng126/chapter/Management-of-tubal-ectopic-pregnancy',
        blocks: [
            { k: 'trigger', text: 'Confirmed or suspected tubal ectopic pregnancy.' },
            { k: 'step', chip: 'UNSTABLE', sub: 'OR RUPTURED', lines: [
                'Resuscitate and manage surgically.',
                'Laparoscopy whenever her condition and the complexity of the procedure allow, by a surgeon competent in laparoscopic surgery. [NG126 1.16]',
            ], more: [
                {"h": "ESCALATE ON SYMPTOMS AND CIRCULATION", "lines": ["New severe or worsening pain, syncope or haemodynamic compromise during follow-up needs urgent clinical assessment. An earlier low or falling hCG does not take priority over the clinical picture. [NICE NG126]", "Provide oral and written advice on whom to contact, when to attend urgently and how follow-up will work. [NICE NG126]"]},
            ] },
            { k: 'route', title: 'SURGERY FIRST LINE IF ANY OF', lines: [
                'Significant pain.',
                'Adnexal mass {b:35 mm} or more.',
                'Fetal heartbeat on scan.',
                'hCG {b:5,000 IU/L} or more.',
                'Cannot return for follow-up.',
            ], more: [
                { h: 'Which operation', lines: ['Salpingectomy is offered unless she has other risk factors for infertility (for example contralateral tube damage): then consider salpingotomy. [NG126]', 'After salpingotomy: up to {b:1 in 5} need further treatment (methotrexate and/or salpingectomy); hCG at day {g:7} then weekly until negative. [NG126]', 'After salpingectomy: urine pregnancy test at {g:3 weeks}; return if positive. [NG126]', 'Anti-D {b:250 IU} or more if RhD-negative at {g:12+0 to 12+6 weeks} having medical or surgical management. [NG126, updated 2026]'] },
            ] },
            { k: 'route', title: 'OFFER METHOTREXATE IF ALL MET', lines: [
                'Definite ectopic, viable intrauterine pregnancy excluded on scan.',
                'hCG below {b:1,500 IU/L}; no significant pain; unruptured; mass under {b:35 mm}; no heartbeat; able to return.',
                '{c:Dose:} {b:50 mg/m²} IM, single dose.',
                'hCG {b:1,500} to under {b:5,000 IU/L} with all criteria met: choice of methotrexate or surgery; warn of more chance of further intervention and urgent admission.',
            ], more: [
                {"h": "CONFIRM DIAGNOSIS AND FOLLOW-UP BEFORE METHOTREXATE", "lines": ["Do not give methotrexate at first presentation unless ectopic pregnancy is definitively diagnosed and viable intrauterine pregnancy has been excluded. [NICE NG126]", "Confirm that follow-up is feasible and discuss signs that need emergency assessment. At higher eligible hCG levels, discuss choice of surgery or methotrexate and the greater chance of further intervention with medical management. [NICE NG126]"]},
            ] },
            { k: 'step', chip: 'FOLLOW-UP', sub: 'AFTER METHOTREXATE', lines: [
                'hCG on day {g:4} and day {g:7}, then {g:weekly} until a negative result. [NG126 1.15.4]',
                'hCG plateaus or rises: reassess her condition for further treatment. [NG126 1.15.4]',
                'hCG fall under {b:15%} between day {g:4} and {g:7}: reassess clinically and discuss further treatment; repeat methotrexate may be an option if still eligible under the unit protocol. [NG126; GTG 21]',
                'Surgery instead if methotrexate is not acceptable. [NG126]',
            ], more: [
                { h: 'Before the first dose', lines: ['Methotrexate is offered only at a visit where the ectopic is definite and a viable intrauterine pregnancy has been excluded on scan. Use is off label. [NG126 1.15.1]', 'All eligibility criteria must be met: no significant pain, unruptured, mass under {b:35 mm}, no heartbeat, able to return. [NG126]'] },
                { h: 'Counselling', lines: ['With hCG {b:1,500} to under {b:5,000 IU/L}: methotrexate and surgery are both options; warn her there is more chance of further intervention and possible urgent admission. [NG126 1.15.3]'] },
            ] },
            { k: 'route', title: 'EXPECTANT MANAGEMENT', lines: [
                '{c:Offer it when:} clinically stable and pain free, tubal ectopic under {b:35 mm}, no heartbeat, hCG {b:1,000 IU/L} or less, able to return. [NG126 1.14.1]',
                'Consider it with hCG {b:1,000 to 1,500 IU/L} and the same other criteria. [NG126 1.14.2]',
                'hCG on days {g:2}, {g:4} and {g:7}: a fall of {b:15%} or more from the previous value each time means weekly hCG until negative (under {b:20 IU/L}). [NG126 1.14.3]',
                'Falls short of {b:15%}, static or rising: review her clinically and seek senior advice. [NG126 1.14.3]',
                '{c:Advise her:} expectant and medical management show no clear difference in resolution time or future fertility, on limited evidence. [NG126]',
            ], more: [
                {"h": "REVIEW EXPECTANT CARE AT EACH HCG STEP", "lines": ["Expectant care needs a stable, pain-free patient who can return. Date each planned blood test and agree who will check and act on it. [NICE NG126]", "If the fall is less than 15% between scheduled tests, or the result stalls or rises, review the condition and seek senior advice. Worsening symptoms need review even before the next scheduled test. [NICE NG126]"]},
            ] },
            { k: 'final', lines: ['Next pregnancy: she can self-refer to an early pregnancy assessment service with any early concerns. [NG126]', 'Anti-D: none up to {g:11+6 weeks}; RhD-negative at {g:12+0 to 12+6} having medical or surgical management: at least {b:250 IU}. No Kleihauer for FMH. [NG126 1.18, 2026]'] },
        ],
        trap: 'hCG behaviour alone never justifies methotrexate: treat only when the diagnosis is definite and a viable intrauterine pregnancy is excluded. [NG126]',
        walk: [
            { q: 'Unstable, or ruptured ectopic?', sub: 'Shock, severe pain or haemoperitoneum.', yes: 5, no: 1 },
            { q: 'Any of: significant pain, adnexal mass {b:35 mm} or more, fetal heartbeat, hCG {b:5,000 IU/L} or more, or cannot return for follow-up?', yes: 6, no: 2 },
            { q: 'Definite ectopic, viable intrauterine pregnancy excluded, hCG under {b:1,500 IU/L}, no significant pain, unruptured, no heartbeat, able to return?', sub: 'All must be met for methotrexate.', yes: 7, no: 3 },
            { q: 'hCG {b:1,500} to under {b:5,000 IU/L} with the other methotrexate criteria met?', yes: 8, no: 4 },
            { q: 'Pain free, stable, mass under {b:35 mm}, no heartbeat, hCG {b:1,000 IU/L} or less, able to return?', sub: 'Expectant management. Consider it with hCG {b:1,000 to 1,500 IU/L} and the same other criteria.', yes: 9, no: 10 },
            { end: 'Resuscitate and manage surgically. Laparoscopy whenever her condition and the complexity of the procedure allow, by a surgeon competent in laparoscopic surgery. [NG126 1.16]', tone: 'red' },
            { end: 'Surgery first line. Laparoscopy where possible. [NG126]', tone: 'red' },
            { end: 'Methotrexate {b:50 mg/m²} IM, single dose. hCG on day {g:4} and day {g:7}, then weekly until negative. Fall under {b:15%} between day {g:4} and {g:7}: reassess for further treatment. Repeat methotrexate is an option only if appropriate under the unit protocol. Plateau or rise also needs reassessment. [NG126 1.15.4; GTG 21]', tone: 'amber' },
            { end: 'Choice of methotrexate or surgery. Warn of more chance of further intervention and urgent admission with methotrexate. [NG126]', tone: 'amber' },
            { end: 'Expectant: hCG on days {g:2}, {g:4} and {g:7}. A fall of {b:15%} or more each time: weekly hCG until under {b:20 IU/L}. Falls short, static or rising: clinical review and senior advice. [NG126 1.14.3]', tone: 'green' },
            { end: 'Discuss surgery or methotrexate as the criteria allow; seek senior advice. Do not give methotrexate on hCG behaviour alone. [NG126]', tone: 'amber' },
        ],
        quiz: { q: 'After methotrexate, the day {g:4} to day {g:7} hCG falls by {b:9%}. Next step?', opts: ['Continue weekly hCG - she is responding', 'Reassess and consider a second dose if she remains eligible', 'Immediate laparoscopy', 'No further follow-up needed'], a: 1, why: 'An inadequate fall needs clinical reassessment and a decision on further treatment. Repeat methotrexate is an option if the patient remains eligible and the local protocol supports it. [NG126; RCOG GTG 21]', ref: 'RCOG GTG 21' },
        pearls: [
            '{c:The three numbers:} hCG {b:1,500} (methotrexate) / {b:5,000} (surgery) / {b:35 mm} mass.',
            'Methotrexate {b:50 mg/m²} IM; the day {g:4}-to-{g:7} hCG fall must be at least {b:15%}.',
            '{r:No methotrexate at the first visit unless the diagnosis is definite and a viable intrauterine pregnancy is excluded. [NG126]}',
        ],
    },
    {
        id: 6, title: 'Eclampsia and magnesium sulfate', sub: 'First aid, loading, recurrence, toxicity', cat: 'Intrapartum and emergencies', code: 'GTG 10A + NG133', checked: '9 Dec 2026',
        src: 'RCOG GTG 10A + NICE NG133 + BNF + WHO 2015 (calcium gluconate)', href: 'https://www.nice.org.uk/guidance/ng133/chapter/Recommendations',
        blocks: [
            { k: 'trigger', text: 'A convulsion in pregnancy, in labour or after birth - or severe pre-eclampsia at risk of a fit.' },
            { k: 'step', chip: 'FITTING NOW', sub: 'FIRST AID', lines: [
                'Do not leave her alone. Call the anaesthetist and senior obstetrician.',
                'Make it safe, protect from injury. Left lateral position, oxygen.',
                'Check airway, breathing, pulse and BP. Pulse oximetry.',
            ], more: [
                { h: 'While the fit runs', lines: ['Most eclamptic fits are self-limiting over a minute or two; first aid is protection, position and oxygenation while it passes. (Standard practice, for your review.)', 'Eclampsia can present antenatally, in labour or after birth - a postpartum fit is still eclampsia until proven otherwise. (For your review.)'] },
            ] },
            { k: 'step', chip: 'MAGNESIUM', sub: 'LOADING', lines: [
                'Loading dose {b:4 g} IV over {g:5 to 15 min}.',
                'Then {b:1 g/hour} IV for {g:24 hours} after the last fit. [NICE NG133 1.8.4]',
                '{t:Magnesium is first line - not diazepam or phenytoin.}',
            ], more: [
                { h: 'The evidence', lines: ['The Collaborative Eclampsia Trial regimen: loading {b:4 g} IV over {g:5 to 15 min}, then {b:1 g/hour} for {g:24 hours}; if she has fitted, continue for {g:24 hours} after the last fit. [NG133 1.8.4]', 'Use the current NICE NG133 regimen and monitor for toxicity. [NG133 1.8.4]', 'In the trial, magnesium halved the recurrence rate versus diazepam and phenytoin, with fewer maternal deaths and better neonatal outcomes - the basis for first-line use. [Collaborative Eclampsia Trial, Lancet 1995]'] },
                { h: 'Without a fit', lines: ['Critical care, severe pre-eclampsia, birth planned within {g:24 hours}: consider magnesium. [NG133 1.8.2]', 'Consider it too with any of: ongoing or recurring severe headache, visual scotomata, nausea or vomiting, epigastric pain, oliguria with severe hypertension, worsening bloods (rising creatinine or transaminases, falling platelets). [NG133 1.8.3]', 'Severe hypertension or severe pre-eclampsia with a current or previous eclamptic fit: give it. [NG133 1.8.1]', 'MHRA: prolonged or repeated use (over {g:5 to 7 days}) can cause neonatal skeletal effects and hypocalcaemia or hypermagnesaemia - monitor the neonate. [NG133]'] },
            ] },
            { k: 'step', chip: 'FITS AGAIN', sub: 'RECURRENT', lines: [
                'Further bolus {b:2 to 4 g} IV over {g:5 to 15 min}. [NG133 1.8.4]',
                '{c:Do not substitute diazepam, phenytoin or another anticonvulsant for magnesium sulfate.} [NICE NG133 1.8.5]',
                '{r:Ongoing seizures despite magnesium:} urgent senior obstetric, anaesthetic and critical care review for airway support and a refractory-seizure plan.',
            ], more: [
                {"h": "WHEN A SEIZURE RECURS", "lines": ["Check airway and breathing, call for anaesthetic help, and give the additional magnesium bolus recommended by NICE. Keep monitoring respiration, urine output and reflexes. [NICE NG133 1.8.4]", "If seizures persist despite magnesium, escalate urgently for airway support and senior critical care review. Do not substitute diazepam, phenytoin or another anticonvulsant for magnesium. [NICE NG133 1.8.5]"]},
            ] },
            { k: 'step', chip: 'TOXICITY', sub: 'MONITOR', lines: [
                'Urine output, tendon reflexes, respiratory rate and SpO₂ regularly.',
                'Urine output below {b:20 ml/hour} or lost reflexes: halt the infusion.',
                'Respiratory depression (under {b:16 breaths/min}): give no more magnesium; calcium gluconate {b:1 g (10 ml of 10%)} IV over {g:10 min}. [WHO 2015]',
            ], more: [
                { h: 'Toxicity watch', lines: ['Lost tendon reflexes are an early warning of magnesium toxicity; respiratory depression follows. (Standard pharmacology, for your review.)', 'Renal impairment raises magnesium levels: watch urine output closely and review the infusion. (For your review.)', 'Calcium gluconate {b:1 g (10 ml of 10%)} IV over {g:10 min} is the antidote for respiratory depression (breathing under {b:16/min}): stop magnesium first. [WHO 2015] Some product literature (WHO-prequalified SPC) gives the same {b:1 g} over {g:3 min}; the WHO guide says {g:10 min}.'] },
            ] },
            { k: 'final', lines: ['Treat severe hypertension immediately with labetalol, oral nifedipine or IV hydralazine. [NG133 1.8.6] Plan birth once she is stable.'] },
        ],
        trap: 'Diazepam is not the treatment. Magnesium sulfate is the anticonvulsant of choice - a recurrent fit gets a further {b:2 to 4 g} bolus, not a benzodiazepine first. [NG133]',
        walk: [
            { q: 'Is she fitting now?', sub: 'Never leave her alone.', yes: 1, no: 2 },
            { q: 'Airway, breathing, circulation checked and magnesium loading started?', sub: 'Left lateral, oxygen, pulse oximetry, BP. Call the anaesthetist and senior obstetrician. Loading {b:4 g} IV over {g:5 to 15 min}.', yes: 3, no: 5 },
            { q: 'Severe hypertension or severe pre-eclampsia at risk of a fit?', yes: 6, no: 4 },
            { q: 'Does she fit again?', sub: 'Magnesium infusion {b:1 g/hour} for {g:24 hours} after the last fit. [NICE NG133 1.8.4]', yes: 7, no: 8 },
            { end: 'Not eclampsia. Treat as pre-eclampsia (Algorithm 7) and keep watching for impending eclampsia. [NG133]', tone: 'blue' },
            { end: 'Do this first: make it safe, left lateral, oxygen, check airway and breathing, then magnesium {b:4 g} IV over {g:5 to 15 min}. {t:Magnesium is first line, not diazepam or phenytoin.} [NG133]', tone: 'red' },
            { end: 'Give IV magnesium sulfate, and treat severe hypertension immediately with labetalol, oral nifedipine or IV hydralazine. Plan birth once stable. [NG133 1.8.6]', tone: 'amber' },
            { end: 'Further bolus {b:2 to 4 g} IV over {g:5 to 15 min}. [NG133 1.8.4] Ongoing seizures despite magnesium: urgent senior anaesthetic and critical care review for airway support and a refractory-seizure plan.', tone: 'red' },
            { end: 'Monitor urine output, tendon reflexes, respiratory rate and SpO₂. Urine output below {b:20 ml/hour} or lost reflexes: halt the infusion. Respiratory depression (under {b:16 breaths/min}): no more magnesium, calcium gluconate {b:1 g (10 ml of 10%)} IV over {g:10 min}. [WHO 2015] Treat severe hypertension; plan birth once stable. [NICE NG133]', tone: 'green' },
        ],
        quiz: { q: 'A woman with severe pre-eclampsia has a tonic-clonic fit. First-line drug?', opts: ['Diazepam {b:10 mg} IV', 'Magnesium sulfate {b:4 g} IV over {g:5 to 15 min}', 'Phenytoin loading', 'Lorazepam {b:4 mg} IV'], a: 1, why: 'Loading {b:4 g} IV over {g:5 to 15 min}, then {b:1 g/hour} for {g:24 hours}. [NG133 1.8.4]', ref: 'NICE NG133' },
        pearls: [
            'Magnesium sulfate is the anticonvulsant of choice in eclampsia - not diazepam or phenytoin. [A]',
            '{c:Recurrent fit:} further {b:2 to 4 g} IV over {g:5 to 15 min}. [NICE NG133 1.8.4]',
            '{c:The antidote:} calcium gluconate {b:1 g (10 ml of 10%)} IV over {g:10 min}. [WHO 2015]',
            'Urine output below {b:20 ml/hour}: stop the magnesium.',
        ],
    },
    {
        id: 7, title: 'Pre-eclampsia and severe hypertension', sub: 'The three BP thresholds and what each triggers', cat: 'Antenatal', code: 'NG133', checked: '9 Dec 2026',
        src: 'NICE NG133 + BNF (labetalol infusion)', href: 'https://www.nice.org.uk/guidance/ng133/chapter/Recommendations',
        blocks: [
            { k: 'trigger', text: 'New hypertension after {g:20 weeks}, with or without proteinuria.' },
            { k: 'route', title: 'PREVENT: ASPIRIN FROM 12 WEEKS', lines: [
                'Aspirin {b:75 to 150 mg} once daily from {g:12 weeks} until birth for anyone at high risk. [NG133 1.1]',
                '{c:High risk (any one):} hypertensive disease in a previous pregnancy, chronic kidney disease, autoimmune disease (SLE, antiphospholipid), type 1 or 2 diabetes, chronic hypertension.',
                '{c:Moderate risk (two or more):} first pregnancy, age {b:40} or more, pregnancy interval over {b:10 years}, BMI {b:35} or more at booking, family history of pre-eclampsia, multifetal pregnancy.',
            ], more: [
                {"h": "MAKE THE ASPIRIN DECISION AT BOOKING", "lines": ["Check whether there is one high-risk factor or more than one moderate-risk factor, and offer 75 to 150 mg daily from 12 weeks until birth to eligible patients. [NICE NG133]", "Explain that prophylaxis reduces risk but does not rule out pre-eclampsia. Give clear advice about symptoms requiring urgent assessment, such as severe headache, visual disturbance or severe subcostal pain. [NICE NG133]"]},
            ] },
            { k: 'route', title: 'DIAGNOSIS', lines: [
                'New hypertension after {g:20 weeks} plus proteinuria, maternal organ dysfunction or uteroplacental dysfunction. Proteinuria: PCR {b:30 mg/mmol} or more or ACR {b:8 mg/mmol} or more. [NG133]',
                'Interpret proteinuria with a full clinical review; if the result is borderline or the picture does not fit, retest on a new sample. [NG133]',
                'Offer PlGF-based testing to help rule pre-eclampsia in or out with suspected preterm pre-eclampsia, between {g:20 and 36+6 weeks}. [NG133]',
            ], more: [
                {"h": "DO NOT WAIT FOR PROTEINURIA WHEN ORGAN FEATURES ARE PRESENT", "lines": ["Review platelets, renal and liver function, neurological symptoms and fetal/placental findings alongside blood pressure and proteinuria. [NICE NG133]", "Use PlGF-based testing for suspected preterm disease in the recommended window as an adjunct to assessment, not a substitute for acting on severe features. [NICE NG133]"]},
            ] },
            { k: 'route', title: 'ADMIT IF ANY CONCERN', lines: [
                'Sustained systolic {b:160 mmHg} or diastolic {b:110 mmHg} or more.',
                'Creatinine {b:90 micromol/L} or more, ALT over {b:70 IU/L} (or twice normal), platelets below {b:150,000/microlitre}.',
                'Signs of impending eclampsia or pulmonary oedema; suspected fetal compromise.',
                'fullPIERS (any gestation) or PREP-S (up to {g:34 weeks}) risk models can guide place of care - they predict maternal outcomes, not the baby\'s. [NG133 1.5.3]',
            ], more: [
                {"h": "ESCALATE ON THE CLINICAL PICTURE", "lines": ["Severe-range systolic or diastolic blood pressure, worsening labs, neurological symptoms or suspected fetal compromise need prompt senior assessment. [NICE NG133]", "Risk scores can help guide the place of care, but do not replace repeated clinical assessment and do not predict fetal outcomes. [NICE NG133]"]},
            ] },
            { k: 'route', title: 'SEVERE: BP 160/110 OR MORE', lines: [
                'Admit. Treat immediately with oral or IV labetalol, IV hydralazine, or oral nifedipine. Target {b:135/85 mmHg} or less. [NG133 1.8.6]',
                '{c:Labetalol infusion (BNF):} {b:20 mg/hour}, doubled every {g:30 min} if needed ({b:40, 80, 160}). Maximum {b:160 mg/hour}.',
                'BP every {g:15 to 30 min} until below {b:160/110}, then at least {b:4 times daily} as an inpatient. [NG133 table 2]',
                'Bloods (FBC, liver, renal) {b:3 times a week} while severe. Ultrasound at diagnosis, then every {g:2 weeks} if normal; CTG at diagnosis. [NG133 table 2]',
                'Give IV magnesium sulfate for eclampsia; consider it for severe pre-eclampsia with birth planned within 24 hours or concerning features, per critical-care guidance. Severe BP alone is not an automatic indication. [NG133 1.8.1–3]',
                '{r:No volume expansion unless IV hydralazine is given} - up to {b:500 ml} crystalloid with the first dose. Limit maintenance fluids to {b:80 ml/hour}.',
            ], more: [
                { h: 'Why fluids are limited', lines: ['Fluid restriction lowers the risk of pulmonary oedema in severe pre-eclampsia; expansion is reserved for the vasodilatation that IV hydralazine causes. [NG133]'] },
            ] },
            { k: 'step', chip: 'BP 140/90+', sub: 'SUSTAINED', lines: [
                'Offer treatment while BP stays above {b:140/90}. First choice: labetalol. If unsuitable: nifedipine. If both unsuitable: methyldopa. [NG133 1.5.6]',
                'Target BP {b:135/85 mmHg} or less. [NG133]',
                'BP at least every {g:48 hours}; FBC, liver and renal function {b:twice a week}; ultrasound at diagnosis then every {g:2 weeks}; CTG at diagnosis, then if indicated. [NG133 table 2]',
            ], more: [
                { h: 'Gestational hypertension without proteinuria', lines: ['Same treatment thresholds and targets as pre-eclampsia; PlGF testing helps clarify whether it is pre-eclampsia. [NG133]', 'No planned early birth before {g:37 weeks} with BP below {b:160/110} and no other indications; from {g:37 weeks}, agree timing with the senior obstetrician. [NG133]'] },
            ] },
            { k: 'step', chip: 'PLAN', sub: 'BIRTH IN PRE-ECLAMPSIA', lines: [
                'Before {g:34 weeks}: continue surveillance unless there are indications for early birth; offer IV magnesium sulfate and antenatal corticosteroids if early birth is planned. [NG133 table 3]',
                '{g:34 to 36+6 weeks}: consider planned early birth by her and the baby\'s condition, comorbidities, twins and neonatal beds; consider corticosteroids. [NG133 table 3]',
                '{g:37 weeks} onwards: initiate birth within {g:24 to 48 hours}. [NG133 table 3]',
            ], more: [
                {"h": "WRITE DOWN THRESHOLDS FOR EARLY BIRTH", "lines": ["When managing before 37 weeks, document maternal and fetal thresholds for planned early birth. Include progressive organ dysfunction, neurological features, abruption or compromise as applicable. [NICE NG133]", "Involve a senior obstetrician and the anaesthetic and neonatal teams as appropriate. Do not delay indicated birth just to complete surveillance. [NICE NG133]"]},
            ] },
            { k: 'step', chip: 'AFTER', sub: 'BIRTH', lines: [
                'BP {b:4 times daily} as an inpatient; at least once on {g:day 3 to 5}; alternate days until normal. Start treatment if {b:150/100} or more. [NG133 1.5.13-14]',
                'Ask about severe headache and epigastric pain every time BP is measured. [NG133 1.5.15]',
                'Consider reducing treatment below {b:140/90}; reduce below {b:130/80}. Stop methyldopa within {g:2 days} of birth. [NG133]',
                'Bloods (platelets, transaminases, creatinine) at {g:48 to 72 hours} after birth; if normal, no repeats. [NG133 1.5.23]',
                'Transfer to community care when asymptomatic, BP {b:150/100} or less, bloods stable; written care plan. GP or specialist review at {g:2 weeks} if still on treatment, and at {g:6 to 8 weeks} for everyone. [NG133]',
            ], more: [
                { h: 'Recurrence to quote her', lines: ['Pre-eclampsia again next time: about {b:16%} (1 in 6); {b:33%} (1 in 3) if this birth was at {g:28 to 34 weeks}; {b:23%} (1 in 4) if {g:34 to 37 weeks}. [NG133 1.10]', 'Gestational hypertension again: about {b:9%} (1 in 11) after pre-eclampsia. [NG133 1.10]', 'Long term: pre-eclampsia raises future cardiovascular risk roughly {b:1.5 to 3 times} and future hypertension {b:2 to 5 times}: GP discussion on smoking, weight and lifestyle. [NG133 1.10]'] },
            ] },
            { k: 'final', lines: ['Below {b:140/90}: routine monitoring. With any hypertensive disorder, aim for {b:135/85 mmHg}.', '{r:No steroids to treat HELLP itself.} Early birth before {g:34 weeks}: consider pre-pregnancy counselling before the next pregnancy. [NG133]'] },
        ],
        flags: [
            'Sustained systolic {b:160 mmHg} or diastolic {b:110 mmHg} or more: admit. [NG133 1.5.2]',
            'New persistent rise in creatinine ({b:90 micromol/L} or more), ALT over {b:70 IU/L}, or platelets under {b:150}. [NG133 1.5.2]',
            '{c:Impending eclampsia:} ongoing or recurring severe headache, visual scotomata, nausea or vomiting, epigastric pain, oliguria with severe hypertension. [NG133 1.8.3]',
            'Impending pulmonary oedema, or suspected fetal compromise. [NG133 1.5.2]',
        ],
        walk: [
            { q: 'New hypertension at {g:20+0 weeks} or more?', sub: 'The first question in the pathway.', yes: 1, no: 6 },
            { q: 'Sustained BP {b:160/110 mmHg} or more?', sub: 'Check it is sustained, not a single reading.', yes: 7, no: 2 },
            { q: 'Proteinuria, or organ involvement, or FGR?', sub: 'PCR {b:30 mg/mmol}+, or platelets down, creatinine up, ALT up, neurological features, or fetal growth restriction.', yes: 3, no: 8 },
            { q: 'Any severe feature right now?', sub: 'Sustained systolic {b:160+} or diastolic {b:110+}, creatinine {b:90+}, ALT {b:70+}, platelets under {b:150}, impending eclampsia or pulmonary oedema, fetal compromise.', yes: 9, no: 4 },
            { q: '{g:37+0 weeks} or more?', yes: 10, no: 5 },
            { q: '{g:34+0 to 36+6 weeks}?', yes: 11, no: 12 },
            { end: 'Not the pre-eclampsia pathway. Confirm what it is: chronic hypertension (known, or before {g:20 weeks}) or white-coat - use ABPM or HBPM if needed. [NG133]', tone: 'blue' },
            { end: 'SEVERE hypertension: admit and treat immediately with ONE of labetalol (oral or IV), oral nifedipine, or IV hydralazine; target {b:135/85 mmHg} or less. Up to {b:500 ml} crystalloid only with the first IV hydralazine dose; maintenance fluids at most {b:80 ml/hour}. [NG133 1.8.6-1.8.12]', tone: 'red' },
            { end: 'Gestational hypertension so far: keep monitoring BP, urine and bloods - pre-eclampsia can still develop. Admit if any concern from the 1.5.2 list appears. [NG133]', tone: 'amber' },
            { end: 'Severe disease: admit. A senior obstetrician decides timing of birth; discuss with the anaesthetic and neonatal teams; steroids if birth is likely within {g:7 days}; {r:no steroids to treat HELLP.} [NG133 1.5.8-1.8.10]', tone: 'red' },
            { end: 'Pre-eclampsia at {g:37+0} or more: initiate birth within {g:24 to 48 hours}. [NG133 Table 3]', tone: 'green' },
            { end: '{g:34+0 to 36+6}: continue surveillance unless there is an indication for planned early birth; weigh her condition, comorbidities, multifetal pregnancy and neonatal cots; consider steroids. [NG133 Table 3]', tone: 'amber' },
            { end: 'Before {g:34 weeks}: continue surveillance unless there is an indication for planned early birth; offer IV magnesium sulfate and a course of corticosteroids in line with NG25. [NG133 Table 3]', tone: 'teal' },
        ],
        calc: [
            { name: 'MAGNESIUM SULFATE', lines: [
                'Loading {b:4 g} IV over {g:5 to 15 min}, then {b:1 g/hour} for {g:24 hours} - or {g:24 hours} after the last fit. [NG133 1.8.4]',
                '{c:Recurrent fit:} further {b:2 to 4 g} IV over {g:5 to 15 min}. [NG133 1.8.4]',
                '{c:When to give in severe pre-eclampsia:} if birth is planned within {g:24 hours}, or eclampsia, or critical care with a severe feature. [NG133 1.8.1-1.8.3]',
                '{c:Monitor:} BP, respiratory rate, urine output, patellar reflexes; lost reflexes warn of overdosage. [BNF]',
                '{c:MHRA:} use beyond {g:5 to 7 days} risks neonatal skeletal effects, hypocalcaemia and hypermagnesaemia. [NG133 1.8.4]',
            ] },
            { name: 'SEVERE BP TREATMENT', lines: [
                '{c:Treat immediately with ONE of:} labetalol (oral or IV), oral nifedipine, or IV hydralazine. [NG133 1.8.6]',
                '{c:Target BP:} {b:135/85 mmHg} or less. [NG133 1.5]',
                '{c:Only with the FIRST IV hydralazine dose:} up to {b:500 ml} crystalloid; no other volume expansion in severe pre-eclampsia. [NG133 1.8.8, 1.8.11]',
                'Limit maintenance fluids to {b:80 ml/hour} unless there are ongoing losses such as haemorrhage. [NG133 1.8.12]',
                '{c:Non-severe hypertension:} labetalol first line; nifedipine if unsuitable; methyldopa if neither suits. [NG133 1.5]',
                'Doses per product information and local protocol - NG133 names the drugs and targets, not the doses.',
            ] },
        ],
        cmp: { title: 'WHERE THEY DIFFER: MAGNESIUM', lsrc: 'NICE NG133 (2019, updated 2023)', llines: [
            'Loading {b:4 g} over {g:5 to 15 min}; recurrent fit: further {b:2 to 4 g} over {g:5 to 15 min}. [1.8.4]',
            '{c:Defines severe pre-eclampsia with laboratory thresholds:} creatinine {b:90+}, ALT {b:70+}, platelets under {b:150}. [1.5.2]',
        ], rsrc: 'RCOG GTG 10A (2016; withdrawn 2024, still quoted)', rlines: [
            'Same Collaborative Trial loading; recurrent fit: further {b:2 g} bolus or increase the infusion. [GTG 10A]',
            'Covers eclampsia only - no pre-eclampsia thresholds; use NG133 for those.',
        ] },
        trap: 'Proteinuria is not required for the diagnosis: new hypertension with thrombocytopenia, renal or liver involvement, neurological features or FGR is pre-eclampsia even without it. [NG133]',
        quiz: { q: 'Which finding alone makes hypertension in pregnancy severe?', opts: ['BP {b:140/90 mmHg} on two occasions', 'BP {b:160/110 mmHg} or more', 'PCR {b:30 mg/mmol}', 'Any proteinuria with normal BP'], a: 1, why: 'Severe hypertension is {b:160/110 mmHg} or more - it triggers urgent treatment and admission. [NG133]', ref: 'NICE NG133' },
        pearls: [
            '{c:The three thresholds:} treat from {b:140/90}, treat after birth from {b:150/100}, emergency from {b:160/110}.',
            'Labetalol is first line; methyldopa is third choice. [NG133]',
            '{c:NG133 gives no IV doses:} the labetalol infusion schedule comes from the BNF.',
            'Offer PlGF-based testing to help diagnose pre-eclampsia in gestational hypertension. [NG133]',
        ],
    },
    {
        id: 8, title: 'Induction of labour', sub: 'Bishop score decides the method', cat: 'Intrapartum and emergencies', code: 'NG207', checked: '9 Dec 2026',
        src: 'NICE NG207 (2021)', href: 'https://www.nice.org.uk/guidance/ng207/chapter/Recommendations',
        blocks: [
            { k: 'trigger', text: 'Induction of labour is being offered or considered.' },
            { k: 'route', title: 'HER DECISION, RECORDED', lines: [
                'She can proceed with, delay, decline or stop an induction at any point. Respect the decision even if you disagree; record it in her notes. [NG207 1.1]',
                '{c:Pain relief during induction:} simple analgesia, labour in water, and epidural analgesia are all options - discuss them early. [NG207 1.5]',
            ], more: [
                {"h": "AGREE OPTIONS IF LABOUR DOES NOT START", "lines": ["Discuss before induction that it may not work. If it does not, reassess the patient, pregnancy and fetal wellbeing and agree the next step. [NICE NG207]", "Options may include a rest period and reassessment, expectant management, another attempt or caesarean birth. The clinical circumstances and patient's preference guide the choice. [NICE NG207]"]},
            ] },
            { k: 'step', chip: 'BEFORE', sub: 'YOU OFFER', lines: [
                'Discuss why it is offered, the options, and that drugs can cause hyperstimulation.',
                'From {g:41+0 weeks}: induction may lower the risk of stillbirth and neonatal death; she decides.',
                'Offer a membrane sweep after {g:39+0 weeks} (with consent).',
                '{c:Term prelabour rupture of membranes:} expectant for up to {g:24 hours}, or induce as soon as possible.',
                '{c:PPROM:} no induction before {g:34+0 weeks} without other obstetric reasons.',
                '{c:Check her scans:} no low-lying placenta before a sweep or induction.',
                '{c:Term PROM with a positive GBS test this pregnancy:} immediate induction or caesarean.',
                '{c:Before starting:} assess the level and stability of the fetal head, scan if any doubt about presentation, record the Bishop score, and confirm a normal CTG with no significant contractions. CTG facilities must be on hand wherever induction starts. [NG207 1.5.1-2]',
            ], more: [
                { h: 'Membrane sweep', lines: ['A sweep after {g:39+0 weeks} can start labour and reduce the need for formal induction; it needs her consent. [NG207]'] },
                { h: 'Term PROM choices', lines: ['At {g:37+0} or more she chooses expectant care for up to {g:24 hours} or induction as soon as possible; offer induction if labour has not started by about {g:24 hours}. [NG207]'] },
            ] },
            { k: 'step', tone: 'amber', chip: 'SCAR', sub: 'PREVIOUS CAESAREAN', lines: [
                '{c:Discuss:} more emergency caesarean and a risk of uterine rupture.',
                '{r:Dinoprostone and misoprostol are contraindicated on their licence with a uterine scar. A mechanical method may be suitable.}',
                'Offer a choice of induction or planned caesarean birth.',
            ], more: [
                {"h": "DISCUSS A UTERINE SCAR BEFORE CHOOSING A METHOD", "lines": ["Discuss risks of rupture and emergency caesarean and compare induction with planned caesarean. Record the patient's preference. [NICE NG207]", "Discuss suitability of a mechanical method and its infection risk. Do not use dinoprostone or misoprostol contrary to the scar contraindication in their marketing authorisations. [NICE NG207]"]},
            ] },
            { k: 'step', chip: 'FGR', sub: 'COMPROMISED', lines: [
                '{r:Fetal growth restriction with confirmed fetal compromise: do not induce - offer caesarean birth.}',
                '{c:Breech:} induction is not generally recommended; consider it only after senior review. [NG207]',
            ], more: [
                {"h": "CHECK WHETHER LABOUR IS APPROPRIATE AT ALL", "lines": ["Confirmed fetal compromise with growth restriction is a reason to offer caesarean rather than induction. Reassess fetal wellbeing before starting. [NICE NG207]", "Induction for breech is generally not recommended. If considered, discuss circumstances, options and risks with the senior obstetric team. [NICE NG207]"]},
            ] },
            { k: 'split',
                l: { t: 'BISHOP 6 OR LESS', lines: ['Vaginal dinoprostone (tablet, gel or controlled-release), or low-dose oral misoprostol {b:25 microgram} tablets.', 'Consider a balloon catheter or osmotic dilator if drugs are unsuitable or she chooses one.'] },
                r: { t: 'BISHOP OVER 6', lines: ['Offer amniotomy with an IV oxytocin infusion.', 'She can choose amniotomy alone or delay oxytocin: labour may take longer and neonatal infection risk may rise.'] } },
            { k: 'step', chip: 'MONITOR', sub: 'AFTER AGENTS', lines: [
                '{c:Contractions after dinoprostone or misoprostol:} CTG; if normal and low risk, intermittent auscultation can follow. [NG207 1.5.3]',
                '{r:Abnormal fetal heart rate or excessive contractions: continuous CTG, no more doses, remove the pessary or delivery system.}',
                'Reassess her, the baby and the Bishop score at suitable intervals.',
                '{c:Outpatient induction:} consider vaginal dinoprostone or a mechanical method if no complications; agree a review plan before she goes home. [NG207 1.6]',
            ], more: [
                { h: 'Hyperstimulation', lines: ['Excessive contractions or an abnormal fetal heart rate: continuous CTG, give no further doses, and remove the pessary or delivery system where possible. [NG207]', 'Dinoprostone and misoprostol doses: always check the current product information. [NG207]'] },
                { h: 'Methods NOT recommended', lines: ['Oral, intravenous, extra-amniotic or intracervical dinoprostone; vaginal PGF2; intravenous oxytocin ALONE (without amniotomy); hyaluronidase; corticosteroids. [NG207 1.4]'] },
            ] },
        ],
        trap: 'IV oxytocin alone, without amniotomy, is not an induction method. [NG207 1.4] And dinoprostone or misoprostol are contraindicated with a uterine scar - think balloon.',
        walk: [
            { q: 'Has she agreed to induction after discussion?', sub: 'She can proceed, delay, decline or stop at any point; record the decision. [NG207]', yes: 1, no: 5 },
            { q: 'Previous caesarean (uterine scar)?', yes: 2, no: 3 },
            { q: 'Fetal growth restriction with confirmed fetal compromise?', yes: 6, no: 7 },
            { q: 'Fetal growth restriction with confirmed fetal compromise?', sub: 'Check scans: no low-lying placenta. Assess head level, record the Bishop score, normal CTG.', yes: 6, no: 4 },
            { q: 'Bishop score {b:6} or less?', yes: 8, no: 9 },
            { end: 'Respect her decision and record it. Offer support and a plan for review. [NG207 1.1]', tone: 'blue' },
            { end: '{r:Do not induce: offer caesarean birth.} [NG207]', tone: 'red' },
            { end: 'Discuss more emergency caesarean and uterine rupture risk. {r:Dinoprostone and misoprostol are contraindicated with a scar;} a mechanical method may be suitable. Offer a choice of induction or planned caesarean. [NG207]', tone: 'amber' },
            { end: 'Cervical ripening: vaginal dinoprostone (tablet, gel or controlled-release) or low-dose oral misoprostol {b:25 microgram}. Consider a balloon catheter or osmotic dilator. After agents: CTG; abnormal trace or excessive contractions: continuous CTG, no more doses, remove the pessary. [NG207]', tone: 'green' },
            { end: 'Offer amniotomy with an IV oxytocin infusion. She can choose amniotomy alone or delay oxytocin; labour may take longer. {r:IV oxytocin alone is not an induction method.} [NG207 1.4]', tone: 'green' },
        ],
        quiz: { q: 'Bishop score {b:4}, no uterine scar, no complications. Recommended first-line method?', opts: ['IV oxytocin alone', 'Vaginal dinoprostone or low-dose oral misoprostol {b:25 microgram}', 'A membrane sweep and home', 'Immediate amniotomy alone'], a: 1, why: 'Vaginal dinoprostone or low-dose oral misoprostol are first line with an unfavourable cervix; a balloon catheter if drugs are unsuitable. [NG207 1.4]', ref: 'NICE NG207' },
        pearls: [
            'Bishop score {b:6 or less}: cervical ripening first; over {b:6}: amniotomy + oxytocin.',
            '{r:Dinoprostone and misoprostol are contraindicated with a uterine scar.}',
            'Check the product information for dinoprostone and misoprostol doses. [NG207]',
            '{c:Hyperstimulation:} stop, continuous CTG, remove the pessary.',
        ],
    },
    {
        id: 9, title: 'Preterm labour', sub: 'Diagnose, steroids, tocolysis, neuroprotection', cat: 'Intrapartum and emergencies', code: 'NG25', checked: '9 Dec 2026',
        src: 'NICE NG25 (updated 2022)', href: 'https://www.nice.org.uk/guidance/ng25/chapter/Recommendations',
        blocks: [
            { k: 'trigger', text: 'Suspected preterm labour before {g:37+0 weeks}.' },
            { k: 'route', title: 'PREVENT IT NEXT TIME (OR NOW)', lines: [
                'Previous preterm birth (up to {g:34+0}) or loss (from {g:16+0}) plus cervical length {b:25 mm} or less at {g:16 to 24 weeks}: offer a choice of vaginal progesterone or cervical cerclage. [NG25 1.2.1]',
                '{c:Only one of those risk factors:} consider vaginal progesterone, started {g:16 to 24 weeks} and continued to at least {g:34 weeks}. [NG25 1.2.2-3]',
                'Length {b:25 mm} or less plus previous P-PROM or cervical trauma: consider cerclage. [NG25 1.2.4]',
                'Dilated cervix with exposed, unruptured membranes at {g:16+0 to 27+6}: consider emergency cerclage; document a removal plan for any suture. [NG25 1.6]',
            ], more: [
                {"h": "DISTINGUISH PREVENTIVE FROM EMERGENCY CERCLAGE", "lines": ["Record prior spontaneous preterm birth or loss and measured cervical length. Discuss the preventive options when both criteria are met. [NICE NG25]", "Do not offer emergency cerclage with signs of infection, active vaginal bleeding or uterine contractions. Discuss gestation and risks with the consultant and document a removal plan. [NICE NG25]"]},
            ] },
            { k: 'step', chip: 'ASSESS', sub: 'SPECULUM FIRST', lines: [
                '{c:Clinical assessment:} history, labour observations, speculum examination; digital only if dilatation cannot be judged. [NG25 1.7.2]',
                'Take any fFN swab before a digital examination - the examination can affect the result. [NG25]',
                '{c:Amniotic fluid pooling:} treat as P-PROM, not preterm labour with intact membranes. No pooling but suspicion: IGFBP-1 or PAMG-1 swab; never nitrazine. [NG25 1.3]',
            ], more: [
                { h: 'Reading the P-PROM swab', lines: ['IGFBP-1 or PAMG-1 positive: treat as P-PROM but weigh her condition, history and gestation too - or re-evaluate later. [NG25 1.3.2]', 'Negative with no pooling: no prophylactic antibiotics; she returns if symptoms recur. [NG25 1.3.3]'] },
            ] },
            { k: 'route', tone: 'teal', title: 'PRETERM LABOUR UNLIKELY IF', lines: [
                '{g:30+0 weeks} or more and transvaginal cervical length over {b:15 mm} (never combine with fFN), or',
                'fFN negative ({b:50 ng/ml} or less) if at least {g:30+0 weeks} and transvaginal cervical length is indicated but unavailable or unacceptable. [NG25 1.7.5]',
                '{g:29+6} or less: treat as preterm labour without these tests. Neither test available: treat as preterm labour. [NG25 1.7]',
            ], more: [
                { h: 'After a negative test', lines: ['The tests predict birth within {g:48 hours}. Negative: think about alternative diagnoses, discuss going home versus staying for monitoring, and advise return if symptoms persist or recur. [NG25 1.7.4-5]'] },
            ] },
            { k: 'step', chip: 'STEROIDS', sub: 'BY GESTATION', lines: [
                '{g:22+0 to 23+6}: discuss. {g:24+0 to 33+6}: offer. {g:34+0 to 35+6}: consider. [NG25 1.9]',
                'One repeat course under {g:34+0} if the last course was over {g:7 days} ago and birth is very likely within {g:48 hours}. Maximum {b:2 courses}. Under {g:30+0} or growth restriction: weigh the effect on fetal growth. [NG25 1.9.4-5]',
            ], more: [
                {"h": "CHECK GESTATION, LIKELIHOOD OF BIRTH AND PRIOR COURSES", "lines": ["Document gestational age and the indication when discussing steroids at the earliest gestations or considering them at 34+0 to 35+6. [NICE NG25]", "Before a repeat course, verify prior dates, very high likelihood of birth within 48 hours and gestation below 34+0. Do not exceed two courses. [NICE NG25]"]},
            ] },
            { k: 'step', chip: 'TOCOLYSIS', sub: 'INTACT MEMBRANES', lines: [
                '{c:Nifedipine:} consider at {g:24+0 to 25+6}; offer at {g:26+0 to 33+6}. Intact membranes only. [NG25 1.8]',
                '{c:If nifedipine is contraindicated:} oxytocin receptor antagonist. [NG25 1.8.4]',
                '{r:No betamimetics. [NG25 1.8.5]}',
                '{r:No tocolysis when infection or bleeding makes stopping labour unsafe.} [NG25]',
            ], more: [
                { h: 'Weighing tocolysis', lines: ['Decide by: suspected or diagnosed labour, infection or bleeding, gestational age, likely benefit of steroids, and the level of neonatal care available (transfer if needed). [NG25 1.8.1]'] },
            ] },
            { k: 'step', chip: 'MAGNESIUM', sub: 'NEUROPROTECTION', lines: [
                'Established preterm labour, or planned birth within {g:24 hours}: discuss {g:23+0 to 23+6}; offer {g:24+0 to 29+6}; consider {g:30+0 to 33+6}. [NG25 1.10]',
                'IV bolus {b:4 g} over {g:15 min}, then {b:1 g/hour} until birth or {g:24 hours}, whichever is sooner. [NG25 1.10.4]',
                'Check pulse, BP, respiratory rate and reflexes at least every {g:4 hours}.',
                '{c:Oliguria or renal failure:} monitor more often and reduce or stop the dose. [NG25 1.10.6]',
            ], more: [
                { h: 'Purpose', lines: ['Magnesium here is for fetal neuroprotection, not tocolysis; give it when birth is expected within {g:24 hours}. [NG25]', 'Watch for toxicity: lost reflexes, falling respiratory rate. [NG25]'] },
            ] },
            { k: 'route', title: 'MONITORING AND MODE OF BIRTH', lines: [
                '{c:Established labour, no other risk factors:} offer a choice of CTG or intermittent auscultation; a normal CTG is reassuring, an abnormal one does not prove hypoxia. [NG25 1.12]',
                '{r:Do not carry out fetal blood sampling before 34+0 weeks.} A scalp electrode before 34+0 is a separate exception only if external monitoring is impossible, after senior review and when benefits outweigh risks and discussed alternatives are unacceptable. At {g:34+0 to 36+6}, discuss potential use under the relevant criteria. [NG25 1.12.7–10]',
                'Breech at {g:26+0 to 36+6}: consider caesarean. Preterm caesarean more often needs a classical incision - explain the implications for future pregnancies. [NG25 1.13]',
                'Wait at least {g:60 seconds} before clamping the cord unless there is a reason not to; hold the baby at or below the level of the placenta. [NG25 1.14]',
            ], more: [
                {"h": "KEEP PRETERM MONITORING CHOICES DISTINCT", "lines": ["If established preterm labour has no other risk factors, discuss external CTG or intermittent auscultation. Record the reasons if the clinical picture changes the plan. [NICE NG25]", "Below 34+0 do not perform fetal blood sampling. A scalp electrode is only an exception after all NG25 safety conditions are met, including senior discussion and no acceptable alternative. [NICE NG25]"]},
            ] },
            { k: 'final', lines: ['P-PROM: oral erythromycin {b:250 mg} four times a day for up to {g:10 days} or until established labour; oral penicillin if erythromycin is not tolerated. [NG25 1.4]', '{r:No co-amoxiclav for P-PROM. [NG25 1.4.3]} Infection: combine clinical assessment with CRP, white cell count and CTG - no single test confirms or excludes it. [NG25 1.5]'] },
        ],
        trap: 'Tocolysis buys {g:48 hours} for steroids, magnesium and transfer - it does not improve neonatal outcome by itself. {r:No tocolysis when infection or bleeding makes stopping labour unsafe.} [NG25]',
        walk: [
            { q: 'Suspected preterm labour before {g:37+0 weeks}?', sub: 'Speculum first; digital only if dilatation cannot be judged. Take any fFN swab before a digital examination.', yes: 1, no: 5 },
            { q: 'Amniotic fluid pooling?', sub: 'No pooling but suspicion: IGFBP-1 or PAMG-1 swab; never nitrazine.', yes: 6, no: 2 },
            { q: '{g:30+0} or more with cervical length over {b:15 mm}, or fFN {b:50 ng/ml} or less?', sub: 'Never combine cervical length with fFN. {g:29+6} or less, or no test available: treat as preterm labour.', yes: 5, no: 3 },
            { q: 'Steroids, magnesium and tocolysis offered by gestation?', sub: 'Steroids: {g:24+0 to 33+6} offer, {g:34+0 to 35+6} consider. Magnesium {b:4 g} then {b:1 g/hour}, offer {g:24+0 to 29+6}.', yes: 4, no: 7 },
            { q: 'Infection or bleeding making it unsafe to stop labour?', sub: 'Nifedipine {g:26+0 to 33+6} (consider {g:24+0 to 25+6}), intact membranes only. {r:No betamimetics.}', yes: 8, no: 9 },
            { end: 'Preterm labour unlikely. Reassess if symptoms persist. [NG25 1.7]', tone: 'blue' },
            { end: 'Treat as P-PROM (Algorithm 16): oral erythromycin {b:250 mg} four times a day for up to {g:10 days}. {r:No co-amoxiclav.} [NG25 1.4]', tone: 'amber' },
            { end: 'Give them now: steroids by gestation, magnesium sulfate for neuroprotection {b:4 g} over {g:15 min} then {b:1 g/hour} until birth or {g:24 hours}, and discuss tocolysis. [NG25 1.9, 1.10]', tone: 'red' },
            { end: '{r:No tocolysis.} Proceed with steroids and magnesium, and plan birth. [NG25]', tone: 'red' },
            { end: 'Offer nifedipine if intact membranes; oxytocin receptor antagonist if nifedipine is contraindicated. Tocolysis buys {g:48 hours} for steroids, magnesium and transfer. Monitoring: CTG or auscultation; wait {g:60 seconds} before cord clamping. [NG25]', tone: 'green' },
        ],
        quiz: { q: 'Confirmed preterm labour at {g:31+2} with intact membranes. First-line tocolytic?', opts: ['Atosiban', 'Nifedipine', 'Salbutamol', 'Indomethacin'], a: 1, why: 'Nifedipine is offered from {g:26+0 to 33+6}; an oxytocin receptor antagonist only if nifedipine is contraindicated. No betamimetics. [NG25 1.8]', ref: 'NICE NG25' },
        pearls: [
            'fFN {b:50 ng/ml} and cervical length {b:15 mm}: the two rule-out numbers.',
            'Nifedipine is the first-line tocolytic from {g:26+0 to 33+6}.',
            'Magnesium {b:4 g} then {b:1 g/hour} is for fetal neuroprotection, not tocolysis.',
            '{c:P-PROM antibiotic:} erythromycin {b:250 mg} QDS up to {g:10 days}.',
        ],
    },
    {
        id: 16, title: 'PPROM', sub: 'Preterm rupture of membranes, 24+0 to 36+6', cat: 'Antenatal', code: 'GTG 73', checked: '9 Dec 2026',
        src: 'RCOG Green-top 73 (2019)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/care-of-women-presenting-with-suspected-preterm-prelabour-rupture-of-membranes-from-24plus0-weeks-of-gestation-green-top-guideline-no-73/',
        blocks: [
            { k: 'trigger', text: 'Suspected preterm prelabour rupture of membranes from {g:24+0 to 36+6 weeks}.' },
            { k: 'step', chip: 'CONFIRM', sub: 'SPECULUM FIRST', lines: [
                '{c:Diagnosis:} maternal history, then sterile speculum examination showing liquor pooling. [D]',
                '{c:No fluid seen on speculum:} consider an {b:IGFBP-1} or {b:PAMG-1} test of vaginal fluid to guide management. [B]',
                '{r:Nitrazine testing is not recommended.} [NG25]',
                '{c:In established labour:} no further tests needed. [NG25]',
            ], more: [
                { h: 'Ultrasound at presentation', lines: ['The role of ultrasound assessment of amniotic fluid volume in making the diagnosis is unclear - the speculum examination is the gold standard. [GTG 73]'] },
            ] },
            { k: 'step', chip: 'ADMIT', sub: 'BASELINE + OBSERVE', lines: [
                'Record pulse, BP, respiratory rate and temperature on an obstetric early warning chart; observe for infection symptoms. [GTG 73]',
                'Baseline {b:CRP} and {b:white cell count}, plus fetal heart rate on CTG. [D]',
                '{r:No single parameter diagnoses chorioamnionitis} - combine clinical assessment, bloods and fetal heart rate; if they disagree, keep observing and repeat. [D]',
                'Inform the neonatal team once PPROM is confirmed and birth is anticipated; offer her a meeting with a neonatologist. [U]',
            ], more: [
                { h: 'Reading the infection markers', lines: ['Warn her to report lower abdominal pain, abnormal discharge, fever, malaise and reduced fetal movements. [D]', 'The white cell count rises {g:24 hours} after corticosteroids and returns to baseline by {g:3 days} - interpret a post-steroid rise with care. [GTG 73]', 'CRP alone is weak: sensitivity {b:68.7%}, specificity {b:77.1%} for histological chorioamnionitis. [GTG 73]'] },
            ] },
            { k: 'step', chip: 'ANTIBIOTIC', sub: '10 DAYS', lines: [
                'Erythromycin {b:250 mg} orally four times a day for {g:10 days}, or until established labour if sooner. [A]',
                'Penicillin if erythromycin is not tolerated. [GTG 73]',
                '{r:No co-amoxiclav: associated with neonatal necrotising enterocolitis.} [GTG 73]',
                'Give antibiotics only once PPROM is confirmed. [GTG 73]',
            ], more: [
                { h: 'Why it helps', lines: ['Antibiotics reduce chorioamnionitis (RR {b:0.66}), prolong latency and reduce births within {g:48 hours} (RR {b:0.71}) and {g:7 days} (RR {b:0.79}), with better neonatal outcomes; no proven reduction in perinatal mortality. [Cochrane, GTG 73]'] },
            ] },
            { k: 'step', chip: 'STEROIDS', sub: 'BY GESTATION', lines: [
                '{g:24+0 to 33+6}: offer antenatal corticosteroids. [A]',
                '{g:34+0 to 35+6}: consider on an individual basis - high number needed to treat and potential side effects. [A]',
                'Discuss how steroids help and their risks; do not routinely repeat courses - weigh the interval since the last course, gestation and the likelihood of birth within {g:48 hours}. [NG25]',
            ], more: [
                { h: 'The evidence', lines: ['Meta-analysis in PPROM: less respiratory distress syndrome (RR {b:0.81}) and less intraventricular haemorrhage (RR {b:0.49}); no increase in chorioamnionitis or neonatal sepsis. [GTG 73]'] },
            ] },
            { k: 'step', chip: 'MAGNESIUM', sub: 'NEUROPROTECTION', lines: [
                'Established labour or planned birth within {g:24 hours}: offer IV magnesium sulfate at {g:24+0 to 29+6}. [A]',
                '{g:30+0 to 33+6}: consider. [NG25]',
            ], more: [
                { h: 'Why', lines: ['Magnesium sulfate before preterm birth reduces cerebral palsy (RR {b:0.69}) and motor dysfunction (RR {b:0.60}); the benefit is greatest before {g:30+0}. [GTG 73]'] },
            ] },
            { k: 'route', title: 'DO NOT USE', lines: [
                '{r:No tocolysis in PPROM: no perinatal benefit, and before 34+0 weeks it increases chorioamnionitis.} [A]',
                '{r:No amnioinfusion as routine practice.} [B]',
            ], more: [
                {"h": "DO NOT USE TOCOLYSIS ROUTINELY AFTER PPROM", "lines": ["The expectant pathway applies only when there is no contraindication to continuing the pregnancy. Suspected infection, abruption or fetal compromise needs urgent senior reassessment. [RCOG GTG 73]", "Do not use routine tocolysis or amnioinfusion to extend pregnancy after PPROM. Discuss timing of birth and the neonatal plan with the patient and relevant teams. [RCOG GTG 73]"]},
            ] },
            { k: 'step', chip: 'TIMING OF BIRTH', sub: 'UNTIL 37+0', lines: [
                '{c:No contraindication to continuing the pregnancy:} offer expectant management until {g:37+0 weeks}. [A]',
                'Discuss timing with each woman individually - her preference plus ongoing clinical assessment. [A]',
                '{c:Known group B strep colonisation:} manage as GTG 36. [D]',
            ], more: [
                { h: 'Why not deliver early', lines: ['Planned early birth increased respiratory distress syndrome (RR {b:1.26}), caesarean (RR {b:1.26}), neonatal death (RR {b:2.55}) and ventilation (RR {b:1.27}), with no difference in neonatal sepsis. [Cochrane, GTG 73]', 'The evidence is strongest for late PPROM ({g:34+0 to 36+6}); individualise carefully at earlier gestations. [GTG 73]'] },
            ] },
            { k: 'step', chip: 'HOME CARE?', sub: 'SELECTED ONLY', lines: [
                'After a period of inpatient care, outpatient care is an individual decision: obstetric history, support at home, distance from hospital, and latency markers (APH, amniotic fluid volume, gestation at PPROM, infection markers). [U]',
                '{c:Outpatient review once or twice a week:} white cell count and CRP, clinical observations, fetal heart rate - she attends at once with any concern. [GTG 73]',
                '{c:If birth seems imminent:} inpatient care, including magnesium sulfate where relevant. [GTG 73]',
            ], more: [
                { h: 'Latency and monitoring', lines: ['Median latency: {g:8 to 10 days} when PPROM occurs at {g:24+0 to 28+0}, about {g:5 days} at {g:31+0}. [GTG 73]', 'Recommend hospital-based care when all three are present: PPROM before {g:26+0}, non-cephalic presentation, oligohydramnios. [GTG 73]', 'Usual UK fetal monitoring: growth scan fortnightly, amniotic fluid and umbilical artery Doppler weekly - the optimal regimen is not established. [GTG 73]'] },
            ] },
            { k: 'final', lines: [
                'Offer additional emotional support during pregnancy and postnatally: post-traumatic stress in {b:17%} versus {b:3%} after PPROM. [U]',
                '{c:Next pregnancy:} care by an obstetrician with an interest in preterm birth, ideally a dedicated clinic; address smoking and respiratory disease. Recurrence risk OR {b:8.7}. [U]',
            ] },
        ],
        trap: 'The antibiotic is erythromycin {b:250 mg} four times a day for {g:10 days} - {r:co-amoxiclav increases neonatal necrotising enterocolitis.} [GTG 73]',
        walk: [
            { q: 'Suspected PPROM from {g:24+0 to 36+6}?', yes: 1, no: 3 },
            { q: 'Liquor pooling on sterile speculum?', sub: 'No fluid seen: IGFBP-1 or PAMG-1 test. {r:No nitrazine.}', yes: 2, no: 4 },
            { q: 'In established labour or planned birth within {g:24 hours}?', yes: 5, no: 6 },
            { end: 'Not PPROM from this history. Reconsider the diagnosis. [GTG 73]', tone: 'blue' },
            { end: 'No pooling: IGFBP-1 or PAMG-1 test of vaginal fluid to guide management. [B]', tone: 'amber' },
            { end: 'Established labour or birth planned within {g:24 hours}: offer IV magnesium sulfate at {g:24+0 to 29+6}, consider at {g:30+0 to 33+6}; with erythromycin {b:250 mg} QDS and steroids by gestation. {r:No tocolysis.} Inform the neonatal team. [A]', tone: 'red' },
            { q: 'Baseline done?', sub: 'Pulse, BP, temperature, CRP, white cell count, CTG. {r:No single parameter diagnoses chorioamnionitis.}', yes: 7, no: 8 },
            { q: 'Erythromycin and steroids given?', sub: 'Erythromycin {b:250 mg} four times a day for {g:10 days}. {r:No co-amoxiclav.} Steroids {g:24+0 to 33+6}; consider to {g:35+6}.', yes: 10, no: 9 },
            { end: 'Do the baseline first: observations, CRP, white cell count, CTG; inform the neonatal team. [GTG 73]', tone: 'amber' },
            { end: 'Give erythromycin {b:250 mg} QDS for {g:10 days} and steroids by gestation. {r:No tocolysis, no routine amnioinfusion.} [A]', tone: 'red' },
            { end: 'No contraindication: expectant management until {g:37+0}. {r:No tocolysis.} Selected women may go home with twice-weekly CRP, white cell count and observations. Birth seems imminent: inpatient care. [GTG 73]', tone: 'green' },
        ],
        quiz: { q: 'Confirmed PPROM at {g:30+1}, not in labour. Antibiotic plan?', opts: ['Co-amoxiclav for {g:7 days}', 'Erythromycin {b:250 mg} four times a day for {g:10 days}', 'IV cefuroxime until birth', 'No antibiotics unless she is pyrexial'], a: 1, why: 'Erythromycin for {g:10 days} or until established labour; penicillin if not tolerated; co-amoxiclav is avoided. [A]', ref: 'RCOG GTG 73' },
        pearls: [
            'Erythromycin {b:250 mg} four times a day for {g:10 days} - {r:never co-amoxiclav.}',
            'Expectant management until {g:37+0}; early planned birth raised neonatal death (RR {b:2.55}).',
            '{c:Steroids:} offer {g:24+0 to 33+6}, consider to {g:35+6}. Magnesium: offer {g:24+0 to 29+6}.',
            'Median latency is {g:7 days} - most women give birth within a week of PPROM.',
        ],
    },
    {
        id: 10, title: 'Antepartum haemorrhage', sub: 'Resuscitate, exclude praevia, then decide', cat: 'Antenatal', code: 'GTG 63', checked: '9 Dec 2026',
        src: 'RCOG Green-top 63 (2011; new edition in development)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/antepartum-haemorrhage-green-top-guideline-no-63',
        blocks: [
            { k: 'trigger', text: 'Bleeding from the genital tract in the second half of pregnancy.' },
            { k: 'step', chip: 'UNSTABLE', sub: 'RESUSCITATE FIRST', lines: [
                '{c:The mother is the priority:} ABC, as in maternal collapse and PPH. [GTG 63]',
                'Multidisciplinary team with immediate access to laboratory, theatre, neonatal and anaesthetic services. [P]',
                '{c:Major or massive bleed:} FBC, coagulation screen, U&E, LFT, cross-match {b:4 units}. The first haemoglobin may not reflect the loss: trust the clinical picture. [GTG 63]',
            ], more: [
                { h: 'How much is the bleed', lines: ['Spotting: staining or streaking on underwear. Minor: under {b:50 ml} and settled. Major: {b:50 to 1,000 ml} without shock. Massive: over {b:1,000 ml} or any signs of clinical shock. [GTG 63 definitions]'] },
            ] },
            { k: 'step', chip: 'ASSESS', sub: 'PAIN + PALPATION', lines: [
                'Pulse and BP. Continuous pain suggests abruption; intermittent pain suggests labour. [P]',
                'Risk factors for abruption and praevia. Ask about fetal movements, listen to the fetal heart.',
                '{c:Bleeding with ruptured membranes:} think ruptured vasa praevia. [GTG 63]',
                '{c:Tense, woody uterus:} significant abruption. Soft, non-tender: lower genital cause or praevia. [P]',
                '{c:Cervical smear history:} a neoplastic cervical lesion can present as APH. [GTG 63]',
            ], more: [
                {"h": "OUTWARD BLOOD LOSS CAN UNDERSTATE SEVERITY", "lines": ["Assess symptoms, uterine tone, fetal status and circulation as well as estimated visible blood loss. Concealed abruption can be more severe than external bleeding suggests. [RCOG GTG 63]", "Bleeding associated with rupture of membranes and sudden fetal compromise raises concern for vasa praevia. Escalate immediately; do not assume a reassuring maternal circulation excludes danger to the baby. [RCOG GTG 63]"]},
            ] },
            { k: 'step', chip: 'PRAEVIA?', sub: 'NO DIGITAL EXAM', lines: [
                '{r:Painless bleed, low placenta or high head: ultrasound before any digital vaginal examination. [D]}',
                '{c:Otherwise speculum:} look for cervical dilatation or a lower genital cause; {a:suspicious} cervix: colposcopy referral. [GTG 63]',
            ], more: [
                {"h": "DOCUMENT THE PLACENTAL LOCATION BEFORE DIGITAL EXAMINATION", "lines": ["Avoid digital examination while placenta praevia remains possible. Use ultrasound to clarify placental location and seek senior review if the clinical picture is concerning. [RCOG GTG 63; GTG 27a]", "A speculum examination may identify a lower genital source when appropriate, but it must not delay maternal resuscitation or action for fetal compromise. [RCOG GTG 63]"]},
            ] },
            { k: 'step', chip: 'TESTS', sub: 'BLOODS + CTG', lines: [
                '{c:Minor bleed:} FBC and group and save; coagulation screen only if the platelet count is abnormal. [GTG 63]',
                '{c:RhD negative:} Kleihauer test to quantify fetomaternal haemorrhage and size the anti-D dose. [D]',
                'CTG once the mother is stable. Fetal heart not heard: ultrasound to exclude fetal death.',
                '{r:Abruption is a clinical diagnosis: ultrasound sensitivity is only 24%. [D]}',
            ], more: [
                { h: 'Kleihauer', lines: ['In RhD-negative women the Kleihauer test sizes the dose of anti-D needed for the bleed. It is not a sensitive test for diagnosing abruption. [GTG 63]'] },
                { h: 'Imaging', lines: ['Ultrasound locates the placenta but is poor at finding abruption: sensitivity {b:24%}, specificity {b:96%}, positive predictive value {b:88%}, negative predictive value {b:53%} (Glantz). A normal scan never excludes abruption. [GTG 63]'] },
            ] },
            { k: 'split',
                l: { t: 'COMPROMISE', lines: ['Obstetric emergency: resuscitate and deliver now, usually by caesarean unless she is in established labour. [C]', 'Consultant anaesthetist; consider general anaesthetic for speed. [GTG 63]', '{r:No tocolysis. [B]} Expect PPH: active third stage.'] },
                r: { t: 'PRETERM, STABLE', lines: ['Corticosteroids: single course at {g:24+0 to 34+6} if at risk of preterm birth. [A]', 'No elective early delivery once bleeding has settled; senior obstetrician decides timing and mode. [GTG 63]', 'Tocolysis only by senior decision; never with major APH or compromise; avoid nifedipine. [GTG 63]', 'Heavier than spotting: stays in hospital until bleeding stops. Spotting that settles with praevia excluded can go home. [GTG 63]'] } },
            { k: 'route', title: 'AFTER THE BLEED', lines: [
                '{c:Abruption or unexplained APH:} reclassify as high risk, consultant-led care with serial growth scans - raised risk of SGA and growth restriction. [GTG 63]',
                '{c:Cervical ectropion bleeding:} antenatal care need not change. [GTG 63]',
                '{c:Praevia diagnosed:} care follows GTG 27. Fetal death: vaginal birth for most, if her condition allows. [C]',
            ] },
            { k: 'final', lines: ['At or after {g:37+0}: distinguish APH from a blood-stained show. Minor or major APH: consider induction aiming for vaginal birth. [GTG 63]', 'In labour: continuous electronic fetal monitoring with active bleeding, major or recurrent minor APH, suspected abruption, or placental insufficiency. [GTG 63]', 'Anticipate PPH after abruption or praevia: strongly recommend active third stage; consider ergometrine-oxytocin if she is not hypertensive. [GTG 63]'] },
        ],
        trap: '{r:No digital vaginal examination until praevia is excluded by ultrasound.} The painless bleed with a high, mobile head is the trap presentation. [GTG 63]',
        walk: [
            { q: 'Bleeding from the genital tract in the second half of pregnancy?', yes: 1, no: 4 },
            { q: 'Is she shocked or is the bleed major?', sub: 'The mother is the priority: ABC, FBC, coagulation, U&E, LFT, cross-match {b:4 units}. Trust the clinical picture; the first Hb may not reflect the loss.', yes: 5, no: 2 },
            { q: 'Painless bleed with a low placenta or a high head?', yes: 6, no: 3 },
            { q: 'Fetal compromise (abnormal CTG or fetal heart not heard)?', sub: 'Speculum for cervix or lower tract cause. Abruption is a clinical diagnosis: ultrasound sensitivity is only {b:24%}.', yes: 7, no: 8 },
            { end: 'Not APH. Consider a blood-stained show at or after {g:37+0}, or a lower genital tract cause. [GTG 63]', tone: 'blue' },
            { end: 'Resuscitate first, with the multidisciplinary team, laboratory, theatre, neonatal and anaesthetic services. Then continue the assessment. [GTG 63]', tone: 'red' },
            { end: '{r:Ultrasound before any digital vaginal examination.} Praevia: care follows GTG 27. [D]', tone: 'red' },
            { end: 'Obstetric emergency: resuscitate and deliver now, usually by caesarean unless in established labour. Consultant anaesthetist; fetal heart not heard: ultrasound to exclude fetal death. [C]', tone: 'red' },
            { end: 'Stable: CTG, FBC and group and save; RhD negative: Kleihauer to size the anti-D dose. Preterm: steroids single course {g:24+0 to 34+6}. Abruption or unexplained APH: high-risk care with serial growth scans. [GTG 63]', tone: 'green' },
        ],
        quiz: { q: 'Painless fresh bleeding at {g:34 weeks}; the head is high and mobile. Next step?', opts: ['Digital vaginal examination', 'Speculum then digital examination', 'Ultrasound to locate the placenta', 'Immediate artificial rupture of membranes'], a: 2, why: 'A painless bleed with possible praevia: ultrasound before any digital examination. [D]', ref: 'RCOG GTG 63' },
        pearls: [
            '{r:Never do a digital vaginal examination before praevia is excluded.}',
            'Ultrasound misses most abruptions (sensitivity {b:24%}): it is a clinical diagnosis.',
            'Kleihauer sizes the anti-D dose in RhD-negative women.',
            '{c:GTG 63 (2011) has a new edition in development:} check for the update.',
        ],
    },
    {
        id: 11, title: 'Maternal sepsis', sub: 'Red flags, the hour-1 bundle, source control', cat: 'Infection', code: 'GTG 64', checked: '9 Dec 2026',
        src: 'RCOG Green-top 64, 2nd ed (2024)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/identification-and-management-of-maternal-sepsis-during-and-following-pregnancy-green-top-guideline-no-64',
        blocks: [
            { k: 'trigger', text: 'Suspected infection in pregnancy, in labour or after birth, with rapid deterioration. Think sepsis in every one.' },
            { k: 'route', title: 'RED FLAGS: HIGH RISK, ACT NOW', lines: [
                'Altered mental state (GCS under {b:15} or not alert).',
                'Respiratory rate {b:25} or more. SpO₂ under {b:94%} on air.',
                'Heart rate over {b:130}. Systolic BP {b:90 mmHg} or less.',
                'No urine for over {g:12 hours}, or under {b:0.5 ml/kg/hour} catheterised.',
                '{c:In the community:} urgent blue-light transfer. Monitor with a maternity early warning chart.',
            ], more: [
                {"h": "RECOGNISE SUSPECTED SEPSIS EVEN WITHOUT FEVER", "lines": ["Obtain a full set of observations and consider recent pregnancy, symptoms and possible source. Use the pregnancy-specific NICE risk criteria and local maternity escalation pathway. [NICE NG255]", "If high-risk criteria are present, escalate and start assessment and treatment immediately. Do not wait for fever, a positive culture or a complete set of test results. [NICE NG255; RCOG GTG 64]"]},
            ] },
            { k: 'route', title: 'AMBER: SENIOR REVIEW WITHIN 1 HOUR', lines: [
                'Respiratory rate {b:21 to 24}; heart rate {b:100 to 130} or new dysrhythmia; systolic {b:91 to 100 mmHg}.',
                'Temperature under {b:36°C} or over {b:38°C}.',
                'Invasive procedure in the last {g:6 weeks}; immunosuppression; diabetes or GDM; GAS contact; prolonged rupture of membranes ({g:18 to 24 hours}); offensive discharge.',
            ], more: [
                {"h": "REVIEW MODERATE-TO-HIGH RISK FINDINGS PROMPTLY", "lines": ["For two or more moderate-to-high risk criteria or systolic BP 91 to 100, arrange clinician and venous lactate review within one hour. If lactate is above 2, follow the high-risk management recommendations. [NICE NG255]", "Reassess if the condition changes and document observations, senior advice and the next review. Use clinical judgement when new signs make the initial risk category unreliable. [NICE NG255]"]},
            ] },
            { k: 'step', chip: 'HOUR-1', sub: 'BUNDLE', lines: [
                'Measure lactate.',
                'Two sets of blood cultures before antibiotics - {r:but never delay the antibiotics}.',
                'Broad-spectrum IV antibiotics within {g:1 hour}.',
                'For high-risk suspected sepsis and lactate {b:2 mmol/L} or more, or systolic BP {b:90 mmHg} or less: give prompt IV crystalloid bolus, then reassess. With lactate over 4 or systolic BP 90 or less, also refer to critical care. [NICE NG255]',
                'Vasopressors if still hypotensive, to MAP {b:65 mmHg} or more.',
                'Remeasure lactate within {g:1 hour} if the first was over {b:2}.',
            ], more: [
                { h: 'Bundle rationale', lines: ['A sepsis bundle (Hour-1 or Sepsis-6) improves compliance with urgent management in high-risk women. [GTG 64, D]', 'NICE NG255 adult pregnancy/recent pregnancy protocol: when IV resuscitation is needed, use 500 mL crystalloid over under 15 minutes, reassess, and repeat if no improvement. Alert a consultant to attend if no improvement after the second bolus. Avoid an automatic weight-based total. [NICE NG255]'] },
            ] },
            { k: 'step', chip: 'LACTATE', sub: 'ESCALATION', lines: [
                '{b:2 mmol/l} or more: immediate senior review, IV fluids, repeat the lactate.',
                '{r:Over 4 mmol/L or systolic BP 90 mmHg or less with high-risk features: refer to critical care.} Follow NG255 for resuscitation and reassessment.',
            ], more: [
                {"h": "REASSESS AFTER EACH BOLUS", "lines": ["Reassess circulation and breathing and look for response or signs of fluid overload after each bolus. Avoid delaying critical-care involvement while giving fluid. [NICE NG255]", "Give a second bolus if there is no improvement after the first, and alert a consultant to attend if there is still no improvement after the second. [NICE NG255]"]},
            ] },
            { k: 'step', chip: 'SOURCE', sub: 'FIND AND TREAT', lines: [
                '{c:Bloods:} venous gas (lactate, glucose), FBC, U&E, creatinine, clotting, LFT, CRP.',
                'Prompt imaging to confirm the source. [D] Source control is a priority: drain pus, remove infected material; infected retained products: antibiotics plus prompt surgical evacuation.',
                'Antibiotic choice follows local epidemiology; narrow it once the organism is known, with early oral switch and a documented duration.',
            ], more: [
                { h: 'Which antibiotics', lines: ['Life-threatening sepsis, organism unknown: piperacillin-tazobactam or meropenem (Gram-negative cover) PLUS clindamycin (Gram-positive, anaerobes, and it switches off exotoxin production). [D]', 'Genital tract sepsis: think group A strep and E. coli. Clindamycin covers over {b:89%} of GAS but only {b:67%} of GBS ({b:31%} resistant in 2022) - never use it alone for GBS. [GTG 64]', 'Metronidazole adds nothing to clindamycin plus piperacillin-tazobactam; both already cover anaerobes. [GTG 64]'] },
                { h: 'Clues to a collection', lines: ['Thrombocytosis with a rising CRP and a swinging pyrexia often means a pus collection or an infected haematoma. [GTG 64]'] },
                { h: 'Mimics and HSV', lines: ['Epidural-related fever and misoprostol can both cause pyrexia without sepsis. [GTG 64]', 'An anicteric hepatitis pattern (markedly raised ALT, normal bilirubin) suggests herpetic hepatitis: send HSV PCR and discuss with an infection specialist. [GTG 64]'] },
                { h: 'Group A strep', lines: ['GAS discharge is often watery and NOT offensive - leucocidins destroy the white cells, so a benign-looking loss can still be GAS. Ascending GAS causes endometritis, myonecrosis, peritonitis and streptococcal toxic shock; it presents fastest after birth, often within {g:12 hours}. [GTG 64]'] },
            ] },
            { k: 'final', lines: ['Monitor urine output. For high-risk suspected sepsis with lactate over {b:4 mmol/L} or systolic BP {b:90 mmHg} or less, seek critical-care input promptly; do not wait for a fixed volume of fluid. [NICE NG255 1.7.4]', 'In labour: continuous electronic fetal monitoring; caution with fetal blood sampling; senior obstetrician decides birth, senior anaesthetist decides anaesthesia. Babies of women treated for sepsis in labour, or within {g:24 hours} before or after birth, need neonatal infection assessment. [D] Invasive group A strep: treat mother and baby, barrier nursing.'] },
        ],
        trap: 'Cultures come before antibiotics - {r:but never delay the antibiotics to take them.} The clock starts at suspicion, not at confirmation. [GTG 64]',
        walk: [
            { q: 'Suspected infection with rapid deterioration, in pregnancy, labour or after birth?', sub: 'Think sepsis in every one.', yes: 1, no: 3 },
            { q: 'Any red flag?', sub: 'GCS under {b:15}, RR {b:25}+, SpO₂ under {b:94%}, HR over {b:130}, systolic under {b:90}, no urine {g:12 hours}.', yes: 4, no: 2 },
            { q: 'Any amber feature?', sub: 'RR {b:21 to 24}, HR {b:100 to 130}, systolic {b:91 to 100}, temperature under {b:36°C} or over {b:38°C}, recent procedure, immunosuppression, diabetes, GAS contact.', yes: 5, no: 6 },
            { end: 'Not sepsis on this picture. Use the maternity early warning chart and reassess. [GTG 64]', tone: 'blue' },
            { end: 'High risk: start the hour-1 bundle now. Lactate, two sets of blood cultures {r:but never delay antibiotics}, broad-spectrum IV antibiotics within {g:1 hour}, prompt IV crystalloid bolus with reassessment when indicated. High risk plus lactate above {b:4 mmol/L} or systolic BP {b:90 mmHg} or less: urgent critical-care input. [NICE NG255]', tone: 'red' },
            { end: 'Senior review within {g:1 hour}. Lactate: {b:2 mmol/l} or more needs immediate senior review and IV fluids with a repeat lactate. Look for the source; imaging; source control. [GTG 64]', tone: 'amber' },
            { end: 'Low risk now: continue observations with the early warning chart; safety-net and reassess if she deteriorates. [GTG 64]', tone: 'green' },
        ],
        quiz: { q: 'High-risk sepsis is suspected in labour. Antibiotics should start within?', opts: ['{g:6 hours}', '{g:3 hours}', '{g:1 hour}', 'When cultures report'], a: 2, why: 'Broad-spectrum IV antibiotics within {g:1 hour} of recognising high-risk sepsis; cultures first, but never delaying treatment. [C]', ref: 'RCOG GTG 64' },
        pearls: [
            'IV broad-spectrum antibiotics within {g:1 hour} of high-risk sepsis. [C]',
            'Lactate {b:2} triggers senior review and fluids; {b:4} triggers critical care escalation.',
            'Blood cultures first, but they must never delay antibiotics.',
            'Pyrexia {b:38°C} in labour: broad-spectrum antibiotics covering group B strep.',
            'The 2024 GTG 64 replaced the old 64a and 64b as one guideline.',
        ],
    },
    {
        id: 12, title: 'Umbilical cord prolapse', sub: 'Lift the presenting part, buy minutes, deliver', cat: 'Intrapartum and emergencies', code: 'GTG 50', checked: '9 Dec 2026',
        src: 'RCOG Green-top 50 (2014)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/umbilical-cord-prolapse-green-top-guideline-no-50/',
        blocks: [
            { k: 'trigger', text: 'The cord is seen or felt below the presenting part - or the fetal heart turns abnormal soon after membrane rupture.' },
            { k: 'route', title: 'SUSPECT IT BEFORE YOU SEE IT', lines: [
                'Exclude cord presentation at every vaginal examination in labour, and after spontaneous rupture, when risk factors are present. [P]',
                'Listen to the fetal heart after every vaginal examination and after membrane rupture. [P]',
                'Suspect prolapse with an abnormal fetal heart pattern starting soon after rupture, spontaneous or artificial. [D]',
                'Speculum and/or digital examination when suspected. Normal trace and no risk factors after rupture: no routine examination needed. [P]',
            ], more: [
                {"h": "ACT ON THE TIMING OF A NEW HEART RATE CHANGE", "lines": ["A prolonged deceleration or bradycardia soon after membrane rupture should raise suspicion. Examine promptly rather than relying on CTG alone to identify the cause. [RCOG GTG 50]", "If cord prolapse is confirmed, call for senior help and prepare for birth immediately. Communicate the fetal status and whether vaginal birth is imminent. [RCOG GTG 50]"]},
            ] },
            { k: 'step', chip: 'BEFORE', sub: 'PREVENTION', lines: [
                '{c:Transverse, oblique or unstable lie:} discuss elective admission after {g:37+0 weeks} [D]; urgent review if labour or rupture is suspected.',
                '{c:Non-cephalic presentation with preterm PROM:} recommend inpatient care. [C]',
                '{r:No artificial rupture of membranes with a mobile or high presenting part. [D] If unavoidable: arrangements for immediate caesarean first. [P]}',
                'Keep upward pressure on the presenting part to a minimum during examinations and interventions with ruptured membranes. [P]',
                '{c:Cord felt below the presenting part:} do not rupture; in established labour, caesarean is usually indicated. [P]',
            ], more: [
                { h: 'Ultrasound prediction', lines: ['No routine ultrasound to predict cord presentation; selective ultrasound can be considered for a term breech when vaginal birth is being considered. [GTG 50]'] },
            ] },
            { k: 'step', chip: 'CALL', sub: 'FOR HELP', lines: [
                '{c:Call immediately:} obstetrician, anaesthetist, theatre team, neonatal. Prepare for immediate birth in theatre. [P]',
                '{r:Do not push the cord back above the presenting part: insufficient data, not recommended. [D]}',
                '{c:Handle any cord outside the vagina as little as possible:} handling causes vasospasm. [D]',
            ], more: [
                { h: 'Why not replace the cord', lines: ['Manual replacement above the presenting part to continue labour has insufficient supporting data and is not recommended. [D]'] },
            ] },
            { k: 'step', chip: 'RELIEVE', sub: 'COMPRESSION', lines: [
                '{c:Lift the presenting part off the cord:} manual elevation, or fill the bladder {b:500 to 750 ml} and clamp the catheter (empty it again before birth). [D]',
                'Knee-chest position, or left lateral head-down with a pillow under the left hip. [P]',
                '{c:Trace still abnormal while preparing and birth may be delayed:} terbutaline {b:0.25 mg} subcutaneous. [P]',
                '{r:These measures buy time; they must never delay birth. [P]}',
            ], more: [
                { h: 'Bladder filling', lines: ['Fill with {b:500 to 750 ml} via a Foley catheter, then clamp; more practical than a hand when transfer or preparation is prolonged. Essential to empty the bladder again just before birth. [GTG 50]'] },
                { h: 'Tocolysis', lines: ['Terbutaline {b:0.25 mg} subcutaneously is the suggested regimen while preparing for caesarean when the trace stays abnormal despite mechanical measures. [GTG 50]'] },
            ] },
            { k: 'split',
                l: { t: 'BIRTH IMMINENT, FULLY DILATED', lines: ['Operative vaginal birth if it will be quick and safe, avoiding the cord. [D]', 'Breech extraction is acceptable after internal podalic version for a second twin. [C]'] },
                r: { t: 'OTHERWISE CAESAREAN', lines: ['{r:Pathological} or {a:suspicious} trace: category {b:1}, aim for birth within {g:30 min} without compromising her safety [B]; verbal consent is enough. [P]', '{g:Normal} trace: category {b:2} with continuous CTG; re-categorise at once if it worsens. Regional anaesthesia acceptable after discussing with the anaesthetist. [P]'] } },
            { k: 'route', title: 'COMMUNITY OR TRANSFER', lines: [
                'Assess cord prolapse risk for anyone planning home birth or a unit without caesarean facilities, and at the start of community labour. [D]',
                '{c:By telephone:} knee-chest face-down position while awaiting transfer. [P]',
                '{c:In the ambulance:} exaggerated Sims (left lateral, pillow under the hip) - knee-chest is unsafe in transit. [P]',
                'Elevate the presenting part during transfer, manually or by bladder filling; community midwives carry a Foley and fluids for this. [D]',
                'Transfer to the nearest consultant-led unit unless examination shows birth is imminent. [D]',
            ], more: [
                {"h": "TRANSFER WITHOUT LOSING THE BIRTH PLAN", "lines": ["Contact the receiving unit early and relay cord prolapse, fetal status, gestation and any current steps to relieve compression. Use safe positioning in transit. [RCOG GTG 50]", "Transfer to the nearest consultant-led unit unless birth is imminent. Continue appropriate decompression during transfer, without delaying arrival. [RCOG GTG 50]"]},
            ] },
            { k: 'route', title: 'EDGE CASES', lines: [
                'Threshold of viability ({g:23+0 to 24+6}): discuss expectant management [D]; no evidence supports replacing the cord [D]; counsel on continuation and termination. [P]',
                'Delayed cord clamping only if the baby is uncompromised; resuscitation takes priority over it. [B/D]',
            ] },
            { k: 'final', lines: ['A practitioner competent in newborn resuscitation attends the birth. [P] Paired cord bloods for pH and base excess. [D]', 'Afterwards: offer her a discussion of events [P]; submit a clinical incident form for every case [P]; training is multidisciplinary with team rehearsals. [B/D]'] },
        ],
        trap: '{r:Never try to push the cord back.} Lift the presenting part off it, fill the bladder if delay is likely, and deliver. [GTG 50]',
        walk: [
            { q: 'Cord seen or felt below the presenting part, or abnormal fetal heart soon after membrane rupture?', yes: 1, no: 4 },
            { q: 'Help called and theatre prepared?', sub: 'Obstetrician, anaesthetist, theatre, neonatal. {r:Do not push the cord back.} Handle the cord as little as possible.', yes: 2, no: 5 },
            { q: 'Presenting part lifted off the cord?', sub: 'Manual elevation, or fill the bladder {b:500 to 750 ml} and clamp. Knee-chest or left lateral head-down. Terbutaline {b:0.25 mg} SC if the trace stays abnormal.', yes: 3, no: 6 },
            { q: 'Fully dilated with birth imminent and quick and safe operative vaginal birth possible?', yes: 7, no: 8 },
            { end: 'Not prolapse. Exclude cord presentation at every vaginal examination in labour when risk factors are present, and listen to the fetal heart after rupture. [P]', tone: 'blue' },
            { end: 'Do this first: call immediately and prepare for immediate birth in theatre. {r:Do not push the cord back.} [D]', tone: 'red' },
            { end: 'Lift the presenting part now: manual elevation, or bladder filling {b:500 to 750 ml} (empty before birth). {r:These measures buy time; they must never delay birth.} [D]', tone: 'red' },
            { end: 'Operative vaginal birth, avoiding the cord. [D]', tone: 'green' },
            { end: 'Caesarean. {r:Pathological} or {a:suspicious} trace: category {b:1}, birth within {g:30 min}. {g:Normal} trace: category {b:2} with continuous CTG, re-categorise at once if it worsens. Neonatal resuscitation attends; paired cord bloods. [B]', tone: 'red' },
        ],
        quiz: { q: 'The cord is felt below the presenting part with a fetal bradycardia; the head is still high. Immediate action while preparing birth?', opts: ['Replace the cord into the uterus', 'Manually elevate the presenting part off the cord', 'Encourage pushing in the left lateral', 'Repeat the CTG first'], a: 1, why: 'Elevate the presenting part (hand or bladder filling), minimal handling of the cord, and prepare the fastest safe birth - usually category {b:1} caesarean. [GTG 50]', ref: 'RCOG GTG 50' },
        pearls: [
            'Suspect it when the fetal heart turns abnormal right after membrane rupture, spontaneous or artificial.',
            'Exclude cord presentation at every vaginal examination in labour when risk factors are present, and listen to the fetal heart after each examination and after rupture.',
            'Minimal handling of the cord, elevate the presenting part, never delay birth.',
            'All maternity staff train in obstetric emergencies including cord prolapse, with regular drills. [GTG 50]',
        ],
    },
    {
        id: 13, title: 'Intrahepatic cholestasis of pregnancy', sub: 'Bile acids set the timing of birth', cat: 'Antenatal', code: 'GTG 43', checked: '9 Dec 2026',
        src: 'RCOG Green-top 43 (2022)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/intrahepatic-cholestasis-of-pregnancy-green-top-guideline-no-43/',
        blocks: [
            { k: 'trigger', text: 'Itching with normal-looking skin in pregnancy, typically the palms and soles.' },
            { k: 'route', title: 'DIAGNOSIS', lines: [
                'New pruritus with a rash or abnormal-looking skin (beyond scratch marks): unlikely to be ICP - think eczema, allergy, urticaria; LFTs and bile acids not routine. [D]',
                '{c:Itch with normal skin:} check bile acids and LFTs. Peak bile acids {b:19 micromol/L} or more supports ICP. [D]',
                '{c:Samples any time of day:} no fasting needed - non-fasting catches the peak levels. [GTG 43]',
                '{c:Normal bloods with persistent itch:} gestational pruritus first; offer repeat LFTs and bile acids if it continues - ICP can declare itself up to {g:15 weeks} later. [GTG 43]',
                'Use pregnancy-specific LFT reference ranges. Itch and bloods settling completely in pregnancy: the diagnosis was probably wrong - reconsider. [D]',
            ], more: [
                { h: 'Differential', lines: ['Itch of normal skin with liver dysfunction and raised bile acids is non-specific: structured history and examination; consider pre-eclampsia, drug reactions, allergic reactions, urticaria. [GTG 43]'] },
            ] },
            { k: 'step', chip: 'WORK-UP', sub: 'WHAT NOT TO ORDER', lines: [
                'No routine viral and autoimmune screens or liver ultrasound in every case. [C]',
                'No routine coagulation testing in uncomplicated ICP. [GTG 43]',
                'No routine hepatitis C testing. [GTG 43]',
                'Investigate individually only for atypical symptoms, comorbidities or early-onset severe disease - first or second trimester onset, marked transaminases, rapid progression, liver failure features: discuss with a hepatologist. [C/D]',
            ], more: [
                {"h": "RECONSIDER THE DIAGNOSIS IF THE COURSE IS ATYPICAL", "lines": ["Investigate individually if symptoms begin unusually early, worsen rapidly, or suggest liver disease beyond ICP. Seek hepatology advice when appropriate. [RCOG GTG 43]", "Plan postnatal confirmation that symptoms and blood tests resolve. Persistent symptoms or abnormal tests need reassessment rather than automatic attribution to ICP. [RCOG GTG 43]"]},
            ] },
            { k: 'route', title: 'TIMING BY PEAK BILE ACIDS (SINGLETON, NO OTHER RISK FACTORS)', lines: [
                'Mild {b:19 to 39}: stillbirth risk like the background rate. Consider planned birth by {g:40 weeks}, or continue usual care. [A]',
                'Moderate {b:40 to 99}: background risk until {g:38 to 39 weeks}. Consider planned birth at {g:38 to 39 weeks}. [A]',
                'Severe {b:100 or more}: stillbirth risk is higher than background. Consider planned birth at {g:35 to 36 weeks}. [A]',
                'Gestational diabetes, pre-eclampsia or multifetal pregnancy appear to raise the stillbirth risk and may shift the timing earlier. [C]',
            ], more: [
                { h: 'The stillbirth numbers', lines: ['Individual patient data meta-analysis (23 studies), singleton pregnancies: mild {b:19-39}: {b:0.13%} (3/2310); moderate {b:40-99}: {b:0.28%} (4/1412); severe {b:100+}: {b:3.44%} (18/524), hazard ratio {b:30.5} (95% CI 8.83 to 105.3). UK background rate {b:0.29%}. [Ovadia, cited in GTG 43]', 'Stillbirth relates to peak bile acids, not to ALT. [GTG 43]'] },
                { h: 'Twins', lines: ['ICP with twins carries a higher stillbirth risk than twins without ICP ({b:3.9%} versus {b:0.8%}, adjusted OR {b:5.75}), with stillbirths at {g:33 to 35 weeks}: discuss timing individually. [GTG 43, retrospective cohort]'] },
            ] },
            { k: 'step', chip: 'MONITOR', sub: 'SERIES OF LEVELS', lines: [
                'Care in a consultant-led maternity unit. [GPP]',
                'Repeat bile acids about {g:1 week} after the first raised result before decisions: high levels often fall back. [D]',
                '{c:Mild:} weekly bile acids from about {g:38 weeks} to inform timing. Moderate: weekly from about {g:35 weeks} - a rise to {b:100} changes the plan. Severe: routine re-testing rarely changes decisions. [D]',
                '{r:Ultrasound and CTG do not predict or prevent stillbirth in ICP. [D]} She watches her fetal movements and presents immediately with concerns. [D]',
            ], more: [
                { h: 'Associated risks to screen', lines: ['ICP associates with pre-eclampsia (OR {b:3.7}; {b:12.2%} versus {b:3.4%}) and gestational diabetes (OR {b:2.4}; {b:13.2%} versus {b:5.9%}): keep up BP and urine checks, and GDM testing per national guidance. [B]'] },
            ] },
            { k: 'step', chip: 'ITCH', sub: 'SYMPTOMS ONLY', lines: [
                '{r:Do not routinely offer ursodeoxycholic acid to reduce adverse perinatal outcomes.} It has not been shown to prevent stillbirth; any symptom benefit is generally small. [GTG 43]',
                '{c:For the itch itself:} topical emollients may ease discomfort. [D]',
                'Maternal vitamin K only with steatorrhoea or an abnormal prothrombin time. [D]',
            ], more: [
                { h: 'The UDCA evidence', lines: ['PITCHES, the largest trial: no reduction in adverse perinatal outcomes with ursodeoxycholic acid in any subgroup; itch relief averaged only about {b:5 mm} on a 100 mm scale against a {b:30 mm} worthwhile threshold - most women would not find it useful. [GTG 43]', 'Meta-analysis signal: fewer spontaneous preterm births before {g:37 weeks} with UDCA (aOR {b:0.46}), but no proven benefit to the baby and no stillbirth prevention. [GTG 43]', 'Rifampicin: case reports only; specialist ICP opinion first. [GTG 43]'] },
            ] },
            { k: 'final', lines: ['Confirm the diagnosis after birth: itch settles and LFTs including bile acids return to normal at {g:4 weeks} or more. Investigate further if they do not. [D]', 'Most itch stops within hours to {g:days} of birth. No routine postnatal screening for later hepatobiliary disease. [GTG 43]'] },
        ],
        trap: 'The itch of ICP has {r:no rash}: a new rash needs another diagnosis. And stillbirth risk tracks peak bile acids, not ALT. [GTG 43]',
        walk: [
            { q: 'Itching in pregnancy with normal-looking skin?', sub: 'Typically palms and soles. A rash or abnormal skin: think eczema, allergy, urticaria.', yes: 1, no: 4 },
            { q: 'Peak bile acids {b:19 micromol/L} or more (LFTs checked, no fasting needed)?', sub: 'Normal bloods with persistent itch: repeat LFTs and bile acids; ICP can declare itself up to {g:15 weeks} later.', yes: 2, no: 5 },
            { q: 'Peak bile acids {b:100 micromol/L} or more?', sub: 'Singleton, no other risk factors. Repeat bile acids about {g:1 week} after a first raised result.', yes: 6, no: 3 },
            { q: 'Peak bile acids {b:40 to 99}?', yes: 7, no: 8 },
            { end: 'Unlikely to be ICP. Look for another cause; LFTs and bile acids are not routine. [D]', tone: 'blue' },
            { end: 'ICP not confirmed. Gestational pruritus first; repeat LFTs and bile acids if the itch continues. [GTG 43]', tone: 'amber' },
            { end: 'Severe: stillbirth risk higher than background. Consider planned birth at {g:35 to 36 weeks}. [A]', tone: 'red' },
            { end: 'Moderate: consider planned birth at {g:38 to 39 weeks}. Weekly bile acids from about {g:35 weeks}; a rise to {b:100} changes the plan. [A]', tone: 'amber' },
            { end: 'Mild {b:19 to 39}: stillbirth risk like background. Consider planned birth by {g:40 weeks} or usual care; weekly bile acids from about {g:38 weeks}. Gestational diabetes, pre-eclampsia or multifetal pregnancy may move timing earlier. [A]', tone: 'green' },
        ],
        quiz: { q: 'Peak bile acids {b:112 micromol/L}, singleton, no other complications. Timing of birth to discuss?', opts: ['{g:40 weeks}', '{g:38 to 39 weeks}', '{g:35 to 36 weeks}', 'Immediate birth whatever the gestation'], a: 2, why: 'Bile acids {b:100 or more}: stillbirth risk above background - consider planned birth at {g:35 to 36 weeks}. [A]', ref: 'RCOG GTG 43' },
        pearls: [
            '{c:The diagnosis number:} peak random bile acids {b:19 micromol/L} or more.',
            '{c:Three bands set the timing:} {b:19-39} by {g:40 weeks}; {b:40-99} at {g:38-39 weeks}; {b:100+} at {g:35-36 weeks}.',
            '{c:UDCA does not improve perinatal outcome:} not routinely offered. [A]',
        ],
    },
    {
        id: 14, title: 'Hyperemesis gravidarum', sub: 'Rehydrate, protect the brain, escalate the antiemetics', cat: 'Early pregnancy', code: 'GTG 69', checked: '9 Dec 2026',
        src: 'RCOG Green-top 69 (2024)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/the-management-of-nausea-and-vomiting-of-pregnancy-and-hyperemesis-gravidarum-green-top-guideline-no-69/',
        blocks: [
            { k: 'trigger', text: 'Nausea and vomiting that started before 16 weeks and now stops her eating or drinking.' },
            { k: 'step', chip: 'GRADE', sub: 'PUQE + WEIGHT', lines: [
                '{c:PUQE-24 score:} mild {b:6 or less}, moderate {b:7 to 12}, severe {b:13 to 15}.',
                '{r:Ketonuria is not an indicator of dehydration - do not use it to judge severity. [A]}',
                'HG: severe nausea and/or vomiting beginning before 16 weeks, inability to eat or drink normally and major restriction of daily activities. Dehydration supports the diagnosis; weight loss and electrolyte imbalance are not required. [GTG 69, Windsor definition]',
            ], more: [
                {"h": "MEASURE IMPACT ON INTAKE AND FUNCTION", "lines": ["Ask when symptoms began, what food and fluids are tolerated and how much daily activities are limited. Do not wait for abnormal electrolytes or a measured weight-loss threshold before offering assessment. [RCOG GTG 69]", "Consider other diagnoses when onset is atypical or abdominal pain, fever, urinary symptoms or neurological findings are present. Use clinical status rather than ketonuria to assess severity. [RCOG GTG 69]"]},
            ] },
            { k: 'route', title: 'TREAT BY SETTING', lines: [
                '{c:Mild or moderate:} community care with oral antiemetics.',
                '{c:Cannot keep down oral fluids or antiemetics:} ambulatory day care for IV fluids, thiamine and parenteral antiemetics.',
                'Admit if vomiting continues despite day care, clinical dehydration or {b:over 5% weight loss} despite antiemetics, or a comorbidity complicates things.',
            ], more: [
                { h: 'On admission', lines: ['Schedule an ultrasound for viability, gestation, multiple pregnancy and trophoblastic disease - the next available slot, unless urgent. [GTG 69]'] },
            ] },
            { k: 'step', chip: 'HYDRATE', sub: 'FLUIDS + THIAMINE', lines: [
                'Normal saline {b:0.9% NaCl} with potassium chloride in each bag, guided by daily electrolytes. [C]',
                '{r:Thiamine before any dextrose}: {b:100 mg} three times daily by mouth, or IV vitamin B complex (Pabrinex). [D]',
            ], more: [
                { h: 'Wernicke risk', lines: ['Confusion, nystagmus or ataxia can be Wernicke encephalopathy from thiamine deficiency - treat before dextrose or feeding. [GTG 69]'] },
            ] },
            { k: 'step', chip: 'LADDER', sub: 'ANTIEMETICS', lines: [
                'First line [A]: cyclizine {b:50 mg} 8-hourly PO/IM/IV; promethazine {b:12.5-25 mg} 4-8-hourly; prochlorperazine {b:5-10 mg} PO or {b:3 mg} buccal; doxylamine/pyridoxine (Xonvea) {b:20/20 mg} at night.',
                'Second line [B]: metoclopramide {b:5-10 mg} 8-hourly, IV slowly over {g:3 minutes} or more; ondansetron {b:4-8 mg} PO 8-12-hourly or {b:8 mg} IV over {g:15 minutes}; domperidone {b:10 mg} 8-hourly.',
                '{c:Third line:} hydrocortisone {b:100 mg} twice daily IV, then prednisolone {b:40-50 mg} daily, tapered by {b:5-10 mg} per week. Monitor BP and glucose.',
            ], more: [
                { h: 'Ondansetron counselling', lines: ['Safe and effective: the absolute risk of orofacial clefting rises only from {b:11 to 14 per 10,000} births. It can constipate - offer laxatives. [B]'] },
                { h: 'Combination rule', lines: ['No response to one drug: combine classes. Ask about previous adverse reactions to antiemetics and stop promptly if one occurs. [GPP]'] },
            ] },
            { k: 'step', chip: 'VTE', sub: 'PROPHYLAXIS', lines: [
                '{c:Admitted with HG:} LMWH thromboprophylaxis; stockings if LMWH is contraindicated (GTG 37a). [C]',
                '{c:Community care:} assess VTE risk. Stop LMWH at discharge unless another indication exists.',
            ], more: [
                {"h": "REVIEW VTE RISK AND THE DISCHARGE PLAN", "lines": ["Assess VTE risk in community as well as inpatient care. Review contraindications to LMWH and the intended duration of prophylaxis. [RCOG GTG 69]", "Before discharge confirm medicines and oral intake are manageable and explain whom to contact if vomiting, dehydration or inability to keep medicines down recurs. [RCOG GTG 69]"]},
            ] },
            { k: 'final', lines: ['Discharge only when she tolerates antiemetics, food and fluids, with the antiemetics continued at home and clear safety-netting.', 'Every therapeutic measure should be tried before termination of pregnancy is ever considered. [C]'] },
        ],
        trap: 'Urine ketones do not measure severity or guide treatment: {r:ketonuria is not an indicator of dehydration.} [GTG 69]',
        walk: [
            { q: 'Nausea and vomiting from before {g:16 weeks} that stops her eating or drinking?', sub: 'Grade with PUQE-24: mild {b:6 or less}, moderate {b:7 to 12}, severe {b:13 to 15}. {r:Ketonuria is not a severity marker.}', yes: 1, no: 4 },
            { q: 'Keeping down oral fluids and antiemetics?', yes: 2, no: 3 },
            { q: 'Settled on oral antiemetics?', sub: 'First line: cyclizine {b:50 mg} 8-hourly, promethazine, prochlorperazine, or doxylamine/pyridoxine. [A]', yes: 5, no: 6 },
            { q: 'Does vomiting continue despite day care, or is there clinical dehydration or {b:over 5%} weight loss?', sub: 'Day care: IV fluids, thiamine, parenteral antiemetics.', yes: 8, no: 7 },
            { end: 'Not hyperemesis. Reassure, check for other causes, and review if she cannot keep fluids down. [GTG 69]', tone: 'blue' },
            { end: 'Continue community care with oral antiemetics; assess VTE risk. [GTG 69]', tone: 'green' },
            { end: 'Move up the ladder. Second line [B]: metoclopramide, ondansetron or domperidone. Third line: hydrocortisone {b:100 mg} IV twice daily then prednisolone {b:40-50 mg}, tapered. Consider day care. [GTG 69]', tone: 'amber' },
            { end: 'Ambulatory day care: {b:0.9% NaCl} with potassium, {r:thiamine before any dextrose} ({b:100 mg} tds orally or Pabrinex), parenteral antiemetics. Discharge only when tolerating food, fluids and antiemetics. [GTG 69]', tone: 'amber' },
            { end: 'Admit: normal saline with potassium guided by daily electrolytes, {r:thiamine before dextrose}, antiemetic ladder, LMWH thromboprophylaxis (GTG 37a). [GTG 69]', tone: 'red' },
        ],
        quiz: { q: 'First-line antiemetic for nausea and vomiting of pregnancy?', opts: ['Ondansetron', 'Metoclopramide', 'Cyclizine {b:50 mg} 8-hourly', 'Prednisolone'], a: 2, why: 'Antihistamines (cyclizine, promethazine) or doxylamine/pyridoxine are first line; ondansetron is second line and steroids are for severe refractory cases. [A]', ref: 'RCOG GTG 69' },
        pearls: [
            'Ketonuria is not a severity marker. [A]',
            'Thiamine {b:100 mg tds} or IV Pabrinex before dextrose: Wernicke prevention. [D]',
            '{c:Ondansetron is second line and should not be discouraged:} cleft risk {b:14} versus {b:11} per 10,000 births. [B]',
        ],
    },
    {
        id: 15, title: 'VTE risk in pregnancy', sub: 'Score the factors, set the heparin', cat: 'Antenatal', code: 'GTG 37a', checked: '9 Dec 2026',
        src: 'RCOG Green-top 37a (2015, amended 2023)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/reducing-the-risk-of-thrombosis-and-embolism-during-pregnancy-and-the-puerperium-green-top-guideline-no-37a/',
        blocks: [
            { k: 'trigger', text: 'Booking visit, any hospital admission, or a new problem: VTE risk assessment.' },
            { k: 'step', chip: 'ASSESS', sub: 'AGAIN AND AGAIN', lines: [
                'Document a VTE risk assessment in early pregnancy, or before it. [C]',
                'Repeat it at every admission and with every new intercurrent problem, and again intrapartum or immediately postpartum. [C]',
            ], more: [
                { h: 'What counts', lines: ['Pre-existing: previous VTE, thrombophilia, medical comorbidities, family history, age {b:over 35}, obesity, parity {b:3 or more}, smoking, gross varicose veins.', 'Obstetric: pre-eclampsia, IVF/ART, multiple pregnancy, caesarean, prolonged labour, operative delivery, stillbirth, preterm birth, PPH over {b:1 litre}.', 'Transient: admission or immobility {g:3 days} or more, hyperemesis or dehydration, OHSS, systemic infection, surgery, long-distance travel. [GTG 37a]'] },
            ] },
            { k: 'route', title: 'COUNT THE FACTORS (ANTENATAL)', lines: [
                '{b:4 or more} current risk factors: prophylactic LMWH from the first trimester, then usually {g:6 weeks} postnatal. [D]',
                '{b:3} current risk factors: LMWH from {g:28 weeks}, then usually {g:6 weeks} postnatal. [D]',
                '{c:Admitted for any reason (hyperemesis and OHSS included):} LMWH unless there is a risk of labour or active bleeding. [D]',
            ], more: [
                {"h": "REASSESS WHEN RISK OR BLEEDING CHANGES", "lines": ["Record which factors are current and whether they resolve. Repeat assessment at admission and with intercurrent illness rather than relying only on the booking score. [RCOG GTG 37a]", "Weigh new thrombosis risk against bleeding or imminent labour and document the prophylaxis plan. Reassess postpartum rather than copying the antenatal prescription. [RCOG GTG 37a]"]},
            ] },
            { k: 'route', title: 'PREVIOUS VTE OR THROMBOPHILIA', lines: [
                'Any previous VTE except a single event provoked by major surgery with no other factors: LMWH throughout pregnancy and for {g:6 weeks} postnatal. [C]',
                '{c:One previous VTE provoked by major surgery and nothing else:} LMWH can wait until {g:28 weeks} if no new factors appear.',
                'Previous VTE associated with antithrombin deficiency or APS, and previous recurrent VTE: refer for an individual specialist anticoagulation plan. Higher doses may be needed. Anti-Xa is not routine for prophylaxis; if monitored for antithrombin deficiency, use the specialist-directed assay and target. [GTG 37a]',
            ], more: [
                { h: 'Asymptomatic thrombophilia', lines: ['High-risk thrombophilia (antithrombin, protein C/S deficiency, homozygous defects): antenatal LMWH with haematology input, and {g:6 weeks} postnatal even without other factors. Low-risk defects: postnatal prophylaxis for {g:6 weeks} if a first-degree relative had VTE. [GTG 37a]'] },
            ] },
            { k: 'step', chip: 'DOSE', sub: 'BY BOOKING WEIGHT', lines: [
                '{c:Prophylactic enoxaparin once daily:} {b:under 50 kg: 20 mg}; {b:50-90 kg: 40 mg}; {b:91-130 kg: 60 mg}; {b:131-170 kg: 80 mg}; {b:over 170 kg: 0.6 mg/kg/day}.',
            ], more: [
                { h: 'Dalteparin and tinzaparin', lines: ['Under 50 kg: dalteparin {b:2500 units}, tinzaparin {b:3500 units} daily.', '50-90 kg: dalteparin {b:5000 units}, tinzaparin {b:4500 units}.', '91-130 kg: dalteparin {b:7500 units}, tinzaparin {b:7000 units}.', '131-170 kg: dalteparin {b:10,000 units}, tinzaparin {b:9000 units}.', 'Over 170 kg: {b:75 units/kg/day} for either. [GTG 37a]'] },
            ] },
            { k: 'step', chip: 'LABOUR', sub: 'TIMING AROUND BIRTH', lines: [
                '{c:In labour or with any vaginal bleeding:} no further LMWH until reassessed on admission. [P]',
                '{c:Regional anaesthesia:} wait at least {g:12 hours} after a prophylactic dose, {g:24 hours} after a therapeutic dose. [P]',
                'No LMWH for {g:4 hours} after a spinal or after epidural catheter removal; never remove a catheter within {g:12 hours} of the last injection. [P]',
                '{c:Elective caesarean:} prophylactic dose the day before; omit the morning-of-surgery dose. [P]',
            ], more: [
                { h: 'Bleeding instead', lines: ['High haemorrhage risk (major APH, coagulopathy, wound haematoma, PPH): anti-embolism stockings, foot impulse or intermittent pneumatic compression; unfractionated heparin may be considered. Restart LMWH as soon as the bleeding risk settles. [GTG 37a]'] },
            ] },
            { k: 'final', lines: ['Postnatal: {b:2 or more} persisting risk factors or BMI {b:40} or more: LMWH for at least {g:10 days}. [B/D] Any previous VTE: LMWH or warfarin for at least {g:6 weeks} regardless of mode of birth. [B]', 'Anyone on antenatal prophylaxis usually continues {g:6 weeks}. Additional factors lasting beyond {g:10 days} postpartum: extend up to {g:6 weeks}. Reassess before deciding. [GTG 37a]'] },
        ],
        trap: 'The score is re-done at every admission, not copied from booking: {r:any admission, including hyperemesis or OHSS, triggers LMWH} unless there is a risk of labour or active bleeding. [GTG 37a]',
        walk: [
            { q: 'At booking, any admission or any new problem?', sub: 'Repeat the assessment at every admission and again intrapartum or postpartum.', yes: 1, no: 5 },
            { q: 'Previous VTE (other than one event provoked by major surgery with no other factors), or antithrombin deficiency, or APS with thrombosis?', yes: 2, no: 3 },
            { q: 'Recurrent VTE, antithrombin deficiency or APS with thrombosis?', yes: 6, no: 7 },
            { q: '{b:4 or more} current risk factors?', yes: 8, no: 4 },
            { q: '{b:3} current risk factors, or an admission for any reason (including hyperemesis)?', yes: 9, no: 10 },
            { end: 'No assessment now. Re-score at the next trigger; do not copy the booking score forward. [C]', tone: 'blue' },
            { end: 'Specialist haematology plan. Select LMWH intensity and any monitoring by the type and history of VTE or thrombophilia; routine prophylaxis does not require anti-Xa monitoring. [GTG 37a]', tone: 'red' },
            { end: 'LMWH throughout pregnancy and for {g:6 weeks} postnatal. [C]', tone: 'red' },
            { end: 'Prophylactic LMWH from the first trimester, then usually {g:6 weeks} postnatal. Enoxaparin by booking weight: {b:50-90 kg: 40 mg} daily. [D]', tone: 'amber' },
            { end: 'LMWH from {g:28 weeks} (admission: LMWH unless there is a risk of labour or active bleeding), then usually {g:6 weeks} postnatal. [D]', tone: 'amber' },
            { end: 'Fewer than 3 factors: no routine antenatal LMWH. Reassess at every admission and after birth: {b:2 or more} persisting factors or BMI {b:40}+: LMWH for at least {g:10 days}. [B/D]', tone: 'green' },
        ],
        quiz: { q: 'Booking assessment shows {b:4} current risk factors. Plan?', opts: ['LMWH from {g:28 weeks}', 'Prophylactic LMWH from the first trimester', 'Postnatal LMWH only', 'No prophylaxis - reassess after birth'], a: 1, why: '{b:4 or more} factors: LMWH from the first trimester plus usually {g:6 weeks} postnatal; {b:3} factors starts at {g:28 weeks}. [D]', ref: 'RCOG GTG 37a' },
        pearls: [
            '{c:Assessment is never once:} booking, every admission, intrapartum, postpartum. [C]',
            '{b:4} factors: LMWH from the first trimester. {b:3} factors: from {g:28 weeks}. [D]',
            'Enoxaparin {b:40 mg} daily covers {b:50 to 90 kg}: the dose follows the booking weight.',
        ],
    },
    {
        id: 17, title: 'Breech presentation and ECV', sub: 'Offer version first, then counsel on the route of birth', cat: 'Antenatal', code: 'GTG 20a + 20b', checked: '9 Dec 2026',
        src: 'RCOG Green-top 20a and 20b (2017)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/management-of-breech-presentation-green-top-guideline-no-20b/',
        blocks: [
            { k: 'trigger', text: 'Persistent breech presentation at term: offer external cephalic version first.' },
            { k: 'step', chip: 'OFFER', sub: 'ECV AT TERM', lines: [
                'Offer ECV unless there is an absolute contraindication; explain the risks, benefits and what it means for the mode of birth. [A]',
                'Offer from {g:37+0 weeks}. [B] A nulliparous woman may be offered it from {g:36+0 weeks}. [P]',
                'Success is about {b:50%}. [A] Successful ECV lowers the chance of caesarean. [A]',
                'After a failed attempt at {g:36+0} or later, few babies turn spontaneously; few revert after success. [B]',
            ], more: [
                { h: 'Success figures', lines: ['Multiparous about {b:60%}, nulliparous about {b:40%}. Spontaneous turning after a failed term attempt: only {b:3 to 7%}. Reversion after success: about {b:3%}. [GTG 20a]', 'No upper gestation limit; intrapartum ECV may be considered with consent, intact membranes and no contraindication. [GTG 20a]'] },
                { h: 'Labour after ECV', lines: ['Slightly higher caesarean and instrumental rates than after spontaneous cephalic presentation. [B]', 'ECV after one previous caesarean appears no riskier than with an unscarred uterus. [C]'] },
            ] },
            { k: 'route', title: 'CONTRAINDICATIONS', lines: [
                'No general consensus on eligibility. [C] Only abruption, severe pre-eclampsia and abnormal fetal Doppler or CTG have supporting evidence.',
                '{r:Generally avoided:} an absolute reason for caesarean (for example placenta praevia major), multiple pregnancy (except after the first twin), rhesus isoimmunisation, bleeding now or within {g:1 week}, abnormal EFM, ruptured membranes, no consent. [GTG 20a]',
                'Extra caution with oligohydramnios or hypertension. [GTG 20a]',
            ], more: [
                {"h": "A PRIOR CAESAREAN IS NOT AN AUTOMATIC EXCLUSION", "lines": ["A single previous caesarean is not in itself an absolute contraindication to ECV. Review the individual indication, operative history, current pregnancy and local expertise. [RCOG GTG 20a]", "If another indication for caesarean is present or fetal wellbeing is abnormal, reassess whether version is appropriate rather than simply relying on gestation. [RCOG GTG 20a]"]},
            ] },
            { k: 'step', chip: 'DO IT', sub: 'SAFELY', lines: [
                'Where monitoring and surgical delivery are available; by a trained practitioner or a trainee under direct supervision. [P]',
                'Tocolysis with a betamimetic improves success. [A] Regional analgesia is not routine; consider it for a repeat attempt or if she cannot tolerate ECV. [B]',
                'EFM before; ultrasound during and after to confirm a normal fetal heart rate. EFM after the procedure. [P]',
                'Routine pre-caesarean preparation (fasting, premedication, IV access unless for tocolysis) is not needed. [P]',
            ], more: [
                { h: 'Tocolysis regimen', lines: ['Pragmatic regimen: salbutamol {b:250 micrograms} in {b:25 ml} normal saline ({b:10 micrograms/ml}) by slow IV injection, or terbutaline {b:250 micrograms} subcutaneously.', 'Not with significant cardiac disease or hypertension; ineffective on beta-blockers. Expect palpitations, tachycardia, flushing, tremor. [GTG 20a]'] },
                { h: 'Attempt limits', lines: ['Suggested limit: no more than {b:4} attempts and about {b:10 minutes} overall (limited evidence). [GTG 20a]'] },
            ] },
            { k: 'step', chip: 'AFTER', sub: 'ECV', lines: [
                'Transient bradycardia under {g:3 min} is common: continuous monitoring in left lateral. Persisting and not improving after {g:6 min}: prepare category {b:1} caesarean. [GTG 20a]',
                'Advise urgent birth for vaginal bleeding, unexplained abdominal pain, or an abnormal CTG that persists. [GTG 20a]',
                '{c:D-negative:} test for fetomaternal haemorrhage and offer anti-D. [D]',
            ], more: [
                { h: 'Anti-D', lines: ['Minimum {b:500 iu} within {g:72 hours} unless the baby is known to be D negative. A strongly positive Kleihauer (over {b:30 ml}) needs immediate fetal review. [GTG 20a]'] },
                { h: 'How often it goes wrong', lines: ['Emergency caesarean within {g:24 hours}: about {b:0.5%}, over 90% for bleeding or an abnormal CTG. Fetomaternal haemorrhage about {b:2.4%}. [GTG 20a]'] },
            ] },
            { k: 'split',
                l: { t: 'ECV SUCCEEDS', lines: ['Continue as a cephalic pregnancy.', 'Labour after ECV: slightly more caesarean and instrumental birth. [B]'] },
                r: { t: 'FAILED, DECLINED OR NOT SUITABLE', lines: ['Counsel on planned vaginal breech birth versus planned caesarean, with absolute risks. [A]', 'Assess for higher-risk features before any plan for vaginal birth. [GTG 20b]'] } },
            { k: 'route', title: 'COUNSEL ON THE ROUTE OF BIRTH', lines: [
                'Planned caesarean gives a small drop in perinatal mortality. [A] Part of that is avoiding stillbirth after {g:39 weeks}; only the vaginal-birth part is unique to breech. [B]',
                '{c:Perinatal mortality:} about {b:0.5/1000} planned caesarean after {g:39+0}; {b:2.0/1000} planned vaginal breech; {b:1.0/1000} planned cephalic birth. [C]',
                'Planned vaginal breech raises low Apgar scores and serious short-term complications; long-term morbidity not shown. [B]',
                'Maternal complications are least with successful vaginal birth, highest with emergency caesarean, needed in about {b:40%} of planned vaginal breech births. [B]',
                '{c:Caesarean raises risks in later pregnancies:} VBAC, repeat caesarean, abnormally invasive placenta. [B] Small rise in stillbirth risk in later babies, maybe not causal. [C]',
                'Counsel in an unbiased way, with absolute as well as relative risks. [GTG 20b]',
            ] },
            { k: 'route', title: 'HIGHER-RISK FOR VAGINAL BIRTH', lines: [
                'Caesarean is recommended when any of these is present, or an independent indication for caesarean exists: [C]',
                '{r:Hyperextended neck} on ultrasound. Estimated weight {b:over 3.8 kg}. Estimated weight {b:under the 10th centile}. {r:Footling} presentation. Antenatal fetal compromise.',
                'The role of pelvimetry is unclear. [C]',
                'A skilled attendant is essential. [C] A unit without experienced staff should say so and offer referral to one that has. [C]',
            ] },
            { k: 'step', chip: 'LABOUR', sub: 'PLANNED VAGINAL BREECH', lines: [
                'Birth in a hospital with immediate caesarean facilities; theatre is not routine. [D] Water birth is not recommended. [GTG 20b]',
                'Induction is not usually recommended. Oxytocin only for slow progress with epidural and under {b:4 in 10} contractions. [D]',
                'Continuous EFM may improve outcomes; if declined, auscultate as for cephalic with conversion to EFM if abnormal. [D]',
                'Amniotomy only for definite indications (cord compression risk). Abnormal EFM before the active second stage: caesarean unless the buttocks are visible or progress is rapid. [GTG 20b]',
                'Passive second stage first. Breech not visible within {g:2 hours} of passive second stage: caesarean normally recommended. Pushing is encouraged only once the breech is visible. [D]',
            ], more: [
                { h: 'Position and delivery', lines: ['Semirecumbent or all-fours, by her preference and the attendant experience; be ready to return to semirecumbent. [P]', 'Hands-off, no traction. Hold the pelvic girdle, never the soft tissues; never hyperextend the neck. Selective episiotomy. [GTG 20b]'] },
                { h: 'When to assist', lines: ['Assist, without traction, for delay or poor fetal condition. [P]', 'Intervene if more than {g:5 min} from buttocks to head, more than {g:3 min} from umbilicus to head, poor tone, or extended arms or neck. [GTG 20b]', 'Techniques: arms hooked down, or Lovset if nuchal; head by Mauriceau-Smellie-Veit or forceps; suprapubic pressure to aid flexion. Burns-Marshall is not advised. Bracht is the alternative. [GTG 20b]'] },
            ] },
            { k: 'route', title: 'UNPLANNED BREECH IN LABOUR', lines: [
                'Management depends on the stage of labour, risk features, available expertise and informed consent. [C]',
                '{c:Near or in the active second stage:} do not routinely offer caesarean. [GTG 20b]',
                '{c:If time allows:} ultrasound for neck position, legs and weight, then counsel as for planned vaginal birth. [GTG 20b]',
                'Every maternity unit needs a protocol for advanced labour with a breech and skilled supervision. [GTG 20b]',
            ], more: [
                {"h": "IN ADVANCED LABOUR, ASSESS BEFORE CHANGING ROUTE", "lines": ["Obtain experienced help early. Consider stage and progress, fetal condition, available expertise and the patient's informed preferences. [RCOG GTG 20b]", "A caesarean is not automatically the safest choice when the active second stage is already advanced. Follow the unit’s emergency breech pathway and prepare neonatal support. [RCOG GTG 20b]"]},
            ] },
            { k: 'split',
                l: { t: 'PRETERM BREECH', lines: ['Spontaneous preterm labour: routine caesarean not recommended; individualise. [C]', 'At {g:22+0 to 25+6}: caesarean not routinely recommended. [C]', 'Birth planned for maternal or fetal compromise: planned caesarean. [GTG 20b]', 'Head entrapment: cervical incisions (vaginal) or vertical extension (caesarean), with or without tocolysis. [D]'] },
                r: { t: 'TWINS', lines: ['Breech first twin: planned caesarean recommended (limited evidence). [C]', 'Spontaneous labour with a breech first twin: not routine emergency caesarean; individualise. [C]', 'Breech second twin: routine caesarean is not recommended, term or preterm. [B]'] } },
            { k: 'route', title: 'OTHER METHODS AND SERVICE', lines: [
                'Moxibustion at {g:33 to 35 weeks} may be considered with a trained practitioner. [C]',
                '{c:Postural management alone:} no evidence it promotes version. [B]',
                'Use simulation to rehearse breech birth skills. Each department sets case selection and management guidance. [C] Consider a counselling checklist. [GTG 20b]',
            ] },
            { k: 'final', lines: ['Adhering to a protocol lowers early neonatal morbidity. [C] The essentials are case selection, a strict protocol and skilled attendants. [GTG 20b]', 'Most women tolerate ECV but it can be painful. [C]'] },
        ],
        trap: '{r:A failed ECV does not mean automatic caesarean.} Counsel on both routes with absolute risks: {b:0.5}, {b:2.0} and {b:1.0} per 1000. [GTG 20b]',
        flags: [
            'Bradycardia after ECV lasting more than {g:6 min} and not improving: prepare category {b:1} caesarean.',
            '{c:Vaginal bleeding or unexplained abdominal pain after ECV:} advise urgent birth.',
            '{c:Abnormal EFM before the active second stage:} caesarean unless the buttocks are visible or progress is rapid.',
            'Breech not visible within {g:2 hours} of the passive second stage: caesarean normally recommended.',
            'More than {g:5 min} buttocks to head, or {g:3 min} umbilicus to head, or poor tone: assist now, without traction.',
        ],
        walk: [
            { q: 'Breech confirmed and she is not yet in labour?', sub: 'Persistent breech at term.', yes: 1, no: 6 },
            { q: 'Any contraindication to ECV?', sub: 'Praevia major or another absolute reason for caesarean, multiple pregnancy, rhesus isoimmunisation, bleeding in the last {g:1 week}, abnormal EFM, ruptured membranes, no consent.', yes: 7, no: 2 },
            { q: 'ECV offered (from {g:37+0}, nulliparous from {g:36+0}) and successful?', sub: 'Success about {b:50%}; use tocolysis.', yes: 8, no: 3 },
            { q: 'Any higher-risk feature for vaginal birth?', sub: 'Hyperextended neck, estimated weight over {b:3.8 kg} or under the 10th centile, footling, fetal compromise, or an independent indication for caesarean.', yes: 9, no: 4 },
            { q: 'Skilled attendant and a unit with immediate caesarean cover?', yes: 5, no: 10 },
            { q: 'After counselling, does she choose planned vaginal breech birth?', sub: 'Counselled with absolute risks.', yes: 11, no: 12 },
            { end: 'Unplanned breech in labour: depends on stage, risk features, expertise and consent. Near or in active second stage, do not routinely offer caesarean. [GTG 20b]', tone: 'blue' },
            { end: 'ECV not suitable: counsel on planned caesarean versus planned vaginal breech birth, once higher-risk features are checked. [GTG 20a, 20b]', tone: 'amber' },
            { end: 'ECV succeeded: continue as cephalic. Labour after ECV carries slightly more caesarean and instrumental birth. [B]', tone: 'green' },
            { end: 'Caesarean is recommended. Planned vaginal birth carries more perinatal risk with these features. [C]', tone: 'red' },
            { end: 'Offer referral to a unit with greater skill and experience. [C]', tone: 'amber' },
            { end: 'Planned vaginal breech birth: hospital with caesarean cover, continuous EFM, passive second stage first, hands-off, protocol-led. [GTG 20b]', tone: 'green' },
            { end: 'Planned caesarean: small fall in perinatal mortality; discuss the risks for future pregnancies. [A]', tone: 'blue' },
        ],
        quiz: { q: 'A nulliparous woman has a persistent breech baby. From what gestation may ECV be offered?', opts: ['{g:34+0 weeks}', '{g:35+0 weeks}', '{g:36+0 weeks}', '{g:38+0 weeks}'], a: 2, why: 'ECV is offered at term from {g:37+0}; a nulliparous woman may be offered it from {g:36+0}. [GTG 20a]', ref: 'RCOG GTG 20a' },
        pearls: [
            'Offer ECV to everyone with a term breech unless there is an absolute contraindication. [A]',
            '{c:Tocolysis improves success:} salbutamol {b:250 micrograms} slow IV or terbutaline {b:250 micrograms} SC. [A]',
            '{c:D-negative after ECV:} fetomaternal haemorrhage test and anti-D, minimum {b:500 iu} within {g:72 hours}. [D]',
            '{c:Planned vaginal breech:} about {b:40%} end in emergency caesarean. [B]',
        ],
    },
    {
        id: 18, title: 'Fetal growth restriction', sub: 'Risk-stratify, scan, then time the birth by Doppler and CTG', cat: 'Antenatal', code: 'GTG 31', checked: '9 Dec 2026',
        src: 'RCOG Green-top 31, 3rd ed (2024)', href: 'https://www.rcog.org.uk/gtg31',
        blocks: [
            { k: 'trigger', text: 'Small or slowly growing fetus, or a woman with risk factors for placental dysfunction: classify as SGA or FGR before choosing surveillance.' },
            { k: 'route', title: 'DEFINITIONS', lines: [
                '{c:SGA:} estimated size under the {g:10th centile}. {b:FGR:} use gestation-specific criteria, considering AC/EFW, growth trajectory and relevant Dopplers. AC/EFW under the {g:3rd centile} meets the consensus criterion; declining growth can matter even above the 10th. [GTG 31]',
                'Early FGR is before {g:32+0 weeks}; late FGR is from {g:32+0 weeks}. [GTG 31]',
                'FGR carries more risk than SGA and is more often linked to maternal hypertension. A normal umbilical artery Doppler from {g:32+0} does not exclude FGR or fetal compromise. [GTG 31]',
                '{c:Do not describe FGR as symmetrical or asymmetrical:} it does not predict outcome. [GTG 31]',
            ], more: [
                {"h": "USE EARLY AND LATE CONSENSUS CRITERIA SEPARATELY", "lines": ["Before 32 weeks, the Delphi consensus includes AC/EFW below the third centile or absent umbilical end-diastolic flow, or AC/EFW below the tenth with abnormal uterine or umbilical artery PI. [RCOG GTG 31 Table 1]", "From 32 weeks, consider AC/EFW below the third centile or at least two of: AC/EFW below the tenth, crossing more than two growth quartiles, and abnormal CPR or umbilical artery PI. Review the full clinical context. [RCOG GTG 31 Table 1]"]},
            ] },
            { k: 'step', chip: 'PREVENT', sub: 'AND RISK-ASSESS', lines: [
                'Aspirin {b:150 mg} at night from {g:12+0} to {g:36+0} for women at risk of pre-eclampsia or placental dysfunction. [A]',
                'Uterine artery Doppler at {g:18+0 to 23+6} for high risk: previous FGR, pre-eclampsia or SGA stillbirth, maternal medical conditions, abnormal biomarkers. [B]',
                'Review the anomaly scan findings in the growth risk assessment. [GPP]',
            ], more: [
                { h: 'Why Doppler here', lines: ['Mean uterine artery PI is the index to use; notching is not recommended. Repeating the Doppler later adds little. [GTG 31]', 'Most of the benefit is identifying women at risk of early pre-eclampsia. [GTG 31]'] },
            ] },
            { k: 'split',
                l: { tn: 'green', t: 'LOW OR MODERATE RISK', lines: ['Low risk: symphysis-fundal height at each appointment from {g:24+0}, no more often than every {g:2 weeks}, first by {g:28+6}. [C]', 'Moderate risk: serial scans from {g:32+0}, every {g:4 weeks}. [B]'] },
                r: { tn: 'red', t: 'HIGH RISK', lines: ['Normal uterine artery Doppler: serial scans from {g:32+0}. [B]', 'Mean PI over the {g:95th centile}: scans from {g:24+0 to 28+6}. [B]'] } },
            { k: 'route', title: 'MEASURE WELL', lines: [
                'Use the Hadlock three-parameter formula for estimated weight. [C]',
                'Plot every measurement on a growth chart; use standard planes and calliper placement. [C]',
                'Use the same Doppler reference charts across all departments. [GPP]',
                '{r:Update July 2026:} in December 2025 NHS England asked all maternity units in England to stop using Intergrowth 21 EFW charts (2000 or 2017 versions): they can under-detect SGA. Use a chart supported by RCOG guidance (Hadlock, WHO, FMF or Perinatal Institute GROW). SFH charts are unaffected. [RCOG GTG 31 update; NHS England letter 10 Dec 2025]',
            ] },
            { k: 'step', chip: 'SGA', sub: 'EFW 3RD TO 10TH CENTILE', lines: [
                'Repeat biometry every {g:2 weeks}. [C] More frequent scans raise false-positive FGR diagnoses. [GTG 31]',
                '{c:Umbilical artery Doppler is the primary tool:} at diagnosis, then at least every {g:2 weeks}. [B]',
                'Birth before {g:39+0} only for maternal or fetal compromise. [C]',
                '{c:If FGR is excluded:} consider birth or induction at {g:39+0}, birth by {g:39+6}. [B]',
                'Induction is not contraindicated in SGA. [C]',
            ], more: [
                {"h": "MAKE SURE FGR IS EXCLUDED BEFORE USING THE SGA TIMING", "lines": ["Review serial growth and placental function, not an isolated centile. Falling growth can be clinically important even if the fetus is still above the tenth centile. [RCOG GTG 31]", "When FGR is excluded, use the SGA timing branch. If there is evidence of maternal or fetal compromise, seek specialist reassessment rather than waiting for the scheduled birth date. [RCOG GTG 31]"]},
            ] },
            { k: 'step', chip: 'EARLY FGR', sub: 'BEFORE 32+0', lines: [
                'Tertiary unit with the highest level neonatal care and fetal medicine input. [GPP]',
                'Biometry every {g:2 weeks}. [B]',
                'Monitor at least {g:weekly}; {g:2 to 3 times weekly} when umbilical artery Doppler is abnormal. Include cCTG and/or ductus venosus. [B]',
                'cCTG with short-term variation (STV) as the key parameter. [GPP]',
                '{c:Reduced fetal movements:} cCTG. [GPP]',
            ], more: [
                { h: 'How often, by Doppler stage', lines: ['Umbilical artery borderline (PI over the 95th centile): weekly. Pre-critical (absent EDF): alternate days. Critical (reversed EDF): daily cCTG and/or ductus venosus. [GTG 31]', 'Sudden deterioration can occur. [GTG 31]'] },
                { h: 'Doppler grading', lines: ['Ductus venosus: PIV over the 95th centile is borderline; absent {g:a} wave is pre-critical; reversed {g:a} wave is critical. [GTG 31]', 'Before 37+0, MCA CPR or UCR can guide monitoring but must not decide birth. [GPP]'] },
            ] },
            { k: 'route', title: 'WHEN TO DELIVER: EARLY FGR', lines: [
                'Before {g:26+0}: personalise care. [GPP]',
                'From {g:26+0}, birth for repeated persistent unprovoked decelerations, or: [B]',
                '{g:26+0 to 28+6}: ductus venosus {g:a} wave at or below baseline, or STV under {b:2.6 ms}.',
                '{g:29+0 to 31+6}: ductus venosus {g:a} wave at or below baseline, or STV under {b:3.0 ms}.',
                '{g:32+0 to 33+6} (consider after {g:30+0}): reversed umbilical EDF, or STV under {b:3.5 ms}.',
                'From {g:34+0} (consider after {g:32+0}): absent umbilical EDF, or STV under {b:4.5 ms}.',
                'Counsel with neonatology before very preterm birth, using weight and gestation. [GTG 31]',
            ], more: [
                {"h": "PLAN EARLY BIRTH WITH FETAL MEDICINE AND NEONATOLOGY", "lines": ["Use gestation-specific computerized CTG and Doppler thresholds with the tertiary team. Take persistent unprovoked decelerations and maternal condition into account rather than waiting for a single numeric threshold. [RCOG GTG 31]", "Arrange neonatal counselling using gestation and estimated weight. When transfer or fetal optimisation is appropriate, do it without delaying an indicated birth. [RCOG GTG 31]"]},
            ] },
            { k: 'step', chip: 'LATE FGR', sub: 'FROM 32+0', lines: [
                'Ductus venosus is unlikely to help. A normal umbilical artery Doppler does not exclude placental dysfunction, so use other surveillance. [GPP]',
                '{c:Reduced fetal movements:} cCTG. [GPP]',
                '{c:Birth if repeated persistent unprovoked decelerations, or:} [GPP]',
                'cCTG STV under {b:3.5 ms} at {g:32+0 to 33+6}, or under {b:4.5 ms} from {g:34+0}.',
                '{c:Umbilical absent EDF:} consider at {g:32 weeks}, absolute by {g:34 weeks}. PI over the 95th centile at {g:36+0 to 36+6}.',
                '{r:Birth is initiated from 37+0 and completed by 37+6.} [A]',
            ], more: [
                { h: 'Birthweight under the 3rd centile', lines: ['Highest stillbirth risk: do not exceed {g:37+6}, whatever the Doppler. [GTG 31]'] },
                { h: 'Cerebral Doppler', lines: ['After {g:37+0} an abnormal MCA, CPR or UCR can guide timing. A normal result does not reassure; birth by {g:37+6} regardless. [D]'] },
            ] },
            { k: 'step', chip: 'OPTIMISE', sub: 'BEFORE PLANNED BIRTH', lines: [
                'Antenatal corticosteroids from {g:24+0} to {g:34+6}, ideally {g:48 hours} before birth. [A]',
                '{c:Magnesium sulphate for neuroprotection:} offer {g:24+0 to 29+6}, consider up to {g:33+6}. [B]',
                'Offer transfer to a unit with neonatal cots when safe; babies under {g:27 weeks} or EFW under {b:800 g} need a NICU. [B] [GPP]',
                'Involve the neonatal team early. [B]',
            ] },
            { k: 'split',
                l: { t: 'CAESAREAN', lines: ['Abnormal cCTG STV, ductus venosus change, or absent or reversed umbilical EDF: caesarean, after steroids and magnesium sulphate. [GPP]'] },
                r: { t: 'INDUCTION CAN BE OFFERED', lines: ['SGA or late FGR with normal umbilical Doppler, or raised PI with EDF present: continuous FHR monitoring from the start of contractions. [GPP]', 'Consider mechanical methods. [C]', 'Admit early in spontaneous labour for continuous monitoring. [GPP]'] } },
            { k: 'final', lines: ['Emergency caesarean for suspected compromise ranges widely (6 to 45%), highest when serial measurements suggest FGR. [GTG 31]', 'Offer postnatal investigation and pre-pregnancy counselling. [GTG 31]'] },
        ],
        trap: '{r:A normal umbilical artery Doppler does not rule out FGR after 32+0.} In late FGR use cCTG and the other surveillance, and start birth from {g:37+0}, completed by {g:37+6}. [A]',
        flags: [
            '{c:Repeated persistent unprovoked fetal heart rate decelerations:} birth.',
            '{c:Early FGR:} ductus venosus {g:a} wave at or below baseline, or STV under the threshold for the gestation: plan birth.',
            'Absent or reversed umbilical EDF with abnormal cCTG or ductus venosus: caesarean after steroids and magnesium sulphate.',
            '{c:Late FGR:} birth must start from {g:37+0} and finish by {g:37+6}.',
            '{c:Reduced fetal movements in FGR:} cCTG.',
        ],
        walk: [
            { q: 'Fetal size under the 10th centile, or risk factors for placental dysfunction?', yes: 1, no: 6 },
            { q: 'Does assessment meet criteria for FGR for this gestation?', sub: 'Use size, growth trend and relevant Dopplers. A normal umbilical Doppler at 32 weeks or later does not exclude FGR.', yes: 2, no: 5 },
            { q: 'Before 32+0 weeks?', sub: 'Early FGR.', yes: 3, no: 4 },
            { q: 'Ductus venosus a wave at or below baseline, STV under the gestation threshold, or repeated unprovoked decelerations?', sub: 'STV under {b:2.6 ms} at {g:26+0 to 28+6}, under {b:3.0 ms} at {g:29+0 to 31+6}.', yes: 7, no: 8 },
            { q: 'Repeated unprovoked decelerations, low STV, or umbilical EDF absent (by 34 weeks) or reversed (at 32 weeks)?', sub: 'STV under {b:3.5 ms} at {g:32+0 to 33+6}, under {b:4.5 ms} from {g:34+0}.', yes: 9, no: 10 },
            { q: 'Is the fetus compromised (abnormal Doppler, CTG or maternal indication)?', sub: 'SGA: biometry and umbilical artery Doppler every {g:2 weeks}.', yes: 11, no: 12 },
            { end: 'Routine surveillance by risk: SFH from {g:24+0} (low risk), scans every {g:4 weeks} from {g:32+0} (moderate), uterine artery Doppler at {g:18+0 to 23+6} (high). Aspirin {b:150 mg} nightly if at risk. [B] [C] [A]', tone: 'green' },
            { end: 'Plan birth. Tertiary unit; steroids from {g:24+0}; magnesium sulphate {g:24+0 to 29+6}, consider to {g:33+6}. Abnormal cCTG, ductus venosus or absent or reversed EDF: caesarean. [GPP]', tone: 'red' },
            { end: 'Continue tertiary care: biometry every {g:2 weeks}, cCTG and/or ductus venosus at least weekly, {g:2 to 3 times weekly} if umbilical artery abnormal. [B]', tone: 'amber' },
            { end: 'Plan birth, with steroids and magnesium sulphate as the gestation allows. Abnormal cCTG or absent or reversed EDF: caesarean. [GPP]', tone: 'red' },
            { end: 'Keep other surveillance (a normal umbilical Doppler does not exclude FGR). Initiate birth from {g:37+0}, complete by {g:37+6}. [A]', tone: 'amber' },
            { end: 'Birth before {g:39+0} only for maternal or fetal compromise. Optimise with steroids and magnesium sulphate if preterm. [C]', tone: 'red' },
            { end: 'Continue every-2-week scans. FGR excluded: consider birth or induction at {g:39+0}, birth by {g:39+6}. [B]', tone: 'green' },
        ],
        quiz: { q: 'By what gestation should birth be completed for a woman with late FGR?', opts: ['{g:36+6 weeks}', '{g:37+6 weeks}', '{g:38+6 weeks}', '{g:39+6 weeks}'], a: 1, why: 'Birth should be initiated from {g:37+0} and completed by {g:37+6}. [A] The {g:39+6} limit applies to SGA with FGR excluded. [GTG 31]', ref: 'RCOG GTG 31' },
        pearls: [
            'SGA describes size under the {g:10th centile}; FGR may be indicated by severe smallness, reduced growth velocity and/or placental dysfunction, applying early or late criteria. [GTG 31]',
            'Aspirin {b:150 mg} nightly from {g:12+0} to {g:36+0} when at risk. [A]',
            'Early FGR is timed by cCTG STV and ductus venosus, not by MCA Doppler. [GPP]',
            '{c:Late FGR:} birth started from {g:37+0}, finished by {g:37+6}. [A]',
        ],
    },
    {
        id: 19, title: 'Birth after previous caesarean (VBAC)', sub: 'Counsel on planned VBAC versus repeat caesarean, then manage the chosen route', cat: 'Antenatal', code: 'GTG 45', checked: '9 Dec 2026',
        src: 'RCOG Green-top 45, 2nd ed (2015)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/birth-after-previous-caesarean-birth-green-top-guideline-no-45',
        blocks: [
            { k: 'trigger', text: 'Woman with a previous caesarean: counsel on planned VBAC versus elective repeat caesarean (ERCS), agree the plan before the due date.' },
            { k: 'step', chip: 'SUITABLE?', sub: 'WHO CAN PLAN VBAC', lines: [
                'Offer planned VBAC to most women with a singleton, cephalic pregnancy at {g:37+0} or beyond and one previous lower segment caesarean, with or without a previous vaginal birth. [B]',
                'Review the previous operation notes and the current pregnancy for contraindications. [GTG 45]',
                '{c:Two or more lower segment caesareans:} VBAC may be offered after counselling by a senior obstetrician, in a unit with immediate surgical delivery. [C]',
            ] },
            { k: 'route', title: 'CONTRAINDICATIONS', lines: [
                '{r:Planned VBAC is contraindicated} with previous uterine rupture or a classical caesarean scar, or any absolute contraindication to vaginal birth such as major placenta praevia. [D]',
                'Complicated scars (inverted T or J, low vertical incision, significant extension at the primary caesarean): senior obstetrician decides case by case. [D]',
                '{c:Previous myomectomy or uterine surgery:} manage as at least equivalent to VBAC risk. [GTG 45]',
            ], more: [
                {"h": "CHECK THE UTERINE INCISION, NOT THE SKIN SCAR", "lines": ["Obtain the prior operation note if possible. A classical uterine incision, previous rupture or an absolute contraindication to vaginal birth rules out planned VBAC. [RCOG GTG 45]", "Refer uncertain or complicated scars for senior obstetric assessment. Make a written plan for the chosen route and what to do if labour starts before a planned caesarean. [RCOG GTG 45]"]},
            ] },
            { k: 'step', chip: 'COUNSEL', sub: 'RISKS AND SUCCESS', lines: [
                'Success of planned VBAC is {b:72 to 75%}. [C] With a previous vaginal birth, especially a previous VBAC, it is {b:85 to 90%}. [C]',
                'Successful VBAC has the fewest complications; the greatest risk is a trial of VBAC ending in emergency caesarean. [B]',
                'Uterine rupture is about {b:1 in 200 (0.5%)} with planned VBAC. [B]',
                'Birth-related perinatal death is extremely low and comparable to a nulliparous woman in labour. [C]',
                'ERCS carries a small rise in placenta praevia or accreta and pelvic adhesions in later pregnancies. [C]',
            ], more: [
                { h: 'Absolute numbers (term)', lines: ['Rupture: VBAC about {b:0.5%}, ERCS {b:0.02%}. Perinatal death: VBAC {b:4 per 10 000}, ERCS {b:1 per 10 000} or less. [GTG 45]', 'Extra antepartum stillbirth beyond {g:39+0} while awaiting spontaneous labour: {b:10 per 10 000}. [GTG 45]', 'Transient respiratory morbidity: VBAC {b:2 to 3%}, ERCS {b:4 to 5%}. [GTG 45]'] },
                { h: 'Predictors of success', lines: ['Less likely: induction, no previous vaginal birth, BMI over {b:30}, previous caesarean for dystocia. All four together: success about {b:40%}. [GTG 45]', 'More likely: spontaneous labour, age under {b:40}, BMI under {b:30}, birthweight under {b:4 kg}, earlier caesarean for malpresentation. [GTG 45]', 'Counsel with local VBAC success rates where available. [GTG 45]'] },
                { h: 'Rupture risk factors', lines: ['Interval under {g:12 months}, post-dates, age {b:40} or more, obesity, low Bishop score, macrosomia, thin lower segment. These do not contraindicate VBAC but inform decisions on induction. [GTG 45]'] },
            ] },
            { k: 'route', title: 'DOCUMENT AND DECIDE', lines: [
                'Use a VBAC checklist or care pathway and give a patient leaflet. [B]',
                'Document the counselling. Agree the final plan with the woman before the expected date; usually by {g:36+0}. [P]',
                'Counsel about the mode of birth after the mid-trimester scan. An obstetrician should be involved for contraindications, uncertainty, requested ERCS, induction or complications. [GTG 45]',
                'If ERCS is booked, document a plan for labour starting first (up to {b:10%} labour before {g:39+0}). [P]',
            ] },
            { k: 'split',
                l: { t: 'PLANNED VBAC', lines: ['Continue to the labour steps below.', 'Spontaneous labour is safest; induction or augmentation raises the risk of rupture and caesarean. [D]'] },
                r: { t: 'ERCS', lines: ['Perform after {g:39+0}. [A]', 'Antibiotics before skin incision. [B]', 'Thromboprophylaxis per RCOG guidance. [P]', 'Praevia: early recognition, multidisciplinary approach, informed consent. [P]'] } },
            { k: 'step', chip: 'LABOUR', sub: 'PLANNED VBAC', lines: [
                'Staffed and equipped delivery suite with immediate caesarean and advanced neonatal resuscitation. [P]',
                'Continuous EFM from the onset of regular contractions. [D]',
                'One-to-one care, IV access with FBC and group and save, regular symptom and sign checks, cervical assessment at least {g:4-hourly}. [GTG 45]',
                'Epidural is not contraindicated; a rising analgesia need may signal impending rupture. [D]',
                '{c:Unplanned labour after a caesarean:} discuss feasibility with an experienced obstetrician. [P]',
            ] },
            { k: 'route', title: 'SUSPECT UTERINE RUPTURE', lines: [
                '{r:Abnormal CTG} is the most consistent sign (66 to 76%). Also severe pain persisting between contractions, scar tenderness, vaginal bleeding, haematuria, stopped contractions, maternal tachycardia or shock, loss of station. [GTG 45]',
                'The classic triad (pain, bleeding, FHR abnormality) is present in under {b:10%}. [GTG 45]',
                'Suspected uterine rupture requires immediate escalation, expeditious laparotomy and neonatal resuscitation. The 18-minute figure is observational, not a safe waiting period. [GTG 45]',
                'Most ruptures happen in labour, peak at {g:4 to 5 cm} dilatation. [GTG 45]',
            ], more: [
                {"h": "ESCALATE BEFORE THE CLASSIC TRIAD APPEARS", "lines": ["A new CTG abnormality, new persistent pain, bleeding, loss of station or maternal instability can raise concern for rupture. Do not wait for all three classic features. [RCOG GTG 45]", "Call the obstetric, anaesthetic and neonatal teams immediately and prepare for laparotomy and resuscitation. Do not treat a published observational time as a safety threshold. [RCOG GTG 45]"]},
            ] },
            { k: 'step', chip: 'INDUCE', sub: 'OR AUGMENT', lines: [
                '{c:Induction or augmentation:} {b:2 to 3 fold} more rupture and about {b:1.5 fold} more caesarean than spontaneous VBAC labour. [D]',
                'A senior obstetrician discusses the decision, the method, oxytocin, the interval for vaginal examinations and when to stop. [P]',
                'Mechanical induction (amniotomy or Foley) has less rupture risk than prostaglandins. [D]',
                'Oxytocin above {b:20 milliunits/min} raises rupture risk four-fold or more. [GTG 45]',
            ], more: [
                { h: 'Prostaglandin numbers', lines: ['Rupture with prostaglandin induction {b:0.87%}, versus {b:0.29%} without. If used, restrict the total dose per local guideline, or use a Foley. [GTG 45]'] },
            ] },
            { k: 'route', title: 'SPECIAL CIRCUMSTANCES', lines: [
                'Post-dates, twins, macrosomia, antepartum stillbirth, age {b:40} or more: uncertain safety, so take a cautious approach. [P]',
                'At {g:41+0} without labour: senior review (cervix, previous vaginal birth, preference for sweep, induction or ERCS). [GTG 45]',
                '{c:Preterm:} planned VBAC has similar success to term with a lower rupture risk. [B]',
                '{c:Suspected macrosomia:} ultrasound is a poor predictor. [GTG 45]',
            ] },
            { k: 'final', lines: ['Planned VBAC is a safe choice for most women with one previous lower segment caesarean. [GTG 45]', 'RCOG notes an update of this guideline is in development.'] },
        ],
        trap: '{r:Induction is not forbidden, but it changes the risk.} Rupture rises {b:2 to 3 fold} and caesarean about {b:1.5 fold}, so a senior obstetrician counsels first and a mechanical method is preferred. [D]',
        flags: [
            '{c:Abnormal CTG in VBAC labour:} think uterine rupture.',
            'Severe pain between contractions, scar tenderness, bleeding or haematuria: suspect rupture.',
            'Stopped contractions, loss of station, maternal tachycardia or shock: suspect rupture.',
            '{c:Rising analgesia requirement or frequent epidural top-ups:} possible impending rupture.',
            'Oxytocin above {b:20 milliunits/min} in VBAC: rupture risk rises four-fold or more.',
        ],
        walk: [
            { q: 'Singleton, cephalic, at 37+0 or beyond, with a previous caesarean?', yes: 1, no: 5 },
            { q: 'Previous uterine rupture, classical scar, or an absolute contraindication to vaginal birth (such as major placenta praevia)?', sub: 'Complicated scars: senior obstetrician decides.', yes: 4, no: 2 },
            { q: 'Has she been counselled with absolute risks (success {b:72 to 75%}, rupture about {b:0.5%}) and does she choose planned VBAC?', sub: 'Use a checklist; agree the plan by {g:36+0}.', yes: 3, no: 6 },
            { q: 'Is labour induction or augmentation being considered?', sub: 'Spontaneous onset is safest.', yes: 8, no: 7 },
            { end: 'Planned VBAC is contraindicated: offer ERCS after {g:39+0}. [D]', tone: 'red' },
            { end: 'Outside this pathway: single previous caesarean with a cephalic singleton at term. Twins, post-dates, macrosomia and age 40 or more need a cautious, senior-led plan. [P]', tone: 'amber' },
            { end: 'ERCS after {g:39+0}, antibiotics before the skin incision, thromboprophylaxis; plan for labour starting first. [A] [B] [P]', tone: 'blue' },
            { end: 'Planned VBAC: suitable delivery suite, continuous EFM, one-to-one care, and watch for rupture signs (abnormal CTG, pain, bleeding). [D]', tone: 'green' },
            { end: 'Senior obstetrician counsels: rupture rises {b:2 to 3 fold}, caesarean {b:1.5 fold}. Mechanical methods carry less rupture risk; oxytocin above {b:20 milliunits/min} raises it four-fold or more. [D] [P]', tone: 'amber' },
        ],
        quiz: { q: 'What success rate should a woman with a previous vaginal birth be quoted for planned VBAC?', opts: ['{b:50 to 60%}', '{b:72 to 75%}', '{b:85 to 90%}', '{b:over 95%}'], a: 2, why: 'Overall success is {b:72 to 75%}, but a previous vaginal birth, especially a previous VBAC, is the best predictor: {b:85 to 90%}. [C] [GTG 45]', ref: 'RCOG GTG 45' },
        pearls: [
            'Planned VBAC uterine rupture risk is about {b:1 in 200}. [B]',
            'Success {b:72 to 75%}; with a previous vaginal birth {b:85 to 90%}. [C]',
            'Continuous EFM from the onset of regular contractions. [D]',
            'Mechanical induction has less rupture risk than prostaglandins. [D]',
            'ERCS after {g:39+0}, with antibiotics before the skin incision. [A] [B]',
        ],
    },
    {
        id: 20, title: 'Obstetric anal sphincter injury (OASIS)', sub: 'Third and fourth degree tears: prevent, find, repair, follow up', cat: 'Intrapartum and emergencies', code: 'GTG 29', checked: '9 Dec 2026',
        src: 'RCOG Green-top 29, 3rd ed (2015)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/third-and-fourth-degree-perineal-tears-management-green-top-guideline-no-29/',
        blocks: [
            { k: 'trigger', text: 'Every vaginal birth: examine the perineum and do a rectal examination. If the anal sphincter is involved, classify, repair in theatre and arrange follow-up.' },
            { k: 'route', title: 'CLASSIFY', lines: [
                '{b:1st:} perineal skin or vaginal mucosa. {b:2nd:} perineal muscles, sphincter intact. [D]',
                '{r:3a:} under {b:50%} of EAS thickness torn. {r:3b:} over {b:50%} of EAS torn. {r:3c:} EAS and IAS torn. [D]',
                '{r:4th:} EAS, IAS and anorectal mucosa. [D]',
                '{c:In doubt about the degree of a third-degree tear:} classify to the higher degree. [P] Unsure if over 50%: call it 3b.',
                'Rectal mucosa torn with an intact sphincter complex is a {b:rectal buttonhole tear}, not a fourth-degree tear. Unrepaired, it can lead to a rectovaginal fistula. [GTG 29]',
            ] },
            { k: 'step', chip: 'PREVENT', sub: 'DURING BIRTH', lines: [
                'Warm compress on the perineum during the second stage lowers OASIS. [A]',
                'Perineal protection at crowning ("hands on") can protect. [C]',
                'Evidence that episiotomy protects is conflicting; explain this to the woman. [C]',
                'Consider mediolateral episiotomy in instrumental birth. [D]',
                '{c:If an episiotomy is indicated:} mediolateral, cut at {g:60 degrees} from the midline when the perineum is distended. [D]',
            ], more: [
                { h: 'Risk factors', lines: ['Asian ethnicity, nulliparity, birthweight over {b:4 kg}, shoulder dystocia, occipito-posterior position, prolonged second stage, forceps and ventouse. Risk factors do not predict OASIS accurately. [D]', 'Forceps without episiotomy: OR {b:6.53}; with episiotomy {b:1.34}. Ventouse without episiotomy {b:1.89}; with episiotomy {b:0.57}. [GTG 29]'] },
                { h: 'Hands-on technique', lines: ['Left hand slows the head, right hand protects the perineum, the mother does not push as the head crowns, think about episiotomy. [GTG 29]'] },
            ] },
            { k: 'step', chip: 'FIND IT', sub: 'ASSESS EVERY VAGINAL BIRTH', lines: [
                'Examine systematically, including a {r:digital rectal examination}, before suturing. [P]',
                'Explain, offer inhalational analgesia, good light, a comfortable position that shows the structures. [GTG 29]',
                'Confirm effective local or regional analgesia, then assess the structures involved and the apex. Document it, preferably with a drawing. [GTG 29]',
                '{c:Uncertain about the extent:} ask a more experienced clinician. [GTG 29]',
            ], more: [
                { h: 'Endoanal ultrasound', lines: ['Straight after birth it adds no detection over clinical examination; treat it as a research tool. [GTG 29]'] },
            ] },
            { k: 'step', chip: 'REPAIR', sub: 'IN THEATRE', lines: [
                'Trained clinician, or a trainee under supervision, in theatre with regional or general anaesthesia, good light and instruments. [P]',
                '{c:Heavy bleeding:} vaginal pack and theatre as soon as possible. Repair in the delivery room only after discussion with a senior. [P]',
                '{c:Avoid figure of eight sutures:} they cause ischaemia. [P]',
                'After the repair, do a rectal examination to find any suture through the mucosa; remove it. [P]',
            ], more: [
                {"h": "VERIFY THE REPAIR BEFORE LEAVING THEATRE", "lines": ["Use a trained clinician or direct supervision, with adequate anaesthesia, lighting and instruments. Identify and document the torn structures and the repair method. [RCOG GTG 29]", "Check the rectum after repair to identify any suture passing through anorectal mucosa and remove it if found. Agree postoperative antibiotic, laxative and follow-up arrangements. [RCOG GTG 29]"]},
            ] },
            { k: 'route', title: 'REPAIR TECHNIQUE', lines: [
                '{c:Anorectal mucosa:} continuous or interrupted, with {b:3-0 polyglactin}; avoid PDS. [D]',
                '{c:IAS:} repair separately with interrupted or mattress sutures, no overlap. [C]',
                '{c:EAS, full thickness:} overlap or end-to-end give equivalent outcomes. [A]',
                '{b:EAS, partial thickness} (all 3a, some 3b): end-to-end. [D]',
                '{c:EAS and IAS muscle:} 3-0 PDS or 2-0 polyglactin, equivalent. [B] Bury the knots under the superficial perineal muscles. [B]',
            ] },
            { k: 'step', chip: 'AFTER', sub: 'POSTOPERATIVE CARE', lines: [
                'Broad-spectrum antibiotics after the repair. [B]',
                'Laxatives to reduce wound dehiscence. [C] Do not routinely add bulking agents. [B]',
                'Physiotherapy may help. Review at {g:6 to 12 weeks}, ideally by a clinician with an interest in OASIS. [P]',
                '{c:Incontinence or pain at review:} refer to a specialist gynaecologist or colorectal surgeon. [P]',
                'Tell her about her tear, give written information, document structures, method and sutures. [P]',
            ], more: [
                { h: 'Laxative detail', lines: ['Lactulose for about {b:10 days}, titrated to a soft, not loose, stool. [GTG 29]', 'Adding ispaghula husk raised early incontinence ({b:32.9%} versus {b:18.2%}). [GTG 29]'] },
                { h: 'Suture migration', lines: ['About {b:7%}; trim the ends under local anaesthesia. Burying the knots reduces it. [GTG 29]'] },
            ] },
            { k: 'route', title: 'OUTLOOK AND NEXT BIRTH', lines: [
                '{b:60 to 80%} are symptom-free at {g:12 months}. [B]',
                'Counsel about the mode of birth and document it. [P]',
                'Recurrent OASIS risk in the next birth is about {b:5 to 7%}. [GTG 29]',
                '{c:Episiotomy only if clinically indicated:} its role is unknown. [P]',
                '{c:Symptomatic, or abnormal endoanal ultrasound or manometry:} offer the option of elective caesarean. [P]',
            ], more: [
                {"h": "ASK DIRECTLY ABOUT FUNCTION AT FOLLOW-UP", "lines": ["Ask about bowel urgency, flatus or faecal incontinence, pain, wound problems and the impact on daily activities. Refer ongoing symptoms for specialist assessment. [RCOG GTG 29]", "Discuss future birth options antenatally. Symptoms or abnormal endoanal ultrasound/manometry warrant discussion of planned caesarean; document the patient's preferred plan. [RCOG GTG 29]"]},
            ] },
            { k: 'final', lines: ['Failure to recognise or properly repair OASIS may be substandard care; the injury itself is a known complication of vaginal birth. [GTG 29]', 'RCOG notes a fourth edition is in development.'] },
        ],
        trap: '{r:Do not skip the rectal examination.} A sphincter or mucosal injury cannot be excluded after vaginal birth without one, and most OASIS claims relate to missed injury. [P]',
        flags: [
            '{c:Doubt whether a third-degree tear is over 50%:} classify as 3b.',
            '{c:Rectal mucosal tear with an intact sphincter:} a buttonhole tear; repair it.',
            '{c:Heavy bleeding:} vaginal pack, then theatre.',
            'Suture found through the anorectal mucosa on rectal examination: remove it.',
            '{c:Incontinence or pain at review:} refer to a specialist.',
        ],
        walk: [
            { q: 'Vaginal birth with any perineal trauma?', sub: 'Examine every vaginal birth systematically, with a rectal examination.', yes: 1, no: 4 },
            { q: 'Rectal examination: is the anal sphincter involved?', yes: 2, no: 5 },
            { q: 'Is the anorectal mucosa torn as well?', sub: 'EAS and IAS plus mucosa is 4th degree.', yes: 7, no: 3 },
            { q: 'Is the internal sphincter torn?', sub: '3c if EAS and IAS; 3a under 50% EAS; 3b over 50%.', yes: 8, no: 9 },
            { end: 'No sphincter injury: repair as for a 1st or 2nd degree tear. Document the examination. [P]', tone: 'green' },
            { q: 'Mucosa torn but sphincter complex intact?', sub: 'Rectal buttonhole tear.', yes: 6, no: 4 },
            { end: 'Rectal buttonhole tear: repair; unrepaired it may cause a rectovaginal fistula. [GTG 29]', tone: 'amber' },
            { end: 'Fourth degree: repair in theatre; mucosa 3-0 polyglactin, IAS interrupted, EAS overlap or end-to-end. Antibiotics, laxatives, review at 6 to 12 weeks. [D] [C] [A] [B]', tone: 'red' },
            { end: 'Grade 3c: repair in theatre; IAS separately, no overlap; EAS overlap or end-to-end. Antibiotics, laxatives, follow-up. [C] [A] [B]', tone: 'red' },
            { end: 'Grade 3a or 3b: repair in theatre. Partial thickness (3a, some 3b): end-to-end; full thickness: overlap or end-to-end. In doubt, classify higher. [D] [A] [P]', tone: 'red' },
        ],
        quiz: { q: 'A third-degree tear involves 60% of the external anal sphincter with the internal sphincter intact. What grade is it?', opts: ['{b:3a}', '{b:3b}', '{b:3c}', '{b:4th degree}'], a: 1, why: '3b is over {b:50%} of EAS thickness torn. 3c needs the IAS torn too. [D] [GTG 29]', ref: 'RCOG GTG 29' },
        pearls: [
            'Always do a rectal examination after vaginal birth with perineal trauma. [P]',
            'Warm compress in the second stage lowers OASIS. [A]',
            '{c:Full thickness EAS:} overlap or end-to-end are equivalent. Partial thickness: end-to-end. [A] [D]',
            'Antibiotics and laxatives after repair; no routine bulking agent. [B] [C]',
            '{b:60 to 80%} are symptom-free at {g:12 months}. [B]',
        ],
    },
    {
        id: 21, title: 'Twin and triplet pregnancy', sub: 'Chorionicity decides surveillance, timing and mode of birth', cat: 'Antenatal', code: 'NG137', checked: '9 Dec 2026',
        src: 'NICE NG137 (updated April 2024)', href: 'https://www.nice.org.uk/guidance/ng137/chapter/Recommendations',
        blocks: [
            { k: 'trigger', text: 'Twin or triplet pregnancy: establish chorionicity and amnionicity first. Risk follows chorionicity, not zygosity.' },
            { k: 'step', chip: 'DATE AND TYPE', sub: 'FIRST TRIMESTER SCAN', lines: [
                'Offer a first trimester scan to date the pregnancy and determine chorionicity and amnionicity, ideally at the same scan. [NG137 1.1.1]',
                'Date from the {b:largest} baby. [NG137 1.1.2]',
                'Use the number of placental masses, membranes and thickness, and the lambda or T sign. [NG137 1.1.3]',
                'Present after {g:14+0 weeks}: also use discordant fetal sex. [NG137 1.1.5]',
                '{r:Chorionicity unclear even after referral: manage as monochorionic until proven otherwise.} [NG137 1.1.7]',
                'Do not use 3D ultrasound to decide chorionicity. [NG137 1.1.12]',
            ], more: [
                {"h": "RECORD CHORIONICITY AND LABEL EACH BABY", "lines": ["Use standard first-trimester signs and record stable labels with an image, so the babies can be identified consistently during pregnancy and birth. [NICE NG137]", "Seek experienced review if chorionicity is uncertain. Manage as monochorionic until it is established otherwise, as the monitoring schedule depends on it. [NICE NG137]"]},
            ] },
            { k: 'route', title: 'CARE TEAM AND PREVENTION', lines: [
                'Care from a core multidisciplinary team of named specialist obstetricians, midwives and sonographers; refer to the enhanced team by need. [NG137 1.3.1]',
                'Full blood count at {g:20 to 24 weeks}, repeat at {g:28 weeks}. [NG137 1.2.4]',
                'Low-dose aspirin daily from {g:12 weeks} until birth with {b:2 or more} risk factors for hypertensive disease. [NG137 1.6.2]',
                'Check blood pressure and urine protein at every appointment. [NG137 1.6.1]',
            ] },
            { k: 'step', chip: 'PRETERM BIRTH', sub: 'CERVIX AND STEROIDS', lines: [
                'One cervical length scan at {g:16 to 20 weeks}. [NG137 1.5.2]',
                'Cervix {b:25 mm or less}: offer vaginal progesterone {b:200 mg} at bedtime until {g:34 weeks} or birth. [NG137 1.5.3]',
                'Cervix {b:25 mm or less} found incidentally at {g:20 to 24 weeks}: same offer. [NG137 1.5.4]',
                '{r:Do not offer} intramuscular progesterone, and do not routinely offer arabin pessary, bed rest, cerclage or oral tocolytics. [NG137 1.5.5, 1.5.6]',
                '{c:Corticosteroids targeted only:} no routine untargeted courses. [NG137 1.5.8]',
            ], more: [
                { h: 'Do not use to predict preterm birth', lines: ['Fetal fibronectin alone, and home uterine activity monitoring. [NG137 1.4.14, 1.4.15]'] },
                { h: 'Numbers to tell her', lines: ['About {b:60 in 100} twin pregnancies give birth spontaneously before {g:37 weeks}; about {b:75 in 100} triplet pregnancies before {g:35 weeks}. [NG137 1.9.1, 1.9.2]'] },
            ] },
            { k: 'split',
                l: { t: 'DICHORIONIC TWINS, TRICHORIONIC TRIPLETS', lines: ['No SFH or palpation for growth. [NG137 1.4.17]', 'Scan from {g:24 weeks}: two or more biometric parameters plus deepest vertical pocket each side. [NG137 1.4.18]', 'Interval at most {b:28 days} (twins), {b:14 days} (triplets). [NG137 1.4.19]'] },
                r: { t: 'MONOCHORIONIC', lines: ['Scan every {b:14 days} from {g:16 weeks} until birth. [NG137 1.4.25]', 'Monitor FFTS, growth restriction and TAPS at every scan. [NG137 1.4.24]', 'No SFH or palpation for growth. [NG137 1.4.30]'] } },
            { k: 'route', title: 'GROWTH DISCORDANCE', lines: [
                'Discordance = (larger EFW minus smaller EFW) divided by larger EFW, times {b:100}. Document it. [NG137 1.4.20]',
                'Discordance {b:20% or more} and/or any baby under the {g:10th centile}: scan at least {g:weekly} with umbilical artery Doppler for each baby. [NG137 1.4.22]',
                '{r:Discordance 25% or more with a baby under the 10th centile:} refer to a tertiary fetal medicine centre (selective FGR). [NG137 1.4.23]',
            ], more: [
                {"h": "DISTINGUISH INCREASED MONITORING FROM REFERRAL", "lines": ["Discordance of 20% or more, or estimated weight below the 10th centile for any baby, triggers at least weekly monitoring with umbilical Dopplers. [NICE NG137]", "Discordance of at least 25% together with at least one baby below the 10th centile triggers tertiary fetal medicine referral. Record which baby is affected and compare serial measurements. [NICE NG137]"]},
            ] },
            { k: 'route', title: 'FFTS AND TAPS (MONOCHORIONIC)', lines: [
                'Measure the deepest vertical pocket each side of the membrane. [NG137 1.4.26]',
                'DVP difference of {b:4 cm or more}: scan at least {g:weekly} with umbilical artery Doppler. [NG137 1.4.27]',
                '{r:FFTS:} one sac DVP under {b:2 cm} and the other over {b:8 cm} before {g:20+0}, or over {b:10 cm} from {g:20+0}: refer to a tertiary centre. [NG137 1.4.28]',
                'One sac normal and the other under {b:2 cm} or {b:8 cm} or more: refer to the named specialist obstetrician. [NG137 1.4.29]',
                '{c:TAPS:} weekly MCA-PSV from {g:16 weeks} after laser-treated FFTS or selective FGR. [NG137 1.4.37]',
                'Hydrops or cardiomegaly, unexplained polyhydramnios, or abnormal umbilical artery: MCA-PSV and urgent tertiary advice. [NG137 1.4.38]',
            ] },
            { k: 'route', title: 'REFER TO A TERTIARY CENTRE', lines: [
                'Shared amnion (monochorionic monoamniotic twins; dichorionic diamniotic, monochorionic diamniotic or monoamniotic triplets). [NG137 1.7.1]',
                'Discordance 25% or more with a baby under the 10th centile, fetal anomaly, discordant fetal death, FFTS, TRAP, conjoined twins, suspected TAPS. [NG137 1.7.1]',
            ] },
            { k: 'step', chip: 'TIMING', sub: 'UNCOMPLICATED PREGNANCY', lines: [
                '{c:Dichorionic diamniotic twins:} offer birth at {g:37+0}. [NG137 1.9.9]',
                '{c:Monochorionic diamniotic twins:} offer birth at {g:36+0}, after considering corticosteroids. [NG137 1.9.10]',
                '{c:Monochorionic monoamniotic twins:} offer birth between {g:32+0 and 33+6}, after considering corticosteroids. [NG137 1.9.10]',
                '{c:Trichorionic or dichorionic triamniotic triplets:} offer birth at {g:35+0}. [NG137 1.9.10]',
                'Complicated pregnancy, monochorionic triamniotic triplets, or any triplets with a shared amnion: individual assessment of timing. [NG137 1.9.11]',
                '{c:She declines:} weekly specialist obstetrician appointments with scan, fluid and umbilical Doppler for each baby, and fortnightly growth scans. [NG137 1.9.12]',
            ], more: [
                { h: 'Why those weeks', lines: ['Continuing beyond {g:37+6} (DCDA), {g:36+6} (MCDA), {g:33+6} (MCMA) or {g:35+6} (triplets) raises the risk of fetal death. [NG137 1.9.4 to 1.9.7]'] },
            ] },
            { k: 'route', title: 'MODE OF BIRTH', lines: [
                'Uncomplicated twins beyond {g:32 weeks}, no obstetric contraindication, first twin cephalic, no significant size discordance: planned vaginal birth and planned caesarean are both safe choices. [NG137 1.10.1]',
                '{c:Tell her:} more than a third planning vaginal birth have a caesarean; a small number need emergency caesarean for the second twin. [NG137 1.10.2]',
                '{r:Offer caesarean} if the first twin is not cephalic at planned birth, or in established preterm labour at {g:26 to 32 weeks} with a non-cephalic first twin. [NG137 1.10.3, 1.10.4]',
                '{c:Monochorionic monoamniotic twins and triplets:} offer caesarean at planned birth, for any complication needing earlier delivery, or in established preterm labour with a reasonable chance of survival. [NG137 1.10.6, 1.10.7]',
                'Preterm labour before {g:26 weeks}: individualised assessment. [NG137 1.10.5]',
            ], more: [
                {"h": "COUNSEL ON BOTH BABIES AND A POSSIBLE CHANGE OF ROUTE", "lines": ["For uncomplicated twins after 32 weeks, both planned routes can be safe with a cephalic first twin, no significant discordance and no obstetric contraindication. Apply individual review when those criteria are not met. [NICE NG137]", "Explain that a planned vaginal birth can become a caesarean and that, rarely, the second twin requires emergency caesarean after the first is born vaginally. [NICE NG137]"]},
            ] },
            { k: 'step', chip: 'LABOUR', sub: 'TWIN PREGNANCY', lines: [
                '{c:Offer an epidural:} it helps assisted birth of all babies and speeds emergency caesarean. [NG137 1.12.2]',
                'Continuous CTG in established labour beyond {g:26 weeks}; no intermittent auscultation. [NG137 1.11.3, 1.11.5]',
                'Portable ultrasound at the start of established labour to confirm which twin is which, presentation and fetal hearts. [NG137 1.11.4]',
                'Dual channel monitor; label each trace; display maternal pulse; assess both CTGs at least {g:hourly} and check synchronicity. [NG137 1.11.7, 1.11.10, 1.11.12]',
                'Treat twin pregnancy as a fetal clinical risk factor; do not use fetal scalp stimulation after a {r:pathological} trace. [NG137 1.11.9]',
            ], more: [
                { h: '{r:Pathological} or {a:suspicious} CTG', lines: ['Involve the senior obstetrician and senior midwife. Scalp electrode on the first baby only after {g:34 weeks} with no contraindication. [NG137 1.11.14]', 'First baby {r:pathological}: discuss fetal blood sampling from {g:34 weeks}. No result within {b:20 min} or contraindicated: immediate caesarean. [NG137 1.11.15, 1.11.17]', 'First baby {r:pathological} in the second stage: assisted birth if possible, else caesarean if birth is not achievable within {b:20 min}. [NG137 1.11.18]', 'Second baby {a:suspicious} or {r:pathological}: if vaginal birth cannot be achieved within {b:20 min}, discuss caesarean. [NG137 1.11.19, 1.11.20]'] },
                { h: 'Monitoring problems', lines: ['If abdominal monitoring is poor: senior review, scalp electrode on the first baby after {g:34 weeks}, bedside ultrasound, and consider caesarean. [NG137 1.11.13]', 'Consider double cord clamping for cord gases, labelled per baby. [NG137 1.11.21]'] },
            ] },
            { k: 'step', chip: 'THIRD STAGE', sub: 'HAEMORRHAGE RISK', lines: [
                'Assess postpartum haemorrhage risk from the antenatal period; multiple pregnancy raises it. [NG137 1.13.1, 1.13.2]',
                '{r:Do not offer physiological management.} Offer active management of the third stage. [NG137 1.13.4, 1.13.5]',
                '{c:Extra risk factors:} consider active management with additional uterotonics. [NG137 1.13.6]',
                '{c:At the start of established labour:} IV access, full blood count and group and save. [NG137 1.13.8]',
            ] },
            { k: 'final', lines: ['Plan by {g:28 weeks}: place of birth and possible transfer, timing and mode, analgesia, fetal monitoring and third stage. [NG137 1.8.2]', 'Start the birth conversation from {g:24 weeks}. [NG137 1.8.1]'] },
        ],
        trap: '{r:Chorionicity decides the pathway.} Unsure after referral: treat as monochorionic. Monochorionic scans every {b:14 days} from {g:16 weeks}, birth at {g:36+0} if uncomplicated. [NG137 1.1.7, 1.4.25, 1.9.10]',
        flags: [
            '{c:FFTS:} DVP under {b:2 cm} in one sac and over {b:8 cm} (before 20+0) or {b:10 cm} (from 20+0) in the other: tertiary referral.',
            'EFW discordance {b:25% or more} with a baby under the 10th centile: tertiary referral.',
            'Hydrops, cardiomegaly, unexplained polyhydramnios or abnormal umbilical artery in monochorionic twins: MCA-PSV and tertiary advice now.',
            '{r:Pathological} CTG in the first baby, no fetal blood sample result within {b:20 min}: immediate caesarean.',
            'No physiological third stage in twins or triplets.',
        ],
        walk: [
            { q: 'Chorionicity and amnionicity confirmed by first trimester scan?', sub: 'If unclear after referral, manage as monochorionic.', yes: 2, no: 1 },
            { end: 'Manage as monochorionic until proven otherwise. [NG137 1.1.7]', tone: 'amber' },
            { q: 'Shared amnion (monochorionic monoamniotic, or triplets with a shared amnion)?', yes: 3, no: 4 },
            { end: 'Tertiary fetal medicine centre. MCMA twins: caesarean at {g:32+0 to 33+6}. [NG137 1.3.11, 1.9.10, 1.10.6]', tone: 'red' },
            { q: 'Any complication: FFTS, TAPS, EFW discordance of 25% or more with a baby under the 10th centile, anomaly, discordant death?', yes: 5, no: 6 },
            { end: 'Refer to a tertiary fetal medicine centre; timing and mode by individual assessment. [NG137 1.7.1, 1.9.11]', tone: 'red' },
            { q: 'Monochorionic (any baby sharing a placenta)?', sub: 'Scans every {b:14 days} from {g:16 weeks}.', yes: 7, no: 8 },
            { end: 'Monochorionic diamniotic twins: offer birth at {g:36+0}. Monitor for FFTS, FGR and TAPS at every scan. [NG137 1.4.24, 1.9.10]', tone: 'amber' },
            { q: 'Twins (not triplets)?', sub: 'Dichorionic: scans every {b:28 days} from {g:24 weeks}.', yes: 10, no: 9 },
            { end: 'Triplets, trichorionic or dichorionic triamniotic: scans every {b:14 days}; offer caesarean birth at {g:35+0}. [NG137 1.4.19, 1.9.10, 1.10.7]', tone: 'blue' },
            { q: 'First twin cephalic, no discordance, beyond 32 weeks?', sub: 'Offer birth at {g:37+0}.', yes: 11, no: 12 },
            { end: 'Planned vaginal birth and planned caesarean are both safe choices. Continuous CTG, epidural offered, active third stage. [NG137 1.10.1, 1.11.3, 1.12.2, 1.13.5]', tone: 'green' },
            { end: 'Offer caesarean section at planned birth if the first twin is not cephalic. [NG137 1.10.3]', tone: 'amber' },
        ],
        quiz: { q: 'An uncomplicated monochorionic diamniotic twin pregnancy. When is planned birth offered?', opts: ['{g:34+0 weeks}', '{g:36+0 weeks}', '{g:37+0 weeks}', '{g:38+0 weeks}'], a: 1, why: 'Offer birth at {g:36+0}, after considering corticosteroids. Dichorionic diamniotic twins are offered birth at {g:37+0}. [NG137 1.9.9, 1.9.10]', ref: 'NICE NG137' },
        pearls: [
            '{c:Risk follows chorionicity:} unclear after referral, manage as monochorionic. [NG137 1.1.7]',
            'Birth offered at {g:37+0} (DCDA), {g:36+0} (MCDA), {g:35+0} (triplets), {g:32+0 to 33+6} (MCMA). [NG137 1.9.10]',
            'Cervix {b:25 mm or less}: vaginal progesterone {b:200 mg} until {g:34 weeks}. [NG137 1.5.3]',
            '{c:Discordance 25% or more with a baby under the 10th centile:} tertiary referral. [NG137 1.4.23]',
            'Active management of the third stage, never physiological. [NG137 1.13.4]',
        ],
    },
    {
        id: 22, title: 'CTG in labour', sub: 'Categorise the four features, then act on the category', cat: 'Intrapartum and emergencies', code: 'NG229', checked: '10 Dec 2026',
        src: 'NICE NG229 (reviewed March 2026)', href: 'https://www.nice.org.uk/guidance/ng229/chapter/Recommendations',
        blocks: [
            { k: 'trigger', text: 'Hourly: assess risk factors and the CTG together. Score contractions, baseline, variability and decelerations as white, amber or red.' },
            { k: 'step', chip: 'WHICH MONITOR', sub: 'AT THE ONSET OF LABOUR', lines: [
                'Assess antenatal risk factors at the onset of labour to choose intermittent auscultation or CTG. [NG229 1.2.5]',
                '{c:Low risk in established first stage:} intermittent auscultation (Pinard or Doppler) for at least {b:1 min} after a contraction, at least every {g:15 min}. [NG229 1.2.9]',
                '{c:Second stage:} at least every {g:5 min}, palpating her pulse at the same time. [NG229 1.2.10]',
                'Rise of {b:20 beats/min} or more from the start of labour, or a deceleration: listen more often (after 3 contractions) and do a full review. [NG229 1.2.11]',
                '{c:Concern confirmed:} summon help, advise continuous CTG, move to obstetric-led care if safe. [NG229 1.2.12]',
                'Return to auscultation if the CTG is normal after {g:20 min}, unless she chooses to stay on CTG. [NG229 1.2.13]',
            ], more: [
                {"h": "REASSESS MONITORING AS RISK CHANGES", "lines": ["Document why auscultation or continuous CTG was selected and revisit monitoring if risk factors change. Explain reasons for recommending a change. [NICE NG229]", "If intermittent auscultation raises concern, listen more frequently and review the whole picture. If the concern persists, summon help and offer continuous CTG. [NICE NG229]"]},
            ] },
            { k: 'route', title: 'OFFER CONTINUOUS CTG: ANTENATAL RISK', lines: [
                '{c:Maternal:} previous caesarean or other full thickness scar, hypertension needing medication, prolonged ruptured membranes, vaginal bleeding other than a show, suspected chorioamnionitis or sepsis, pre-existing diabetes or gestational diabetes needing medication. [NG229 1.3.2]',
                '{c:Fetal:} non-cephalic presentation, FGR under the {g:3rd centile}, SGA under the {g:10th centile} with other high-risk features, over {g:42+0}, anhydramnios or polyhydramnios, reduced fetal movements in the last 24 hours. [NG229 1.3.3]',
            ] },
            { k: 'route', title: 'OFFER CONTINUOUS CTG: NEW INTRAPARTUM RISK', lines: [
                'Contractions over {g:2 min}, or {b:5 or more in 10 min}. Meconium. Pyrexia ({b:38 C} once, or {b:37.5 C} twice an hour apart). Suspected chorioamnionitis or sepsis. [NG229 1.3.8]',
                'Pain unlike contractions. Fresh vaginal bleeding or uterine-type blood-stained liquor. Maternal pulse over {b:120} twice, {g:30 min} apart. [NG229 1.3.8]',
                'Severe hypertension ({b:160/110}), hypertension ({b:140/90} twice, {g:30 min} apart), 2+ protein with a raised reading. [NG229 1.3.8]',
                'Confirmed delay, regional analgesia, or oxytocin. [NG229 1.3.8]',
                'Every hourly assessment on CTG gets an in-person "fresh eyes" review before the next one. [NG229 1.3.6]',
            ], more: [
                {"h": "THE HOURLY CHECK IS MORE THAN A TRACE SCORE", "lines": ["Review maternal observations, contraction frequency, labour progress and evolving risks together with the trace. Arrange the in-person fresh-eyes review before the next hourly assessment. [NICE NG229]", "Consider more than one simultaneous cause, such as oxytocin-related excessive contractions and infection. Document findings and communicate changes promptly. [NICE NG229]"]},
            ] },
            { k: 'step', chip: 'SCORE', sub: 'FOUR FEATURES', lines: [
                '{c:Contractions:} white under 5 in 10 min; amber 5 or more, or hypertonus. [NG229 1.4.12]',
                '{c:Baseline:} white {b:110 to 160}. Amber: up {b:20} or more since the start or the last hour, {b:100 to 109}, or not determinable. {r:Red:} under {b:100} or over {b:160}. [NG229 1.4.15]',
                '{c:Variability:} white {b:5 to 25}. Amber: under 5 for {g:30 to 50 min}, or over 25 for up to {g:10 min}. {r:Red:} under 5 for over {g:50 min}, over 25 for over {g:10 min}, or sinusoidal. [NG229 1.4.18]',
                '{c:Decelerations:} white none, early, or variable without concerning features. Amber: repetitive variable with concerning features under {g:30 min}, or non-repetitive over {g:30 min}. {r:Red:} repetitive with concerning features over {g:30 min}, late, acute bradycardia, or a single one of {g:3 min} or more. [NG229 1.4.24]',
            ], more: [
                { h: 'Concerning variable features', lines: ['Longer than {b:60 s}, reduced variability within the deceleration, slow or no return to baseline, loss of shouldering. [NG229 1.4.22]', 'Repetitive means with over {b:50%} of contractions. [NG229 1.4.21]'] },
                { h: 'Accelerations', lines: ['Accelerations (up {b:15 beats/min} or more for {g:15 s}) usually mean a healthy baby. Their absence on an otherwise normal trace does not mean acidosis. [NG229 1.4.30]'] },
            ] },
            { k: 'split',
                l: { tn: 'green', t: 'NORMAL', lines: ['{c:All four features white.} Continue CTG and usual care. [NG229 1.4.32]', 'Full risk assessment at least hourly. [NG229 1.5.4]'] },
                r: { tn: 'amber', t: 'SUSPICIOUS', lines: ['{c:Any one feature amber.} [NG229 1.4.32]', 'Full risk assessment and maternal observations; conservative measures. [NG229 1.5.5]', 'With extra risk (slow progress, sepsis, meconium): urgent review, consider fetal scalp stimulation or expediting birth. [NG229 1.5.6]'] } },
            { k: 'route', title: 'PATHOLOGICAL', lines: [
                '{r:Any one red feature, or two or more amber features.} [NG229 1.4.32]',
                'Urgent review by an obstetrician and a senior midwife. [NG229 1.5.7]',
                '{c:Exclude acute events:} cord prolapse, suspected abruption, suspected uterine rupture. [NG229 1.5.7]',
                'Start conservative measures. Still {r:pathological}: further urgent review and consider expediting birth, with a very low threshold if risk factors are evolving. [NG229 1.5.8]',
                'Document the time urgent review was sought and the time the decision was made. [NG229 1.5.10]',
            ], more: [
                {"h": "ESCALATE A PATHOLOGICAL TRACE AND DOCUMENT THE DECISION", "lines": ["Obtain urgent senior midwifery and obstetric review and look for acute events requiring immediate birth. Start appropriate measures for the likely causes. [NICE NG229]", "If it remains pathological, repeat urgent review and consider expediting birth. Record the time review was requested and the decision time when expediting. [NICE NG229]"]},
            ] },
            { k: 'step', chip: 'BRADYCARDIA', sub: 'OR A 3 MINUTE DECELERATION', lines: [
                'Seek urgent obstetric review; prepare for urgent birth and ask for neonatal support. [NG229 1.5.9]',
                '{c:Acute event (cord prolapse, abruption, rupture):} expedite birth. [NG229 1.5.9]',
                '{r:Expedite birth if the bradycardia lasts 9 min}, or sooner with significant risk factors. Recovery before {g:9 min}: reassess the decision. [NG229 1.5.9]',
            ], more: [
                {"h": "A THREE-MINUTE DECELERATION STARTS URGENT ACTION", "lines": ["At three minutes seek urgent obstetric review and prepare for birth, including neonatal support. Expedite immediately for an acute event; do not wait for nine minutes. [NICE NG229]", "If bradycardia persists to nine minutes, expedite birth, or earlier with significant risks. If it recovers sooner, reassess the birth decision in the full clinical context and discuss with the patient. [NICE NG229]"]},
            ] },
            { k: 'step', chip: 'CONSERVATIVE', sub: 'MEASURES', lines: [
                'Change position, mobilise, avoid supine. [NG229 1.5.11]',
                'IV fluids only if hypotensive or septic. Hypotension after an epidural top-up: IV fluids, left lateral, call the anaesthetist. [NG229 1.5.11]',
                '{c:Too many contractions:} reduce or stop oxytocin; offer a tocolytic (suggested subcutaneous terbutaline {b:0.25 mg}). [NG229 1.5.11]',
                '{r:No} maternal facial oxygen as part of conservative measures; {r:no} amnioinfusion. [NG229 1.5.12, 1.5.13]',
            ], more: [
                { h: 'Fetal scalp stimulation', lines: ['For a {a:suspicious} CTG with risk factors: digital stimulation. An acceleration with a sustained better trace: continue monitoring. No acceleration is worrying and birth may need expediting. [NG229 1.6.1, 1.6.2]', 'NICE makes no recommendation on fetal blood sampling (limited evidence). [NG229 1.7.1]'] },
            ] },
            { k: 'route', title: 'SECOND STAGE', lines: [
                '{c:Reading the trace is harder:} lower threshold for a second opinion. Separate maternal from fetal heart rate at least every {g:5 min}; consider a scalp electrode, and if that is not possible, expedite birth. [NG229 1.4.34, 1.4.35]',
                'Accelerations are most likely the maternal pulse. Decelerations: look for a rising baseline or reduced variability. [NG229 1.4.36]',
                'A rise of {b:20 beats/min} or more is a {r:red} feature in the active second stage. [NG229 1.4.37]',
                '{c:Concern:} obstetric review, consider discouraging pushing and stopping oxytocin unless birth is imminent; document a plan with time limits. [NG229 1.4.38]',
            ], more: [
                {"h": "CONFIRM THE FETAL SIGNAL IN THE SECOND STAGE", "lines": ["Distinguish the maternal pulse at least every five minutes. Ask for a second opinion early if there is uncertainty about the signal or the trace. [NICE NG229]", "If concerns arise, obtain obstetric review and document a time-limited plan. Consider pausing pushing or stopping oxytocin unless birth is imminent. [NICE NG229]"]},
            ] },
            { k: 'route', title: 'CHECK THE TRACE ITSELF', lines: [
                'Tell maternal from fetal heartbeat hourly; use Pinard, bedside ultrasound, maternal pulse monitoring, scalp electrode (with maternal monitoring) or palpate her pulse. [NG229 1.4.5, 1.4.6]',
                'Fetal heart cannot be heard or differentiation stays uncertain: urgent review by an obstetrician or senior midwife. [NG229 1.4.8]',
                '{c:Absent variability is very concerning:} review and a low threshold to expedite. Under {b:5} for over {g:30 min} with risk factors, or with a rising baseline: urgent review. [NG229 1.4.17, 1.4.20]',
                '{c:Records:} clock correct, paper {b:1 cm/min}, label every trace, keep for {b:25 years}. [NG229 1.8.1, 1.8.3]',
            ] },
            { k: 'final', lines: ['Fetal heart rate monitoring guides care; it is not a standalone diagnostic tool. Read it with the whole clinical picture. [NG229 1.2.3]', 'Do not use this categorisation for antenatal CTGs. [NG229 1.2.15]'] },
        ],
        trap: '{r:Two amber features make the trace pathological.} One amber is {a:suspicious}; any red, or two or more amber, is {r:pathological}. [NG229 1.4.32]',
        flags: [
            'Acute bradycardia or a single deceleration of {g:3 min} or more: urgent review; expedite birth if it lasts {b:9 min}.',
            '{r:Pathological} trace: exclude cord prolapse, abruption and uterine rupture first.',
            '{c:Absent variability:} low threshold to expedite birth.',
            '{c:Cannot tell fetal from maternal heart rate:} urgent review.',
            '{c:Active second stage:} a baseline rise of {b:20 beats/min} is a red feature.',
        ],
        walk: [
            { q: 'Is there a fetal heart rate concern, or a CTG running?', sub: 'Hourly: assess risk factors and the whole clinical picture.', yes: 1, no: 10 },
            { q: 'Acute bradycardia, or a single deceleration of 3 minutes or more?', yes: 2, no: 3 },
            { end: 'Urgent obstetric review, prepare for urgent birth and call neonatal support. Expedite birth if it lasts {b:9 min}, or sooner with significant risk factors. [NG229 1.5.9]', tone: 'red' },
            { q: 'Any red feature (baseline under 100 or over 160, variability under 5 for over 50 min, sinusoidal, late decelerations, repetitive concerning variables over 30 min)?', yes: 4, no: 5 },
            { end: '{r:Pathological}: urgent review by an obstetrician and senior midwife; exclude cord prolapse, abruption and uterine rupture; conservative measures; still {r:pathological}, consider expediting birth. [NG229 1.5.7, 1.5.8]', tone: 'red' },
            { q: 'Two or more amber features?', sub: 'Amber: baseline 100 to 109 or a rise of 20, variability under 5 for 30 to 50 min, 5 or more contractions in 10 min, repetitive variables under 30 min.', yes: 4, no: 6 },
            { q: 'Any one amber feature?', yes: 7, no: 10 },
            { q: 'Extra risk (slow progress, sepsis, meconium)?', yes: 8, no: 9 },
            { end: '{a:Suspicious} plus risk: urgent review, conservative measures, consider fetal scalp stimulation or expediting birth. [NG229 1.5.6]', tone: 'amber' },
            { end: '{a:Suspicious}: full risk assessment and maternal observations, conservative measures, reassess. [NG229 1.5.5]', tone: 'amber' },
            { end: 'Normal (or no concern): continue the current monitoring and usual care; full risk assessment at least hourly. [NG229 1.5.4]', tone: 'green' },
        ],
        quiz: { q: 'A CTG has a normal baseline and decelerations, but variability is under 5 for 35 minutes (amber) and decelerations are late (red). What is the category?', opts: ['{g:Normal}', '{a:Suspicious}', '{r:Pathological}', 'Cannot classify'], a: 2, why: 'Any one red feature makes the trace {r:pathological}. [NG229 1.4.32]', ref: 'NICE NG229' },
        pearls: [
            '{c:All four features white:} {g:normal}. One amber: {a:suspicious}. One red or two ambers: {r:pathological}. [NG229 1.4.32]',
            'Baseline {b:110 to 160}; variability {b:5 to 25}. [NG229 1.4.15, 1.4.18]',
            'Bradycardia or a {g:3 min} deceleration: expedite birth at {b:9 min}. [NG229 1.5.9]',
            'No facial oxygen and no amnioinfusion as conservative measures. [NG229 1.5.12, 1.5.13]',
        ],
    },
    {
        id: 23, title: 'Miscarriage', sub: 'Confirm the diagnosis, then choose expectant, medical or surgical', cat: 'Early pregnancy', code: 'NG126', checked: '10 Dec 2026',
        src: 'NICE NG126 (updated June 2026)', href: 'https://www.nice.org.uk/guidance/ng126/chapter/Management-of-miscarriage',
        blocks: [
            { k: 'trigger', text: 'Bleeding or pain in early pregnancy. One scan is never 100% certain: confirm before you diagnose.' },
            { k: 'step', chip: 'DIAGNOSE', sub: 'ULTRASOUND', lines: [
                'Look for a heartbeat first. No heartbeat with a fetal pole: measure crown-rump length. Only measure the sac if no pole is seen. [NG126 1.6.2]',
                'CRL under {b:7.0 mm} with no heartbeat: second scan at least {g:7 days} later. [NG126 1.6.3]',
                'CRL {b:7.0 mm} or more with no heartbeat: second opinion and/or second scan at least {g:7 days} later. [NG126 1.6.4]',
                'Mean sac diameter under {b:25.0 mm} with no fetal pole: second scan at least {g:7 days} later. [NG126 1.6.6]',
                'Mean sac diameter {b:25.0 mm} or more with no fetal pole: second opinion and/or second scan at least {g:7 days} later. [NG126 1.6.7]',
                '{c:Transabdominal scan:} second scan at least {g:14 days} later. Never use the last period alone to say a heartbeat should be seen. [NG126 1.6.5, 1.6.8, 1.6.9]',
            ], more: [
                { h: 'Complete miscarriage', lines: ['Diagnosing complete miscarriage without a previous scan confirming an intrauterine pregnancy: beware pregnancy of unknown location. Follow up (hCG, scans) until a definitive diagnosis. [NG126 1.6.13]'] },
            ] },
            { k: 'route', title: 'THREATENED MISCARRIAGE', lines: [
                'Confirmed intrauterine pregnancy with a heartbeat, bleeding, no previous miscarriage: return if bleeding worsens or persists beyond {g:14 days}; if it stops, continue routine antenatal care. [NG126 1.9.1]',
                'Previous miscarriage plus bleeding now, intrauterine pregnancy confirmed on scan: offer vaginal micronised progesterone {b:400 mg} twice daily. [NG126 1.9.2]',
                '{c:Heartbeat confirmed:} continue progesterone until {g:16} completed weeks. [NG126 1.9.3]',
            ], more: [
                {"h": "CONFIRM LOCATION BEFORE USING PROGESTERONE", "lines": ["Offer progesterone for current early pregnancy bleeding plus a previous miscarriage only after an intrauterine pregnancy is confirmed on ultrasound. Arrange follow-up when viability is uncertain. [NICE NG126]", "If a heartbeat is confirmed, continue the prescribed progesterone until 16 completed weeks. Give return advice for worsening bleeding, pain or new symptoms. [NICE NG126]"]},
            ] },
            { k: 'step', chip: 'EXPECTANT', sub: 'FIRST LINE', lines: [
                'Expectant management for {g:7 to 14 days} is first line for confirmed miscarriage. [NG126 1.10.1]',
                '{r:Explore other options if:} increased haemorrhage risk (late first trimester), previous traumatic pregnancy experience, coagulopathy or cannot have a transfusion, or evidence of infection. [NG126 1.10.1]',
                '{c:If expectant is not acceptable to her:} offer medical management. [NG126 1.10.2]',
                '{c:Give oral and written information:} what to expect, pain relief, where and when to get emergency help. [NG126 1.10.4]',
                '{c:Resolved in 7 to 14 days:} urine pregnancy test at home {g:3 weeks} after; return if positive. [NG126 1.10.5]',
                '{c:Bleeding and pain not started, or persisting or increasing:} repeat scan and discuss all options again. [NG126 1.10.6]',
                '{c:Continued expectant:} review at least {g:14 days} after the first follow-up. [NG126 1.10.7]',
            ], more: [
                {"h": "AGREE THE FOLLOW-UP BEFORE CHOOSING EXPECTANT CARE", "lines": ["Explain expected bleeding and pain, what warrants urgent care, and how to contact the team. Review whether there is a reason to choose another option first. [NICE NG126]", "If bleeding and pain have settled, give a pregnancy test for three weeks after the miscarriage. If symptoms never start, persist or increase during the initial period, repeat imaging and discuss the options again. [NICE NG126]"]},
            ] },
            { k: 'step', chip: 'MEDICAL', sub: 'MISSED VS INCOMPLETE', lines: [
                '{c:Missed miscarriage:} mifepristone {b:200 mg} oral, then {g:48 hours} later misoprostol {b:800 micrograms} (vaginal, oral or sublingual), unless the sac has already passed. [NG126 1.11.1]',
                'No bleeding within {g:48 hours} of misoprostol: contact the team for individualised care. [NG126 1.11.2]',
                '{c:Incomplete miscarriage:} misoprostol {b:600 micrograms} single dose; {b:800 micrograms} is an alternative to align protocols. [NG126 1.11.3]',
                '{r:Do not offer mifepristone for incomplete miscarriage.} [NG126 1.11.4]',
                'Offer pain relief and anti-emetics as needed; explain what to expect and when to seek help. [NG126 1.11.5, 1.11.6]',
                'Urine pregnancy test at home {g:3 weeks} after. Positive: review to rule out retained pregnancy, molar or ectopic. Negative but still bleeding heavily or other symptoms: assess for further treatment. [NG126 1.11.7, 1.11.8, 1.11.9]',
            ], more: [
                {"h": "SET THE CONTACT AND TESTING PLAN BEFORE MEDICINES", "lines": ["Explain when bleeding should start and arrange proactive follow-up if the person may have difficulty contacting the service. Give clear instructions for persistent heavy bleeding, pain, fever or other deterioration. [NICE NG126]", "Provide a pregnancy test for three weeks after treatment. A positive result needs review; a negative result does not rule out a complication when heavy bleeding, pelvic pain or fever continues. [NICE NG126]"]},
            ] },
            { k: 'route', title: 'SURGICAL MANAGEMENT', lines: [
                '{c:Offer a choice:} manual vacuum aspiration under local anaesthetic in a clinic setting, or surgical management in theatre under general anaesthetic. [NG126 1.12.1]',
                'Give oral and written information about the options and what to expect during and after. [NG126 1.12.2]',
            ], more: [
                {"h": "CHECK THE UPDATED ANTI-D RULE", "lines": ["Do not offer anti-D for miscarriage or threatened miscarriage through 11+6 weeks, including surgery before 12 weeks; use ultrasound dating if it conflicts with the last menstrual period. [NICE NG126, 2026]", "At 12+0 to 12+6 give RhD-negative patients at least 250 IU with medical or surgical management; consider it for heavy or recurrent threatened-miscarriage bleeding. Explain that it is a filtered plasma product. [NICE NG126, 2026]"]},
            ] },
            { k: 'final', lines: ['Explain what each option involves and support her choice. Most women with expectant management need no further treatment. [NG126 1.10.3]'] },
        ],
        trap: '{r:Mifepristone is for missed miscarriage only.} Incomplete miscarriage gets misoprostol alone. [NG126 1.11.4]',
        flags: [
            'CRL {b:7 mm}+ with no heartbeat, or sac {b:25 mm}+ with no pole: second opinion before diagnosing.',
            'Expectant management is not for women at risk of haemorrhage or with infection.',
            'Positive pregnancy test {g:3 weeks} after management: rule out retained, molar or ectopic pregnancy.',
            '{c:Complete miscarriage without a previous intrauterine scan:} follow up until pregnancy of unknown location is excluded.',
        ],
        walk: [
            { q: 'Miscarriage confirmed on scan?', sub: 'Diagnose only when CRL is 7 mm or more with no heartbeat, or the sac is 25 mm or more with no fetal pole, plus a second opinion or a rescan at 7 days or more. [NG126 1.6.4, 1.6.7]', yes: 2, no: 1 },
            { end: 'Threatened or unconfirmed: no previous miscarriage, return if bleeding worsens or lasts beyond 14 days. Previous miscarriage, offer vaginal progesterone 400 mg twice daily to 16 weeks if a heartbeat is seen. [NG126 1.9.1, 1.9.2]', tone: 'green' },
            { q: 'Haemorrhage risk, infection, or previous traumatic pregnancy experience?', yes: 3, no: 4 },
            { end: 'Explore medical or surgical management instead of expectant; her choice. [NG126 1.10.1]', tone: 'amber' },
            { q: 'Is expectant management acceptable to her?', yes: 5, no: 6 },
            { end: 'Expectant for 7 to 14 days, first line. Urine pregnancy test at home 3 weeks after; return if positive. [NG126 1.10.1, 1.10.5]', tone: 'green' },
            { q: 'Missed or incomplete miscarriage?', yes: 7, no: 8 },
            { end: 'Missed: mifepristone 200 mg oral, then misoprostol 800 micrograms 48 hours later. Pregnancy test at 3 weeks; positive, rule out retained, molar or ectopic. [NG126 1.11.1, 1.11.8]', tone: 'blue' },
            { end: 'Incomplete: misoprostol 600 micrograms single dose (800 micrograms as an alternative). No mifepristone. [NG126 1.11.3, 1.11.4]', tone: 'blue' },
        ],
        quiz: { q: 'A woman with a confirmed missed miscarriage chooses medical management. What is the regimen?', opts: ['Misoprostol 600 micrograms alone', 'Mifepristone 200 mg, then misoprostol 800 micrograms 48 hours later', 'Mifepristone 200 mg and misoprostol 800 micrograms together', 'Misoprostol 800 micrograms weekly for 3 weeks'], a: 1, why: 'Missed miscarriage: mifepristone 200 mg, then misoprostol 800 micrograms 48 hours later. [NG126 1.11.1]', ref: 'NICE NG126' },
        pearls: [
            'Diagnose only after CRL {b:7 mm} with no heartbeat or sac {b:25 mm} with no pole, plus a second opinion or rescan. [NG126 1.6.4, 1.6.7]',
            'Expectant {g:7 to 14 days} is first line. [NG126 1.10.1]',
            '{c:Missed:} mifepristone {b:200 mg} then misoprostol {b:800 micrograms} at {g:48 h}. Incomplete: misoprostol {b:600 micrograms} alone. [NG126 1.11.1, 1.11.3]',
            '{c:Previous miscarriage plus bleeding:} vaginal progesterone {b:400 mg} twice daily to {g:16 weeks}. [NG126 1.9.2, 1.9.3]',
        ],
    },
    {
        id: 24, title: 'Heavy menstrual bleeding', sub: 'FBC for all, LNG-IUS first, escalate by cause', cat: 'Gynaecology', code: 'NG88', checked: '10 Dec 2026',
        src: 'NICE NG88 (updated July 2026)', href: 'https://www.nice.org.uk/guidance/ng88/chapter/Recommendations',
        blocks: [
            { k: 'trigger', text: 'Heavy menstrual bleeding that affects her quality of life. Treat the impact on her life, not the measured blood loss.' },
            { k: 'step', chip: 'ASSESS', sub: 'HISTORY AND TESTS', lines: [
                '{c:History:} the bleeding, related symptoms (persistent intermenstrual bleeding, pelvic pain or pressure), impact on her life, and factors affecting treatment. [NG88 1.2.1]',
                '{c:HMB with no other related symptoms:} consider pharmacological treatment {b:without} a physical examination (unless fitting an LNG-IUS). [NG88 1.2.3]',
                '{c:HMB with other related symptoms:} offer a physical examination. Examine before any investigation or LNG-IUS fitting. [NG88 1.2.4, 1.2.5]',
                '{b:Full blood count for every woman} with HMB, in parallel with treatment. [NG88 1.2.6]',
                'Coagulation testing (for example von Willebrand) only if HMB since her periods started plus a personal or family history suggesting a disorder. [NG88 1.2.7]',
                '{r:No} female hormone testing. {r:No} thyroid testing unless signs of thyroid disease. [NG88 1.2.9, 1.2.10]',
            ], more: [
                {"h": "TREAT IMPACT AS WELL AS INVESTIGATING THE CAUSE", "lines": ["Ask what the bleeding prevents the patient from doing and how quickly relief is needed. FBC can be arranged in parallel with treatment, not as a condition for starting it. [NICE NG88]", "When there is persistent irregular or intermenstrual bleeding or other worrying symptoms, reassess the pathway rather than assuming uncomplicated heavy periods. [NICE NG88]"]},
            ] },
            { k: 'step', chip: 'INVESTIGATE', sub: 'ONLY IF A CAUSE IS LIKELY', lines: [
                'Low risk of fibroids, cavity abnormality, histological abnormality or adenomyosis: treat pharmacologically without investigating. [NG88 1.3.1]',
                'Persistent intermenstrual bleeding or risk factors for endometrial pathology: offer {b:outpatient hysteroscopy}. [NG88 1.3.4]',
                'High risk of endometrial pathology (persistent irregular bleeding, obesity or PCOS with infrequent heavy bleeding, tamoxifen, failed treatment): biopsy {b:at hysteroscopy}. {r:Never a blind biopsy.} [NG88 1.3.10, 1.3.11]',
                'Uterus palpable abdominally, pelvic mass, or examination difficult: offer {b:pelvic ultrasound}. [NG88 1.3.12]',
                'Suspected adenomyosis (significant dysmenorrhoea or a bulky tender uterus): {b:transvaginal ultrasound} first. [NG88 1.3.13]',
                '{r:Not first line:} saline infusion sonography, MRI, or dilatation and curettage. [NG88 1.3.16, 1.3.17, 1.3.18]',
            ], more: [
                { h: 'Hysteroscopy practicalities', lines: ['Oral analgesia beforehand, vaginoscopy with miniature hysteroscopes ({b:3.5 mm} or smaller), and see-and-treat in one setting where feasible. Declining outpatient hysteroscopy: offer it under general or regional anaesthesia; declining hysteroscopy: consider ultrasound with its limits explained. [NG88 1.3.5, 1.3.6, 1.3.8, 1.3.9]'] },
            ] },
            { k: 'step', chip: 'FIRST TREATMENT', sub: 'NO PATHOLOGY, FIBROIDS UNDER 3 CM, OR ADENOMYOSIS', lines: [
                '{g:Consider an LNG-IUS first} if there is no identified pathology, fibroids under 3 cm that do not distort the cavity, or suspected or diagnosed adenomyosis. [NG88 1.5.2]',
                'Explain the bleeding pattern changes in the first cycles, and to wait at least {g:6 cycles} for benefit. [NG88 1.4.3]',
                '{c:Declined or unsuitable:} {b:tranexamic acid} or {b:NSAIDs} (non-hormonal), or {b:combined hormonal contraception} or {b:cyclical oral progestogens} (hormonal). [NG88 1.5.3]',
                'Progestogen-only contraception may suppress menstruation, which can help. [NG88 1.5.5]',
            ], more: [
                {"h": "CHOOSE BY THE CAVITY AND THE PATIENT'S GOALS", "lines": ["Check that any small fibroid does not distort the cavity before relying on the usual first-line LNG-IUS recommendation. Discuss acceptable medical alternatives if it is unsuitable or declined. [NICE NG88]", "Explain that early bleeding changes can occur. Agree how to review benefit after enough cycles, while advising earlier review for new concerning bleeding or symptoms. [NICE NG88]"]},
            ] },
            { k: 'route', title: 'FIBROIDS 3 CM OR MORE', lines: [
                'Refer to specialist care for further investigation and definitive options. [NG88 1.5.8]',
                '{c:While waiting:} offer {b:tranexamic acid and/or NSAIDs}; continue as long as they help. [NG88 1.5.9, 1.5.10]',
                '{c:Options by size, location, number and symptoms:} tranexamic acid, NSAIDs, LNG-IUS, combined hormonal contraception, cyclical oral progestogens, {b:uterine artery embolisation}, {b:myomectomy}, {b:hysterectomy}. [NG88 1.5.11]',
                'Ulipristal acetate only when surgery and embolisation are unsuitable, failed or declined: discuss liver injury risk, check liver function before and monthly for the first {g:2 courses}; {b:5 mg}, up to {g:4 courses}. [NG88 1.5.13, 1.5.14]',
                '{c:Before embolisation or myomectomy:} ultrasound assessment, then MRI if more detail is needed. [NG88 1.5.16]',
                '{c:GnRH antagonists for moderate to severe fibroid symptoms:} see TA996 (linzagolix) and TA832 (relugolix combination). [NG88 1.5.4]',
            ], more: [
                {"h": "MATCH FIBROID MANAGEMENT TO SIZE, SITE AND FUTURE PREGNANCY", "lines": ["Review fibroid number, position and symptoms with the specialist. Explain that effectiveness of drug treatment can be limited for fibroids substantially larger than 3 cm. [NICE NG88]", "Assess fibroids by ultrasound before embolisation or myomectomy, with MRI for additional detail if needed. Discuss reproductive implications before choosing either. [NICE NG88]"]},
            ] },
            { k: 'route', title: 'UNSUCCESSFUL, DECLINED OR SEVERE', lines: [
                '{c:Refer to specialist care:} investigate the cause if needed, try pharmacological options not already used, and discuss {b:second-generation endometrial ablation} or {b:hysterectomy}. [NG88 1.5.6]',
                '{c:Submucosal fibroids:} consider {b:hysteroscopic removal}. [NG88 1.5.7]',
                '{c:After endometrial ablation:} advise avoiding pregnancy and using effective contraception. [NG88 1.4.6]',
                '{c:Considering hysterectomy:} discuss sexual feelings, fertility, bladder function, complications, expectations, alternatives and psychological impact. Ovaries out only with her express wish. [NG88 1.4.7, 1.5.22]',
                '{r:Dilatation and curettage is not a treatment for HMB.} [NG88 1.5.23]',
            ], more: [
                {"h": "DISCUSS FERTILITY BEFORE PROCEDURAL TREATMENT", "lines": ["Consider hysteroscopic removal for submucosal fibroids. Before ablation or hysterectomy, discuss effects on fertility and what symptom relief to expect. [NICE NG88]", "Endometrial ablation does not provide contraception. Advise avoiding pregnancy afterwards and using effective contraception if needed. [NICE NG88]"]},
            ] },
            { k: 'final', lines: ['Discuss every option: benefits and risks, treatments while trying to conceive, and whether she wants to keep her fertility and her uterus. [NG88 1.4.2]'] },
        ],
        trap: '{r:Blind endometrial biopsy and D&C have no place in HMB.} Sample the endometrium only at hysteroscopy; D&C is neither a diagnostic tool nor a treatment. [NG88 1.3.11, 1.5.23]',
        flags: [
            '{c:Persistent intermenstrual bleeding:} outpatient hysteroscopy. [NG88 1.3.4]',
            'Tamoxifen, failed treatment, or obesity or PCOS with infrequent heavy bleeding: biopsy at hysteroscopy. [NG88 1.3.10]',
            '{c:Suspected cancer:} use the suspected cancer referral guideline. [NG88 1.3.2]',
            '{c:Ulipristal acetate:} liver injury risk; stop and test urgently if liver symptoms appear. [NG88 1.5.14]',
        ],
        walk: [
            { q: 'Symptoms suggesting a cause (persistent intermenstrual bleeding, pelvic pain or pressure, palpable uterus or mass)?', sub: 'FBC for every woman with HMB. [NG88 1.2.6]', yes: 2, no: 1 },
            { end: 'HMB with no other symptoms: consider pharmacological treatment without examination (unless fitting an LNG-IUS) and without investigating the cause. [NG88 1.2.3, 1.3.1]', tone: 'green' },
            { q: 'Fibroids 3 cm or more, uterus palpable abdominally, or a pelvic mass?', yes: 3, no: 4 },
            { end: 'Pelvic ultrasound and refer to specialist care. Tranexamic acid and/or NSAIDs while waiting. Definitive options: pharmacological, uterine artery embolisation, myomectomy, hysterectomy. [NG88 1.3.12, 1.5.8, 1.5.9, 1.5.11]', tone: 'amber' },
            { q: 'Persistent intermenstrual bleeding, or risk factors for endometrial pathology (tamoxifen, failed treatment, obesity or PCOS with infrequent heavy bleeding)?', yes: 5, no: 6 },
            { end: 'Outpatient hysteroscopy first line; biopsy at hysteroscopy if high risk. Never a blind biopsy. [NG88 1.3.4, 1.3.10, 1.3.11]', tone: 'amber' },
            { q: 'Pharmacological treatment already tried without success, or symptoms severe?', yes: 7, no: 8 },
            { end: 'Refer to specialist care: investigate the cause; surgical options include second-generation endometrial ablation and hysterectomy; hysteroscopic removal for submucosal fibroids. [NG88 1.5.6, 1.5.7]', tone: 'amber' },
            { q: 'Is an LNG-IUS acceptable to her?', sub: 'Examine before fitting. [NG88 1.2.5]', yes: 9, no: 10 },
            { end: 'LNG-IUS is the first treatment (no pathology, fibroids under 3 cm without cavity distortion, or adenomyosis). Explain bleeding changes and wait at least 6 cycles. [NG88 1.5.2, 1.4.3]', tone: 'green' },
            { end: 'Alternatives: tranexamic acid or NSAIDs (non-hormonal); combined hormonal contraception or cyclical oral progestogens (hormonal). [NG88 1.5.3]', tone: 'blue' },
        ],
        quiz: { q: 'A 38-year-old has HMB with no other symptoms and a low-risk history. What is the recommended first treatment?', opts: ['Tranexamic acid', 'LNG-IUS', 'Second-generation endometrial ablation', 'Cyclical oral progestogens'], a: 1, why: 'With no identified pathology, the LNG-IUS is the first treatment. [NG88 1.5.2]', ref: 'NICE NG88' },
        pearls: [
            '{b:FBC for all}; no routine hormone or thyroid testing. [NG88 1.2.6, 1.2.9, 1.2.10]',
            'LNG-IUS first when there is no pathology, fibroids under {b:3 cm} without cavity distortion, or adenomyosis. [NG88 1.5.2]',
            '{c:Persistent intermenstrual bleeding:} hysteroscopy, not ultrasound. [NG88 1.3.4]',
            'Fibroids {b:3 cm} or more: refer; tranexamic acid or NSAIDs while waiting. [NG88 1.5.8, 1.5.9]',
        ],
    },
    {
        id: 25, title: 'Menopause and HRT', sub: 'Diagnose clinically over 45, offer HRT, review at 3 months', cat: 'Gynaecology', code: 'NG23', checked: '10 Dec 2026',
        src: 'NICE NG23 (updated April 2026)', href: 'https://www.nice.org.uk/guidance/ng23/chapter/Recommendations',
        blocks: [
            { k: 'trigger', text: 'Vasomotor symptoms, cycle change, or genitourinary symptoms around the menopause. Over 45: a clinical diagnosis, no tests.' },
            { k: 'step', chip: 'IDENTIFY', sub: 'NO ROUTINE TESTS OVER 45', lines: [
                'Aged {b:45 or over}, otherwise healthy: identify perimenopause (recent vasomotor symptoms plus cycle change) or menopause ({b:12 months} with no period, not on hormonal contraception) {b:without laboratory tests}. After hysterectomy: by symptoms. [NG23 1.3.1]',
                '{r:Do not use} AMH, inhibin A or B, oestradiol, antral follicle count or ovarian volume to diagnose. [NG23 1.3.4]',
                'No FSH testing in women on combined oestrogen-progestogen contraception or high-dose progestogen. [NG23 1.3.5]',
                'FSH to confirm only when aged {g:40 to 45} with symptoms, or under {g:40} with suspected premature ovarian insufficiency. [NG23 1.3.6]',
            ], more: [
                { h: 'Premature ovarian insufficiency (under 40)', lines: ['Diagnose on symptoms plus {b:FSH elevated on 2 samples, 4 to 6 weeks apart}. Never a single test; no routine AMH. [NG23 1.7.2, 1.7.3, 1.7.4]', 'Offer sex steroid replacement (HRT or a combined hormonal contraceptive) and continue until at least the age of natural menopause. HRT is not a contraceptive. [NG23 1.7.6, 1.7.7]'] },
            ] },
            { k: 'step', chip: 'VASOMOTOR', sub: 'HOT FLUSHES AND NIGHT SWEATS', lines: [
                '{g:Offer HRT.} [NG23 1.5.1]',
                '{c:Menopause-specific CBT:} in addition to HRT, when HRT is contraindicated, or if she prefers not to take it. [NG23 1.5.2]',
                'Fezolinetant is an option for moderate to severe symptoms when HRT is unsuitable (TA1143). [NG23 1.5.3]',
                '{r:Not first line for vasomotor symptoms alone:} SSRIs, SNRIs, clonidine. [NG23 1.5.4]',
            ], more: [
                {"h": "FEZOLINETANT NEEDS A LIVER SAFETY PLAN", "lines": ["Consider it for moderate to severe vasomotor symptoms when HRT is unsuitable, per TA1143. Review liver risk and check baseline liver tests before prescribing. [NICE NG23; MHRA]", "Check liver tests monthly during the first three months and periodically afterwards according to clinical judgement. Explain signs of liver injury and the need for urgent advice if they occur. [MHRA]"]},
            ] },
            { k: 'route', title: 'STARTING HRT', lines: [
                '{c:Uterus present:} {b:combined HRT}. Total hysterectomy: {b:oestrogen-only}. Use the {g:lowest effective dose}. [NG23 1.8.1, 1.8.3]',
                'Increased VTE risk, including BMI over {b:30}: consider {b:transdermal} rather than oral. High risk (strong family history, hereditary thrombophilia): haematology assessment first. [NG23 1.5.28, 1.5.29]',
                'Bleeding is common in the first {g:6 months}, or within {g:3 months} of a dose or preparation change; beyond that, seek help promptly. [NG23 1.8.4]',
                'Review at {g:3 months}, then {g:annually}; refer to a menopause specialist if symptoms persist or side effects continue. [NG23 1.9.2, 1.9.3]',
                '{c:Stopping:} offer a choice of gradually reducing or stopping immediately; long-term symptoms are the same either way. Stop systemic HRT if breast cancer is diagnosed. [NG23 1.8.6, 1.8.7, 1.8.8]',
            ], more: [
                {"h": "AGREE WHICH BLEEDING NEEDS AN EARLY REVIEW", "lines": ["Record the regimen, its start date and any changes. Explain the usual early bleeding window and that bleeding outside it, or concerning bleeding, needs timely assessment. [NICE NG23]", "At review assess benefit, adverse effects and whether a different route or dose suits the patient's risks and preferences. [NICE NG23]"]},
            ] },
            { k: 'route', title: 'GENITOURINARY SYMPTOMS', lines: [
                '{g:Offer vaginal oestrogen}, including to women already on systemic HRT, alone or with moisturisers or lubricants; review regularly. [NG23 1.5.5, 1.5.8]',
                '{c:Contraindicated or declined:} non-hormonal moisturisers or lubricants. [NG23 1.5.9]',
                '{c:Not effective or not tolerated:} consider vaginal prasterone; if local treatment is impractical, consider oral ospemifene. [NG23 1.5.10, 1.5.11]',
                '{c:Personal history of breast cancer:} non-hormonal first; consider vaginal oestrogen if symptoms persist; on an aromatase inhibitor, decide with the breast specialist. [NG23 1.5.14, 1.5.15, 1.5.16]',
                '{r:No vaginal laser} outside a randomised trial. [NG23 1.5.20]',
            ], more: [
                {"h": "SELECT LOCAL TREATMENT WITH BREAST CANCER HISTORY IN MIND", "lines": ["Discuss lubricants and moisturisers and, where appropriate, vaginal estrogen. Assess different symptoms separately and offer follow-up to check response. [NICE NG23]", "After breast cancer start with non-hormonal options; consider vaginal estrogen for persistent symptoms. For someone on an aromatase inhibitor, decide with the breast cancer specialist. [NICE NG23]"]},
            ] },
            { k: 'route', title: 'MOOD, SLEEP AND SEXUAL FUNCTION', lines: [
                'Depressive symptoms starting with menopause (not meeting depression criteria): consider {b:HRT} or {b:CBT}. Diagnosed depression: follow the depression guideline alongside. [NG23 1.5.21, 1.5.22, 1.5.23]',
                '{c:Sleep problems with vasomotor symptoms:} consider menopause-specific {b:CBT}. [NG23 1.5.24]',
                '{c:Low sexual desire despite HRT:} consider {b:testosterone} supplementation. [NG23 1.5.25]',
            ], more: [
                {"h": "SEPARATE MENOPAUSAL SYMPTOMS FROM DEPRESSION", "lines": ["Assess mood symptoms and their timing. Follow the depression guideline if criteria for depression are met rather than treating with HRT alone. [NICE NG23]", "Discuss menopause-specific CBT for sleep or vasomotor symptoms and assess other contributors to low sexual desire before considering testosterone if HRT alone has not helped. [NICE NG23]"]},
            ] },
            { k: 'step', chip: 'RISKS', sub: 'WHAT TO TELL HER', lines: [
                'Overall, HRT is unlikely to change life expectancy. [NG23 1.6.1]',
                '{c:Breast cancer:} risk rises with combined HRT, increases with duration, falls after stopping but persists for at least {b:10 years}. Oestrogen-only: little or no increase. [NG23 1.6.2, 1.6.3]',
                '{c:VTE:} increased with {r:oral} HRT, {g:not with transdermal}. Stroke: increased with oral oestrogen, unlikely with transdermal. [NG23 1.6.2, 1.6.3]',
                'Coronary heart disease risk does not increase. Fragility fracture risk falls while taking HRT. [NG23 1.6.2, 1.6.3]',
                '{r:Never offer HRT to prevent cardiovascular disease or dementia.} [NG23 1.6.4, 1.6.5]',
                'Contraindications, uncertainty, past breast cancer or high risk, or past coronary disease or stroke: involve a healthcare professional with expertise in menopause. [NG23 1.5.26, 1.5.30, 1.5.31]',
            ], more: [
                {"h": "PUT BENEFITS AND RISKS IN THE PATIENT'S CONTEXT", "lines": ["Use age, medical history and the planned route and regimen to discuss risks. Do not interpret a population risk estimate as the patient's personal risk. [NICE NG23]", "Explain why transdermal treatment may be preferred with higher clot risk and when specialist input is needed. Review risks again over time rather than applying a fixed stop date. [NICE NG23]"]},
            ] },
            { k: 'final', lines: ['Discuss the benefits and risks of every option, tailored to her age, circumstances and risk factors, and rediscuss them at every review. [NG23 1.4.1, 1.4.2, 1.4.3]'] },
        ],
        trap: '{r:Transdermal HRT does not raise VTE risk; oral HRT does.} For BMI over 30 or increased VTE risk, think transdermal. [NG23 1.5.28, 1.6.2]',
        flags: [
            '{c:Under 40 with symptoms:} two FSH samples, {g:4 to 6 weeks} apart, before diagnosing ovarian insufficiency. [NG23 1.7.2]',
            'Unscheduled bleeding beyond the first {g:6 months} of HRT (or 3 months after a change): prompt review. [NG23 1.8.4]',
            '{c:Personal history or high risk of breast cancer:} menopause specialist referral. [NG23 1.5.31]',
            'HRT is not a contraceptive, and not for preventing heart disease or dementia. [NG23 1.7.7, 1.6.4, 1.6.5]',
        ],
        walk: [
            { q: 'Under 40 with menopause-associated symptoms?', yes: 1, no: 2 },
            { end: 'Premature ovarian insufficiency: symptoms plus FSH elevated on 2 samples 4 to 6 weeks apart. Offer HRT or a combined hormonal contraceptive until at least the age of natural menopause. HRT is not a contraceptive. [NG23 1.7.2, 1.7.6, 1.7.7]', tone: 'teal' },
            { q: 'Aged 45 or over?', yes: 4, no: 3 },
            { end: 'Aged 40 to 45 with symptoms: consider serum FSH to confirm. Do not use AMH, inhibin, oestradiol, antral follicle count or ovarian volume. [NG23 1.3.4, 1.3.6]', tone: 'blue' },
            { q: 'Vasomotor symptoms (hot flushes, night sweats)?', sub: 'Identified clinically at 45 or over, no tests. [NG23 1.3.1]', yes: 5, no: 6 },
            { end: 'Offer HRT: combined if she has a uterus, oestrogen-only after total hysterectomy, lowest effective dose; transdermal if VTE risk or BMI over 30. CBT as an addition or alternative; fezolinetant if HRT is unsuitable. Review at 3 months, then annually. [NG23 1.5.1, 1.5.2, 1.5.3, 1.5.28, 1.8.1, 1.8.3, 1.9.2]', tone: 'green' },
            { q: 'Genitourinary symptoms (dryness, pain with sex, urinary discomfort)?', yes: 7, no: 8 },
            { end: 'Offer vaginal oestrogen, even with systemic HRT, alone or with moisturisers or lubricants; review at 3 months then annually. Breast cancer history: non-hormonal first. [NG23 1.5.5, 1.5.8, 1.5.14, 1.9.2]', tone: 'green' },
            { q: 'Mood, sleep, or low sexual desire?', yes: 9, no: 10 },
            { end: 'Depressive symptoms starting with menopause: consider HRT or CBT. Sleep problems with vasomotor symptoms: CBT. Low sexual desire despite HRT: consider testosterone. [NG23 1.5.21, 1.5.22, 1.5.24, 1.5.25]', tone: 'blue' },
            { end: 'Identify clinically and review any treatment at 3 months, then annually; refer to a menopause specialist if symptoms persist or side effects continue. [NG23 1.3.1, 1.9.2, 1.9.3]', tone: 'green' },
        ],
        quiz: { q: 'A 47-year-old has hot flushes and irregular periods. How is perimenopause identified?', opts: ['Serum FSH', 'Anti-Mullerian hormone', 'Clinically, without laboratory tests', 'Serum oestradiol'], a: 2, why: 'At 45 or over, identify perimenopause and menopause clinically, without laboratory tests. [NG23 1.3.1]', ref: 'NICE NG23' },
        pearls: [
            'Over {b:45}: clinical diagnosis, no tests. [NG23 1.3.1]',
            'Offer HRT for vasomotor symptoms; uterus, combined; hysterectomy, oestrogen-only. [NG23 1.5.1, 1.8.1]',
            'BMI over {b:30} or VTE risk: transdermal. [NG23 1.5.28]',
            'Vaginal oestrogen works even with systemic HRT; review at {g:3 months}, then annually. [NG23 1.5.5, 1.9.2]',
        ],
    },
    {
        id: 26, title: 'Endometriosis', sub: 'Suspect it, scan everyone, treat by symptoms not stage', cat: 'Gynaecology', code: 'NG73', checked: '10 Dec 2026',
        src: 'NICE NG73 (updated November 2024)', href: 'https://www.nice.org.uk/guidance/ng73/chapter/Recommendations',
        blocks: [
            { k: 'trigger', text: 'Chronic pelvic pain, dysmenorrhoea affecting daily life, deep dyspareunia, cyclical bowel or urinary symptoms, or infertility with any of these.' },
            { k: 'step', chip: 'SUSPECT', sub: 'SYMPTOMS AND EXAMINATION', lines: [
                '{c:Suspect with one or more of:} chronic pelvic pain, period pain affecting daily activities, deep pain during or after sex, cyclical gut symptoms (painful bowels), cyclical urinary symptoms (blood in urine, pain passing urine), or infertility with any of these. Includes young women aged {g:17 and under}. [NG73 1.3.1]',
                'Ask about endometriosis in {b:first-degree relatives}. [NG73 1.3.2]',
                'A pain and symptom diary aids discussion. [NG73 1.3.3]',
                '{c:Offer an abdominal and pelvic examination:} look for reduced organ mobility, tender nodularity in the posterior fornix, visible lesions. Abdominal examination alone if pelvic examination is declined. [NG73 1.3.5, 1.3.6]',
            ], more: [
                {"h": "Symptoms and support", "lines": ["Do not use how visibly distressed someone sounds as a proxy for pain severity. Pain may be expressed differently with cultural background, socioeconomic status or neurodiversity. [NG73 1.3.4]", "Discuss effects on work or study, daily activities, sex, emotional wellbeing and plans for pregnancy. Update information and support as the care pathway changes. [NG73 1.2.1–1.2.3]"]},
            ] },
            { k: 'step', chip: 'FIRST TREATMENT', sub: 'START IN PRIMARY CARE', lines: [
                'Short trial (for example {g:3 months}) of {b:paracetamol or an NSAID}, alone or in combination. [NG73 1.4.2]',
                '{c:Not enough relief:} other pain management and referral for further assessment. [NG73 1.4.3]',
                '{g:Offer hormonal treatment} (combined pill or a progestogen) for suspected, confirmed or recurrent endometriosis: it reduces pain and has no permanent negative effect on fertility. [NG73 1.4.5, 1.4.6]',
                '{c:GnRH antagonists after medical or surgical treatment:} see TA1067 (linzagolix with add-back) and TA1057 (relugolix combination). [NG73 1.4.7]',
            ], more: [
                {"h": "Do not make treatment a gate to diagnosis", "lines": ["Organise ultrasound and any indicated referral alongside initial drug treatment, rather than waiting for the analgesic or hormonal trial to finish. [NG73 1.5.1]", "If neuropathic pain is a consideration, use NICE's adult neuropathic pain guidance for neuromodulators; this is not a blanket recommendation for all pelvic pain. [NG73 1.4.4]"]},
            ] },
            { k: 'step', chip: 'INVESTIGATE', sub: 'SCAN EVERYONE', lines: [
                '{b:Transvaginal ultrasound for all} with suspected endometriosis, even with a normal examination: finds endometriomas and deep disease, rules out other pathology, guides referral. [NG73 1.5.2]',
                '{c:Declined or unsuitable:} consider transabdominal ultrasound. [NG73 1.5.3]',
                '{r:A normal scan does not exclude endometriosis}; referral may still be needed. [NG73 1.5.4]',
                '{r:Do not use serum CA125} to diagnose endometriosis. [NG73 1.5.8]',
                '{c:Deep disease:} specialist transvaginal ultrasound or pelvic MRI to diagnose and map extent. [NG73 1.5.9]',
                'Consider diagnostic laparoscopy even with a normal scan; biopsy suspected lesions (a negative biopsy does not exclude it). A normal systematic laparoscopy: endometriosis is unlikely. [NG73 1.5.11, 1.5.14, 1.5.15]',
            ], more: [
                {"h": "Plan the scan and laparoscopy", "lines": ["Specialist gynaecological imaging expertise is needed to plan and interpret specialist ultrasound or MRI. Consider one of these before operative laparoscopy if deep disease is suspected. [NG73 1.5.10, 1.5.12]", "At diagnostic laparoscopy, systematically inspect and document normal and abnormal areas with images. Consider biopsy to exclude malignancy if an endometrioma is treated but not excised. If the systematic laparoscopy is normal, offer another approach to the symptoms. [NG73 1.5.13–1.5.15]"]},
            ] },
            { k: 'route', title: 'WHO REFERS WHERE', lines: [
                '{c:Gynaecology service:} initial treatment ineffective, not tolerated or contraindicated; symptoms harming daily life; persistent or recurrent symptoms; pelvic signs without suspected deep disease. [NG73 1.5.5]',
                '{c:Specialist endometriosis service:} endometrioma, deep disease (bowel, bladder or ureter), or disease outside the pelvic cavity. [NG73 1.5.6]',
                '{c:Aged 17 and under:} paediatric and adolescent gynaecology or a specialist service. [NG73 1.5.7]',
                'Confirmed deep disease or an endometrioma over {b:3 cm}: consider outpatient follow-up with imaging. [NG73 1.7.1]',
            ], more: [
                {"h": "What the specialist centre adds", "lines": ["Deep disease may need coordinated input from advanced laparoscopic gynaecology, colorectal surgery or urology, as well as specialist imaging, pelvic pain and fertility services. [NG73 1.1.4]", "For confirmed deep bowel, bladder or ureteric disease or an endometrioma over {b:3 cm}, consider outpatient follow-up, with or without pelvic examination and imaging, especially if surgery is not chosen. [NG73 1.7.1]"]},
            ] },
            { k: 'route', title: 'SURGERY', lines: [
                'Operate {b:laparoscopically} unless contraindicated; record with intra-operative imaging. [NG73 1.9.3]',
                'At diagnostic laparoscopy, consider treating peritoneal disease and uncomplicated endometriomas. [NG73 1.9.4]',
                '{c:Deep disease involving bowel, bladder or ureter:} consider {g:3 months} of a GnRH agonist before surgery. [NG73 1.9.5]',
                '{c:Endometriomas:} consider {b:excision rather than ablation}, weighing fertility wishes and ovarian reserve. [NG73 1.9.6]',
                '{c:After excision or ablation:} consider hormonal treatment to prolong the benefit. [NG73 1.9.7]',
                '{c:Hysterectomy when indicated:} excise all visible lesions at the same time, laparoscopically. [NG73 1.9.9, 1.9.10]',
            ], more: [
                {"h": "Counselling before surgery", "lines": ["Agree before laparoscopy whether treatment can be performed during the same procedure. Discuss complications, recurrence and the possibility of planned further surgery for deep disease. [NG73 1.9.2]", "If considering hysterectomy, discuss whether to remove the ovaries, possible symptom recurrence, further surgery and the benefits and risks of HRT after hysterectomy with oophorectomy. [NG73 1.9.11]"]},
            ] },
            { k: 'route', title: 'WHEN FERTILITY IS THE PRIORITY', lines: [
                'Offer laparoscopic {b:excision or ablation plus adhesiolysis} for disease not involving bowel, bladder or ureter: it improves the chance of spontaneous pregnancy. [NG73 1.10.1]',
                '{c:Endometriomas:} ovarian cystectomy with excision of the cyst wall, or drainage and ablation; drainage and ablation may preserve ovarian reserve more. [NG73 1.10.2]',
                '{c:Deep disease:} discuss benefits and risks of surgery before deciding. [NG73 1.10.3]',
                '{r:No hormonal treatment when trying to conceive:} it does not improve spontaneous pregnancy rates. [NG73 1.10.4]',
            ], more: [
                {"h": "Plan conception alongside symptom care", "lines": ["Involve a fertility specialist within the MDT. Assess other fertility factors and discuss access to assisted reproduction where appropriate rather than attributing all subfertility to endometriosis. [NG73 1.10]", "For deep disease, discuss how surgery or its complications might affect future pregnancy, the alternatives to surgery and any other fertility factors before deciding. [NG73 1.10.3]"]},
            ] },
            { k: 'final', lines: ['Treat according to her symptoms, preferences and priorities, not the stage of disease. [NG73 1.6.1]'] },
        ],
        trap: '{r:A normal ultrasound, and even a negative biopsy, does not exclude endometriosis.} Only a normal systematic laparoscopy makes it unlikely. [NG73 1.5.4, 1.5.14, 1.5.15]',
        flags: [
            'Bowel, bladder or ureter involvement, or disease outside the pelvis: specialist endometriosis service. [NG73 1.5.6]',
            'Aged {g:17 or under}: paediatric and adolescent gynaecology pathway. [NG73 1.5.7]',
            'Endometrioma over {b:3 cm} or deep disease: follow-up with imaging. [NG73 1.7.1]',
            '{c:Trying to conceive:} hormonal treatment does not improve pregnancy rates. [NG73 1.10.4]',
        ],
        walk: [
            { q: 'Symptoms suggesting endometriosis (chronic pelvic pain, dysmenorrhoea affecting daily life, deep dyspareunia, cyclical bowel or urinary symptoms, infertility)?', yes: 2, no: 1 },
            { end: 'Not this pathway. A pain and symptom diary aids future discussion; reassess if cyclical pelvic symptoms develop. [NG73 1.3.1, 1.3.3]', tone: 'green' },
            { q: 'Endometrioma, deep disease (bowel, bladder, ureter), disease outside the pelvis, or aged 17 or under?', yes: 3, no: 4 },
            { end: 'Refer to a specialist endometriosis service; paediatric and adolescent gynaecology if 17 or under. [NG73 1.5.6, 1.5.7]', tone: 'red' },
            { q: 'Is she trying to conceive?', yes: 5, no: 6 },
            { end: 'Fertility priority: offer laparoscopic excision or ablation plus adhesiolysis; for endometriomas, cystectomy or drainage and ablation (weigh ovarian reserve). No hormonal treatment: it does not improve pregnancy rates. [NG73 1.10.1, 1.10.2, 1.10.4]', tone: 'teal' },
            { q: 'Pain despite a 3-month trial of paracetamol or an NSAID, plus hormonal treatment?', yes: 7, no: 8 },
            { end: 'Refer to a gynaecology service; consider diagnostic laparoscopy even if the scan is normal; surgery is laparoscopic, followed by hormonal treatment to prolong the benefit. [NG73 1.5.5, 1.5.11, 1.9.3, 1.9.7]', tone: 'amber' },
            { end: 'Start first-line care: paracetamol or an NSAID trial, hormonal treatment (combined pill or a progestogen), and a transvaginal ultrasound for everyone, even with a normal examination. [NG73 1.4.2, 1.4.6, 1.5.2]', tone: 'green' },
        ],
        quiz: { q: 'A 26-year-old has dysmenorrhoea and deep dyspareunia. Her transvaginal ultrasound is normal. What now?', opts: ['Endometriosis is excluded; reassure and discharge', 'Check serum CA125', 'Do not exclude endometriosis; treat and consider referral or laparoscopy', 'Straight to hysterectomy'], a: 2, why: 'A normal scan does not exclude endometriosis; laparoscopy can diagnose it even after a normal scan. [NG73 1.5.4, 1.5.11]', ref: 'NICE NG73' },
        pearls: [
            'Suspect with cyclical pelvic symptoms; first-degree family history raises the likelihood. [NG73 1.3.1, 1.3.2]',
            'TVUS for {b:all}, even with a normal examination; CA125 is not a diagnostic test. [NG73 1.5.2, 1.5.8]',
            'Paracetamol or NSAID trial plus hormonal treatment first line. [NG73 1.4.2, 1.4.6]',
            '{c:Fertility priority:} excision or ablation plus adhesiolysis; {r:no} hormonal treatment. [NG73 1.10.1, 1.10.4]',
        ],
    },
    {
        id: 27, title: 'Uterine fibroids', sub: 'Map with ultrasound, treat by symptoms, size and fertility wishes', cat: 'Gynaecology', code: 'NG88 + TA832/996', checked: '10 Dec 2026',
        src: 'NICE NG88 (updated 2026) + TA832 + TA996', href: 'https://www.nice.org.uk/guidance/ng88/chapter/Recommendations',
        blocks: [
            { k: 'trigger', text: 'Heavy bleeding, bulk symptoms (pressure, urinary frequency, distension), pain, or reproductive problems. Many fibroids are asymptomatic and need no treatment.' },
            { k: 'step', chip: 'ASSESS', sub: 'SYMPTOMS AND IMAGING', lines: [
                '{c:History:} bleeding pattern, bulk and pressure symptoms, pain, reproductive problems, and the impact on her life. [NG88 1.2.1]',
                '{b:FBC} when there is bleeding; examination to assess size and mobility. [NG88 1.2.6]',
                '{b:Ultrasound first} when the uterus is palpable abdominally, a mass is suspected, or examination is difficult. [NG88 1.3.12]',
                'Suspected submucosal fibroids or persistent intermenstrual bleeding: {b:outpatient hysteroscopy}. [NG88 1.3.4]',
                '{c:Before uterine artery embolisation or myomectomy:} assess with {b:ultrasound}; add {b:MRI} if more detail on position, size, number or vascularity is needed. [NG88 1.5.16]',
                '{c:Suspected cancer (for example a rapidly growing mass):} follow the suspected cancer referral guideline. [NG88 1.3.2]',
            ], more: [
                {"h": "When to sample the endometrium", "lines": ["Consider sampling during hysteroscopy for persistent intermenstrual or irregular bleeding, infrequent heavy bleeding with obesity or PCOS, tamoxifen use, or unsuccessful heavy bleeding treatment. [NG88 1.3.10]", "Do not offer a blind endometrial biopsy in this heavy menstrual bleeding pathway. If outpatient hysteroscopy is declined, offer hysteroscopy under general or regional anaesthesia; if hysteroscopy itself is declined, consider ultrasound and explain its limitations for cavity lesions. [NG88 1.3.8–1.3.11]"]},
            ] },
            { k: 'step', chip: 'MEDICAL', sub: 'INCLUDING THE NEWER ORAL OPTIONS', lines: [
                'No pathology or fibroids under {b:3 cm} not distorting the cavity: {g:LNG-IUS first}. [NG88 1.5.2]',
                '{c:Alternatives:} {b:tranexamic acid}, {b:NSAIDs}, combined hormonal contraception, cyclical oral progestogens; continue what helps. [NG88 1.5.3, 1.5.9, 1.5.10]',
                '{b:Relugolix-estradiol-norethisterone acetate} is an option for moderate to severe symptoms in adults of reproductive age; oral, uterus-preserving, no duration limit in its authorisation. [TA832]',
                '{b:Linzagolix} for longer-term treatment (over {g:6 months}, not short pre-operative courses): {b:200 mg} once daily with hormonal add-back, or 200 mg for 6 months then {b:100 mg} without. [TA996]',
                'Ulipristal acetate only if surgery and embolisation are unsuitable, failed or declined: liver function before and monthly for the first {g:2 courses}; {b:5 mg}, up to {g:4 courses}. [NG88 1.5.13, 1.5.14]',
                'Enlarged or distorted uterus before hysterectomy or myomectomy: consider a {b:GnRH analogue} pre-treatment. [NG88 1.5.19]',
            ], more: [
                {"h": "Set expectations and bridge to definitive care", "lines": ["Before fitting an LNG-IUS, explain that bleeding may change for several cycles, sometimes beyond 6 months. Allow at least 6 cycles to assess benefit if clinically appropriate. [NG88 1.4.3]", "With fibroids {b:3 cm or more}, offer tranexamic acid and/or an NSAID if treatment is needed while investigations or definitive treatment are arranged. [NG88 1.5.9]"]},
            ] },
            { k: 'route', title: 'PROCEDURES', lines: [
                '{c:Submucosal fibroids:} consider {b:hysteroscopic removal}. [NG88 1.5.7]',
                'Fibroids {b:3 cm} or more: refer to specialist care; options are uterine artery embolisation, myomectomy and hysterectomy, chosen by size, location, number and symptoms. [NG88 1.5.8, 1.5.11]',
                'Second-generation endometrial ablation only for women meeting the device criteria. [NG88 1.5.17]',
                '{c:Power morcellation:} counsel about the small risk of spreading unsuspected malignancy; consider a containment bag. [ESGE 2024]',
            ], more: [
                {"h": "Choosing and consenting to a procedure", "lines": ["Take the patient's preferences, symptoms, comorbidities and the size, number and position of fibroids into account; diameter alone does not decide the procedure. [NG88 1.5.1, 1.5.11]", "For hysterectomy with fibroids, counsel about the increased risk of serious complications such as haemorrhage or injury to other abdominal organs, and possible loss of ovarian function even if the ovaries are retained. [NG88 1.4.8, 1.4.9]"]},
            ] },
            { k: 'route', title: 'FERTILITY', lines: [
                'Explain the fertility impact of each option before deciding; discuss loss of fertility openly for hysterectomy and ablation. [NG88 1.4.4]',
                '{b:Myomectomy} and {b:uterine artery embolisation} may potentially retain fertility. [NG88 1.4.5]',
                'Treatment effect may be limited when fibroids are substantially greater than {b:3 cm}. [NG88 1.5.15]',
            ], more: [
                {"h": "Keeping the uterus is not the same as preserving fertility", "lines": ["Ask separately about plans to conceive and a wish to retain the uterus. Explain the effect of each option on fertility, including the potential to retain fertility with myomectomy or embolisation. [NG88 1.4.2, 1.4.4, 1.4.5]", "After endometrial ablation, advise avoiding pregnancy and using effective contraception if needed; ablation is not contraception. [NG88 1.4.6]"]},
            ] },
            { k: 'final', lines: ['Individualise: her preferences, comorbidities, fibroid size, number and location, and pressure and pain symptoms. [NG88 1.5.1]'] },
        ],
        trap: '{r:LNG-IUS is first line only for fibroids under 3 cm that do not distort the cavity.} Bigger or cavity-distorting fibroids take the procedural pathway. [NG88 1.5.2]',
        flags: [
            '{c:Rapidly growing mass or suspected cancer:} suspected cancer referral pathway. [NG88 1.3.2]',
            '{c:Ulipristal acetate:} liver injury risk; test before and during, stop urgently if symptoms. [NG88 1.5.14]',
            '{c:Before embolisation or myomectomy:} ultrasound mapping, then MRI if needed. [NG88 1.5.16]',
            '{c:Morcellation:} counsel about spreading unsuspected malignancy. [ESGE 2024]',
        ],
        walk: [
            { q: 'Fibroids suspected, or found on imaging?', sub: 'FBC when there is bleeding; ultrasound first. [NG88 1.2.6, 1.3.12]', yes: 2, no: 1 },
            { end: 'Many fibroids are asymptomatic: no treatment may be needed for minimal or no symptoms. Review if bleeding, bulk symptoms or pain develop. [ESGE 2024]', tone: 'green' },
            { q: 'Submucosal fibroid distorting the cavity?', yes: 3, no: 4 },
            { end: 'Consider hysteroscopic removal; outpatient hysteroscopy also diagnoses submucosal fibroids when bleeding suggests them. [NG88 1.5.7, 1.3.4]', tone: 'teal' },
            { q: 'Fibroids 3 cm or more?', yes: 7, no: 5 },
            { q: 'Is treatment needed now?', sub: 'No symptoms or minimal: no treatment may be needed. [ESGE 2024]', yes: 6, no: 1 },
            { end: 'LNG-IUS first (fibroids under 3 cm, cavity not distorted), or tranexamic acid, NSAIDs, combined hormonal contraception or cyclical progestogens. [NG88 1.5.2, 1.5.3]', tone: 'green' },
            { q: 'Is fertility a priority?', yes: 8, no: 9 },
            { end: 'Discuss myomectomy or uterine artery embolisation (both may retain fertility); map with ultrasound first, MRI if needed. [NG88 1.4.5, 1.5.11, 1.5.16]', tone: 'teal' },
            { q: 'Long-term medical treatment preferred?', yes: 10, no: 11 },
            { end: 'Relugolix-estradiol-norethisterone acetate is an option [TA832]; linzagolix 200 mg with add-back (or 200 mg for 6 months then 100 mg) for treatment beyond 6 months, not short pre-operative courses [TA996].', tone: 'blue' },
            { end: 'Refer to specialist care: embolisation, myomectomy or hysterectomy by size, number, location and her wishes; consider a GnRH analogue before surgery for an enlarged or distorted uterus. [NG88 1.5.8, 1.5.11, 1.5.19]', tone: 'amber' },
        ],
        quiz: { q: 'A 34-year-old with moderate to severe fibroid symptoms wants a long-term oral medical option. Which is recommended?', opts: ['Ulipristal acetate long term', 'Relugolix-estradiol-norethisterone acetate', 'High-dose NSAIDs indefinitely', 'Danazol'], a: 1, why: 'Relugolix combination is a NICE option for moderate to severe fibroid symptoms in adults of reproductive age. [TA832]', ref: 'NICE TA832' },
        pearls: [
            'Ultrasound first; MRI to plan embolisation or myomectomy. [NG88 1.3.12, 1.5.16]',
            'LNG-IUS first only when fibroids are under {b:3 cm} and not distorting the cavity. [NG88 1.5.2]',
            'Relugolix combination [TA832]; linzagolix {b:200 mg} with add-back for treatment beyond {g:6 months} [TA996].',
            '{c:Submucosal:} hysteroscopic removal. {b:3 cm}+: refer for embolisation, myomectomy or hysterectomy. [NG88 1.5.7, 1.5.8]',
        ],
    },
    {
        id: 28, title: 'Polycystic ovary syndrome', sub: 'Diagnose on the 2023 international criteria, then treat by priority', cat: 'Gynaecology', code: 'PMOS 2023', checked: '10 Dec 2026',
        src: 'International PMOS (formerly PCOS) Guideline 2023, updated 2026', href: 'https://www.monash.edu/medicine/mchri/pcos/guideline',
        blocks: [
            { k: 'trigger', text: 'Irregular cycles, hirsutism or acne, weight gain, or infertility with any of these. Diagnose on the evidence-based criteria, then screen and treat by her priorities.' },
            { k: 'step', chip: 'DIAGNOSE', sub: '2023 EVIDENCE-BASED CRITERIA', lines: [
                'Adults need {b:2 of 3}: clinical or biochemical hyperandrogenism, ovulatory dysfunction, and polycystic ovaries on ultrasound or elevated AMH, after excluding other causes. [PMOS 2023]',
                'Irregular cycles {g:plus} hyperandrogenism: the diagnosis is made - {g:no ultrasound or AMH needed}. [PMOS 2023 1.4.9]',
                '{c:Only one of the two:} adults get ultrasound or AMH ({g:not both}); adolescents need {b:both} hyperandrogenism and ovulatory dysfunction, with ultrasound and AMH {r:not recommended}. [PMOS 2023 1.5.4, 1.5.5]',
                '{c:PCOM thresholds in adults:} follicle number per ovary {b:20 or more}, or ovarian volume {b:10 ml} or more on older technology. [PMOS 2023 1.4.4, 1.4.5]',
                '{c:Exclude other causes:} {b:TSH, prolactin, 17-hydroxyprogesterone} and FSH; with severe features consider Cushing\'s and androgen-producing tumours. [PMOS 2023]',
                '{c:Ovulatory dysfunction can hide behind regular cycles:} if anovulation is suspected, check a {b:progesterone} level. [PMOS 2023]',
            ], more: [
                {"h": "AVOID A DIAGNOSIS FROM A SINGLE TEST", "lines": ["In adults with irregular cycles and hyperandrogenism, exclude alternative causes before diagnosing. Do not order both AMH and ultrasound to count the same ovarian feature. [PMOS 2023 sections 1.4–1.5]", "Rapid new or worsening virilisation merits assessment for another cause even if androgens are not strikingly raised. In adolescents use both ovulatory dysfunction and hyperandrogenism, not AMH or ultrasound. [PMOS 2023 sections 1.2, 1.4–1.5]"]},
            ] },
            { k: 'step', chip: 'SCREEN', sub: 'METABOLIC AND PSYCHOLOGICAL', lines: [
                'The {b:75-g OGTT} is the most accurate glycaemic test at diagnosis, whatever her BMI; fasting glucose or HbA1c are markedly less accurate fallbacks. [PMOS 2023 1.9.9, 1.9.10]',
                'Reassess glycaemic status every {b:1-3 years} by individual risk. [PMOS 2023 1.9.3]',
                '{b:Lipid profile} at diagnosis for everyone; repeat by risk factors. [PMOS 2023 1.8.3]',
                'Routinely screen for {b:depression and anxiety}; consider eating disorders at any weight. [PMOS 2023]',
                '{c:Raised lifetime risks:} type 2 diabetes, cardiovascular disease, obstructive sleep apnoea, and endometrial hyperplasia and cancer. [PMOS 2023]',
            ], more: [
                {"h": "PLAN FOLLOW-UP BEYOND DIAGNOSIS", "lines": ["Check blood pressure and metabolic risk over time, even without higher BMI. At diagnosis offer a lipid profile and assess glycaemia, preferably with a 75 g OGTT. [PMOS 2023 sections 1.8–1.9]", "Ask about mood and symptoms of sleep apnoea, such as snoring with unrefreshing sleep or daytime sleepiness. Arrange further assessment when indicated. [PMOS 2023 sections 1.10, 2.2]"]},
            ] },
            { k: 'step', chip: 'TREAT', sub: 'CYCLES AND HYPERANDROGENISM', lines: [
                '{b:Lifestyle for everyone}: healthy eating and regular activity; no one diet is superior, and benefits appear even without weight loss. [PMOS 2023]',
                '{g:COCP first line} for irregular cycles and hirsutism, low-dose ({b:30 micrograms} ethinylestradiol or less); cyproterone-containing pills are second line. [PMOS 2023]',
                '{b:Metformin} when BMI is {b:25 or over} for metabolic outcomes; also for irregular cycles when the COCP is contraindicated, and in adolescents. [PMOS 2023]',
                'Anti-androgens only with effective contraception, after at least {b:6 months} of COCP and/or cosmetic therapy. [PMOS 2023]',
                'Laser or light therapy for hirsutism by experienced practitioners; inositol has limited evidence - prefer metformin for hirsutism and central adiposity. [PMOS 2023]',
                '{c:Long-standing amenorrhoea:} protect the endometrium with the COCP or a progestogen; routine endometrial screening is {r:not} recommended. [PMOS 2023 1.11]',
            ], more: [
                {"h": "MATCH TREATMENT TO THE PERSON'S PRIORITY", "lines": ["Ask whether bleeding, hirsutism, fertility or metabolic health matters most now. Discuss medicine benefits, side effects and contraception where needed. [PMOS 2023 sections 2, 4]", "For long-standing untreated amenorrhoea, discuss cycle regulation or regular progestogen for endometrial protection instead of routinely screening asymptomatic people for endometrial cancer. [PMOS 2023 section 1.11]"]},
            ] },
            { k: 'route', title: 'FERTILITY', lines: [
                '{c:Reassure:} pregnancy is often achieved naturally or with oral ovulation induction. Preconception: discuss folic acid and metabolic health, and offer an OGTT when planning pregnancy or fertility treatment. Current UK NICE guidance does not recommend higher-dose folic acid for BMI alone. [PMOS 2023; NG247 1.1.4–6]',
                '{g:Letrozole first line} for anovulatory infertility with no other infertility factors; metformin, clomiphene or combinations are less effective alternatives. [PMOS 2023]',
                '{c:Second line:} low-dose {b:gonadotrophins} or {b:laparoscopic ovarian surgery} when clomiphene-resistant. [PMOS 2023]',
                'IVF if first- and second-line treatment fails and there is no absolute IVF indication. [PMOS 2023]',
            ], more: [
                {"h": "CHECK FOR OTHER FACTORS BEFORE INDUCTION", "lines": ["If infertility is due to anovulation alone, letrozole is the preferred first-line ovulation induction. Do not start it if an existing pregnancy is possible. [PMOS 2023 section 5]", "Consider other fertility factors and when tubal assessment would change the plan; offer an OGTT when planning pregnancy or fertility treatment. [PMOS 2023 sections 1.9, 5]"]},
            ] },
            { k: 'final', lines: ['Individualise to her priorities: contraception, skin, weight, mood or fertility. Most PCOS medicines are off-label - explain the evidence, concerns and side effects. [PMOS 2023]'] },
        ],
        trap: '{r:Ultrasound and AMH are not recommended for diagnosis in adolescents, and within 8 years of menarche.} Multifollicular ovaries are normal in puberty. [PMOS 2023 1.4.6, 1.5.4]',
        flags: [
            '{c:Overt virilisation is not consistent with PCOS:} look for androgen-producing tumours and Cushing\'s. [PMOS 2023]',
            '{c:Any cycle over 90 days or amenorrhoea:} endometrial protection with COCP or progestogen. [PMOS 2023 1.11]',
            '{c:Adolescent with one criterion only:} label at risk of PCOS and reassess later - do not overdiagnose. [PMOS 2023]',
        ],
        walk: [
            { q: 'Adolescent, or within 8 years of menarche?', sub: 'Ultrasound and AMH are not recommended for diagnosis at this life stage. [PMOS 2023]', yes: 1, no: 2 },
            { end: 'Diagnose only on both hyperandrogenism and ovulatory dysfunction. One criterion alone: at risk of PCOS, reassess later. [PMOS 2023]', tone: 'teal' },
            { q: 'Other causes excluded?', sub: 'TSH, prolactin, 17-hydroxyprogesterone, FSH; consider Cushing\'s or androgen-producing tumours if severe features. [PMOS 2023]', yes: 3, no: 4 },
            { q: 'Irregular cycles plus hyperandrogenism?', sub: 'Clinical or biochemical hyperandrogenism counts. [PMOS 2023]', yes: 5, no: 6 },
            { end: 'Exclude other causes first: TSH, prolactin, 17-OHP, FSH, and clinical review for Cushing\'s, hypogonadotrophic hypogonadism and androgen-producing tumours. [PMOS 2023]', tone: 'amber' },
            { end: 'Diagnosis made: no ultrasound or AMH needed. Screen with OGTT and lipids at diagnosis, glycaemia every 1-3 years, and mood. [PMOS 2023 1.4.9, 1.9]', tone: 'green' },
            { q: 'Only one of irregular cycles or hyperandrogenism?', sub: 'Neither: PCOS criteria not met; reassess if features develop. [PMOS 2023]', yes: 7, no: 8 },
            { end: 'Confirm with ultrasound for PCOM (FNPO 20+ or volume 10 ml+) or AMH - not both - then apply the same screening. [PMOS 2023 1.4.4, 1.5.5]', tone: 'blue' },
            { end: 'PCOS criteria not met now. Address her presenting symptom and reassess if cycles or hyperandrogenism develop. [PMOS 2023]', tone: 'green' },
        ],
        quiz: { q: 'A 16-year-old has irregular cycles and acne. What is the correct diagnostic approach?', opts: ['Ultrasound for polycystic ovaries', 'AMH level', 'Diagnose on hyperandrogenism plus ovulatory dysfunction, without ultrasound or AMH', 'MRI pelvis'], a: 2, why: 'Adolescents need both hyperandrogenism and ovulatory dysfunction; ultrasound and AMH are not recommended due to poor specificity in puberty. [PMOS 2023]', ref: 'PMOS 2023' },
        pearls: [
            'Irregular cycles {g:plus} hyperandrogenism = diagnosis. No ultrasound or AMH needed. [PMOS 2023 1.4.9]',
            '{c:Adults:} AMH or ultrasound, {g:not both}. Adolescents: neither. [PMOS 2023 1.5.4, 1.5.5]',
            '{b:OGTT} at diagnosis, recheck every {b:1-3 years}; lipids at diagnosis. [PMOS 2023 1.9]',
            '{g:COCP} first line for cycles and hirsutism; {b:metformin} if BMI 25+; {g:letrozole} first line for fertility. [PMOS 2023]',
        ],
    },

    {
        id: 29, title: 'Ovarian cyst', sub: 'Scan and CA125, stratify by RMI I, conserve when simple and small', cat: 'Gynaecology', code: 'GTG 34 + GTG 62', checked: '10 Dec 2026',
        src: 'RCOG GTG 34 (2016, updated Dec 2025) + GTG 62 (2011)', href: 'https://www.rcog.org.uk/gtg34/',
        blocks: [
            { k: 'trigger', text: 'Cyst found on imaging, or presenting with pain: consider a cyst accident (torsion, rupture, haemorrhage) in the acute presentation. Most ovarian cysts are benign and most need no surgery.' },
            { k: 'step', chip: 'ASSESS', sub: 'FIRST TESTS', lines: [
                '{c:Postmenopausal:} initial assessment is {b:serum CA125} plus {b:transvaginal ultrasound}. [A] [GTG 34]',
                '{b:TVUS} is the single most effective evaluation; transabdominal scan only supplements it for large cysts beyond the TVUS field. [A] [GTG 34]',
                '{c:Premenopausal:} {b:CA125 is not needed} when ultrasound clearly shows a simple cyst; a raised CA125 under {b:200 units/ml} usually means a benign cause (fibroids, endometriosis, infection). [GTG 62]',
                'Under {b:40} with a complex mass: add {b:LDH, alpha-fetoprotein and hCG} to catch germ cell tumours. [GTG 62]',
                'CT, MRI and PET-CT are {r:not} for initial evaluation; MRI is second line when ultrasound is indeterminate. [B] [GTG 34]',
            ], more: [
                {"h": "DOCUMENT THE MORPHOLOGY, NOT JUST SIZE", "lines": ["Record menopausal status, symptoms, lesion size, laterality and whether the lesion is unilocular, multilocular or solid. Add transabdominal views if a mass is beyond the transvaginal field. [GTG 34]", "In premenopausal acute pain consider urgent causes such as torsion, rupture or haemorrhage rather than applying the asymptomatic follow-up table. [GTG 62]"]},
            ] },
            { k: 'step', chip: 'RISK', sub: 'RMI I = U x M x CA125', lines: [
                '{b:RMI I} is the validated triage: ultrasound multiplier ({b:0} for no features, {b:1} for one, {b:3} for two or more; features: multilocular cysts, solid areas, metastases, ascites and bilateral lesions), menopausal status ({b:1 pre, 3 post}), times the CA125 value. [A] [GTG 34]',
                'Threshold {b:200} (sensitivity 78%, specificity 87%); some centres accept 250. [A] [GTG 34]',
                'RMI I {b:200 or more}: {g:CT abdomen and pelvis} and referral to the gynaecological oncology MDT. [B] [GTG 34]',
                'Premenopausal CA125 over {b:200 units/ml}: discuss with a gynaecological oncologist. [GTG 62]',
            ], more: [
                {"h": "CHECK THE RMI MULTIPLIERS", "lines": ["For two or more ultrasound features use U=3. For example, postmenopausal with two features and CA125 of 30 gives 3 × 3 × 30 = 270. [GTG 34 appendix 1]", "CA125 alone does not rule out cancer. If findings suggest malignancy or symptoms persist, use the specialist pathway rather than a normal marker for reassurance. [GTG 34]"]},
            ] },
            { k: 'route', title: 'CONSERVATIVE', lines: [
                'Postmenopausal, asymptomatic, simple, unilateral, unilocular {b:3 cm or less}: {g:no follow-up needed}. [GTG 34, updated Dec 2025]',
                'Postmenopausal, simple cyst {b:over 3 up to 5 cm} with normal CA125: repeat ultrasound and CA125 in {b:4-6 months}; discharge after {g:1 year} if unchanged or smaller. [GTG 34]',
                'Premenopausal, simple cyst under {b:50 mm}: likely physiological, resolves within {g:3 cycles} - no follow-up. [GTG 62]',
                'Premenopausal, simple cyst {b:50-70 mm}: yearly ultrasound; over {b:70 mm}: MRI or surgery. [GTG 62]',
            ], more: [
                {"h": "LIMIT NO-FOLLOW-UP TO THE RIGHT CYST", "lines": ["The updated postmenopausal no-surveillance rule is for simple, unilateral, unilocular lesions of 3 cm or less, not for a symptomatic or complex mass. [GTG 34, Dec 2025 update]", "If surveillance is planned, compare morphology, size, symptoms and CA125 where applicable. A growing or persistent premenopausal cyst may no longer fit the functional-cyst pathway. [GTG 34; GTG 62]"]},
            ] },
            { k: 'route', title: 'SURGICAL', lines: [
                'Symptomatic cysts, or {a:suspicious} or persistent complex masses: surgical evaluation. [GTG 34]',
                '{c:RMI I under 200:} suitable for {b:laparoscopy} by an experienced surgeon. [B] [GTG 34]',
                'Postmenopausal laparoscopic surgery means {b:bilateral salpingo-oophorectomy}, not cystectomy; counsel that staging laparotomy follows if malignancy is found. [C] [GTG 34]',
                'Cyst {g:aspiration is not recommended} in postmenopausal women, except symptom control in advanced malignancy. [B] [GTG 34]',
                'Remove the specimen in a {b:retrieval bag} without spillage. [B] [GTG 34]',
            ], more: [
                {"h": "COUNSEL ON REFERRAL AND SURGERY", "lines": ["Use malignancy risk, symptoms and fitness to decide where and how to operate. Suspicious postmenopausal masses need gynaecological oncology input. [GTG 34]", "If laparoscopic surgery is planned in a low-risk postmenopausal case, discuss salpingo-oophorectomy rather than drainage, avoiding spill, and the possibility of further staging if cancer is found. [GTG 34]"]},
            ] },
            { k: 'final', lines: ['Low-risk cysts can stay with the general gynaecologist; higher-risk women belong in a cancer centre with a gynaecological oncologist. [D] [GTG 34]'] },
        ],
        trap: '{r:A normal CA125 does not exclude ovarian cancer, and a raised premenopausal CA125 usually is not cancer.} CA125 is raised in only half of early-stage disease, and in fibroids, endometriosis and pelvic infection. [B] [GTG 34] [GTG 62]',
        flags: [
            '{c:Acute abdominal pain:} think cyst accident - torsion, rupture, haemorrhage. [P] [GTG 34]',
            '{a:Suspicious} mass or RMI I 200+: CT and gynaecological oncology MDT - full laparotomy and staging if malignant. [GTG 34]',
            '{c:Significant family history of ovarian, bowel or breast cancer:} consider Regional Cancer Genetics referral. [GTG 34]',
        ],
        walk: [
            { q: 'Premenopausal or postmenopausal?', sub: 'Acute pain at any age: think torsion, rupture or haemorrhage first. [GTG 34]', yes: 1, no: 2 },
            { q: 'Ultrasound shows a simple cyst?', sub: 'Premenopausal CA125 is not needed for a clear simple cyst. [GTG 62]', yes: 3, no: 4 },
            { q: 'CA125 and TVUS: calculate RMI I', sub: 'RMI I = ultrasound multiplier (0, 1 or 3) x menopausal factor x CA125. [GTG 34]', yes: 5, no: 6 },
            { q: 'Under 50 mm?', sub: 'Simple premenopausal cysts are usually physiological and resolve within 3 cycles. [GTG 62]', yes: 7, no: 8 },
            { q: 'Complex mass and under 40?', sub: 'Add LDH, alpha-fetoprotein and hCG for germ cell tumours. [GTG 62]', yes: 9, no: 10 },
            { q: 'RMI I 200 or more?', sub: 'Sensitivity 78%, specificity 87% at this threshold. [A] [GTG 34]', yes: 11, no: 12 },
            { q: 'Asymptomatic, simple, unilateral, unilocular?', sub: 'Confirm morphology on TVUS before choosing conservative care. [GTG 34]', yes: 13, no: 14 },
            { end: 'Reassure: no follow-up needed. [GTG 62]', tone: 'green' },
            { end: '50-70 mm: yearly ultrasound. Over 70 mm: MRI or surgical intervention. [GTG 62]', tone: 'blue' },
            { end: 'Measure germ cell markers, then manage by appearance and markers; persist or growing: surgery, usually laparoscopic. [GTG 62]', tone: 'amber' },
            { end: 'Persistent or enlarging cysts are unlikely to be functional: surgical management, laparoscopic where suitable. [GTG 62]', tone: 'amber' },
            { end: 'CT abdomen and pelvis, then gynaecological oncology MDT; full laparotomy and staging if malignancy is confirmed. [B] [GTG 34]', tone: 'red' },
            { end: 'Low risk: laparoscopic management if surgery is needed - bilateral salpingo-oophorectomy in postmenopausal women, specimen in a retrieval bag. [B,C] [GTG 34]', tone: 'blue' },
            { q: '3 cm or less, or over 3 cm up to 5 cm with normal CA125?', sub: 'Size cut-offs from the December 2025 update. [GTG 34]', yes: 15, no: 16 },
            { end: 'Symptomatic cysts and complex or persistent masses need surgical evaluation. [GTG 34]', tone: 'amber' },
            { end: '3 cm or less: no follow-up. 3-5 cm with normal CA125: repeat scan and CA125 in 4-6 months; discharge after 1 year if unchanged. [GTG 34]', tone: 'green' },
            { end: 'Over 5 cm or abnormal CA125: surgical evaluation; discuss conservative versus surgical options at low RMI. [GTG 34]', tone: 'amber' },
        ],
        quiz: { q: 'A 58-year-old has an asymptomatic simple unilocular 2.5 cm cyst found on a CT done for another reason. What follow-up does she need?', opts: ['Repeat ultrasound in 4-6 months', 'CA125 now and yearly ultrasound', 'No follow-up', 'Laparoscopic bilateral salpingo-oophorectomy'], a: 2, why: 'Postmenopausal simple, unilateral, unilocular cysts of 3 cm or less do not require follow-up. [GTG 34, updated Dec 2025]', ref: 'RCOG GTG 34' },
        pearls: [
            '{c:Postmenopausal first tests:} {b:CA125 + TVUS}. [A] [GTG 34]',
            'RMI I = U x M x CA125; U is {b:0, 1 or 3}, not the raw feature count. GTG 34 uses {b:200} for CT and oncology MDT. [GTG 34]',
            'Simple postmenopausal cysts {b:3 cm or less}: no follow-up. [GTG 34, 2025 update]',
            'Premenopausal simple cysts under {b:50 mm}: physiological, no follow-up. [GTG 62]',
        ],
    },

    {
        id: 30, title: 'Cervical screening', sub: 'Primary HPV testing from 25, cytology triage, colposcopy when it persists', cat: 'Gynaecology', code: 'NHS CSP', checked: '10 Dec 2026',
        src: 'NHS Cervical Screening Programme guidance (updated 2025)', href: 'https://www.gov.uk/guidance/cervical-screening-programme-overview',
        blocks: [
            { k: 'trigger', text: 'Everyone with a cervix, aged 25 to 64: systematic primary HPV screening. The sample tests for high-risk HPV first; cytology only happens when HPV is found.' },
            { k: 'step', chip: 'INVITE', sub: 'WHO AND WHEN', lines: [
                'First invitation at {b:24.5 years} so the test is done by 25; screening runs to {b:64}. [NHS CSP]',
                '{b:hrHPV negative}: recall in {g:5 years}. Exception: under 50 with an hrHPV positive result in the last 5 years - recall in {b:3 years}. [NHS CSP]',
                '{c:Under 25:} {r:not screened} - cancer is rare, HPV is common and transient, and treatment can raise the risk of premature birth. [NHS CSP]',
                '{c:Over 64:} routine screening stops; recall continues only to complete follow-up after an abnormality. Never or incompletely screened: entitled to a test on request. [NHS CSP]',
                'Vaccinated women still need screening - the vaccine does not cover all HPV types. [NHS CSP]',
            ], more: [
                {"h": "CHECK THE PROGRAMME AND RECALL HISTORY", "lines": ["This pathway describes screening in England. Check the recorded due date and whether it is routine, surveillance or test of cure; a previous result does not change retrospectively. [NHS CSP England]", "Eligible people with a cervix may need to arrange screening directly if an invitation is not generated. Vaccination does not remove eligibility. [NHS CSP England]"]},
            ] },
            { k: 'step', chip: 'RESULT', sub: 'HPV TEST FIRST', lines: [
                '{g:hrHPV negative}: back to routine recall, no cytology. [NHS CSP]',
                '{b:hrHPV positive, cytology negative}: repeat test in {b:12 months} - most infections clear; {g:two} 12-month surveillance tests while hrHPV stays positive with negative cytology. [NHS CSP]',
                '{b:hrHPV positive, abnormal cytology}: refer to {g:colposcopy}. [NHS CSP]',
                '{c:At the first 12-month repeat:} if hrHPV remains positive but cytology is negative, repeat at {b:24 months from the original screen}. Refer if cytology is abnormal or hrHPV persists at that second repeat. Age alone does not stop follow-up. [NHS CSP England]',
                'Colposcopy negative (opinion or biopsy) after an hrHPV positive, cytology negative referral: discharge to recall in {b:3 years}. [NHS CSP]',
            ], more: [
                {"h": "COUNT FROM THE ORIGINAL POSITIVE SCREEN", "lines": ["If hrHPV is positive with negative cytology, repeat at 12 months. If still positive with negative cytology at that repeat, test again at 24 months from the original screen. [NHS CSP England]", "Abnormal cytology prompts colposcopy; persistent hrHPV at 24 months also prompts colposcopy even with negative cytology. If the surveillance test turns negative, follow the specific recall instruction. [NHS CSP England]"]},
            ] },
            { k: 'route', title: 'COLPOSCOPY AND AFTER', lines: [
                'Colposcopy assesses hrHPV positive women with abnormal cytology or persistent hrHPV; biopsies grade any CIN. [NHS CSP]',
                '{c:After treatment for CIN:} test of cure at {b:6 months}. If hrHPV positive, refer to colposcopy. If negative, recall in {b:36 months}; a further negative result can return to the routine 5-year interval. [NHS CSP England]',
                'Symptoms at any age (postcoital, intermenstrual or postmenopausal bleeding): {r:do not} wait for screening - examine and refer; unscheduled screening is not part of the programme. [NHS CSP]',
            ], more: [
                {"h": "KEEP FOLLOW-UP SEPARATE FROM ROUTINE SCREENING", "lines": ["After CIN treatment, check that the 6-month test-of-cure date and later recall are recorded. A positive hrHPV test of cure returns to colposcopy. [NHS CSP England]", "Investigate symptoms rather than offering screening as a diagnostic substitute. Do not cease unresolved abnormal-result follow-up just because the person reaches 65. [NHS CSP England]"]},
            ] },
            { k: 'final', lines: ['Reassure: most HPV infections are transient and mild cell changes often regress; screening exists to catch the few that persist. [NHS CSP]'] },
        ],
        trap: '{r:A negative cytology does not end follow-up when hrHPV is still positive.} The virus, not the cell appearance, drives the 12-month surveillance and colposcopy thresholds. [NHS CSP]',
        flags: [
            '{c:Symptomatic at any age:} investigate on symptoms, never via the screening programme. [NHS CSP]',
            '{c:Under 25:} no screening - harms outweigh benefits; assess symptomatic women on the cervical cancer pathway instead. [NHS CSP]',
            '{c:Registered as male with a GP but has a cervix:} entitled to screening - invitations do not generate automatically. [NHS CSP]',
        ],
        walk: [
            { q: 'Aged 25 to 64 with a cervix?', sub: 'First invitation at 24.5; vaccinated women still screen. [NHS CSP]', yes: 1, no: 2 },
            { q: 'Is the primary hrHPV test negative?', sub: 'Cytology is only run on hrHPV positive samples. [NHS CSP]', yes: 3, no: 4 },
            { end: 'Under 25: not screened - more harm than good. Over 64: screening stops unless completing follow-up; a test can be requested if never or incompletely screened. [NHS CSP]', tone: 'teal' },
            { end: 'Return to routine recall: 5 years (3 years if under 50 with an hrHPV positive result in the last 5 years). [NHS CSP]', tone: 'green' },
            { q: 'Cytology triage abnormal?', sub: 'Same sample, run automatically when hrHPV is positive. [NHS CSP]', yes: 5, no: 6 },
            { end: 'Refer to colposcopy. [NHS CSP]', tone: 'amber' },
            { q: 'Has hrHPV persisted at the second repeat (24 months from the first screen)?', sub: 'Most infections clear within 12 months. [NHS CSP]', yes: 5, no: 7 },
            { end: 'Repeat at 12 months from the first screen. If still positive with negative cytology at 12 months, repeat in a further 12 months. Refer for abnormal cytology or persistent hrHPV at 24 months. [NHS CSP England]', tone: 'blue' },
        ],
        quiz: { q: 'A 30-year-old screens hrHPV positive with normal cytology. What happens next?', opts: ['Immediate colposcopy', 'Repeat HPV test in 12 months', 'Routine recall in 5 years', 'LLETZ treatment'], a: 1, why: 'hrHPV positive with negative cytology goes to 12-month surveillance; colposcopy follows only if hrHPV persists or cytology is abnormal. [NHS CSP]', ref: 'NHS CSP' },
        pearls: [
            '{b:HPV test first}, cytology only if HPV is found. [NHS CSP]',
            'hrHPV negative = {g:5-year} recall (3 years if under 50 with a recent positive). [NHS CSP]',
            'hrHPV positive + negative cytology = {b:12-month} repeat; persistence at {b:24 months} or abnormal cytology = {g:colposcopy}. [NHS CSP England]',
            'Screen from {b:25 to 64}; vaccinated women still screen. [NHS CSP]',
        ],
    },

    {
        id: 31, title: 'Genital herpes in pregnancy', sub: 'Primary or recurrent decides the mode of birth', cat: 'Infection', code: 'BASHH/RCOG 2024', checked: '10 Dec 2026',
        src: 'BASHH/RCOG Management of HSV in Pregnancy and the Neonate (2024 update)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/other-guidelines-and-reports/management-of-genital-herpes-in-pregnancy',
        blocks: [
            { k: 'trigger', text: 'Suspected or confirmed genital HSV in pregnancy or the 4 weeks after birth. The key question is always: is this a primary episode or a recurrence - it decides the mode of birth and the risk to the baby.' },
            { k: 'step', chip: 'FIRST EPISODE', sub: 'DIAGNOSE AND TREAT NOW', lines: [
                '{c:Suspected genital herpes:} refer to a GUM physician for an {b:ulcer panel PCR} (type-specific HSV, plus VZV and syphilis) and a full STI screen - but {r:do not delay treatment}. [BASHH/RCOG 2024]',
                '{c:Treatment:} oral aciclovir {b:400 mg three times daily} or {b:valaciclovir 500 mg twice daily}, usually for {g:5 days}; disseminated HSV needs {b:IV aciclovir 10 mg/kg} three times daily. Paracetamol and topical lidocaine {b:2%} gel for relief. Neither drug is licensed in pregnancy but both are considered safe; {r:famciclovir is not used}. [BASHH/RCOG 2024]',
                '{c:Midwifery-led care:} refer for obstetric review, inform the neonatologist, and document a joint GUM, obstetric and neonatal birth and postnatal plan. [BASHH/RCOG 2024]',
            ], more: [
                {"h": "SAMPLE AND TREAT IN PARALLEL", "lines": ["Swab suspected lesions for the ulcer PCR panel and arrange a broader STI screen. Do not wait for PCR before starting treatment for a clinically suspected first episode. [BASHH/RCOG 2024]", "Document symptom onset, gestation and any prior HSV results, and let obstetric and neonatal teams know if recent acquisition could affect birth or newborn care. [BASHH/RCOG 2024]"]},
            ] },
            { k: 'route', title: 'PRIMARY: FIRST OR SECOND TRIMESTER (TO 27+6)', lines: [
                '{c:No extra monitoring:} no increase in congenital abnormalities, no proven rise in miscarriage from first-trimester acquisition, and no extra monitoring needed. [BASHH/RCOG 2024]',
                '{c:Manage expectantly:} anticipate vaginal birth, provided delivery does not ensue within the next {b:6 weeks} - if it would, recommend caesarean. [BASHH/RCOG 2024]',
                '{c:Serology at diagnosis:} if she is not known to have both HSV-1 and HSV-2, take HSV serology to guide the pregnancy and birth plan. [BASHH/RCOG 2024]',
                '{c:From 32 weeks:} daily suppressive aciclovir {b:400 mg three times daily} or valaciclovir {b:500 mg twice daily} reduces shedding and lesions at term; start at {b:22 weeks} (aciclovir 400 mg twice daily) if at high risk of preterm delivery. [BASHH/RCOG 2024]',
            ], more: [
                {"h": "PLAN FOR THE INTERVAL TO BIRTH", "lines": ["Infection earlier in pregnancy does not by itself require extra monitoring or caesarean birth. Revisit the plan if preterm birth might occur within six weeks of acquisition. [BASHH/RCOG 2024]", "If there is substantial preterm-birth risk, confirm the earlier suppressive regimen and the change in dose at 32 weeks with the treating team. [BASHH/RCOG 2024]"]},
            ] },
            { k: 'route', title: 'PRIMARY: THIRD TRIMESTER (FROM 28 WEEKS)', lines: [
                '{c:Treat, then suppress:} continue treatment-dose antivirals until delivery, even if that starts suppression before 32 weeks. [BASHH/RCOG 2024]',
                '{g:Caesarean is recommended} for all first primary or non-primary episodes in the third trimester, especially within {b:6 weeks} of expected delivery - neonatal transmission risk is {r:41%} for primary, {r:25%} for non-primary. [BASHH/RCOG 2024]',
                '{c:Type-specific HSV IgG} can reclassify the episode: antibodies matching the swab type confirm a recurrence, and elective caesarean is then not indicated. Paired samples with booking bloods help and results go to a virologist - {r:plan as primary} until proven otherwise. [BASHH/RCOG 2024]',
            ], more: [
                {"h": "DO NOT CALL EVERY FIRST LESION A PRIMARY INFECTION", "lines": ["Compare the lesion PCR type with type-specific IgG at diagnosis, with virology help and booking serum if available. Plan conservatively while recent acquisition remains possible. [BASHH/RCOG 2024]", "Record the expected interval between acquisition and delivery. Recent acquisition in the third trimester changes the birth plan and neonatal risk assessment. [BASHH/RCOG 2024]"]},
            ] },
            { k: 'route', title: 'RECURRENT HERPES', lines: [
                '{c:Reassure:} neonatal herpes risk is low even with lesions at delivery - {g:0-3%} for vaginal birth. [BASHH/RCOG 2024]',
                '{c:Most episodes:} saline bathing, topical lidocaine and paracetamol suffice; most resolve in {g:7-10 days} without antivirals. [BASHH/RCOG 2024]',
                '{c:Suppression for all:} recommend daily suppressive aciclovir {b:400 mg three times daily} or valaciclovir {b:500 mg twice daily} from {g:32 weeks} - whether or not recurrences occur - and from {b:22 weeks} if at high risk of preterm delivery. [BASHH/RCOG 2024]',
                '{c:Routine HSV-2 serologic screening} of pregnant women is {r:not} recommended. [BASHH/RCOG 2024]',
            ], more: [
                {"h": "PREPARE FOR RECURRENCE NEAR BIRTH", "lines": ["Explain that established recurrent genital HSV has a much lower transmission risk than a first primary episode near delivery. Use the documented episode classification in labour. [BASHH/RCOG 2024]", "Review adherence, overlaps with treatment courses and whether an earlier start is indicated when writing a suppressive plan. Discuss frequent breakthrough episodes with sexual health. [BASHH/RCOG 2024]"]},
            ] },
            { k: 'route', title: 'LESIONS AT THE ONSET OF LABOUR', lines: [
                '{c:Primary or non-primary episode:} recommend {g:caesarean} and expedite it within {b:4 hours} of membrane rupture - some benefit remains beyond that. If vaginal birth proceeds, give maternal intrapartum {b:IV aciclovir 5 mg/kg every 8 hours}; the separate neonatal regimen in this pathway is {b:IV aciclovir 20 mg/kg every 8 hours}, managed by the neonatal team. [BASHH/RCOG 2024]',
                '{c:Recurrent lesions:} offer {g:vaginal birth} ({g:0-3%} transmission); caesarean to reduce herpes transmission is {r:not recommended} - the mother decides, weighing surgical risks against the very low transmission risk. [BASHH/RCOG 2024]',
            ], more: [
                {"h": "HAND OVER THE BABY'S EXPOSURE SEPARATELY", "lines": ["With first-episode lesions in labour, record when membranes ruptured and discuss caesarean urgently. Benefit may remain beyond four hours. [BASHH/RCOG 2024]", "Alert neonatology about episode type, swab results, delivery route, duration of membrane rupture and maternal treatment. Neonatal testing and dosing are a separate pathway. [BASHH/RCOG 2024]"]},
            ] },
            { k: 'final', lines: ['Up to {b:15%} of "first" clinical episodes are actually recurrences - when in doubt in the third trimester, plan as primary and let type-specific serology correct it. A first episode up to {b:4 weeks after birth} means the baby is managed as highest risk. [BASHH/RCOG 2024]'] },
        ],
        trap: '{r:A first clinical episode is not always a primary infection.} Up to 15% are recurrences; type-specific HSV IgG separates them and can take a woman off the caesarean pathway. [BASHH/RCOG 2024]',
        flags: [
            'Primary episode within {b:6 weeks} of delivery: neonatal transmission risk {r:41%} - caesarean recommended. [BASHH/RCOG 2024]',
            'Suppression now starts at {b:32 weeks} for all, and at {b:22 weeks} if high preterm risk - earlier than the old 36-week rule. [BASHH/RCOG 2024]',
            'Disseminated HSV: {b:IV aciclovir 10 mg/kg} three times daily, started before results return. [BASHH/RCOG 2024]',
        ],
        walk: [
            { q: 'First clinical episode or known recurrence?', sub: 'Up to 15% of first clinical episodes are actually recurrences. [BASHH/RCOG 2024]', yes: 1, no: 2 },
            { q: 'Which trimester?', sub: 'Treat now: aciclovir 400 mg TDS or valaciclovir 500 mg BD, usually 5 days; do not wait for PCR. [BASHH/RCOG 2024]', yes: 3, no: 4 },
            { q: 'Recurrent lesions at the onset of labour?', sub: 'Neonatal herpes risk with recurrence is 0-3% for vaginal birth. [BASHH/RCOG 2024]', yes: 5, no: 6 },
            { end: 'First or second trimester primary: manage expectantly, anticipate vaginal birth; suppressive aciclovir 400 mg TDS (or valaciclovir 500 mg BD) from 32 weeks. [BASHH/RCOG 2024]', tone: 'green' },
            { q: 'Type-specific HSV IgG confirms a recurrence?', sub: 'Results can be slow; plan as primary until proven otherwise. [BASHH/RCOG 2024]', yes: 5, no: 7 },
            { end: 'Recurrent lesions in labour: offer vaginal birth (0-3% risk); caesarean is not recommended for transmission risk - the mother decides. [BASHH/RCOG 2024]', tone: 'green' },
            { end: 'Recurrent, not in labour: supportive care; suppressive aciclovir 400 mg TDS or valaciclovir 500 mg BD from 32 weeks; anticipate vaginal birth. [BASHH/RCOG 2024]', tone: 'green' },
            { q: 'Primary lesions at delivery or within 6 weeks of due date?', sub: 'Third trimester primary carries a 41% transmission risk (25% non-primary). [BASHH/RCOG 2024]', yes: 8, no: 9 },
            { end: 'Recommend caesarean, expedited within 4 hours of membrane rupture; If vaginal birth proceeds, give maternal IV aciclovir and alert the neonatal team to start the separate neonatal regimen. Swab lesions to guide neonatal care. [BASHH/RCOG 2024]', tone: 'red' },
            { end: 'Third trimester primary, not yet near delivery: treat, continue suppressive antivirals to delivery, and recommend caesarean. [BASHH/RCOG 2024]', tone: 'amber' },
        ],
        quiz: { q: 'A woman at 35 weeks develops first-episode genital herpes. What mode of birth is recommended?', opts: ['Vaginal birth with suppressive aciclovir', 'Caesarean section', 'Induction at 37 weeks', 'Vaginal birth after type-specific serology'], a: 1, why: 'Caesarean is recommended for first-episode genital herpes in the third trimester, particularly within 6 weeks of expected delivery - transmission risk is 41%. [BASHH/RCOG 2024]', ref: 'BASHH/RCOG 2024' },
        pearls: [
            '{c:Primary, 3rd trimester:} {g:caesarean} - risk {r:41%} (25% non-primary). [BASHH/RCOG 2024]',
            '{c:Recurrent:} {g:vaginal birth} anticipated; risk {g:0-3%}. [BASHH/RCOG 2024]',
            '{c:Suppression for all} from {g:32 weeks}: aciclovir {b:400 mg TDS} or valaciclovir {b:500 mg BD}; from {b:22 weeks} if high preterm risk. [BASHH/RCOG 2024]',
            '{c:Treat early:} do not wait for PCR. [BASHH/RCOG 2024]',
        ],
    },
    {
        id: 32, title: 'Chickenpox in pregnancy', sub: 'Check immunity after exposure, aciclovir for PEP and rash', cat: 'Infection', code: 'GTG 13', checked: '10 Dec 2026',
        src: 'RCOG GTG 13 (2015, updated 2024)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/chickenpox-in-pregnancy-green-top-guideline-no-13',
        blocks: [
            { k: 'trigger', text: 'Chickenpox or shingles contact in pregnancy, or a pregnant woman develops a chickenpox rash. Non-immune adults face pneumonia, hepatitis and encephalitis; the fetus faces fetal varicella syndrome.' },
            { k: 'step', chip: 'PREVENT', sub: 'BOOKING AND EXPOSURE', lines: [
                '{c:At booking:} ask about previous chickenpox or shingles or varicella vaccination. [GTG 13, updated 2024]',
                '{c:No history or known seronegative:} avoid contact with chickenpox and shingles, and report any exposure without delay. [GTG 13]',
                '{c:Significant exposure, uncertain or no history (or from a tropical or subtropical country):} test {b:VZV IgG}; at least {g:80%} will be immune and can be reassured. [GTG 13]',
            ], more: [
                {"h": "Establish the exposure and susceptibility separately", "lines": ["Ask about date, duration and proximity of contact. Household contact, face-to-face contact or at least 15 minutes in the same small room can be significant if the index case was infectious. [UKHSA PEP B2]", "A history of chickenpox or shingles or two documented vaccine doses generally means no testing or prophylaxis, unless immunosuppressed. If immunity is uncertain after significant exposure, arrange urgent serology; an available booking sample can be used. [UKHSA PEP B3, D2]"]},
            ] },
            { k: 'route', title: 'EXPOSED AND NOT IMMUNE (VZV IgG NEGATIVE)', lines: [
                '{c:Post-exposure prophylaxis, first choice:} oral {b:aciclovir} (or valaciclovir) from {g:day 7 to 14} after exposure. [GTG 13 + UKHSA, updated 2024]',
                '{c:Oral antivirals contraindicated:} discuss urgently with virology or UKHSA. The former UK IM VZIG product is no longer available; consider normal IVIG after antibody assessment under current UKHSA guidance. [UKHSA PEP C3, D2]',
                '{c:Infection control:} agree the exposure precautions and monitoring period with the local infection prevention team. Report any rash immediately even if prophylaxis was taken. [GTG 13, UKHSA PEP]',
                '{c:Further exposure:} reassess; if there was no symptomatic infection, repeat VZV antibody testing on a fresh sample and prescribe a second antiviral course from day 7 of the new exposure if indicated. [UKHSA PEP D2]',
                '{c:Postpartum:} offer varicella vaccination to seronegative women; safe while breastfeeding. [GTG 13]',
            ], more: [
                {"h": "Confirm the date before planning PEP", "lines": ["For a household exposure, count from rash onset in the index case; for repeated non-household exposure use first contact, or the contact date if there was only one. If presenting after day 7, UKHSA allows starting the course up to day 14 when needed. [UKHSA PEP D2]", "After another exposure, reassess rather than assuming a completed antiviral course still protects. Ask her to report a new rash promptly even if PEP was given. [UKHSA PEP D2; GTG 13 section 4]"]},
            ] },
            { k: 'route', title: 'SHE DEVELOPS CHICKENPOX', lines: [
                '{c:Isolate:} keep away from other pregnant women and neonates until lesions crust, usually about {g:5 days} after the rash onset; notify early if a rash develops. [GTG 13]',
                '{c:Oral aciclovir} if she presents within {b:24 hours} of rash onset and is {b:20+0} weeks or beyond; consider it before 20 weeks too. [GTG 13]',
                '{c:Severe chickenpox:} {b:IV aciclovir}. {r:VZIG has no benefit once the rash has developed.} [GTG 13]',
                '{c:Respiratory symptoms or any deterioration:} immediate hospital referral; high-risk women (smokers, chronic lung disease, immunosuppressed, later gestation) warrant hospital assessment by an MDT including obstetrics, virology and neonatology, nursed in isolation. [GTG 13]',
            ], more: [
                {"h": "Recognise severe disease", "lines": ["Breathing symptoms, neurological symptoms, bleeding or a haemorrhagic rash, or a dense rash with mucosal involvement can indicate severe disease; arrange urgent hospital assessment. [GTG 13 section 5.3]", "Arrange assessment away from susceptible pregnant people and newborns. Consider hospital assessment for high-risk patients even before complications develop. [GTG 13 section 5.3]"]},
            ] },
            { k: 'route', title: 'RISKS TO THE BABY', lines: [
                '{c:First 28 weeks:} small risk of {b:fetal varicella syndrome} - refer to fetal medicine at {g:16-20 weeks} or 5 weeks after infection for detailed ultrasound; amniocentesis only after lesions have healed. [GTG 13]',
                '{c:Last 4 weeks:} significant risk of neonatal varicella; avoid a planned birth for at least {b:7 days} after rash onset when continuing is safe, to allow antibody transfer. [GTG 13]',
                '{c:Every birth:} inform the neonatologist; encourage breastfeeding if she is well enough. [GTG 13]',
                '{c:Shingles in pregnancy:} no fetal risk from reactivation - no specific fetal intervention needed. [GTG 13]',
            ], more: [
                {"h": "Separate fetal testing from neonatal prophylaxis", "lines": ["Counsel that a positive amniotic-fluid PCR does not reliably predict fetal damage. If considering amniocentesis with fetal medicine, discuss benefit and limitations and wait until maternal lesions heal. [GTG 13 section 6.2]", "Maternal chickenpox from seven days before to seven days after birth requires prompt neonatal review. UKHSA Group 1 guidance combines antiviral prophylaxis with IV varicella immunoglobulin or IVIG; see the neonatal pathway. [UKHSA PEP D3]"]},
            ] },
            { k: 'final', lines: ['First-trimester chickenpox does not appear to raise the risk of miscarriage - reassure. [GTG 13]'] },
        ],
        trap: '{r:A new rash needs treatment assessment, not a PEP regimen.} Oral antivirals are first choice for PEP; if they cannot be used, check the current UKHSA immunoglobulin pathway. [GTG 13, UKHSA PEP]',
        flags: [
            'Respiratory symptoms in a pregnant woman with chickenpox: {r:immediate hospital referral} - varicella pneumonia is the killer. [GTG 13]',
            'Smokers, chronic lung disease, immunosuppression, steroids: higher risk of severe disease - lower threshold for hospital assessment. [GTG 13]',
            'Rash near term: neonatal varicella risk; delay planned birth {b:7 days} if safe and inform the neonatologist. [GTG 13]',
        ],
        walk: [
            { q: 'Exposure only, or has a rash developed?', sub: 'Significant contact: household, or face-to-face contact. [GTG 13]', yes: 1, no: 2 },
            { q: 'Is she immune?', sub: 'Definite past chickenpox or shingles, or two vaccine doses: immune. Doubt or no history: test VZV IgG. [GTG 13]', yes: 3, no: 4 },
            { q: 'How severe, and what gestation?', sub: 'Isolate from pregnant women and neonates until lesions crust, about 5 days. [GTG 13]', yes: 5, no: 6 },
            { end: 'Reassure: no prophylaxis needed. [GTG 13]', tone: 'green' },
            { end: 'PEP first choice: oral aciclovir (or valaciclovir) day 7 to 14 after exposure; If oral antivirals are contraindicated, urgently discuss antibody assessment and the IVIG pathway with virology or UKHSA. [UKHSA PEP C3, D2]', tone: 'blue' },
            { end: 'Severe chickenpox or respiratory symptoms: IV aciclovir, immediate hospital referral, MDT care in isolation. [GTG 13]', tone: 'red' },
            { q: '20+0 weeks or beyond, and within 24 hours of rash onset?', sub: 'Aciclovir is not licensed in pregnancy but can be prescribed in her best interest. [GTG 13]', yes: 7, no: 8 },
            { end: 'Oral aciclovir. Refer to fetal medicine at 16-20 weeks or 5 weeks after infection; if in the last 4 weeks, delay planned birth 7 days after rash onset when safe and inform the neonatologist. [GTG 13]', tone: 'amber' },
            { end: 'Symptomatic care and hygiene; consider aciclovir before 20 weeks. Fetal medicine referral if infection in the first 28 weeks. VZIG has no benefit once the rash is out. [GTG 13]', tone: 'teal' },
        ],
        quiz: { q: 'A seronegative woman at 24 weeks had a significant chickenpox exposure 3 days ago. What is the recommended first-choice post-exposure prophylaxis?', opts: ['VZIG immediately', 'Oral aciclovir from day 7 to 14 after exposure', 'Varicella vaccination now', 'Reassurance only'], a: 1, why: 'Oral aciclovir or valaciclovir is the first-choice PEP. If oral antivirals are contraindicated, consult the current UKHSA immunoglobulin pathway. [GTG 13; UKHSA PEP D2]', ref: 'RCOG GTG 13' },
        pearls: [
            '{c:Exposed + non-immune:} {b:aciclovir day 7-14} first; seek specialist advice if oral antivirals are contraindicated. [UKHSA PEP D2]',
            '{c:Rash at 20+ weeks:} oral aciclovir within {b:24 h} of onset. [GTG 13]',
            '{c:Under 28 weeks:} fetal varicella syndrome risk - fetal medicine referral. [GTG 13]',
            '{c:Last 4 weeks:} neonatal varicella - delay planned birth {b:7 days} if safe. [GTG 13]',
        ],
    },

    {
        id: 33, title: 'Group B strep (GBS) in labour', sub: 'Who needs intrapartum antibiotics - UK risk-based approach', cat: 'Infection', code: 'GTG 36', checked: '10 Dec 2026',
        src: 'RCOG GTG 36 (2017, reviewed 2022)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/prevention-of-early-onset-group-b-streptococcal-disease-green-top-guideline-no-36',
        blocks: [
            { k: 'trigger', text: 'GBS is the leading cause of severe early-onset neonatal infection. The UK uses a risk-factor-based approach: there is no universal bacteriological screening in pregnancy.' },
            { k: 'step', chip: 'ASSESS', sub: 'RISK-BASED, NO SCREENING', lines: [
                '{c:Routine screening:} not recommended - a maternal request for testing is not an indication either; give every woman the RCOG and GBSS information leaflet. [GTG 36]',
                '{c:Previous baby with GBS disease} (early- or late-onset): offer IAP {g:regardless of current carrier status}. [GTG 36]',
                '{c:GBS found this pregnancy} (bacteriuria, incidental swab or intentional testing): offer IAP in labour. [GTG 36]',
                '{c:Confirmed preterm labour:} offer IAP. [GTG 36]',
            ], more: [
                {"h": "Plan access to IV antibiotics before labour", "lines": ["If intrapartum antibiotics are likely to be needed, discuss where an IV infusion can be given promptly. Some home or midwifery-led settings cannot provide it. [RCOG GBS patient guidance]", "Antibiotics in labour lower early-onset risk; they do not prevent late-onset GBS. Teach families what changes in breathing, feeding or responsiveness need urgent review. [RCOG GBS patient guidance]"]},
            ] },
            { k: 'route', title: 'PREVIOUS PREGNANCY GBS-POSITIVE, BABY UNAFFECTED', lines: [
                '{c:Likelihood of carriage this pregnancy:} about {b:50%}. [GTG 36]',
                '{c:Options:} discuss IAP directly, or test at {b:35-37 weeks} ({g:32-34 weeks for twins}, 3-5 weeks before expected delivery) and give IAP if still positive. [GTG 36]',
                '{c:Swab technique:} lower vaginal plus anorectal, non-nutrient transport medium, enriched culture, request marked "for GBS". [GTG 36]',
            ], more: [
                {"h": "Make the previous history specific", "lines": ["Previous carriage with an unaffected baby is different from a previous infant with invasive GBS. In the former, current-pregnancy testing can guide the choice; in the latter, offer intrapartum prophylaxis regardless of current carriage. [GTG 36; RCOG GBS patient guidance]", "Under NICE NG195, for the previous-carriage exception, use a negative current rectovaginal enrichment culture or PCR from 35–37 weeks or 3–5 weeks before expected delivery. [NG195 1.6.1]"]},
            ] },
            { k: 'route', title: 'GBS THIS PREGNANCY', lines: [
                '{c:Bacteriuria} (growth over {b:10^5} cfu/ml): treat at diagnosis {b:and} give IAP in labour. [GTG 36]',
                '{c:Vaginal or rectal carriage:} {r:no antenatal treatment} - it does not eradicate carriage; intrapartum prophylaxis is what protects the baby. [GTG 36]',
            ], more: [
                {"h": "Explain why timing differs by finding", "lines": ["Urinary infection needs treatment when diagnosed; intrapartum prophylaxis is a separate step for early-onset neonatal prevention. [GTG 36; RCOG GBS patient guidance]", "A positive vaginal or rectal swab without infection is carriage, for which antenatal antibiotics do not reduce early-onset GBS risk. Explain the plan for labour instead. [GTG 36; RCOG GBS patient guidance]"]},
            ] },
            { k: 'route', title: 'RUPTURE OF MEMBRANES AT TERM', lines: [
                '{c:Known carrier:} offer immediate IAP and induce labour as soon as reasonably possible. [GTG 36]',
                '{c:Status negative or unknown:} induce immediately or manage expectantly up to {b:24 hours}, then induce. [GTG 36]',
            ], more: [
                {"h": "Know when the expectant option does not apply", "lines": ["With term PROM and current-pregnancy GBS positivity or a previous baby with GBS infection, offer immediate induction. If caesarean was already planned, offer caesarean birth instead. [NG235 1.7.11]", "Distinguish GBS prophylaxis from routine caesarean surgical prophylaxis: no GBS-specific antibiotics are needed for planned caesarean if there is no labour and membranes are intact. [GTG 36; RCOG GBS patient guidance]"]},
            ] },
            { k: 'route', title: 'PRETERM', lines: [
                '{c:Confirmed preterm labour or induced:} give IAP; do not test for carriage. [GTG 36]',
                '{c:Below 34+0 with colonisation:} prematurity risks outweigh infection risks; beyond {b:34+0} in known carriers, IAP may help to expedite. [GTG 36]',
            ], more: [
                {"h": "Distinguish preterm labour from preterm PROM", "lines": ["In confirmed preterm labour give intrapartum antibiotics without waiting for a screening result. If membranes rupture preterm without labour, use the PPROM pathway rather than assuming the same timing of antibiotics or birth. [GTG 36; NICE NG195 1.6.1 and NG25]", "For prolonged PPROM between 34 and 37 weeks with current-pregnancy GBS colonisation, bacteriuria or infection, NICE recommends offering immediate birth. [NG195 1.7.1]"]},
            ] },
            { k: 'step', chip: 'TREAT', sub: 'IAP REGIMEN', lines: [
                '{c:First line:} IV {b:benzylpenicillin 3 g} as soon as possible after labour starts, then {b:1.5 g 4-hourly} until delivery. [GTG 36]',
                '{c:Penicillin allergy, not severe:} cephalosporin (e.g. cefuroxime 1.5 g then 750 mg 8-hourly); {c:severe allergy:} {b:vancomycin}. [GTG 36]',
                '{c:Pyrexia in labour} ({r:38C or more}): broad-spectrum antibiotics covering GBS per local sensitivities (e.g. IV amoxicillin 2 g 6-hourly; cefuroxime if non-anaphylactic penicillin allergy). [GTG 36]',
                '{c:Declines IAP:} observe the baby very closely for {b:12 hours} and discourage very early discharge. [GTG 36]',
            ], more: [
                {"h": "Handover to the neonatal team", "lines": ["Record the antibiotic, timing and neonatal risk factors at handover. If prophylaxis is incomplete, use the neonatal early-onset risk assessment for clinical signs or other risk factors. [RCOG GBS patient guidance; NG195 1.10.3]", "If maternal chorioamnionitis is suspected, use the guideline treatment table rather than a GBS prophylaxis-only regimen. [NG195 1.6.2 table 1, 1.6.4]"]},
            ] },
            { k: 'final', lines: ['{c:Not needed:} no GBS-specific prophylaxis for a planned caesarean with intact membranes and no labour; induction method and membrane sweeps are unaffected by carriage; water birth is fine with IAP; near-patient PCR testing at labour onset is not recommended. [GTG 36]'] },
        ],
        trap: '{r:Antenatal antibiotics do not eradicate vaginal or rectal GBS carriage} - the exception is bacteriuria, which is treated at diagnosis. Only intrapartum prophylaxis protects the baby. [GTG 36]',
        flags: [
            'Pyrexia {r:38C or more} in labour: broad-spectrum IV antibiotics covering GBS, whatever her carrier status. [GTG 36]',
            'Preterm labour: give IAP once labour is confirmed - do not wait for tests. [GTG 36]',
        ],
        walk: [
            { q: 'Did a previous baby have GBS disease?', sub: 'Early- or late-onset - offer IAP regardless of her current carrier status. [GTG 36]', yes: 3, no: 1 },
            { q: 'GBS bacteriuria or a positive test this pregnancy?', sub: 'Incidental or intentional finding. [GTG 36]', yes: 4, no: 2 },
            { q: 'Confirmed preterm labour?', sub: 'Do not test for carriage in preterm ROM - treat once labour is confirmed or induced. [GTG 36]', yes: 5, no: 6 },
            { end: 'Offer IAP: benzylpenicillin 3 g IV as soon as labour starts, then 1.5 g 4-hourly until delivery. [GTG 36]', tone: 'blue' },
            { end: 'Treat bacteriuria now AND offer IAP in labour. Vaginal or rectal carriage alone: no antenatal treatment. [GTG 36]', tone: 'blue' },
            { end: 'Give IAP once labour is confirmed. Below 34+0 with colonisation, prematurity risks outweigh infection risks. [GTG 36]', tone: 'amber' },
            { q: 'GBS-positive in a previous pregnancy, baby unaffected?', sub: 'About 50% likelihood of carriage this time. [GTG 36]', yes: 7, no: 8 },
            { end: 'Discuss IAP directly, or test at 35-37 weeks (32-34 for twins) and give IAP if still positive. [GTG 36]', tone: 'teal' },
            { end: 'No IAP for GBS. Term ROM with unknown status: induce now or expectant up to 24 h. Pyrexia 38C or more: broad-spectrum antibiotics. [GTG 36]', tone: 'green' },
        ],
        quiz: { q: 'A woman whose previous baby had early-onset GBS disease declines testing this pregnancy. What should she be offered in labour?', opts: ['No prophylaxis without a positive test', 'Intrapartum antibiotics regardless of carrier status', 'Oral amoxicillin from 36 weeks', 'Planned caesarean'], a: 1, why: 'A previous affected baby is an indication to offer IAP regardless of current carrier status; only IV intrapartum antibiotics protect the baby. [GTG 36]', ref: 'RCOG GTG 36' },
        pearls: [
            '{c:Offer IAP:} previous affected baby, GBS bacteriuria or a positive test this pregnancy, confirmed preterm labour. [GTG 36]',
            '{c:Regimen:} benzylpenicillin {b:3 g} then {b:1.5 g 4-hourly} IV until delivery. [GTG 36]',
            '{c:No antenatal treatment} for carriage; no universal screening. [GTG 36]',
            '{c:Term ROM, status unknown:} induce or expectant up to {b:24 h}. [GTG 36]',
        ],
    },
    {
        id: 34, title: 'Caesarean birth', sub: 'Indications, urgency categories, technique and recovery', cat: 'Intrapartum and emergencies', code: 'NG192', checked: '10 Dec 2026',
        src: 'NICE NG192 (2021, updated 2025)', href: 'https://www.nice.org.uk/guidance/ng192',
        blocks: [
            { k: 'trigger', text: 'About 25-30% of women give birth by caesarean. Plan it well, classify urgency honestly, and make recovery fast.' },
            { k: 'step', chip: 'DECIDE', sub: 'PLANNING MODE OF BIRTH', lines: [
                '{c:Everyone:} discuss mode of birth early in pregnancy; around {b:25-30%} have a caesarean. [NG192 1.1.2]',
                '{c:Do not use} pelvimetry, maternal shoe size, height or estimated fetal size to decide mode of birth. [NG192 1.2.14, 1.2.15]',
                '{c:BMI over 50 alone:} not an indication for planned caesarean. [NG192 1.2.22]',
                '{c:Placenta praevia} (minor or major): offer caesarean; praevia or low-lying placenta with a uterine scar: colour Doppler for accreta, MRI to complement, plan in a specialist centre. [NG192 1.2.6, 1.2.7, 1.2.9, 1.2.12]',
                '{c:Breech after 36+0:} offer external cephalic version unless contraindicated; scan as late as possible before a planned caesarean for breech. [NG192 1.2.1, 1.2.2]',
            ], more: [
                {"h": "Suspected placenta accreta spectrum", "lines": ["If placenta praevia or a low-lying placenta is found at the 20-week scan in someone with a uterine scar, arrange expert greyscale ultrasound with colour Doppler at around {g:28 weeks}, no later than {g:29 weeks}. [NG192 1.2.7]", "Refer suspected accreta to a specialist centre. MRI can help map invasion for surgical planning, particularly with a posterior placenta, rather than serving as a routine confirmatory test. [NG192 1.2.8, 1.2.9 and rationale]"]},
            ] },
            { k: 'route', title: 'MATERNAL REQUEST, NO MEDICAL INDICATION', lines: [
                '{c:First:} explore the reasons, give balanced information, discuss alternatives, offer senior review. [NG192 1.2.26]',
                '{c:Tokophobia or severe anxiety:} offer perinatal mental health support. [NG192 1.2.28]',
                '{c:Still requests after informed discussion:} {g:support her choice}, within her own obstetric unit. [NG192 1.2.30, 1.2.31]',
            ], more: [
                {"h": "Support and document the decision", "lines": ["Record the discussion, comparative benefits and risks, the decision and what mattered to the woman, including if she declines a caesarean that has been offered. [NG192 1.2.23–1.2.27]", "For severe anxiety or tokophobia, arrange for the perinatal mental health professional to be able to visit the planned place of birth with her antenatally. [NG192 1.2.28, 1.2.29]"]},
            ] },
            { k: 'route', title: 'MATERNAL INFECTIONS AND MODE OF BIRTH', lines: [
                '{c:Hepatitis B or hepatitis C alone:} do not offer planned caesarean. [NG192 1.2.17, 1.2.18]',
                '{c:Hepatitis C with HIV co-infection:} offer planned caesarean. [NG192 1.2.19]',
                '{c:Primary genital HSV in the third trimester:} offer planned caesarean; not routinely for recurrent HSV. [NG192 1.2.20, 1.2.21]',
            ], more: [
                {"h": "Separate infection indications from theatre precautions", "lines": ["For known HIV, use the specialist pregnancy HIV pathway to plan mode of birth; do not extrapolate the hepatitis B or C monoinfection recommendations. [NG192 section 1.2, Mother-to-child transmission of maternal infections]", "For known HIV and caesarean, wear double gloves and follow standard safe surgical practice to reduce occupational transmission risk. [NG192 1.4.26, 1.4.27]"]},
            ] },
            { k: 'step', chip: 'TIME', sub: 'URGENCY CATEGORIES', lines: [
                '{c:Planned caesarean:} not routinely before {b:39 weeks} - respiratory morbidity. [NG192 1.4.1]',
                '{c:Category 1, immediate threat to life:} as soon as possible, in most situations within {r:30 minutes}. [NG192 1.4.2, 1.4.3]',
                '{c:Category 2, compromise not immediately life-threatening:} in most situations within {r:75 minutes}. [NG192 1.4.4]',
                '{c:Category 3} early birth without compromise; {c:category 4} timed to suit. Rapid birth can be harmful in some circumstances. [NG192 1.4.2]',
                '{c:APH, abruption or praevia:} deliver in a unit with on-site blood transfusion. [NG192 1.4.8]',
            ], more: [
                {"h": "Communicate urgency and prepare selectively", "lines": ["Document the urgency category so theatre, anaesthetics and neonatal staff work to the same priority. Examples of category 1 include suspected uterine rupture, major abruption, cord prolapse or persistent fetal bradycardia. [NG192 1.4.2]", "Routine preoperative tests are FBC, blood group and antibody screen with serum saved. Crossmatch, clotting tests and repeat placental localisation ultrasound are not routine; known or suspected accreta requires specific blood-product planning. [NG192 1.4.6–1.4.8, 1.2.12]"]},
            ] },
            { k: 'step', chip: 'OPERATE', sub: 'ANAESTHESIA AND TECHNIQUE', lines: [
                '{c:Anaesthesia:} regional in preference to general, including placenta praevia; induce in theatre; left lateral tilt up to 15 degrees. [NG192 1.4.11, 1.4.12, 1.4.13]',
                '{c:Spinal:} prophylactic {b:phenylephrine} infusion from just after the spinal; ephedrine boluses for hypotension; IV crystalloid co-loading. [NG192 1.4.14, 1.4.15, 1.4.16]',
                '{c:Before:} antacids plus an H2 blocker or PPI, and antiemetics; indwelling catheter with regional anaesthesia. [NG192 1.4.18, 1.4.9]',
                '{c:Technique:} alcohol-based chlorhexidine skin prep; aqueous povidone-iodine vaginal prep if membranes ruptured; low transverse straight skin incision, layers opened bluntly. [NG192 1.4.24, 1.4.25, 1.4.28]',
            ], more: [
                {"h": "Reduce infection and select closure deliberately", "lines": ["Give prophylactic antibiotics before skin incision; choose cover for endometritis, urinary tract and wound infections. Do not use co-amoxiclav for this pre-incision prophylaxis. [NG192 1.4.43–1.4.45]", "For routine placental removal use controlled cord traction, not manual removal, to reduce endometritis. Repair the uterus intraperitoneally; choose single- or double-layer uterine closure by clinical circumstances. [NG192 1.4.34–1.4.36]"]},
            ] },
            { k: 'step', chip: 'RECOVER', sub: 'ANALGESIA AND AFTERCARE', lines: [
                '{c:Neuraxial:} intrathecal {b:diamorphine up to 300 micrograms} (epidural up to 3 mg); if unavailable, preservative-free morphine 100 micrograms plus fentanyl 15 micrograms. [NG192 1.6.11, 1.6.12]',
                '{c:Regular} paracetamol plus an NSAID; add dihydrocodeine if needed. {r:No codeine or co-codamol when breastfeeding} - warn about over-the-counter codeine. [NG192 1.6.19, 1.6.20, 1.6.21, 1.6.27]',
                '{c:Catheter:} remove once mobile after regional anaesthesia, no sooner than {b:12 hours} after the last top-up; eat and drink normally if well. [NG192 1.6.28, 1.6.29]',
                '{c:Recovering well, afebrile, uncomplicated:} offer discharge after {g:24 hours} with home follow-up. [NG192 1.6.32]',
                '{c:BMI 35 or more:} consider negative pressure wound therapy. [NG192 1.7.2]',
            ], more: [
                {"h": "Early observations and newborn support", "lines": ["After general anaesthesia provide continuous 1:1 observation by someone with airway skills until airway control, haemodynamic stability and communication are restored, then observations every 30 minutes for 2 hours. Review medically and increase monitoring if unstable or otherwise high risk. [NG192 1.6.2, 1.6.3]", "After spinal or epidural anaesthesia maintain continuous 1:1 observation until haemodynamically stable. Provide early skin-to-skin and help start breastfeeding as soon as possible if she wishes. [NG192 1.6.4, 1.5.3, 1.5.4]"]},
            ] },
            { k: 'final', lines: ['After caesarean she is not at increased risk of depression, post-traumatic stress, dyspareunia, faecal incontinence or breastfeeding difficulties; after an unplanned caesarean, offer the chance to discuss why it happened; driving, lifting, exercise and sex can resume when she feels recovered. [NG192 1.7.8]'] },
        ],
        trap: '{r:A maternal request is itself enough after informed discussion.} Explore the reasons, offer support including perinatal mental health for tokophobia - and if she still requests a caesarean, support her choice and provide it in her own unit. [NG192 1.2.26-1.2.31]',
        flags: [
            'Category 1: as fast as possible, in most situations {r:30 minutes} from decision - but rapid birth can be harmful in some circumstances; communicate the category, not just "crash". [NG192 1.4.2, 1.4.3]',
            'Cough, breathlessness or a painful swollen calf after caesarean: think {r:thromboembolism}. [NG192 1.7.7]',
            'Urinary symptoms after caesarean: UTI, stress incontinence (about 4%), urinary tract injury (about 1 in 1,000) or retention. [NG192 1.7.5]',
        ],
        walk: [
            { q: 'Is there an obstetric indication for caesarean?', sub: 'Placenta praevia, accreta spectrum, breech when ECV is not an option, primary third-trimester HSV, hepatitis C with HIV. [NG192 1.2.6, 1.2.19, 1.2.20]', yes: 3, no: 1 },
            { q: 'She requests a caesarean without medical indication?', sub: 'Explore reasons, balanced information, alternatives, senior review; perinatal mental health support for tokophobia. [NG192 1.2.26, 1.2.28]', yes: 4, no: 2 },
            { q: 'In labour: slow progress or fetal concern?', sub: 'Continuous support and a partogram with a 4-hour action line reduce the chance of caesarean. [NG192 1.3.1, 1.3.2]', yes: 5, no: 6 },
            { end: 'Plan: not routinely before 39 weeks; regional anaesthesia preferred; involve a consultant obstetrician in the decision. [NG192 1.4.1, 1.4.11, 1.3.3]', tone: 'blue' },
            { end: 'If she still requests after informed discussion: support her choice and provide the caesarean in her own obstetric unit. [NG192 1.2.30, 1.2.31]', tone: 'teal' },
            { end: 'Classify urgency: category 1 (immediate threat to life) within 30 min; category 2 (compromise) within 75 min in most situations. [NG192 1.4.2, 1.4.3, 1.4.4]', tone: 'red' },
            { end: 'Continue routine intrapartum care. [NG192]', tone: 'green' },
        ],
        quiz: { q: 'A healthy nullip at 39+2 requests a caesarean after counselling, with no medical indication. She still wants it after senior review. What does NICE say?', opts: ['Decline - no medical indication', 'Refer her to another unit', 'Support her choice and provide it in her own unit', 'Offer only if she pays privately'], a: 2, why: 'After informed discussion and offers of support, a persistent maternal request is supported and the caesarean is provided within her own obstetric unit. [NG192 1.2.30, 1.2.31]', ref: 'NICE NG192' },
        pearls: [
            '{c:Urgency:} category 1 within {b:30 min}, category 2 within {b:75 min} in most situations. [NG192 1.4.3, 1.4.4]',
            '{c:Planned:} not routinely before {b:39 weeks}. [NG192 1.4.1]',
            '{c:Analgesia:} intrathecal diamorphine; {r:no codeine if breastfeeding}. [NG192 1.6.11, 1.6.20]',
            '{c:Recovery:} catheter out once mobile (12 h after last top-up); home after {g:24 h} if well. [NG192 1.6.29, 1.6.32]',
        ],
    },
    {
        id: 35, title: 'Antenatal corticosteroids', sub: 'Who to treat, when, and with what - before preterm birth', cat: 'Antenatal', code: 'GTG 74', checked: '10 Dec 2026',
        src: 'RCOG GTG 74 (2022, reviewed 2025)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/antenatal-corticosteroids-to-reduce-neonatal-morbidity-and-mortality-green-top-guideline-no-74',
        blocks: [
            { k: 'trigger', text: 'A course within the 7 days before preterm birth cuts perinatal death, neonatal death and respiratory distress syndrome. Give it fast - and never delay an indicated birth to finish the course.' },
            { k: 'step', chip: 'OFFER', sub: '24+0 TO 34+6 WEEKS', lines: [
                '{c:Offer} when imminent preterm birth is anticipated: established preterm labour, PPROM, or planned preterm birth. [GTG 74, A]',
                '{c:Benefit:} perinatal death RR {b:0.85}, neonatal death RR {b:0.78}, RDS RR {b:0.71}; probably less intraventricular haemorrhage and developmental delay. [GTG 74, A]',
                '{c:Timing:} greatest benefit when the first dose is within {b:48 hours} before birth - but give steroids even if birth is expected within 24 hours. [GTG 74, D]',
                '{c:PPROM:} offer steroids - they reduce neonatal death, and multiple courses were not linked to more neonatal sepsis or chorioamnionitis. [GTG 74, A]',
            ], more: [
                {"h": "USE A REALISTIC BIRTH WINDOW", "lines": ["Target a course to actual risk of preterm birth, including P-PROM or a planned early birth. GTG 74 offers at 24+0–34+6 for imminent birth; NICE offers at 24+0–33+6 and considers at 34+0–35+6. [GTG 74; NG25 1.9.2–3]", "At 22+0–23+6, discuss the individual circumstances with the woman and multidisciplinary team. If otherwise indicated, give the first dose even when birth is expected within 24 hours; do not delay necessary birth. [NG25 1.9.1; GTG 74]"]},
            ] },
            { k: 'route', title: 'LATE PRETERM, 35+0 TO 36+6', lines: [
                '{c:Weigh risks and benefits:} less respiratory support in the first 72 hours (11.6% vs 14.4%) but {r:more neonatal hypoglycaemia} (24% vs 15%). [GTG 74, D]',
            ], more: [
                {"h": "EXPLAIN THE LATE-PRETERM TRADE-OFF", "lines": ["Explain the possible reduction in short-term breathing support and the greater chance of neonatal hypoglycaemia. Do not promise the same benefit as at earlier gestations. [GTG 74]", "Check the actual likelihood of birth and discuss glucose monitoring with the neonatal team if steroids are given. NICE's consider range ends at 35+6. [GTG 74; NG25 1.9.3]"]},
            ] },
            { k: 'route', title: 'PLANNED CAESAREAN, 37+0 TO 38+6', lines: [
                '{c:Planned caesarean:} not routinely before {b:39+0}. [NICE]',
                '{c:If earlier:} informed discussion - steroids probably reduce NNU admission for respiratory morbidity ({g:5.1% to 2.3%}), the effect on RDS and TTN is uncertain, and there are potential harms (neonatal hypoglycaemia, possible developmental delay). [GTG 74, B]',
            ], more: [
                {"h": "DECIDE WHY BIRTH IS EARLY FIRST", "lines": ["If there is no clinical reason to deliver early, follow the usual 39-week timing rather than giving steroids to compensate for an earlier date. [GTG 74; NG192]", "If a caesarean is needed at 37+0–38+6, discuss possible fewer respiratory admissions, uncertain effect on specific breathing problems and potential harms including low newborn glucose. [GTG 74]"]},
            ] },
            { k: 'step', chip: 'DOSE', sub: 'REGIMEN', lines: [
                '{c:UK first line:} {b:dexamethasone} phosphate 24 mg IM in total - either {b:12 mg x2} 24 hours apart or {b:6 mg x4} 12 hours apart; dexamethasone beat betamethasone for intraventricular haemorrhage in subgroup analysis. [GTG 74, B]',
                '{c:Alternative:} betamethasone sodium phosphate and acetate mix 12 mg IM x2, 24 hours apart; the UK betamethasone phosphate formulation has different pharmacokinetics and little trial evidence. [GTG 74, B and GPP]',
                '{c:Single repeat course (NICE):} consider only below {b:34+0} if the first course was more than {b:7 days} ago and birth risk is very high in the next {b:48 hours}. Consider possible effects on fetal growth below 30+0 or with suspected growth restriction. Maximum two courses. [NG25 1.9.4–5]',
            ], more: [
                {"h": "CHECK THE RECORD BEFORE REPEATING", "lines": ["Record the time and drug for each dose, including when care transfers. A possible benefit from a first partial course does not justify delaying indicated birth. [GTG 74]", "For a repeat course, verify prior dates, gestation and likelihood of birth within 48 hours. Below 30+0 or with suspected growth restriction, consider the possible effect on fetal growth. [NG25 1.9.4–5]"]},
            ] },
            { k: 'route', title: 'SPECIAL GROUPS', lines: [
                '{c:Twins and triplets:} offer {b:targeted} steroids for anticipated early birth, as for singletons - not routine untargeted single or repeat courses. [GTG 74, D; NG137]',
                '{c:Diabetes:} not an absolute contraindication - give additional insulin by an agreed protocol with close monitoring; maternal glucose can stay raised for up to {b:5 days}. [GTG 74, D]',
                '{c:Term caesarean with diabetes:} steroids increase neonatal hypoglycaemia. [GTG 74, C]',
            ], more: [
                {"h": "PLAN FOR MATERNAL AND NEWBORN GLUCOSE", "lines": ["Agree monitoring and any insulin adjustment with the diabetes team. Tell the woman who will review high readings after the course or after transfer. [GTG 74; NG25 1.9.7]", "Keep use targeted in twins and triplets. Anticipated early birth, rather than multiple pregnancy alone, is the reason to offer a course. [GTG 74]"]},
            ] },
            { k: 'final', lines: ['Steroids help the baby, not the mother - no direct maternal benefit was shown. Give the first dose as soon as preterm birth is anticipated and complete the course on schedule. [GTG 74]'] },
        ],
        trap: '{r:Never delay an indicated birth to complete a steroid course.} Benefit is greatest when the first dose is within 48 hours before birth, but partial benefit beats none - give what you can, when you can. [GTG 74, D and GPP]',
        flags: [
            'Diabetic mother: expect raised glucose for up to {b:5 days} after steroids - extra insulin by protocol with close monitoring. [GTG 74, D]',
            'Late preterm (35+0 to 36+6): benefit shrinks and neonatal hypoglycaemia rises - decide case by case. [GTG 74, D]',
        ],
        walk: [
            { q: 'Is preterm birth imminent between 24+0 and 34+6?', sub: 'Established preterm labour, PPROM or planned preterm birth. [GTG 74, A]', yes: 3, no: 1 },
            { q: 'Late preterm, 35+0 to 36+6?', sub: 'Balance: less respiratory support versus more neonatal hypoglycaemia. [GTG 74, D]', yes: 4, no: 2 },
            { q: 'Planned caesarean at 37+0 to 38+6?', sub: 'Planned caesarean should not routinely be before 39+0. [NICE]', yes: 5, no: 7 },
            { end: 'Give dexamethasone 12 mg IM x2, 24 h apart (or 6 mg x4, 12 h apart). Do not delay an indicated birth to complete the course. [GTG 74, B and GPP]', tone: 'blue' },
            { end: 'Individual decision with the parents. Diabetes: extra insulin by protocol, monitoring up to 5 days. [GTG 74, D]', tone: 'amber' },
            { end: 'Informed discussion: probably fewer NNU admissions for respiratory morbidity, uncertain effect on RDS and TTN, possible harms. [GTG 74, B]', tone: 'teal' },
            { end: 'No routine course in this pathway. If already treated, review the single repeat-course criteria in the dose panel. [NG25 1.9.4–5; GTG 74]', tone: 'green' },
            { q: '22+0 to 23+6 with suspected or established preterm labour, planned preterm birth or P-PROM?', sub: 'Start the multidisciplinary periviability discussion. [NG25 1.9.1]', yes: 8, no: 6 },
            { end: 'Discuss steroids in the individual circumstances with the woman and the multidisciplinary team. [NG25 1.9.1]', tone: 'amber' },
        ],
        quiz: { q: 'A woman at 29+0 is in established preterm labour and birth is expected within 12 hours. What is the right call on steroids?', opts: ['Too late for any benefit', 'Give the first dose now - benefit even within 24 hours', 'Delay the birth to complete the course', 'Steroids only help after 34 weeks'], a: 1, why: 'Give steroids even when birth is expected within 24 hours of the first dose, and never delay an indicated birth to complete the course. [GTG 74, D and GPP]', ref: 'RCOG GTG 74' },
        pearls: [
            '{c:24+0 to 34+6, imminent birth:} offer a course - perinatal death RR {b:0.85}, RDS RR {b:0.71}. [GTG 74, A]',
            '{c:Regimen:} dexamethasone {b:12 mg IM x2}, 24 hours apart. [GTG 74, B]',
            '{c:Never delay} an indicated birth to finish the course. [GTG 74, GPP]',
            '{c:Repeat:} below {b:34+0}, over {b:7 days} since the first course and very high risk of birth within {b:48 hours}; maximum two courses. [NG25 1.9.4–5]',
        ],
    },
    {
        id: 36, title: 'Cervical cerclage', sub: 'History, ultrasound and emergency indications - who benefits', cat: 'Antenatal', code: 'GTG 75', checked: '10 Dec 2026',
        src: 'RCOG GTG 75 (2022, reviewed 2025)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/cervical-cerclage-green-top-guideline-no-75',
        blocks: [
            { k: 'trigger', text: 'Three doors to a stitch: history, ultrasound, emergency. Name the indication first - the indication decides who benefits.' },
            { k: 'step', chip: 'CLASSIFY', sub: 'THREE INDICATIONS', lines: [
                '{c:History-indicated:} planned at {b:11-14 weeks} for obstetric history. [GTG 75]',
                '{c:Ultrasound-indicated:} for cervical shortening on transvaginal scan; surveillance usually runs {b:14-24 weeks}. [GTG 75]',
                '{c:Emergency (examination-indicated):} consider at {b:16+0 to 27+6} when the cervix is dilated and membranes are exposed and intact. Do not offer with infection, active vaginal bleeding or uterine contractions. [NG25 1.6.1–2]',
            ], more: [
                {"h": "PUT THE HISTORY ON THE RIGHT PATHWAY", "lines": ["Record the gestation and circumstances of each previous loss or spontaneous preterm birth, plus prior P-PROM, cervical trauma and previous stitches. [NG25 1.2; GTG 75]", "Separate a preventive stitch from an emergency presentation with cervical dilatation and exposed membranes; they require different counselling. [NG25 1.2, 1.6; GTG 75]"]},
            ] },
            { k: 'route', title: 'HISTORY-INDICATED', lines: [
                '{c:Offer} to a singleton pregnancy with {b:three or more} previous preterm births or second-trimester losses; insert as a planned procedure at 11-14 weeks. [GTG 75, B]',
                '{c:Fewer events:} offer serial transvaginal cervical-length surveillance. NICE also advises considering vaginal progesterone for qualifying history, and offering progesterone or cerclage if qualifying history and a cervix of 25 mm or less at 16+0 to 24+0 both apply. [GTG 75; NG25 1.2.1–2]',
                '{c:Reassuring numbers:} 40-70% keep a length over {g:25 mm} before 24 weeks, and {g:90%} of those deliver after 34 weeks without a cerclage; intermediate-risk women need at least one cervix scan by {b:18-22 weeks}. [GTG 75]',
            ], more: [
                {"h": "BOOK SURVEILLANCE EARLY", "lines": ["For recurrent loss or spontaneous preterm birth, arrange early preterm prevention review rather than waiting for a routine anomaly scan to make the decision. [GTG 75]", "If serial transvaginal scans are the plan, record how and when an abnormal result will trigger review and a choice of prevention. [GTG 75; NG25 1.2]"]},
            ] },
            { k: 'route', title: 'ULTRASOUND-INDICATED', lines: [
                '{c:Evidence} (prior preterm birth, cervix under 25 mm at 16+0 to 21+6): cerclage reduced birth before 24 weeks ({g:6.1% vs 14%}) and perinatal death ({g:8.8% vs 16%}), with the strongest effect under {b:15 mm}. [GTG 75]',
                '{c:Incidental short cervix, no other risk factors:} cerclage {r:not recommended}. [GTG 75, B]',
            ], more: [
                {"h": "USE THE NICE THRESHOLD AND WINDOW", "lines": ["With spontaneous preterm birth by 34+0 or previous loss from 16+0, plus cervical length of 25 mm or less on a transvaginal scan at 16+0–24+0, offer a choice of vaginal progesterone or cerclage. [NG25 1.2.1]", "At the same length threshold and scan window, prior P-PROM or cervical trauma also makes cerclage a consideration, even without the combined pathway above. [NG25 1.2.4]"]},
            ] },
            { k: 'route', title: 'EMERGENCY CERCLAGE', lines: [
                '{c:Benefit:} delays birth by about {b:34 days} on average and roughly halves birth before 34 weeks; consider up to {b:27+6}. [GTG 75, B]',
                '{c:Amniocentesis first:} not routine, but may help in selected cases - intra-amniotic infection is common with a dilated cervix and carries a poor prognosis. [GTG 75, GPP]',
            ], more: [
                {"h": "CHECK EXCLUSIONS AND INVOLVE NEONATAL CARE", "lines": ["Do not offer emergency cerclage with signs of infection, active vaginal bleeding or uterine contractions. Intact membranes and gestation of 16+0–27+6 are part of the NICE pathway. [NG25 1.6.1–2]", "Discuss gestation, degree of dilatation, procedure risks and the aim of delaying birth with the woman and consultant teams. Document the stitch removal plan if placed. [NG25 1.6.2–4]"]},
            ] },
            { k: 'route', title: 'SPECIAL SITUATIONS', lines: [
                '{c:After a failed transvaginal cerclage:} transabdominal cerclage may be discussed and considered. [GTG 75, A]',
                '{c:Twins and triplets:} history- or ultrasound-indicated cerclage {r:not recommended} - no perinatal benefit, possible harm. [GTG 75, B]',
                '{c:Mullerian anomalies, previous cervical surgery, repeated evacuations alone:} role of cerclage uncertain. [GTG 75, B]',
                '{c:Technique:} McDonald versus Shirodkar is the surgeon\'s choice - place the suture {b:as high as practically possible}. [GTG 75, C]',
            ], more: [
                {"h": "PLAN FOR REMOVAL OR ABDOMINAL CERCLAGE", "lines": ["Record a plan to remove a vaginal stitch and make it available to the team providing urgent maternity care. [NG25 1.2.5, 1.6.4]", "After an unsuccessful vaginal cerclage, discuss abdominal cerclage with the specialist team including timing, route and implications for later birth or pregnancy loss. [GTG 75 sections 8.1–8.3]"]},
            ] },
            { k: 'final', lines: ['Routine progesterone supplementation after cerclage is not recommended. [GTG 75, GPP; NG25]'] },
        ],
        trap: '{r:A short cervix found by chance is not an indication on its own.} With no additional risk factors, do not routinely place a stitch; consider vaginal progesterone. Prior P-PROM or cervical trauma can change the choice. [GTG 75; NG25 1.2]',
        flags: [
            'Dilated cervix with exposed membranes: intra-amniotic infection is common and carries a poor prognosis - consider amniocentesis in selected cases before an emergency stitch. [GTG 75, GPP]',
            'Multiple pregnancy: do not routinely offer a history- or ultrasound-indicated stitch. [GTG 75, B]',
        ],
        walk: [
            { q: 'Dilated cervix with exposed membranes now?', sub: 'An emergency presentation - salvage cerclage. [GTG 75]', yes: 4, no: 1 },
            { q: 'Three or more previous preterm births or second-trimester losses?', sub: 'Singleton pregnancy. [GTG 75, B]', yes: 5, no: 2 },
            { q: 'A history of second-trimester loss or preterm birth?', sub: 'Singleton, fewer than three events. [GTG 75, B]', yes: 6, no: 3 },
            { q: 'Incidental short cervix, no other risk factors?', sub: 'Found on scan without a suggestive history. [GTG 75, B]', yes: 7, no: 8 },
            { end: 'Consider at 16+0 to 27+6 with exposed intact membranes after excluding signs of infection, active bleeding and contractions. Discuss with consultant obstetrics and paediatrics. [NG25 1.6.1–2]', tone: 'red' },
            { end: 'Offer history-indicated cerclage, inserted at 11-14 weeks. [GTG 75, B]', tone: 'blue' },
            { end: 'Offer serial transvaginal surveillance. At 16+0 to 24+0, qualifying history plus cervical length 25 mm or less: offer a choice of progesterone or cerclage. [GTG 75; NG25 1.2.1]', tone: 'teal' },
            { end: 'Do not routinely place a stitch for an incidental short cervix alone; consider vaginal progesterone. [GTG 75; NG25 1.2.2]', tone: 'green' },
            { end: 'Review prior P-PROM, cervical trauma or a failed vaginal stitch with the specialist team. Multiple pregnancy is not a routine indication. [NG25 1.2.4; GTG 75]', tone: 'green' },
        ],
        quiz: { q: 'A woman with two previous second-trimester losses presents at 12 weeks with a singleton pregnancy. What should be offered?', opts: ['History-indicated cerclage now', 'Serial cervical-length surveillance with an individual prevention plan', 'Progesterone alone until 36 weeks', 'Emergency cerclage'], a: 1, why: 'GTG 75 uses serial surveillance for fewer than three events. NICE considers progesterone for qualifying history, or offers a choice of progesterone and cerclage if qualifying history and cervical length of 25 mm or less both apply. [GTG 75; NG25 1.2]', ref: 'RCOG GTG 75' },
        pearls: [
            '{c:3+ preterm births or second-trimester losses:} history-indicated cerclage at {b:11-14 weeks}. [GTG 75, B]',
            '{c:Fewer events:} plan surveillance; qualifying history plus {b:25 mm or less} at 16+0 to 24+0 warrants a choice of vaginal progesterone or cerclage. [NG25 1.2.1]',
            '{c:Emergency:} consider at {b:16+0 to 27+6} if membranes are intact and there are no contraindications. [NG25 1.6]',
            '{c:Multiples:} do not routinely offer a history- or ultrasound-indicated stitch. [GTG 75, B]',
        ],
    },
    {
        id: 37, title: 'Obesity in pregnancy', sub: 'BMI tiers that change care: 30, 35 and 40', cat: 'Antenatal', code: 'GTG 72', checked: '10 Dec 2026',
        src: 'RCOG GTG 72 (2018)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/care-of-women-with-obesity-in-pregnancy-green-top-guideline-no-72',
        blocks: [
            { k: 'trigger', text: 'BMI writes itself into every stage of care. The numbers that change management: 30 (GDM screen and VTE risk), 35 (aspirin risk factor, serial scans), 40 (anaesthesia and handling plans).' },
            { k: 'step', chip: 'BEFORE', sub: 'PRECONCEPTION', lines: [
                '{c:Every contact} is a chance to optimise weight before pregnancy; weight loss between pregnancies reduces stillbirth, hypertensive complications and macrosomia, and improves VBAC success. [GTG 72, B]',
                '{c:Folic acid (current NICE guidance):} {b:400 micrograms daily} before conception and through 12 weeks unless another indication requires 5 mg. BMI alone is not a reason for high-dose folic acid. [NG247 1.1.4–6]',
                '{c:Anti-obesity or weight-loss drugs:} {r:not recommended} in pregnancy. [GTG 72, C]',
            ], more: [
                {"h": "USE CURRENT FOLATE ADVICE", "lines": ["Recommend 400 micrograms daily when trying to conceive and through the first 12 weeks unless there is a separate indication for 5 mg, such as type 1 or type 2 diabetes or a previous neural tube defect-affected pregnancy. [NG247 1.1.4–6]", "After bariatric surgery ask the bariatric team for individual micronutrient advice, rather than choosing a dose from BMI alone. Discuss weight and care preferences without stigma. [NG247 1.1.8; GTG 72]"]},
            ] },
            { k: 'step', chip: 'BOOK', sub: 'BMI 30 OR MORE', lines: [
                '{c:Measure} weight, height and BMI at booking with appropriate equipment and record them; consider reweighing in the third trimester to plan equipment and personnel. [GTG 72, P]',
                '{c:Screen for GDM.} [GTG 72, B]',
                '{c:VTE:} BMI 30+ is a pre-existing risk factor - assess and document at booking, on admission, intrapartum and postpartum. [GTG 72, B]',
                '{c:Blood pressure:} correct cuff size at every visit, documented; with more than one moderate pre-eclampsia risk factor (BMI 35+ counts), aspirin {b:150 mg} from 12 weeks. [GTG 72, C and B]',
                '{c:Mental health:} screen - risk is increased. [GTG 72, D]',
            ], more: [
                {"h": "USE BMI AS ONE PART OF THE RISK ASSESSMENT", "lines": ["Document booking BMI so the team can plan GDM testing and repeat thrombosis assessment as risks change, including on admission and after birth. [GTG 72]", "Use an appropriately sized blood pressure cuff and record it. For pre-eclampsia prevention, count BMI ≥35 as one moderate factor and assess the other factors rather than prescribing aspirin for BMI alone. [GTG 72]"]},
            ] },
            { k: 'step', chip: 'PLAN', sub: 'BMI 40 OR MORE', lines: [
                '{c:Anaesthesia:} with booking BMI {b:40 or more}, refer to an obstetric anaesthetist antenatally - assess venous access and regional/general difficulty, and document a management plan. [GTG 72, D]',
                '{c:Third trimester:} documented moving-and-handling and tissue-viability (pressure sore) risk assessments. [GTG 72, D]',
                '{c:The unit:} needs a documented environmental risk assessment and equipment list for booking BMI 30+. [GTG 72, P]',
            ], more: [
                {"h": "MAKE THE BIRTH PLAN PRACTICAL", "lines": ["With booking BMI ≥40, arrange antenatal obstetric anaesthetic assessment for access, airway and regional options. Record the plan where the on-call team can find it. [GTG 72]", "Check that beds, transfer equipment and operating facilities suit the patient and that trained staff are available, especially if the expected birth location changes. [GTG 72]"]},
            ] },
            { k: 'step', chip: 'GROW', sub: 'SURVEILLANCE', lines: [
                '{c:Counsel:} chromosomal screening is slightly less effective and anomaly scanning more limited with raised BMI. [GTG 72, B and C]',
                '{c:Growth:} serial symphysis-fundal height from 24 weeks; with BMI over {b:35} SFH is often inaccurate - refer for serial ultrasound. [GTG 72, B]',
                '{c:Presentation:} use ultrasound when palpation cannot assess it. [GTG 72]',
            ], more: [
                {"h": "ALLOW FOR LIMITS OF MEASUREMENT", "lines": ["Explain that reduced scan views may mean an incomplete examination and further review. Do not treat a poorly visualised structure as normal. [GTG 72]", "When fundal-height measurements are not reliable, plan ultrasound growth assessment. Use ultrasound if fetal presentation cannot be confirmed by palpation. [GTG 72]"]},
            ] },
            { k: 'step', chip: 'DELIVER', sub: 'INTRAPARTUM AND CAESAREAN', lines: [
                '{c:Plan:} document an informed plan for birth; class I-II obesity alone is not a reason to require a consultant-led unit - discuss the added risks so she can choose. [GTG 72, D]',
                '{c:Class III in labour:} continuous midwifery care with pressure-sore prevention; tell the on-duty anaesthetist about every admission. [GTG 72, P]',
                '{c:BMI 40+:} establish venous access {b:early} in labour and consider a second cannula. [GTG 72, P]',
                '{c:Third stage:} active management matters even more with BMI over 30, given the PPH risk. [GTG 72, B]',
                '{c:Caesarean:} prophylactic antibiotics for class I and above; suture the subcutaneous space when fat exceeds {b:2 cm}. [GTG 72, A]',
            ], more: [
                {"h": "HAND OVER THE RISKS THAT CHANGE CARE", "lines": ["Document early access, equipment, anaesthetic escalation and third-stage plans before labour where possible; notify the on-duty anaesthetist of class III admission for birth. [GTG 72]", "After birth, repeat VTE assessment and offer feeding support. If there was gestational diabetes, include the postnatal glucose follow-up in the discharge plan. [GTG 72; NG3]"]},
            ] },
            { k: 'final', lines: ['Postnatal: extra breastfeeding support (lower initiation and maintenance), ongoing nutritional advice, GDM follow-up per NG3, and contraception that accounts for weight. [GTG 72, P and D]'] },
        ],
        trap: '{r:No weight-loss drugs and no prescribed gain targets in pregnancy.} There is no consensus on optimal gestational weight gain - focus on a healthy diet, and never anti-obesity medication. [GTG 72, P and C]',
        flags: [
            'BMI 30+ is a pre-existing {r:VTE risk factor} - reassess at every admission and again postpartum. [GTG 72, B]',
            'Class III obesity in labour: continuous one-to-one midwifery care and early anaesthetic awareness. [GTG 72, P]',
        ],
        walk: [
            { q: 'Is her booking BMI 30 or more?', sub: 'The entry tier that changes care. Class I 30-34.9, II 35-39.9, III 40+. [GTG 72]', yes: 1, no: 6 },
            { q: 'BMI 40 or more (class III)?', sub: 'The highest tier needs formal plans. [GTG 72]', yes: 3, no: 2 },
            { q: 'BMI 35 or more (class II)?', sub: 'A moderate pre-eclampsia risk factor. [GTG 72, B]', yes: 4, no: 5 },
            { end: 'Class III: antenatal anaesthetist referral with a documented plan, third-trimester moving-and-handling and pressure-sore assessments, early venous access in labour, continuous midwifery care. [GTG 72, D and P]', tone: 'red' },
            { end: 'Class II: aspirin 150 mg from 12 weeks if a second moderate risk factor; serial ultrasound growth - SFH is inaccurate over 35. [GTG 72, B]', tone: 'amber' },
            { end: 'Class I: GDM screening, VTE risk assessment, correct cuff size and mental health review. BMI alone does not require more than 400 micrograms folic acid daily. [GTG 72; NG247 1.1.6]', tone: 'teal' },
            { end: 'Standard care; still measure and record BMI at booking. [GTG 72, P]', tone: 'green' },
        ],
        quiz: { q: 'A woman with booking BMI 41 is seen at 28 weeks. Which plan is required?', opts: ['Routine care with extra growth scans only', 'Antenatal anaesthetist referral plus handling and tissue-viability assessments', 'Immediate elective caesarean planning', 'Weight-loss medication for the third trimester'], a: 1, why: 'BMI 40+: antenatal anaesthetic assessment with a documented plan, plus third-trimester moving-and-handling and pressure-sore risk assessments. Weight-loss drugs are not recommended in pregnancy. [GTG 72, D and C]', ref: 'RCOG GTG 72' },
        pearls: [
            '{c:BMI 30+:} GDM screen and VTE risk assessment. Follow current NICE folic acid advice rather than dosing by BMI. [GTG 72; NG247 1.1.6]',
            '{c:BMI 35+:} counts toward aspirin; serial growth scans. [GTG 72, B]',
            '{c:BMI 40+:} anaesthetist referral plus handling and pressure-sore plans. [GTG 72, D]',
            '{c:Caesarean:} prophylactic antibiotics; suture subcutaneous fat over {b:2 cm}. [GTG 72, A]',
        ],
    },
    {
        id: 38, title: 'Thyroid disorders in pregnancy', sub: 'Who to test, levothyroxine and antithyroid drug rules', cat: 'Antenatal', code: 'GTG 76', checked: '10 Dec 2026',
        src: 'RCOG GTG 76 (2025)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/management-of-thyroid-disorders-in-pregnancy-no-76',
        blocks: [
            { k: 'trigger', text: 'Thyroid hormone demand rises by about 50% in pregnancy, and the fetus depends on maternal T4 in the first half. Test the at-risk, not everyone - and read results against trimester- and assay-specific ranges.' },
            { k: 'step', chip: 'TEST', sub: 'WHO AND HOW', lines: [
                '{c:Do not test every woman at booking.} Test early (first trimester) those at higher risk: thyroid disease or surgery, goitre or nodule, radioiodine or neck irradiation, amiodarone or lithium, known TPOAb positivity, type 1 diabetes, SLE, antiphospholipid syndrome, previous postpartum thyroiditis, previous stillbirth or second-trimester loss. [GTG 76, C]',
                '{c:Ranges:} use trimester- and assay-specific ranges; if none exist, a pragmatic TSH upper limit is {b:4.0 mU/L}. [GTG 76, B and C]',
                '{c:Severe nausea and vomiting alone} is not an indication for testing. [GTG 76]',
                '{c:Iodine:} total {b:200-250 micrograms} daily - supplement 150 micrograms when planning pregnancy, pregnant or breastfeeding. [GTG 76, C]',
            ], more: [
                {"h": "INTERPRET TSH AND FREE T4 TOGETHER", "lines": ["Use local trimester- and assay-specific ranges when available and interpret an abnormal TSH with fT4. Normal early gestational changes can lower TSH. [GTG 76 sections 2, 5]", "Test targeted risk groups early and record the indication. Do not use absence of routine universal testing to bypass testing when clinical risk or signs suggest thyroid disease. [GTG 76]"]},
            ] },
            { k: 'route', title: 'ON LEVOTHYROXINE, NOW PREGNANT', lines: [
                '{c:Positive test:} self-increase the dose by {b:25-30%} at once - double the dose on 2 days each week, or add 25 micrograms daily if on 100 or less (50 micrograms if on more). [GTG 76, A]',
                '{c:Monitor:} TSH and fT4 every {b:4-6 weeks} until 20 weeks, then once at 28 weeks; keep TSH under {b:2.5 mU/L}. [GTG 76, A and C]',
                '{c:After birth:} return to the pre-pregnancy dose at 2 weeks if adequately replaced before; if levothyroxine started in pregnancy, stop it and recheck at 6 weeks. [GTG 76]',
                '{c:Planning pregnancy:} titrate to a preconception TSH of {b:2.5 mU/L or less}. [GTG 76, B]',
            ], more: [
                {"h": "AGREE A DOSE AND BLOOD-TEST PLAN", "lines": ["Plan in advance how someone already taking levothyroxine will increase the dose when pregnancy is confirmed and how she will reach the clinical team. [GTG 76 section 7]", "Record repeat TSH and fT4 through pregnancy and confirm who will arrange postpartum dose review and repeat bloods. [GTG 76 section 7]"]},
            ] },
            { k: 'route', title: 'NEW THYROID DYSFUNCTION IN PREGNANCY', lines: [
                '{c:Overt hypothyroidism or severe subclinical hypothyroidism} (TSH above range with low fT4, or TSH greater than 10 mU/L with normal fT4): start levothyroxine promptly and repeat thyroid function in four weeks. [GTG 76, B]',
                '{c:Mild subclinical hypothyroidism} (TSH above range up to 10, normal fT4): consider levothyroxine, especially if newly found in the first trimester (1.0-1.2 micrograms/kg/day) - and do not overtreat. [GTG 76, C]',
                '{c:Isolated low fT4 with normal TSH:} treatment benefit not established; iodine deficiency is the commonest cause. [GTG 76]',
                '{c:TPOAb positive, euthyroid:} {r:no levothyroxine}; check thyroid function in the first trimester and at 20 weeks. [GTG 76, A and C]',
            ], more: [
                {"h": "SEPARATE OVERT DISEASE FROM MILD RESULTS", "lines": ["Raised TSH with low fT4, or TSH greater than 10 mU/L with normal fT4, requires prompt levothyroxine and a four-week blood-test check. [GTG 76 section 7]", "Do not treat every positive thyroid antibody result: euthyroid TPOAb positivity calls for follow-up testing rather than routine levothyroxine. [GTG 76 section 8]"]},
            ] },
            { k: 'route', title: 'HYPERTHYROIDISM AND GRAVES\'', lines: [
                '{c:Trying to conceive or early pregnancy:} use {b:propylthiouracil (PTU)} in preference to carbimazole; if she conceives on carbimazole, switch to PTU before {b:10 weeks} (10 mg carbimazole = 200 mg PTU). [GTG 76, B and D]',
                '{c:Teratogenicity:} carbimazole embryopathy in {r:2-4%} with exposure at 6-10 weeks; PTU defects are less severe (2-3%) - treat them as two separate teratogens. [GTG 76]',
                '{c:Euthyroid 6+ months on a low dose:} consider stopping before weeks 6-10 with monitoring every 2 weeks to mid-pregnancy; beyond 20 weeks, consider switching back to carbimazole (PTU hepatotoxicity). [GTG 76, D]',
                '{c:Titrate} to fT4 in the upper half of the range; most women can reduce or stop in the late second or early third trimester. [GTG 76, D]',
            ], more: [
                {"h": "DISTINGUISH GRAVES FROM TRANSIENT THYROTOXICOSIS", "lines": ["Use clinical features, TRAb and fT3 when TSH is suppressed and fT4 raised. Gestational transient thyrotoxicosis usually needs supportive care rather than antithyroid medication. [GTG 76]", "If Graves requires treatment, plan the drug and monitoring with obstetric endocrinology. The guidance favours PTU during early organogenesis; switching from carbimazole after 10 weeks has no benefit for that window. [GTG 76]"]},
            ] },
            { k: 'route', title: 'SURVEILLANCE, BIRTH AND AFTER', lines: [
                '{c:Active Graves\', on drugs, or TRAb detectable:} monthly growth scans with umbilical artery Doppler from {b:26-28 weeks}. [GTG 76]',
                '{c:Labour:} consider continuous fetal monitoring in a consultant-led unit; neonatal thyroid checks soon after birth and at {b:1-2 weeks}. [GTG 76]',
                '{c:Postpartum:} thyroid function at 6-8 weeks; carbimazole and PTU are compatible with breastfeeding at the lowest effective dose. [GTG 76, C]',
                '{c:Postpartum thyroiditis:} {r:no antithyroid drugs} in the thyrotoxic phase - beta-blockers if symptomatic; up to 60% become hypothyroid by 8-10 years. [GTG 76, B]',
            ], more: [
                {"h": "HAND OVER THYROID RISK TO THE NEONATAL TEAM", "lines": ["Past Graves still matters after radioiodine or surgery: maternal TRAb can cross the placenta. Arrange antibody checks and specialist fetal surveillance when indicated. [GTG 76]", "Tell the neonatal team about Graves, raised TRAb or antithyroid drug exposure so they can arrange early thyroid tests and repeat testing at 1–2 weeks. [GTG 76]"]},
            ] },
            { k: 'final', lines: ['New or enlarging nodule: fine-needle aspiration is safe at any gestation; if surgery is needed, aim for 14-22 weeks. Differentiated thyroid cancer found in pregnancy carries the same prognosis as outside pregnancy. [GTG 76, B and C]'] },
        ],
        trap: '{r:Gestational transient thyrotoxicosis needs no antithyroid drugs.} Hyperemesis, no goitre or eye disease, negative TRAb: it is self-limiting - supportive care only. Do not confuse it with Graves\'. [GTG 76, C]',
        flags: [
            'Graves\' with detectable TRAb or on treatment: risk of fetal and neonatal Graves\' - growth scans from {b:26-28 weeks} and neonatal thyroid checks. [GTG 76]',
            'On carbimazole and just found pregnant: switch to {r:PTU before 10 weeks}. [GTG 76, D]',
        ],
        walk: [
            { q: 'Known hypothyroid on levothyroxine, now pregnant?', sub: 'Demand rises from 4-6 weeks of gestation. [GTG 76, A]', yes: 4, no: 1 },
            { q: 'Suppressed TSH with raised fT4?', sub: 'A thyrotoxicosis pattern. [GTG 76]', yes: 5, no: 9 },
            { q: 'High TSH with normal fT4 (subclinical)?', sub: 'Above the pregnancy range, up to 10 mU/L. [GTG 76, C]', yes: 6, no: 3 },
            { q: 'In an at-risk group or symptomatic?', sub: 'Universal booking testing is not recommended. [GTG 76, C]', yes: 7, no: 8 },
            { end: 'Self-increase levothyroxine by 25-30% immediately; TSH and fT4 every 4-6 weeks to 20 weeks then at 28; keep TSH under 2.5 mU/L. [GTG 76, A and C]', tone: 'blue' },
            { end: 'Check TRAb and clinical features: transient thyrotoxicosis = supportive care only; Graves = PTU in early pregnancy, switching from carbimazole before 10 weeks. [GTG 76, C and D]', tone: 'amber' },
            { end: 'Consider levothyroxine, especially if newly found in the first trimester; recheck every 4-6 weeks and do not overtreat. [GTG 76, C]', tone: 'teal' },
            { end: 'Test with trimester- and assay-specific ranges and treat the pattern found. [GTG 76, B]', tone: 'blue' },
            { end: 'No testing indicated; nausea and vomiting alone is not an indication. [GTG 76, C]', tone: 'green' },
            { q: 'Raised TSH with low fT4, or TSH greater than 10 mU/L with normal fT4?', sub: 'Overt or severe subclinical hypothyroidism. [GTG 76, B]', yes: 10, no: 2 },
            { end: 'Start levothyroxine promptly and repeat thyroid function in four weeks. [GTG 76, B]', tone: 'amber' },
        ],
        quiz: { q: 'A woman on levothyroxine 100 micrograms daily has a positive pregnancy test. What should she do about the dose?', opts: ['Stop it until the end of the first trimester', 'Continue unchanged until her booking bloods', 'Self-increase by about 25-30% immediately', 'Halve it - pregnancy reduces requirements'], a: 2, why: 'She should self-increase by 25-30% at once (for example, add 25 micrograms daily if on 100 or less), then have TSH and fT4 checked every 4-6 weeks. [GTG 76, A]', ref: 'RCOG GTG 76' },
        pearls: [
            '{c:On levothyroxine, pregnant:} increase the dose {b:25-30%} at once. [GTG 76, A]',
            '{c:Monitoring:} every {b:4-6 weeks} to 20 weeks, then at 28; TSH target under {b:2.5}. [GTG 76, A and C]',
            '{c:Early-pregnancy hyperthyroidism:} {b:PTU}, not carbimazole. [GTG 76, D]',
            '{c:Transient thyrotoxicosis:} supportive care only. [GTG 76, C]',
        ],
    },
    {
        id: 39, title: 'Epilepsy in pregnancy', sub: 'Drug choices before conception, safe labour, the eclampsia rule', cat: 'Antenatal', code: 'GTG 68', checked: '10 Dec 2026',
        src: 'RCOG GTG 68 (2016; check current MHRA valproate rules)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/epilepsy-in-pregnancy-green-top-guideline-no-68',
        blocks: [
            { k: 'trigger', text: 'Two-thirds of women with epilepsy have no seizure deterioration in pregnancy. The work is preconception drug choice, folate and growth scans - and remembering that a seizure in late pregnancy is eclampsia until proved otherwise.' },
            { k: 'step', chip: 'BEFORE', sub: 'PRECONCEPTION', lines: [
                '{c:Shared decisions} on drug choice and dose with a clinician competent in epilepsy; most mothers have normal healthy babies, and risk without medication is near background. [GTG 68, P and C]',
                '{c:Lowest effective dose} of the most appropriate drug; minimise valproate and polytherapy {b:before} conception. [GTG 68, B and P]',
                '{c:Folic acid} {b:5 mg daily} from at least 3 months before conception to the end of the first trimester. [GTG 68, P]',
                '{c:Malformation rates:} valproate {r:10.7%}, polytherapy 16.8%, lamotrigine under 300 mg/day 2%, levetiracetam 0.7%. [GTG 68]',
                '{c:Counsel:} valproate exposure may harm neurodevelopment (dose-related IQ, autism HR 2.9); current MHRA rules restrict valproate in women who could become pregnant - check the latest MHRA advice and NICE NG217. [GTG 68, C]',
            ], more: [
                {"h": "REVIEW TREATMENT BEFORE PREGNANCY", "lines": ["Refer to an epilepsy specialist to balance seizure control and fetal exposure. Check current MHRA safety rules for valproate and topiramate; do not advise abrupt cessation. [NG217 4.3, 4.5; MHRA]", "Discuss folic acid and contraception at the medicine review. Folic acid does not remove the fetal risks of higher-risk antiseizure medicines. [GTG 68; NG247 1.1.5; MHRA]"]},
            ] },
            { k: 'step', chip: 'MONITOR', sub: 'ANTENATAL', lines: [
                '{c:Joint obstetric-neurology care;} offer the UK Epilepsy and Pregnancy Register and a detailed anomaly scan at {b:18-20+6}. [GTG 68, P and D]',
                '{c:Medication monitoring:} review triggers, adherence and seizure pattern. Consider preconception levels if seizures may worsen; for selected medicines, the epilepsy team should monitor and adjust per NICE and MHRA advice. [GTG 68; NG217 4.5.7–10]',
                '{c:Serial growth scans} on medication (SGA risk); {r:no routine antepartum CTG surveillance}. [GTG 68, B and D]',
                '{c:Never stop or change medication abruptly;} an unexpected pregnancy on medication needs urgent specialist discussion. [GTG 68, P]',
                '{c:Seizure in the second half of pregnancy, not clearly epilepsy:} {r:treat as eclampsia} (magnesium sulphate) until full neurological assessment; MRI and CT are considered safe if needed. [GTG 68, P]',
            ], more: [
                {"h": "INDIVIDUALISE MEDICINE LEVELS", "lines": ["If worsening seizures are a concern, consider monitoring and obtain a preconception baseline if starting. Discuss level results and dose changes rather than acting on a number alone. [NG217 4.5.7–10]", "Share the plan across specialist epilepsy, obstetrics and primary care. Ask about missed doses, sleep, recent seizures and medicine access and act promptly on changes. [NG217 4.5; GTG 68]"]},
            ] },
            { k: 'step', chip: 'DELIVER', sub: 'LABOUR', lines: [
                '{c:Epilepsy alone} is not an indication for caesarean or induction; most have uncomplicated births. [GTG 68, D and P]',
                '{c:Continue medication in labour} (parenteral if oral is not tolerated); minimise insomnia, stress and dehydration; at-risk women: consultant-led unit with one-to-one midwifery. [GTG 68, P]',
                '{c:Ongoing convulsive seizure in labour:} activate the emergency pathway, consider eclampsia and use the individual rescue plan if available. For convulsive status, IV lorazepam if access and resuscitation facilities are available; if still convulsing after 5–10 minutes, follow the plan or give a second benzodiazepine dose and escalate. [GTG 68; NG217 7.1]',
                '{c:After a seizure:} continuous fetal monitoring; if the fetal heart has not begun to recover within {b:5 minutes}, or seizures recur, expedite delivery. [GTG 68]',
                '{c:Analgesia:} prioritise it; prefer diamorphine over pethidine. [GTG 68, D]',
            ], more: [
                {"h": "USE THE RESCUE PLAN AND CONSIDER ECLAMPSIA", "lines": ["Continue scheduled antiseizure medicines in labour and agree a route in advance if oral doses cannot be taken. Include seizure triggers and the emergency plan in handover. [GTG 68]", "Treat an unexplained seizure in the second half of pregnancy as possible eclampsia pending assessment. Ongoing convulsive status needs immediate emergency care and the individual rescue or status pathway. [GTG 68; NG217 7.1]"]},
            ] },
            { k: 'step', chip: 'AFTER', sub: 'POSTPARTUM', lines: [
                '{c:Continue medication;} if the dose changed in pregnancy, plan antenatally for a supervised return towards the preconception regimen, beginning in the first few days after birth. [NG217 4.5.11]',
                '{c:Breastfeeding encouraged} - adverse cognitive outcomes are not increased through breast milk. [GTG 68, C]',
                '{c:Babies of women on enzyme-inducing drugs:} vitamin K {b:1 mg IM}. [GTG 68, P]',
                '{c:Safety advice:} feed sitting low, change the baby on the floor, never bathe the baby alone; screen for postnatal depression. [GTG 68, P and D]',
            ], more: [
                {"h": "START THE POSTPARTUM PLAN EARLY", "lines": ["If a dose changed during pregnancy, agree the supervised return towards preconception dosing before birth and begin it in the first few days afterwards. [NG217 4.5.11]", "Discuss practical seizure-safe infant care and sleep support, feeding preferences, and contraception interactions. Give a clear contact for recurrence or concerns about medication toxicity. [GTG 68; NG217 4.5]"]},
            ] },
            { k: 'final', lines: ['Contraception: enzyme-inducing drugs reduce the efficacy of the pill, patch, ring and implant - copper IUD, LNG-IUS and DMPA injection are unaffected. With lamotrigine, oestrogen-containing contraception lowers lamotrigine levels and seizures may increase. [GTG 68, D and C]'] },
        ],
        trap: '{r:A new seizure in the second half of pregnancy is eclampsia until proved otherwise.} Give magnesium sulphate while arranging a full neurological assessment - cardiac, metabolic and intracranial causes and non-epileptic attack disorder are the mimics. [GTG 68, P]',
        flags: [
            'Valproate: highest malformation and neurodevelopment risk - specialist decision before conception, and current MHRA rules restrict its use in women who could become pregnant. [GTG 68, C; MHRA]',
            'Convulsive seizure lasting {r:5 minutes or more}: treat as status epilepticus; consider eclampsia and other causes. [NG217 7.1; GTG 68]',
        ],
        walk: [
            { q: 'Planning pregnancy or newly pregnant on medication?', sub: 'Preconception decisions change the risk the most. [GTG 68, P]', yes: 3, no: 1 },
            { q: 'Seizure now in the second half of pregnancy?', sub: 'Not clearly attributable to her epilepsy. [GTG 68, P]', yes: 4, no: 2 },
            { q: 'In labour or recently delivered?', sub: 'Seizure risk is low, but triggers cluster here. [GTG 68, C]', yes: 5, no: 6 },
            { end: 'Specialist review: lowest effective dose, minimise valproate and polytherapy, folic acid 5 mg; never stop medication abruptly. [GTG 68, B and P]', tone: 'blue' },
            { end: 'Treat as eclampsia with magnesium sulphate until full neurological assessment; MRI and CT are considered safe if needed. [GTG 68, P]', tone: 'red' },
            { end: 'In labour continue regular medicines. With an ongoing seizure summon emergency help and follow the individual plan or status pathway; treat suspected eclampsia separately. After a seizure, monitor the fetal heart and obtain urgent obstetric review if it does not start to recover. [GTG 68; NG217 7.1]', tone: 'amber' },
            { q: 'Postpartum on an increased pregnancy dose?', sub: 'Clearance returns to normal after birth. [GTG 68, P]', yes: 7, no: 8 },
            { end: 'Begin the planned, supervised return towards preconception doses in the first few days after birth. Encourage breastfeeding and follow neonatal vitamin K guidance. [NG217 4.5.11; GTG 68]', tone: 'teal' },
            { end: 'Plan anomaly and growth scans as appropriate. The epilepsy team decides when drug levels are needed; no routine antepartum CTG for epilepsy alone. [GTG 68; NG217 4.5.7–10]', tone: 'green' },
        ],
        quiz: { q: 'A woman with epilepsy has a tonic-clonic seizure at 34 weeks that cannot be clearly attributed to her epilepsy. What is the immediate management?', opts: ['Load her usual oral AED', 'Magnesium sulphate as for eclampsia while arranging neurological assessment', 'Immediate caesarean', 'Wait for neurology before treating'], a: 1, why: 'A seizure in the second half of pregnancy that cannot be clearly attributed to epilepsy is treated as eclampsia until a full neurological assessment gives the diagnosis. [GTG 68, P]', ref: 'RCOG GTG 68' },
        pearls: [
            '{c:Preconception:} lowest effective dose; minimise valproate and polytherapy; folic acid {b:5 mg}. [GTG 68, B and P]',
            '{c:Antenatal:} growth surveillance as indicated; individualise drug levels with the epilepsy team. [GTG 68; NG217 4.5.7–10]',
            '{c:Late-pregnancy seizure:} {r:eclampsia until proved otherwise}. [GTG 68, P]',
            '{c:Postpartum:} begin the planned dose adjustment in the {b:first few days} after birth. [NG217 4.5.11]',
        ],
    },
    {
        id: 40, title: 'Blood transfusion in obstetrics', sub: 'Treat anaemia early, transfuse in proportion when bleeding', cat: 'Intrapartum and emergencies', code: 'GTG 47', checked: '10 Dec 2026',
        src: 'RCOG GTG 47 (2015)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/blood-transfusions-in-obstetrics-green-top-guideline-no-47',
        blocks: [
            { k: 'trigger', text: 'Two jobs: keep her off the transfusion list by treating anaemia early, and transfuse in proportion when bleeding - red cells, FFP, cryoprecipitate and platelets together, guided by tests.' },
            { k: 'step', chip: 'SCREEN', sub: 'ANAEMIA', lines: [
                '{c:Definitions:} Hb under {b:110 g/l} in the first trimester, under {b:105} in the second and third, under {b:100} postpartum. [GTG 47]',
                '{c:Screen} at booking and 28 weeks; multiple pregnancy gets an extra FBC at {b:20-24 weeks}. [GTG 47, P]',
                '{c:Oral iron first} for normocytic or microcytic anaemia; investigate further only if no Hb rise at {b:2 weeks} after checking compliance. [GTG 47, B]',
                '{c:Parenteral iron} when oral iron is not tolerated or absorbed, compliance is in doubt, or term is too close for oral iron to work. [GTG 47, C]',
            ], more: [
                {"h": "CHECK FOR UNEXPECTED ANAEMIA", "lines": ["If Hb does not rise after two weeks of oral iron, check adherence and investigate other causes rather than repeating ineffective treatment. [GTG 47 section 4]", "Discuss IV iron when oral iron is ineffective or not tolerated, or when too little time remains before birth; do not use an Hb threshold alone to decide on red cells in a stable patient. [GTG 47 sections 4, 9–10]"]},
            ] },
            { k: 'step', chip: 'AVOID', sub: 'REDUCING TRANSFUSION', lines: [
                '{c:Active third-stage management} minimises blood loss; advise women at high risk of haemorrhage to deliver in hospital. [GTG 47, A and D]',
                '{c:Consent} before transfusion where possible; in an emergency, inform retrospectively and document the reason and discussion. [GTG 47, D]',
                '{c:Group and screen} at booking and 28 weeks; samples used to provide blood must be under {b:3 days} old; high emergency-transfusion risk (e.g. placenta praevia): weekly group and screen. [GTG 47, D]',
                '{c:Predelivery autologous deposit:} {r:not recommended}. Intraoperative cell salvage when expected loss could induce anaemia or exceed {b:20%} of blood volume. [GTG 47, B and C]',
            ], more: [
                {"h": "PLAN WITH THE TRANSFUSION LAB", "lines": ["For clinically significant red-cell antibodies, alert the laboratory before birth so it can identify and crossmatch antigen-negative units. [GTG 47 sections 5.2–5.3]", "Confirm the local sampling and urgent-issue plan, especially if testing is off-site. The weekly sample arrangement applies to high-risk women without significant alloantibodies, under the agreed laboratory protocol. [GTG 47 section 5.2]"]},
            ] },
            { k: 'step', chip: 'TRANSFUSE', sub: 'MAJOR HAEMORRHAGE', lines: [
                '{c:Protocol:} a clear local major haemorrhage protocol, updated annually and practised in drills. [GTG 47, D]',
                '{c:Red cells:} no firm trigger - decide on clinical and haematological grounds; in extremes with unknown group, give {b:O RhD-negative}. [GTG 47, D]',
                '{c:FFP:} follow the local major haemorrhage protocol and clotting results rather than waiting for a fixed number of red-cell units. See the PPH pathway for current recommendations; targets include PT and APTT below 1.5 times normal. [GTG 52; WHO PPH 2025 rec. 41]',
                '{c:Fibrinogen:} for acute or ongoing PPH use the PPH target {b:above 2 g/L} in GTG 52 (WHO: at least 2 g/L); consider early replacement in significant bleeding with suspected coagulopathy. [GTG 52; WHO PPH 2025 rec. 41]',
                '{c:Platelets} to keep the count above {b:50 x10^9/l} in acute bleeding (a 75 trigger gives a margin). [GTG 47, P]',
                '{c:Drugs:} consider tranexamic acid; recombinant factor VIIa only for life-threatening PPH and it must {r:never delay} embolisation, surgery or transfer. [GTG 47, D]',
            ], more: [
                {"h": "DON'T WAIT FOR A LOW HAEMOGLOBIN", "lines": ["A single Hb can remain normal early in major blood loss. Use haemodynamics, ongoing loss and trends in coagulation, platelets and fibrinogen alongside the local protocol. [GTG 52 section 7.5; WHO PPH 2025 rec. 41]", "Do not delay emergency red cells in life-threatening bleeding while waiting for specially matched components. Switch to group-specific or antigen-negative units once available, with the laboratory. [GTG 47 sections 5.3, 7.2]"]},
            ] },
            { k: 'route', title: 'SPECIAL SITUATIONS', lines: [
                '{c:Product choice:} ABO, RhD and Kell-compatible red cells; CMV-seronegative components for elective transfusions in pregnancy. [GTG 47, C and D]',
                '{c:Cell salvage at caesarean:} for a previously unsensitised RhD-negative woman with RhD-positive or unknown cord blood group, give anti-D {b:1500 IU} minimum after reinfusion; check fetomaternal haemorrhage at 30–40 minutes for any additional dose. [GTG 47 section 6.2]',
                '{c:Not bleeding but Hb under} {b:70 g/l} in labour or postpartum: transfusion is an individual informed decision. [GTG 47, P]',
                '{c:Declines blood:} optimise Hb antenatally, document refusals of each product, use pharmacological, mechanical and surgical alternatives early; cell salvage has a role. [GTG 47, C, D and P]',
            ], more: [
                {"h": "RECORD WHAT THE PATIENT ACCEPTS", "lines": ["Ask in antenatal care which individual products and techniques are acceptable, including cell salvage. Record choices and make the plan available to the labour ward and theatre team. [GTG 47 section 11]", "Agree the alternative plan with obstetrics, anaesthesia and haematology in advance and treat iron deficiency early. Use accepted haemorrhage-control measures promptly if bleeding occurs. [GTG 47 section 11]"]},
            ] },
            { k: 'final', lines: ['Every unit needs criteria for transfusing anaemic women who are not bleeding. This guideline predates routine early tranexamic acid in PPH - see the PPH card (GTG 52) for current drug therapy.'] },
        ],
        trap: '{r:Do not wait for a haemoglobin number in major haemorrhage.} There is no firm transfusion trigger - decide on clinical and haematological grounds, and give FFP and cryoprecipitate early and in proportion. [GTG 47, D and P]',
        flags: [
            'Samples for providing blood in pregnancy must be under {b:3 days} old - a stale sample delays blood when it matters. [GTG 47, D]',
            'Life-threatening bleeding with significant antibodies: liaise with the lab but {r:do not delay} transfusion. [GTG 47, D]',
        ],
        walk: [
            { q: 'Bleeding now - major haemorrhage?', sub: 'Activate the local protocol. [GTG 47, D]', yes: 3, no: 1 },
            { q: 'Anaemic by the trimester thresholds?', sub: 'Under 110 first trimester, 105 second/third, 100 postpartum. [GTG 47]', yes: 4, no: 2 },
            { q: 'Approaching birth anaemic or at high bleeding risk?', sub: 'Placenta praevia, multiple pregnancy, previous PPH. [GTG 47]', yes: 5, no: 6 },
            { end: 'Red cells by clinical judgement (O RhD-negative if group unknown); Activate the local major haemorrhage protocol; use clinical assessment and coagulation results to guide blood components. In PPH aim for fibrinogen above 2 g/L (GTG 52) and see the PPH pathway for early tranexamic acid and definitive treatment. [GTG 52; WHO PPH 2025 rec. 41]', tone: 'red' },
            { end: 'Oral iron first, recheck Hb in 2 weeks; parenteral iron if not tolerated, not absorbed or too close to term. [GTG 47, B and C]', tone: 'blue' },
            { end: 'Optimise Hb now; weekly group and screen if high risk; plan cell salvage; deliver in hospital. [GTG 47, D and C]', tone: 'amber' },
            { end: 'Routine screening at booking and 28 weeks (20-24 weeks for multiples). [GTG 47, P]', tone: 'green' },
        ],
        quiz: { q: 'During a major PPH she has received 6 units of red cells and is still bleeding. What is the right clotting support?', opts: ['Nothing until a fibrinogen result returns', 'Activate the major haemorrhage protocol, address fibrinogen early and use clotting tests to guide components', 'Platelets first whatever the count', 'Recombinant factor VIIa immediately'], a: 1, why: 'Use the local major haemorrhage protocol and coagulation results; treat fibrinogen below 2 g/L in ongoing PPH to reach the target (GTG 52: above 2 g/L; WHO: at least 2 g/L). Do not allow blood-product decisions to delay definitive bleeding control. [GTG 52; WHO PPH 2025 rec. 41]', ref: 'RCOG GTG 47' },
        pearls: [
            '{c:Anaemia:} under {b:110/105/100 g/l} by stage; oral iron first, recheck in {b:2 weeks}. [GTG 47, B]',
            '{c:Major bleed:} Use the local major haemorrhage protocol; in ongoing PPH aim for fibrinogen {b:above 2 g/L} (GTG 52). [GTG 52; WHO PPH 2025 rec. 41]',
            '{c:Samples:} under {b:3 days} old; weekly group and screen if high risk. [GTG 47, D]',
            '{c:Cell salvage} when expected loss exceeds {b:20%} of blood volume. [GTG 47, C]',
        ],
    },
    {
        id: 41, title: 'Late IUFD and stillbirth', sub: 'Ultrasound diagnosis, induction by gestation, full investigation', cat: 'Antenatal', code: 'GTG 55', checked: '10 Dec 2026',
        src: 'RCOG GTG 55 (2024)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/care-of-late-intrauterine-fetal-death-and-stillbirth-green-top-guideline-no-55',
        blocks: [
            { k: 'trigger', text: 'Diagnose with real-time ultrasound, never auscultation. Vaginal birth for most, mifepristone plus misoprostol first line - and investigate thoroughly: a cause is found in up to three-quarters.' },
            { k: 'step', chip: 'CONFIRM', sub: 'DIAGNOSIS', lines: [
                '{c:Real-time ultrasound} is essential for diagnosis and must be available at all times. [GTG 55, D]',
                '{c:Never diagnose} by auscultation (Pinard or Doppler) or CTG - in one series, 22 of 70 late pregnancies with inaudible heart sounds had viable fetuses. [GTG 55, D]',
                '{c:Second opinion} to minimise error; repeat the scan if she reports fetal movements. [GTG 55, GPP]',
            ], more: [
                {"h": "CONFIRM WITH REAL-TIME ULTRASOUND", "lines": ["Seek a second opinion when practicable; take time to explain what the scan showed. A monitor or auscultation cannot establish fetal death. [GTG 55, diagnosis]", "Repeat ultrasound if the woman reports continuing fetal movement after the diagnosis. Explain respectfully that passive movement can still be felt. [GTG 55, diagnosis]"]},
            ] },
            { k: 'step', chip: 'SUPPORT', sub: 'BREAKING THE NEWS', lines: [
                '{c:If unaccompanied:} offer immediately to call her partner, family or friends; use a private place, clear language without euphemisms, and a professional interpreter. [GTG 55, GPP and D]',
                '{c:Give privacy and time} without the family feeling abandoned; if she goes home before labour, provide a 24-hour contact number and the symptoms that should prompt return. [GTG 55, D and GPP]',
                '{c:Written information} (for example the RCOG leaflet "When your baby dies before birth"). [GTG 55]',
            ], more: [
                {"h": "PROVIDE ONE POINT OF CONTACT", "lines": ["Give the news privately and directly, then check what has been understood. Offer the person's chosen support and a professional interpreter where needed. [GTG 55, communication]", "If going home is appropriate, write down a 24-hour contact and clear reasons to return. Offer bereavement support and choices about seeing, holding or making memories with the baby without pressure. [GTG 55]"]},
            ] },
            { k: 'step', chip: 'BIRTH', sub: 'TIMING AND MODE', lines: [
                '{c:Mode:} an informed decision with an experienced obstetrician - {b:vaginal birth} is recommended for most, caesarean for some. [GTG 55, D and C]',
                '{c:Timing:} advise prompt steps towards birth if she is unwell or at high risk of deterioration (for example sepsis, pre-eclampsia, abruption or ruptured membranes). If well, with intact membranes and no evidence of DIC, discuss a short delay; if beyond 48 hours, advise DIC testing. [GTG 55]',
                '{c:First line:} mifepristone {b:200 mg} single dose, then misoprostol by gestation - 24+0 to 24+6: 400 micrograms every 3 hours; 25+0 to 27+6: 200 micrograms every 4 hours; from 28+0: 25-50 micrograms vaginal every 4 hours or 50-100 micrograms oral every 2 hours. [GTG 55, B and C]',
                '{c:Scarred uterus beyond 28+0:} no specific misoprostol regimen can be recommended; more than two caesareans or an atypical scar: safety is {r:unknown}. [GTG 55, D]',
                '{c:Watch for} shoulder dystocia, chorioamnionitis, PPH and retained placenta - maternal complications exceed live birth. [GTG 55]',
            ], more: [
                {"h": "ASSESS WHETHER WAITING IS SAFE", "lines": ["Sepsis, significant bleeding or abruption, pre-eclampsia and ruptured membranes can make waiting unsafe. Assess maternal status and discuss timing with a senior obstetrician. [GTG 55, birth]", "Plan induction using gestation, uterine scar and local protocol. A previous scar is a reason to agree the regimen with a senior clinician rather than copying the unscarred regimen. [GTG 55, birth]"]},
            ] },
            { k: 'step', chip: 'WHY', sub: 'INVESTIGATION', lines: [
                '{c:Maternal tests} for wellbeing (including coagulopathy) and for cause, recurrence risk and prevention; discuss heparin with haematology if DIC. [GTG 55, D and GPP]',
                '{c:Full investigation} including postmortem and placental histology finds a possible or probable cause in up to {g:three-quarters} of late IUFDs; postmortem can be crucial for the next pregnancy. [GTG 55, B]',
                '{c:Cytogenetic testing:} offer to all parents with written consent. [GTG 55, GPP]',
            ], more: [
                {"h": "OFFER A STEPWISE INVESTIGATION PLAN", "lines": ["Explain placental examination, genetic testing and postmortem options separately, including what each may and may not show. Respect the family's choices and document written consent where required. [GTG 55, investigations]", "Discuss testing for fetomaternal haemorrhage promptly after diagnosis and ideally before birth; it can investigate the cause in RhD-positive as well as RhD-negative women. [GTG 55 Table 2]"]},
            ] },
            { k: 'step', chip: 'RECOVER', sub: 'AFTERWARDS', lines: [
                '{c:VTE:} late IUFD is a risk factor - postpartum risk is up to {r:six times} higher than after live birth; apply the GTG 37a assessment. [GTG 55]',
                '{c:Lactation suppression:} discuss options with the woman. If a dopamine agonist is appropriate, cabergoline is preferred; do not give cabergoline or bromocriptine with hypertension or pre-eclampsia, and monitor blood pressure when used. [GTG 55; MHRA 2024]',
                '{c:Future pregnancies:} follow the guideline\'s care pathway for the next pregnancy. [GTG 55]',
            ], more: [
                {"h": "ARRANGE RESULTS AND FUTURE-PREGNANCY FOLLOW-UP", "lines": ["Book a review to discuss available results, unanswered questions and what the findings mean for a future pregnancy. Give the family a named contact in the meantime. [GTG 55, bereavement and subsequent pregnancy]", "Reassess postpartum thrombosis risk and discuss breast comfort, milk suppression or other preferences. Avoid dopamine agonists with hypertension or pre-eclampsia. [GTG 55; MHRA 2024]"]},
            ] },
            { k: 'final', lines: ['Care for the family in an environment that is clinically safe while meeting their need to grieve - and document everything that shapes the future-pregnancy plan. [GTG 55]'] },
        ],
        trap: '{r:Never diagnose stillbirth with a Pinard or Doppler.} In one series, 22 of 70 late pregnancies with inaudible heart sounds had viable fetuses - real-time ultrasound, plus a second opinion. [GTG 55, D and GPP]',
        flags: [
            'Delay beyond {b:48 hours} with a retained pregnancy: DIC risk rises - test coagulation. [GTG 55, D]',
            'Postpartum VTE risk is up to {r:six times} higher after late IUFD. [GTG 55]',
        ],
        walk: [
            { q: 'Suspected late IUFD (after 24+0 weeks)?', sub: 'Absent or reduced movements, or no heartbeat found. [GTG 55]', yes: 1, no: 6 },
            { q: 'Real-time ultrasound performed?', sub: 'Auscultation and CTG must not be used to diagnose. [GTG 55, D]', yes: 2, no: 7 },
            { q: 'Confirmed with a second opinion?', sub: 'Repeat the scan if she reports movements. [GTG 55, GPP]', yes: 3, no: 7 },
            { q: 'Scarred uterus?', sub: 'Previous caesarean or transmural scar. [GTG 55, D]', yes: 5, no: 4 },
            { end: 'Vaginal birth for most: mifepristone 200 mg then misoprostol by gestation. Only if well with intact membranes and no evidence of DIC, discuss a short delay; test for DIC beyond 48 hours. If unwell or at risk of deterioration, advise prompt steps towards birth. [GTG 55]', tone: 'blue' },
            { end: 'Individualised plan with an experienced obstetrician; no specific misoprostol regimen can be recommended beyond 28+0 with a scar; more than two caesareans: safety unknown. [GTG 55, D]', tone: 'amber' },
            { end: 'Not IUFD - manage the underlying concern. [GTG 55]', tone: 'green' },
            { end: 'Arrange real-time ultrasound now and obtain a second opinion. [GTG 55, D and GPP]', tone: 'teal' },
        ],
        quiz: { q: 'A woman at 31 weeks reports no fetal movements for a day, and a handheld Doppler finds no heartbeat. What comes next?', opts: ['Diagnose IUFD and plan induction', 'Real-time ultrasound before any diagnosis', 'Reassure and recheck in a week', 'Immediate caesarean'], a: 1, why: 'Auscultation and CTG must not be used to diagnose late IUFD - real-time ultrasound is essential, with a second opinion to minimise error. [GTG 55, D and GPP]', ref: 'RCOG GTG 55' },
        pearls: [
            '{c:Diagnose} by real-time ultrasound only, plus a second opinion. [GTG 55, D and GPP]',
            '{c:Birth:} vaginal for most; mifepristone then misoprostol by gestation. [GTG 55, D and B]',
            '{c:Investigate fully:} a cause in up to {g:three-quarters}. [GTG 55, B]',
            '{c:After:} VTE risk up to {r:six times} higher; discuss lactation care; no dopamine agonist with hypertension or pre-eclampsia. [GTG 55; MHRA 2024]',
        ],
    },
    {
        id: 42, title: 'Vasa praevia', sub: 'Unprotected fetal vessels - diagnose antenatally, deliver by caesarean', cat: 'Antenatal', code: 'GTG 27b', checked: '10 Dec 2026',
        src: 'RCOG GTG 27b (2018, reviewed 2024)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/vasa-praevia-diagnosis-and-management-green-top-guideline-27b',
        blocks: [
            { k: 'trigger', text: 'Fetal vessels running unprotected in the membranes over the cervix. If they rupture, fetal mortality is at least 60% despite urgent caesarean; with antenatal diagnosis and planned caesarean, survival exceeds 95%.' },
            { k: 'step', chip: 'RISK', sub: 'WHO TO SCAN', lines: [
                '{c:Prevalence:} about 1 in 1200-5000 pregnancies; in the AMOSS cohort, 55 of 58 prenatally diagnosed women had at least one risk factor. [GTG 27b]',
                '{c:Risk factors:} velamentous cord insertion ({b:62%}), low-lying placenta ({b:60%}), succenturiate lobe, IVF, multiple pregnancy. [GTG 27b]',
                '{c:At the anomaly scan:} document the placental cord insertion site when technically possible. [GTG 27b]',
                '{c:Screening:} no universal screening - targeted transvaginal colour Doppler for higher-risk pregnancies. [GTG 27b, D]',
            ], more: [
                {"h": "What the vessels connect", "lines": ["Type I connects to a velamentous cord insertion; type II connects placental tissue to an accessory or succenturiate lobe. The fetal vessels run unprotected in membranes. [GTG 27b Summary]", "RCOG finds insufficient evidence for universal screening. Targeted assessment has been investigated, but its benefit–harm balance is not established. [GTG 27b section 6]"]},
            ] },
            { k: 'step', chip: 'SCAN', sub: 'DIAGNOSIS', lines: [
                '{c:Transvaginal colour Doppler} at the anomaly scan is highly accurate with a low false-positive rate; combining transabdominal and transvaginal gives the best accuracy. [GTG 27b, B]',
                '{c:Confirm persistence:} about {g:20%} of second-trimester diagnoses resolve - re-scan in the third trimester (around {b:32 weeks}, especially with a low-lying placenta) to avoid unnecessary admissions and caesareans. [GTG 27b]',
            ], more: [
                {"h": "Why a repeat scan can change the plan", "lines": ["Combine transabdominal and transvaginal colour Doppler for best diagnostic accuracy. Confirm persistence in the third trimester before making admission or planned birth decisions. [GTG 27b sections 5, 7]", "A low-lying placenta at the anomaly scan can remain a vasa praevia risk marker even when the placenta is no longer low-lying on follow-up. [GTG 27b section 6]"]},
            ] },
            { k: 'step', chip: 'PLAN', sub: 'DELIVERY', lines: [
                '{c:Corticosteroids} from {b:32 weeks} because of the preterm birth risk. [GTG 27b]',
                '{c:Prophylactic admission:} individualise from {b:30-32 weeks} - weigh multiple pregnancy, antenatal bleeding and threatened preterm labour. [GTG 27b]',
                '{c:Planned caesarean at} {b:34-36 weeks} in asymptomatic confirmed vasa praevia - deliver before membrane rupture and ideally before labour, while limiting iatrogenic prematurity. [GTG 27b, D]',
            ], more: [
                {"h": "Individualise admission and planned birth", "lines": ["The goal is birth before membrane rupture and ideally before labour while limiting iatrogenic prematurity. The 34–36-week window in the guideline is for asymptomatic confirmed cases, not an instruction to wait if labour or rupture occurs. [GTG 27b sections 7, 8]", "Use antenatal bleeding, threatened preterm labour and multiple pregnancy when deciding whether admission from 30–32 weeks is appropriate. [GTG 27b section 7]"]},
            ] },
            { k: 'step', chip: 'RUPTURE', sub: 'EMERGENCY', lines: [
                '{c:Membranes rupture or labour starts} at a viable gestation: {r:caesarean without delay}. [GTG 27b]',
                '{c:Intrapartum clues:} pulsating fetal vessels felt through the os, or dark-red bleeding with acute fetal compromise after membrane rupture - treat as vasa praevia until proved otherwise. [GTG 27b]',
                '{c:Never delay delivery} to confirm the diagnosis when the fetus is compromised - exsanguination is fast. [GTG 27b]',
            ], more: [
                {"h": "Prepare for fetal blood loss", "lines": ["Dark-red bleeding with acute fetal compromise after rupture is a time-critical clue. Do not wait for diagnostic confirmation before urgent birth when fetal wellbeing is compromised. [GTG 27b sections 4, 7]", "Alert the neonatal resuscitation team and prepare for neonatal blood transfusion if needed. Send the placenta for pathological confirmation, particularly after stillbirth or acute fetal compromise. [GTG 27b section 4]"]},
            ] },
            { k: 'final', lines: ['Send the placenta for pathological examination to confirm the diagnosis, especially after stillbirth or acute fetal compromise. [GTG 27b]'] },
        ],
        trap: '{r:Amniotomy can rupture the vessels.} Undiagnosed vasa praevia plus artificial rupture of membranes is the disaster - think of it with any low-lying placenta or velamentous cord before reaching for the hook. [GTG 27b]',
        flags: [
            'Dark-red bleeding with acute fetal compromise after membrane rupture: vasa praevia until proved otherwise - {r:caesarean immediately}. [GTG 27b]',
            'Diagnosed at 20 weeks does not mean persistent: about 20% resolve - re-scan around {b:32 weeks}. [GTG 27b]',
        ],
        walk: [
            { q: 'Risk factors at the anomaly scan?', sub: 'Velamentous cord insertion, low-lying placenta, succenturiate lobe, IVF, multiple pregnancy. [GTG 27b]', yes: 1, no: 6 },
            { q: 'Transvaginal colour Doppler confirms vasa praevia?', sub: 'Combined transabdominal and transvaginal is most accurate. [GTG 27b, B]', yes: 2, no: 6 },
            { q: 'Still present on the third-trimester scan?', sub: 'About 20% resolve - re-scan around 32 weeks. [GTG 27b]', yes: 3, no: 7 },
            { q: 'Membranes ruptured or labour started?', sub: 'At a viable gestation. [GTG 27b]', yes: 5, no: 4 },
            { end: 'Steroids from 32 weeks; individualise admission from 30-32; planned caesarean at 34-36 weeks, before labour. [GTG 27b, D]', tone: 'blue' },
            { end: 'Caesarean without delay - never wait to confirm the diagnosis when the fetus is compromised. [GTG 27b]', tone: 'red' },
            { end: 'Routine care; document the cord insertion site at the anomaly scan. [GTG 27b]', tone: 'green' },
            { end: 'Resolved on re-scan - manage as standard care. [GTG 27b]', tone: 'teal' },
        ],
        quiz: { q: 'During induction for a low-lying placenta, the membranes are ruptured and dark-red blood appears with a pathological CTG. What is the diagnosis and action?', opts: ['Abruption - await clotting results', 'Vasa praevia - immediate caesarean', 'Heavy show - observe', 'Uterine rupture - laparotomy'], a: 1, why: 'Dark-red bleeding with acute fetal compromise after membrane rupture is vasa praevia until proved otherwise - deliver without delay; fetal mortality from rupture is at least 60%. [GTG 27b]', ref: 'RCOG GTG 27b' },
        pearls: [
            '{c:Rupture:} fetal mortality at least {r:60%}; antenatal diagnosis plus planned caesarean: survival over {g:95%}. [GTG 27b]',
            '{c:Risk factors:} velamentous cord, low-lying placenta, succenturiate lobe, IVF, multiples. [GTG 27b]',
            '{c:Re-scan around} {b:32 weeks} - about 20% resolve. [GTG 27b]',
            '{c:Plan:} steroids from 32 weeks; caesarean at {b:34-36 weeks}. [GTG 27b, D]',
        ],
    },
    {
        id: 43, title: 'Recurrent miscarriage', sub: 'The narrowed 2023 work-up and what actually helps', cat: 'Early pregnancy', code: 'GTG 17', checked: '10 Dec 2026',
        src: 'RCOG GTG 17 (2023, 4th edition)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/recurrent-miscarriage-green-top-guideline-no-17',
        blocks: [
            { k: 'trigger', text: 'Three or more first-trimester losses - but evaluate after two when losses look pathological rather than sporadic. The 2023 edition narrows the work-up: acquired thrombophilia, tissue karyotyping, uterine imaging, and supportive care.' },
            { k: 'step', chip: 'TEST', sub: 'INVESTIGATE', lines: [
                '{c:Acquired thrombophilia} (lupus anticoagulant, anticardiolipin antibodies) before pregnancy. [GTG 17, C]',
                '{c:Do NOT routinely test} protein C, antithrombin or MTHFR; after second-trimester loss, Factor V Leiden, prothrombin gene and protein S may be offered, ideally in research. [GTG 17, C]',
                '{c:Pregnancy tissue cytogenetics} from the {b:third} miscarriage and in any second-trimester loss; parental karyotyping if tissue shows an unbalanced structural abnormality or indicated tissue testing failed or no sample is available. [GTG 17, D and GPP]',
                '{c:Uterine assessment,} ideally 3D ultrasound; consider septum resection for recurrent first- or second-trimester loss, within audit or research. [GTG 17, B and C]',
                '{c:Thyroid function and TPO antibodies;} {r:no thyroxine} for euthyroid TPO-positive women. [GTG 17, C and A]',
            ], more: [
                {"h": "ORDER TESTS THAT CAN CHANGE THE PLAN", "lines": ["If suspected, confirm persistent antiphospholipid antibodies with tests at least 12 weeks apart and at least 6 weeks after miscarriage. Interpret with the clinical history. [GTG 17]", "Offer tissue testing from the third loss or any second-trimester loss. A failed or unavailable indicated sample, or an unbalanced structural finding, can prompt parental testing. [GTG 17]"]},
            ] },
            { k: 'step', chip: 'AVOID', sub: 'NOT ROUTINE', lines: [
                '{c:No immunological screening} (HLA, cytokines, NK cells), infection screening or sperm DNA testing outside research. [GTG 17, C]',
                '{c:No routine PGT-A} in unexplained recurrent miscarriage - cost and potential risk without supporting data. [GTG 17, C]',
            ], more: [
                {"h": "EXPLAIN WHY MORE TESTS MAY NOT HELP", "lines": ["Do not routinely add NK-cell, infection, sperm DNA or broad inherited thrombophilia tests. Selected testing after second-trimester loss is a different question. [GTG 17]", "Discuss what an unexplained result means. It does not create an indication for empirical aspirin, heparin or routine PGT-A. [GTG 17]"]},
            ] },
            { k: 'step', chip: 'MANAGE', sub: 'TREATMENT', lines: [
                '{c:Lifestyle:} BMI 19-25, stop smoking, limit alcohol, caffeine under {b:200 mg/day}. [GTG 17, D]',
                '{c:Antiphospholipid syndrome:} aspirin {b:plus heparin} from a positive test until at least {b:34 weeks}, after discussing benefits and risks. [GTG 17, B]',
                '{c:Unexplained recurrent miscarriage:} {r:no aspirin or heparin}. [GTG 17, B]',
                '{c:Early bleeding with prior miscarriage:} offer vaginal micronised progesterone {b:400 mg twice daily} when a scan confirms an intrauterine pregnancy. Continue to {b:16 completed weeks} if a fetal heartbeat is confirmed. [NG126 1.5.2–3; GTG 17]',
                '{c:Unexplained:} supportive care, ideally in a dedicated recurrent miscarriage clinic. [GTG 17, C]',
            ], more: [
                {"h": "MAKE A PLAN FOR THE NEXT POSITIVE TEST", "lines": ["Agree a contact for early pregnancy and bleeding. For bleeding after at least one loss, establish pregnancy location by scan before offering progesterone; continue to 16 completed weeks only once a heartbeat is confirmed. [NG126 1.5.2–3]", "For confirmed APS, agree the aspirin and heparin plan with the team. Otherwise give supportive care and consider a dedicated recurrent-miscarriage clinic. [GTG 17]"]},
            ] },
            { k: 'final', lines: ['Definition: three or more first-trimester miscarriages - but clinicians are encouraged to evaluate after two when the losses look pathological rather than sporadic. [GTG 17]'] },
        ],
        trap: '{r:Widely ordered tests are not recommended.} Inherited thrombophilia screens, NK-cell panels and empirical aspirin or heparin for unexplained loss are out; acquired thrombophilia testing, tissue karyotyping and supportive care are in. [GTG 17, B and C]',
        flags: [
            'Antiphospholipid syndrome: aspirin plus heparin until at least {b:34 weeks} - but the same drugs are not for unexplained loss. [GTG 17, B]',
            'Second-trimester loss: always send pregnancy tissue for cytogenetics. [GTG 17, D]',
        ],
        walk: [
            { q: 'Two or more miscarriages with a pathological pattern?', sub: 'The formal definition is three first-trimester losses; evaluate after two when losses look pathological. [GTG 17]', yes: 1, no: 6 },
            { q: 'Antiphospholipid syndrome confirmed?', sub: 'Lupus anticoagulant or anticardiolipin antibodies, tested before pregnancy. [GTG 17, C]', yes: 3, no: 2 },
            { q: 'Bleeding in early pregnancy now?', sub: 'With unexplained recurrent miscarriage. [GTG 17, B]', yes: 4, no: 5 },
            { end: 'Aspirin plus heparin from the positive test until at least 34 weeks. [GTG 17, B]', tone: 'blue' },
            { end: 'Confirm an intrauterine pregnancy on scan before offering vaginal micronised progesterone 400 mg twice daily. Continue to 16 completed weeks only if a fetal heartbeat is confirmed. [NG126 1.5.2–3]', tone: 'teal' },
            { end: 'Supportive care in a dedicated recurrent miscarriage clinic; no aspirin or heparin for unexplained loss; tissue karyotyping from the third loss and any second-trimester loss. [GTG 17, C, B and D]', tone: 'green' },
            { end: 'Sporadic loss: lifestyle advice and reassurance - BMI 19-25, no smoking, caffeine under 200 mg/day. [GTG 17, D]', tone: 'green' },
        ],
        quiz: { q: 'A couple with three first-trimester losses and negative antiphospholipid testing ask for aspirin and heparin "just in case". What does GTG 17 say?', opts: ['Start both - no harm', 'Do not give aspirin or heparin for unexplained recurrent miscarriage', 'Heparin alone until 12 weeks', 'Aspirin alone until 12 weeks'], a: 1, why: 'Aspirin and heparin are for antiphospholipid syndrome; for unexplained recurrent miscarriage they are not recommended - offer supportive care in a dedicated clinic. [GTG 17, B and C]', ref: 'RCOG GTG 17' },
        pearls: [
            '{c:Test:} acquired thrombophilia, tissue karyotype from the 3rd loss, 3D uterine scan, TFTs and TPO. [GTG 17, B, C and D]',
            '{c:Not routine:} protein C, antithrombin, MTHFR, NK cells, sperm DNA. [GTG 17, C]',
            '{c:APS:} aspirin plus heparin until {b:34 weeks}. [GTG 17, B]',
            '{c:Early bleeding and previous loss:} offer vaginal micronised progesterone {b:400 mg twice daily} once an intrauterine pregnancy is confirmed; continue to {b:16 completed weeks} if a heartbeat is confirmed. [NG126 1.5.2–3]',
        ],
    },
    {
        id: 44, title: 'Gestational trophoblastic disease', sub: 'Molar pregnancy: evacuation, registration, hCG follow-up', cat: 'Early pregnancy', code: 'GTG 38', checked: '10 Dec 2026',
        src: 'RCOG GTG 38 (2020)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/gestational-trophoblastic-disease-green-top-guideline-no-38',
        blocks: [
            { k: 'trigger', text: 'Irregular bleeding with a positive pregnancy test and a suggestive scan is the classic presentation. The diagnosis is histological, and every molar pregnancy is registered with a UK GTD centre for hCG follow-up.' },
            { k: 'step', chip: 'PRESENT', sub: 'WHO AND HOW', lines: [
                '{c:Incidence:} about {b:1 in 714} UK live births; higher in Asian women (1 in 387) and at extremes of age - over 50, 1 in 8 pregnancies. GTN after a live birth: about 1 in 50,000. [GTG 38]',
                '{c:Presentation:} irregular vaginal bleeding, positive pregnancy test, supportive ultrasound; less often hyperemesis, excessive uterine enlargement, hyperthyroidism, early-onset pre-eclampsia, theca lutein cysts. [GTG 38, C]',
                '{c:Biology:} complete moles are diploid and androgenic with no fetal tissue; partial moles are usually triploid with fetal tissue. [GTG 38]',
            ], more: [
                {"h": "CONSIDER THE DIAGNOSIS AFTER ANY PREGNANCY", "lines": ["The classic molar ultrasound features may not be present, especially with a partial mole. Use the history, examination and histology pathway rather than excluding it on scan alone. [RCOG GTG 38]", "After a pregnancy event, prolonged bleeding warrants pregnancy testing and evaluation. GTN can follow a non-molar pregnancy as well as a mole. [RCOG GTG 38]"]},
            ] },
            { k: 'step', chip: 'CONFIRM', sub: 'DIAGNOSIS', lines: [
                '{c:Definitive diagnosis is histological.} [GTG 38, D]',
                '{c:Ultrasound} suggests complete mole (sensitivity about 95% with classic criteria) but is weak for partial mole. [GTG 38]',
                '{c:Miscarriage tissue:} send for histology when no fetal parts were ever identified; advise a urine pregnancy test {b:3 weeks} after any miscarriage or medical abortion. [GTG 38, D]',
            ], more: [
                {"h": "MAKE SURE HISTOLOGY IS FOLLOWED UP", "lines": ["Send appropriate products of conception for histology and nominate who will check the result. If classification is uncertain, request specialist pathology review through the GTD pathway. [RCOG GTG 38]", "A persistently positive pregnancy test needs assessment for other causes, including ongoing pregnancy or ectopic pregnancy, rather than an automatic diagnosis of GTN. [RCOG GTG 38]"]},
            ] },
            { k: 'step', chip: 'EVACUATE', sub: 'REMOVAL', lines: [
                '{c:Suction curettage} is the method of choice for complete moles, and for partial moles unless fetal parts are too large (then medical removal). [GTG 38]',
                '{c:Anti-D prophylaxis} after removal. [GTG 38]',
                '{c:Do NOT start an oxytocic infusion before removal is complete} - tumour embolisation risk; if haemorrhage forces the issue, expedite surgery and weigh oxytocin against that risk. [GTG 38, D]',
                '{c:Repeat surgery:} consult the GTD referral centre {b:before} a second surgical removal in the same pregnancy, unless heavy bleeding with haemodynamic compromise forces urgency. [GTG 38, D]',
            ], more: [
                {"h": "PREPARE FOR BLEEDING AND AVOID AN AUTOMATIC RE-EVACUATION", "lines": ["Plan the procedure with experienced staff. Escalate bleeding and haemodynamic compromise immediately; avoid a routine oxytocic infusion before evacuation is complete. [RCOG GTG 38]", "Discuss suspected retained molar tissue with the GTD centre before repeat evacuation unless urgent haemorrhage prevents delay. [RCOG GTG 38]"]},
            ] },
            { k: 'step', chip: 'REGISTER', sub: 'FOLLOW-UP', lines: [
                '{c:Register every molar pregnancy} (complete, partial, twin with mole, atypical PSN, PSTT/ETT) with the UK GTD screening centres (Charing Cross, Sheffield, Dundee) for hCG follow-up. [GTG 38]',
                '{c:GTN signal:} a plateau or rise in serial hCG needs specialist assessment for GTN. Histology is not always required, but a single raised result or a steadily falling level is not by itself diagnostic. [GTG 38; Sheffield GTD centre]',
                '{c:After any pregnancy event:} urine hCG for bleeding lasting more than {b:8 weeks}; consider referral for persistently elevated hCG after ectopic is excluded. [GTG 38]',
                '{r:Never biopsy vaginal secondary deposits} - major haemorrhage risk. [GTG 38]',
            ], more: [
                {"h": "FOLLOW THE CENTRE’S CURRENT HCG SCHEDULE", "lines": ["Register every mole. Current UK screening-centre practice permits discharge after a confirmatory normal sample four weeks later if complete-mole hCG normalised within 56 days; slower normalisation still requires six months from normalisation. Confirm the patient’s schedule with the centre. [Sheffield GTD centre; NHS Scotland 2026]", "Partial mole: confirm normal hCG with a second sample at least four weeks later. Older GTG 38 recommends six months from evacuation for rapidly normalising complete moles; distinguish that exam wording from current centre practice. [RCOG GTG 38; Sheffield GTD centre]"]},
            ] },
            { k: 'route', title: 'SPECIAL SITUATIONS', lines: [
                '{c:Twin with coexisting mole:} refer to fetal medicine and GTD centres; counsel on early fetal loss (40%) and premature birth (36%); UK series show 51% baby survival and no increase in GTN risk. [GTG 38]',
                '{c:PSTT/ETT:} all women registered with and cared for in a GTD centre. [GTG 38]',
                '{c:Ectopic molar pregnancy:} manage as any ectopic; send tissue for expert pathological review. [GTG 38]',
            ], more: [
                {"h": "KEEP SPECIALIST REVIEW IN THE PLAN", "lines": ["A viable fetus with a coexisting mole requires joint fetal medicine and GTD counselling. Discuss maternal complications, fetal loss and prematurity without assuming pregnancy continuation is impossible. [RCOG GTG 38]", "Provide written support and explain that another pregnancy can obscure hCG interpretation. Advise deferring pregnancy until follow-up is complete, with separate advice for anyone who has received chemotherapy. [RCOG GTG 38]"]},
            ] },
            { k: 'final', lines: ['Contraception after molar pregnancy follows FSRH guidance; support through GTD nurse specialists and molarpregnancy.co.uk. [GTG 38]'] },
        ],
        trap: '{r:Do not reach for the oxytocic before evacuation is complete.} An oxytocic infusion during molar evacuation risks tumour embolisation - finish the removal first, then weigh oxytocin if bleeding. [GTG 38, D]',
        flags: [
            'Bleeding over {b:8 weeks} after any pregnancy event: urine hCG - GTN can follow a non-molar pregnancy. [GTG 38]',
            'Vaginal metastases: {r:never biopsy} - they bleed catastrophically. [GTG 38]',
        ],
        walk: [
            { q: 'Molar pregnancy suspected or diagnosed?', sub: 'Bleeding, positive test, suggestive ultrasound; definitive diagnosis is histological. [GTG 38, D]', yes: 1, no: 5 },
            { q: 'Histology after suction curettage confirms a mole?', sub: 'Complete or partial; anti-D after removal; no oxytocic before removal is complete. [GTG 38, D]', yes: 2, no: 6 },
            { q: 'hCG normalising after registration?', sub: 'Follow-up through a UK GTD screening centre. [GTG 38]', yes: 4, no: 3 },
            { end: 'Persistent hCG elevation defines GTN - refer to the GTD centre; histology is not required for GTN. [GTG 38]', tone: 'red' },
            { end: 'GTN is uncommon (under 1%) when hCG normalised within 8 weeks; complete the centre follow-up schedule. [GTG 38]', tone: 'green' },
            { q: 'Bleeding more than 8 weeks after any pregnancy event?', sub: 'Miscarriage, termination, ectopic or live birth. [GTG 38]', yes: 7, no: 6 },
            { end: 'Routine care; urine pregnancy test 3 weeks after miscarriage or medical abortion when no fetal parts were identified. [GTG 38]', tone: 'teal' },
            { end: 'Urine hCG - persistent elevation after any pregnancy event risks GTN; refer. [GTG 38]', tone: 'amber' },
        ],
        quiz: { q: 'During suction evacuation of a complete mole, bleeding increases mid-procedure. What is the rule on oxytocics?', opts: ['Start an oxytocin infusion immediately', 'Do not start an oxytocic until removal is complete', 'Give methotrexate now', 'Abandon the procedure'], a: 1, why: 'An oxytocic infusion before removal is complete risks tumour embolisation - expedite the surgery and weigh oxytocin only if haemorrhage forces the issue. [GTG 38, D]', ref: 'RCOG GTG 38' },
        pearls: [
            '{c:Diagnosis:} histological; register {b:every} molar pregnancy with a GTD centre. [GTG 38, D]',
            '{c:Evacuation:} suction curettage; anti-D; {r:no oxytocic before removal is complete}. [GTG 38, D]',
            '{c:GTN signal:} persistent hCG; under {g:1%} risk if hCG normalised within 8 weeks. [GTG 38]',
            '{c:After any pregnancy event:} urine hCG for bleeding over {b:8 weeks}. [GTG 38]',
        ],
    },
    {
        id: 45, title: 'Endometrial hyperplasia', sub: 'Atypia decides: progestogen or hysterectomy', cat: 'Gynaecology', code: 'GTG 67', checked: '10 Dec 2026',
        src: 'RCOG/BSGE GTG 67 (2016)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/management-of-endometrial-hyperplasia-green-top-guideline-no-67',
        blocks: [
            { k: 'trigger', text: 'One question drives everything: atypia or not. Without atypia, under 5% progress over 20 years - treat with progestogen. With atypia, think hysterectomy.' },
            { k: 'step', chip: 'BIOPSY', sub: 'CLASSIFY', lines: [
                '{c:Outpatient biopsy} is the backbone of diagnosis and surveillance; diagnostic hysteroscopy when biopsy fails, is non-diagnostic, or suspicion is high. [GTG 67]',
                '{c:WHO 2014 classification:} hyperplasia without atypia versus atypical hyperplasia. Without atypia: under {g:5%} progress to cancer over 20 years, and most regress spontaneously. [GTG 67]',
                '{c:Not routine:} CT or diffusion-weighted MRI for assessment. [GTG 67]',
            ], more: [
                {"h": "TARGET FOCAL DISEASE", "lines": ["Obtain histology before labelling hyperplasia. If a polyp or other focal lesion is seen, use direct hysteroscopic visualisation and sampling rather than relying on blind sampling alone. [RCOG GTG 67]", "If the outpatient specimen is inadequate but symptoms or suspicion persist, arrange diagnostic hysteroscopy with sampling. [RCOG GTG 67]"]},
            ] },
            { k: 'route', title: 'WITHOUT ATYPIA', lines: [
                '{c:Progestogens beat observation;} the {b:LNG-IUS} is first line - more effective than oral progestogens. [GTG 67]',
                '{c:Declining the LNG-IUS:} continuous oral progestogen - medroxyprogesterone 10-20 mg/day or norethisterone 10-15 mg/day. {r:Cyclical progestogens should not be used.} [GTG 67]',
                '{c:Duration:} minimum {b:6 months}; keep the LNG-IUS up to {b:5 years} when tolerated and fertility is not wanted. [GTG 67]',
                '{c:Surveillance:} biopsies at least {b:6-monthly}, and two consecutive negative biopsies before discharge. BMI 35+ or after oral treatment: consider annual biopsies long-term. [GTG 67]',
                '{c:Hysterectomy is not first line} - for progression to atypia, no regression despite 12 months of treatment, relapse, persistent bleeding, or declining surveillance. [GTG 67, C]',
            ], more: [
                {"h": "MAKE A SURVEILLANCE PLAN AT THE START", "lines": ["Discuss reversible risks and the difference between observation and progestogen treatment. Even if bleeding improves, confirm regression on biopsy. [RCOG GTG 67]", "For BMI 35 or higher or after oral progestogen, obtain six-monthly biopsies; after two negatives, consider annual long-term surveillance. Explain when recurrent bleeding needs reassessment. [RCOG GTG 67]"]},
            ] },
            { k: 'route', title: 'ATYPICAL HYPERPLASIA', lines: [
                '{c:Total hysterectomy} because of the risk of underlying malignancy or progression; lymphadenectomy is not routine. [GTG 67, B]',
                '{c:Fertility wanted or unfit for surgery:} specialist-led progestogen treatment with close hysteroscopic surveillance, after counselling about the cancer risk. [GTG 67, B]',
            ], more: [
                {"h": "ATYPIA NEEDS AN MDT PLAN", "lines": ["Before conservative management, investigate for invasive endometrial cancer and coexisting ovarian cancer and discuss the case in the multidisciplinary team. [RCOG GTG 67]", "When the uterus is retained, biopsy every three months until two consecutive negative biopsies. If regression is confirmed and the patient is asymptomatic, continue six- to twelve-monthly biopsies until hysterectomy. [RCOG GTG 67]"]},
            ] },
            { k: 'route', title: 'SPECIAL SITUATIONS', lines: [
                '{c:HRT:} {r:never oestrogen-only with a uterus}; hyperplasia on sequential HRT: change to continuous progestogen (LNG-IUS or continuous combined HRT). [GTG 67, GPP]',
                '{c:Tamoxifen:} warn about hyperplasia and cancer risk and to report abnormal bleeding; routine LNG-IUS is not recommended (uncertain effect on breast cancer recurrence). [GTG 67, A and GPP]',
                '{c:Surgery:} offer bilateral salpingo-oophorectomy to postmenopausal women; laparoscopic approach preferable; {r:endometrial ablation is not recommended}. [GTG 67, C]',
            ], more: [
                {"h": "REVIEW WHY THE PATIENT IS TAKING HRT OR TAMOXIFEN", "lines": ["Reassess the HRT regimen and need for endometrial protection. In a patient with hyperplasia on tamoxifen, discuss management and whether to continue it with the breast cancer team. [RCOG GTG 67]", "Do not use ablation to treat hyperplasia: residual endometrium can remain and subsequent sampling can be difficult. [RCOG GTG 67]"]},
            ] },
            { k: 'final', lines: ['Address reversible drivers - obesity above all - alongside treatment, and tell every woman to re-present if abnormal bleeding recurs after treatment. [GTG 67]'] },
        ],
        trap: '{r:Cyclical progestogens do not work for hyperplasia.} Continuous regimens only - LNG-IUS first line, or daily oral progestogen - for a minimum of 6 months. [GTG 67]',
        flags: [
            'Atypical hyperplasia means a real risk of underlying cancer: total hysterectomy unless fertility-sparing care is chosen with eyes open. [GTG 67, B]',
            'Bleeding recurring after treatment: re-refer - it may signal relapse. [GTG 67]',
        ],
        walk: [
            { q: 'Atypia on biopsy?', sub: 'WHO 2014 classification: with or without atypia. [GTG 67]', yes: 3, no: 1 },
            { q: 'Surveillance acceptable and no hysterectomy indication?', sub: 'Progression, no regression at 12 months, relapse or persistent bleeding point to surgery. [GTG 67, C]', yes: 4, no: 2 },
            { q: 'A hysterectomy indication present?', sub: 'Without atypia, surgery is not first line. [GTG 67, C]', yes: 5, no: 4 },
            { q: 'Fertility wanted or unfit for surgery?', sub: 'Counsel about the risk of underlying cancer. [GTG 67, B]', yes: 6, no: 5 },
            { end: 'LNG-IUS first line (or continuous oral progestogen), minimum 6 months; 6-monthly biopsies until two consecutive negatives. [GTG 67]', tone: 'blue' },
            { end: 'Total hysterectomy; offer BSO if postmenopausal, laparoscopic approach preferred, no ablation, no routine lymphadenectomy. [GTG 67, B and C]', tone: 'teal' },
            { end: 'Specialist-led progestogen with close hysteroscopic surveillance after counselling. [GTG 67, B]', tone: 'amber' },
        ],
        quiz: { q: 'A 44-year-old with hyperplasia without atypia declines the LNG-IUS. What is the recommended medical regimen?', opts: ['Cyclical progestogen on days 14-25', 'Continuous oral progestogen for at least 6 months', 'Oestrogen-only HRT', 'Watchful waiting with yearly biopsy'], a: 1, why: 'Continuous oral progestogen (medroxyprogesterone 10-20 mg/day or norethisterone 10-15 mg/day) for a minimum of 6 months; cyclical regimens are less effective and should not be used. [GTG 67]', ref: 'RCOG GTG 67' },
        pearls: [
            '{c:Without atypia:} under {g:5%} progress; LNG-IUS first line for at least {b:6 months}. [GTG 67]',
            '{c:Atypical:} total hysterectomy. [GTG 67, B]',
            '{c:Discharge:} two consecutive negative {b:6-monthly} biopsies. [GTG 67]',
            '{c:Never:} cyclical progestogens, endometrial ablation, oestrogen-only HRT with a uterus. [GTG 67]',
        ],
    },
    {
        id: 46, title: 'Chronic pelvic pain', sub: 'Think beyond gynaecology; treat before you scope', cat: 'Gynaecology', code: 'GTG 41', checked: '10 Dec 2026',
        src: 'RCOG GTG 41 (2012; third edition in development)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/the-initial-management-of-chronic-pelvic-pain-green-top-guideline-no-41',
        blocks: [
            { k: 'trigger', text: 'Six months of lower abdominal or pelvic pain, not occurring only with menstruation or intercourse and not in pregnancy. It is a symptom, not a diagnosis - and it presents as often as migraine or low-back pain.' },
            { k: 'step', chip: 'ASSESS', sub: 'THINK BEYOND GYNAECOLOGY', lines: [
                '{c:Consider} gastrointestinal (IBS), urological (interstitial cystitis), musculoskeletal, neurological and psychological contributors from the first consultation. [GTG 41]',
                '{c:Cyclical pain} varying markedly with the cycle is likely hormonally driven (endometriosis or adenomyosis); the cardinal triad is dysmenorrhoea, dyspareunia and chronic pelvic pain. [GTG 41, D]',
                '{c:Enquire about} psychological and social issues; physiotherapy and psychology-based programmes show sustained benefit. [GTG 41]',
                '{c:CA125} when bloating, early satiety, pelvic pain or urinary urgency are persistent or frequent - particularly new IBS-type symptoms over age {b:50}. [GTG 41]',
            ], more: [
                {"h": "BUILD A PAIN HISTORY, NOT A SINGLE-ORGAN DIAGNOSIS", "lines": ["Ask about timing, triggers, cycle pattern, bladder and bowel symptoms, sexual pain, daily function and what the patient thinks is happening. Multiple causes can coexist. [RCOG GTG 41]", "New red flags or possible pregnancy need their own timely assessment. Do not attribute unexplained symptoms to a pre-existing pain diagnosis. [RCOG GTG 41; NICE NG73]"]},
            ] },
            { k: 'step', chip: 'SCAN', sub: 'IMAGING', lines: [
                '{c:TVS soft markers} (site-specific tenderness, poor ovarian mobility) raise the probability of finding pathology from {b:58% to 73%}; without them it falls to 20%. [GTG 41]',
                '{c:TVS and MRI} both detect adenomyosis well; MRI lacks sensitivity for small endometriotic deposits. [GTG 41]',
            ], more: [
                {"h": "NORMAL IMAGING IS NOT AN EXCLUSION TEST", "lines": ["Offer transvaginal ultrasound for suspected endometriosis even with a normal examination. If unsuitable or declined, consider transabdominal ultrasound. [NICE NG73]", "Use specialist ultrasound or pelvic MRI to assess suspected deep endometriosis and its extent. A normal result does not rule out endometriosis. [NICE NG73]"]},
            ] },
            { k: 'step', chip: 'TRIAL', sub: 'TREAT FIRST', lines: [
                '{c:Cyclical pain:} offer a combined pill or progestogen for suspected endometriosis if suitable. Arrange ultrasound and any indicated referral in parallel; do not require a fixed trial before referral. [NICE NG73]',
                '{c:IBS symptoms:} trial of antispasmodics and dietary modification. [GTG 41, A and C]',
                '{c:Analgesia} from the start; if pain is not adequately controlled, refer to a pain management team or specialist pelvic pain clinic. [GTG 41]',
            ], more: [
                {"h": "TREAT AND INVESTIGATE IN PARALLEL", "lines": ["Agree what matters most to the patient, including pain relief, function and fertility. Hormonal treatment can reduce pain but is not a treatment to improve spontaneous conception. [NICE NG73]", "Refer when symptoms affect daily activities, persist or recur, or initial treatment is ineffective, unsuitable or not tolerated. Refer suspected deep disease or endometrioma to a specialist service. [NICE NG73]"]},
            ] },
            { k: 'step', chip: 'SCOPE', sub: 'LAPAROSCOPY', lines: [
                '{c:Diagnostic laparoscopy} is the only test that reliably diagnoses peritoneal endometriosis - discuss the risks, benefits and the possibility of negative findings beforehand. [GTG 41]',
                '{c:A negative laparoscopy} does not by itself improve pain, and IBS and adenomyosis are invisible at laparoscopy - it is not the end of assessment. [GTG 41]',
                '{c:Adhesions:} no evidence supports dividing fine adhesions; division of dense, vascular adhesions should be considered. [GTG 41]',
            ], more: [
                {"h": "EXPLAIN WHAT LAPAROSCOPY CAN AND CANNOT DO", "lines": ["Consider laparoscopy for suspected endometriosis even after normal ultrasound or MRI. If deep disease is suspected, arrange specialist imaging before operative laparoscopy. [NICE NG73]", "If systematic laparoscopy is normal, explain that endometriosis is unlikely and offer alternative symptom management. Revisit bladder, bowel and musculoskeletal contributors. [NICE NG73; RCOG GTG 41]"]},
            ] },
            { k: 'final', lines: ['Pelvic venous congestion remains controversial - no valid diagnostic test, but ovarian suppression treats the symptoms (GnRH agonists beat progestins in trials). [GTG 41]'] },
        ],
        trap: '{r:A negative laparoscopy is not the end of the assessment.} IBS, interstitial cystitis, adenomyosis and musculoskeletal causes are invisible through the scope - keep looking. [GTG 41]',
        flags: [
            'New IBS-type symptoms over age {b:50}: measure {r:CA125} - ovarian cancer can present this way. [GTG 41]',
            'Musculoskeletal causes are common: in one series, 20 of 26 laparoscopy-negative women had levator ani injuries on MRI. [GTG 41]',
        ],
        walk: [
            { q: 'Is the pain markedly cyclical?', sub: 'Hormonally driven pain suggests endometriosis or adenomyosis. [GTG 41, D]', yes: 3, no: 1 },
            { q: 'IBS or bladder symptoms prominent?', sub: 'They may be the cause, a component, or a consequence. [GTG 41]', yes: 4, no: 2 },
            { q: 'Soft markers on transvaginal scan?', sub: 'Site-specific tenderness or poor ovarian mobility. [GTG 41]', yes: 5, no: 6 },
            { end: 'Offer suitable initial hormonal treatment and arrange ultrasound and any indicated referral in parallel. [NICE NG73]', tone: 'blue' },
            { end: 'Trial of antispasmodics and dietary modification; assess for interstitial cystitis. [GTG 41, A and C]', tone: 'teal' },
            { end: 'Probability of pathology is high (73%) - discuss diagnostic laparoscopy, including the chance of negative findings. [GTG 41]', tone: 'amber' },
            { end: 'Analgesia, psychological and musculoskeletal assessment; refer to a pain team or pelvic pain clinic if uncontrolled. [GTG 41]', tone: 'green' },
        ],
        quiz: { q: 'A 29-year-old has cyclical pelvic pain, dysmenorrhoea and dyspareunia, with a normal transvaginal scan. What is the recommended next step?', opts: ['Immediate diagnostic laparoscopy', 'Offer suitable hormonal treatment and assess the need for referral', 'Adhesiolysis', 'Pelvic venous embolisation'], a: 1, why: 'Initial hormonal therapy can be offered if suitable. A normal scan does not exclude endometriosis; refer as indicated and consider laparoscopy even with normal imaging. [NICE NG73]', ref: 'NICE NG73' },
        pearls: [
            '{c:Definition:} {b:6 months} of pain, not only with periods or sex. [GTG 41]',
            '{c:Cyclical pain:} offer initial hormonal treatment when suitable without delaying imaging or an indicated referral. [NICE NG73]',
            '{c:IBS:} antispasmodics and dietary modification. [GTG 41, A and C]',
            '{c:Over 50 with new IBS-type symptoms:} {r:CA125}. [GTG 41]',
        ],
    },
    {
        id: 47, title: 'Premenstrual syndrome', sub: 'Diagnose with a diary; the treatment ladder from CBT to GnRH', cat: 'Gynaecology', code: 'GTG 48', checked: '10 Dec 2026',
        src: 'RCOG GTG 48 (2016, reviewed 2023)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/premenstrual-syndrome-management-green-top-guideline-no-48',
        blocks: [
            { k: 'trigger', text: 'Diagnose prospectively: two cycles of a symptom diary before any treatment. The ladder runs CBT and lifestyle, then a drospirenone pill or an SSRI, then percutaneous estradiol, then GnRH analogues - surgery only after a GnRH test of cure.' },
            { k: 'step', chip: 'DIARY', sub: 'DIAGNOSIS', lines: [
                '{c:Record symptoms prospectively} over {b:two cycles} with a symptom diary (for example the DRSP) before starting treatment - retrospective recall is unreliable. [GTG 48]',
                '{c:Diary inconclusive:} a GnRH analogue for {b:3 months} can give a definitive diagnosis. [GTG 48]',
                '{c:Severe PMS:} a multidisciplinary team - GP, gynaecologist with a PMS interest, mental health professional and dietician. [GTG 48]',
            ], more: [
                {"h": "SEPARATE PMS FROM A PERSISTENT DISORDER", "lines": ["Check whether daily scores show symptoms worsening before menstruation and a clear symptom-free interval afterwards. Persistent symptoms that worsen premenstrually suggest an underlying disorder with premenstrual exacerbation. [RCOG GTG 48]", "Record both symptoms and effects on daily life, work and relationships. A diary helps assess response as well as establish the pattern. [RCOG GTG 48]"]},
            ] },
            { k: 'step', chip: 'FIRST', sub: 'FIRST-LINE TREATMENT', lines: [
                '{c:CBT:} consider routinely for severe PMS. [GTG 48, A]',
                '{c:Drospirenone-containing combined pill:} a first-line pharmaceutical option; emerging data favour continuous over cyclical regimens. [GTG 48, B]',
                '{c:SSRIs:} first-line in severe PMS - luteal and continuous dosing both work; warn about nausea, insomnia, fatigue and reduced libido, and discontinue gradually. [GTG 48, A and B]',
                '{c:Progesterone and progestogens do not treat PMS} - there is good evidence they are not appropriate. [GTG 48, A]',
            ], more: [
                {"h": "MATCH INITIAL TREATMENT TO SYMPTOMS AND GOALS", "lines": ["Discuss CBT and an SSRI for severe symptoms. If considering a combined pill, check standard medical eligibility and contraception goals first. [RCOG GTG 48]", "Explain luteal or continuous SSRI use where suitable, discuss adverse effects and agree how to review symptom scores and tolerability. [RCOG GTG 48]"]},
            ] },
            { k: 'step', chip: 'ESCALATE', sub: 'SECOND-LINE', lines: [
                '{c:Percutaneous estradiol} for severe PMS, combined with cyclical progestogen for endometrial protection (micronised progesterone first choice for opposition, or the LNG-IUS). [GTG 48, A]',
                '{c:GnRH analogues:} highly effective - reserve for the most severe cases or for diagnosis; beyond {b:6 months} add-back therapy is required (continuous combined HRT or tibolone), with yearly bone density (DEXA) on long-term treatment. [GTG 48, A and D]',
                '{c:Low-dose luteal danazol} helps breast symptoms but risks {r:irreversible virilising effects} - advise contraception during treatment. [GTG 48, A]',
                '{c:Spironolactone} can treat the physical symptoms. [GTG 48, C]',
            ], more: [
                {"h": "SPECIALIST THERAPY NEEDS A SAFETY PLAN", "lines": ["Prescribe endometrial protection with estrogen therapy when the uterus is present. Explain that progestogen exposure can reintroduce symptoms for some patients. [RCOG GTG 48]", "With GnRH analogues, plan the expected trial duration, add-back therapy and bone monitoring before prolonged treatment. [RCOG GTG 48]"]},
            ] },
            { k: 'step', chip: 'LAST', sub: 'SURGERY', lines: [
                '{c:Hysterectomy with bilateral oophorectomy} only for severe PMS when medical management has failed or long-term GnRH analogues are required - {r:never without a preoperative GnRH analogue "test of cure"} and confirmation that HRT is tolerated. [GTG 48]',
            ], more: [
                {"h": "USE REVERSIBLE SUPPRESSION BEFORE IRREVERSIBLE SURGERY", "lines": ["Use a specialist GnRH analogue trial to establish whether ovarian suppression relieves severe symptoms and whether intended HRT is tolerated. [RCOG GTG 48]", "Discuss permanent loss of fertility and surgical menopause before proceeding and agree the plan for postoperative HRT if suitable. [RCOG GTG 48]"]},
            ] },
            { k: 'final', lines: ['Preconception: PMS typically abates during pregnancy. If an SSRI is used solely for PMS, discuss a planned taper with the prescriber. If there is another indication, review the benefits and risks of continuing or changing treatment individually; do not advise abrupt cessation. [GTG 48; NICE CG192]'] },
        ],
        trap: '{r:Do not prescribe progesterone or progestogens to treat PMS.} The evidence says they are not appropriate; the LNG-IUS has a role only in endometrial protection with estradiol, and it can initially cause PMS-type symptoms. [GTG 48, A]',
        flags: [
            'GnRH analogues beyond {b:6 months} need add-back therapy and yearly bone density measurement. [GTG 48, A and D]',
            'Danazol: irreversible virilising effects - contraception during treatment. [GTG 48, A]',
        ],
        walk: [
            { q: 'Symptoms confirmed prospectively?', sub: 'A symptom diary over two cycles before any treatment. [GTG 48]', yes: 1, no: 6 },
            { q: 'Severe PMS?', sub: 'Symptoms severe enough to justify pharmaceutical intervention. [GTG 48]', yes: 2, no: 5 },
            { q: 'Responded to first-line options?', sub: 'CBT, drospirenone pill, SSRI. [GTG 48, A and B]', yes: 5, no: 3 },
            { q: 'GnRH analogue needed?', sub: 'For the most severe cases or for diagnosis; highly effective but hypoestrogenic. [GTG 48, A]', yes: 4, no: 5 },
            { end: 'Add-back therapy beyond 6 months (continuous combined HRT or tibolone); yearly DEXA; surgery only after a GnRH test of cure. [GTG 48, A and D]', tone: 'amber' },
            { end: 'Maintain the effective treatment and review; percutaneous estradiol with cyclical progestogen is the second-line option. [GTG 48, A]', tone: 'blue' },
            { end: 'Start a symptom diary for two cycles (for example the DRSP) before any treatment. [GTG 48]', tone: 'teal' },
        ],
        quiz: { q: 'A woman with severe PMS asks for progesterone pessaries she read about online. What does GTG 48 say?', opts: ['A good first-line choice', 'Progesterone and progestogens are not appropriate PMS treatments', 'Effective only with oestrogen', 'Effective only in the luteal phase'], a: 1, why: 'There is good evidence that progesterone and progestogens are not appropriate treatments for PMS; first-line options are CBT, drospirenone-containing pills and SSRIs. [GTG 48, A and B]', ref: 'RCOG GTG 48' },
        pearls: [
            '{c:Diagnose:} {b:two cycles} of a prospective diary before treatment. [GTG 48]',
            '{c:First line:} CBT, drospirenone pill, SSRI. [GTG 48, A and B]',
            '{c:Not for PMS:} progesterone and progestogens. [GTG 48, A]',
            '{c:GnRH analogues:} add-back beyond {b:6 months}; yearly DEXA. [GTG 48, A and D]',
        ],
    },
    {
        id: 48, title: 'Urinary incontinence and prolapse', sub: 'Name the type, conservative first, MDT before any operation', cat: 'Contraception and urogynaecology', code: 'NG123', checked: '10 Dec 2026',
        src: 'NICE NG123 (2019)', href: 'https://www.nice.org.uk/guidance/ng123',
        blocks: [
            { k: 'trigger', text: 'Name the type first - stress, urgency or mixed - and treat the predominant one. Conservative measures come first, and every invasive procedure passes a local MDT and the national registry.' },
            { k: 'step', chip: 'NAME', sub: 'ASSESSMENT', lines: [
                '{c:Categorise} stress, urgency/overactive bladder or mixed, and treat the predominant type. [NG123]',
                '{c:Baseline:} urine dipstick for all and a bladder diary for at least {b:3 days}. Measure post-void residual if symptoms suggest voiding dysfunction or there is recurrent UTI; prefer bladder scan to catheterisation. Use a validated symptom and quality-of-life questionnaire when evaluating treatment. [NG123 1.3.5, 1.3.10–1.3.13]',
                '{c:Not routine:} pad tests, cystometry before primary surgery for clear-cut stress incontinence, Q-tip and Bonney tests, cystoscopy, and imaging other than ultrasound for residual. [NG123 1.3.14, 1.3.15, 1.3.19]',
                '{c:Refer:} persisting bladder or urethral pain, a palpable bladder after voiding, a pelvic mass, haematuria or recurrent unexplained UTI. [NG123]',
            ], more: [
                {"h": "Who needs urodynamics before surgery?", "lines": ["Before a first stress incontinence operation, omit multichannel cystometry when the history indicates stress or stress-predominant mixed incontinence and stress leakage is demonstrated on examination. [NG123 1.3.15]", "Perform it before stress incontinence surgery if urgency predominates or type is unclear, voiding dysfunction is suspected, anterior or apical prolapse is present, or she has had previous stress incontinence surgery. [NG123 1.3.16]"]},
            ] },
            { k: 'step', chip: 'CONSERVE', sub: 'FIRST LINE', lines: [
                '{c:Stress or mixed:} supervised pelvic floor muscle training for at least {b:3 months} - at least 8 contractions 3 times a day; it helps about half of women without surgical risk. [NG123 1.4.4, 1.4.5]',
                '{c:Urgency or mixed:} bladder training for at least {b:6 weeks}; add a medicine if benefit is unsatisfactory. [NG123 1.4.11, 1.4.12]',
                '{c:Lifestyle:} caffeine reduction for overactive bladder; weight loss if BMI over 30. [NG123 1.4.1, 1.4.3]',
                '{c:Vaginal oestrogen} for overactive bladder or prolapse with menopausal genitourinary symptoms. [NG123 1.4.37]',
            ], more: [
                {"h": "Check the contraction before prescribing exercises", "lines": ["Confirm a pelvic floor contraction by digital assessment before supervised training. If she cannot actively contract, consider electrical stimulation or biofeedback to support adherence; do not add stimulation routinely. [NG123 1.3.4, 1.4.8–1.4.10]", "Continue exercises if beneficial. For unusually high or low fluid intake, consider adjustment rather than advising every patient to restrict fluids. [NG123 1.4.2, 1.4.7]"]},
            ] },
            { k: 'step', chip: 'MEDICINES', sub: 'OVERACTIVE BLADDER', lines: [
                '{c:Anticholinergic} at the lowest acquisition cost; review at {b:4 weeks}; never flavoxate, propantheline or imipramine; no immediate-release oxybutynin in frail older women. [NG123 1.4.38]',
                '{c:Mirabegron} when antimuscarinics fail or are unsuitable. [NG123]',
                '{c:Duloxetine} is not first-line for stress incontinence; systemic HRT does not treat incontinence. [NG123]',
            ], more: [
                {"h": "Review drug burden and response", "lines": ["Before an anticholinergic, consider poor bladder emptying, cognitive impairment and total anticholinergic burden. Discuss the uncertainty about long-term cognitive effects. [NG123 1.4.25–1.4.27]", "Vibegron and mirabegron are NICE options when antimuscarinics are unsuitable, ineffective or have unacceptable side effects. Review earlier than 4 weeks if adverse effects are intolerable. [NG123 1.4.32, 1.4.39]"]},
            ] },
            { k: 'step', chip: 'REFRACTORY', sub: 'BOTULINUM AND BEYOND', lines: [
                '{c:Refractory overactive bladder:} urodynamics, then after local MDT review bladder-wall {b:botulinum toxin A} - start at {b:100 units}, review within 12 weeks, and only if she accepts possible self-catheterisation. [NG123 1.4.43, 1.4.44, 1.4.47, 1.4.48]',
                '{c:Escalation:} 200 units if 100 gave relief under 6 months; never toxin B; percutaneous sacral nerve stimulation after MDT review. [NG123 1.4.50, 1.4.51, 1.4.52]',
            ], more: [
                {"h": "Counsel before bladder-wall botulinum toxin", "lines": ["Discuss urinary tract infection and possible retention. Treat only if she will accept clean intermittent catheterisation if needed, or a temporary indwelling catheter if unable to self-catheterise. [NG123 1.4.46, 1.4.47]", "When urodynamics do not show detrusor overactivity, discuss with the local MDT; consider toxin A if symptoms persist despite non-surgical treatment and she does not want other invasive options. [NG123 1.4.43, 1.4.45]"]},
            ] },
            { k: 'step', chip: 'SURGERY', sub: 'STRESS INCONTINENCE', lines: [
                '{c:After failed conservative care:} offer a choice of colposuspension, autologous rectus fascial sling, or retropubic mid-urethral mesh sling - using the NICE decision aid, with honest mesh counselling (a {r:permanent implant}; complete removal may not be possible). [NG123 1.5.2]',
                '{c:Limits:} bulking agents only when other surgery is unsuitable; no transobturator route without specific clinical reasons; never anterior colporrhaphy or needle suspension for incontinence. [NG123 1.5.3, 1.5.10]',
            ], more: [
                {"h": "What to explain about bulking agents", "lines": ["Consider bulking agents when other surgery is unsuitable or unacceptable to her. Explain that they are permanent injectable materials, effects may wear off and repeat injections may be needed. [NG123 1.5.3]", "Explain the more limited evidence on long-term outcomes and possible lower effectiveness than the main surgical options. Give written details of the agent and injecting surgeon if used. [NG123 1.5.3, 1.5.4]"]},
            ] },
            { k: 'route', title: 'PROLAPSE', lines: [
                '{c:Options:} discuss {b:no treatment}; lifestyle advice; supervised pelvic floor training for {b:16 weeks} for symptomatic stage I-II; vaginal pessaries with clinic review every {b:6 months} for those at risk. [NG123 1.7.1, 1.7.5, 1.7.6, 1.7.9]',
                '{c:Surgery} when symptoms persist or she declines conservative care - but {r:do not add anti-incontinence surgery for a continent woman}; warn that de novo incontinence can follow anterior or apical repair. [NG123 1.8.1, 1.8.3, 1.8.4]',
                '{c:Technique:} anterior and posterior repair without mesh; review 6 months after prolapse surgery with examination for mesh exposure. [NG123 1.8.20, 1.8.23, 1.8.24]',
                '{c:After mesh:} new pain, exposure, infection or urinary, bowel or sexual problems - refer confirmed or unexplained cases to a regional centre. [NG123]',
            ], more: [
                {"h": "Prolapse examination and pessary safety", "lines": ["For specialist assessment, record anterior, central and posterior compartments using POP-Q. Do not routinely image a prolapse already found on examination. If symptoms and findings do not match, consider repeating the examination standing or squatting. [NG123 1.6.3, 1.6.5, 1.6.6]", "Pessaries may need several fittings. Discuss intercourse, discharge, bleeding, difficulty removing it and expulsion. Explain that removal is needed at least every {g:6 months}; offer 6-month clinic follow-up if she is at risk of complications. [NG123 1.7.8, 1.7.9]"]},
            ] },
            { k: 'final', lines: ['Every invasive procedure for primary stress incontinence, overactive bladder or prolapse is reviewed by a local MDT and recorded in the national registry. [NG123 1.1.1]'] },
        ],
        trap: '{r:Do not operate on a bladder that has no problem.} Adding anti-incontinence surgery to prolapse surgery in a continent woman is not offered - warn her instead that de novo incontinence can follow anterior or apical repair. [NG123 1.8.3, 1.8.4]',
        flags: [
            'Mesh is a {r:permanent implant} and complete removal may not be possible - counsel honestly and record everything in the registry. [NG123 1.5.2]',
            'New pain, exposure or urinary, bowel or sexual problems years after mesh: take it seriously and refer to a regional centre. [NG123]',
        ],
        walk: [
            { q: 'Stress or stress-predominant?', sub: 'Leak with cough, sneeze or exertion. [NG123]', yes: 3, no: 1 },
            { q: 'Urgency or urgency-predominant?', sub: 'Frequency, urgency, urge leakage - overactive bladder. [NG123]', yes: 4, no: 2 },
            { q: 'Prolapse symptoms?', sub: 'Vaginal bulge, dragging or pressure. [NG123 1.7.1]', yes: 5, no: 6 },
            { q: 'Failed 3 months of supervised pelvic floor training?', sub: 'At least 8 contractions 3 times a day; helps about half. [NG123 1.4.4, 1.4.5]', yes: 7, no: 8 },
            { end: 'Bladder training 6 weeks and caffeine reduction; add an anticholinergic (review at 4 weeks) or mirabegron; refractory: urodynamics then botulinum toxin A 100 units after MDT review. [NG123 1.4.11, 1.4.38, 1.4.44, 1.4.48]', tone: 'blue' },
            { end: 'Discuss no treatment; vaginal oestrogen, 16 weeks of pelvic floor training or a pessary; surgery if symptoms persist - never add anti-incontinence surgery if she is continent. [NG123 1.7.5, 1.7.6, 1.8.1, 1.8.3]', tone: 'teal' },
            { end: 'Reassess the history; refer if bladder pain, palpable bladder, mass, haematuria or recurrent UTI. [NG123]', tone: 'green' },
            { end: 'Offer a choice with the decision aid: colposuspension, autologous fascial sling or retropubic mesh sling; honest mesh counselling, MDT review and registry. [NG123 1.5.2, 1.1.1]', tone: 'amber' },
            { end: 'Continue training while it helps - no surgery needed while she is improving. [NG123 1.4.7]', tone: 'green' },
        ],
        quiz: { q: 'A 55-year-old with clear-cut stress incontinence has failed 4 months of supervised pelvic floor training and wants surgery. What must happen first?', opts: ['Multichannel cystometry', 'Local MDT review of the proposed procedure with decision-aid counselling', 'Transobturator tape insertion', 'Anterior colporrhaphy'], a: 1, why: 'Every invasive procedure for primary stress incontinence is reviewed by a local MDT, offered with the NICE decision aid, and recorded in the registry; routine cystometry is not needed for clear-cut stress incontinence. [NG123 1.1.1, 1.5.2, 1.3.15]', ref: 'NICE NG123' },
        pearls: [
            '{c:Stress:} pelvic floor training {b:3 months} first line. [NG123 1.4.4]',
            '{c:Urgency:} bladder training {b:6 weeks}; medicines reviewed at {b:4 weeks}. [NG123 1.4.11, 1.4.38]',
            '{c:Refractory OAB:} botulinum toxin A {b:100 units} after MDT review. [NG123 1.4.44, 1.4.48]',
            '{c:Prolapse:} no treatment is an option; {r:no prophylactic incontinence surgery}. [NG123 1.7.1, 1.8.3]',
        ],
    },
    {
        id: 49, title: 'Maternal collapse', sub: 'Relieve aortocaval compression; prepare early for resuscitative hysterotomy', cat: 'Intrapartum and emergencies', code: 'GTG 56', checked: '10 Dec 2026',
        src: 'RCOG GTG 56 (2019)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/maternal-collapse-in-pregnancy-and-the-puerperium-green-top-guideline-no-56',
        blocks: [
            { k: 'trigger', text: 'Start CPR and relieve aortocaval compression in parallel above 20 weeks. Prepare for resuscitative hysterotomy early: it is for maternal resuscitation and, when indicated, should be performed as soon as possible at the arrest site. [RCUK 2025]' },
            { k: 'step', chip: 'MEOWS', sub: 'RECOGNISE', lines: [
                '{c:MEOWS chart} for every woman under observation, to recognise the deteriorating woman before she collapses. [GTG 56, D]',
                '{c:Hunt the cause systematically:} haemorrhage, thromboembolism, amniotic fluid embolism, cardiac disease, sepsis, drug toxicity or overdose, eclampsia, intracranial haemorrhage, anaphylaxis. [GTG 56, B]',
            ], more: [
                {"h": "ACT ON DETERIORATION, NOT THE SCORE ALONE", "lines": ["An obstetric early-warning chart is a way to detect trends and escalate care; a concerning clinical change still warrants review even before a threshold is crossed. [GTG 56, recognition and escalation; RCUK 2025]", "If there are signs of life, start ABCDE, obtain urgent obstetric review and reassess frequently. If signs of life are absent or uncertain, start CPR. [GTG 56, initial management]"]},
            ] },
            { k: 'step', chip: 'POSITION', sub: 'FIRST MOVE', lines: [
                '{c:Pregnancy changes resuscitation} from {b:20 weeks}: aortocaval compression cuts cardiac output and compression efficacy; faster desaturation, harder ventilation and intubation, higher aspiration risk. [GTG 56, C]',
                '{c:Over 20 weeks:} {b:manual left uterine displacement} allows effective supine compressions; otherwise a 15-30 degree left lateral tilt on a firm surface. [GTG 56, C and D]',
            ], more: [
                {"h": "RELIEVE COMPRESSION DURING CPR", "lines": ["Above 20 weeks, maintain manual left uterine displacement throughout resuscitation. It lets chest compressions continue on a firm, supine surface. [RCUK 2025]", "Apply standard adult arrest measures while the obstetric team deals with aortocaval compression and pregnancy-specific causes. Do not delay compressions or required defibrillation because she is pregnant. [GTG 56; RCUK 2025]"]},
            ] },
            { k: 'step', chip: 'ABCDE', sub: 'RESUSCITATE', lines: [
                '{c:Resuscitation Council ABCDE} with pregnancy modifications; early high-flow oxygen; immediate intubation with a cuffed tube by an experienced anaesthetist in the unconscious woman. [GTG 56, P]',
                '{c:Access:} two wide-bore (16G or larger) cannulae; aggressive volume replacement - but caution in pre-eclampsia or eclampsia. [GTG 56, P]',
                '{c:Unchanged:} same defibrillation energy levels and same arrest drugs and doses as in the non-pregnant woman. [GTG 56, B and P]',
            ], more: [
                {"h": "ASSIGN PARALLEL RESUSCITATION TASKS", "lines": ["Call the arrest team with senior obstetric and anaesthetic help. Ask for early neonatal support if birth is likely, while keeping maternal CPR the priority. [GTG 56]", "Where feasible obtain wide-bore access above the diaphragm. If peripheral access is difficult, use the local resuscitation route without interrupting CPR. [GTG 56, circulation]"]},
            ] },
            { k: 'step', chip: 'PREPARE EARLY', sub: 'RESUSCITATIVE HYSTEROTOMY', lines: [
                '{c:Over 20 weeks with maternal cardiac arrest:} call the skilled team and prepare immediately. If resuscitative hysterotomy is indicated, perform it as soon as possible at the site of arrest. Do not wait until four minutes to prepare. [RCUK 2025; GTG 56]',
                '{r:Do not move her} - operate where she collapsed, with the fastest incision; a scalpel and cord clamps sit on the resuscitation trolley in every relevant area, including the emergency department. [GTG 56, P]',
            ], more: [
                {"h": "PREPARE WITHOUT MOVING THE PATIENT", "lines": ["Bring the skilled team and equipment to the arrest site while CPR and treatment of reversible causes continue. Do not wait to transfer to theatre. [RCUK 2025; GTG 56]", "The aim of hysterotomy in this setting is to improve maternal resuscitation. Organise neonatal support in parallel; it is not a prerequisite for maternal intervention. [GTG 56; RCUK 2025]"]},
            ] },
            { k: 'route', title: 'CAUSES', lines: [
                '{c:Haemorrhage:} deliver the fetus and placenta promptly; IV tranexamic acid reduces PPH mortality. [GTG 56, P and A]',
                '{c:Massive PE:} follow GTG 37b. Anaphylaxis: adrenaline 500 micrograms (0.5 ml of 1:1000) intramuscularly. [GTG 56, D and P]',
                '{c:Magnesium toxicity:} 10 ml of 10% calcium gluconate or chloride slow IV. Local anaesthetic toxicity: stop injecting, 20% lipid emulsion rescue. [GTG 56, P]',
                '{c:AFE:} supportive care with aggressive coagulopathy treatment. Septic shock: Surviving Sepsis. Eclampsia: NICE hypertension guideline. [GTG 56]',
            ], more: [
                {"h": "LOOK FOR BOTH GENERAL AND OBSTETRIC CAUSES", "lines": ["Search the usual 4 Hs and 4 Ts while actively considering eclampsia, puerperal sepsis, placental or uterine problems and peripartum cardiomyopathy. [RCUK 2025]", "After return of circulation, arrange multidisciplinary post-arrest care and review the event with the maternity team. [RCUK 2025; GTG 56]"]},
            ] },
            { k: 'final', lines: ['Call the most senior obstetrician and anaesthetist with the arrest team, and the neonatal team early if delivery is likely over 22+0 weeks. Every collapse generates an incident form and governance review; all maternity staff train in life support annually. [GTG 56, P]'] },
        ],
        trap: '{r:Resuscitative hysterotomy is for maternal resuscitation.} Prepare early; perform it as soon as possible when indicated at the arrest site, not after transfer to theatre. [RCUK 2025; GTG 56]',
        flags: [
            'From {b:20 weeks} aortocaval compression undermines CPR - manual left uterine displacement is the first move. [GTG 56, C and D]',
            'Arrest drugs, doses and defibrillation energies are unchanged in pregnancy. [GTG 56, B and P]',
        ],
        walk: [
            { q: 'Uterus at or above the umbilicus (20 weeks or more)?', sub: 'Aortocaval compression cuts cardiac output from 20 weeks. [GTG 56, C]', yes: 1, no: 4 },
            { q: 'CPR running with manual left uterine displacement?', sub: 'Displace the uterus to allow effective supine compressions. [GTG 56, D]', yes: 2, no: 2 },
            { q: 'Has spontaneous circulation returned?', sub: 'Prepare early, keep CPR going and address reversible causes in parallel. [RCUK 2025]', yes: 5, no: 3 },
            { end: 'Resuscitative hysterotomy by the skilled team as soon as possible at the arrest site when indicated. Continue maternal resuscitation throughout. [RCUK 2025; GTG 56]', tone: 'red' },
            { end: 'Standard ABCDE with pregnancy modifications; same arrest drugs, doses and defibrillation energies as non-pregnant. [GTG 56, B and P]', tone: 'blue' },
            { end: 'Treat the cause: haemorrhage, PE, AFE, sepsis, eclampsia, toxicity, anaphylaxis; senior team, incident form and governance review. [GTG 56]', tone: 'green' },
        ],
        quiz: { q: 'A woman at 34 weeks has ongoing cardiac arrest in the emergency department despite CPR with manual uterine displacement. The skilled team is present. What next?', opts: ['Transfer her urgently to theatre', 'Perform resuscitative hysterotomy as soon as possible where she collapsed', 'Double the adrenaline dose', 'Wait for the obstetric team to arrive'], a: 1, why: 'RCUK advises early preparation and delivery by a skilled team as soon as possible when indicated, at the site of arrest. It aids maternal resuscitation; do not transfer to theatre first. [RCUK 2025; GTG 56]', ref: 'RCOG GTG 56' },
        pearls: [
            '{c:From 20 weeks:} relieve aortocaval compression - manual left uterine displacement. [GTG 56, C and D]',
            '{c:Prepare early:} resuscitative hysterotomy is time-critical; perform as soon as possible at the arrest site when indicated. [RCUK 2025]',
            '{c:Unchanged:} arrest drugs, doses and defibrillation energies. [GTG 56, B and P]',
            '{c:Every collapse:} incident form, governance review, annual multidisciplinary training. [GTG 56, P]',
        ],
    },
    {
        id: 50, title: 'Acute VTE in pregnancy', sub: 'Treat on suspicion, no D-dimer, LMWH to 6 weeks postnatal', cat: 'Antenatal', code: 'GTG 37b', checked: '10 Dec 2026',
        src: 'RCOG GTG 37b (2015)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/thrombosis-and-embolism-during-pregnancy-and-the-puerperium-acute-management-green-top-guideline-no-37b',
        blocks: [
            { k: 'trigger', text: 'Suspect VTE, treat first: LMWH on clinical suspicion, then objective testing. No D-dimer and no pretest probability scores in pregnancy. Confirmed VTE means therapeutic LMWH for the rest of pregnancy plus at least 6 weeks postnatal.' },
            { k: 'step', chip: 'SUSPECT', sub: 'TREAT FIRST', lines: [
                '{c:Symptoms or signs of VTE:} start {b:LMWH immediately} until objective testing excludes it, unless strongly contraindicated. [GTG 37b, B and C]',
                '{c:Baseline bloods} before anticoagulation: FBC, coagulation screen, U&E and LFTs. [GTG 37b, D]',
                '{r:No D-dimer and no pretest probability scores} - neither is validated in pregnancy. [GTG 37b, C and D]',
                '{c:Do not delay treatment} for a thrombophilia screen. [GTG 37b, B]',
            ], more: [
                {"h": "ORGANISE TESTING UP FRONT", "lines": ["Take baseline bloods and start interim therapeutic LMWH promptly unless strongly contraindicated. Do not wait for a thrombophilia panel. [GTG 37b sections 4–6.1]", "Use the local pregnancy VTE pathway to coordinate obstetric, radiology and medical or haematology review; suspected massive PE with shock follows the emergency pathway. [GTG 37b sections 4, 6]"]},
            ] },
            { k: 'step', chip: 'IMAGE', sub: 'DIAGNOSIS', lines: [
                '{c:Isolated suspected DVT:} compression duplex ultrasound. If the initial ultrasound is negative, stop interim anticoagulation under this DVT pathway; repeat scans on {b:days 3 and 7} if suspicion remains high. [GTG 37b section 4]',
                '{c:PE:} ECG and chest X-ray in everyone; with leg signs, duplex first - a confirmed DVT means treat without further tests. [GTG 37b, C]',
                '{c:Without leg signs:} V/Q scan or CTPA (CTPA when the chest X-ray is abnormal); involve her in the choice - V/Q has a slightly higher childhood cancer risk but a lower maternal breast cancer risk, and both absolute risks are very small. [GTG 37b, C and D]',
            ], more: [
                {"h": "A NEGATIVE TEST IS NOT ALWAYS THE END", "lines": ["In isolated suspected DVT, give clear instructions about day 3 and day 7 repeat scans if suspicion remains high after a negative initial ultrasound. Arrange reassessment sooner for deterioration. [GTG 37b section 4]", "For suspected PE, normal chest imaging with persistent high clinical suspicion calls for repeat or alternative imaging, with anticoagulation continued until PE is excluded. [GTG 37b section 4]"]},
            ] },
            { k: 'step', chip: 'LMWH', sub: 'TREATMENT', lines: [
                '{c:Therapeutic LMWH} for the rest of pregnancy AND at least {b:6 weeks postnatally} AND at least {b:3 months in total}; dose by booking or early-pregnancy weight. [GTG 37b, B and C]',
                '{c:Monitoring:} no routine peak anti-Xa except weight extremes (under 50 kg, 90 kg or more), renal impairment or recurrent VTE; no routine platelet monitoring. [GTG 37b, C and D]',
                '{c:Warfarin is not used antenatally} (fetal adverse effects); teach self-injection with safe sharps disposal. [GTG 37b, C]',
            ], more: [
                {"h": "PLAN REVIEW BEFORE DISCONTINUATION", "lines": ["Use booking or early-pregnancy weight and the local therapeutic LMWH protocol. Demonstrate injection and sharps disposal before discharge. [GTG 37b sections 6, 8]", "Arrange follow-up and reassess ongoing thrombosis risk before stopping. Six weeks postnatally and three months overall are both minimum durations, not alternative endpoints. [GTG 37b sections 10, 12]"]},
            ] },
            { k: 'step', chip: 'SHOCKED', sub: 'MASSIVE PE', lines: [
                '{c:Collapsed or shocked:} IV unfractionated heparin is the preferred initial treatment; urgent portable echocardiogram or CTPA {b:within 1 hour}. [GTG 37b, B and P]',
                '{c:Confirmed massive PE} - or in extremis before confirmation: consider immediate {b:thrombolysis}; thoracotomy with surgical embolectomy is the last resort. [GTG 37b, P]',
            ], more: [
                {"h": "ESCALATE TO THE MASSIVE PE TEAM", "lines": ["For suspected PE with cardiovascular compromise, call the on-call medical team and involve senior obstetrics, radiology and other relevant specialists immediately. [GTG 37b section 6]", "Choose anticoagulation and reperfusion with the team based on cardiovascular status and bleeding risk; stable-patient imaging steps should not delay emergency assessment. [GTG 37b section 6]"]},
            ] },
            { k: 'step', chip: 'TIMING', sub: 'DELIVERY ON LMWH', lines: [
                '{c:Stop maintenance LMWH} {b:24 hours} before planned delivery; no further heparin once in established labour. [GTG 37b, D and P]',
                '{c:No regional anaesthesia} until {b:24 hours} after the last therapeutic dose; no LMWH for 4 hours after spinal or catheter removal. [GTG 37b, D]',
                '{c:Postnatal:} LMWH or warfarin - both safe in breastfeeding; avoid postpartum warfarin before day 5, longer if haemorrhage risk is increased. [GTG 37b, D and P]',
            ], more: [
                {"h": "WRITE THE PERIPARTUM PLAN", "lines": ["Tell the woman not to inject further LMWH if she thinks labour has started, and record last-dose, planned birth and neuraxial timing with anaesthesia. [GTG 37b section 9]", "If continuing anticoagulation is essential while haemorrhage risk is high, discuss shorter-acting IV unfractionated heparin. When stable postpartum, consider preference and the monitoring burden of warfarin. [GTG 37b sections 9–10]"]},
            ] },
            { k: 'final', lines: ['After DVT: elevate the leg, graduated elastic compression stockings, and encourage mobilisation; follow up in an obstetric medicine or joint obstetric-haematology clinic. [GTG 37b, B and P]'] },
        ],
        trap: '{r:D-dimer has no place in diagnosing VTE in pregnancy.} It is raised physiologically - a negative result does not exclude VTE. Treat on suspicion and image. [GTG 37b, D]',
        flags: [
            'Regional anaesthesia needs {b:24 hours} after the last therapeutic LMWH dose - plan the timing at term. [GTG 37b, D]',
            'Thrombophilia testing only after anticoagulation ends, and only if it would change future management. [GTG 37b, D]',
        ],
        walk: [
            { q: 'Symptoms suggesting DVT or PE?', sub: 'Leg swelling and pain, dyspnoea, chest pain, haemoptysis, collapse. [GTG 37b]', yes: 1, no: 6 },
            { q: 'Strong contraindication to LMWH?', sub: 'Active bleeding, heparin-induced thrombocytopenia, allergy. [GTG 37b, C]', yes: 7, no: 2 },
            { q: 'PE suspected?', sub: 'Start LMWH first, then test; ECG and chest X-ray in everyone. [GTG 37b, B and C]', yes: 3, no: 4 },
            { q: 'Leg symptoms or signs of DVT?', sub: 'Compression duplex first; if DVT is confirmed, treat VTE without further PE imaging. If it is not confirmed, continue the PE work-up. [GTG 37b section 4]', yes: 8, no: 5 },
            { end: 'Isolated suspected DVT: compression duplex. If initially negative, stop interim anticoagulation and repeat on days 3 and 7 if clinical suspicion is high. [GTG 37b section 4]', tone: 'blue' },
            { end: 'V/Q scan or CTPA (prefer CTPA if chest X-ray abnormal). If imaging is normal but suspicion remains, continue anticoagulation and repeat or use an alternative test until PE is excluded. [GTG 37b section 4]', tone: 'blue' },
            { end: 'Reassure and review; no D-dimer or pretest probability scores in pregnancy. [GTG 37b, C and D]', tone: 'green' },
            { end: 'Urgent specialist advice for an alternative anticoagulant (fondaparinux, argatroban or r-hirudin). [GTG 37b, D]', tone: 'amber' },
            { q: 'Did compression duplex confirm DVT?', sub: 'A negative leg scan does not rule out PE. [GTG 37b section 4]', yes: 9, no: 5 },
            { end: 'Treat VTE. A confirmed DVT in this pathway makes further PE imaging unnecessary. [GTG 37b section 4]', tone: 'green' },
        ],
        quiz: { q: 'A 28-year-old at 20 weeks has a swollen, painful left leg. The D-dimer is negative. What does GTG 37b advise?', opts: ['Exclude DVT and discharge', 'D-dimer is not used in pregnancy; start LMWH and arrange compression duplex ultrasound', 'Start warfarin until imaging', 'CTPA as first-line imaging'], a: 1, why: 'D-dimer is physiologically raised in pregnancy and does not exclude VTE; treat on clinical suspicion with LMWH and confirm with compression duplex ultrasound. [GTG 37b, B and D]', ref: 'RCOG GTG 37b' },
        pearls: [
            '{c:Suspect:} LMWH first, then objective testing. [GTG 37b, B]',
            '{c:Not in pregnancy:} {r:D-dimer}, pretest scores, warfarin. [GTG 37b, C and D]',
            '{c:Course:} rest of pregnancy + {b:6 weeks} postnatal, {b:3 months} total. [GTG 37b, B]',
            '{c:Neuraxial timing:} {b:24 hours} after the last therapeutic dose. [GTG 37b, D]',
        ],
    },
    {
        id: 51, title: 'Placenta praevia and accreta', sub: 'Name it at scan, plan birth by 37+6, never separate accreta', cat: 'Antenatal', code: 'GTG 27a', checked: '10 Dec 2026',
        src: 'RCOG GTG 27a (2018)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/placenta-praevia-and-placenta-accreta-diagnosis-and-management-green-top-guideline-no-27a',
        blocks: [
            { k: 'trigger', text: 'Name it precisely at scan: praevia covers the os, low-lying is within 20 mm. Plan birth no later than 37+6 weeks in a unit with on-site blood, and never try to separate an accreta placenta.' },
            { k: 'step', chip: 'AT SCAN', sub: 'NAMING', lines: [
                '{c:From 16 weeks:} record {b:praevia} if the placenta covers the internal os, and {b:low-lying} if the leading edge is under 20 mm from it; the anomaly scan must include placental location. [GTG 27a, A and B]',
                '{c:Asymptomatic:} outpatient care with a follow-up scan - transvaginal where needed - at {b:32 weeks} by an experienced operator. [GTG 27a]',
                '{c:Symptomatic} (pain or bleeding): individually tailored care including hospitalisation. [GTG 27a]',
            ], more: [
                {"h": "FOLLOW THE PLACENTAL EDGE", "lines": ["Confirm placental edge-to-os distance with experienced transvaginal ultrasound when needed. If still low-lying at 32 weeks, a follow-up transvaginal scan around 36 weeks helps plan birth. [GTG 27a, 2026]", "For outpatient care, check access to help and prompt hospital review. Give instructions for any bleeding, contractions or pain and individualise admission if symptomatic. [GTG 27a, 2026]"]},
            ] },
            { k: 'step', chip: 'PREPARE', sub: 'ANTENATAL', lines: [
                '{c:Steroids} between 24+0 and 34+6 weeks (magnesium sulfate up to 30+0) when preterm birth is imminent; tocolysis may be considered for {b:48 hours} to cover steroids. [GTG 27a, A and C]',
                '{r:Cervical cerclage is not recommended} for praevia. [GTG 27a, C]',
                '{c:Plan birth} no later than {b:37+6 weeks} for uncomplicated praevia, in a maternity unit with on-site blood transfusion and access to critical care. [GTG 27a, A and C]',
            ], more: [
                {"h": "DISTINGUISH LOW-LYING PLACENTA FROM PRAEVIA", "lines": ["Counsel about trial of labour for an asymptomatic low-lying placenta with the edge 11–20 mm from the internal os after 36 weeks; this does not apply when the placenta covers the os. [GTG 27a, 2026]", "Tailor timing to symptoms and haemorrhage risk. Consider steroids when preterm birth is imminent rather than routinely treating every stable patient with a low-lying placenta. [GTG 27a, 2026]"]},
            ] },
            { k: 'step', chip: 'AT BIRTH', sub: 'HAEMORRHAGE', lines: [
                '{c:Intraoperative cell salvage} is beneficial and safe - particularly for women who decline blood products. [GTG 27a, B]',
                '{c:Uterotonics and tranexamic acid fail:} intrauterine balloon tamponade, and consider uterine compression sutures. [GTG 27a, B]',
            ], more: [
                {"h": "PREPARE FOR HAEMORRHAGE BEFORE BIRTH", "lines": ["Confirm senior obstetric and anaesthetic support, immediate access to blood and critical care, and the local major haemorrhage plan. Discuss cell salvage and individual blood-product preferences beforehand. [GTG 27a, 2026]", "If bleeding persists despite initial measures, summon senior support and move to the agreed haemorrhage escalation pathway without waiting for shock. [GTG 27a, 2026]"]},
            ] },
            { k: 'route', title: 'ACCRETA (PAS)', lines: [
                '{c:Screen at the 20-week scan:} previous caesarean birth with an anterior low-lying placenta or praevia. [GTG 27a, C]',
                '{c:High-probability PAS:} specialist-centre multidisciplinary team; routine MRI is not recommended where expert ultrasound exists; planned birth at {b:36+1 to 37+0 weeks} without other risk factors. [GTG 27a, B and C]',
                '{c:Surgery:} {r:do not attempt to separate the placenta} and do not intentionally incise through it for fetal extraction; no routine ureteric stents or interventional radiology. [GTG 27a, B and C]',
                '{c:Placenta left in situ:} regular review, ultrasound follow-up and emergency access; {r:no adjuvant methotrexate}; warn of the high recurrence risk and discuss contraception. [GTG 27a, C and D]',
            ], more: [
                {"h": "REFER LIKELY PAS BEFORE LABOUR", "lines": ["With previous caesarean birth plus an anterior low-lying placenta or praevia, arrange expert assessment for PAS. High-probability cases need a specialist centre and a written unplanned-birth plan. [GTG 27a, 2026]", "Agree timing in the MDT based on bleeding, preterm risk and placental location. If proceeding surgically, plan an incision away from the placenta and avoid forcible placental separation. [GTG 27a, 2026]"]},
            ] },
            { k: 'final', lines: ['A live caesarean scar ectopic continuing into the second trimester: an expert consultant must explain the high risk of major complications including praevia and accreta. [GTG 27a, B]'] },
        ],
        trap: '{r:Never pull on an accreta placenta.} Do not attempt to separate it from the uterine wall and do not incise through it to deliver the baby - both drive catastrophic haemorrhage. [GTG 27a, B]',
        flags: [
            'Birth by {b:37+6 weeks} for uncomplicated praevia - and only in a unit with on-site blood and critical care. [GTG 27a, A and C]',
            'Cerclage does not prevent praevia bleeding and is not recommended. [GTG 27a, C]',
        ],
        walk: [
            { q: 'Placenta praevia or low-lying at scan?', sub: 'Praevia covers the os; low-lying within 20 mm. [GTG 27a, B]', yes: 1, no: 6 },
            { q: 'Previous caesarean with an anterior low placenta?', sub: 'High risk of placenta accreta spectrum. [GTG 27a, C]', yes: 4, no: 2 },
            { q: 'Bleeding or pain?', sub: 'Symptomatic praevia needs individualised care. [GTG 27a]', yes: 5, no: 3 },
            { end: 'Outpatient care; rescan at 32 weeks; plan birth by 37+6 weeks in a unit with on-site blood and critical care. [GTG 27a, A and C]', tone: 'blue' },
            { end: 'Specialist-centre MDT; expert ultrasound (routine MRI not recommended); planned birth 36+1 to 37+0; never attempt placental separation. [GTG 27a, B and C]', tone: 'amber' },
            { end: 'Admit as needed; steroids if preterm birth is imminent; tocolysis up to 48 hours to cover steroids; no cerclage. [GTG 27a, A and C]', tone: 'red' },
            { end: 'Routine care; placental location recorded at the anomaly scan. [GTG 27a, A]', tone: 'green' },
        ],
        quiz: { q: 'At the 20-week scan a woman with two previous caesareans has an anterior placenta covering the os with ultrasound signs of accreta. What is the plan?', opts: ['Routine MRI to confirm', 'Specialist-centre MDT with planned birth at 36+1 to 37+0 weeks', 'Cervical cerclage', 'Planned vaginal birth at term'], a: 1, why: 'High-probability PAS is managed by a specialist-centre multidisciplinary team; routine MRI is not recommended where expert ultrasound is available, and planned birth at 36+1 to 37+0 balances prematurity against unscheduled delivery. [GTG 27a, B and C]', ref: 'RCOG GTG 27a' },
        pearls: [
            '{c:Naming:} praevia covers the os; low-lying within {b:20 mm}. [GTG 27a, B]',
            '{c:Birth:} no later than {b:37+6 weeks}; blood and critical care on site. [GTG 27a, A and C]',
            '{c:PAS screen:} previous caesarean plus anterior low placenta - at the 20-week scan. [GTG 27a, C]',
            '{c:Never:} {r:separate or incise an accreta placenta}; no methotrexate. [GTG 27a, B and D]',
        ],
    },
    {
        id: 52, title: 'Assisted vaginal birth', sub: 'Right assessment, right operator, right place - and when to stop', cat: 'Intrapartum and emergencies', code: 'GTG 26', checked: '10 Dec 2026',
        src: 'RCOG GTG 26 (2020)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/assisted-vaginal-birth-green-top-guideline-no-26',
        blocks: [
            { k: 'trigger', text: 'Assisted birth is a skill, not a race: right assessment, right operator, right place. A higher-failure-risk attempt is a trial in theatre with immediate recourse to caesarean.' },
            { k: 'step', chip: 'BEFORE', sub: 'PREVENTION', lines: [
                '{c:Continuous support} in labour reduces assisted birth. [GTG 26, A]',
                '{c:Positions:} without an epidural, upright or lateral in the second stage; with an epidural, a lying-down lateral position increases spontaneous birth. [GTG 26, A]',
                '{c:Nulliparous with epidural:} delay pushing {b:1-2 hours}; do not routinely discontinue the epidural for pushing. [GTG 26, A and B]',
            ], more: [
                {"h": "SUPPORT LABOUR BEFORE AN INSTRUMENT IS NEEDED", "lines": ["Offer continuous support and discuss positions based on epidural status and comfort. Do not stop epidural analgesia merely to encourage pushing. [GTG 26]", "Review progress and fetal condition before extending the second stage. The decision to allow more time is separate from the decision to attempt assisted birth. [GTG 26]"]},
            ] },
            { k: 'step', chip: 'ASSESS', sub: 'FIRST', lines: [
                '{c:Confirm head position with ultrasound} when clinical examination is uncertain. [GTG 26]',
                '{c:Consent:} verbal and documented for birth-room procedures; {b:written consent} for a trial in theatre. [GTG 26]',
                '{c:Rotational or midpelvic births:} an operator competent at midpelvic births supervises from the outset; higher-failure-risk attempts are a trial in theatre with immediate recourse to caesarean. [GTG 26]',
            ], more: [
                {"h": "CHECK PREREQUISITES AND A BACKUP PLAN", "lines": ["Confirm indication, full dilatation, ruptured membranes, head station and position, analgesia and an empty bladder. When head position is uncertain, use ultrasound. [GTG 26]", "Discuss instrument, likelihood of success and alternatives. For a higher-risk attempt use theatre with immediate access to caesarean birth and an operator with the needed skills. [GTG 26]"]},
            ] },
            { k: 'step', chip: 'CHOOSE', sub: 'INSTRUMENT', lines: [
                '{c:Vacuum fails more often} as a single instrument; forceps cause more maternal perineal trauma. Soft cups fail more but cause less scalp trauma. [GTG 26]',
                '{r:Avoid vacuum below 32+0 weeks}; use caution between 32+0 and 36+0. [GTG 26]',
                '{c:Contraindications:} do not attempt forceps or ventouse before full cervical dilatation; ventouse is contraindicated in face presentation. Suspected fetal bleeding or fracture predisposition is a relative contraindication in GTG 26; follow the condition-specific plan. [GTG 26; GTG 71]',
            ], more: [
                {"h": "CHOOSE FOR THE CLINICAL SITUATION", "lines": ["Weigh gestational age, fetal risk, head position and operator skill. The different forceps and vacuum failure and injury patterns matter more than a universal preference. [GTG 26]", "If a fetal bleeding disorder is suspected, follow the condition-specific obstetric and neonatal plan; for a fetus at risk of haemophilia avoid vacuum and midcavity forceps. [GTG 26; GTG 71]"]},
            ] },
            { k: 'step', chip: 'STOP', sub: 'LIMITS', lines: [
                '{c:Vacuum:} stop with no progressive descent, after {b:two pop-offs} (senior review after one for the less experienced), or if the head is not brought to the perineum with the usual maximum of three pulls. Once there, up to three additional gentle pulls may ease the head out. [GTG 26]',
                '{c:Forceps:} stop if blades cannot be applied easily, handles do not approximate, rotation fails with gentle pressure, or birth is not imminent after 3 pulls. [GTG 26]',
                '{c:Sequential instruments} (failed vacuum then forceps) increase neonatal trauma and OASI risk - balance against caesarean, and always inform the neonatologist. [GTG 26]',
            ], more: [
                {"h": "SET STOP POINTS BEFORE STARTING", "lines": ["Check progressive descent with traction. Minimal descent early warrants reassessment of application, position and possible disproportion; stop and seek senior help when needed. [GTG 26]", "After a failed instrument, weigh the added risks of a second instrument against caesarean birth. Tell the neonatal team and document the failed attempt and reason. [GTG 26]"]},
            ] },
            { k: 'step', chip: 'AFTER', sub: 'CARE', lines: [
                '{c:Single prophylactic IV amoxicillin-clavulanate} after assisted birth reduces maternal infection. [GTG 26]',
                '{c:Mediolateral episiotomy} is individualised - OASI protection is strongest for nulliparous forceps births; cut at {b:60 degrees} as the head distends the perineum. [GTG 26]',
                '{c:Reassess VTE risk}; routine NSAIDs plus paracetamol; monitor first void, with an indwelling catheter initially after regional analgesia for a trial in theatre. [GTG 26]',
            ], more: [
                {"h": "CHECK AND EXPLAIN WHAT HAPPENED", "lines": ["Document the indication, instrument, outcome, and paired cord blood samples after attempts. Arrange newborn review after failed or sequential instrumentation. [GTG 26]", "Assess maternal trauma, bladder function, pain and VTE risk. Explain the reason and course of birth and how to seek help for symptoms after discharge. [GTG 26]"]},
            ] },
            { k: 'final', lines: ['After failed forceps, be ready to disimpact the fetal head at caesarean; document the indication and course and debrief the woman. [GTG 26]'] },
        ],
        trap: '{r:Vacuum is not contraindicated after fetal blood sampling or a scalp electrode.} Maternal blood-borne viral infection is not a contraindication either - the real cautions are gestation under 32 weeks and relative contraindications such as a suspected fetal bleeding disorder. [GTG 26]',
        flags: [
            'Two pop-offs or no descent: stop the vacuum and rethink. [GTG 26]',
            'Prophylactic IV amoxicillin-clavulanate after every assisted birth. [GTG 26]',
        ],
        walk: [
            { q: 'Full dilatation with a need to expedite birth?', sub: 'Fetal compromise or delay in the second stage. [GTG 26]', yes: 1, no: 7 },
            { q: 'Head position and station confirmed?', sub: 'Ultrasound when clinical examination is uncertain. [GTG 26]', yes: 2, no: 8 },
            { q: 'Low, non-rotational birth expected to succeed?', sub: 'Birth-room procedure with verbal documented consent. [GTG 26]', yes: 3, no: 4 },
            { q: 'Vacuum preferred over forceps?', sub: 'Vacuum fails more often; forceps cause more perineal trauma. [GTG 26]', yes: 5, no: 6 },
            { end: 'Trial in theatre with written consent, senior supervision from the outset and immediate recourse to caesarean. [GTG 26]', tone: 'amber' },
            { end: 'Stop with no progressive descent or two pop-offs. Usually, no more than three pulls should bring the head to the perineum; gentle easing pulls are separate. Inform the neonatal team after a failed attempt. [GTG 26]', tone: 'blue' },
            { end: 'Stop if blades do not apply easily, rotation fails or birth is not imminent after 3 pulls; mediolateral episiotomy at 60 degrees for nulliparous forceps births. [GTG 26]', tone: 'blue' },
            { end: 'Continue routine care; continuous support in labour reduces assisted birth. [GTG 26, A]', tone: 'green' },
            { end: 'Ultrasound to confirm fetal head position before any attempt. [GTG 26]', tone: 'teal' },
        ],
        quiz: { q: 'During a vacuum birth the cup pops off for the second time with no descent. What next?', opts: ['Apply the vacuum a third time', 'Stop - reassess and consider forceps or caesarean in theatre', 'Switch to a soft cup', 'Apply fundal pressure'], a: 1, why: 'Stop the vacuum after two pop-offs or no progressive descent; sequential instruments increase neonatal trauma and OASI risk, so further attempts belong in theatre with recourse to caesarean. [GTG 26]', ref: 'RCOG GTG 26' },
        pearls: [
            '{c:Prevent:} continuous support; delay pushing {b:1-2 hours} with epidural. [GTG 26, A and B]',
            '{c:Vacuum limits:} {b:two pop-offs}, no progressive descent, or failure to reach the perineum within the usual three pulls. [GTG 26]',
            '{c:Preterm:} {r:no vacuum below 32+0 weeks}. [GTG 26]',
            '{c:After:} IV amoxicillin-clavulanate, VTE reassessment, watch the first void. [GTG 26]',
        ],
    },
    {
        id: 53, title: 'Malaria in pregnancy', sub: 'Fever after travel is malaria until proved otherwise; admit everyone', cat: 'Infection', code: 'GTG 54a/b', checked: '10 Dec 2026',
        src: 'RCOG GTG 54a and 54b (2010)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/the-diagnosis-and-treatment-of-malaria-in-pregnancy-green-top-guideline-no-54b',
        blocks: [
            { k: 'trigger', text: 'Any fever during or after travel to a malarious area is malaria until proved otherwise. Untreated malaria is worse for mother and fetus than treatment: admit every pregnant woman with malaria, and send severe falciparum to intensive care with IV artesunate.' },
            { k: 'step', chip: 'TRAVEL', sub: 'PREVENTION', lines: [
                '{c:Advise against travel} to malarious areas in pregnancy - malaria raises miscarriage, stillbirth, prematurity and maternal death risk, and prophylaxis is never 100% effective. [GTG 54a]',
                '{c:Unavoidable travel:} bite prevention first (insecticide-treated nets, covering clothing, DEET) plus chemoprophylaxis, with written information. [GTG 54a]',
                '{c:Chemoprophylaxis:} {b:mefloquine 5 mg/kg once weekly} is the drug of choice in the second and third trimesters for chloroquine-resistant areas; first-trimester use is a specialist decision. [GTG 54a]',
                '{c:Remote travel:} seek specialist travel-medicine advice for an emergency plan wherever prompt medical assessment may be unavailable. Standby treatment is not a substitute for urgent assessment. [UKHSA 2026; GTG 54a]',
            ], more: [
                {"h": "MAKE PRETRAVEL ADVICE DESTINATION-SPECIFIC", "lines": ["Review actual itinerary, resistance patterns and access to care with a travel-health specialist. If high-risk travel can be deferred, advise postponement. [UKHSA 2026]", "Use mosquito-bite precautions even when chemoprophylaxis is prescribed. Record the chosen product and why it is appropriate for the itinerary and pregnancy. [UKHSA 2026]"]},
            ] },
            { k: 'step', chip: 'FILMS', sub: 'DIAGNOSIS', lines: [
                '{c:Thick and thin blood films} are the gold standard; rapid tests must be backed up by films to quantify parasitaemia and speciate. [GTG 54b]',
                '{c:Rule out:} {b:three negative smears 12-24 hours apart} in a febrile patient. [GTG 54b, C]',
                '{c:Trap:} prophylaxis can suppress parasitaemia, and semi-immune women can have negative films with parasites sequestered in the placenta - keep the suspicion and seek expert help. [GTG 54b]',
            ], more: [
                {"h": "FAST TESTING WHEN FEVER FOLLOWS TRAVEL", "lines": ["Record dates and locations, prophylaxis and adherence. Arrange prompt thick and thin films even if prophylaxis was taken. [RCOG GTG 54b]", "If initial tests are negative but suspicion remains, repeat films and seek specialist advice. An initial negative rapid test alone does not exclude malaria. [RCOG GTG 54b]"]},
            ] },
            { k: 'step', chip: 'SEVERITY', sub: 'SPLIT', lines: [
                '{c:Uncomplicated:} parasitaemia under {b:2%} and no severe features; 2% or more, or any severe feature, moves her to the severe protocol. [GTG 54b]',
                '{c:Admit every pregnant woman with malaria}; severe or complicated malaria goes to intensive care. [GTG 54b, A]',
            ], more: [
                {"h": "ASSESS ACUTE SEVERITY WHILE ARRANGING TREATMENT", "lines": ["Check for altered consciousness, respiratory compromise, shock, anaemia and hypoglycaemia. Obtain early obstetric and infectious-disease input. [RCOG GTG 54b]", "Admit pregnant patients with malaria; arrange critical-care involvement for severe or complicated malaria rather than waiting for all results to return. [RCOG GTG 54b]"]},
            ] },
            { k: 'step', chip: 'TREAT', sub: 'BY SPECIES', lines: [
                '{c:Severe falciparum:} {b:IV artesunate} is the treatment of choice (IV quinine if artesunate is unavailable). [GTG 54b, A]',
                '{c:Uncomplicated falciparum or mixed:} urgent infectious-disease advice and current local protocol. WHO prefers artemether–lumefantrine for uncomplicated falciparum malaria in pregnancy, including the first trimester; older GTG 54b lists quinine plus clindamycin. [WHO; UKTIS; GTG 54b]',
                '{c:Non-falciparum} (vivax, ovale, malariae): chloroquine. [GTG 54b, A]',
                '{r:Primaquine must not be used in pregnancy} - radical cure of vivax or ovale liver stages waits until after pregnancy, with follow-up for relapse. [GTG 54b, D]',
            ], more: [
                {"h": "MATCH TREATMENT TO SPECIES AND SEVERITY", "lines": ["Severe falciparum malaria needs urgent parenteral treatment; IV artesunate is preferred. Do not use the uncomplicated oral regimen for severe disease. [RCOG GTG 54b; UKTIS]", "For uncomplicated infection, confirm species, likely resistance and the local regimen with the specialist. For vivax or ovale, plan follow-up for relapse and defer primaquine during pregnancy. [RCOG GTG 54b; UKTIS]"]},
            ] },
            { k: 'final', lines: ['Treat fever with antipyretics, screen for and treat anaemia, switch to parenteral therapy if vomiting persists, and write a follow-up plan to catch relapse - with infectious-disease specialist input for severe or recurrent cases. [GTG 54b, A and B]'] },
        ],
        trap: '{r:A negative blood film does not exclude malaria in pregnancy.} Prophylaxis can suppress parasitaemia and semi-immune women sequester parasites in the placenta - three negative smears 12-24 hours apart are needed to rule it out. [GTG 54b, C]',
        flags: [
            'Severe or complicated malaria: intensive care admission. [GTG 54b, A]',
            'Never primaquine in pregnancy; plan post-pregnancy radical cure for vivax and ovale. [GTG 54b, D]',
        ],
        walk: [
            { q: 'Fever during or after travel to a malarious area?', sub: 'Malaria until proved otherwise. [GTG 54a]', yes: 1, no: 6 },
            { q: 'Thick and thin films positive?', sub: 'Gold standard; back rapid tests with films. [GTG 54b]', yes: 2, no: 5 },
            { q: 'Falciparum species?', sub: '2% parasitaemia or any severe feature changes the protocol. [GTG 54b]', yes: 3, no: 4 },
            { q: 'Severe features or parasitaemia 2% or more?', sub: 'Severe signs are non-specific - exclude other causes. [GTG 54b]', yes: 7, no: 8 },
            { end: 'Chloroquine; no primaquine in pregnancy - radical cure after delivery, with relapse follow-up. [GTG 54b, A and D]', tone: 'blue' },
            { end: 'Repeat smears: three negatives 12-24 hours apart rule it out; keep suspicion in semi-immune women. [GTG 54b, C]', tone: 'teal' },
            { end: 'Reassure; advise against travel to malarious areas in pregnancy. [GTG 54a]', tone: 'green' },
            { end: 'Intensive care; IV artesunate at 0, 12 and 24 hours, then daily. [GTG 54b, A]', tone: 'red' },
            { end: 'Admit and treat promptly with specialist advice and current local guidance. WHO prefers artemether–lumefantrine for uncomplicated falciparum malaria in pregnancy. [WHO; UKTIS]', tone: 'amber' },
        ],
        quiz: { q: 'A woman at 28 weeks returns from Nigeria with fever; films show P. falciparum with 4% parasitaemia and she is drowsy. First-line management?', opts: ['Oral quinine plus clindamycin as an outpatient', 'Intensive care admission and IV artesunate', 'Oral chloroquine', 'Primaquine for radical cure'], a: 1, why: 'Parasitaemia of 2% or more or any severe feature is severe falciparum malaria: intensive care admission and IV artesunate, the treatment of choice in pregnancy. [GTG 54b, A]', ref: 'RCOG GTG 54b' },
        pearls: [
            '{c:Fever after travel:} malaria until proved otherwise. [GTG 54a]',
            '{c:Rule out:} {b:three negative smears} 12-24 hours apart. [GTG 54b, C]',
            '{c:Severe:} parasitaemia {b:2%} or more, or severe features - ICU and IV artesunate. [GTG 54b, A]',
            '{c:Never:} {r:primaquine in pregnancy}. [GTG 54b, D]',
        ],
    },
    {
        id: 54, title: 'Syphilis in pregnancy', sub: 'Screen everyone, penicillin only, and time the baby\'s risk by hers', cat: 'Infection', code: 'BASHH 2024', checked: '10 Dec 2026',
        src: 'BASHH UK guideline (2024)', href: 'https://www.bashh.org/resources/68/syphilis_in_pregnancy',
        blocks: [
            { k: 'trigger', text: 'Screen every pregnancy, whatever past results or treatment. A positive screen means urgent referral to genitourinary medicine; parenteral penicillin is the only proven treatment, and the baby\'s risk is set by how and when the mother was treated.' },
            { k: 'step', chip: 'SCREEN', sub: 'EVERY PREGNANCY', lines: [
                '{c:Offer and recommend screening in every pregnancy} at the earliest opportunity, whatever past results or treatment. [BASHH 2024, 1A]',
                '{c:Urgent screening} for late bookers or in labour with no reliable result; repeat with new risk - new partner, injecting drug use, sex work, partner with HIV or hepatitis, an STI or STI symptoms. [BASHH 2024]',
            ], more: [
                {"h": "SCREEN AGAIN IF RISK CHANGES", "lines": ["Check that a result belongs to the current pregnancy. Previous treatment or a previous negative result does not replace screening now. [BASHH 2024]", "If exposure risk or symptoms arise after a negative screen, arrange repeat testing. Expedite review if late in pregnancy or in labour. [BASHH 2024]"]},
            ] },
            { k: 'step', chip: 'CONFIRM', sub: 'STAGE', lines: [
                '{c:Positive or discrepant screen:} urgent referral to genitourinary medicine; a discrepant screen gets a second sample {b:2 weeks} later. [BASHH 2024]',
                '{c:Treat all confirmed positives as infected} unless adequate treatment and response are confirmed; a negative RPR does not prove past adequate treatment. [BASHH 2024]',
                '{c:Early} means within 2 years of acquisition; with no signs and no negative serology within 2 years, assume late syphilis and treat accordingly. [BASHH 2024]',
            ], more: [
                {"h": "VERIFY TREATMENT AND STAGE", "lines": ["Check records for dates, actual treatment given and the serological response. Do not infer adequate treatment from a negative RPR alone. [BASHH 2024]", "If timing cannot be established and there is no evidence of early disease, use the late-syphilis pathway with sexual health. Record baseline titres for follow-up. [BASHH 2024]"]},
            ] },
            { k: 'step', chip: 'TREAT', sub: 'PENICILLIN', lines: [
                '{c:Parenteral penicillin G} is the only therapy with proven efficacy; ceftriaxone is the limited-data alternative. [BASHH 2024, 1B]',
                '{r:Macrolides must not be used} - resistance, failures and adverse outcomes. [BASHH 2024]',
                '{c:Third-trimester early syphilis:} a second benzathine penicillin dose {b:1 week} after the first. [BASHH 2024]',
                '{c:Jarisch-Herxheimer} occurs in about 40%, with uterine contractions and fetal heart rate changes settling within 24 hours - manage supportively; routine steroids are not recommended. [BASHH 2024, 1C]',
            ], more: [
                {"h": "COORDINATE TREATMENT AND PREVENT REINFECTION", "lines": ["Review a reported penicillin allergy urgently rather than substituting a macrolide. Confirmed allergy requires a specialist plan. [BASHH 2024]", "Document completion dates and involve the partner-notification team; arrange repeat maternal assessment where reinfection is possible. [BASHH 2024]"]},
            ] },
            { k: 'step', chip: 'BABY', sub: 'RISK GROUPS', lines: [
                '{c:No risk:} treated appropriately before pregnancy with no reinfection and a normal examination - no tests needed. [BASHH 2024, 1B]',
                '{c:Low risk:} normal newborn examination, stage-appropriate maternal treatment more than {b:4 weeks} before delivery, and no reinfection or relapse. Test maternal and infant blood (not cord) and arrange follow-up. [BASHH 2024]',
                '{c:High risk:} treatment under {b:4 weeks} before delivery, a non-beta-lactam, or incomplete, inadequate or uncertain treatment - treat the infant for congenital syphilis at birth; about two thirds of infected infants are asymptomatic. [BASHH 2024, 1C]',
                '{c:Infant treatment:} IV benzylpenicillin for 10 days; follow up with RPR at birth, 3, 6 and 12 months. [BASHH 2024]',
            ], more: [
                {"h": "WRITE A SHARED NEONATAL PLAN BEFORE BIRTH", "lines": ["Record maternal stage, treatment type, dates, response and reinfection risk. A normal newborn examination alone cannot exclude congenital syphilis after inadequate maternal treatment. [BASHH 2024]", "If neonatal testing is indicated, use infant venous blood, not cord blood, and compare with maternal serology. Put responsibility for follow-up on the birth plan. [BASHH 2024]"]},
            ] },
            { k: 'final', lines: ['Partner notification, testing and treatment are essential, with advice on abstinence; an anomaly scan suggesting congenital syphilis (non-immune hydrops, hepatosplenomegaly) goes to fetal medicine. [BASHH 2024, 1C]'] },
        ],
        trap: '{r:A negative RPR does not prove past adequate treatment.} Unless adequate treatment and response are confirmed from records, treat a confirmed positive treponemal screen as active infection. [BASHH 2024]',
        flags: [
            'Macrolides are never an option for syphilis in pregnancy. [BASHH 2024]',
            'Maternal treatment finished under {b:4 weeks} before delivery: treat the baby for congenital syphilis at birth. [BASHH 2024, 1C]',
        ],
        walk: [
            { q: 'Confirmed positive treponemal screen?', sub: 'Urgent referral to genitourinary medicine. [BASHH 2024]', yes: 1, no: 7 },
            { q: 'Adequately treated before this pregnancy, with confirmed response?', sub: 'Check records; a negative RPR alone does not prove it. [BASHH 2024]', yes: 6, no: 2 },
            { q: 'Early syphilis (within 2 years of acquisition)?', sub: 'Lesions, positive PCR, or negative serology within 2 years. [BASHH 2024]', yes: 3, no: 4 },
            { q: 'Penicillin allergy confirmed?', sub: 'Thorough allergy history; most reported allergies test negative. [BASHH 2024, 1C]', yes: 5, no: 8 },
            { end: 'Treat as late syphilis with stage-appropriate parenteral penicillin G. If allergy is reported, urgently confirm and seek specialist assessment before choosing a regimen; no macrolides. [BASHH 2024]', tone: 'blue' },
            { end: 'Urgent allergy testing; ceftriaxone if not allergic to it, or desensitisation. [BASHH 2024, 1C]', tone: 'amber' },
            { end: 'Verify adequate prior treatment and no reinfection. No infant testing is needed only if these conditions hold and the newborn examination is normal. [BASHH 2024]', tone: 'green' },
            { end: 'Second sample 2 weeks later for discrepant screens; rescreen if new risk. [BASHH 2024]', tone: 'teal' },
            { end: 'Parenteral penicillin G by stage; second benzathine dose 1 week later for third-trimester early syphilis. [BASHH 2024]', tone: 'blue' },
        ],
        quiz: { q: 'A woman completes adequate benzathine penicillin treatment for early syphilis 2 weeks before delivering at term. What happens to the baby?', opts: ['Discharge without testing', 'Treat the infant for congenital syphilis at birth', 'Test cord blood and discharge if negative', 'Single IM penicillin dose and discharge'], a: 1, why: 'Maternal treatment completed less than 4 weeks before delivery makes the infant high risk: treat for congenital syphilis at birth - about two thirds of infected infants are asymptomatic at birth. [BASHH 2024, 1C]', ref: 'BASHH 2024' },
        pearls: [
            '{c:Screen:} every pregnancy, whatever the history. [BASHH 2024, 1A]',
            '{c:Treat:} parenteral penicillin G is the proven treatment; confirmed allergy needs urgent specialist assessment. {r:Never macrolides}. [BASHH 2024]',
            '{c:Under 4 weeks before delivery:} treat the baby at birth. [BASHH 2024, 1C]',
            '{c:Jarisch-Herxheimer:} about 40%, settles within 24 hours; no routine steroids. [BASHH 2024, 1C]',
        ],
    },
    {
        id: 55, title: 'Pelvic inflammatory disease', sub: 'Treat on clinical suspicion - a negative screen does not exclude it', cat: 'Gynaecology', code: 'BASHH 2019', checked: '10 Dec 2026',
        src: 'BASHH UK national guideline (2019)', href: 'https://www.bashh.org/resources/10/pelvic_inflammatory_disease',
        blocks: [
            { k: 'trigger', text: 'A low threshold to treat wins: any sexually active woman with recent-onset lower abdominal pain and bimanual tenderness, pregnancy excluded, gets empirical antibiotics without waiting for swabs. Delay buys infertility, ectopic pregnancy and chronic pain.' },
            { k: 'step', chip: 'SUSPECT', sub: 'CLINICAL', lines: [
                '{c:Features:} recent-onset bilateral lower abdominal pain with adnexal or cervical motion tenderness; deep dyspareunia, abnormal bleeding, purulent discharge; fever above 38 C in moderate to severe disease. [BASHH 2019]',
                '{c:Exclude pregnancy} in every fertile woman, and weigh the differentials - ectopic pregnancy, appendicitis, ovarian cyst accidents, endometriosis. [BASHH 2019, 1D]',
                '{c:Clinical diagnosis} is only 65-90% predictive against laparoscopy - {b:treat empirically with a low threshold}. [BASHH 2019, 1B]',
            ], more: [
                {"h": "TREAT ON CLINICAL SUSPICION WITHOUT MISSING EMERGENCIES", "lines": ["Assess pregnancy status early when pelvic pain is present and investigate ectopic pregnancy or a surgical emergency as indicated. [BASHH 2019]", "In a stable person with a compatible examination and no better explanation, do not delay empirical treatment for pending swabs. [BASHH 2019]"]},
            ] },
            { k: 'step', chip: 'SWABS', sub: 'INVESTIGATE', lines: [
                '{c:Test for gonorrhoea, chlamydia and M. genitalium} - {r:a negative screen does not exclude PID}. [BASHH 2019, 1B]',
                '{c:Supportive tests:} raised ESR, CRP or white count help but are non-specific; ultrasound is limited for uncomplicated PID but helps when abscess or hydrosalpinx is suspected. [BASHH 2019]',
            ], more: [
                {"h": "USE RESULTS TO REFINE TREATMENT", "lines": ["A negative lower-genital-tract test does not exclude upper-genital-tract infection. Review previous tests, antibiotics and current signs before changing course. [BASHH 2019]", "Use ultrasound when abscess or another cause is suspected rather than as a routine rule-out test for uncomplicated PID. [BASHH 2019]"]},
            ] },
            { k: 'step', chip: 'TREAT', sub: 'OUTPATIENT', lines: [
                '{c:First line when not pregnant:} {b:ceftriaxone 1 g IM} single dose, then doxycycline 100 mg twice daily plus metronidazole 400 mg twice daily for {b:14 days}. [BASHH 2019, 1A]',
                '{c:Never:} oral cefixime instead of IM ceftriaxone, or doxycycline plus metronidazole without ceftriaxone. [BASHH 2019]',
                '{c:Fluoroquinolones:} only when other commonly recommended antibiotics are inappropriate. For M. genitalium-associated PID use sexual health specialist advice. [BASHH 2019; MHRA 2024]',
            ], more: [
                {"h": "CHECK WHO FITS THE STANDARD OUTPATIENT PATHWAY", "lines": ["The usual nonpregnant regimen assumes clinical stability, ability to take oral treatment and safe follow-up. Choose alternatives with sexual health based on allergy, organism and local guidance. [BASHH 2019]", "Fluoroquinolones are restricted to situations where other commonly recommended antibiotics are inappropriate. Seek specialist advice rather than reflexively switching. [MHRA 2024; BASHH 2019]"]},
            ] },
            { k: 'step', chip: 'ADMIT', sub: 'SEVERE', lines: [
                '{c:Admit when:} a surgical emergency cannot be excluded, oral therapy fails, disease is severe, tubo-ovarian abscess, intolerance of oral therapy, or pregnancy. [BASHH 2019, 1D]',
                '{c:Inpatient, not pregnant:} use the local IV regimen and reassess after clinical improvement. In pregnancy, seek obstetric and infection specialist advice for parenteral cover; do not use the standard nonpregnant regimen by default. [BASHH 2019]',
                '{c:Tubo-ovarian abscess:} image, admit, IV therapy with anaerobic cover. [BASHH 2019]',
            ], more: [
                {"h": "ESCALATE PREGNANCY AND ABSCESS SEPARATELY", "lines": ["Suspected PID in pregnancy needs hospital and obstetric or infection specialist assessment. The nonpregnant doxycycline-containing regimen is not the default. [BASHH 2019, Pregnancy and Breastfeeding]", "Suspected tubo-ovarian abscess needs imaging, admission and anaerobic coverage; review promptly if failing to improve. [BASHH 2019]"]},
            ] },
            { k: 'step', chip: 'REVIEW', sub: 'FOLLOW-UP', lines: [
                '{c:Review at 72 hours} for moderate or severe disease; failure to improve means investigate, go parenteral, or surgery. [BASHH 2019, 2D]',
                '{c:Review at 2-4 weeks:} response, adherence, partner screening, sequelae counselling, repeat pregnancy test if indicated. [BASHH 2019, 1D]',
                '{c:IUD in mild to moderate PID:} it may stay in situ, reviewed at 48-72 hours and removed if no clear improvement. [BASHH 2019]',
            ], more: [
                {"h": "MAKE FOLLOW-UP ACTIONABLE", "lines": ["Explain when to return for worsening pain or fever and check early response when disease is moderate or severe. Reassess the diagnosis and need for inpatient or surgical management if improvement is absent. [BASHH 2019]", "Review adherence and test results, arrange partner management and advise avoiding sex until treatment is completed for the patient and indicated partners. [BASHH 2019]"]},
            ] },
            { k: 'final', lines: ['Partners: screen for gonorrhoea and chlamydia, trace contacts within 6 months of symptom onset, treat concurrently; no sex until index and partners complete treatment. Counsel: fertility is usually maintained, but repeat episodes raise infertility risk exponentially. [BASHH 2019, 1D and 2D]'] },
        ],
        trap: '{r:A negative STI screen does not exclude PID.} Only about a quarter of cases are caused by chlamydia or gonorrhoea - the diagnosis is clinical, and treatment should not wait for swab results. [BASHH 2019, 1B]',
        flags: [
            'No improvement at {b:72 hours}: investigate, switch to parenteral therapy, or surgery. [BASHH 2019, 2D]',
            'PID in pregnancy is uncommon but high morbidity - parenteral therapy is advised. [BASHH 2019, 2D]',
        ],
        walk: [
            { q: 'Recent lower abdominal pain with adnexal or cervical motion tenderness?', sub: 'Test for pregnancy and consider ectopic pregnancy and other emergencies. [BASHH 2019]', yes: 1, no: 6 },
            { q: 'Severe disease, abscess suspected, or pregnancy?', sub: 'Also admit if a surgical emergency cannot be excluded or oral therapy fails. [BASHH 2019, 1D]', yes: 4, no: 2 },
            { q: 'M. genitalium detected or suspected?', sub: 'Seek sexual health advice for confirmed or suspected infection. [BASHH 2019; MHRA 2024]', yes: 5, no: 3 },
            { end: 'Ceftriaxone 1 g IM once, then doxycycline plus metronidazole for 14 days; review at 72 hours. [BASHH 2019, 1A and 2D]', tone: 'blue' },
            { end: 'Admit and assess for abscess or surgical emergencies. For pregnancy use a specialist-selected parenteral regimen, separate from routine nonpregnant treatment. [BASHH 2019]', tone: 'amber' },
            { end: 'Discuss organism-directed treatment and follow-up with sexual health. Only use a fluoroquinolone when other recommended antibiotics are inappropriate. [BASHH 2019; MHRA 2024]', tone: 'blue' },
            { end: 'Consider the differentials: ectopic, appendicitis, cyst accidents, endometriosis, UTI. [BASHH 2019]', tone: 'green' },
        ],
        quiz: { q: 'A 22-year-old has 3 days of bilateral lower abdominal pain and cervical motion tenderness. Pregnancy test and chlamydia/gonorrhoea NAAT are negative. Next step?', opts: ['Await M. genitalium results before treating', 'Empirical ceftriaxone IM, then doxycycline plus metronidazole for 14 days', 'Laparoscopy before antibiotics', 'Single-dose azithromycin'], a: 1, why: 'A negative STI screen does not exclude PID; keep a low threshold for empirical treatment because delay raises infertility, ectopic pregnancy and chronic pain risk. [BASHH 2019, 1A and 1B]', ref: 'BASHH 2019' },
        pearls: [
            '{c:Treat on clinical suspicion} - a negative screen does not exclude PID. [BASHH 2019, 1B]',
            '{c:First line when not pregnant:} ceftriaxone IM, then doxycycline + metronidazole for {b:14 days}. [BASHH 2019, 1A]',
            '{c:Admit:} severe disease, abscess, pregnancy, failed oral therapy. [BASHH 2019, 1D]',
            '{c:Review:} {b:72 hours} if moderate or severe. [BASHH 2019, 2D]',
        ],
    },
    {
        id: 56, title: 'Pregnancy and breast cancer', sub: 'Treat the cancer as if she were not pregnant, then adapt', cat: 'Antenatal', code: 'GTG 12', checked: '10 Dec 2026',
        src: 'RCOG GTG 12 (2025)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/pregnancy-and-breast-cancer-green-top-guideline-no-12',
        blocks: [
            { k: 'trigger', text: 'Treat the cancer as for a non-pregnant woman wherever possible, then adapt around the pregnancy: surgery in any trimester, chemotherapy from the second, HER2 therapy and adjuvant radiotherapy after birth. The duty of care is to the woman first.' },
            { k: 'step', chip: '7 DAYS', sub: 'REFER', lines: [
                '{c:Any suspicious breast lesion} present for {b:more than 7 days} goes to a specialist unit. [GTG 12]',
                '{c:Investigate with ultrasound}; reserve mammography for defining the extent of a known cancer. [GTG 12, B]',
                '{c:Scale:} pregnancy-associated breast cancer complicates about 1 in 3,000 pregnancies and will rise with advancing maternal age. [GTG 12]',
            ], more: [
                {"h": "DO NOT DISMISS A PERSISTENT LUMP AS PHYSIOLOGICAL", "lines": ["Urgently assess persistent breast lumps, distortion or suspicious discharge with the specialist breast service. Ultrasound is the initial test. [RCOG GTG 12, 2025]", "Use image-guided core biopsy for suspicious findings. The breast team can consider further imaging if ultrasound is inconsistent with clinical suspicion or to determine tumour extent. [RCOG GTG 12, 2025]"]},
            ] },
            { k: 'step', chip: 'MDT', sub: 'PRINCIPLE', lines: [
                '{c:Duty of care} is first to the woman, then the fetus: plan treatment as for a non-pregnant woman, then adapt with an MDT including obstetrics, fetal medicine and neonatology. [GTG 12]',
                '{c:Autonomy:} an informed pregnant woman can refuse treatment, even life-maintaining treatment - that decision is respected. [GTG 12]',
            ], more: [
                {"h": "MAKE A JOINT TREATMENT PLAN", "lines": ["Record stage, tumour biology, gestation and the patient's priorities. Include breast surgery, oncology, obstetrics, fetal medicine and neonatology as appropriate. [RCOG GTG 12, 2025]", "Explain which usual treatments can proceed, which need modification or delay, and what each change means for maternal and fetal outcomes. [RCOG GTG 12, 2025]"]},
            ] },
            { k: 'step', chip: 'TREAT', sub: 'BY MODALITY', lines: [
                '{c:Surgery:} possible {b:throughout pregnancy}, with fetal monitoring before and after. [GTG 12, C]',
                '{c:Chemotherapy:} {r:contraindicated in the first trimester}; give it in the second and third, dosed on actual weight, reweighed and recalculated each cycle. [GTG 12, B]',
                '{c:HER2-directed therapy:} delay until after birth where possible. [GTG 12, B]',
                '{c:Radiotherapy:} postpone adjuvant treatment until after birth when delay does not worsen maternal outcome; palliative radiotherapy is appropriate for symptomatic metastatic disease. [GTG 12, B and D]',
            ], more: [
                {"h": "DISTINGUISH SURGERY, CHEMOTHERAPY AND TARGETED TREATMENT", "lines": ["Breast surgery can be considered in any trimester. When sentinel node biopsy is appropriate, discuss the radiocolloid technique; avoid blue dyes in pregnancy. [RCOG GTG 12, 2025]", "Discuss systemic agents separately: avoid chemotherapy in the first trimester and usually defer endocrine and HER2-directed treatment until after birth. [RCOG GTG 12, 2025]"]},
            ] },
            { k: 'step', chip: 'REASSURE', sub: 'OUTCOMES', lines: [
                '{c:Breast cancer can be treated during pregnancy} with appropriate adaptation; available follow-up data are generally reassuring, but discuss regimen-specific risks and limits of the evidence. [GTG 12, A]',
                '{c:Avoid iatrogenic preterm birth} unless there are clear maternal or fetal indications. [GTG 12, A]',
                '{c:No breastfeeding} while receiving chemotherapy. [GTG 12, B]',
            ], more: [
                {"h": "PLAN DELIVERY AND INFANT FEEDING WITH ONCOLOGY", "lines": ["Avoid routine iatrogenic prematurity. Coordinate treatment and delivery dates with oncology to account for recovery from chemotherapy and neonatal needs. [RCOG GTG 12, 2025]", "Do not breastfeed during chemotherapy. Ask the oncology team about each ongoing drug before resuming breastfeeding. [RCOG GTG 12, 2025]"]},
            ] },
            { k: 'step', chip: 'FUTURE', sub: 'FERTILITY', lines: [
                '{c:Counsel every woman of childbearing potential} at diagnosis; offer oocyte or embryo cryopreservation, and temporary GnRH-agonist ovarian suppression during chemotherapy. [GTG 12, A and B]',
                '{c:Pregnancy after early breast cancer} does {b:not} increase recurrence risk - say so explicitly to women who wish to conceive. [GTG 12, B]',
            ], more: [
                {"h": "ADDRESS FUTURE FERTILITY BEFORE TREATMENT IF POSSIBLE", "lines": ["Offer early fertility counselling and specialist referral before treatment when feasible. Temporary ovarian suppression does not replace established fertility-preservation options. [RCOG GTG 12, 2025]", "Discuss the timing of any future pregnancy with oncology, taking recurrence risk, ongoing endocrine therapy and patient preferences into account. [RCOG GTG 12, 2025]"]},
            ] },
            { k: 'final', lines: ['The 85% five-year survival figure is background data for breast cancer diagnosed under age 39, not an individual estimate for cancer in pregnancy. Discuss prognosis using stage and tumour biology with the MDT. [GTG 12]'] },
        ],
        trap: '{r:Chemotherapy is contraindicated only in the first trimester.} From the second trimester it can be given, dosed on actual weight - delaying effective cancer treatment until after birth is not the default. [GTG 12, B]',
        flags: [
            'No breastfeeding during chemotherapy. [GTG 12, B]',
            'Delay HER2-directed therapy and adjuvant radiotherapy until after birth where possible. [GTG 12, B and D]',
        ],
        walk: [
            { q: 'Suspicious breast lesion present more than 7 days?', sub: 'Specialist breast unit referral. [GTG 12]', yes: 1, no: 6 },
            { q: 'Cancer confirmed on ultrasound-guided biopsy?', sub: 'Ultrasound first; mammography to define extent. [GTG 12, B]', yes: 2, no: 6 },
            { q: 'First trimester?', sub: 'Chemotherapy is contraindicated before 12 weeks. [GTG 12, B]', yes: 4, no: 3 },
            { end: 'Surgery with fetal monitoring; chemotherapy dosed on actual weight, recalculated each cycle; delay HER2 therapy and adjuvant radiotherapy until after birth. [GTG 12, B and C]', tone: 'blue' },
            { q: 'Surgery needed now?', sub: 'Surgery is possible throughout pregnancy. [GTG 12, C]', yes: 5, no: 7 },
            { end: 'Operate with fetal monitoring before and after; hold chemotherapy until the second trimester. [GTG 12, B and C]', tone: 'amber' },
            { end: 'Reassure and review; any lesion persisting beyond 7 days is referred. [GTG 12]', tone: 'green' },
            { end: 'MDT planning: adapt treatment around the pregnancy, starting chemotherapy from the second trimester. [GTG 12]', tone: 'teal' },
        ],
        quiz: { q: 'A woman at 18 weeks is diagnosed with node-positive breast cancer. Which statement is correct?', opts: ['All treatment must wait until after delivery', 'Surgery and chemotherapy can both proceed now', 'Chemotherapy is safe but surgery is not', 'Termination is required before treatment'], a: 1, why: 'Surgery is possible throughout pregnancy, and chemotherapy can be given in the second and third trimesters - treatment follows the non-pregnant plan adapted by the MDT. [GTG 12, B and C]', ref: 'RCOG GTG 12' },
        pearls: [
            '{c:Refer:} any breast lesion present {b:more than 7 days}. [GTG 12]',
            '{c:Surgery:} any trimester; {c:chemotherapy:} from the second. [GTG 12, B and C]',
            '{c:After birth:} HER2 therapy and adjuvant radiotherapy. [GTG 12, B and D]',
            '{c:Future pregnancy:} does {b:not} raise recurrence risk. [GTG 12, B]',
        ],
    },
    {
        id: 57, title: 'Inherited bleeding disorders in pregnancy', sub: 'Carriers, cffDNA sexing at 9 weeks, and the 0.5 iu/ml threshold', cat: 'Antenatal', code: 'GTG 71', checked: '10 Dec 2026',
        src: 'RCOG GTG 71 (2017)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/management-of-inherited-bleeding-disorders-in-pregnancy-green-top-guideline-no-71',
        blocks: [
            { k: 'trigger', text: 'Two questions at booking: is she a carrier, and what are her baseline factor levels? Haemophilia carriers need fetal sexing by cell-free DNA from 9 weeks, and delivery planning aims for factor levels above 0.5 iu/ml before neuraxial anaesthesia or delivery.' },
            { k: 'step', chip: 'IDENTIFY', sub: 'CARRIERS', lines: [
                '{c:Haemophilia is X-linked} (factor VIII in A, factor IX in B); up to 50% of severe neonatal cases have no family history - build a family tree and test at-risk females for the family mutation. [GTG 71]',
                '{c:Carriers can have low factor levels} and bleed more with procedures, termination, miscarriage and delivery; determine the baseline factor level before pregnancy. [GTG 71, D]',
            ], more: [
                {"h": "MAKE A JOINT PLAN EARLY", "lines": ["Record maternal bleeding and family history even when the carrier is well. Early joint care with obstetrics and the haemophilia service can plan testing, procedures and birth. [GTG 71]", "Write down who will check levels and how to obtain treatment urgently if bleeding occurs. Use the disorder and bleeding history rather than one universal factor threshold. [GTG 71]"]},
            ] },
            { k: 'step', chip: '9 WEEKS', sub: 'FETAL SEXING', lines: [
                '{c:Offer all carriers of severe haemophilia} fetal sex determination by cell-free fetal DNA from {b:9 weeks}. [GTG 71]',
                '{c:Male fetus, status unknown:} offer third-trimester amniocentesis to inform delivery planning. [GTG 71]',
            ], more: [
                {"h": "DISCUSS WHAT TESTING CAN CHANGE", "lines": ["Fetal sex determination does not diagnose or exclude haemophilia. Offer genetic counselling about test options, uncertainty and implications for birth. [GTG 71]", "For a male fetus with unknown haemophilia status, discuss third-trimester amniocentesis for delivery planning as well as the alternative of planning for an at-risk infant. [GTG 71]"]},
            ] },
            { k: 'step', chip: 'LEVELS', sub: 'MONITOR', lines: [
                '{c:Check factor VIII/IX} at booking, before any antenatal procedure and in the third trimester - {b:factor VIII rises in pregnancy; factor IX does not}. [GTG 71]',
                '{c:Levels under 0.5 iu/ml} for procedures or miscarriage: combine treatment with tranexamic acid, continued until bleeding settles. [GTG 71]',
                '{c:Raise levels for delivery:} DDAVP for factor VIII (restrict fluids to {b:1 litre} for 24 hours afterwards), recombinant factor VIII if a non-responder, factor IX concentrate for IX - aim for 1.0 iu/ml. [GTG 71]',
            ], more: [
                {"h": "RECHECK LEVELS AROUND TREATMENT", "lines": ["Repeat factor assays at the relevant gestations and before procedures. A rise in VIII during pregnancy does not imply a similar rise in IX. [GTG 71]", "If replacement is needed, check the measured response. After delivery, guide further treatment by assays and delivery type rather than stopping once the baby is born. [GTG 71]"]},
            ] },
            { k: 'step', chip: 'PROTECT', sub: 'DELIVERY', lines: [
                '{c:Neuraxial anaesthesia} requires factor VIII/IX above {b:0.5 iu/ml}, with experienced clinicians and informed choice. [GTG 71]',
                '{c:At-risk male baby:} {r:avoid ventouse and midcavity forceps}. For the mother, generally avoid intramuscular injections if factor VIII/IX is below 0.5 IU/mL unless adequately covered. Agree neonatal procedures separately with the haemophilia team. [GTG 71]',
                '{c:Continue tranexamic acid postpartum} until lochia is minimal. [GTG 71]',
            ], more: [
                {"h": "SEPARATE MATERNAL AND NEONATAL PLANS", "lines": ["Agree in advance with anaesthesia how factor levels will be checked for epidural placement and removal. Document treatment and escalation if labour starts early. [GTG 71]", "Plan the baby's cord testing and early observation with the neonatal and haemophilia teams. Do not use maternal factor levels to decide neonatal procedures. [GTG 71]"]},
            ] },
            { k: 'route', title: 'VON WILLEBRAND', lines: [
                '{c:Check VWF antigen, activity and factor VIII} at booking, in the third trimester and before invasive procedures. [GTG 71]',
                '{c:Types 2 and 3 and severe type 1:} deliver at a centre with high-risk obstetrics and a haemophilia centre with laboratory monitoring. [GTG 71]',
                '{c:Activity or factor VIII under 0.50 iu/ml} at delivery: DDAVP if responsive (avoid in pre-eclampsia; caution in type 2B) or VWF-containing concentrate, plus tranexamic acid. [GTG 71]',
                '{c:Fetus at risk of type 2 or 3:} {r:no fetal blood sampling, ECV, scalp monitoring, ventouse or midcavity forceps}. [GTG 71]',
            ], more: [
                {"h": "VWD TYPE CHANGES THE ANAESTHETIC PLAN", "lines": ["Normalised activity can permit neuraxial anaesthesia in type 1. Type 2 needs specialist confirmation of correction; avoid neuraxial anaesthesia in type 3. [GTG 71]", "Plan postpartum monitoring for delayed bleeding as VWF and factor VIII fall. Include specialist contact and advice for bleeding after discharge. [GTG 71]"]},
            ] },
            { k: 'final', lines: ['A male neonate with haemophilia risks intracranial and extracranial haemorrhage, including iatrogenic bleeding after delivery - plan cord testing and neonatal surveillance with the haemophilia centre. [GTG 71]'] },
        ],
        trap: '{r:Factor VIII rises in pregnancy - factor IX does not.} A reassuring booking level of factor VIII can mask a carrier\'s baseline bleeding risk; know the pre-pregnancy baseline and re-check in the third trimester. [GTG 71]',
        flags: [
            'Neuraxial anaesthesia requires factor levels above {b:0.5 iu/ml}. [GTG 71]',
            'No ventouse or midcavity forceps for babies at risk of haemophilia or severe VWD. [GTG 71]',
        ],
        walk: [
            { q: 'Known or possible haemophilia carrier or VWD?', sub: 'Build a family tree; test at-risk females for the family mutation. [GTG 71]', yes: 1, no: 7 },
            { q: 'Carrier of severe haemophilia?', sub: 'X-linked factor VIII or IX deficiency. [GTG 71]', yes: 2, no: 5 },
            { q: 'Fetal sex known?', sub: 'Cell-free fetal DNA from 9 weeks for all carriers of severe haemophilia. [GTG 71]', yes: 3, no: 8 },
            { q: 'Male fetus?', sub: 'Third-trimester amniocentesis if haemophilia status is unknown. [GTG 71]', yes: 4, no: 6 },
            { end: 'Avoid ventouse and midcavity forceps; plan cord testing and neonatal surveillance with the haemophilia centre. [GTG 71]', tone: 'amber' },
            { end: 'VWD: check VWF antigen, activity and factor VIII at booking and in the third trimester; deliver types 2-3 at a specialist centre; DDAVP or concentrate if activity is under 0.50 iu/ml. [GTG 71]', tone: 'blue' },
            { end: 'Female fetus: routine care with third-trimester maternal factor re-check. [GTG 71]', tone: 'green' },
            { end: 'Routine care. [GTG 71]', tone: 'green' },
            { end: 'Arrange cell-free fetal DNA fetal sexing from 9 weeks. [GTG 71]', tone: 'teal' },
        ],
        quiz: { q: 'A known haemophilia A carrier is 10 weeks pregnant. What does GTG 71 recommend now?', opts: ['Chorionic villus sampling', 'Fetal sex determination by cell-free fetal DNA', 'Amniocentesis', 'No testing until the third trimester'], a: 1, why: 'All carriers of severe haemophilia are offered fetal sex determination by cell-free fetal DNA from 9 weeks; third-trimester amniocentesis is reserved for male fetuses whose haemophilia status is unknown. [GTG 71]', ref: 'RCOG GTG 71' },
        pearls: [
            '{c:9 weeks:} cffDNA fetal sexing for carriers of severe haemophilia. [GTG 71]',
            '{c:Levels:} factor VIII rises in pregnancy; {b:factor IX does not}. [GTG 71]',
            '{c:Neuraxial:} factor above {b:0.5 iu/ml}. [GTG 71]',
            '{c:At-risk male baby:} {r:no ventouse or midcavity forceps}. [GTG 71]',
        ],
    },
    {
        id: 58, title: 'Missed combined pill, ring or patch', sub: 'One pill: nothing. Two or more: condoms for 7 days. Mind the hormone-free interval', cat: 'Contraception and urogynaecology', code: 'FSRH 2020', checked: '10 Dec 2026',
        src: 'FSRH CEU guidance (2020, amended 2021)', href: 'https://www.cosrh.org/Public/Public/Documents/fsrh-ceu-guidance-recommended-actions-after-incorrect-use.aspx',
        blocks: [
            { k: 'trigger', text: 'One missed pill needs nothing but taking it; two or more means condoms for 7 days; the hormone-free interval is where the risk lives. These rules cover monophasic ethinylestradiol 20-35 microgram pills in a 21/7 regimen - not Qlaira, Zoely, Eloine or estetrol-containing pills.' },
            { k: 'step', chip: '48-72H', sub: 'ONE MISSED PILL', lines: [
                '{c:One missed pill} (48 to under 72 hours since the last pill): take it as soon as possible and continue the rest on time. [FSRH 2020]',
                '{c:No EC and no extra precautions}, provided use was consistent and correct earlier in week 1 and the 7 days before the HFI, or in the previous 7 days for weeks 2 and 3. [FSRH 2020]',
            ], more: [
                {"h": "CHECK THE PRODUCT AND THE CLOCK", "lines": ["Ask for the brand and regimen. The standard pill table is for monophasic 20–35 microgram ethinylestradiol pills designed for 21/7 use, not Qlaira, Zoely, Eloine or estetrol pills. [FSRH incorrect use guidance]", "Time from the last active pill, not from a placebo or the date the pack began. Confirm that earlier use was correct before advising that no extra steps are needed. [FSRH incorrect use guidance]"]},
            ] },
            { k: 'step', chip: '72H+', sub: 'TWO OR MORE MISSED', lines: [
                '{c:Take the most recent missed pill} as soon as possible, continue the rest on time, and use condoms or avoid sex until {b:7 consecutive days} of pills. [FSRH 2020]',
                '{c:Week 1} (2-7 pills missed): consider EC if UPSI occurred during the HFI or week 1, and a follow-up pregnancy test. [FSRH 2020]',
                '{c:Week 2 or 3:} EC is not required if use was correct in the previous 7 days; if 2 or more pills were missed in the 7 days before a scheduled HFI, {b:omit that HFI}. [FSRH 2020]',
            ], more: [
                {"h": "ASSESS SEX DURING THE EXTENDED BREAK", "lines": ["Record when unprotected sex occurred and whether missed pills extended the hormone-free interval. Consider emergency contraception especially after missed pills in week 1 with relevant exposure. [FSRH incorrect use guidance]", "Explain seven consecutive correctly used active pills for protection and whether to skip the next hormone-free interval. Provide dated restart and testing instructions. [FSRH incorrect use guidance]"]},
            ] },
            { k: 'step', chip: '9 DAYS', sub: 'LATE RESTART AND NEW START', lines: [
                '{c:Late restart after the HFI} ({b:9 or more} completed days since the last active pill): take the most recent pill now, continue as usual, condoms or avoid sex for 7 consecutive days, consider EC if UPSI occurred during or after the HFI. [FSRH 2020]',
                '{c:More than 7 consecutive pills missed} in any week: manage as a {b:new start} - consider an immediate pregnancy test and EC, quick start a new pack (or another effective method), condoms for 7 days. [FSRH 2020]',
            ], more: [
                {"h": "MATCH RESTART TO THE EMERGENCY METHOD", "lines": ["Ask about recent contraception and the timing of sex before choosing emergency contraception. Oral ulipristal generally requires waiting five days before restarting hormonal contraception; seek method-specific advice. [FSRH emergency contraception]", "Explain barrier use during the wait and until protection returns. Agree a follow-up pregnancy test after the last unprotected sex as indicated. [FSRH emergency contraception]"]},
            ] },
            { k: 'route', title: 'RING AND PATCH', lines: [
                '{c:Removed or detached} under {b:48 hours}: reinsert or replace as soon as possible; no EC and no extra precautions if earlier use was correct. [FSRH 2020]',
                '{c:48 hours or more:} reinsert or replace, keep to the scheduled removal day, condoms or abstinence for {b:7 consecutive days}; consider EC in week 1, and omit the HFI if it happened in the week before one. [FSRH 2020]',
                '{c:Ring worn too long:} up to 28 days needs no extra action; over 4 and up to 5 weeks - omit the HFI, insert a new ring, condoms for 7 days, consider a pregnancy test; over 5 weeks - also consider EC. [FSRH 2020]',
                '{c:Late ring or patch restart:} {b:8 or more completed days} since removal for the HFI triggers the missed-dose rules (for ring and patch the HFI starts at removal). [FSRH 2020]',
            ], more: [
                {"h": "DISTINGUISH LATE RESTART FROM AN EARLY DETACHMENT", "lines": ["Record exactly when the patch or ring came off, when replacement was due and whether the break followed correct use. Use the relevant ring or patch table. [FSRH incorrect use guidance]", "Give an exact replacement or removal day and state whether the next break is omitted. If dates are uncertain and sex occurred, assess pregnancy and emergency contraception risk. [FSRH incorrect use guidance]"]},
            ] },
            { k: 'final', lines: ['The rules are deliberately overcautious and simple, and still leave a possible pregnancy risk - offer a follow-up pregnancy test and discuss reliable alternatives including LARC. [FSRH 2020]'] },
        ],
        trap: '{r:These rules do not cover every pill.} Qlaira, Zoely, Eloine and estetrol-containing pills have their own regimens - the missed-pill rules apply only to monophasic ethinylestradiol 20-35 microgram pills in a 21/7 regimen. [FSRH 2020]',
        flags: [
            'Two or more pills missed in the week before the hormone-free interval: {b:omit the HFI}. [FSRH 2020]',
            'Pill HFI maths: restarting at or after {b:9 completed days} since the last active pill needs action. [FSRH 2020]',
        ],
        walk: [
            { q: 'Late restart after the hormone-free interval?', sub: 'Pill: 9 or more completed days since the last active pill. [FSRH 2020]', yes: 4, no: 1 },
            { q: 'Two or more pills missed (72 hours or more)?', sub: 'More than 7 consecutive pills missed counts as a new start. [FSRH 2020]', yes: 2, no: 3 },
            { q: 'Missed in week 1 after the HFI?', sub: 'The hormone-free interval is where the risk lives. [FSRH 2020]', yes: 5, no: 6 },
            { end: 'One missed pill (48 to under 72 hours): take it as soon as possible and continue on time; no EC and no extra precautions if earlier use was correct. [FSRH 2020]', tone: 'green' },
            { end: 'Take the most recent pill now, condoms or abstinence for 7 consecutive days; consider EC if UPSI during or after the HFI, and a follow-up pregnancy test. [FSRH 2020]', tone: 'amber' },
            { end: 'Take the most recent missed pill now, condoms or abstinence until 7 consecutive pills; consider EC if UPSI in the HFI or week 1, and a follow-up pregnancy test. [FSRH 2020]', tone: 'red' },
            { end: 'Take the most recent missed pill now, condoms or abstinence for 7 days; EC not required if the previous 7 days were correct; omit the HFI if 2 or more pills were missed in the week before it. [FSRH 2020]', tone: 'blue' },
        ],
        quiz: { q: 'A woman on a 21/7 monophasic pill missed 3 pills in week 2, with correct use in the 7 days before. What does FSRH advise?', opts: ['Emergency contraception now', 'Take the most recent missed pill, condoms until 7 consecutive pills, no EC needed', 'Discard the pack and quick start a new one', 'No action at all'], a: 1, why: 'For 2 or more missed pills in week 2 or 3 with correct use in the previous 7 days: take the most recent missed pill, use condoms until 7 consecutive pills, and EC is not required. [FSRH 2020]', ref: 'FSRH CEU 2020' },
        pearls: [
            '{c:One pill:} take it - no EC, no extra precautions. [FSRH 2020]',
            '{c:Two or more:} condoms until {b:7 consecutive pills}; EC only in week 1. [FSRH 2020]',
            '{c:Before the HFI:} 2 or more missed means {b:omit the HFI}. [FSRH 2020]',
            '{c:Ring and patch:} {b:48 hours} is the threshold; late restart is {b:8 days}. [FSRH 2020]',
        ],
    },
    {
        id: 59, title: 'Ovarian hyperstimulation syndrome', sub: 'Haemoconcentration with low sodium; outpatients for most, LMWH for severe', cat: 'Gynaecology', code: 'GTG 5', checked: '10 Dec 2026',
        src: 'RCOG GTG 5 (2026)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/the-management-of-ovarian-hyperstimulation-syndrome-green-top-guideline-no-5',
        blocks: [
            { k: 'trigger', text: 'OHSS is hypovolaemia with haemoconcentration: fluid leaves the vessels and the blood turns prothrombotic. Grade it with the RCOG/HFEA classification, keep mild and moderate as outpatients, avoid NSAIDs, and give LMWH for severe disease.' },
            { k: 'step', chip: 'TIMING', sub: 'SUSPECT', lines: [
                '{c:Early OHSS} presents within {b:7 days} of the hCG trigger after an excessive response; {c:late OHSS} presents at {b:10 days or more}, driven by the endogenous hCG of early pregnancy - longer and more severe. [GTG 5, D]',
                '{c:Risk factors:} previous OHSS, PCOS or polycystic morphology, high AMH or antral follicle count, younger age; risk rises with conception and multiple pregnancy. [GTG 5]',
            ], more: [
                {"h": "ASK ABOUT TRIGGER, RETRIEVAL AND TRANSFER", "lines": ["Record the dates of trigger, egg collection and any transfer, and ask about pregnancy status. Later symptoms after conception can last longer as endogenous hCG rises. [GTG 5, 2026 sections 4–5]", "Tell the treating fertility clinic so it can help assess risk, coordinate follow-up and fulfil reporting duties where applicable. [GTG 5, 2026 section 7]"]},
            ] },
            { k: 'step', chip: 'PARADOX', sub: 'DIAGNOSIS', lines: [
                '{c:Clinical diagnosis:} bloating, pain, nausea and vomiting, breathlessness, reduced urine output; haematocrit over {b:0.45} and abnormal fluid or electrolyte markers can indicate severe disease. Assess trends and exclude other causes; do not use a single lab finding to diagnose OHSS. [GTG 5, 2026]',
                '{r:Severe pain, fever or peritonism is not typical OHSS} - exclude torsion, cyst rupture, infection and ectopic pregnancy. [GTG 5]',
            ], more: [
                {"h": "DO NOT MISS OTHER ACUTE DIAGNOSES", "lines": ["Assess vital signs, oxygenation, urine output, renal function and haematocrit. Consider ultrasound and pregnancy testing as appropriate. [GTG 5, 2026 section 5]", "Marked focal pain, fever or peritonism needs assessment for other causes, including torsion, rupture, infection and ectopic pregnancy. [GTG 5, 2026 section 5]"]},
            ] },
            { k: 'step', chip: 'GRADE', sub: 'RCOG/HFEA', lines: [
                '{c:Grade severity} mild, moderate, severe or critical; ovarian size may not match severity after egg collection - read findings in clinical context. [GTG 5, D]',
                '{c:Early OHSS before a fresh embryo transfer:} {b:freeze all embryos} and transfer in a later cycle - lowers moderate to severe OHSS without hurting live birth rates. [GTG 5, D]',
            ], more: [
                {"h": "GRADE THE PATIENT, NOT THE OVARY", "lines": ["Use the RCOG/HFEA category and clinical context; ovarian size can underestimate severity after follicular aspiration. [GTG 5, 2026 Table 3]", "Watch for oliguria, tense ascites, pleural effusion, acute respiratory distress or thrombosis; escalating features need urgent review. [GTG 5, 2026 Table 3]"]},
            ] },
            { k: 'step', chip: 'OUT', sub: 'OUTPATIENT', lines: [
                '{c:Mild, moderate and selected severe cases:} outpatient care - drink to thirst, paracetamol or codeine, {r:avoid NSAIDs} (renal function), fluid balance charting, review every {b:2-3 days}. [GTG 5, D]',
                '{c:Ultrasound-guided paracentesis} (abdominal or transvaginal) can avoid admission. [GTG 5, D]',
            ], more: [
                {"h": "OUTPATIENT CARE NEEDS A SAFETY NET", "lines": ["Check ability to drink, monitor symptoms and attend follow-up. Give daytime and out-of-hours contacts plus escalation advice for worsening pain, breathlessness or falling urine output. [GTG 5, 2026 section 9]", "Assess thrombosis risks even in moderate disease. Selected severe outpatients need anti-embolism stockings and LMWH unless contraindicated; individualise duration. [GTG 5, 2026 section 9.2]"]},
            ] },
            { k: 'step', chip: 'ADMIT', sub: 'SEVERE', lines: [
                '{c:Admit for:} uncontrolled pain, inability to keep up fluids, or worsening despite outpatient care; oral fluids guided by thirst, cautious IV (vigorous crystalloid worsens ascites), albumin 20% for persistent haemoconcentration. [GTG 5, D]',
                '{c:Thromboprophylaxis:} OHSS is prothrombotic - stockings and {b:LMWH} for severe disease, admitted or not; individualise the duration of LMWH to risk factors and whether conception occurred. [GTG 5, 2026]',
                '{c:Thrombosis can be upper-body or arterial}, even weeks after apparent improvement - dizziness, visual loss or neck pain. [GTG 5, D]',
            ], more: [
                {"h": "ESCALATE IF FOLLOW-UP OR ORGAN FUNCTION IS UNSAFE", "lines": ["Hospital care should be considered with uncontrolled pain, poor oral intake, worsening symptoms or inability to attend frequent review. Critical OHSS needs urgent senior and multidisciplinary care. [GTG 5, 2026 section 10]", "Arrange contact with the fertility team through recovery, including after discharge. Assess new breathlessness, chest symptoms or neurological signs urgently for complications. [GTG 5, 2026 sections 9–10]"]},
            ] },
            { k: 'final', lines: ['Licensed clinics must report severe or critical OHSS to the HFEA, and follow up until resolution; pregnancies with OHSS may carry higher pre-eclampsia and preterm birth risk. [GTG 5]'] },
        ],
        trap: '{r:Low sodium in OHSS is not a deficit to correct.} It reflects reset vasopressin and thirst osmotic thresholds with haemoconcentration - treat the hypovolaemia, not the number; vigorous IV crystalloid can worsen ascites. [GTG 5]',
        flags: [
            'Urine output under {b:1000 mL/24 h} warrants review. Below {b:300 mL/24 h} or fluid balance over +1000 mL/24 h should prompt suspicion of severe OHSS. [GTG 5, 2026]',
            'NSAIDs are avoided in OHSS - they threaten renal function. [GTG 5, D]',
        ],
        walk: [
            { q: 'Symptoms after gonadotropin stimulation or trigger?', sub: 'Bloating, pain, nausea, breathlessness, oliguria. [GTG 5]', yes: 1, no: 6 },
            { q: 'Severe pain, fever or peritonism?', sub: 'Not typical of OHSS alone. [GTG 5]', yes: 5, no: 2 },
            { q: 'Severe or critical features?', sub: 'Oliguria, tense ascites, haemoconcentration, effusions. [GTG 5, D]', yes: 4, no: 3 },
            { end: 'Outpatient care: drink to thirst, paracetamol or codeine, no NSAIDs, review every 2-3 days; ultrasound-guided paracentesis if needed. [GTG 5, D]', tone: 'blue' },
            { end: 'Urgent senior assessment: critical OHSS needs hospital care. Some severe cases can be monitored as outpatients only after careful selection. Assess fluid balance and thrombosis risk. [GTG 5, 2026]', tone: 'amber' },
            { end: 'Exclude torsion, ruptured cyst, infection and ectopic pregnancy; urgent senior review. [GTG 5]', tone: 'red' },
            { end: 'Reassure; give written OHSS information with a 24-hour contact number. [GTG 5]', tone: 'green' },
        ],
        quiz: { q: 'Three days after egg collection a woman has bloating, haematocrit 0.48, sodium 129 and ascites. What is the safest next step?', opts: ['Admit for IV fluids to correct the sodium', 'Urgent specialist assessment for severe OHSS, including fluid balance, renal function and thrombosis risk', 'Furosemide for the ascites', 'High-dose IV crystalloid'], a: 1, why: 'Haematocrit above 0.45 and sodium below 135 are severe features. Do not assume outpatient care is safe from comfort or oral intake alone; assess severity and safety of follow-up with the fertility team. [GTG 5, 2026 Table 3]', ref: 'RCOG GTG 5' },
        pearls: [
            '{c:Early vs late:} under {b:7 days} after trigger vs {b:10 days} or more (pregnancy-driven, worse). [GTG 5, D]',
            '{c:Severe features:} haematocrit over {b:0.45}, clinical ascites, oliguria or abnormal electrolytes warrant specialist review. [GTG 5, 2026 Table 3]',
            '{c:Outpatient:} drink to thirst; {r:no NSAIDs}. [GTG 5, D]',
            '{c:Severe:} stockings and LMWH, admitted or not. [GTG 5, C]',
        ],
    },
    {
        id: 60, title: 'Problematic bleeding on contraception', sub: 'Clear the checklist first; under 3 months, reassure', cat: 'Contraception and urogynaecology', code: 'FSRH 2015', checked: '10 Dec 2026',
        src: 'FSRH CEU guidance (2015)', href: 'https://www.cosrh.org/Public/Public/Documents/ceu-guidance-problematic-bleeding-hormonal-contraception.aspx',
        blocks: [
            { k: 'trigger', text: 'Before blaming the method, clear the checklist: history (correct use, interacting medicines, other symptoms), STI testing, cervical screening history, and a pregnancy test. Under 3 months of use, bleeding usually settles - reassure and follow up.' },
            { k: 'step', chip: 'CHECK', sub: 'FOR EVERYONE', lines: [
                '{c:History:} her concerns, correct method use, interacting medication, illness altering absorption, and other symptoms - pain, dyspareunia, abnormal discharge, heavy or postcoital bleeding. [FSRH 2015]',
                '{c:Exclude STIs} (chlamydia as a minimum when at risk), {c:check cervical screening} participation, and {c:consider a pregnancy test}. [FSRH 2015]',
            ], more: [
                {"h": "CHECK FOR ANOTHER CAUSE BEFORE CHANGING METHOD", "lines": ["Ask about the start date, recent switches, missed doses, interacting medicines, new partners and the pattern and severity of bleeding. [FSRH problematic bleeding]", "Check pregnancy risk, offer STI testing when indicated and review screening history. Screening is not a diagnostic test for symptomatic bleeding. [FSRH problematic bleeding]"]},
            ] },
            { k: 'step', chip: '3 MONTHS', sub: 'THE SPLIT', lines: [
                '{c:Under 3 months of use} with the checklist clear: gynaecological examination and further investigation are not routinely required - reassure and arrange follow-up; medical management can be considered if she requests it. [FSRH 2015]',
                '{c:The 3-month cut-off is arbitrary}, not evidence-based; bleeding commonly persists for the first {b:6 months} with the LNG-IUS and progestogen-only implants. [FSRH 2015]',
            ], more: [
                {"h": "SAFETY-NET EARLY BLEEDING", "lines": ["Explain the expected bleeding pattern for the specific method. Early bleeding without other symptoms or risks can often be observed if acceptable to the patient. [FSRH problematic bleeding]", "Arrange reassessment if bleeding persists or worsens, or pain, heavy bleeding, discharge or bleeding after sex develops. Assess sooner when another cause is suspected. [FSRH problematic bleeding]"]},
            ] },
            { k: 'step', chip: 'EXAMINE', sub: 'PERSISTENT', lines: [
                '{c:Speculum examination} when bleeding persists beyond 3 months, the pattern changes, medical treatment fails, or she is not participating in the screening programme; add a bimanual examination with pain, dyspareunia or abnormal discharge. [FSRH 2015]',
                '{c:Further investigation} (ultrasound, biopsy, hysteroscopy) for symptoms, age {b:45 or over}, or risk factors for endometrial cancer; {r:suspected cervical cancer: urgent colposcopy referral}. [FSRH 2015]',
            ], more: [
                {"h": "LET SYMPTOMS AND RISK GUIDE EXAMINATION", "lines": ["Examine for persistent or changed bleeding, additional symptoms or unresolved concerns. Assess endometrial cancer risk instead of attributing bleeding to age or contraception alone. [FSRH problematic bleeding]", "Choose imaging or sampling based on the likely cause. A cervix that appears suspicious for cancer needs urgent referral under the local suspected-cancer pathway. [FSRH problematic bleeding]"]},
            ] },
            { k: 'route', title: 'TREAT BY METHOD', lines: [
                '{c:CHC users:} continue the same pill for at least 3 months; choose a COC with the EE dose giving the best cycle control (up to {b:35 micrograms}); no evidence one pill or progestogen beats another. [FSRH 2015]',
                '{c:POP users:} a different POP can be tried - traditional POP and desogestrel POP have different patterns; {r:no evidence supports two POPs a day}. [FSRH 2015]',
                '{c:Implant, injectable or IUS:} a first-line COC (30-35 micrograms EE with levonorgestrel or norethisterone) can be considered for up to {b:3 months}, continuously or cyclically (unlicensed); mefenamic acid or short-course tranexamic acid may shorten DMPA bleeding episodes. [FSRH 2015]',
                '{c:DMPA:} no evidence that shortening the injection interval improves bleeding, though it may be given after a 10-week interval. [FSRH 2015]',
            ], more: [
                {"h": "KEEP CONTRACEPTIVE COVER DURING TREATMENT OR SWITCHING", "lines": ["Before offering a combined pill for bleeding on another method, check estrogen eligibility and explain whether the use is off-label. [FSRH problematic bleeding]", "If the patient prefers to change method, agree transition timing and any backup needed. Pain or missing IUD threads needs assessment for displacement, expulsion or perforation. [FSRH problematic bleeding]"]},
            ] },
            { k: 'final', lines: ['LNG-IUS users with pain, discharge or non-visible threads need investigation to exclude expulsion, perforation or infection - not just a bleeding review. [FSRH 2015]'] },
        ],
        trap: '{r:Do not investigate every early bleeder.} With the checklist clear and under 3 months of use, examination and further investigation are not routinely required - the cut-off is arbitrary, and LNG-IUS and implant bleeding commonly persists for 6 months. [FSRH 2015]',
        flags: [
            'New partner or a changed bleeding pattern: retest for STIs before adjusting the method. [FSRH 2015]',
            'Suspected cervical cancer presenting with abnormal bleeding: urgent colposcopy referral. [FSRH 2015]',
        ],
        walk: [
            { q: 'History, STI risk, screening and pregnancy checked?', sub: 'The checklist comes before any method change. [FSRH 2015]', yes: 1, no: 7 },
            { q: 'Less than 3 months since starting the method?', sub: 'Bleeding often settles; up to 6 months for LNG-IUS and implants. [FSRH 2015]', yes: 5, no: 2 },
            { q: 'Persistent, changed pattern, failed treatment, or not screened?', sub: 'Speculum examination is indicated. [FSRH 2015]', yes: 3, no: 6 },
            { q: 'Symptoms, age 45 or over, or endometrial cancer risk factors?', sub: 'Pain, dyspareunia, heavy bleeding. [FSRH 2015]', yes: 4, no: 6 },
            { end: 'Further investigation: ultrasound, biopsy or hysteroscopy as appropriate; urgent colposcopy if cervical cancer is suspected. [FSRH 2015]', tone: 'amber' },
            { end: 'Reassure and arrange follow-up; medical management can be considered if she requests it. [FSRH 2015]', tone: 'green' },
            { end: 'Normal findings: reassure and consider medical management by method - continue the COC, switch the POP, or a short-course COC for implant or DMPA bleeding. [FSRH 2015]', tone: 'blue' },
            { end: 'Complete the checklist first: history, chlamydia testing, screening history, pregnancy test. [FSRH 2015]', tone: 'teal' },
        ],
        quiz: { q: 'A 25-year-old has spotting 2 months after starting a 20-microgram COC. Checklist clear, no other symptoms. First step?', opts: ['Pelvic ultrasound', 'Reassure and continue the same pill for at least 3 months', 'Switch to a 35-microgram pill immediately', 'Endometrial biopsy'], a: 1, why: 'Under 3 months of use with the checklist clear, examination and investigation are not routinely required - bleeding may settle, so reassure, follow up, and continue the same pill. [FSRH 2015]', ref: 'FSRH CEU 2015' },
        pearls: [
            '{c:Checklist first:} history, STI testing, screening, pregnancy test. [FSRH 2015]',
            '{c:Under 3 months:} reassure - the cut-off is arbitrary ({b:6 months} for LNG-IUS and implants). [FSRH 2015]',
            '{c:Speculum:} persistent, changed pattern, failed treatment, or not screened. [FSRH 2015]',
            '{c:Implant or DMPA bleeding:} short-course COC for up to {b:3 months} (unlicensed). [FSRH 2015]',
        ],
    },
    {
        id: 61, title: 'Amniocentesis and CVS', sub: 'Quote below 0.5%; never amnio before 15+0, never CVS before 10+0', cat: 'Antenatal', code: 'GTG 8', checked: '10 Dec 2026',
        src: 'RCOG GTG 8 (2021)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/amniocentesis-and-chorionic-villus-sampling-green-top-guideline-no-8',
        blocks: [
            { k: 'trigger', text: 'Quote the honest numbers: with an appropriately trained operator the additional miscarriage risk is likely below 0.5% for both amniocentesis and transabdominal CVS. Never amniocentesis before 15+0, never CVS before 10+0.' },
            { k: 'step', chip: 'QUOTE', sub: 'THE RISK', lines: [
                '{c:Additional pregnancy-loss risk} likely {b:below 0.5%} for both amniocentesis and transabdominal CVS with an appropriately trained operator; recent pooled estimates are 0.1-0.35%. [GTG 8, B]',
                '{c:Twins:} around {b:1%} with a skilled operator; detailed mapping before sampling and unambiguous labelling by orientation, not numbers. [GTG 8, B]',
            ], more: [
                {"h": "EXPLAIN ADDITIONAL RISK AND ALTERNATIVES", "lines": ["Distinguish estimated procedure-related miscarriage risk from the pregnancy's background risk; use recent local complication data when available. [GTG 8, consent and complications]", "Document the reason for testing, alternatives and the option to decline; explain which results are expected, how and when they will arrive, and sample storage. [GTG 8, consent]"]},
            ] },
            { k: 'step', chip: 'LIMITS', sub: 'TIMING AND TECHNIQUE', lines: [
                '{c:Amniocentesis} {r:not before 15+0} - earlier raises talipes and loss risk. [GTG 8, A]',
                '{c:CVS} {r:not before 10+0}, preferably from 11+0; the usual window is 11+0 to 13+6, with individualised counselling at 14+0 to 14+6. [GTG 8, D]',
                '{c:Technique:} transcervical CVS by cannula carried a higher loss rate - forceps or transabdominal CVS preferred where feasible. [GTG 8]',
            ], more: [
                {"h": "CHOOSE THE TEST FOR GESTATION AND QUESTION", "lines": ["CVS samples placental tissue, whereas amniocentesis samples amniotic fluid. Discuss the merits of CVS at 14+0–14+6 versus waiting for amniocentesis from 15+0. [GTG 8, key points]", "Describe the possibility of repeat sampling or an inconclusive result before consent, especially when the answer will inform a time-sensitive decision. [GTG 8, complications and consent]"]},
            ] },
            { k: 'step', chip: '20/YEAR', sub: 'OPERATOR STANDARDS', lines: [
                '{c:Perform or supervise} ideally at least {b:20 procedures per year}; audit failures, bloody taps and losses; review practice if an operator\'s annual loss rate of normal babies exceeds 3%. [GTG 8]',
                '{c:Sterile technique} with continuous ultrasound; cloudy or purulent fluid, or suspected infection: send fluid for microbiology and consider antibiotics. [GTG 8]',
            ], more: [
                {"h": "MAP AND LABEL MULTIPLE PREGNANCIES", "lines": ["Use reproducible maternal left/right or upper/lower labels and map the pregnancy before sampling. Avoid numbering that could be interpreted differently on a later scan. [GTG 8, multiple pregnancy]", "Where fetuses cannot be distinguished clearly on ultrasound, use two operators to confirm labelling. Ensure the laboratory receives an unambiguous sample map. [GTG 8, multiple pregnancy]"]},
            ] },
            { k: 'step', chip: 'RESULTS', sub: 'CAUTION', lines: [
                '{c:CVS rapid test (QF-PCR) suggesting aneuploidy} {b:without} a structural anomaly: await the full karyotype before decisions - confined placental mosaicism occurs in 1-2%. [GTG 8]',
                '{c:Third-trimester amniocentesis:} preterm labour about 4-8% before 37 weeks; culture failure rises with gestation. [GTG 8]',
            ], more: [
                {"h": "DO NOT OVER-INTERPRET AN EARLY RESULT", "lines": ["A CVS sample represents the placenta. Discuss possible confined placental mosaicism and the need for further testing with fetal medicine and genetics when a rapid result does not fit the ultrasound findings. [GTG 8, laboratory aspects]", "Later amniocentesis has a higher chance of failed cell culture; discuss likely turnaround and the possibility of an inconclusive result with the laboratory before testing. [GTG 8, third-trimester amniocentesis]"]},
            ] },
            { k: 'step', chip: 'VIRUSES', sub: 'BEFORE THE NEEDLE', lines: [
                '{c:Review screening and viral load} before any invasive test; HIV status unknown: {b:delay testing until known}; on effective treatment with an undetectable load, transmission risk is very low. [GTG 8]',
                '{c:Hepatitis B} transmission rises with viral load; limited hepatitis C data show no demonstrated transmission risk. [GTG 8]',
                '{c:Rhesus:} prophylactic anti-D for non-sensitised rhesus-negative women after the procedure, with written aftercare advice. [GTG 8]',
            ], more: [
                {"h": "COMPLETE THE PRE-TEST AND AFTERCARE CHECKS", "lines": ["Review blood-borne virus screening, relevant antigen tests and viral load before proceeding; discuss transmission risk individually with specialists as needed. [GTG 8, key points]", "Agree contact instructions for symptoms after the procedure and document anti-D prophylaxis when appropriate for a previously unsensitised RhD-negative woman. [GTG 8, consent and aftercare]"]},
            ] },
            { k: 'final', lines: ['Written informed consent covers risks, how and when results come, storage, alternatives and opting out - quote local complication data where possible. [GTG 8]'] },
        ],
        trap: '{r:A high-chance CVS rapid test is not always the final word.} With no structural anomaly, confined placental mosaicism (1-2%) means the full karyotype comes before any decision. [GTG 8]',
        flags: [
            'Amniocentesis never before {b:15+0}; CVS never before {b:10+0}. [GTG 8, A and D]',
            'Delay invasive testing until HIV status is known. [GTG 8]',
        ],
        walk: [
            { q: 'Diagnostic testing indicated?', sub: 'High-chance screening result, fetal anomaly, or known genetic risk. [GTG 8]', yes: 1, no: 6 },
            { q: 'Gestation 11+0 to 13+6?', sub: 'The CVS window; amniocentesis from 15+0. [GTG 8, A and D]', yes: 2, no: 3 },
            { q: 'Placenta accessible transabdominally?', sub: 'Transabdominal or forceps CVS preferred over transcervical cannula. [GTG 8]', yes: 4, no: 5 },
            { q: 'Before 15+0?', sub: 'Amniocentesis before 15+0 raises talipes and loss risk. [GTG 8, A]', yes: 5, no: 4 },
            { end: 'Proceed with continuous ultrasound and sterile technique; quote below 0.5% added loss risk; anti-D if rhesus negative. [GTG 8, B]', tone: 'blue' },
            { end: 'Wait: CVS from 10+0 (preferably 11+0), amniocentesis from 15+0. [GTG 8, A and D]', tone: 'amber' },
            { end: 'Continue the screening pathway; offer cffDNA where appropriate. [GTG 8]', tone: 'green' },
        ],
        quiz: { q: 'A woman at 13+2 with a high-chance combined test wants the earliest definitive answer. What do you offer?', opts: ['Amniocentesis now', 'Transabdominal CVS, quoting an added loss risk below 0.5%', 'Waiting until 15 weeks as the only option', 'cffDNA as a diagnostic test'], a: 1, why: 'CVS is appropriate from 11+0 to 13+6 and carries an added miscarriage risk likely below 0.5% with a trained operator - the same figure quoted for amniocentesis. [GTG 8, B and D]', ref: 'RCOG GTG 8' },
        pearls: [
            '{c:Quote:} added loss risk {b:below 0.5%} for both; twins about {b:1%}. [GTG 8, B]',
            '{c:Never:} amnio before {b:15+0}, CVS before {b:10+0}. [GTG 8, A and D]',
            '{c:CVS rapid test, no anomaly:} await the full karyotype. [GTG 8]',
            '{c:After:} anti-D if rhesus negative. [GTG 8]',
        ],
    },
    {
        id: 62, title: 'cffDNA screening (NIPT)', sub: 'The best screening test for T21, T18, T13 - but never a diagnosis', cat: 'Antenatal', code: 'GTG 77', checked: '10 Dec 2026',
        src: 'RCOG GTG 77 (2026)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/cell-free-fetal-dna-screening-for-chromosomal-anomalies-green-top-guideline-no-77',
        blocks: [
            { k: 'trigger', text: 'cffDNA is the best screening test we have for trisomies 21, 18 and 13 - but it is a screening test, never diagnostic, and women must be told this explicitly. High-chance results always need a confirmatory invasive test.' },
            { k: 'step', chip: 'OFFER', sub: 'FIRST LINE', lines: [
                '{c:GTG 77 recognises} first-line or contingent cffDNA screening. In the {b:NHS England FASP}, NIPT is offered after a higher-chance combined or quadruple test, alongside the options of diagnostic testing or no further testing. [GTG 77; NHS FASP]',
                '{c:Accuracy:} detection about {b:98-99% for T21} with very low false-positive rates - far better than the combined test (about 90% at 5% FPR). [GTG 77]',
                '{c:Previous affected pregnancy} (T21, T18 or T13): offer cffDNA as first-line screening. [GTG 77, GPP]',
            ], more: [
                {"h": "EXPLAIN THE LOCAL SCREENING OFFER", "lines": ["In England's NHS pathway, after a higher-chance combined or quadruple result the options are NIPT, direct prenatal diagnosis or no more testing. [NHS FASP]", "NIPT estimates the chance of T21, T18 and T13 from mainly placental DNA. It cannot confirm a fetal diagnosis or rule out all genetic conditions. [NHS FASP; GTG 77]"]},
            ] },
            { k: 'step', chip: 'LIMITS', sub: 'WHEN NOT TO', lines: [
                '{c:NT of 3.5 mm or more, or any fetal anomaly:} fetal medicine referral and offer invasive diagnostic testing - cffDNA only if invasive testing is declined. [GTG 77, A]',
                '{r:Not recommended} for copy number variants or rare autosomal trisomies. [GTG 77, B]',
                '{c:Twins:} cffDNA may be offered, but {r:not with a vanishing twin} and not in triplets or higher. [GTG 77, A, C and D]',
            ], more: [
                {"h": "LET ULTRASOUND CHANGE THE NEXT STEP", "lines": ["An anomaly or raised nuchal translucency warrants fetal-medicine review and an offer of diagnostic testing rather than relying on a low-chance NIPT. [GTG 77]", "Clarify plurality and history of a vanishing twin before sampling. A vanished twin's placental DNA may still affect the result. [NHS FASP; GTG 77]"]},
            ] },
            { k: 'step', chip: 'FAILED', sub: 'LOW FETAL FRACTION', lines: [
                '{c:Low fetal fraction} is the main cause of test failure - more likely before 10 weeks, with raised BMI and assisted conception. [GTG 77]',
                '{c:Failed tests are more common with T18 (8.0%) and T13 (6.3%)} than unaffected pregnancies (2.9%) - {b:consider T18 or T13 when a test fails on low fetal fraction}, and review the a priori chance. [GTG 77, B and GPP]',
            ], more: [
                {"h": "NO RESULT IS NOT A LOW-CHANCE RESULT", "lines": ["Review the reason for failure, ultrasound and original chance. After the first no-result in the NHS England pathway discuss one repeat, prenatal diagnosis or stopping testing. [NHS FASP]", "After a second no-result, discuss prenatal diagnosis or no further testing. Do not provide routine reassurance from missing data. [NHS FASP; GTG 77]"]},
            ] },
            { k: 'step', chip: 'CONFIRM', sub: 'HIGH CHANCE', lines: [
                '{c:High-chance result:} always offer a {b:confirmatory invasive test}. [GTG 77, A]',
                '{c:High-chance T21:} CVS is reasonable and can be acted on if consistent with T21. [GTG 77, D]',
                '{c:High-chance T18 or T13} {b:without} ultrasound anomalies: placental mosaicism means CVS may not be definitive - {b:amniocentesis may still be needed}. [GTG 77, D]',
            ], more: [
                {"h": "EXPLAIN WHY THE DIAGNOSTIC SAMPLE MATTERS", "lines": ["Offer diagnostic confirmation after a high-chance result. The choice of CVS or amniocentesis depends on the chromosome, gestation, ultrasound findings and patient preference. [GTG 77]", "CVS also samples the placenta. If placental mosaicism may explain a high-chance T18 or T13 result with no anomaly, discuss amniocentesis. [GTG 77]"]},
            ] },
            { k: 'final', lines: ['Women who would continue an affected pregnancy may still value the information - respect that choice, and signpost support organisations before and after testing. [GTG 77, C and GPP]'] },
        ],
        trap: '{r:A failed cffDNA test is itself a signal.} Failures are commoner with T18 and T13 than with unaffected pregnancies - review the a priori chance rather than simply repeating the test. [GTG 77, B and GPP]',
        flags: [
            'NT {b:3.5 mm or more} or any fetal anomaly: invasive testing, not cffDNA. [GTG 77, A]',
            'cffDNA is never diagnostic - confirm high-chance results invasively. [GTG 77, A]',
        ],
        walk: [
            { q: 'Screening for T21, T18 or T13 wanted?', sub: 'cffDNA can be first-line in unselected populations. [GTG 77, A]', yes: 1, no: 6 },
            { q: 'NT 3.5 mm or more, or any fetal anomaly?', sub: 'cffDNA is not the right test here. [GTG 77, A]', yes: 5, no: 2 },
            { q: 'Twin or higher multiple pregnancy?', sub: 'Twins: may be offered; not with a vanishing twin; not triplets. [GTG 77, A, C and D]', yes: 7, no: 3 },
            { q: 'cffDNA result back?', sub: 'A screening test - never diagnostic. [GTG 77, A]', yes: 4, no: 6 },
            { q: 'High chance?', sub: 'Offer invasive diagnostic confirmation; acceptance is the patient\'s choice. [GTG 77, A]', yes: 8, no: 9 },
            { end: 'Refer to fetal medicine and offer invasive diagnostic testing; cffDNA only if declined. [GTG 77, A]', tone: 'amber' },
            { end: 'Continue routine screening and support. [GTG 77]', tone: 'green' },
            { end: 'Offer cffDNA in twins only if no vanishing twin; not in triplets or higher. [GTG 77, C and D]', tone: 'teal' },
            { end: 'Offer CVS (T21) or amniocentesis (T18 or T13 without anomalies - the mosaicism caveat). [GTG 77, D]', tone: 'red' },
            { q: 'Was the report a no-result or failed test?', sub: 'A failed test is not low chance. [GTG 77; NHS FASP]', yes: 10, no: 6 },
            { end: 'After a first no-result, discuss one repeat sample, prenatal diagnosis, or no further testing. After a second no-result, discuss prenatal diagnosis or stopping testing. Review ultrasound and prior chance. [NHS FASP; GTG 77]', tone: 'amber' },
        ],
        quiz: { q: 'A cffDNA test comes back high chance for trisomy 18; the ultrasound shows no anomaly. What next?', opts: ['Act on the cffDNA result alone', 'Offer amniocentesis - CVS may not be definitive because of placental mosaicism', 'Simply repeat the cffDNA', 'Reassure that false positives are common'], a: 1, why: 'High-chance results always need invasive confirmation; for T18 or T13 without ultrasound anomalies, placental mosaicism means CVS may not be definitive and amniocentesis may be needed. [GTG 77, A and D]', ref: 'RCOG GTG 77' },
        pearls: [
            '{c:First line:} cffDNA for T21, T18, T13 - {b:98-99%} detection for T21. [GTG 77, A]',
            '{c:Screening, not diagnosis:} confirm high-chance results invasively. [GTG 77, A]',
            '{c:Not for:} copy number variants, rare trisomies, vanishing twin, triplets. [GTG 77, B, C and D]',
            '{c:Failed test:} think {b:T18 or T13}. [GTG 77, B]',
        ],
    },
    {
        id: 63, title: 'Outpatient Hysteroscopy', sub: 'Vaginoscopy standard, smallest scope, lowest pressure, stop if too painful', cat: 'Gynaecology', code: 'GTG 59', checked: '10 Dec 2026',
        src: 'RCOG GTG 59 (2024)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/outpatient-hysteroscopy-green-top-guideline-no-59',
        blocks: [
            { k: 'trigger', text: 'Every gynaecology department should run a dedicated outpatient hysteroscopy service. Vaginoscopy is the standard approach, with the smallest scope and the lowest pressure that gives a view - and the procedure stops the moment it becomes too painful.' },
            { k: 'step', chip: 'BEFORE', sub: 'INFORMATION AND ANALGESIA', lines: [
                '{c:Written information} covering the procedure, benefits, risks, alternatives and unit contact details; make women aware of other settings and anaesthesia modes. [GTG 59, GPP]',
                '{c:Advise standard-dose oral NSAIDs} {b:1 hour} before the appointment. [GTG 59, GPP]',
                '{c:Stopping rule:} the woman must know the procedure stops {r:immediately} if too painful or distressing - and the team alerts the hysteroscopist if she cannot voice it (vasovagal episode). [GTG 59, GPP]',
            ], more: [
                {"h": "AGREE THE SETTING AND A STOP SIGNAL", "lines": ["Explain beforehand what hysteroscopy and any possible biopsy or treatment involve. Offer information about alternative settings and anaesthesia so the person can choose. [GTG 59]", "Agree how they will signal they want the procedure stopped. Ask about previous painful procedures and confirm they can withdraw consent at any time. [GTG 59]"]},
            ] },
            { k: 'step', chip: 'TECHNIQUE', sub: 'VAGINOSCOPY STANDARD', lines: [
                '{c:Vaginoscopy} is the standard approach unless a speculum is genuinely needed (local cervical anaesthesia or dilatation). [GTG 59, A]',
                '{c:Smallest-diameter hysteroscope} for operative work - expandable outer working channels mean less pain; diagnostic work with scopes {b:3.5 mm or less} outer diameter. [GTG 59, B and A]',
                '{c:Saline} at the {b:lowest pressure} that gives a satisfactory view; warming to body temperature can be considered. [GTG 59, A and B]',
            ], more: [
                {"h": "USE THE LEAST TRAUMATIC APPROACH", "lines": ["Start with vaginoscopy unless a speculum is needed. A small-diameter scope and the lowest effective saline pressure can reduce discomfort. [GTG 59]", "Explain a change in technique before proceeding rather than continuing through unexpected pain or difficult cervical access. [GTG 59]"]},
            ] },
            { k: 'step', chip: 'ANALGESIA', sub: 'WHAT NOT TO DO ROUTINELY', lines: [
                '{c:Local anaesthesia:} {r:not} routine with vaginoscopy; consider it when a speculum is planned, anticipated stenosis, or scope 5 mm or more. Allow 2 minutes for short-acting agents, 5 for bupivacaine. [GTG 59, A]',
                '{c:Conscious sedation} {r:not} routine - no benefit and more side-effects; if used, careful selection and a trained separate monitor. [GTG 59, B and GPP]',
                '{c:Alternatives:} TENS or oral opioid/antispasmodic where NSAIDs unsuitable; offer inhaled 50:50 nitrous oxide/oxygen, consider Penthrox. [GTG 59, A and B]',
            ], more: [
                {"h": "TAILOR PAIN RELIEF IN ADVANCE", "lines": ["Check whether suggested oral analgesia is suitable. Discuss available alternatives and local anaesthesia when a speculum or dilatation is likely. [GTG 59]", "If outpatient pain relief is unlikely to meet the person's needs, discuss a different setting or anaesthetic option rather than pressuring them to continue. [GTG 59]"]},
            ] },
            { k: 'step', chip: 'CERVIX', sub: 'NO ROUTINE PREPARATION', lines: [
                '{c:Do not use cervical preparation routinely} - vaginal prostaglandins reduce pain but not failure or perforation, and cause bleeding and GI effects; if used, give 12 hours before, only in selected cases. [GTG 59, A, C and GPP]',
                '{c:Avoid routine cervical dilatation} - pain, vasovagal reactions, trauma. [GTG 59]',
            ], more: [
                {"h": "REASSESS DIFFICULT CERVICAL ACCESS", "lines": ["Do not use cervical preparation or dilatation routinely. If access is likely to be difficult, explain options, risks and potential need for another setting. [GTG 59]", "If the patient has significant pain, distress or a vasovagal response, stop, assess and only discuss further plans once the person is comfortable. [GTG 59]"]},
            ] },
            { k: 'step', chip: 'OPERATIVE', sub: 'DEVICE CHOICES', lines: [
                '{c:Endometrial polyps:} mechanical hysteroscopic tissue-removal systems {b:preferred} over miniature bipolar electrodes. [GTG 59, A]',
                '{c:Uterine septa:} prefer inactivated mechanical mini-scissors over miniature bipolar electrodes; consider intrauterine fundal anaesthesia for outpatient ablation. [GTG 59, B and A]',
            ], more: [
                {"h": "CONFIRM CONSENT FOR ADDITIONAL PROCEDURES", "lines": ["Check before starting whether consent includes biopsy, polyp removal or other planned treatment. Explain alternatives if an unexpected finding needs a separate procedure. [GTG 59]", "Choose the smallest suitable equipment and technique for the intended treatment rather than simply extending a tolerable diagnostic examination. [GTG 59]"]},
            ] },
            { k: 'step', chip: 'SAFETY', sub: 'BEFORE AND AFTER', lines: [
                '{c:Before starting:} consent at the appointment, safety checklist, and {b:exclude pregnancy} in premenopausal sexually active women - offer deferral if it cannot be excluded, but respect a choice to proceed. [GTG 59, GPP]',
                '{c:Infection:} no routine antimicrobial prophylaxis; delay and treat if pelvic infection suspected; pyometra: antibiotics {r:immediately}. [GTG 59, A and D]',
                '{c:After:} discuss findings once dressed and comfortable, written summary to her and her GP, and safety-net advice for severe pain, heavy bleeding or sepsis. [GTG 59, GPP]',
            ], more: [
                {"h": "DOCUMENT CHECKS, RESULTS AND WHEN TO SEEK HELP", "lines": ["Use the safety checklist and discuss deferral if a pregnancy test could be too early to exclude pregnancy. Document the discussion and decision. [GTG 59]", "Give written findings, the result and follow-up plan for any sample, and contact instructions for severe pain, heavy bleeding or infection symptoms. [GTG 59]"]},
            ] },
            { k: 'final', lines: ['Use a standard proforma for documentation, provide a recovery area with extended recovery access, and use simulation as a training adjunct. [GTG 59, GPP and B]'] },
        ],
        trap: '{r:Vaginoscopy is the standard - routine local anaesthesia, routine sedation and routine cervical preparation are all things NOT to do.} The exam rewards knowing the negatives. [GTG 59, A and B]',
        flags: [
            'Stop immediately if too painful or distressing. [GTG 59, GPP]',
            'Pyometra found at hysteroscopy: antibiotics immediately. [GTG 59, D]',
        ],
        walk: [
            { q: 'Outpatient hysteroscopy planned?', sub: 'Abnormal uterine bleeding, reproductive problems, IUD insertion/retrieval. [GTG 59, A]', yes: 1, no: 6 },
            { q: 'Pregnancy excluded?', sub: 'Urine test, or LMP and UPSI timing; if it cannot be excluded, offer deferral. [GTG 59, GPP]', yes: 2, no: 7 },
            { q: 'Pelvic infection suspected?', sub: 'Delay the procedure, swab and treat; pyometra found: antibiotics immediately. [GTG 59, A and D]', yes: 7, no: 3 },
            { q: 'Anticipated stenosis or speculum planned?', sub: 'Local anaesthesia reserved for these; never routine with vaginoscopy. [GTG 59, A]', yes: 4, no: 5 },
            { q: 'Cervical preparation genuinely indicated?', sub: 'Selected cases only, 12 hours before; never routine. [GTG 59, A, C and GPP]', yes: 5, no: 5 },
            { end: 'Proceed: vaginoscopy, smallest scope, lowest-pressure saline; stop immediately if too painful. [GTG 59, A and GPP]', tone: 'blue' },
            { end: 'Choose the appropriate setting or an alternative investigation. [GTG 59]', tone: 'green' },
            { end: 'Resolve first: defer for pregnancy or treat infection before proceeding. [GTG 59, D and GPP]', tone: 'amber' },
        ],
        quiz: { q: 'A woman is booked for diagnostic outpatient hysteroscopy. Which single step matches the guideline?', opts: ['Routine paracervical local anaesthesia', 'Vaginoscopy with a 3.5 mm or smaller scope and lowest-pressure saline', 'Routine vaginal prostaglandin the night before', 'Routine IV sedation for anxious patients'], a: 1, why: 'Vaginoscopy with the smallest scope and lowest-pressure saline is the standard; local anaesthesia, cervical preparation and sedation are all reserved, never routine. [GTG 59, A and B]', ref: 'RCOG GTG 59' },
        pearls: [
            '{c:Standard:} vaginoscopy, smallest scope, lowest-pressure saline. [GTG 59, A]',
            '{c:Before:} oral NSAIDs {b:1 hour} pre-appointment. [GTG 59, GPP]',
            '{c:Not routine:} local anaesthesia, sedation, cervical preparation. [GTG 59, A and B]',
            '{c:Polyps:} mechanical tissue removal beats bipolar electrodes. [GTG 59, A]',
        ],
    },
    {
        id: 64, title: 'Laparoscopic Entry Injuries', sub: 'Base of umbilicus, horizontal table, 20-25 mmHg then down to 12-15', cat: 'Gynaecology', code: 'GTG 49', checked: '10 Dec 2026',
        src: 'RCOG GTG 49 (2008)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/laparoscopic-injuries-green-top-guideline-no-49',
        blocks: [
            { k: 'trigger', text: 'Entry is where laparoscopy hurts people: bowel injury around 0.4 per 1,000 and major vessel injury 0.2 per 1,000. After two failed Veress attempts, switch to open Hasson or Palmer\'s point.' },
            { k: 'step', chip: 'COUNSEL', sub: 'THE NUMBERS', lines: [
                '{c:Inform every woman} of entry risks: bowel injury about {b:0.4 per 1,000}, major vessel injury about {b:0.2 per 1,000}. [GTG 49]',
                '{c:After two failed Veress attempts:} switch to the {b:open Hasson technique} or {b:Palmer\'s point} entry. [GTG 49]',
            ], more: [
                {"h": "PLAN ENTRY BEFORE ANAESTHESIA", "lines": ["Discuss entry-specific risks and review prior operations, scars, body habitus and suspected adhesions. Agree the initial approach and backup plan with the operating team. [RCOG GTG 49]", "Consent includes injury to bowel, urinary tract or vessels and later port-site hernia. Document the patient-specific plan and material risks. [RCOG GTG 49]"]},
            ] },
            { k: 'step', chip: 'VERESS', sub: 'TECHNIQUE', lines: [
                '{c:Vertical incision from the base of the umbilicus} (not below it); table {b:horizontal}, not Trendelenburg; palpate for masses and the aortic position first. [GTG 49, C]',
                '{c:Stabilise the lower abdominal wall} so the needle passes at right angles, just through fascia and peritoneum (two audible clicks). Do {r:not} elevate the abdominal wall and avoid lateral needle movement. [GTG 49, C]',
                '{c:Most valuable placement sign:} initial insufflation pressure {b:under 8 mmHg} with free flow - no safety test is 100% accurate. [GTG 49]',
            ], more: [
                {"h": "STOP WHEN FEEDBACK DOES NOT FIT", "lines": ["Pressure and gas flow support correct placement but do not rule out injury. If the findings are unexpected, stop and reassess rather than carrying on. [RCOG GTG 49]", "Count failed entry attempts and switch approach or ask for experienced help rather than repeating the same manoeuvre indefinitely. [RCOG GTG 49]"]},
            ] },
            { k: 'step', chip: 'PRESSURES', sub: 'HIGH THEN LOW', lines: [
                '{c:Insufflate to 20-25 mmHg} {b:before} the primary trocar - the splinting effect reduces major-vessel injury. [GTG 49, B]',
                '{c:Then reduce to 12-15 mmHg} for the operation itself so the anaesthetist can ventilate safely. [GTG 49, B]',
            ], more: [
                {"h": "DISTINGUISH BRIEF ENTRY PRESSURE FROM OPERATING PRESSURE", "lines": ["Coordinate any brief higher pressure for entry with the anaesthetist and take the patient's physiology into account. It is not the maintenance pressure. [RCOG GTG 49]", "Once access is established, lower pressure for the procedure and investigate any unexpected physiological change. [RCOG GTG 49]"]},
            ] },
            { k: 'step', chip: 'ALTERNATIVES', sub: 'WHEN THE UMBILICUS IS WRONG', lines: [
                '{c:Previous surgery:} umbilical adhesions in up to 50% after midline laparotomy and 23% after low transverse incisions - prefer {b:Palmer\'s point}, 3 cm below the left costal margin in the mid-clavicular line. [GTG 49]',
                '{c:Palmer\'s point cautions:} not after previous surgery there or with splenomegaly; sharp Veress vertically, pressure/flow test, CO2 to 25 mmHg, then a 2-5 mm scope to inspect beneath the umbilicus. [GTG 49]',
                '{c:Morbid obesity or very thin:} open Hasson or Palmer\'s point for primary entry; in the very thin woman the aorta may lie less than 2.5 cm below the skin. [GTG 49, C]',
            ], more: [
                {"h": "SELECT AN ALTERNATIVE SITE INDIVIDUALLY", "lines": ["Review whether the alternative site itself could be unsafe because of a scar, adhesions or splenomegaly. Gastric decompression is advised when using Palmer's point. [RCOG GTG 49]", "Once safely entered by an alternative route, inspect the area of the planned umbilical port before proceeding. [RCOG GTG 49]"]},
            ] },
            { k: 'step', chip: 'PORTS', sub: 'SECONDARY AND CLOSURE', lines: [
                '{c:Visualise the inferior epigastric vessels} from within before lateral ports; in obese women incise well lateral to the rectus sheath edge. [GTG 49]',
                '{c:Remove ports under direct vision} and formally close the deep sheath of any non-midline port over {b:7 mm} and any midline port over {b:10 mm}. [GTG 49]',
            ], more: [
                {"h": "LOOK FOR INJURY BEFORE LEAVING THEATRE", "lines": ["Place secondary ports under vision while avoiding abdominal wall vessels. Check port sites for bleeding during withdrawal and close fascial defects according to the applicable protocol. [RCOG GTG 49]", "If bowel or major vascular injury is suspected, escalate immediately and obtain the appropriate surgical help. Explain delayed warning symptoms and how to seek urgent care. [RCOG GTG 49]"]},
            ] },
            { k: 'final', lines: ['Direct trocar entry shows no safety disadvantage in meta-analysis; radially expanding trocars reduce port-site bleeding; the optical Veress has no proven advantage. [GTG 49]'] },
        ],
        trap: '{r:Elevating the abdominal wall during Veress insertion increases failed entry.} Stabilise it instead, at right angles, horizontal table. [GTG 49, C]',
        flags: [
            'Two failed Veress attempts: switch to Hasson or Palmer\'s point. [GTG 49]',
            'Aorta can lie under 2.5 cm from the skin in a very thin woman. [GTG 49, C]',
        ],
        walk: [
            { q: 'Previous abdominal surgery, morbid obesity, or very thin?', sub: 'Umbilical adhesions up to 50% after midline laparotomy; aorta under 2.5 cm deep in the very thin. [GTG 49, C]', yes: 1, no: 2 },
            { q: 'Palmer\'s point contraindicated?', sub: 'Previous surgery there or splenomegaly rules it out. [GTG 49]', yes: 6, no: 5 },
            { q: 'Veress entry at the umbilicus', sub: 'Base of umbilicus, horizontal table, right angles, do not elevate the wall. [GTG 49, C]', yes: 3, no: 3 },
            { q: 'Initial pressure under 8 mmHg with free flow?', sub: 'The most valuable placement sign; no test is 100% accurate. [GTG 49]', yes: 4, no: 1 },
            { q: 'Insufflated to 20-25 mmHg?', sub: 'High pressure splints before the primary trocar, then reduce to 12-15 mmHg. [GTG 49, B]', yes: 7, no: 4 },
            { end: 'Palmer\'s point: 3 cm below left costal margin, mid-clavicular line, vertical Veress, 25 mmHg, then 2-5 mm scope. [GTG 49]', tone: 'blue' },
            { end: 'Open Hasson technique under direct vision. [GTG 49]', tone: 'blue' },
            { end: 'Insert the primary trocar, then run at 12-15 mmHg; visualise epigastrics before lateral ports; close sheath: over 7 mm non-midline, over 10 mm midline. [GTG 49]', tone: 'green' },
        ],
        quiz: { q: 'Two Veress attempts at the umbilicus have failed in a woman with a previous midline laparotomy. Next step?', opts: ['A third Veress attempt with Trendelenburg tilt', 'Open Hasson technique or Palmer\'s point entry', 'Suprapubic Veress insertion', 'Direct blind trocar insertion at the umbilicus'], a: 1, why: 'After two failed Veress attempts the guideline directs a switch to open Hasson or Palmer\'s point - and previous midline surgery makes umbilical adhesions likely anyway. [GTG 49]', ref: 'RCOG GTG 49' },
        pearls: [
            '{c:Numbers:} bowel {b:0.4/1,000}, major vessel {b:0.2/1,000}. [GTG 49]',
            '{c:Veress:} base of umbilicus, horizontal table, do not elevate. [GTG 49, C]',
            '{c:Pressure:} {b:20-25 mmHg} for entry, then {b:12-15 mmHg}. [GTG 49, B]',
            '{c:Closure:} non-midline over {b:7 mm}, midline over {b:10 mm}. [GTG 49]',
        ],
    },
    {
        id: 65, title: 'Vaginal Vault Prolapse', sub: 'Sacrocolpopexy beats SSF on recurrence, SUI and dyspareunia - but not satisfaction', cat: 'Gynaecology', code: 'GTG 46', checked: '10 Dec 2026',
        src: 'RCOG/BSUG GTG 46 (2015)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/post-hysterectomy-vaginal-vault-prolapse-green-top-guideline-no-46',
        blocks: [
            { k: 'trigger', text: 'Post-hysterectomy vault prolapse: prevent it at the hysterectomy, try conservative measures for early stages, and reserve surgery for symptomatic women with a urogynaecologist. Sacrocolpopexy wins on anatomy; satisfaction is equal.' },
            { k: 'step', chip: 'PREVENT', sub: 'AT HYSTERECTOMY', lines: [
                '{c:McCall culdoplasty} at vaginal hysterectomy is effective prevention; suturing cardinal and uterosacral ligaments to the cuff works after abdominal and vaginal routes. [GTG 46, B]',
                '{c:Subtotal hysterectomy} is {r:not} recommended for vault-prolapse prevention; permanent sutures for vault support have no long-term benefit and high exposure rates. [GTG 46, A and C]',
                '{c:Vault at the introitus during closure:} consider sacrospinous fixation at the vaginal hysterectomy. [GTG 46, C]',
            ], more: [
                {"h": "ASSESS APICAL SUPPORT IN CONTEXT", "lines": ["Review prior hysterectomy and repairs and assess all prolapse compartments. Record the site and severity of descent and which symptoms are bothersome. [RCOG GTG 46; NICE NG123]", "When preventing vault prolapse at hysterectomy, document the support procedure and why it was selected. [RCOG GTG 46]"]},
            ] },
            { k: 'step', chip: 'CONSERVATIVE', sub: 'FIRST FOR EARLY STAGES', lines: [
                '{c:Pelvic floor muscle training} is effective for stage I-II prolapse including vault; {c:vaginal pessaries} are an alternative for stage II-IV. [GTG 46, B]',
                '{c:Assess within a pelvic floor MDT} using standardised quality-of-life tools. [GTG 46, C]',
            ], more: [
                {"h": "OFFER CONSERVATIVE CHOICES", "lines": ["Ask about bulge, urinary and bowel symptoms, sexual function and the patient's goals. Discuss no treatment, pelvic floor muscle training and a pessary where suitable. [NICE NG123]", "Before a pessary, discuss fitting and follow-up, effects on intercourse and warning symptoms such as bleeding, discharge or difficulty removing it. [NICE NG123]"]},
            ] },
            { k: 'step', chip: 'SURGERY', sub: 'WHO AND HOW', lines: [
                '{c:Offer surgery to symptomatic women} after counselling, performed by an RCOG-accredited subspecialist {b:urogynaecologist} or equivalent. [GTG 46]',
                '{c:Success is patient-reported} symptom relief; the objective target is POP-Q stage 0 or I in the apical compartment. [GTG 46]',
            ], more: [
                {"h": "USE THE VAULT PROLAPSE DECISION AID", "lines": ["Offer surgery if symptoms have not improved with non-surgical treatment or the patient has declined it. Discuss expected relief, recovery, recurrence and urinary, bowel or sexual effects. [NICE NG123]", "A patient-reported result and an anatomical measurement answer different questions. Agree what would count as improvement for the patient. [RCOG GTG 46; NICE NG123]"]},
            ] },
            { k: 'step', chip: 'ASC vs SSF', sub: 'THE COMPARISON', lines: [
                '{c:Abdominal sacrocolpopexy} versus sacrospinous fixation: less recurrent vault prolapse (RR 0.23), less postoperative SUI (RR 0.55) and less dyspareunia (RR 0.39). [GTG 46, A]',
                '{c:But} {r:no} significant difference in satisfaction, symptoms or reoperation; SSF is shorter, cheaper and means earlier return to activity. [GTG 46, A]',
                '{c:Laparoscopic/robotic sacrocolpopexy} can be equally effective in selected primary vault prolapse. [GTG 46]',
            ], more: [
                {"h": "COMPARE THE TWO MAIN OPERATIONS", "lines": ["Discuss vaginal sacrospinous fixation using sutures and abdominal or laparoscopic sacrocolpopexy with mesh. Compare recovery, surgical risks and long-term uncertainty. [NICE NG123]", "Older comparative studies report some different anatomical outcomes, but these do not necessarily imply better symptom relief or greater satisfaction. [RCOG GTG 46; NICE NG123]"]},
            ] },
            { k: 'step', chip: 'MESH', sub: 'INFORM AND AUDIT', lines: [
                '{c:Distinguish mesh routes:} current NICE choices for vault prolapse are vaginal sacrospinous fixation with sutures or abdominal/laparoscopic sacrocolpopexy with mesh. Discuss permanence, potential complications and uncertainty about long-term outcomes. [NICE NG123]',
                '{c:All mesh surgery} prospectively audited, all complications reported to the {b:MHRA}. [GTG 46]',
            ], more: [
                {"h": "IF MESH IS USED, DOCUMENT AND FOLLOW UP", "lines": ["Explain the particular implant and route, permanence, potential complications and how to obtain specialist review for new symptoms. [NICE NG123]", "Record the procedure and short- and long-term outcomes in the national registry when synthetic polypropylene mesh is inserted. [NICE NG123]"]},
            ] },
            { k: 'step', chip: 'SPECIAL CASES', sub: 'COLPOCLEISIS AND CONTINENCE', lines: [
                '{c:Colpocleisis:} safe and effective for frail women or those no longer wishing vaginal intercourse - short operating time, low complications. [GTG 46]',
                '{c:Continence:} do not add an operation just to prevent incontinence in someone without it. Explain that new postoperative incontinence can occur; assess existing symptoms separately. [NICE NG123]',
            ], more: [
                {"h": "ADDRESS SEXUAL GOALS AND CONTINENCE SEPARATELY", "lines": ["Consider colpocleisis for someone at increased operative risk who does not intend penetrative vaginal sex. Explain that the closure precludes vaginal intercourse. [NICE NG123]", "Assess existing incontinence separately, explain potential postoperative symptoms and avoid prophylactic continence surgery if there is no incontinence. [NICE NG123]"]},
            ] },
            { k: 'final', lines: ['Manage recurrence through a specialist MDT and record outcomes and complications in national databases such as the BSUG database. [GTG 46, GPP]'] },
        ],
        trap: '{r:Sacrocolpopexy beats sacrospinous fixation on recurrence, SUI and dyspareunia - but NOT on satisfaction or reoperation.} Quote both halves. [GTG 46, A]',
        flags: [
            'Subtotal hysterectomy is not a vault-prolapse prevention strategy. [GTG 46, A]',
            'Mesh is permanent; audit all mesh surgery and report complications to the MHRA. [GTG 46]',
        ],
        walk: [
            { q: 'Symptomatic vault prolapse?', sub: 'Assess within a pelvic floor MDT with standardised quality-of-life tools. [GTG 46, C]', yes: 1, no: 6 },
            { q: 'Stage I-II prolapse?', sub: 'Early stages respond to conservative management. [GTG 46, B]', yes: 2, no: 3 },
            { end: 'Pelvic floor muscle training first; vaginal pessary an alternative for stage II-IV. [GTG 46, B]', tone: 'green' },
            { q: 'Frail or no longer wishing vaginal intercourse?', sub: 'Colpocleisis suits this group: short, safe, effective. [GTG 46]', yes: 7, no: 4 },
            { q: 'Surgical candidate after counselling?', sub: 'Urogynaecologist or equivalent training; success is patient-reported. [GTG 46]', yes: 5, no: 2 },
            { end: 'Discuss vaginal sacrospinous fixation with sutures or abdominal/laparoscopic sacrocolpopexy with mesh. Do not add prophylactic continence surgery if she has no incontinence. [NICE NG123]', tone: 'blue' },
            { end: 'Reassure and review; treat only when symptomatic. [GTG 46]', tone: 'green' },
            { end: 'Colpocleisis: short operating time, low complication rates. [GTG 46]', tone: 'blue' },
        ],
        quiz: { q: 'A frail 82-year-old with symptomatic vault prolapse no longer wishes vaginal intercourse. Best option?', opts: ['Abdominal sacrocolpopexy with mesh', 'Colpocleisis', 'High uterosacral suspension', 'Transvaginal mesh repair'], a: 1, why: 'Colpocleisis is safe and effective for frail women or those no longer wishing vaginal intercourse - short operating time and low complication rates. [GTG 46]', ref: 'RCOG/BSUG GTG 46' },
        pearls: [
            '{c:Prevent:} McCall culdoplasty at vaginal hysterectomy. [GTG 46, B]',
            '{c:ASC beats SSF:} recurrence RR {b:0.23}, SUI RR {b:0.55}, dyspareunia RR {b:0.39}. [GTG 46, A]',
            '{c:Equal:} satisfaction, symptoms, reoperation. [GTG 46, A]',
            '{c:Frail or no intercourse:} colpocleisis. [GTG 46]',
        ],
    },
    {
        id: 66, title: 'Bladder Pain Syndrome', sub: 'Diagnosis of exclusion: exclude UTI first, diet and amitriptyline, never hydroxyzine', cat: 'Gynaecology', code: 'GTG 70', checked: '10 Dec 2026',
        src: 'RCOG GTG 70 (2016)', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/management-of-bladder-pain-syndrome-green-top-guideline-no-70',
        blocks: [
            { k: 'trigger', text: 'Bladder pain syndrome is a chronic pain syndrome and a diagnosis of exclusion. Exclude UTI first, use a validated symptom score, then step from diet and stress management through amitriptyline to intravesical options at a specialist centre.' },
            { k: 'step', chip: 'ASSESS', sub: 'EXCLUDE FIRST', lines: [
                '{c:Exclude UTI} - a prerequisite for diagnosis; consider ureaplasma and chlamydia testing with negative cultures plus pyuria. [GTG 70, C]',
                '{c:Baseline tools:} bladder diary (frequency-volume chart), optional food diary for flare triggers, validated symptom score, consider a VAS for pain. [GTG 70, C, B and D]',
                '{c:Any suspicion of malignancy:} urine cytology and local cystoscopy/urology referral. [GTG 70, C]',
            ], more: [
                {"h": "LOOK FOR A BLADDER-RELATED PAIN PATTERN", "lines": ["Ask about pain with filling or relief after voiding, frequency, nocturia and effects on daily life. Assess for infection or another explanation before labelling the syndrome. [RCOG GTG 70; EAU 2026]", "Use a diary to establish baseline symptoms and targeted urine and other tests according to presentation. Investigate haematuria or other concerning findings through the appropriate pathway. [RCOG GTG 70; EAU 2026]"]},
            ] },
            { k: 'step', chip: 'NOT DIAGNOSTIC', sub: 'WHAT NOT TO USE', lines: [
                '{c:Bladder biopsies and hydrodistention} are {r:not} recommended for diagnosis; cystoscopy neither confirms nor excludes BPS but excludes mimics. [GTG 70]',
                '{c:Do not use} potassium sensitivity test, urodynamics or urinary biomarkers for diagnosis - urodynamics only when coexisting OAB, SUI or voiding dysfunction is unresponsive. [GTG 70, C]',
            ], more: [
                {"h": "INVESTIGATE TO EXCLUDE MIMICS AND GUIDE TREATMENT", "lines": ["A normal cystoscopic appearance does not in itself exclude bladder pain syndrome. Findings may help identify a treatable subtype, including Hunner lesions, or suggest an alternative diagnosis. [RCOG GTG 70; EAU 2026]", "Use specialist input for cystoscopy or biopsy when indicated for subtyping or exclusion of another disease. Do not use routine urodynamics or urinary biomarkers to establish the diagnosis. [RCOG GTG 70; EAU 2026]"]},
            ] },
            { k: 'step', chip: 'CONSERVATIVE', sub: 'FIRST LINE', lines: [
                '{c:Dietary modification:} avoid caffeine, alcohol and acidic foods and drinks; stress management and regular exercise; analgesia. [GTG 70, D]',
                '{c:Primary care} starts first-line conservative treatment; refer to secondary care if symptoms persist after {b:3-6 months}. [GTG 70, GPP]',
            ], more: [
                {"h": "AGREE FIRST GOALS AND MEASURE RESPONSE", "lines": ["Identify individual flare triggers rather than imposing an unnecessarily restrictive diet. Agree a trial of appropriate self-management and a follow-up date. [RCOG GTG 70; EAU 2026]", "Assess pelvic floor tenderness or overactivity and consider specialist physiotherapy. Track effects on pain, sleep, function and voiding, not frequency alone. [EAU 2026]"]},
            ] },
            { k: 'step', chip: 'ORAL', sub: 'SECOND LINE', lines: [
                '{c:Amitriptyline or cimetidine} when conservative measures fail - cimetidine is {r:not licensed} for BPS and started only by a specialist. [GTG 70, B]',
                '{c:Pentosan polysulfate:} NICE allows it in selected adults with glomerulations or Hunner lesions after adequate standard oral therapy, subject to TA610 restrictions. Discuss retinal risk and ophthalmic monitoring. [NICE TA610; BNF]',
            ], more: [
                {"h": "PENTOSAN IS A RESTRICTED SPECIALIST OPTION", "lines": ["Under TA610, consider only eligible adults with glomerulations or Hunner lesions, urgency and frequency, moderate to severe pain and an adequate trial of standard oral treatment without response. [NICE TA610]", "Do not combine it with instillations or offer it if prior instillations stopped for lack of response; apply the secondary-care and commercial criteria. Explain retinal risk, monitoring and when to seek help for visual changes. [NICE TA610; BNF]"]},
            ] },
            { k: 'step', chip: 'INTRAVESICAL', sub: 'SPECIALIST CENTRE', lines: [
                '{c:After conservative and oral failure,} individualise: intravesical lidocaine, hyaluronic acid, botulinum toxin A, DMSO, heparin or chondroitin sulfate. [GTG 70, B, C and D]',
                '{c:Refer to a specialist centre} with chronic-pain MDT expertise at this point; consider pain clinic or psychologist first. [GTG 70, GPP]',
            ], more: [
                {"h": "REVIEW RESPONSE AND BURDEN OF INSTILLATIONS", "lines": ["Discuss realistic goals, the uncertainty about benefit and the practical burden of repeat visits or catheterisation. Agree when to reassess or switch. [RCOG GTG 70; EAU 2026]", "Persistent pain often needs a joint plan with specialist urology or urogynaecology, pain services and pelvic health professionals. [RCOG GTG 70; EAU 2026]"]},
            ] },
            { k: 'step', chip: 'REFRACTORY', sub: 'MDT DECISIONS', lines: [
                '{c:Hunner lesions} do not respond to oral treatment - consider cystoscopic fulguration, laser or resection. [GTG 70]',
                '{c:Then:} posterior tibial or sacral neuromodulation, oral ciclosporin A (relapse on stopping, hypertension, gingival hyperplasia), low-pressure hydrodistension, major surgery last. [GTG 70, D]',
                '{c:Not recommended:} long-term antibiotics, intravesical BCG or resiniferatoxin, long-term steroids, and {r:high-pressure} hydrodistension (sepsis, bladder rupture). [GTG 70, GPP]',
            ], more: [
                {"h": "TARGET A CONFIRMED SUBTYPE BEFORE IRREVERSIBLE TREATMENT", "lines": ["Discuss lesion-directed treatment if a Hunner lesion is present. Avoid assuming a similar endoscopic procedure will benefit non-lesion disease. [RCOG GTG 70; EAU 2026]", "Reserve invasive escalation for specialist review after less invasive options. Explain that major surgery may not remove all pain and agree follow-up. [RCOG GTG 70; EAU 2026]"]},
            ] },
            { k: 'final', lines: ['Follow up in shared pain team and urogynaecology care until controlled; in pregnancy, review each medicine and any intravesical treatment with obstetric and specialist teams. [GTG 70, GPP and D]'] },
        ],
        trap: '{r:High-pressure hydrodistension can rupture the bladder.} Pentosan is not an unrestricted first-line oral drug; selected adults may qualify under NICE TA610. [GTG 70; NICE TA610]',
        flags: [
            'UTI must be excluded before the BPS diagnosis. [GTG 70, C]',
            'High-pressure long-duration hydrodistension: sepsis and bladder rupture risk. [GTG 70, GPP]',
        ],
        walk: [
            { q: 'Chronic pelvic bladder pain?', sub: 'BPS is a diagnosis of exclusion: history, examination, bladder diary, symptom score. [GTG 70, C]', yes: 1, no: 7 },
            { q: 'UTI excluded?', sub: 'A prerequisite for diagnosis; consider ureaplasma and chlamydia with pyuria. [GTG 70, C]', yes: 2, no: 8 },
            { q: 'Any malignancy suspicion?', sub: 'Urine cytology and cystoscopy/urology referral. [GTG 70, C]', yes: 8, no: 3 },
            { q: 'Failed 3-6 months of conservative measures?', sub: 'Diet (no caffeine, alcohol, acidic foods), stress management, exercise, analgesia. [GTG 70, D and GPP]', yes: 4, no: 9 },
            { q: 'Failed amitriptyline or cimetidine?', sub: 'Cimetidine unlicensed, specialist-started. [GTG 70, B]', yes: 5, no: 10 },
            { q: 'Hunner lesions on cystoscopy?', sub: 'They do not respond to oral treatment. [GTG 70]', yes: 11, no: 6 },
            { end: 'Specialist centre: intravesical lidocaine, hyaluronic acid, botulinum toxin A, DMSO, heparin or chondroitin sulfate; then neuromodulation, ciclosporin A, surgery last. [GTG 70, B, C and D]', tone: 'blue' },
            { end: 'Not BPS territory: investigate the actual cause. [GTG 70]', tone: 'green' },
            { end: 'Treat the infection or exclude malignancy first. [GTG 70, C]', tone: 'amber' },
            { end: 'Continue conservative management in primary care. [GTG 70, GPP]', tone: 'green' },
            { end: 'Amitriptyline or specialist-started cimetidine. [GTG 70, B]', tone: 'blue' },
            { end: 'Cystoscopic fulguration, laser or resection of Hunner lesions. [GTG 70]', tone: 'blue' },
        ],
        quiz: { q: 'A woman with BPS has failed dietary measures and wants oral treatment. Which do you offer?', opts: ['Oral pentosan polysulfate', 'Oral hydroxyzine', 'Amitriptyline', 'Long-term antibiotics'], a: 2, why: 'Amitriptyline is an initial oral option after conservative measures. Pentosan is a later specialist option only when all NICE TA610 criteria are met. Long-term antibiotics are not recommended. [GTG 70; NICE TA610]', ref: 'RCOG GTG 70' },
        pearls: [
            '{c:Exclude first:} UTI, then malignancy if suspected. [GTG 70, C]',
            '{c:Oral:} amitriptyline or cimetidine (unlicensed). [GTG 70, B]',
            '{c:Pentosan:} selected adults only, under NICE TA610; counsel about retinal toxicity. [NICE TA610; BNF]',
            '{c:Hunner lesions:} fulgurate, laser or resect - oral fails. [GTG 70]',
        ],
    },
    {
        id: 67, title: 'Fertility Problems', sub: 'Investigate after 1 year; mid-luteal progesterone, HSG, semen analysis; IVF under 42', cat: 'Gynaecology', code: 'NG257', checked: '10 Dec 2026',
        src: 'NICE NG257 (2026)', href: 'https://www.nice.org.uk/guidance/ng257',
        blocks: [
            { k: 'trigger', text: 'Over 80% of couples with the woman under 40 conceive within 1 year of regular unprotected intercourse, and about half of the rest in the second year. Investigate both partners after 1 year - miscarriage or ectopic does not restart the clock.' },
            { k: 'step', chip: 'ADVICE', sub: 'FIRST', lines: [
                '{c:Intercourse every 2 to 3 days} optimises the chance of pregnancy. [NG257 1.5.1]',
                '{c:Over 80%} conceive within 1 year when the woman is under 40; about half of the rest in the second year (cumulative over 90%). [NG257 1.4.1]',
                '{c:Lifestyle:} no alcohol is safest for her; smoking reduces fertility; weight loss if BMI 30 or over and not ovulating; gain weight if BMI under 18.5 with irregular periods. [NG257]',
            ], more: [
                {"h": "ASK HOW CONCEPTION IS BEING ATTEMPTED", "lines": ["Ask about time trying, intercourse or insemination and relevant past pregnancies. Offer advice that fits the person's reproductive circumstances without assuming a partner. [NG257 1.16]", "Reassure about usual conception times without delaying referral when age, a known cause or planned fertility-threatening treatment changes the pathway. [NG257 1.4, 1.16]"]},
            ] },
            { k: 'step', chip: 'WHEN', sub: 'TO INVESTIGATE', lines: [
                '{c:After 1 year} of unprotected intercourse with no known cause: assess and investigate {b:both partners}; after {b:6 cycles} of artificial insemination. [NG257 1.16.5 and 1.16.6]',
                '{c:Miscarriage or ectopic} does {r:not} restart the timeframe. [NG257 1.16.7]',
                '{c:Refer at presentation} if she is 36 or over, or either partner has a known or suspected cause; expedite if sterilising treatment (for example cancer therapy) is planned. [NG257 1.16.8]',
            ], more: [
                {"h": "ASSESSMENT AND IVF HAVE DIFFERENT THRESHOLDS", "lines": ["Use one year of unprotected intercourse or six artificial insemination cycles for initial investigation if no cause is suspected. Offer earlier referral at age 36 or over or where a cause or predisposing history exists. [NG257 1.16.5–9]", "Do not restart a relevant timeframe after miscarriage or ectopic pregnancy. Refer before fertility-threatening treatment when possible. [NG257 1.16.7, 1.16.9]"]},
            ] },
            { k: 'step', chip: 'HIM', sub: 'SEMEN AND BEYOND', lines: [
                '{c:WHO reference values:} volume 1.4 ml, concentration {b:16 million/ml}, total motility 42%, progressive 30%, normal morphology 4%. Repeat an abnormal test ideally at {b:3 months}; repeat as soon as possible for azoospermia or severe oligozoospermia. [NG257 1.17.1, 1.17.3–4]',
                '{c:Do not} test antisperm antibodies or sperm DNA fragmentation. [NG257 1.17.2 and 1.17.6]',
                '{c:Y microdeletion} in idiopathic azoospermia or under 1 million/ml; {c:CFTR} for idiopathic suspected obstructive azoospermia or vasal abnormality; {c:karyotype} for idiopathic azoospermia (consider if persistently under 5 million/ml). [NG257 1.17.7–10]',
            ], more: [
                {"h": "REPEAT A SEVERE ABNORMALITY PROMPTLY", "lines": ["For azoospermia or severe oligozoospermia repeat the sample as soon as possible, rather than waiting three months. After two abnormal analyses, offer examination and consider hormone tests. [NG257 1.17.3–5]", "Use the type and persistence of the abnormality to choose genetic tests and offer appropriate genetic counselling if a specific defect is identified. [NG257 1.17.7–11]"]},
            ] },
            { k: 'step', chip: 'HER', sub: 'OVULATION AND TUBES', lines: [
                '{c:Mid-luteal progesterone} (day 21 of a 28-day cycle) even with regular cycles, later and weekly if cycles are long; {r:no} basal body temperature charts. [NG257 1.18.7 and 1.18.9]',
                '{c:AMH} does {r:not} predict spontaneous conception - use AMH or antral follicle count only for ovarian response in assisted conception, never FSH for that. [NG257 1.18.3 to 1.18.5]',
                '{c:No comorbidity:} hysterosalpingography to screen tubes; {c:comorbidity} (PID, previous ectopic, endometriosis): laparoscopy and dye; hysteroscopy only if uterine abnormality suspected. [NG257 1.18.13, 1.18.15 and 1.18.16]',
            ], more: [
                {"h": "MATCH INVESTIGATION TO THE CLINICAL QUESTION", "lines": ["Time the progesterone test to the mid-luteal phase, not calendar day 21 in every cycle. AMH and antral follicle count predict response to assisted conception, not spontaneous conception. [NG257 1.18.3–9]", "Choose initial tubal assessment according to risk. A history of PID, ectopic pregnancy or endometriosis changes whether laparoscopy and dye are more appropriate. [NG257 1.18.13–16]"]},
            ] },
            { k: 'step', chip: 'UNEXPLAINED', sub: 'TWO YEARS', lines: [
                '{c:Advise trying for a total of 2 years} before treatment; {r:never} ovarian stimulation alone for unexplained infertility. [NG257 1.38.1 and 1.38.2]',
                '{c:After 2 years:} up to 4 cycles of IUI with gonadotrophin stimulation before IVF, or offer IVF. [NG257 1.38.3]',
            ], more: [
                {"h": "DISCUSS THE OPTIONS AFTER EXPECTANT MANAGEMENT", "lines": ["The two-year period covers expectant management for unexplained infertility; it is not a reason to postpone initial investigation. [NG257 1.16.5, 1.38.1]", "After two years discuss IVF or up to four cycles of stimulated IUI before IVF. Do not offer ovarian stimulation alone for unexplained infertility. [NG257 1.38.2–3]"]},
            ] },
            { k: 'step', chip: 'IVF', sub: 'ACCESS AND PRACTICE', lines: [
                '{c:Offer IVF} if not yet 42 with a suitable cause, unexplained after 2 years, or no conception after 12 artificial insemination cycles (at least 6 by IUI). Under 40: {b:3 full cycles} initially; consider further cycles after review. At 40–41, offer {b:1 full cycle} if otherwise eligible and no previous IVF. [NG257 1.39.3, 1.39.6–9]',
                '{c:Never more than 2 embryos} in one cycle; single transfer for a top-quality blastocyst. [NG257 1.49.8 and 1.49.9]',
                '{c:No add-ons:} endometrial scratch, pre-treatment hysteroscopy, receptivity testing, intralipids/IVIG/steroids, PGT-A, assisted hatching; retrieval under conscious sedation, ultrasound-guided transfer. [NG257 1.40.1, 1.40.2, 1.41.1, 1.42.1, 1.48.1, 1.49.1 and 1.49.2]',
            ], more: [
                {"h": "COUNT FULL IVF CYCLES, NOT TRANSFERS", "lines": ["One full cycle normally includes one stimulation and use of fresh and frozen embryos resulting from it. Count previous full self-funded cycles towards the total for under-40 eligibility. [NG257 1.39.4, 1.39.8]", "If the person turns 40 while completing IVF offered under the under-40 pathway, complete the current full cycle but do not start another under that pathway. [NG257 1.39.6–7]"]},
            ] },
            { k: 'final', lines: ['ICSI: offer with surgically retrieved sperm or frozen-thawed oocytes; consider for abnormal semen or previous failed fertilisation - never for non-male factor with normal semen, and no IMSI or PICSI. [NG257 1.50.1 to 1.50.5]'] },
        ],
        trap: '{r:AMH predicts ovarian response to stimulation, not the chance of spontaneous pregnancy} - and FSH should not be used for either. [NG257 1.18.3 to 1.18.5]',
        flags: [
            'Miscarriage or ectopic does not restart the 1-year clock. [NG257 1.16.7]',
            'Refer at presentation if she is 36 or over. [NG257 1.16.8]',
        ],
        walk: [
            { q: 'Concerned about delay in conception?', sub: 'Offer an initial assessment; intercourse every 2 to 3 days optimises the chance. [NG257 1.16.1 and 1.5.1]', yes: 1, no: 7 },
            { q: 'Woman 36 or over, or known cause?', sub: 'Refer at presentation; expedite if sterilising treatment planned. [NG257 1.16.8]', yes: 3, no: 2 },
            { q: '1 year of unprotected intercourse (or 6 insemination cycles)?', sub: 'Miscarriage or ectopic does not restart the clock. [NG257 1.16.5 to 1.16.7]', yes: 3, no: 8 },
            { q: 'Semen analysis abnormal?', sub: 'Repeat ideally at 3 months, but as soon as possible with azoospermia or severe oligozoospermia. [NG257 1.17.3–4]', yes: 4, no: 5 },
            { end: 'Male work-up: examine scrotum, testosterone and gonadotrophins; Y microdeletion, CFTR, karyotype by finding; never antisperm antibodies or DNA fragmentation. [NG257 1.17.2, 1.17.5 to 1.17.10]', tone: 'blue' },
            { q: 'Ovulating? Mid-luteal progesterone day 21', sub: 'No basal body temperature charts; AMH only for ovarian response. [NG257 1.18.3, 1.18.7 and 1.18.9]', yes: 6, no: 9 },
            { q: 'Tubal comorbidity (PID, ectopic, endometriosis)?', sub: 'Chooses the tubal test. [NG257 1.18.13 and 1.18.15]', yes: 10, no: 11 },
            { end: 'Reassure: over 80% conceive within 1 year under 40. [NG257 1.4.1]', tone: 'green' },
            { end: 'Keep trying with lifestyle advice; review after 1 year. [NG257 1.16.5]', tone: 'green' },
            { end: 'Treat the ovulatory disorder: weight, cabergoline for hyperprolactinaemia, gonadotrophins with monitoring. [NG257]', tone: 'blue' },
            { end: 'Laparoscopy and dye to assess tubal and pelvic pathology together. [NG257 1.18.15]', tone: 'blue' },
            { q: 'Unexplained after 2 years total?', sub: 'Never ovarian stimulation alone for unexplained infertility. [NG257 1.38.1 and 1.38.2]', yes: 12, no: 13 },
            { end: 'Up to 4 cycles of stimulated IUI before IVF, or offer IVF: under 40 three initial full cycles; ages 40–41 one if otherwise eligible and no previous IVF. [NG257 1.38.3, 1.39.6–9]', tone: 'blue' },
            { end: 'HSG to screen tubal occlusion; treat any cause found. [NG257 1.18.13]', tone: 'blue' },
        ],
        quiz: { q: 'A couple with 18 months of unexplained infertility asks for clomifene. What does NICE say?', opts: ['Start clomifene now', 'Ovarian stimulation alone is not offered for unexplained infertility - advise trying to 2 years, then IUI or IVF', 'Straight to IVF now', 'Sperm DNA fragmentation testing first'], a: 1, why: 'For unexplained fertility problems NICE advises trying for a total of 2 years, never offers ovarian stimulation as a stand-alone treatment, and then discusses stimulated IUI or IVF. [NG257 1.38.1 to 1.38.3]', ref: 'NICE NG257' },
        pearls: [
            '{c:Investigate:} both partners after {b:1 year}; 6 insemination cycles. [NG257 1.16.5 and 1.16.6]',
            '{c:Semen:} reference concentration {b:16 million/ml}; repeat abnormal results, promptly for azoospermia or severe oligozoospermia. [NG257 1.17.1, 1.17.3–4]',
            '{c:Tubes:} HSG if no comorbidity, lap and dye if comorbidity. [NG257 1.18.13 and 1.18.15]',
            '{c:IVF:} if eligible, under 40 offers {b:3 full cycles} initially; 40–41 offers one if no previous IVF. [NG257 1.39.6–9]',
        ],
    },
    {
        id: 68, title: 'Abortion Care', sub: 'Choice of medical or surgical to 23+6; no anti-D before 12 weeks; contraception same day', cat: 'Early pregnancy', code: 'NG140', checked: '10 Dec 2026',
        src: 'NICE NG140 (2019, updated 2025)', href: 'https://www.nice.org.uk/guidance/ng140',
        blocks: [
            { k: 'trigger', text: 'Allow self-referral, aim for assessment within 1 week of the request and abortion within 1 week of assessment, and offer a choice of medical or surgical abortion up to and including 23+6 weeks.' },
            { k: 'step', chip: 'ACCESS', sub: 'NO BARRIERS', lines: [
                '{c:Allow self-referral;} never let personal beliefs delay access; no compulsory counselling or reflection periods; phone or video assessment is an option. [NG140 1.1.2, 1.1.3 and 1.1.8]',
                '{c:Ideally assessment within 1 week} of the request and abortion within 1 week of assessment; explain delay increases (still low) complication risk and legal limits apply. [NG140 1.1.6 and 1.1.7]',
                '{c:Reassure:} abortion is {b:not} associated with infertility, breast cancer or mental health problems. [NG140 1.2.1]',
            ], more: [
                {"h": "Avoid preventable delays", "lines": ["Offer support with the decision if requested, without making counselling a prerequisite. Consider assessment by phone or video if this is the woman's preference. [NG140 1.1.8, 1.1.9]", "Plan access to specialist centres for significant comorbidity or complex needs. The referral pathway should minimise delay rather than requiring the patient to arrange it alone. [NG140 1.1.15, 1.1.16]"]},
            ] },
            { k: 'step', chip: 'CHOICE', sub: 'UP TO 23+6', lines: [
                '{c:Offer medical or surgical abortion} up to and including {b:23+6} weeks; surgical shortly beyond only if feticide was given at or before 23+6. [NG140 1.6.1]',
                '{c:Before definitive ultrasound evidence} of intrauterine pregnancy, abortion can be considered if no ectopic symptoms - explain the small ectopic chance, follow-up and 24-hour contact. [NG140]',
            ], more: [
                {"h": "When an intrauterine pregnancy is not yet confirmed", "lines": ["NICE defines definitive ultrasound evidence here as seeing a yolk sac in the uterus. In the absence of ectopic symptoms or signs, early abortion can be considered with appropriate follow-up. [NG140 1.7.1]", "Explain that follow-up may be needed both to confirm completion and to monitor for ectopic pregnancy. Provide a 24-hour emergency number and advise immediate contact for possible ectopic symptoms. [NG140 1.7.2]"]},
            ] },
            { k: 'step', chip: 'MEDICAL', sub: 'REGIMENS', lines: [
                '{c:Up to and including 10+0:} mifepristone then misoprostol {b:24 to 48 hours} apart; up to 9+0 the two can be simultaneous if she chooses (higher ongoing-pregnancy risk). [NG140 1.9.1 and 1.9.2]',
                '{c:10+1 to 23+6:} mifepristone 200 mg, then 36 to 48 hours later misoprostol {b:800 micrograms} vaginally (600 sublingual if declined), then 400 micrograms every 3 hours. [NG140 1.10.1]',
                '{c:Home expulsion:} offer it when mifepristone is taken up to 9+6, and at 10+0 after misoprostol. [NG140 1.8.1 and 1.8.2]',
            ], more: [
                {"h": "What to explain about simultaneous treatment", "lines": ["If the woman chooses simultaneous treatment within the recommended gestation, the misoprostol route in this option is vaginal. Explain that onset of pain and bleeding can take longer. [NG140 1.9.2]", "Ongoing pregnancy risk may be higher with simultaneous treatment and may rise with gestation. Use the same follow-up as for other medical abortions up to and including 10+0 weeks. [NG140 1.9.2, 1.14.1, 1.14.2]"]},
            ] },
            { k: 'step', chip: 'SURGICAL', sub: 'PRIMING AND ANAESTHESIA', lines: [
                '{c:Up to 13+6:} misoprostol 400 micrograms sublingual 1 hour before or vaginal 3 hours before; mifepristone 24-48 hours before if misoprostol unsuitable. [NG140 1.12.1]',
                '{c:14+0 to 23+6:} offer cervical priming - osmotic dilators, misoprostol or day-before mifepristone by gestation; {r:never} misoprostol when a dilator was inserted the day before. [NG140 1.12.3 to 1.12.6]',
                '{c:Anaesthesia choice:} local alone (shortest stay), conscious sedation, deep sedation or general anaesthesia - consider IV propofol with a short-acting opioid over inhalational agents. [NG140]',
            ], more: [
                {"h": "Compare the practical effects of anaesthesia choices", "lines": ["Discuss that local anaesthesia alone generally means less time in hospital. Intravenous conscious sedation plus local anaesthesia may help if she is anxious. [NG140 1.13.1]", "If conscious sedation is chosen, use intravenous rather than oral sedation. If general anaesthesia is chosen, consider intravenous propofol plus a short-acting opioid rather than inhalational anaesthesia. [NG140 1.13.2, 1.13.3]"]},
            ] },
            { k: 'step', chip: 'PROPHYLAXIS', sub: 'ANTI-D AND ANTIBIOTICS', lines: [
                '{c:Anti-D:} {r:none} for medical or surgical abortion up to and including {b:11+6}; at 12 weeks or over, rhesus testing and anti-D available without delay. [NG140 1.3.1 and 1.3.2]',
                '{c:Offer an HIV test} routinely at the first appointment. [NG140 1.4.1]',
                '{c:Antibiotics:} none routinely for medical abortion; {b:offer} for surgical (doxycycline 100 mg twice daily for 3 days). [NG140 1.4.2 to 1.4.4]',
            ], more: [
                {"h": "Prophylaxis is different from treatment", "lines": ["Offer antibiotic prophylaxis for surgical abortion, but not routinely for medical abortion. The 3-day doxycycline regimen is an option when doxycycline is selected, not a universal requirement. [NG140 1.4.2–1.4.4]", "If using metronidazole for prophylaxis, do not routinely combine it with another broad-spectrum antibiotic such as doxycycline. [NG140 1.4.5]"]},
            ] },
            { k: 'step', chip: 'AFTER', sub: 'FOLLOW-UP AND CONTRACEPTION', lines: [
                '{c:After medical abortion up to 10+0 with home expulsion:} offer self-assessment including remote options, with a low-sensitivity urine pregnancy test to exclude ongoing pregnancy. [NG140 1.14.1]',
                '{c:Contraception without delay:} implant on the day of surgical abortion or the day of mifepristone; intrauterine methods at surgical abortion or as soon as possible after expulsion. [NG140 1.15.3 and 1.15.4]',
            ], more: [
                {"h": "Give a concrete follow-up plan", "lines": ["For home expulsion after medical abortion up to 10+0, remote self-assessment is an option rather than a requirement. Provide a low-sensitivity or multi-level urine pregnancy test to check for ongoing pregnancy. [NG140 1.14.1, 1.14.2]", "Explain how to obtain help out of hours. Different emotional responses are common; offer or arrange counselling if requested. [NG140 1.14.3–1.14.6]"]},
            ] },
            { k: 'final', lines: ['Consider LMWH for at least 7 days after the abortion when pharmacological thromboprophylaxis is needed, starting before the abortion in high-risk women. [NG140]'] },
        ],
        trap: '{r:No anti-D is needed up to and including 11+6 weeks for either method} - from 12 weeks it must be available without delaying the abortion. [NG140 1.3.1 and 1.3.2]',
        flags: [
            'Antibiotic prophylaxis for surgical abortion, not medical. [NG140 1.4.2 and 1.4.3]',
            'Never misoprostol the same day after day-before osmotic dilators. [NG140 1.12.6]',
        ],
        walk: [
            { q: 'Requesting an abortion?', sub: 'Self-referral allowed; no compulsory counselling; assessment within 1 week ideally. [NG140 1.1.2, 1.1.6 and 1.1.8]', yes: 1, no: 8 },
            { q: 'Ectopic symptoms or risk?', sub: 'Without ultrasound confirmation, proceed only if no ectopic symptoms, with follow-up and 24-hour contacts. [NG140]', yes: 8, no: 2 },
            { q: 'Gestation up to 23+6?', sub: 'Choice of medical or surgical up to and including 23+6. [NG140 1.6.1]', yes: 3, no: 8 },
            { q: 'Up to and including 10+0?', sub: 'Mifepristone then misoprostol 24-48 hours apart; simultaneous up to 9+0 if chosen. [NG140 1.9.1 and 1.9.2]', yes: 4, no: 5 },
            { q: 'Medical or surgical?', sub: 'Home expulsion offered up to 9+6 mifepristone; antibiotics only for surgical. [NG140 1.8.1, 1.4.2 and 1.4.3]', yes: 6, no: 7 },
            { end: 'Medical 10+1 to 23+6: mifepristone 200 mg then misoprostol 800 micrograms vaginal 36-48 h later, then 400 micrograms 3-hourly. Surgical: priming by gestation. [NG140 1.10.1 and 1.12.3]', tone: 'blue' },
            { end: 'Medical: home expulsion, no routine antibiotics, self-assessment follow-up with urine pregnancy test. [NG140 1.8.1, 1.4.2 and 1.14.1]', tone: 'green' },
            { end: 'Surgical: cervical priming, antibiotic prophylaxis, anaesthesia choice; implant or IUD on the day. [NG140 1.4.3, 1.12.1 and 1.15.3]', tone: 'blue' },
            { end: 'Outside scope: manage the ectopic or refer for gestation beyond limits. [NG140]', tone: 'amber' },
        ],
        quiz: { q: 'A rhesus-negative woman has a surgical abortion at 10+2 weeks. What anti-D does she need?', opts: ['Anti-D 500 IU within 72 hours', 'No anti-D prophylaxis', 'Anti-D only if she bleeds heavily', 'Kleihauer testing first'], a: 1, why: 'NICE follows the WHO recommendation against anti-D prophylaxis for medical or surgical abortion up to and including 11+6 weeks; from 12 weeks it should be available without causing delay. [NG140 1.3.1 and 1.3.2]', ref: 'NICE NG140' },
        pearls: [
            '{c:Choice:} medical or surgical up to {b:23+6}. [NG140 1.6.1]',
            '{c:Anti-D:} none up to {b:11+6}. [NG140 1.3.1]',
            '{c:Medical regimen:} mifepristone then misoprostol {b:24-48 h} apart. [NG140 1.9.1]',
            '{c:Contraception:} implant on mifepristone day. [NG140 1.15.3]',
        ],
    },
    {
        id: 69, title: 'Antenatal Care', sub: 'Booking by 10+0; 10 appointments nullip, 7 parous; 140/90 within 24 h, 160/110 same day', cat: 'Antenatal', code: 'NG201', checked: '10 Dec 2026',
        src: 'NICE NG201 (2021)', href: 'https://www.nice.org.uk/guidance/ng201',
        blocks: [
            { k: 'trigger', text: 'Booking with a midwife by 10+0 weeks, 10 routine appointments for nulliparous and 7 for parous women, risk assessments at booking, and the two blood pressure thresholds that trigger secondary care.' },
            { k: 'step', chip: 'BOOKING', sub: 'BY 10+0', lines: [
                '{c:Booking appointment with a midwife by 10+0 weeks;} after 9+0 contact, book within 2 weeks and ask why the booking is late. [NG201 1.1.4 and 1.1.5]',
                '{c:Plan 10 routine appointments} for nulliparous women and {b:7} for parous women, with independent interpreters (not family). [NG201 1.1.7 and 1.1.8]',
                '{c:Booking bloods:} FBC, blood group and rhesus D; offer infectious diseases screening (HIV, syphilis, hepatitis B), sickle cell/thalassaemia and anomaly screening - she may decline any part. [NG201 1.2.12]',
            ], more: [
                {"h": "Look for needs a routine appointment schedule may miss", "lines": ["Ask about reasons for late booking without blame. The answer can uncover social, psychological or medical needs; consider the complex-social-factors pathway for people facing language, migration, substance use or domestic abuse barriers. [NG201 1.1.6, 1.1.9]", "Refer for medical review when there are medical concerns or long-term medicines need review; arrange doctor assessment for suspected cardiac disease based on personal or family history. [NG201 1.2.7, 1.2.8]"]},
            ] },
            { k: 'step', chip: 'SCANS', sub: 'TWO WINDOWS', lines: [
                '{c:11+2 to 14+1:} dating, multiple pregnancy and (if opted) trisomy screening. [NG201 1.2.14]',
                '{c:18+0 to 20+6:} anomaly scan plus placental location. [NG201 1.2.15]',
                '{c:28 weeks:} FBC, blood group and antibodies, and anti-D for non-sensitised RhD-negative women; {r:no} routine scans after 28 weeks in uncomplicated singletons. [NG201 1.2.16 and 1.2.33]',
            ], more: [
                {"h": "Handle screening decisions and unexpected findings", "lines": ["Discuss what each screening programme is looking for before offering it. She can decline any part of the infectious diseases, haemoglobinopathy or fetal anomaly screening programmes. [NG201 1.2.13]", "Unexpected examination or test result: offer referral through the local pathway and provide appropriate information and support. [NG201 1.2.17]"]},
            ] },
            { k: 'step', chip: 'RISK', sub: 'AT BOOKING', lines: [
                '{c:VTE risk} at booking and after any admission or significant event; refer at-risk women to an obstetrician. [NG201 1.2.18 and 1.2.20]',
                '{c:Gestational diabetes risk} at booking; OGTT at {b:24+0 to 28+0} if at risk. [NG201 1.2.21 and 1.2.22]',
                '{c:Pre-eclampsia risk} at booking and again in the second trimester; advise aspirin for those at risk. [NG201 1.2.23]',
            ], more: [
                {"h": "Reassess fetal growth risk", "lines": ["Offer fetal growth restriction risk assessment at booking and again in the second trimester. Use appropriate national or professional guidance to plan surveillance. [NG201 1.2.29]", "Keep the surveillance pathway clear: routine symphysis-fundal height measurement in singleton pregnancy does not apply if she is already having regular growth scans. [NG201 1.2.30]"]},
            ] },
            { k: 'step', chip: 'BP', sub: 'THE THRESHOLDS', lines: [
                '{c:Measure BP at every face-to-face visit} with a pregnancy-validated device and offer urine dipstick for protein. [NG201]',
                '{c:First BP 140/90 or more after 20+0:} secondary care review within {b:24 hours}. [NG201 1.2.26]',
                '{c:BP 160/110 or more:} same-day secondary care. [NG201 1.2.27]',
            ], more: [
                {"h": "Hypertension before versus after 20 weeks", "lines": ["When hypertension is present before {g:20+0 weeks}, follow NICE's chronic hypertension in pregnancy pathway rather than treating it as new gestational hypertension. [NG201 1.2.25]", "A severe reading calls for urgent same-day secondary care; the overall clinical assessment determines how urgently she should be seen within that window. [NG201 1.2.27]"]},
            ] },
            { k: 'step', chip: 'GROWTH', sub: 'SFH AND MOVEMENTS', lines: [
                '{c:Symphysis-fundal height} at each appointment after 24+0 (no more often than every 2 weeks); scan if small for dates, consider if large. [NG201 1.2.30 to 1.2.32]',
                '{c:After 24+0 ask about fetal movements} at every contact - contact maternity services any time, day or night; structured awareness packages (AFFIRM) have not reduced stillbirth. [NG201 1.2.34 and 1.2.35]',
                '{c:After 36+0 palpate for breech;} scan if suspected, and for confirmed breech discuss ECV, breech vaginal birth and caesarean. [NG201 1.2.36 to 1.2.38]',
            ], more: [
                {"h": "Growth and movement concerns can change urgency", "lines": ["With a small symphysis-fundal height for dates, offer fetal growth and wellbeing ultrasound. Raised maternal BP or reduced movements can increase urgency. Consider ultrasound for a large measurement for dates. [NG201 1.2.31, 1.2.32]", "After 24+0, assess the woman and baby if there are concerns about fetal movements. Make sure she knows to contact maternity services day or night. [NG201 1.2.34]"]},
            ] },
            { k: 'step', chip: 'ADVICE', sub: 'LIFESTYLE AND PROBLEMS', lines: [
                '{c:Alcohol:} no known safe level - avoiding it altogether is safest; {c:avoid sleeping on the back} after 28 weeks (possible late-stillbirth link). [NG201 1.3.25 and 1.3.26]',
                '{c:Nausea:} usually settles by 16-20 weeks; suggest ginger for mild-moderate symptoms, antiemetic if she chooses drugs. [NG201 1.4.3 and 1.4.4]',
                '{c:Heartburn:} antacid or alginate; {c:pelvic girdle pain:} physiotherapy and a non-rigid lumbopelvic belt; {c:candidiasis:} vaginal imidazole (clotrimazole or econazole). [NG201 1.4.9, 1.4.13 and 1.4.15]',
            ], more: [
                {"h": "Give a practical contact plan", "lines": ["At booking, distinguish the midwifery contact for non-urgent advice from the maternity number for urgent concerns such as pain or bleeding. [NG201 1.3.8]", "Use clear language and a written format the woman can use. Check she understands how the advice applies to her and provide time for questions at later contacts. [NG201 1.3.4, 1.3.6]"]},
            ] },
            { k: 'final', lines: ['Be aware of the MBRRACE-UK disparities: maternal death about 4 times higher in black women, 3 times in mixed ethnicity and 2 times in Asian women; deprivation roughly doubles to triples risk. [NG201 1.2.3]'] },
        ],
        trap: '{r:140/90 after 20 weeks means review within 24 hours; 160/110 means the same day.} The two thresholds are not interchangeable. [NG201 1.2.26 and 1.2.27]',
        flags: [
            'No routine growth scans after 28 weeks in uncomplicated singletons. [NG201 1.2.33]',
            'Avoid going to sleep on the back after 28 weeks. [NG201 1.3.25]',
        ],
        walk: [
            { q: 'Pregnant: start antenatal care', sub: 'Booking with a midwife by 10+0 weeks. [NG201 1.1.4]', yes: 1, no: 1 },
            { q: 'Booking done: history, bloods, screening offers?', sub: 'FBC, group and rhesus; HIV, syphilis, hepatitis B; she may decline any part. [NG201 1.2.12]', yes: 2, no: 1 },
            { q: 'Risk assessments complete?', sub: 'VTE, gestational diabetes and pre-eclampsia risk at booking; aspirin if at risk. [NG201 1.2.18, 1.2.21 and 1.2.23]', yes: 3, no: 2 },
            { q: 'BP 160/110 or higher after 20+0?', sub: 'Severe hypertension threshold. [NG201 1.2.27]', yes: 8, no: 4 },
            { q: 'First BP 140/90 or higher after 20+0?', sub: 'New hypertension in pregnancy. [NG201 1.2.26]', yes: 9, no: 5 },
            { q: 'After 24+0: SFH measured and movements asked?', sub: 'SFH no more often than 2-weekly; movements at every contact. [NG201 1.2.30 and 1.2.34]', yes: 6, no: 5 },
            { q: 'After 36+0: breech suspected?', sub: 'Palpate at all appointments after 36+0. [NG201 1.2.36]', yes: 10, no: 7 },
            { end: 'Continue routine schedule: 10 appointments nulliparous, 7 parous; 28-week bloods and anti-D. [NG201 1.1.7, 1.1.8 and 1.2.16]', tone: 'green' },
            { end: 'Same-day secondary care assessment. [NG201 1.2.27]', tone: 'red' },
            { end: 'Secondary care review within 24 hours. [NG201 1.2.26]', tone: 'amber' },
            { end: 'Ultrasound to confirm; if breech, discuss ECV, breech vaginal birth and caesarean. [NG201 1.2.37 and 1.2.38]', tone: 'blue' },
        ],
        quiz: { q: 'A woman at 26 weeks has a first BP reading of 142/92. What happens next?', opts: ['Recheck at her next routine appointment', 'Secondary care review within 24 hours', 'Same-day admission', 'Start aspirin today'], a: 1, why: 'A first episode of BP 140/90 or higher after 20+0 weeks needs secondary care review within 24 hours; same-day referral is reserved for 160/110 or higher. [NG201 1.2.26 and 1.2.27]', ref: 'NICE NG201' },
        pearls: [
            '{c:Booking:} by {b:10+0}; 10 appointments nullip, 7 parous. [NG201 1.1.4, 1.1.7 and 1.1.8]',
            '{c:Scans:} {b:11+2 to 14+1} and {b:18+0 to 20+6}. [NG201 1.2.14 and 1.2.15]',
            '{c:BP:} 140/90 within {b:24 hours}, 160/110 {b:same day}. [NG201 1.2.26 and 1.2.27]',
            '{c:SFH:} after 24+0, no more often than 2-weekly. [NG201 1.2.30]',
        ],
    },
    {
        id: 70, title: 'Postnatal Care', sub: 'First visit within 36 hours; NIPE within 72 hours; GP check at 6-8 weeks', cat: 'Postpartum', code: 'NG194', checked: '10 Dec 2026',
        src: 'NICE NG194 (2021, updated 2026)', href: 'https://www.nice.org.uk/guidance/ng194',
        blocks: [
            { k: 'trigger', text: 'Postnatal care covers the first 8 weeks: first midwife visit face-to-face within 36 hours of going home, the baby examined within 72 hours and again at 6-8 weeks, and the GP postnatal assessment at 6-8 weeks.' },
            { k: 'step', chip: 'BEFORE HOME', sub: 'TRANSFER CHECKLIST', lines: [
                '{c:Before transfer to community care:} assess her health, measure the {b:first void} volume, assess the baby, observe at least 1 effective feed and confirm a feeding plan. [NG194 1.1.10 and 1.3.12]',
                '{c:No meconium within 24 hours} may indicate a serious disorder - seek medical advice. [NG194 1.3.2]',
                '{c:First midwife visit} face-to-face within {b:36 hours} of transfer home or a home birth; health visitor home visit at 7 to 14 days; GP assessment at {b:6 to 8 weeks}. [NG194 1.1.14, 1.1.15 and 1.2.7]',
            ], more: [
                {"h": "Plan the handover with the woman", "lines": ["Discuss transfer timing, preferences and practical support at home. Factor in safeguarding concerns when deciding when transfer to community care is appropriate. [NG194 1.1.11, 1.1.12]", "If no antenatal health visitor visit took place, consider an additional early postnatal health visitor visit. [NG194 1.1.16]"]},
            ] },
            { k: 'step', chip: 'EVERY CONTACT', sub: 'ASK AND ASSESS', lines: [
                '{c:Ask about} concerns, mental health, pelvic floor exercises, fatigue, contraception and safeguarding; assess infection, pain, bleeding, bladder and bowel, breasts, wound healing, and signs of thromboembolism, anaemia and pre-eclampsia. [NG194]',
                '{c:Teach the warning symptoms:} sudden or very heavy bleeding; abdominal or perineal pain with fever or offensive discharge; leg swelling, breathlessness or chest pain; persistent severe headache; breast redness beyond 24 hours of self-management. [NG194 1.2.4]',
            ], more: [
                {"h": "Open the door to birth reflection", "lines": ["At every postnatal contact, offer the woman a chance to discuss her birth experience. Give details of relevant support or a birth reflection service when appropriate. [NG194 1.2.5]", "Make an appropriate referral if concerns arise rather than deferring them to the planned 6- to 8-week GP assessment. [NG194 1.2.6, 1.2.7]"]},
            ] },
            { k: 'step', chip: 'BLEEDING', sub: 'LOCHIA VS PPH', lines: [
                '{c:Explain normal lochia} and to seek advice for sudden, very heavy or increasing bleeding, clots or tissue, or infection symptoms. [NG194 1.2.13]',
                '{c:Assess severity} mindful of PPH risk factors, anaemia and booking weight under 50 kg. [NG194 1.2.14]',
            ], more: [
                {"h": "Secondary bleeding: severity and infection", "lines": ["Shivering, abdominal, pelvic or perineal pain, or offensive lochia can indicate infection. Advise women to seek medical advice for these symptoms, for passing tissue, or if they are worried about their bleeding. [NG194 1.2.13]", "Anaemia and booking weight under {b:50 kg} may worsen the consequences of secondary PPH. They are not required for escalation. Assess the severity of the bleeding and consider the intrapartum PPH risk factors. [NG194 1.2.14]"]},
            ] },
            { k: 'step', chip: 'PERINEUM', sub: 'HEALING', lines: [
                '{c:At each contact ask about} worsening pain, rising analgesia needs, offensive discharge, swelling or wound breakdown; daily perineal showering and frequent pad changes. [NG194 1.2.15 and 1.2.16]',
                '{c:Wound breakdown:} refer urgently ({b:same day}) to specialist maternity services. [NG194 1.2.20]',
            ], more: [
                {"h": "Assess pain and offer examination", "lines": ["If healing is a concern or she asks for reassurance, offer or arrange a midwife or doctor examination. Consider a validated pain scale and discuss analgesia compatible with breastfeeding when relevant. [NG194 1.2.17–1.2.19]", "Persistent or worsening perineal pain can be associated with depression, impaired daily function and psychosexual difficulties. Include these in follow-up, alongside wound assessment. [NG194 1.2.21]"]},
            ] },
            { k: 'step', chip: 'BABY', sub: 'EXAMINATION AND RED FLAGS', lines: [
                '{c:Full examination within 72 hours} and at 6-8 weeks (NIPE): red reflex, femoral pulses, palate, hips (Barlow and Ortolani); blood spot, hearing screen and vitamin K. [NG194 1.3.3]',
                '{c:Red flags needing emergency assessment:} ill, pale, ashen, mottled or blue; unresponsive; weak high-pitched cry; grunting or rate over 60; temperature 38 or over, or under 36; non-blanching rash; bulging fontanelle; seizures; bilious vomiting. Parents\' concerns count. [NG194 1.4.9 and 1.4.10]',
                '{c:Safer sleep:} firm flat mattress, on the back, never on a sofa, no pillows or duvets nearby; strongly advise against bed sharing with low birth weight, parental smoking, alcohol of 2 or more units or sedating medicines. [NG194 1.3.14]',
            ], more: [
                {"h": "Follow growth and do not dismiss parental concern", "lines": ["Measure and plot weight and head circumference in the first week and again around {g:8 weeks}; measure at other times if there are concerns. [NG194 1.3.6]", "A single normal sign is not enough to rule out serious illness in a young baby. Use the overall clinical picture and take parental concern seriously. [NG194 1.4.8–1.4.10]"]},
            ] },
            { k: 'step', chip: 'FEEDING', sub: 'SUPPORT BOTH WAYS', lines: [
                '{c:Breastfeeding:} face-to-face support integral to standard contacts until established; observe a feed within 24 hours and again in the first week; assess for tongue-tie if concerns persist; a breastfed baby cannot be overfed. [NG194 1.5.9 and 1.5.10]',
                '{c:Formula:} support without judgement - {b:first infant formula only} in the first year, safe sterilisation, responsive paced feeding (a formula-fed baby can be overfed), never prop feeding. [NG194 1.5.17]',
                '{c:Not breastfeeding:} discuss lactation suppression - self-help measures and prescribed options with trade-offs. [NG194 1.5.21]',
            ], more: [
                {"h": "Assess milk transfer before escalating support", "lines": ["Ask about feed frequency and duration, audible swallowing, waking for feeds, weight change and wet or dirty nappies. Assess breasts and nipples, and watch a feed. [NG194 1.5.14]", "Ask consent before hands-on breastfeeding assistance. Tailor the support to her preferences, privacy and previous experience. [NG194 1.5.8]"]},
            ] },
            { k: 'final', lines: ['Promote bonding through face-to-face interaction, skin-to-skin contact and responding to the baby\'s cues, with extra support after traumatic birth or complex psychosocial needs. [NG194 1.3.17]'] },
        ],
        trap: '{r:A breastfed baby cannot be overfed, but a formula-fed baby can.} First infant formula is the only formula needed in the first year. [NG194 1.5.17]',
        flags: [
            'No meconium within 24 hours: seek medical advice. [NG194 1.3.2]',
            'Perineal wound breakdown: same-day specialist referral. [NG194 1.2.20]',
        ],
        walk: [
            { q: 'Baby born: ready for transfer home?', sub: 'Assess her health, first void volume, the baby, and observe an effective feed. [NG194 1.1.10 and 1.3.12]', yes: 1, no: 7 },
            { q: 'Meconium passed within 24 hours?', sub: 'If not, this may indicate a serious disorder. [NG194 1.3.2]', yes: 2, no: 8 },
            { q: 'Any maternal warning symptoms?', sub: 'Heavy bleeding, fever with pain, leg swelling or breathlessness, severe headache, mastitis beyond 24 hours. [NG194 1.2.4]', yes: 8, no: 3 },
            { q: 'Any baby red flags?', sub: 'Ill or mottled, unresponsive, high-pitched cry, rate over 60, temp 38+ or under 36, non-blanching rash, bilious vomiting. [NG194 1.4.9]', yes: 9, no: 4 },
            { q: 'Perineal wound concerns or breakdown?', sub: 'Ask at each contact about pain, analgesia needs, discharge, swelling. [NG194 1.2.15]', yes: 10, no: 5 },
            { q: 'Feeding established?', sub: 'Face-to-face breastfeeding support until established; first infant formula only if formula feeding. [NG194 1.5.10 and 1.5.17]', yes: 6, no: 11 },
            { end: 'Routine pathway: midwife within 36 hours, health visitor 7-14 days, NIPE within 72 hours and GP at 6-8 weeks. [NG194 1.1.14, 1.1.15, 1.2.7 and 1.3.3]', tone: 'green' },
            { end: 'Stay until checklist complete: her health, void volume, baby assessment, feeding plan. [NG194 1.1.10]', tone: 'amber' },
            { end: 'Seek medical advice now; assess severity and treat the cause. [NG194 1.2.4 and 1.3.2]', tone: 'red' },
            { end: 'Immediate emergency assessment; dial 999 if life-threatening. [NG194 1.4.10]', tone: 'red' },
            { end: 'Examine the perineum; wound breakdown: same-day specialist maternity referral. [NG194 1.2.18 and 1.2.20]', tone: 'amber' },
            { end: 'Observe feeds, adjust positioning and attachment, consider lactation or peer support, assess for tongue-tie. [NG194 1.5.9]', tone: 'blue' },
        ],
        quiz: { q: 'On day 3 a mother reports her baby has not passed meconium since birth 30 hours ago. What do you advise?', opts: ['Reassure - normal in the first 48 hours', 'Seek medical advice - this may indicate a serious disorder', 'Give a glycerin suppository', 'Review at the 7-day visit'], a: 1, why: 'If the baby has not passed meconium within 24 hours of birth this may indicate a serious disorder and requires medical advice. [NG194 1.3.2]', ref: 'NICE NG194' },
        pearls: [
            '{c:Visits:} midwife within {b:36 hours}, health visitor 7-14 days, GP {b:6-8 weeks}. [NG194 1.1.14, 1.1.15 and 1.2.7]',
            '{c:Baby exam:} within {b:72 hours} and 6-8 weeks (NIPE). [NG194 1.3.3]',
            '{c:Formula:} first infant formula only; a formula-fed baby {b:can} be overfed. [NG194 1.5.17]',
            '{c:Red flags:} temp 38+ or under 36, non-blanching rash, rate over 60. [NG194 1.4.9]',
        ],
    },
    {
        id: 71, title: 'Neonatal Infection', sub: 'Any red flag or 2+ factors: culture then antibiotics within 1 hour; stop at 36 hours if clear', cat: 'Infection', code: 'NG195', checked: '10 Dec 2026',
        src: 'NICE NG195 (2021, updated 2026)', href: 'https://www.nice.org.uk/guidance/ng195',
        blocks: [
            { k: 'trigger', text: 'Any red flag, or 2 or more non-red-flag risk factors or indicators, means blood culture then immediate antibiotics - always within 1 hour of the decision. At 36 hours apply all four stopping criteria: negative culture, low initial suspicion, reassuring clinical condition and reassuring CRP levels and trends.' },
            { k: 'step', chip: 'PREVENT', sub: 'INTRAPARTUM ANTIBIOTICS', lines: [
                '{c:Offer antibiotics in labour} for preterm labour, GBS colonisation/bacteriuria/infection this pregnancy, GBS in a previous pregnancy without a negative test since, a previous baby with invasive GBS, or chorioamnionitis. [NG195 1.6.1]',
                '{c:First dose as soon as possible after labour starts,} or as soon as chorioamnionitis is suspected; continue until birth. Use NG195 table 1 to choose antibiotics based on allergy and the presence of chorioamnionitis, which requires a different regimen from GBS prophylaxis alone. [NG195 1.6.2, 1.6.4]',
            ], more: [
                {"h": "Separate GBS prophylaxis from chorioamnionitis treatment", "lines": ["Choose the maternal antibiotics from the guideline table by penicillin allergy and whether chorioamnionitis is present. A GBS prophylaxis regimen alone is not the regimen for chorioamnionitis. [NG195 1.6.2, table 1]", "For previous maternal GBS, the negative test exception is a current-pregnancy rectovaginal swab by enrichment culture or PCR at 35–37 weeks, or 3–5 weeks before expected birth. [NG195 1.6.1]"]},
            ] },
            { k: 'step', chip: 'RED FLAGS', sub: 'MOTHER AND BABY', lines: [
                '{c:Red flag risk factor:} suspected or confirmed infection in another baby of a multiple pregnancy. Other risks include previous invasive neonatal GBS or maternal GBS this pregnancy, preterm birth after spontaneous labour, confirmed membrane rupture over 18 h before preterm birth or over 24 h before term birth, and suspected or confirmed maternal sepsis or chorioamnionitis. [NG195 box 1]',
                '{c:Red flag indicators in the baby:} apnoea, seizures, need for resuscitation, mechanical ventilation or shock. [NG195 1.10.3]',
            ], more: [
                {"h": "Look for subtle clinical indicators", "lines": ["Non-red-flag signs include altered feeding or responsiveness, abnormal tone, respiratory distress, unexplained temperature outside the specified limits and jaundice within 24 hours. Use them alongside maternal risk factors. [NG195 box 2]", "If maternal GBS infection is identified within 72 hours after birth, ask parents and staff about concerns, reassess risk factors and examine for clinical indicators before choosing management. [NG195 1.10.2, 1.10.3]"]},
            ] },
            { k: 'step', chip: 'FRAMEWORK', sub: 'THE DECISION', lines: [
                '{c:Any red flag, or 2 or more non-red-flag factors:} blood culture, then {r:immediate antibiotics}. [NG195 1.10.3]',
                '{c:One factor only, no red flag:} use clinical judgement to decide whether to withhold antibiotics and whether monitoring is needed. If monitoring, use a newborn early warning system for at least 12 hours. [NG195 1.10.3]',
                '{c:Antibiotics within 1 hour} of the decision to treat; never use CRP alone to start, continue or stop. [NG195 1.15.2 and 1.15.3]',
            ], more: [
                {"h": "Investigate without delaying treatment", "lines": ["Take blood culture before the first antibiotic dose and measure baseline CRP. Use subsequent CRP with the clinical assessment, not as a stand-alone antibiotic decision. [NG195 1.13.1, 1.13.2, 1.15.3]", "Do not routinely send urine microscopy or culture for suspected early-onset infection; avoid routine skin swabs without local signs. [NG195 1.13.3, 1.13.5]"]},
            ] },
            { k: 'step', chip: 'REGIMEN', sub: 'EARLY-ONSET', lines: [
                '{c:Benzylpenicillin 25 mg/kg every 12 hours} (8-hourly if very ill) plus {c:gentamicin 5 mg/kg} (second dose usually 36 hours later, sooner if very ill or Gram-negative). [NG195 1.20.1 to 1.20.5]',
                '{c:Trough before the second dose} and before every subsequent third dose, or more often if needed. Aim below {b:2 mg/litre}, or below {b:1 mg/litre} if the course exceeds three doses. Do not withhold a dose for a delayed trough result unless renal impairment is evident. [NG195 1.35.1–1.35.5]',
            ], more: [
                {"h": "Document sampling and check local resistance", "lines": ["Document gentamicin dose time and sampling time. Use blood concentrations in subsequent dosing decisions. [NG195 1.20.6, 1.20.7]", "Empirical therapy may need to differ if local microbiological surveillance shows resistance. Reassess treatment against clinical response, microbiology and expert advice. [NG195 1.20.1, 1.15.4]"]},
            ] },
            { k: 'step', chip: 'DURATION', sub: 'STOP OR CONTINUE', lines: [
                '{c:Stop at 36 hours} if culture negative, initial suspicion not strong, baby clinically reassuring and CRP trends reassuring; review daily beyond that. [NG195 1.21.3 and 1.21.4]',
                '{c:Treat 7 days} for positive cultures or strongly suspected sepsis. [NG195 1.21.1]',
                '{c:Late-onset:} consider stopping at 48 hours with negative cultures; give prophylactic oral nystatin during treatment if under 1,500 g or born before 30 weeks. [NG195 1.24.1 and 1.26.1]',
            ], more: [
                {"h": "Review at the stop point, not by culture alone", "lines": ["Where IV antibiotics continue beyond 36 hours despite negative cultures, revisit the indication at least every 24 hours using initial suspicion, clinical progress and CRP levels and trends. [NG195 1.21.4]", "Consider more than 7 days when the baby has not fully recovered or the pathogen warrants it. Seek expert microbiology advice when needed. [NG195 1.21.2]"]},
            ] },
            { k: 'step', chip: 'LUMBAR PUNCTURE', sub: 'WHEN AND WHEN NOT', lines: [
                '{c:LP when strong suspicion of infection or meningitis signs,} after stabilising airway, breathing, shock, seizures and bleeding risk; check blood glucose first for the CSF ratio. [NG195 1.14.1, 1.14.2 and 1.14.4]',
                '{c:Never with} spreading purpura, site infection, space-occupying lesion risk or raised intracranial pressure signs. [NG195 1.14.3]',
                '{c:Meningitis in a unit:} amoxicillin plus cefotaxime; Gram-negative: cefotaxime alone; GBS: benzylpenicillin at least 14 days with 5 days of gentamicin; listeria: amoxicillin plus gentamicin. [NG195 1.27.1, 1.27.2 and 1.27.5]',
            ], more: [
                {"h": "Make lumbar puncture safe and interpretable", "lines": ["Treat an unprotected airway, respiratory compromise, shock, uncontrolled seizures and bleeding risk before LP. Extensive or rapidly spreading purpura, puncture-site infection and signs of raised intracranial pressure are contraindications. [NG195 1.14.2, 1.14.3]", "Measure blood glucose immediately before LP to permit calculation of the CSF-to-blood glucose ratio. [NG195 1.14.4]"]},
            ] },
            { k: 'final', lines: ['Before discharge teach parents the warning signs verbally and in writing, inform the GP, and reassure that breastfeeding can usually continue; after bacterial meningitis arrange audiology within 4 weeks and neurodevelopmental follow-up. [NG195]'] },
        ],
        trap: '{r:CRP alone never starts, continues or stops antibiotics} - the decision is clinical, and treatment starts within 1 hour of it. [NG195 1.15.2 and 1.15.3]',
        flags: [
            'Infection in a co-twin is a red flag risk factor. [NG195 1.9.2]',
            'At 36 hours stop only if culture is negative, initial suspicion was not strong, clinical condition is reassuring and CRP levels and trends are reassuring. [NG195 1.21.3]',
        ],
        walk: [
            { q: 'Baby at risk of early-onset infection?', sub: 'Assess risk factors in labour and clinical indicators after birth. [NG195 1.9.2 and 1.10.3]', yes: 1, no: 7 },
            { q: 'Any red flag?', sub: 'Co-twin infection; apnoea, seizures, resuscitation, ventilation or shock in the baby. [NG195 1.9.2 and 1.10.3]', yes: 2, no: 3 },
            { q: 'Antibiotics started: culture positive or sepsis strongly suspected?', sub: 'Benzylpenicillin 25 mg/kg 12-hourly plus gentamicin 5 mg/kg, within 1 hour of the decision. [NG195 1.15.2, 1.20.2 and 1.20.3]', yes: 6, no: 5 },
            { q: 'Two or more non-red-flag factors or indicators?', sub: 'Preterm, prolonged ROM, maternal sepsis; altered feeding, jaundice within 24 h, temperature instability. [NG195 1.10.3]', yes: 2, no: 4 },
            { q: 'Exactly one factor, baby well?', sub: 'Single-factor pathway. [NG195]', yes: 8, no: 7 },
            { q: 'Culture negative at 36 hours and baby reassuring?', sub: 'Stop-rule: initial suspicion not strong, reassuring baby, reassuring CRP trends. [NG195 1.21.3]', yes: 9, no: 6 },
            { end: 'Treat 7 days; LP if meningitis signs after stabilising; GBS meningitis: benzylpenicillin at least 14 days with 5 days gentamicin. [NG195 1.21.1, 1.14.1 and 1.27.4]', tone: 'blue' },
            { end: 'Reassure and give safety-net advice; intrapartum antibiotics only for the listed indications. [NG195 1.6.1]', tone: 'green' },
            { end: 'Use clinical judgement on antibiotics and the need for monitoring. If monitoring, use a newborn early warning system for at least 12 hours. [NG195 1.10.3]', tone: 'amber' },
            { end: 'Stop antibiotics at 36 hours; review daily if continuing. [NG195 1.21.3 and 1.21.4]', tone: 'green' },
        ],
        quiz: { q: 'A term baby has one non-red-flag risk factor (ROM 30 hours) and no clinical indicators. Antibiotics?', opts: ['Immediate benzylpenicillin and gentamicin', 'Clinical judgement; if monitoring, at least 12 hours', 'CRP at 6 hours decides', 'Oral amoxicillin at home'], a: 1, why: 'With a single non-red-flag factor and no red flags, use clinical judgement about withholding antibiotics and the need for monitoring. If monitoring, continue for at least 12 hours. Any red flag or two or more risk factors or indicators calls for antibiotics. [NG195 1.10.3]', ref: 'NICE NG195' },
        pearls: [
            '{c:Decide:} any red flag or {b:2+ factors} = culture then antibiotics. [NG195 1.10.3]',
            '{c:Treat:} within {b:1 hour} of the decision. [NG195 1.15.2]',
            '{c:Regimen:} benzylpenicillin {b:25 mg/kg} 12-hourly + gentamicin {b:5 mg/kg}. [NG195 1.20.2 and 1.20.3]',
            '{c:Stop:} at {b:36 hours} if all four stopping criteria are met; 7 days if culture-positive or sepsis strongly suspected. [NG195 1.21.1 and 1.21.3]',
        ],
    },
    {
        id: 72, title: 'Perinatal Mental Health', sub: 'Two depression questions at booking; valproate restrictions; psychosis = 4-hour assessment', cat: 'Postpartum', code: 'CG192', checked: '10 Dec 2026',
        src: 'NICE CG192 (2014, updated 2020)', href: 'https://www.nice.org.uk/guidance/cg192',
        blocks: [
            { k: 'trigger', text: 'Ask the two depression identification questions at booking and early postnatal contacts, ask every woman about severe mental illness and family history, and review valproate use against CG192 and MHRA restrictions.' },
            { k: 'step', chip: 'IDENTIFY', sub: 'AT BOOKING', lines: [
                '{c:Two depression questions:} feeling down, depressed or hopeless, and little interest or pleasure - a positive answer prompts EPDS or PHQ-9 as part of full assessment, or referral. [CG192 1.5.4 and 1.5.5]',
                '{c:Anxiety:} GAD-2 of 3 or more prompts GAD-7 or referral; below 3 but still concerned, ask about avoiding places or activities. [CG192 1.5.6 and 1.5.7]',
                '{c:Ask every woman} about past or present severe mental illness, specialist treatment including inpatient care, and severe perinatal illness in a first-degree relative. [CG192 1.5.9]',
            ], more: [
                {"h": "Repeat brief assessment at later contacts", "lines": ["Consider asking the two depression questions and GAD-2 during later contacts in pregnancy and the first postnatal year. Use EPDS or PHQ-9 as part of monitoring where appropriate. [CG192 1.5.8]", "When referring to maternity services, communicate information on past and present mental health problems, including in the initial referral. [CG192 1.5.2]"]},
            ] },
            { k: 'step', chip: 'REFER', sub: 'SEVERE ILLNESS', lines: [
                '{c:Refer all women} with current, suspected or any history of severe mental illness to a secondary (preferably specialist perinatal) mental health service and inform the GP. [CG192 1.5.10]',
                '{c:Postpartum psychosis:} stay alert in the first 2 weeks; sudden-onset symptoms need referral for immediate assessment - {b:within 4 hours}. [CG192 1.5.11 and 1.5.12]',
                '{c:Integrated written care plan} with a named coordinator, monitoring schedule and goals, copied to her. [CG192 1.3.4]',
            ], more: [
                {"h": "Assess safety directly", "lines": ["Assess self-neglect, suicidal thoughts or intent, self-harm, risk to the baby or others, substance use and domestic abuse. Follow local safeguarding protocols for suspected child maltreatment. [CG192 1.6.3, 1.6.4]", "If there is a risk of self-harm or suicide, arrange help according to urgency, check available support, inform relevant professionals and explain how to get further help if things deteriorate. [CG192 1.6.5]"]},
            ] },
            { k: 'step', chip: 'VALPROATE', sub: 'STRICT RESTRICTIONS', lines: [
                '{c:Do not offer valproate} for mental health when planning pregnancy, pregnant or considering breastfeeding. In other girls or women who could become pregnant, use only if no suitable alternative and the Pregnancy Prevention Programme is in place, subject to MHRA initiation restrictions. [CG192 1.4.27; MHRA]',
                '{c:Already taking it and planning pregnancy:} arrange a specialist-led gradual stop before trying to conceive. If pregnant: contact the specialist urgently to arrange stopping for the mental-health indication; tell the patient not to stop on her own. [CG192 1.4.28–29; MHRA]',
                '{c:Carbamazepine} not offered for mental health in pregnancy or breastfeeding; discuss stopping if already on it. [CG192 1.4.30 and 1.4.31]',
            ], more: [
                {"h": "Keep the prescribing indication explicit", "lines": ["This card covers valproate prescribed for mental health. Do not apply this medication change pathway to someone taking valproate for epilepsy; use the relevant specialist pathway and current MHRA safety advice. [CG192 1.2.2, 1.4.27–1.4.29]", "If a woman with severe mental illness stops medication, discuss relapse risk and options for medication review, psychological treatment or more frequent monitoring. [CG192 1.4.13]"]},
            ] },
            { k: 'step', chip: 'LITHIUM', sub: 'LAST RESORT', lines: [
                '{c:Avoid lithium} unless antipsychotics have failed - counsel on fetal heart malformation risk and breast-milk toxicity. [CG192 1.4.33 and 1.4.34]',
                '{c:If continued:} levels every 4 weeks, then {b:weekly from 36 weeks}; stop in labour and check 12 hours after the last dose. [CG192 1.4.37]',
                '{c:If well:} consider stopping gradually over 4 weeks; if unwell or high relapse risk, switch to an antipsychotic or restart in the second trimester. [CG192 1.4.35 and 1.4.36]',
            ], more: [
                {"h": "Prevent lithium toxicity around birth", "lines": ["If lithium continues during pregnancy, adjust to the woman's therapeutic range, maintain adequate fluid balance and plan birth in hospital. Obstetric monitoring of fluid balance and lithium levels is needed when labour starts. [CG192 1.4.37]", "Stop lithium during labour and recheck plasma lithium {g:12 hours} after the last dose. [CG192 1.4.37]"]},
            ] },
            { k: 'step', chip: 'DEPRESSION', sub: 'PRESCRIBING', lines: [
                '{c:Weigh SSRI/SNRI risks} - small increased postpartum haemorrhage risk, discontinuation symptoms and neonatal adaptation syndrome (paroxetine, venlafaxine) - against relapse. [CG192]',
                '{c:Moderate-severe depression:} high-intensity psychological intervention, or a TCA/SSRI/(S)NRI with the risks understood; mild-moderate on medication: discuss gradual stopping with facilitated self-help. [CG192 1.8.3 and 1.8.4]',
                '{c:Lowest-risk agent that has worked,} lowest effective dose, monotherapy where possible, expecting dose adjustments across pregnancy. [CG192]',
            ], more: [
                {"h": "Do not confuse lowest effective with subtherapeutic", "lines": ["Consider specialist perinatal advice before starting psychotropic treatment. Select the lowest-risk effective drug in light of prior response; a subtherapeutic dose can expose the fetus without treating the illness. [CG192 1.4.12]", "For moderate or severe depression with little or no response to high-intensity therapy or medication alone, consider combining them after discussing the risks of illness and medication. [CG192 1.8.3]"]},
            ] },
            { k: 'step', chip: 'AFTER BIRTH', sub: 'TRAUMA AND BREASTFEEDING', lines: [
                '{c:Breastfeeding:} encourage it unless she takes carbamazepine, clozapine or lithium; monitor the breastfed baby for drug effects. [CG192 1.9.8]',
                '{c:PTSD after traumatic birth, miscarriage, stillbirth or neonatal death:} trauma-focused CBT or EMDR - {r:never} single-session debriefing reliving the trauma. [CG192 1.9.5 and 1.9.6]',
                '{c:Bereaved families:} offer the choice of seeing or holding the baby, photographs and mementos, with follow-up. [CG192 1.9.7]',
            ], more: [
                {"h": "Plan medication and newborn review before discharge", "lines": ["Review starting, restarting or adjusting psychotropic medication as soon as the woman with past or present severe mental illness is medically stable after birth. [CG192 1.9.1]", "After antenatal psychotropic exposure, arrange full neonatal assessment. Consider delayed adverse effects and communicate further monitoring needs to family and professionals, especially with early discharge. [CG192 1.9.2]"]},
            ] },
            { k: 'final', lines: ['Discuss contraception and pregnancy plans with every woman of childbearing potential who has a mental health problem, covering how pregnancy affects the illness and how illness and treatment affect the baby. [CG192 1.2.1]'] },
        ],
        trap: '{r:Single-session debriefing that relives the trauma is harmful and not offered} - PTSD after traumatic birth gets trauma-focused CBT or EMDR. [CG192 1.9.5 and 1.9.6]',
        flags: [
            'Valproate for mental health is not offered when planning pregnancy, pregnant or considering breastfeeding; other use requires strict MHRA safeguards. [CG192 1.4.27; MHRA]',
            'Sudden postpartum psychosis symptoms: assessment within 4 hours. [CG192 1.5.12]',
        ],
        walk: [
            { q: 'First contact or booking: mental health screening', sub: 'Two depression questions, GAD-2, and ask about severe mental illness and family history. [CG192 1.5.4 and 1.5.9]', yes: 1, no: 1 },
            { q: 'Current, suspected or past severe mental illness?', sub: 'Includes inpatient treatment history or severe perinatal illness in a first-degree relative. [CG192 1.5.9]', yes: 2, no: 3 },
            { end: 'Refer to secondary (preferably specialist perinatal) mental health, inform the GP, integrated care plan; sudden psychosis: assessment within 4 hours. [CG192 1.5.10, 1.5.12 and 1.3.4]', tone: 'blue' },
            { q: 'Positive depression question or GAD-2 of 3+?', sub: 'A positive answer prompts fuller assessment. [CG192 1.5.5 and 1.5.6]', yes: 4, no: 7 },
            { q: 'Depression moderate or severe, or history of severe?', sub: 'Risk stratifies the treatment offer. [CG192 1.8.2 and 1.8.3]', yes: 5, no: 6 },
            { end: 'High-intensity psychological intervention, or TCA/SSRI/(S)NRI with risks understood: small PPH risk, discontinuation, neonatal adaptation. [CG192 1.8.3]', tone: 'blue' },
            { end: 'Mild-moderate on medication: discuss gradual stopping with facilitated self-help; otherwise psychological intervention. [CG192 1.8.4]', tone: 'blue' },
            { q: 'Taking valproate or carbamazepine?', sub: 'Review use for mental health when planning pregnancy, pregnant or considering breastfeeding. [CG192 1.4.27 and 1.4.30]', yes: 8, no: 9 },
            { end: 'Valproate for mental health: seek urgent specialist review if pregnant to arrange stopping; do not stop independently. If planning pregnancy, arrange gradual discontinuation with the specialist. [CG192 1.4.28–29; MHRA]', tone: 'red' },
            { end: 'Continue routine care with the two questions repeated postnatally; encourage breastfeeding unless carbamazepine, clozapine or lithium. [CG192 1.5.4 and 1.9.8]', tone: 'green' },
        ],
        quiz: { q: 'A woman on valproate for bipolar disorder tells you she is 8 weeks pregnant. What do you advise?', opts: ['Continue - relapse risk outweighs fetal risk', 'Contact her specialist urgently to arrange stopping; advise against stopping it on her own', 'Switch to carbamazepine', 'Halve the dose and continue'], a: 1, why: 'For a mental health indication, NICE recommends stopping in pregnancy because of the fetal risks. MHRA advises patients not to stop without specialist advice; arrange urgent specialist management. [CG192 1.4.29; MHRA]', ref: 'NICE CG192' },
        pearls: [
            '{c:Ask:} the {b:two depression questions} at booking. [CG192 1.5.4]',
            '{c:Valproate:} do not offer for mental health in pregnancy; follow MHRA safeguards for other use. [CG192 1.4.27; MHRA]',
            '{c:Psychosis:} assessment within {b:4 hours}. [CG192 1.5.12]',
            '{c:Breastfeeding:} not with carbamazepine, clozapine or lithium. [CG192 1.9.8]',
        ],
    },
    {
        id: 73, title: 'Intrapartum Care', sub: 'Delay under 2 cm in 4 h; amniotomy then 2 h; oxytocin with epidural; active third stage', cat: 'Intrapartum and emergencies', code: 'NG235', checked: '10 Dec 2026',
        src: 'NICE NG235 (2022, updated 2026)', href: 'https://www.nice.org.uk/guidance/ng235',
        blocks: [
            { k: 'trigger', text: 'One-to-one midwifery care in established labour in every setting, hourly risk assessment, and the delay pathway: suspect under 2 cm in 4 hours, re-examine in 2 hours, amniotomy, then transfer if no progress 2 hours later.' },
            { k: 'step', chip: 'PLACE', sub: 'OF BIRTH', lines: [
                '{c:All 4 settings} (home, freestanding midwifery unit, alongside midwifery unit, obstetric unit) available to all women; support her informed choice. [NG235 1.2.1 and 1.3.3]',
                '{c:Low-risk multiparous:} home or midwifery-led birth means fewer interventions with no difference in baby outcomes; {c:low-risk nulliparous planning home birth} carries a small increase in adverse baby outcomes. [NG235]',
            ], more: [
                {"h": "Make the comparison local", "lines": ["Discuss actual local access to obstetric, anaesthetic and neonatal staff, pain relief and one-to-one midwifery. Include the likelihood of transfer and the time it may take. [NG235 1.3.5]", "Discuss how booking BMI and parity affect the chance of complications when choosing a setting, particularly when BMI is above 35. Explain which services would need transfer if complications arise. [NG235 1.3.5, 1.3.6]"]},
            ] },
            { k: 'step', chip: 'PROM AT TERM', sub: 'TRIAGE FIRST', lines: [
                '{c:Phone triage} for risk factors (meconium, bleeding, reduced movements, GBS plan); any risk factor or uncertainty means urgent in-person review; otherwise see within {b:12 hours}. [NG235]',
                '{c:Counsel:} serious neonatal infection {b:1%} versus 0.5% with intact membranes, rising with time from rupture to birth; no speculum if rupture is certain. [NG235 1.7.5]',
            ], more: [
                {"h": "Agree a plan if contractions do not start", "lines": ["For term PROM offer induction as soon as possible or expectant management up to about 24 hours; if labour has not begun at that point, offer induction. Current-pregnancy positive GBS or a previous affected newborn calls for immediate induction, or caesarean if already planned. [NG235 1.7.6, 1.7.7, 1.7.11]", "If rupture is uncertain, offer speculum examination but avoid digital vaginal examination without contractions. During expectant management, advise temperature checks every four hours while awake and prompt reporting of altered loss or reduced movements. [NG235 1.7.4, 1.7.8, 1.7.9]"]},
            ] },
            { k: 'step', chip: 'FIRST STAGE', sub: 'DELAY PATHWAY', lines: [
                '{c:Definitions:} latent first stage up to 4 cm; established from 4 cm with progressive dilatation; first labours average 8 hours, subsequent 5. [NG235 1.8.1]',
                '{c:Suspect delay:} dilatation under {b:2 cm in 4 hours}; re-examine in 2 hours and diagnose delay if progress under 1 cm. [NG235 1.8.42 and 1.8.45]',
                '{c:Amniotomy} shortens labour by about an hour - do {r:not} transfer for amniotomy alone; no progress 2 hours after amniotomy: transfer for obstetric assessment and oxytocin. [NG235 1.8.46 to 1.8.49]',
            ], more: [
                {"h": "Do not diagnose delay from one number alone", "lines": ["Use parity, change in cervical dilation, contractions and station or position of the presenting part. A slowing of progress also matters in subsequent labours. Offer support, hydration and pain relief and discuss options. [NG235 1.8.41–1.8.44]", "When delay is confirmed with intact membranes, explain that amniotomy may shorten labour but can increase contraction strength and pain. [NG235 1.8.46]"]},
            ] },
            { k: 'step', chip: 'OXYTOCIN', sub: 'FIRST STAGE', lines: [
                '{c:Decide with the woman} - it brings forward the birth but does not change mode of birth or baby outcomes, and means continuous CTG; offer an epidural before starting. [NG235 1.8.52]',
                '{c:Warn about hyperstimulation} - reduce or stop if it occurs. [NG235]',
            ], more: [
                {"h": "Oxytocin stop and restart rules", "lines": ["Increase no more often than every 30 minutes to 3–4 contractions per 10 minutes. Reduce or stop above four per 10 minutes. If CTG is pathological, {r:stop immediately} and seek urgent obstetric or senior midwife review. [NG235 1.8.54–1.8.56]", "Consider a restart only after obstetric review, once the trace is no longer pathological and the woman agrees. Choose the dose using the full assessment and previous dose; monitor fluid balance. [NG235 1.8.53, 1.8.57]"]},
            ] },
            { k: 'step', chip: 'SECOND STAGE', sub: 'THE CLOCKS', lines: [
                '{c:Expect birth within 3 hours} of active second stage (nullip) or {b:2 hours} (multip); with epidural allow a passive stage up to 2 hours (nullip) or 1 hour (multip). [NG235 1.9.27 and 1.9.28]',
                '{c:Oxytocin in second stage:} increments no more often than every {b:30 minutes} to 3-4 contractions in 10 minutes. [NG235 1.9.32]',
                '{c:Warm perineal compress} once the presenting part distends the perineum; mediolateral episiotomy for instrumental birth or fetal concern. [NG235 1.9.13]',
            ], more: [
                {"h": "Confirm that augmentation is appropriate", "lines": ["Before considering oxytocin for confirmed second-stage delay, an obstetrician should assess in person: confirm fetal wellbeing, presentation and position, distinguish maternal from fetal heart rates and rule out obstruction. [NG235 1.9.31]", "Check that contractions are infrequent or ineffective. After initial assessment for delayed second stage, continue obstetric review every 15–30 minutes. [NG235 1.9.31, 1.9.33]"]},
            ] },
            { k: 'step', chip: 'THIRD STAGE', sub: 'ACTIVE WINS', lines: [
                '{c:Active management lowers} PPH over 500 ml (about 68 vs 188 per 1,000), over 1 litre (13 vs 29) and transfusion (13 vs 35). [NG235 1.10.6]',
                '{c:Uterotonics:} oxytocin {b:10 units IM} (5 units slow IV if she had oxytocin in labour) or oxytocin 5 units plus ergometrine 500 micrograms IM - better with PPH risk factors, more nausea (offer cyclizine), contraindicated in severe hypertension and pre-eclampsia; after caesarean: {b:carbetocin} slow IV. [NG235 1.10.9 to 1.10.13]',
                '{c:Cord:} never clamp before {b:1 minute} unless cord integrity is in doubt or the baby’s heart rate is below 60 beats per minute and not getting faster; switch physiological to active if haemorrhage or no placenta by 1 hour. [NG235 1.10.14 and 1.10.17]',
            ], more: [
                {"h": "Cord timing and traction are separate decisions", "lines": ["For active management clamp before five minutes to perform traction, unless the woman chooses later clamping. The heart-rate exception to waiting at least a minute is a rate below 60 that is not getting faster; concern about cord integrity is a separate exception. [NG235 1.10.14]", "In active management, use controlled cord traction after oxytocin and signs of placental separation. Record cord-clamping time in active and physiological management. [NG235 1.10.15, 1.10.16]"]},
            ] },
            { k: 'final', lines: ['Skin-to-skin and breastfeeding within the first hour; offer IM vitamin K (oral needs multiple doses if declined); drink to thirst - isotonic may beat water, and overconsumption causes hyponatraemia; bladder care every 4 hours. [NG235 1.8.17, 1.8.25, 1.11.11 and 1.11.12]'] },
        ],
        trap: '{r:Do not transfer a woman to obstetric-led care for amniotomy alone.} Transfer comes only if there is no progress 2 hours after the amniotomy. [NG235 1.8.47 and 1.8.49]',
        flags: [
            'Never leave a woman alone in established labour - one-to-one care in every setting. [NG235 1.4.5]',
            'Excessive fluid intake causes hyponatraemia, which crosses to the baby. [NG235 1.8.26]',
        ],
        walk: [
            { q: 'Established labour (from 4 cm)?', sub: 'Latent first stage up to 4 cm; one-to-one care in every setting. [NG235 1.8.1 and 1.4.5]', yes: 1, no: 8 },
            { q: 'Hourly risk assessment normal?', sub: 'Pulse, BP, temperature, bleeding, liquor, progress. [NG235]', yes: 2, no: 9 },
            { q: 'Progress under 2 cm in 4 hours?', sub: 'Suspected delay in the established first stage. [NG235 1.8.42]', yes: 3, no: 10 },
            { q: 'Re-examination 2 hours later: under 1 cm progress?', sub: 'Confirms diagnosed delay. [NG235 1.8.45]', yes: 4, no: 10 },
            { q: 'Membranes intact?', sub: 'Amniotomy shortens labour by about an hour. [NG235 1.8.46]', yes: 5, no: 6 },
            { end: 'Offer amniotomy without transfer; repeat VE 2 hours later. [NG235 1.8.46 to 1.8.48]', tone: 'blue' },
            { q: 'No progress 2 hours after amniotomy?', sub: 'The transfer trigger. [NG235 1.8.49]', yes: 7, no: 10 },
            { end: 'Transfer to obstetric-led care for obstetric assessment and oxytocin; offer an epidural first; continuous CTG. [NG235 1.8.49 and 1.8.52]', tone: 'amber' },
            { end: 'Support latent labour at home or chosen setting; breathing, massage, water. [NG235 1.6.3 and 1.6.10]', tone: 'green' },
            { end: 'Act on the trigger: senior review, transfer if thresholds crossed. [NG235]', tone: 'amber' },
            { q: 'Second stage reached?', sub: 'Expect birth within 3 hours active (nullip) or 2 hours (multip). [NG235 1.9.27 and 1.9.28]', yes: 11, no: 11 },
            { end: 'Active third stage: oxytocin 10 units IM (carbetocin after caesarean); cord not before 1 minute; skin-to-skin and vitamin K. [NG235 1.10.11, 1.10.14 and 1.11.12]', tone: 'green' },
        ],
        quiz: { q: 'A nulliparous woman in established labour has progressed 1 cm in 4 hours with intact membranes in a midwifery unit. Next step?', opts: ['Immediate transfer for oxytocin', 'Re-examine in 2 hours; if delay confirmed, offer amniotomy without transfer', 'Caesarean discussion now', 'Routine early amniotomy with oxytocin'], a: 1, why: 'Suspected delay means a repeat examination 2 hours later; diagnosed delay gets amniotomy (shortens labour about an hour), and transfer is only for no progress 2 hours after that. Never transfer for amniotomy alone. [NG235 1.8.45 to 1.8.49]', ref: 'NICE NG235' },
        pearls: [
            '{c:Delay:} under {b:2 cm in 4 hours}, recheck in 2 hours. [NG235 1.8.42 and 1.8.45]',
            '{c:Amniotomy:} shortens labour ~{b:1 hour}; no transfer for it alone. [NG235 1.8.46 and 1.8.47]',
            '{c:Third stage:} oxytocin {b:10 units IM}; carbetocin after caesarean. [NG235 1.10.11 and 1.10.13]',
            '{c:Cord:} not before {b:1 minute}. [NG235 1.10.14]',
        ],
    },
    {
        id: 74, title: 'Medical Conditions in Labour', sub: 'No carboprost in asthma; steroids get hydrocortisone; ITP: no FBS or ventouse', cat: 'Intrapartum and emergencies', code: 'NG121', checked: '10 Dec 2026',
        src: 'NICE NG121 (2019)', href: 'https://www.nice.org.uk/guidance/ng121',
        blocks: [
            { k: 'trigger', text: 'Women with existing medical conditions or obstetric complications need an individualised multidisciplinary plan from onset of labour to 24 hours after birth - and a set of condition-specific rules that the exams love.' },
            { k: 'step', chip: 'HEART', sub: 'THIRD STAGE AND FLUIDS', lines: [
                '{c:Modified WHO 1:} full range of options; {c:modified WHO 2:} advise active management; {c:modified WHO 3 or 4:} choose by lesion - oxytocin first line, misoprostol second. [NG121 1.3.42 to 1.3.44]',
                '{c:Avoid ergometrine} in aortopathy, preload-dependent lesions, pulmonary hypertension and coronary disease; {c:avoid carboprost} in aortopathy, low or fixed output and pulmonary hypertension. [NG121 1.3.44]',
                '{c:Mechanical valves:} switch warfarin to LMWH by 36+0; planned birth to minimise time off anticoagulation; restart therapeutic LMWH or UFH 4-6 hours after birth. [NG121]',
            ], more: [
                {"h": "Agree who owns the intrapartum plan", "lines": ["Have a named clinician lead the MDT plan with the woman. Review it during pregnancy and at admission, update it if the condition changes and share it with the GP, antenatal and intrapartum teams. [NG121 1.2.1]", "Select the MDT by clinical need, including obstetric anaesthesia and a clinician with expertise in the medical condition, and consider critical care or neonatal input where relevant. [NG121 1.2.2]"]},
            ] },
            { k: 'step', chip: 'ASTHMA', sub: 'THE RULE', lines: [
                '{c:Same pain relief as other women} - Entonox, opioids, epidural. [NG121]',
                '{c:Do not offer carboprost} (prostaglandin F2 alpha) - bronchospasm risk; prostaglandin E1 or E2 is fine for induction and E1 for PPH. [NG121 1.4.2 and 1.4.3]',
            ], more: [
                {"h": "Separate induction agents from PPH uterotonics", "lines": ["Consider prostaglandin E1 or E2 for induction. Do not substitute prostaglandin F2 alpha (carboprost) in someone with asthma, because of bronchospasm risk. [NG121 1.4.2, 1.4.3]", "The recommendation to offer the usual analgesia includes combined spinal–epidural analgesia as well as epidural, Entonox and intravenous or intramuscular opioids. [NG121 1.4.1]"]},
            ] },
            { k: 'step', chip: 'STEROIDS', sub: 'STRESS DOSES', lines: [
                '{c:Long-term oral steroids} (5 mg or more prednisolone equivalent daily for over 3 weeks) or adrenal insufficiency: continue oral steroids and add IV/IM hydrocortisone in established labour - consider at least {b:50 mg every 6 hours} until 6 hours after birth. [NG121 1.5.2]',
                '{c:Caesarean:} IV hydrocortisone at the start of anaesthesia and a further dose 6 hours after birth; {r:no} supplementation for inhaled or topical steroids; antenatal steroids for lung maturation change none of this. [NG121 1.5.1, 1.5.3 and 1.5.4]',
            ], more: [
                {"h": "Check what steroid cover she has already received", "lines": ["For caesarean in a woman who meets the criteria, continue her regular oral steroid. At induction of anaesthesia, account for whether hydrocortisone was already given in labour. [NG121 1.5.3]", "NICE examples are 50 mg IV at induction if hydrocortisone was given during labour, or 100 mg IV if it was not, with a further dose six hours after birth. [NG121 1.5.3]"]},
            ] },
            { k: 'step', chip: 'ITP', sub: 'PROTECT THE BABY', lines: [
                '{c:Plan as if the baby is at risk of bleeding} whatever her count; birth in an obstetric-led unit with a neonatal unit. [NG121 1.6.3]',
                '{c:Tell the neonatal team; no fetal blood sampling;} scalp electrodes with caution; {r:no ventouse}; mid-cavity or rotational forceps with caution; caesarean may not protect the baby; measure the cord platelet count. [NG121 1.6.5]',
                '{c:Gestational thrombocytopenia} (well, no pre-eclampsia or HELLP): assume normal baby bleeding risk. [NG121 1.6.6]',
            ], more: [
                {"h": "Plan maternal neuraxial care separately from fetal precautions", "lines": ["In known ITP, consider weekly maternal platelet checks from 36 weeks. If the count is below 50 × 10⁹/L, agree a plan with haematology and consider measures to raise the maternal count. [NG121 1.6.3]", "Check the count on admission for birth and use it with clinical history and anaesthetic expertise per table 2. A reassuring maternal count does not remove fetal bleeding precautions in known or suspected ITP. [NG121 1.6.4, 1.6.5 and table 2]"]},
            ] },
            { k: 'step', chip: 'SEPSIS', sub: 'IN LABOUR', lines: [
                '{c:Fever:} 38 or above once, or 37.5 on two readings an hour apart; paracetamol is not sepsis treatment and must not delay investigation. [NG121 1.11.5]',
                '{c:Multidisciplinary review} with senior obstetrician, anaesthetist and neonatologist; continuous CTG; {c:genital tract source:} {r:expedite the birth}. [NG121 1.13.10 and 1.13.17]',
                '{c:Fetal blood sampling may be falsely reassuring} - discuss need and results with a consultant, repeat only with caution. [NG121 1.13.19 to 1.13.21]',
            ], more: [
                {"h": "Document and revisit the sepsis plan", "lines": ["For suspected or confirmed intrapartum sepsis, agree a multidisciplinary plan with the woman, document it and review it regularly against the whole clinical picture and response to treatment. [NG121 1.13.7]", "Use the pregnancy-specific NICE suspected sepsis guideline for recognition. Interpret observations in the context of normal labour physiology, without dismissing deterioration. [NG121 section 1.13]"]},
            ] },
            { k: 'step', chip: 'BLEEDING', sub: 'INTRAPARTUM', lines: [
                '{c:Any blood loss other than a show:} transfer to obstetric-led care and explain what is happening; shock means immediate resuscitation. [NG121 1.14.1 and 1.14.3]',
                '{c:Think of the causes:} abruption, praevia, uterine rupture, vasa praevia - often none is found; vaginal examination only once praevia is excluded. [NG121 1.14.6]',
            ], more: [
                {"h": "Investigate while monitoring mother and baby", "lines": ["Check prior placental imaging and ask about pain and uterine surgery. Assess blood loss and vital signs, start continuous CTG and take FBC and blood group. Establish venous access even if she is stable. [NG121 1.14.5, 1.14.8]", "For large loss or maternal concern, add urgent IV fluids, crossmatch and experienced senior review. Consider the major haemorrhage protocol and expedited birth as clinically indicated. [NG121 1.14.9]"]},
            ] },
            { k: 'final', lines: ['After 42 weeks: offer continuous CTG after full discussion and respect refusal; no antenatal care: obstetric-led care with interpreter, full history, safeguarding enquiry, ultrasound and booking bloods including rapid HIV if high risk. [NG121 1.20.1]'] },
        ],
        trap: '{r:Carboprost is contraindicated in asthma (bronchospasm) but prostaglandin E1 and E2 are safe.} The PPH cart is not one-size-fits-all. [NG121 1.4.2 and 1.4.3]',
        flags: [
            'ITP: no fetal blood sampling and no ventouse. [NG121 1.6.5]',
            'Genital tract sepsis source in labour: expedite the birth. [NG121 1.13.10]',
        ],
        walk: [
            { q: 'Medical condition or obstetric complication in labour?', sub: 'Individualised multidisciplinary plan from onset to 24 hours after birth. [NG121]', yes: 1, no: 8 },
            { q: 'Heart disease?', sub: 'Modified WHO class steers third-stage and fluid management. [NG121 1.3.42 to 1.3.44]', yes: 2, no: 3 },
            { end: 'mWHO 2: active third stage. mWHO 3-4: oxytocin first line, misoprostol second; avoid ergometrine and carboprost by lesion; watch fluid balance. [NG121 1.3.43 and 1.3.44]', tone: 'blue' },
            { q: 'Asthma or long-term steroids?', sub: 'Both change the drug rules. [NG121 1.4.2 and 1.5.2]', yes: 4, no: 5 },
            { end: 'Asthma: no carboprost - E1/E2 prostaglandins fine. Steroids: continue oral plus hydrocortisone 50 mg 6-hourly in labour; none for inhaled steroids. [NG121 1.4.2, 1.5.2 and 1.5.4]', tone: 'blue' },
            { q: 'ITP or gestational thrombocytopenia?', sub: 'Plan as if the baby is at risk of bleeding in ITP. [NG121 1.6.3]', yes: 6, no: 7 },
            { end: 'ITP: tell the neonatal team, no fetal blood sampling, no ventouse, forceps with caution, cord platelet count; gestational thrombocytopenia: normal baby risk. [NG121 1.6.5 and 1.6.6]', tone: 'red' },
            { q: 'Fever, sepsis signs, or bleeding?', sub: 'Fever: 38 once or 37.5 twice an hour apart. [NG121 1.11.5]', yes: 9, no: 8 },
            { end: 'Routine intrapartum care per NG235 with the individualised plan. [NG121]', tone: 'green' },
            { end: 'Sepsis: multidisciplinary review, continuous CTG, expedite birth if genital source. Bleeding beyond a show: transfer to obstetric-led care. [NG121 1.13.10, 1.13.17 and 1.14.3]', tone: 'red' },
        ],
        quiz: { q: 'A woman with asthma has an atonic PPH unresponsive to oxytocin. Which uterotonic do you avoid?', opts: ['Misoprostol', 'Carboprost', 'Ergometrine', 'Oxytocin infusion'], a: 1, why: 'Carboprost (prostaglandin F2 alpha) is not offered to women with asthma because of the risk of bronchospasm; prostaglandin E1 (misoprostol) can be used. [NG121 1.4.2]', ref: 'NICE NG121' },
        pearls: [
            '{c:Asthma:} {r:no} carboprost. [NG121 1.4.2]',
            '{c:Steroids:} hydrocortisone {b:50 mg 6-hourly} in labour. [NG121 1.5.2]',
            '{c:ITP:} no FBS, {r:no ventouse}, cord platelet count. [NG121 1.6.5]',
            '{c:Heart:} oxytocin first line, avoid ergometrine by lesion. [NG121 1.3.44]',
        ],
    },
    {
        id: 75, title: 'Gynae Cancer Referral', sub: 'PMB at 55+ refers; CA125 from 40 with age thresholds; RMI 250 to the MDT', cat: 'Screening and oncology', code: 'NG12', checked: '10 Dec 2026',
        src: 'NICE NG12 + CG122', href: 'https://www.nice.org.uk/guidance/ng12',
        blocks: [
            { k: 'trigger', text: 'The gynaecological cancer referral rules: ascites or a pelvic mass refers directly, persistent symptoms get CA125 from age 40 with age-banded thresholds, post-menopausal bleeding at 55 or over refers, and RMI I of 250 or more goes to the specialist MDT.' },
            { k: 'step', chip: 'OVARY', sub: 'REFER AND TEST', lines: [
                '{c:Refer on the suspected cancer pathway} if examination finds {b:ascites and/or a pelvic or abdominal mass} not obviously fibroids. [NG12 1.5.1]',
                '{c:Test in primary care} for persistent or frequent symptoms (more than 12 times a month): persistent distension, early satiety or appetite loss, pelvic or abdominal pain, urinary urgency or frequency - especially at 50 or over. [NG12 1.5.2]',
                '{c:Test anyone 50 or over} with IBS-type symptoms in the last 12 months - IBS rarely presents first at this age. [NG12 1.5.5]',
            ], more: [
                {"h": "Symptoms beyond the classic first four", "lines": ["Consider primary-care testing with unexplained weight loss, fatigue or change in bowel habit as well as the classic persistent symptoms. [NG12 1.5.2, 1.5.3]", "If cancer is not suspected at this stage, advise return if symptoms become more frequent or persistent. An unexplained mass or ascites on examination follows the suspected cancer referral pathway, not a test-first sequence. [NG12 1.5.1, 1.5.4]"]},
            ] },
            { k: 'step', chip: 'CA125', sub: 'AGE-BANDED', lines: [
                '{c:39 or under:} do {r:not} use CA125 alone - consider an urgent direct access ultrasound instead. [NG12 1.5.6]',
                '{c:40 or over:} measure CA125 in primary care, then urgent ultrasound at the age threshold: 40-49: {b:35}; 50-59: {b:31}; 60-69: {b:24}; 70-79: {b:25}; 80+: {b:31} IU/ml. [NG12 1.5.8 and 1.5.9]',
                '{c:Ultrasound suggests cancer:} suspected cancer pathway referral; below threshold or normal scan: look for other causes and safety-net. [NG12 1.5.10 and 1.5.11]',
            ], more: [
                {"h": "What a CA125 below threshold means", "lines": ["Age-based CA125 thresholds at {b:40 years and over} trigger urgent direct access ultrasound; they do not define a normal result or exclude cancer. In those aged 39 or under with persistent symptoms, consider ultrasound instead of relying on CA125 alone. [NG12 1.5.6, 1.5.8–1.5.9 and 2026 rationale]", "If CA125 is below its age threshold, or ultrasound is normal despite CA125 at or above threshold, investigate other explanations. If none is identified, advise return if symptoms persist or become more frequent. [NG12 1.5.11]"]},
            ] },
            { k: 'step', chip: 'RMI', sub: 'IN SECONDARY CARE', lines: [
                '{c:RMI I = U x M x CA125;} ultrasound score (multilocular, solid areas, metastases, ascites, bilateral), menopausal status 1 or 3. Refer every woman with RMI I of {b:250 or more} to the specialist MDT. [CG122 1.2.2.1]',
                '{c:Under 40 with suspected ovarian cancer:} add AFP and beta-hCG to find non-epithelial tumours. [CG122 1.2.1.2]',
                '{c:Ultrasound first, then CT} pelvis and abdomen for extent; {r:no} routine MRI; tissue diagnosis before chemotherapy in all but exceptional cases. [CG122 1.2.3.1 to 1.2.4.1]',
            ], more: [
                {"h": "Imaging and tissue diagnosis in secondary care", "lines": ["If ultrasound, CA125 and clinical status suggest cancer, CT the abdomen and pelvis to define disease extent; include the thorax if clinically indicated. Do not routinely use MRI. [CG122 1.2.3.2, 1.2.3.3]", "If chemotherapy is planned before surgery, obtain histology where feasible. Prefer percutaneous image-guided biopsy; consider laparoscopic biopsy if not feasible or inadequate. Use cytology when histology is inappropriate. [CG122 1.2.4.1–1.2.4.3]"]},
            ] },
            { k: 'step', chip: 'ENDOMETRIUM', sub: 'PMB RULES', lines: [
                '{c:55 or over with unexplained PMB} not attributable to HRT: suspected cancer pathway referral. [NG12 1.5.12]',
                '{c:Under 55 with unexplained PMB:} {b:consider} a suspected cancer pathway referral. [NG12 1.5.14]',
                '{c:55 or over with unexplained discharge} (first presentation, thrombocytosis or haematuria): consider urgent direct access ultrasound. [NG12 1.5.13]',
            ], more: [
                {"h": "Do not conflate unexplained PMB and bleeding on HRT", "lines": ["The age-based unexplained postmenopausal bleeding referral recommendations apply to bleeding that cannot be attributed to HRT. For unscheduled bleeding on HRT, NICE points to the British Menopause Society guidance and notes limited evidence. [NG12 1.5.12, 1.5.14, 1.5.15]", "At age 55 or over, also consider urgent direct access ultrasound for visible haematuria with low haemoglobin, thrombocytosis or raised glucose. [NG12 1.5.13]"]},
            ] },
            { k: 'step', chip: 'CERVIX', sub: 'VULVA AND VAGINA', lines: [
                '{c:Cervix looks like cancer on examination:} consider a suspected cancer pathway referral. [NG12 1.5.16]',
                '{c:Vulva:} consider referral for an unexplained vulval lump, ulceration or bleeding; {c:vagina:} an unexplained palpable mass at or in the entrance. [NG12 1.5.17 and 1.5.18]',
            ], more: [
                {"h": "Keep the examination finding specific", "lines": ["Use the suspected cancer pathway based on a cervix that looks consistent with cancer on examination. For suspected vulval cancer, the triggers are an unexplained lump, ulceration or bleeding. [NG12 1.5.16, 1.5.17]", "An unexplained palpable mass in the vagina or at its entrance warrants consideration of the suspected vaginal cancer referral pathway. [NG12 1.5.18]"]},
            ] },
            { k: 'step', chip: 'SYSTEM', sub: 'HOW TO REFER', lines: [
                '{c:Refer within 1 working day} of the decision, with all relevant information; if unsure whether to refer, discuss with a specialist first. [NG12 1.16.2 and 1.16.8]',
                '{c:Tell the person} they are being referred to a cancer service and that most referred people do not have cancer; agree a review plan for persistent symptoms below threshold. [NG12 1.14.1 and 1.15.2]',
            ], more: [
                {"h": "Own the results and safety-net explicitly", "lines": ["The clinician ordering the investigation should review and act on the result or explicitly hand that responsibility over. [NG12 1.15.1]", "If below the threshold for referral or tests, agree a review interval or specify when to come back, such as new, persistent, recurrent or worsening symptoms. Explain what to look out for and consider written advice. [NG12 1.14.6, 1.15.2]"]},
            ] },
            { k: 'final', lines: ['Suspected stage 1 ovarian cancer: optimal staging is midline laparotomy with TAH, BSO, omentectomy and peritoneal biopsies - never systematic retroperitoneal lymphadenectomy as standard; high-risk stage 1 gets 6 cycles of carboplatin. [CG122]'] },
        ],
        trap: '{r:Under 40, CA125 alone cannot rule ovarian cancer in or out} - the answer is an urgent ultrasound, and AFP plus beta-hCG in secondary care. [NG12 1.5.6 and CG122 1.2.1.2]',
        flags: [
            'New IBS-type symptoms at 50 or over: test for ovarian cancer. [NG12 1.5.5]',
            'RMI I of 250 or more: specialist MDT referral. [CG122 1.2.2.1]',
        ],
        walk: [
            { q: 'Woman with a possible gynaecological cancer presentation', sub: 'Start at the symptom or sign that brought her in', yes: 1, no: 9 },
            { q: 'Ascites and/or a pelvic or abdominal mass on examination?', sub: 'Not obviously uterine fibroids', yes: 2, no: 3 },
            { end: 'Refer on the suspected cancer pathway. [NG12 1.5.1]', tone: 'red' },
            { q: 'Persistent or frequent symptoms (more than 12 times a month)?', sub: 'Bloating, early satiety, pelvic pain, urinary frequency - especially at 50 or over', yes: 4, no: 5 },
            { end: 'Measure CA125 in primary care (from age 40), then urgent ultrasound at the age-banded threshold. [NG12 1.5.2, 1.5.8, 1.5.9]', tone: 'amber' },
            { q: 'Ultrasound or CA125 suggests ovarian cancer?', sub: 'RMI I combines ultrasound, menopausal status and CA125', yes: 6, no: 7 },
            { q: 'RMI I of 250 or more?', sub: 'Calculated in secondary care', yes: 8, no: 7 },
            { end: 'Safety-net: review for other causes, plan reassessment if symptoms persist. [NG12 1.5.11]', tone: 'green' },
            { end: 'Refer to the specialist MDT. [CG122 1.2.2.1]', tone: 'red' },
            { q: 'Post-menopausal bleeding, discharge or a visible lesion?', sub: 'PMB, persistent discharge, cervical, vulval or vaginal abnormality', yes: 10, no: 11 },
            { q: 'Unexplained PMB at 55 or over?', sub: 'Not attributable to HRT', yes: 12, no: 13 },
            { end: 'Reassure, treat the cause, and review if symptoms persist or change.', tone: 'green' },
            { end: 'Suspected cancer pathway referral. [NG12 1.5.12]', tone: 'red' },
            { q: 'PMB under 55, or discharge / visible cervical, vulval or vaginal lesion?', yes: 14, no: 11 },
            { end: 'Consider a suspected cancer pathway referral. [NG12 1.5.14, 1.5.16-1.5.18]', tone: 'amber' },
        ],
        quiz: { q: 'A 58-year-old reports 3 months of persistent bloating and early satiety, most days. Examination is normal. Next step?', opts: ['Reassure and review in 6 months', 'Measure CA125 in primary care and act on the age threshold', 'Refer straight to gastroenterology', 'CA125 only if the symptoms worsen'], a: 1, why: 'Persistent or frequent symptoms (more than 12 times a month), especially at 50 or over, mean primary-care testing: CA125 from age 40, with urgent ultrasound at the age-banded threshold (31 IU/ml at 50-59). [NG12 1.5.2, 1.5.8 and 1.5.9]', ref: 'NICE NG12' },
        pearls: [
            '{c:Ascites or mass:} refer. [NG12 1.5.1]',
            '{c:CA125 thresholds:} {b:35/31/24/25/31} by decade. [NG12 1.5.9]',
            '{c:PMB:} refer at {b:55+}, consider under 55. [NG12 1.5.12 and 1.5.14]',
            '{c:RMI I} of {b:250} or more: to the MDT. [CG122 1.2.2.1]',
        ],
    },
    {
        id: 76, title: 'Nutrition in Pregnancy', sub: 'Folic acid 400 micrograms, 5 mg if high risk; vitamin D 10 micrograms; solids from 6 months', cat: 'Antenatal', code: 'NG247', checked: '10 Dec 2026',
        src: 'NICE NG247 (2025)', href: 'https://www.nice.org.uk/guidance/ng247',
        blocks: [
            { k: 'trigger', text: 'Folic acid 400 micrograms daily before conception and through the first 12 weeks - 5 mg for the high-risk list - plus vitamin D 10 micrograms, and no solids before around 6 months.' },
            { k: 'step', chip: 'FOLIC ACID', sub: 'WHO GETS WHAT', lines: [
                '{c:400 micrograms daily} for anyone who may become pregnant, is planning or is in the first 12 weeks - ideally starting 3 months before trying, needed even with fortified food. [NG247 1.1.4]',
                '{c:5 mg daily} for increased risk: personal, partner or family history of neural tube defect or malformation, a previous affected pregnancy, type 1 or 2 diabetes, sickle cell or thalassaemia, or folate-affecting medicines (anti-epileptics, HIV drugs). [NG247 1.1.5]',
                '{c:BMI 25 or more, or pre-eclampsia risk:} {b:400 micrograms is enough} - no high dose for weight alone. [NG247 1.1.6 and 1.1.7]',
            ], more: [
                {"h": "Do not guess supplementation after bariatric surgery", "lines": ["If planning pregnancy or pregnant after bariatric surgery, seek individualised folic acid and micronutrient advice from the bariatric surgery unit. [NG247 1.1.8]", "If recommended folic acid is not being taken, ask what is getting in the way and offer tailored information and follow-up reminders. [NG247 1.1.9]"]},
            ] },
            { k: 'step', chip: 'VITAMIN D', sub: 'AND WHAT TO AVOID', lines: [
                '{c:10 micrograms (400 IU) daily} in pregnancy and breastfeeding from October to March, and all year if higher risk (darker skin or little sun exposure); free vitamin D for those at higher risk. [NG247 1.1.12 and 1.1.14]',
                '{c:Avoid cod liver oil and vitamin A (retinol) supplements} in pregnancy; restricted diets (vegan, gluten-free) may need B12. [NG247]',
            ], more: [
                {"h": "Repeat supplement conversations at accessible contacts", "lines": ["Revisit vitamins at antenatal and postnatal checks, vaccinations, specialty clinics or pharmacy contacts rather than treating booking as the only opportunity. [NG247 1.1.10]", "The higher-risk free vitamin D recommendation includes people with darker skin or little or no sun exposure; check relevant local eligibility and supply. [NG247 1.1.14]"]},
            ] },
            { k: 'step', chip: 'EATING', sub: 'AND WEIGHT', lines: [
                '{c:Independent, non-commercial, evidence-based advice} - no need to eat for two; tailor to culture and affordability and signpost Healthy Start. [NG247 1.2.1]',
                '{c:Measure height, weight and BMI} at the first face-to-face appointment and explain why; discuss activity per UK CMO guidance and reduce long sitting. [NG247 1.2.7]',
            ], more: [
                {"h": "When repeat weighing or referral helps", "lines": ["Do not routinely weigh throughout pregnancy without a clinical reason, such as gestational diabetes, hyperemesis or thromboprophylaxis. [NG247 1.2.13]", "At booking BMI of 40 kg/m² or above, discuss referral for tailored support from a specialist obesity service or practitioner. [NG247 1.2.10]"]},
            ] },
            { k: 'step', chip: 'BABY', sub: 'VITAMINS AND WEIGHING', lines: [
                '{c:Birth to 6 months:} give vitamin D to breastfed babies. If taking at least 500 ml/day of formula, no supplement is needed because it is fortified. [NG247 Table 1]',
                '{c:6 to 12 months:} vitamins A, C and D unless taking at least 500 ml/day of formula. From 1 to 4 years give A, C and D including 10 micrograms/day of vitamin D. For infants who need supplemental vitamin D, the daily dose is 8.5–10 micrograms. [NG247 Table 1]',
                '{c:Weigh} at birth and in the first week (act if over 10% of birth weight lost), then at 8, 12 and 16 weeks and 1 year; use digital scales, not spring scales. [NG247]',
            ], more: [
                {"h": "Check age and formula amount before advising vitamins", "lines": ["Use the vitamin table rather than carrying the newborn recommendation forward unchanged. At 6–12 months, advise A, C and D for breastfed babies; formula-fed babies taking at least 500 mL daily do not need these supplements. [NG247 1.1.13 table 1]", "At 1–4 years, advise A, C and D regardless of previous feeding type; the vitamin D dose in the table is 10 micrograms daily. [NG247 1.1.13 table 1]"]},
            ] },
            { k: 'step', chip: 'SOLIDS', sub: 'FROM 6 MONTHS', lines: [
                '{c:Introduce solids from around 6 months} alongside milk feeds; remind parents at 2, 3 and 4 months not to start earlier; information session at 4-5 months. [NG247 1.5.3 to 1.5.5]',
                '{c:Variety of flavours and textures} (not all sweet), home-prepared without added sugar or salt, responsive feeding, cup introduction, choking safety, and early allergenic foods (egg, peanut) in small age-appropriate amounts. [NG247]',
            ], more: [
                {"h": "Give practical and culturally relevant complementary feeding advice", "lines": ["Explain that milk feeding continues alongside solids. Build frequency and variety over time, offer cups or beakers and explain the difference between gagging and choking. Do not leave babies alone while they eat or drink. [NG247 1.5.6 box 1]", "Discuss signs of an allergic reaction and what to do if they occur when introducing potentially allergenic foods in age-appropriate forms. [NG247 1.5.6 box 1]"]},
            ] },
            { k: 'step', chip: 'FEEDING', sub: 'SUPPORT', lines: [
                '{c:Encourage exclusive breastfeeding to around 6 months,} continuing alongside solids through the first year and valued to 2 years or beyond; ask sensitively at every contact. [NG247]',
                '{c:Returning to work:} breastfeeding need not stop - plan expressing facilities, breaks and flexible working with the employer. [NG247]',
                '{c:Formula:} independent, non-commercial advice only; professionals must not advertise or promote formula; support informed decisions and safe preparation. [NG247]',
            ], more: [
                {"h": "Support supply and safe medicine use", "lines": ["When a parent is combination feeding, ask whether they would like to re-establish exclusive breastfeeding and give practical advice on maintaining breast milk supply. [NG247 1.3.3, 1.3.4]", "Use a specialist breastfeeding medicines reference where appropriate. Additional support by phone, text or peers can supplement, but not replace, face-to-face discussions. [NG247 1.3.6, 1.3.9]"]},
            ] },
            { k: 'final', lines: ['Healthy Start vitamins contain 400 micrograms of folic acid plus vitamins C and D - use them for eligible families. [NG247]'] },
        ],
        trap: '{r:BMI 25 or more does not mean high-dose folic acid.} 400 micrograms is enough unless a listed risk factor applies. [NG247 1.1.6]',
        flags: [
            '5 mg folic acid: diabetes, anti-epileptics, previous NTD, family history, sickle cell or thalassaemia. [NG247 1.1.5]',
            'No solids before around 6 months. [NG247 1.5.3]',
        ],
        walk: [
            { q: 'Woman planning pregnancy, pregnant or breastfeeding', sub: 'Nutrition questions start at preconception', yes: 1, no: 6 },
            { q: 'Planning or in the first 12 weeks of pregnancy?', sub: 'Folic acid applies to anyone who may become pregnant', yes: 2, no: 5 },
            { q: 'On the high-dose risk list?', sub: 'NTD history, diabetes, anti-epileptics or HIV drugs, sickle cell or thalassaemia', yes: 3, no: 4 },
            { end: 'Folic acid 5 mg daily. [NG247 1.1.5]', tone: 'red' },
            { end: 'Folic acid 400 micrograms daily - BMI 25 or more needs no extra. [NG247 1.1.4, 1.1.6]', tone: 'green' },
            { end: 'No folic acid dose change after the first 12 weeks; continue healthy-eating advice. [NG247]', tone: 'green' },
            { q: 'Pregnant or breastfeeding now?', sub: 'Vitamin D and supplement safety', yes: 7, no: 10 },
            { q: 'October to March, or higher risk all year?', sub: 'Darker skin or little sun exposure', yes: 8, no: 9 },
            { end: 'Vitamin D 10 micrograms (400 IU) daily all year; free supply if eligible. [NG247 1.1.12, 1.1.14]', tone: 'amber' },
            { end: 'Vitamin D 10 micrograms daily at least October to March. [NG247 1.1.12]', tone: 'amber' },
            { q: 'Baby under 6 months?', sub: 'Feeding and infant vitamins', yes: 11, no: 12 },
            { end: 'Support exclusive breastfeeding; give vitamin D to breastfed babies - not if taking 500 ml or more of formula a day. [NG247 1.1.14]', tone: 'blue' },
            { q: 'Baby around 6 months?', sub: 'Complementary feeding', yes: 13, no: 14 },
            { end: 'Introduce solids alongside milk feeds - varied textures, no added sugar or salt, early egg and peanut. [NG247 1.5.3-1.5.5]', tone: 'teal' },
            { end: 'Not yet: no solids before around 6 months. [NG247 1.5.3]', tone: 'amber' },
        ],
        quiz: { q: 'A woman with BMI 32 is planning pregnancy and asks if she needs 5 mg folic acid. What do you advise?', opts: ['Yes - obesity alone is an indication', 'No - 400 micrograms daily is enough unless another risk factor applies', 'Yes - but only from 12 weeks', 'No folic acid needed at all'], a: 1, why: 'NICE explicitly reassures that anyone with BMI 25 or more needs only 400 micrograms daily before conception and through the first 12 weeks, unless a listed risk factor (diabetes, anti-epileptics, NTD history) applies. [NG247 1.1.6]', ref: 'NICE NG247' },
        pearls: [
            '{c:Folic acid:} {b:400 micrograms}; 5 mg only for the risk list. [NG247 1.1.4 and 1.1.5]',
            '{c:Vitamin D:} {b:10 micrograms} daily, Oct-Mar minimum. [NG247 1.1.12]',
            '{c:Avoid:} cod liver oil and vitamin A supplements. [NG247]',
            '{c:Solids:} from around {b:6 months}. [NG247 1.5.3]',
        ],
    },
    {
        id: 77, title: 'FGM and its Management', sub: 'Ask at booking; know the child safeguarding and police reporting rules; never re-infibulate', cat: 'Antenatal', code: 'GTG 53', checked: '10 Dec 2026',
        src: 'RCOG Green-top 53', href: 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/female-genital-mutilation-and-its-management-green-top-guideline-no-53/',
        blocks: [
            { k: 'trigger', text: 'Female genital mutilation: any injury to the female genital organs for non-medical reasons. Ask every woman at booking, whatever her country of origin - and know the difference between recording (always) and reporting (sometimes mandatory).' },
            { k: 'step', chip: 'ASK', sub: 'AND CLASSIFY', lines: [
                '{c:Ask about FGM in all women at booking} and in gynaecology ask all women from communities that traditionally practise it. [GTG 53, P]',
                '{c:WHO types:} 1 clitoridectomy; 2 excision; 3 infibulation; 4 all other harmful procedures, including genital piercings.',
                '{c:Use a professional interpreter} - never a family member - and explain UK law at the first consultation, documented. [GTG 53, P and D]',
            ], more: [
                {"h": "ASK SENSITIVELY AND PRIVATELY", "lines": ["Use a professional interpreter where needed. Explain why you ask, obtain consent before examination and make space for the patient to speak without family members. [RCOG GTG 53]", "Use the patient's preferred terms, avoid repeated examinations and document relevant findings and the agreed next steps. [RCOG GTG 53]"]},
            ] },
            { k: 'step', chip: 'LAW', sub: 'REPORT VS RECORD', lines: [
                '{c:England and Wales:} a regulated professional must report to police when a girl under 18 directly discloses FGM or signs are observed in professional work. Act promptly; one month is the exceptional maximum. Third-party disclosure follows safeguarding procedures, not this automatic duty. [Home Office]',
                '{c:Suspected FGM or a girl at risk:} refer to social services or police; every child with FGM or suspected FGM goes through safeguarding. [GTG 53, D and P]',
                '{c:Adults:} no duty to report a non-pregnant adult unless a related child is at risk; in pregnancy, make an individual safeguarding risk assessment and report only if the unborn or a related child is at risk. [GTG 53, P]',
                '{c:Document FGM and its WHO type.} For NHS care in England, follow the FGM Enhanced Dataset submission standard. [GTG 53; NHS England DAPB2026]',
            ], more: [
                {"h": "DISTINGUISH REPORTING FROM THE SAFEGUARDING RESPONSE", "lines": ["In England and Wales, directly disclosed or professionally observed FGM in a girl under 18 triggers the relevant regulated professional's police reporting duty. Act promptly; one month is the exceptional upper limit. [Home Office]", "Third-party disclosure, suspicion or risk still requires safeguarding action under local procedures. The statutory police duty does not replace safeguarding referral or action to address an immediate threat. [Home Office]"]},
            ] },
            { k: 'step', chip: 'NEVER', sub: 'PROHIBITED ACTS', lines: [
                '{c:Re-infibulation is illegal} with no clinical justification - never done, and she must be told this before delivery. [GTG 53, D]',
                '{c:Clitoral reconstruction should not be offered:} unacceptable complication rates without conclusive benefit. [GTG 53, D]',
                '{c:Female genital cosmetic surgery} may be prohibited unless necessary for physical or mental health. [GTG 53, D]',
            ], more: [
                {"h": "EXPLAIN LEGAL LIMITS WITHOUT WITHHOLDING CARE", "lines": ["Do not re-infibulate. Explain this sensitively in advance and offer specialist care for symptoms, concerns and appropriate birth planning. [RCOG GTG 53]", "Explain confidentiality and its safeguarding limits. Record the discussion, decisions and referrals rather than assuming a conversation alone is enough. [RCOG GTG 53; Home Office]"]},
            ] },
            { k: 'step', chip: 'GYNAE', sub: 'ASSESS AND OFFER', lines: [
                '{c:Examine the vulva} to type the FGM, decide whether de-infibulation is indicated and look for other morbidity such as epidermoid inclusion cysts. [GTG 53, P]',
                '{c:Offer} psychological assessment and treatment, HIV, hepatitis B and C and sexual health screening, plus psychosexual, urogynaecology or fertility referral as needed. [GTG 53, P]',
                '{c:Type 3 can prevent vaginal examination} for smears and infection screens; de-infibulation may be needed before surgical management of miscarriage or termination. [GTG 53, C and P]',
            ], more: [
                {"h": "OFFER CARE FOR THE COMPLICATIONS THAT MATTER TO HER", "lines": ["Ask about urinary, menstrual and sexual symptoms, pain, distress and prior experiences of examination or childbirth. Tailor referral to the patient's goals. [RCOG GTG 53]", "Offer appropriate infection screening and psychosexual or psychological support. Avoid attributing all pelvic or sexual symptoms to FGM without assessment. [RCOG GTG 53]"]},
            ] },
            { k: 'step', chip: 'DE-INFIBULATION', sub: 'WHEN AND HOW', lines: [
                '{c:Counsel and offer before pregnancy} - ideally before first intercourse - to women likely to benefit; usually possible under local anaesthetic in an outpatient room. [GTG 53, P]',
                '{c:Technique:} infiltrate the scar with forceps behind it to protect underlying tissue, incise the midline anteriorly until the urethral meatus is visible, oversew edges with fine absorbable suture, paraffin gauze dressing. [GTG 53]',
                '{c:In pregnancy} it can be done antenatally, in the first stage of labour or at birth, or perioperatively after caesarean - by a trained or supervised clinician. [GTG 53, P]',
            ], more: [
                {"h": "PLAN DE-INFIBULATION WITH CONSENT AND FOLLOW-UP", "lines": ["Explain possible benefits, timing choices and expected changes to appearance or function. Arrange an appropriately trained clinician if the patient chooses treatment. [RCOG GTG 53]", "Agree anaesthesia, postoperative care and a route back to the specialist service. Record the plan in the maternity notes if relevant. [RCOG GTG 53]"]},
            ] },
            { k: 'step', chip: 'PREGNANCY', sub: 'AND LABOUR', lines: [
                '{c:Consultant-led care in general:} FGM raises prolonged labour, PPH, perineal trauma and caesarean risk; previous uncomplicated vaginal births may suit midwifery-led care. [GTG 53, P]',
                '{c:Offer hepatitis C screening} on top of routine booking bloods, offer psychological assessment, and agree and record a plan of care. [GTG 53, D and P]',
                '{c:If the introitus allows vaginal examination and the meatus is visible,} de-infibulation is unlikely to be needed. [GTG 53, P]',
                '{c:Labial tears are managed as in women without FGM;} no documented plan on arrival in labour: sensitively agree one. [GTG 53, D and P]',
            ], more: [
                {"h": "AGREE A WRITTEN BIRTH AND POSTNATAL PLAN", "lines": ["Assess whether the introitus permits necessary examinations or catheterisation and discuss likely care needs in labour. Make the plan available to the maternity team. [RCOG GTG 53]", "Agree postnatal review, psychological or specialist support and any safeguarding steps based on individual risk and local procedures. [RCOG GTG 53; Home Office]"]},
            ] },
            { k: 'final', lines: ['After birth: record maternal FGM in the Red Book; if a girl is born, notify the designated child protection midwife, who informs the GP and health visitor. [GTG 53, P]'] },
        ],
        trap: '{r:Pregnancy does not make reporting mandatory.} A pregnant woman with FGM gets an individual safeguarding risk assessment; report only if the unborn or a related child is at risk. In England and Wales the specific police duty concerns direct disclosure by a girl under 18 or signs observed in professional work; other cases use safeguarding pathways. [Home Office; GTG 53]',
        flags: [
            'England and Wales: direct disclosure by a girl under 18 or observed signs triggers police reporting; act promptly. [Home Office]',
            'Re-infibulation: never, and tell her before delivery. [GTG 53, D]',
        ],
        walk: [
            { q: 'Woman or girl with confirmed or suspected FGM', sub: 'First establish who she is and how certain the FGM is', yes: 1, no: 6 },
            { q: 'Under 18?', sub: 'England and Wales: direct disclosure by the girl or observed signs trigger the personal duty; third-party concerns follow safeguarding', yes: 2, no: 3 },
            { q: 'Confirmed, or suspected / at risk?', sub: 'The duty differs sharply', yes: 4, no: 5 },
            { end: 'Adult: document the WHO type. For NHS care in England, follow the FGM Enhanced Dataset standard. [GTG 53; NHS England DAPB2026]', tone: 'blue' },
            { end: 'If the statutory criteria are met in England or Wales, report to police promptly; otherwise follow the relevant local safeguarding pathway. [Home Office]', tone: 'red' },
            { end: 'Refer to social services or police; every child goes through safeguarding. [GTG 53, D and P]', tone: 'amber' },
            { q: 'Pregnant now?', sub: 'Reporting an adult is not automatic', yes: 7, no: 8 },
            { q: 'Unborn or a related child at risk on individual assessment?', sub: 'Use the FGM safeguarding risk assessment tool', yes: 9, no: 10 },
            { end: 'Non-pregnant adult: no report unless a related child is at risk; offer gynaecological assessment and support. [GTG 53, P]', tone: 'green' },
            { end: 'Report to social services or police, and plan consultant-led care. [GTG 53, P]', tone: 'red' },
            { q: 'Type 3 with a narrowed introitus?', sub: 'Meatus not visible or vaginal examination impossible', yes: 11, no: 12 },
            { end: 'Offer de-infibulation - ideally before pregnancy, local anaesthetic; never re-infibulate. [GTG 53, P and D]', tone: 'teal' },
            { end: 'De-infibulation unlikely to be needed; agree and record the plan of care. [GTG 53, P]', tone: 'green' },
        ],
        quiz: { q: 'At NHS booking in England, a 26-year-old pregnant woman discloses FGM in childhood. What is required?', opts: ['An immediate police report', 'Recording the FGM and completing the national dataset, plus an individual safeguarding risk assessment', 'Reporting to social services in every case', 'De-infibulation before 20 weeks'], a: 1, why: 'Document FGM and follow the NHS England Enhanced Dataset standard. Reporting an adult in pregnancy is not automatic: it follows an individual risk assessment and happens only if the unborn or a related child is at risk. [GTG 53, D and P]', ref: 'RCOG GTG 53' },
        pearls: [
            '{c:Ask:} every woman, at booking. [GTG 53, P]',
            '{c:England and Wales:} police report for direct disclosure by a girl under 18 or observed signs; follow safeguarding separately. [Home Office]',
            '{c:Adults:} record always, report only if a child is at risk. [GTG 53, D and P]',
            '{c:Re-infibulation:} {r:never}. [GTG 53, D]',
        ],
    },
    {
        id: 78, title: 'Contraception Over 40', sub: 'No method barred by age alone; stop CHC at 50; everything can stop at 55', cat: 'Contraception and urogynaecology', code: 'FSRH 2017', checked: '10 Dec 2026',
        src: 'FSRH guideline (amended 2025)', href: 'https://cosrh.org/Common/Uploaded%20files/documents/fsrh-guideline-contraception-for-women-aged-over-40-years.pdf',
        blocks: [
            { k: 'trigger', text: 'Fertility falls but does not vanish: about a 10-20% chance of pregnancy over a year at 40-44, and about 12% at 45-49. Effective contraception is needed until menopause - and in general everything can stop at 55.' },
            { k: 'step', chip: 'AGE RULES', sub: 'WHAT CHANGES WHEN', lines: [
                '{c:No method is contraindicated by age alone in the 40s;} weigh the age-related rise in cardiovascular disease, obesity and breast and gynaecological cancers into the choice. [FSRH 2017]',
                '{c:From 50:} stop combined hormonal contraception and switch to a safer method; encourage an alternative to DMPA because of bone health. Smokers stop CHC at 35. [FSRH 2017]',
                '{c:Emergency contraception} can still be offered to women over 40 who need contraception. [FSRH 2017]',
            ], more: [
                {"h": "REASSESS RISK RATHER THAN USING AGE ALONE", "lines": ["Review blood pressure, smoking, migraine, thrombotic history and breast cancer risk when deciding if CHC remains suitable. Consult current UKMEC. [FSRH over 40; UKMEC 2025]", "Declining fertility is not the same as no pregnancy risk. Discuss emergency contraception after unprotected sex if pregnancy is not wanted. [FSRH over 40]"]},
            ] },
            { k: 'step', chip: 'LONG-ACTING', sub: 'EXTENDED USE', lines: [
                '{c:Copper IUD with at least 300 mm² copper inserted at 40 or over:} can remain for 2 years after the final natural period if it occurs before 50, or 1 year if it occurs at 50 or over. [FSRH over 40]',
                '{c:52 mg LNG-IUD inserted at 45 or over:} contraception until age 55 - unless it is the progestogen for HRT endometrial protection, when it must be changed every 5 years. [FSRH 2017]',
                '{c:Implant and POP:} no higher VTE, stroke or MI risk and no shown effect on bone density; DMPA needs regular review over 40. [FSRH 2017]',
            ], more: [
                {"h": "RECORD DEVICE, DOSE AND INSERTION DATE", "lines": ["Distinguish a copper IUD from an LNG-IUD and identify its copper content or hormone dose. Age-based extended use does not apply to every device. [FSRH over 40]", "For a 52 mg LNG-IUD, document if it is for contraception, for HRT endometrial protection or both. The replacement date can differ by indication. [FSRH over 40]"]},
            ] },
            { k: 'step', chip: 'PILL CHOICE', sub: 'IF CHC IS USED', lines: [
                '{c:First line over 40:} a levonorgestrel or norethisterone pill with ethinylestradiol 30 micrograms or less - the lower VTE, cardiovascular and stroke risk profile. [FSRH 2017]',
                '{c:Benefits to mention:} less bleeding and pain, extended or continuous regimens for menstrual or menopausal symptoms, ovarian and endometrial cancer protection lasting decades after stopping, and possible bone-density maintenance perimenopause. [FSRH 2017]',
            ], more: [
                {"h": "CHECK CHC SUITABILITY FIRST", "lines": ["If CHC is appropriate under 50, discuss a lower-estrogen levonorgestrel or norethisterone option where suitable; do not assume a specific pill offsets a contraindication. [FSRH over 40; UKMEC 2025]", "Plan ahead for switching at 50 and explain how contraceptive cover will be maintained during the change. [FSRH over 40]"]},
            ] },
            { k: 'step', chip: 'MENOPAUSE', sub: 'DIAGNOSIS ON CONTRACEPTION', lines: [
                '{c:Menopause is a clinical diagnosis} after 1 year of amenorrhoea - most women need no hormone tests. [FSRH 2017]',
                '{c:Over 50 on progestogen-only contraception:} FSH can be used if needed. On CHC or HRT, hormone levels are suppressed and cannot guide when to stop. [FSRH 2017]',
                '{c:Contraception does not change the onset or length of menopausal symptoms} but may mask them. [FSRH 2017]',
            ], more: [
                {"h": "AMENORRHOEA ON HORMONES DOES NOT PROVE MENOPAUSE", "lines": ["Hormonal methods can alter bleeding. Do not use hormone levels on CHC or HRT to decide that contraception can stop. [FSRH over 40]", "Consider FSH only in appropriate people over 50 using progestogen-only contraception when an earlier stopping decision is needed. [FSRH over 40]"]},
            ] },
            { k: 'step', chip: 'HRT', sub: 'IS NOT CONTRACEPTION', lines: [
                '{c:Women on sequential HRT must not rely on it for contraception;} choose a separate contraceptive based on eligibility, including any current medicine-specific contraindications. [FSRH over 40; MHRA 2026]',
                '{c:POP, implant and DMPA are not licensed for endometrial protection} with oestrogen-only HRT - the 52 mg LNG-IUD is the one to use, changed every 5 years. [FSRH 2017]',
                '{c:Eligible women under 50} can use CHC instead of HRT for menopausal symptoms and bone density. [FSRH 2017]',
            ], more: [
                {"h": "MAKE TWO SEPARATE HRT DECISIONS", "lines": ["HRT does not provide contraception. If pregnancy prevention is still needed, agree a compatible, individually suitable contraceptive. [FSRH over 40]", "If a 52 mg LNG-IUD provides endometrial protection with estrogen HRT, use the five-year replacement rule regardless of any longer contraceptive duration. [FSRH over 40]"]},
            ] },
            { k: 'step', chip: 'STOPPING', sub: 'THE AGE 55 RULE', lines: [
                '{c:In general all women can stop contraception at 55:} spontaneous conception after that is exceptionally rare, even with bleeding; continue beyond 55 only after individual discussion. [FSRH 2017]',
                '{c:POP, implant and intrauterine contraception:} review individual eligibility and each device’s duration. Needing contraception until 55 does not extend every device to that age. [FSRH over 40; MHRA 2026]',
                '{c:Do not leave an intrauterine device in indefinitely} once it is no longer needed - it can become a focus of infection. [FSRH 2017]',
            ], more: [
                {"h": "PLAN WHEN TO STOP AND REMOVE", "lines": ["Before relying on age-based advice, confirm that the current device or method is still within its effective duration. In general contraception can stop at 55. [FSRH over 40]", "Arrange device removal when no longer needed, and assess new or unexplained bleeding rather than attributing it automatically to contraception. [FSRH over 40]"]},
            ] },
            { k: 'final', lines: ['Any significant change in bleeding needs gynaecological assessment, whether or not she is on contraception; discuss STIs and condoms even after contraception stops. [FSRH 2017]'] },
        ],
        trap: '{r:HRT is not contraception.} A woman on sequential HRT who still needs contraception must use a method alongside it - and POP, implant and DMPA cannot double as endometrial protection. [FSRH 2017]',
        flags: [
            'Stop CHC at 50 - and at 35 in smokers. [FSRH 2017]',
            'LNG-IUD used for HRT protection: change every 5 years, whatever the insertion age. [FSRH 2017]',
        ],
        walk: [
            { q: 'Woman over 40 asking about contraception', sub: 'Fertility is lower but real until menopause', yes: 1, no: 8 },
            { q: 'Under 50?', sub: 'The CHC and DMPA rules change at 50', yes: 2, no: 3 },
            { q: 'Wants combined hormonal contraception?', sub: 'Age alone does not bar any method in the 40s', yes: 4, no: 5 },
            { q: 'Still on CHC or DMPA?', sub: 'From 50 the balance shifts', yes: 6, no: 7 },
            { end: 'Offer CHC: levonorgestrel or norethisterone, ethinylestradiol 30 micrograms or less. Smokers stop at 35. [FSRH 2017]', tone: 'amber' },
            { end: 'Any method is acceptable by age alone - long-acting methods suit well. [FSRH 2017]', tone: 'green' },
            { end: 'Stop CHC at 50; encourage an alternative to DMPA for bone health. [FSRH 2017]', tone: 'red' },
            { end: 'Use an individually suitable method within its effective duration until contraception is no longer needed. Review any new contraindications. [FSRH over 40; MHRA 2026]', tone: 'green' },
            { q: 'Intrauterine device in place?', sub: 'Insertion age sets how long it can stay', yes: 9, no: 12 },
            { q: 'Copper IUD from 40+, or 52 mg LNG-IUD from 45+ and not for HRT?', sub: 'HRT protection needs a 5-yearly change', yes: 10, no: 11 },
            { end: 'Extended use: copper IUD until menopause; LNG-IUD for contraception until 55. [FSRH 2017]', tone: 'green' },
            { end: 'Standard durations apply; LNG-IUD used for HRT protection changes every 5 years. [FSRH 2017]', tone: 'amber' },
            { q: 'Reaching 55?', sub: 'The general stopping rule', yes: 13, no: 14 },
            { end: 'In general all contraception can stop at 55; remove intrauterine devices once no longer needed. [FSRH 2017]', tone: 'blue' },
            { end: 'Continue the chosen method; review DMPA regularly over 40. [FSRH 2017]', tone: 'green' },
        ],
        quiz: { q: 'A 47-year-old had a 52 mg LNG-IUD fitted at 46 for contraception. She is not on HRT. Until what age can it stay for contraception?', opts: ['50 - then it must be changed', '55 - extended use applies from insertion at 45 or over', '52 - 5 years from insertion', 'It must be changed at menopause'], a: 1, why: 'A 52 mg LNG-IUD inserted at 45 or over can be used for contraception until age 55. The 5-year change rule applies when it is the progestogen for HRT endometrial protection, which she is not using. [FSRH 2017]', ref: 'FSRH 2017' },
        pearls: [
            '{c:Fertility:} still {b:10-20%} a year at 40-44. [FSRH 2017]',
            '{c:CHC:} stop at {b:50}; LNG/norethisterone, EE 30 or less first line. [FSRH 2017]',
            '{c:LNG-IUD from 45:} contraception to {b:55}. [FSRH 2017]',
            '{c:Everything stops} at {b:55} in general. [FSRH 2017]',
        ],
    },
    {
        id: 79, title: 'Progestogen-only Injectables', sub: 'Every 13 weeks, up to 7 days late; review bone health every 2 years; switch at 50', cat: 'Contraception and urogynaecology', code: 'FSRH 2014', checked: '10 Dec 2026',
        src: 'FSRH guidance (amended 2023)', href: 'https://www.cosrh.org/Public/Public/Documents/fsrh-ceu-guidance-progestogen-only-injectables.aspx',
        blocks: [
            { k: 'trigger', text: 'DMPA intramuscular or subcutaneous: repeat every 13 weeks under FSRH guidance. NET-EN (Noristerat) is a different product with an 8-week licensed interval.' },
            { k: 'step', chip: 'TIMING', sub: 'THE 13-WEEK RULE', lines: [
                '{c:Repeat every 13 weeks} for IM or SC DMPA; a repeat up to {b:7 days late} (up to 14 weeks from the last injection) needs no extra precautions. [FSRH 2014]',
                '{c:An early repeat} can be given from 10 weeks for DMPA and from 6 weeks for NET-EN if necessary. [FSRH 2014]',
                '{c:Starting after days 1-5} of the cycle needs 7 days of extra precautions. [FSRH 2014]',
            ], more: [
                {"h": "VERIFY THE LAST INJECTION AND PRODUCT", "lines": ["Confirm the actual date and formulation before calculating a grace window. The 13-week schedule and 14-week late threshold discussed here apply to DMPA, not NET-EN. [FSRH injectables; Noristerat SmPC]", "If beyond the grace period, assess unprotected sex and pregnancy risk before giving the injection. Use method-specific emergency contraception, quick-start and testing advice. [FSRH injectables]"]},
            ] },
            { k: 'step', chip: 'GIVING IT', sub: 'SITE CHOICE', lines: [
                '{c:IM DMPA:} the gluteal muscle is preferred; the deltoid can be used. Deep gluteal fat can beat a standard needle - consider SC DMPA or deltoid IM. [FSRH 2014]',
                '{c:SC DMPA (Sayana Press):} inject into the abdomen or anterior thigh; more site reactions than IM. [FSRH 2014]',
            ], more: [
                {"h": "USE THE CORRECT ROUTE", "lines": ["Confirm the formulation is IM or SC and choose the corresponding product and site. Consider anatomy if a deep IM injection may be difficult. [FSRH injectables]", "If self-injection is chosen and supported, arrange training, sharps disposal, reminders and a plan for a missed dose. [FSRH injectables]"]},
            ] },
            { k: 'step', chip: 'BLEEDING', sub: 'WARN AND MANAGE', lines: [
                '{c:Always advise about bleeding changes:} amenorrhoea or lighter bleeding is common and may help menstrual problems; DMPA may reduce endometriosis pain. [FSRH 2014]',
                '{c:Unscheduled bleeding in an eligible woman:} a combined pill for 3 months, cyclic or continuous (outside licence), or mefenamic acid 500 mg up to three times daily for 5 days. [FSRH 2014]',
            ], more: [
                {"h": "CHECK UNEXPECTED BLEEDING BEFORE TREATING IT", "lines": ["Discuss possible irregular bleeding and later amenorrhoea at the start. Assess new, persistent or concerning symptoms for pregnancy, infection or other pathology. [FSRH injectables]", "If considering short-term treatment, check eligibility for estrogen or an NSAID and explain that control may not persist after treatment stops. [FSRH injectables]"]},
            ] },
            { k: 'step', chip: 'BONE', sub: 'THE LONG GAME', lines: [
                '{c:A small bone density loss} usually recovers after stopping; under-18s can use it after alternatives are considered. [FSRH 2014]',
                '{c:Review every 2 years} in those continuing; {r:switch at 50} in general - continuation after 50 only after assessing benefits and risks. [FSRH 2014]',
                '{c:Weight:} DMPA is associated with gain, especially under 18 with BMI 30 or more; more than 5% in the first 6 months predicts continued gain. [FSRH 2014]',
            ], more: [
                {"h": "REVIEW BONE AND WEIGHT OVER TIME", "lines": ["Revisit whether DMPA remains the preferred method at planned reviews, especially when bone risks change or the patient reaches 50. [FSRH injectables; UKMEC 2025]", "Discuss meaningful change in weight without assuming everyone will gain. Offer alternatives if effects do not suit the patient. [FSRH injectables]"]},
            ] },
            { k: 'step', chip: 'SAFETY', sub: 'CANCER AND VASCULAR', lines: [
                '{c:No link to ovarian or endometrial cancer} - it may protect; a small rise in breast cancer risk with current or recent use, absolute risk very small; a weak cervical cancer association after 5 years that falls after stopping. [FSRH 2014]',
                '{c:Thrombosis:} UKMEC 2025 recognises a small increased VTE risk with DMPA compared with non-use. Review personal risk factors and current eligibility before repeating. [UKMEC 2025]',
                '{c:Meningioma:} do not use injectable medroxyprogesterone acetate with current or previous meningioma; stop if diagnosed and arrange alternative contraception. [MHRA Dec 2026]',
                '{c:Enzyme-inducing drugs do not reduce efficacy,} and no increased pregnancy risk at higher body weight, though data are limited at BMI 40 or more. [FSRH 2014]',
            ], more: [
                {"h": "CHECK CURRENT THROMBOSIS AND MENINGIOMA GUIDANCE", "lines": ["Assess thrombosis risk using current UKMEC rather than assuming all progestogen-only methods have the same profile. [UKMEC 2025]", "Do not use injectable medroxyprogesterone in someone with current or previous meningioma. If diagnosed during use, stop future doses and plan alternative contraception. [MHRA Dec 2026]"]},
            ] },
            { k: 'step', chip: 'STOPPING', sub: 'PLAN THE EXIT', lines: [
                '{c:If she does not want to conceive:} start another method before or at the next scheduled injection, even if amenorrhoeic. [FSRH 2014]',
                '{c:Fertility can be delayed up to 1 year} after stopping IM or SC DMPA - counsel this before starting. [FSRH 2014]',
                '{c:Condoms reduce STI risk} and should be recommended; a causal HIV link is not established but cannot be excluded. [FSRH 2014]',
            ], more: [
                {"h": "PLAN THE NEXT METHOD OR PREGNANCY", "lines": ["If switching, plan the timing so contraceptive protection continues without a gap, even if periods have stopped. [FSRH injectables]", "Discuss delayed return to fertility before the first dose for someone who may want pregnancy soon. Barrier methods are still relevant for STI prevention. [FSRH injectables]"]},
            ] },
            { k: 'final', lines: ['DMPA is an option in sickle cell disease and may reduce crisis pain. [FSRH 2014]'] },
        ],
        trap: '{r:Amenorrhoea on DMPA is not contraceptive cover forever.} If she stops and does not want pregnancy, another method starts before or at the next scheduled injection - amenorrhoea does not protect. [FSRH 2014]',
        flags: [
            'Repeat every 13 weeks; no more than 7 days late without extra precautions. [FSRH 2014]',
            'Review continuing users every 2 years; switch at 50. [FSRH 2014]',
        ],
        walk: [
            { q: 'Woman considering or using an injectable', sub: 'DMPA IM or SC, or NET-EN', yes: 1, no: 9 },
            { q: 'New start or repeat due?', sub: 'Timing rules differ', yes: 2, no: 3 },
            { end: 'Start on days 1-5 with no extra precautions; later starts need 7 days. Counsel on bleeding change, weight and up to 1 year delayed fertility return. [FSRH 2014]', tone: 'blue' },
            { q: 'How long since the last injection?', sub: 'Count from the injection, not the due date', yes: 4, no: 5 },
            { q: 'Up to 14 weeks (no more than 7 days late)?', sub: 'The grace window', yes: 6, no: 7 },
            { q: 'More than 14 weeks?', sub: 'Outside the grace window', yes: 8, no: 6 },
            { end: 'Give the repeat - every 13 weeks is the schedule. [FSRH 2014]', tone: 'green' },
            { end: 'Beyond 7 days late: assess pregnancy risk before reinjection and manage as a late start. [FSRH 2014]', tone: 'amber' },
            { end: 'Exclude pregnancy, restart with 7 days of extra precautions, and discuss whether another method suits better. [FSRH 2014]', tone: 'red' },
            { q: 'Continuing long term?', sub: 'Bone and age rules', yes: 10, no: 13 },
            { q: '2 years since the last review, or aged 50 reached?', sub: 'Both trigger a formal review', yes: 11, no: 12 },
            { end: 'Review benefits and risks; in general switch to another method at 50. [FSRH 2014]', tone: 'amber' },
            { end: 'Continue with the next 13-week injection. [FSRH 2014]', tone: 'green' },
            { q: 'Unscheduled bleeding and eligible for a combined pill?', sub: 'Management options', yes: 14, no: 15 },
            { end: 'Offer a combined pill for 3 months, cyclic or continuous (outside licence). [FSRH 2014]', tone: 'teal' },
            { end: 'Offer mefenamic acid 500 mg up to three times daily for 5 days. [FSRH 2014]', tone: 'teal' },
        ],
        quiz: { q: 'A woman on IM DMPA presents 14 weeks after her last injection (7 days late) wanting her repeat. What do you do?', opts: ['Give it - up to 7 days late needs no extra precautions', 'Refuse and restart as a new starter', 'Give it but add 7 days of condoms', 'Switch her to the implant'], a: 0, why: 'A repeat DMPA injection can be given up to 7 days late - up to 14 weeks from the last injection - without extra precautions. [FSRH 2014]', ref: 'FSRH 2014' },
        pearls: [
            '{c:Interval:} every {b:13 weeks}, up to {b:7 days} late. [FSRH 2014]',
            '{c:Failure:} {b:0.2%} perfect, about {b:6%} typical. [FSRH 2014]',
            '{c:Bone:} review every {b:2 years}, switch at {b:50}. [FSRH 2014]',
            '{c:Fertility return:} up to {b:1 year} delayed. [FSRH 2014]',
        ],
    },
    {
        id: 80, title: 'HIV in Pregnancy', sub: 'ART as soon as possible, everyone treated by week 24; under 50 vaginal birth, 400 or more caesarean; formula feeding is zero risk', cat: 'Infection', code: 'BHIVA 2025', checked: '10 Dec 2026',
        src: 'BHIVA pregnancy and postpartum guideline (2025)', href: 'https://bhiva.org/clinical-guideline/pregnancy-guidelines/',
        blocks: [
            { k: 'trigger', text: 'Every pregnant woman with HIV takes ART: start as soon as possible, everyone treated by {g:week 24} at the latest. The {g:36-week} viral load decides the mode of birth: under {b:50} supports vaginal birth, {b:400 or more} means caesarean. Exclusive formula feeding removes all postpartum transmission risk.' },
            { k: 'step', chip: 'PRECONCEPTION', sub: 'PLANNING PREGNANCY', lines: [
                '{c:Folic acid 400 micrograms} daily from before conception through 12 weeks unless a {b:5 mg} indication applies (for example NTD risk, diabetes, epilepsy or a folate antagonist such as co-trimoxazole). Obesity alone is not an indication; seek specialist advice after bariatric surgery. [BASHH/BHIVA 2026; NICE NG247]',
                '{c:Conceiving on an effective regimen:} continue it, with a few exceptions; cobicistat boosting switches to ritonavir. [BHIVA 8.1]',
            ] },
            { k: 'step', chip: 'NEW DIAGNOSIS', sub: 'START ART', lines: [
                '{c:Start ART as soon as possible;} in the first trimester when the viral load is over {b:100,000} or the CD4 count is under {b:200}. [BHIVA 8.4]',
                '{r:Everyone on ART by week 24 at the very latest.} [BHIVA 8.4]',
                '{c:First line:} dolutegravir plus emtricitabine/tenofovir DF (or tenofovir AF); abacavir/lamivudine only if HLA-B*5701 negative, HBV immune and 10-year cardiovascular risk under {b:10%}. [BHIVA 8.3.1]',
                '{c:Resistance test before starting} (include integrase), but do not delay a dolutegravir- or darunavir-based start for the result. [BHIVA 8.5]',
            ], more: [
                { h: 'Dosing in pregnancy', lines: ['Darunavir/ritonavir started in pregnancy: {b:600 mg/100 mg twice daily}. [BHIVA 8.2]', 'Raltegravir {b:400 mg twice daily}; a 1,200 mg once-daily regimen switches to twice daily once pregnant. [BHIVA 8.1 and 8.2]', '{r:Cobicistat must not be used as a booster in pregnancy} - switch to ritonavir. [BHIVA 8.1]', 'HIV-2: twice-daily dolutegravir or twice-daily darunavir/ritonavir with tenofovir DF/emtricitabine, with expert advice. [BHIVA 8.6]'] },
                { h: 'Alternatives', lines: ['Raltegravir 400 mg twice daily plus two NRTIs when liver dysfunction prevents dolutegravir. [BHIVA 8.3.1]', 'Rilpivirine-based only if the viral load is 100,000 or less and the CD4 count 200 or more, taken with food. [BHIVA 8.3.1]', 'Efavirenz is non-preferred but useful with tuberculosis treatment. [BHIVA 8.3.1]'] },
            ] },
            { k: 'step', chip: 'MONITOR', sub: 'VIRAL LOAD SCHEDULE', lines: [
                '{c:Conceived suppressed:} viral load every {g:2 months}, at {g:36 weeks} and at delivery; CD4 at baseline only, repeat if under {b:350}. [BHIVA 8.5]',
                '{c:Starting or switching in pregnancy:} viral load at {g:2 weeks}, then monthly until undetectable, then every {g:2 months}, at {g:36 weeks} and at delivery. [BHIVA 8.5]',
                '{c:LFTs at 2 to 4 weeks} after starting or switching, and at every antenatal visit. [BHIVA 8.5]',
                '{c:Still detectable:} review adherence and interactions, resistance test, optimise the regimen to include dolutegravir; at 36 weeks add weekly viral loads, consider four-drug intensification and directly observed therapy. [BHIVA 8.7.3]',
            ] },
            { k: 'step', chip: 'LATE OR IN LABOUR', sub: 'NOT ON ART', lines: [
                '{c:Presenting after 28 weeks not on ART:} start dolutegravir/emtricitabine/tenofovir DF immediately. [BHIVA 8.7.1]',
                '{c:In labour or ruptured membranes, untreated:} triple ART now (tenofovir DF/emtricitabine plus dolutegravir {b:50 mg}) plus fetal preload - extra tenofovir DF {b:245 mg} oral, nevirapine {b:200 mg} oral, and {r:intravenous zidovudine through labour}. [BHIVA 8.7.2]',
            ] },
            { k: 'route', title: 'MODE OF BIRTH: THE 36-WEEK VIRAL LOAD', lines: [
                '{c:Under 50:} planned vaginal birth supported, including VBAC; usual obstetric timing applies. [BHIVA 10.9 and 10.10]',
                '{c:50 to 399:} planned caesarean, individualised on the actual value, trajectory, time on treatment, adherence, obstetric factors and her views. [BHIVA 10.9]',
                '{c:400 or more:} caesarean section, from {g:38 weeks}. [BHIVA 10.9 and 10.10]',
                '{c:Birth plan} drafted before the third trimester and finalised by {g:36 weeks}. [BHIVA 10.9]',
            ], more: [
                { h: 'Intrapartum zidovudine', lines: ['Intravenous zidovudine through labour and birth when the viral load is {b:over 1,000} or unknown - start {g:4 hours} before a planned caesarean, stop at cord clamping. [BHIVA 10.11]', 'Can be considered when the viral load is 50 to 1,000. [BHIVA 10.11]'] },
                { h: 'What else is allowed under 50', lines: ['Midwifery-led care when there are no additional risk factors. [BHIVA 10.11]', 'Delayed cord clamping and water birth are supported. [BHIVA 10.11]', 'ECV at term can be offered. [BHIVA 10.4]', 'Invasive prenatal testing waits until she is suppressed; if it cannot wait, MDT discussion and regimen intensification. [BHIVA 10.2]'] },
            ] },
            { k: 'step', chip: 'RUPTURE OF MEMBRANES', sub: 'TERM AND PRETERM', lines: [
                '{c:Term SROM:} aim to deliver within {g:24 hours}. Under 50: immediate induction; 50 to 399: caesarean; {r:400 or more: urgent (category 2) caesarean}. [BHIVA 10.6]',
                '{c:PPROM:} viral load on admission; corticosteroids and erythromycin per national guidance; conservative management to 37 weeks only if over 10 weeks on ART and the two most recent viral loads are under 50, at least 4 weeks apart. [BHIVA 10.7]',
            ] },
            { k: 'step', chip: 'NEONATE', sub: 'PROPHYLAXIS AND TESTING', lines: [
                '{c:Low risk} (ART for 10 weeks or more, every viral load under 50 in the last 10 weeks, at least one in the last 6 weeks, good engagement): zidovudine alone for {g:2 weeks}. [BHIVA 11.1]',
                '{c:High risk:} nevirapine for {g:2 weeks} plus zidovudine and lamivudine for {g:4 weeks}, with the regimen agreed urgently with paediatric HIV. {r:Start all infant prophylaxis} as soon as possible and within {g:4 hours} of birth. [BHIVA 11.1]',
                '{c:Testing (low risk, formula fed):} PCR at birth, at {g:4 to 6 weeks} and at {g:10 to 12 weeks}; antibody at {g:24 months} to confirm seroreversion. [BHIVA 11.3]',
            ], more: [
                {"h": "AGREE THE INFANT PLAN BEFORE BIRTH", "lines": ["Review the timing of maternal ART and recent viral loads with the HIV and neonatal teams. Record postnatal prophylaxis and infant testing in the birth plan; start prophylaxis as soon as possible and no later than four hours after birth. [BHIVA 2025 11.1]", "If low-risk criteria are not met, urgently discuss combination prophylaxis with a paediatric HIV specialist. Do not wait for a pending result to start the indicated prophylaxis. [BHIVA 2025 11.1]"]},
            ] },
            { k: 'step', chip: 'FEEDING', sub: 'FORMULA OR SUPPORTED BREASTFEEDING', lines: [
                '{c:Exclusive formula feeding removes all postpartum transmission risk} - the recommended option. [BHIVA 12.3]',
                '{r:U=U does not apply to breastfeeding:} ART greatly reduces the risk, but it is not zero. [BHIVA 12.2]',
                '{c:Viral load under 50 with good adherence, and she chooses to breastfeed:} support her - exclusive breastfeeding, monthly maternal and infant viral load testing, stop by about {g:6 months}. [BHIVA 12.5]',
                '{c:Detectable viral load (50 or more) while breastfeeding:} stop immediately, urgent repeat testing for mother and infant, infant PEP. [BHIVA 12.6]',
                '{c:Not breastfeeding:} offer cabergoline to suppress lactation. [BHIVA 12.4]',
            ], more: [
                {"h": "IF BREASTFEEDING IS CHOSEN", "lines": ["Agree a written feeding and testing plan with the HIV and paediatric teams. Explain the residual transmission risk, including with a suppressed viral load, and arrange monthly maternal and infant monitoring. [BHIVA 2025 12.5]", "Give a direct contact and an agreed fallback feeding plan if a viral load is detectable, doses are missed or a breast or infant feeding problem occurs. Seek prompt specialist review. [BHIVA 2025 12.6]"]},
            ] },
            { k: 'final', lines: ['Lifelong ART for every mother after birth, with an HIV MDT appointment within 4 to 6 weeks covering mental health, adherence, infant feeding and contraception. [BHIVA 13.1 and 13.2]'] },
        ],
        trap: '{r:A viral load under 50 is not by itself an indication for caesarean.} Vaginal birth, and VBAC, are supported; caesarean is reserved for 400 or more, or 50 to 399 after individual review. [BHIVA 10.9]',
        flags: [
            'Detectable viral load at 36 weeks: weekly viral loads, optimise the regimen to include dolutegravir, consider four-drug intensification. [BHIVA 8.7.3]',
            'Viral load 400 or more at 36 weeks: caesarean; with term SROM at 400 or more: urgent (category 2) caesarean. [BHIVA 10.9 and 10.6]',
            'Detectable viral load (50 or more) while breastfeeding: stop immediately, urgent repeat testing, infant PEP. [BHIVA 12.6]',
        ],
        walk: [
            { q: 'On ART when she conceives?', sub: 'Known HIV on treatment, or a new diagnosis in pregnancy', yes: 1, no: 2 },
            { q: 'Virologically suppressed?', sub: 'Viral load under 50 copies/mL on the current regimen', yes: 3, no: 4 },
            { end: 'Start ART as soon as possible: dolutegravir plus emtricitabine/tenofovir DF; first trimester if the viral load is over 100,000 or CD4 under 200; everyone treated by week 24. [BHIVA 8.3.1 and 8.4]', tone: 'green' },
            { q: '36-week viral load under 50?', sub: 'Continue the regimen; the 36-week result decides the mode of birth. [BHIVA 8.1, 8.5 and 10.9]', yes: 5, no: 6 },
            { end: 'Adherence review and resistance test; optimise to include dolutegravir; weekly viral loads and consider four-drug intensification if still detectable at 36 weeks. [BHIVA 8.7.3]', tone: 'amber' },
            { end: 'Planned vaginal birth supported, VBAC included, with usual obstetric timing; intrapartum zidovudine not needed. [BHIVA 10.9, 10.10 and 10.11]', tone: 'green' },
            { q: 'Viral load 400 or more?', sub: 'The cut between individualised caesarean and recommended caesarean. [BHIVA 10.9]', yes: 7, no: 8 },
            { end: 'Caesarean from 38 weeks; intravenous zidovudine infusion if the viral load is over 1,000, started 4 hours before a planned caesarean. [BHIVA 10.9, 10.10 and 10.11]', tone: 'red' },
            { end: 'Planned caesarean, individualised: actual value, trajectory, time on treatment, adherence, obstetric factors and her views. [BHIVA 10.9]', tone: 'amber' },
        ],
        quiz: { q: 'A woman conceives on dolutegravir plus emtricitabine/tenofovir DF with an undetectable viral load, and her 36-week viral load is under 50 copies/mL. What do you recommend for the birth?', opts: ['Planned caesarean at 38 weeks', 'Support vaginal birth - usual obstetric indications apply', 'Induction at 37 weeks for every woman with HIV', 'Await the delivery viral load before deciding'], a: 1, why: 'With a 36-week viral load under 50 copies/mL, BHIVA supports planned vaginal birth, VBAC included, with usual obstetric timing; caesarean is for 400 or more, or 50 to 399 after individual review. [BHIVA 10.9 and 10.10]', ref: 'BHIVA 2025' },
        pearls: [
            '{c:Start:} ART as soon as possible; everyone treated by {b:week 24} at the latest. [BHIVA 8.4]',
            '{c:First line:} dolutegravir plus {b:emtricitabine/tenofovir DF}. [BHIVA 8.3.1]',
            '{c:Birth:} under {b:50} vaginal, {b:50 to 399} individualised caesarean, {b:400 or more} caesarean. [BHIVA 10.9]',
            '{c:Feeding:} formula is zero risk; breastfeeding supported only under {b:50} with monthly testing. [BHIVA 12.3 and 12.5]',
        ],
    },
];
var cats = ['Antenatal', 'Intrapartum and emergencies', 'Postpartum', 'Infection', 'Early pregnancy', 'Gynaecology', 'Contraception and urogynaecology', 'Screening and oncology'];
var catSection = {
    'Antenatal': 'Obstetrics', 'Intrapartum and emergencies': 'Obstetrics', 'Postpartum': 'Obstetrics', 'Infection': 'Obstetrics',
    'Early pregnancy': 'Gynaecology', 'Gynaecology': 'Gynaecology', 'Contraception and urogynaecology': 'Gynaecology', 'Screening and oncology': 'Gynaecology',
};
var sectionNames = ['Obstetrics', 'Gynaecology'];
