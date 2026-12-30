/* Part 1 mining batch 5: twenty original questions on endometrial hyperplasia, hirsutism and PCOS, episiotomy and perineal repair, ovarian cysts and torsion, and ectopic pregnancy (30 December 2026). */
(function(){
  if (typeof QUESTIONS === "undefined" || QUESTIONS.length <= 50) return;
  var batch = [
  {
    "t": "Pathology",
    "q": "A 58-year-old woman attends with postmenopausal bleeding. She is not on hormone replacement therapy, her BMI is 34, and transvaginal ultrasound shows a uniform endometrium of 9 mm. Pipelle biopsy reports endometrial hyperplasia without atypia. What is the most appropriate management?",
    "o": [
      "Insert a 52 mg levonorgestrel intrauterine system and repeat the endometrial biopsy in 3 to 6 months",
      "Proceed to total hysterectomy with bilateral salpingo-oophorectomy",
      "Repeat the transvaginal ultrasound and biopsy in 12 months without treatment",
      "Start continuous combined hormone replacement therapy to thin the endometrium",
      "Prescribe norethisterone 5 mg daily for 6 weeks and discharge her"
    ],
    "a": 0,
    "e": "Hyperplasia without atypia is treated with a levonorgestrel intrauterine system as first line, followed by histological proof of regression at 3 to 6 months. Option 2 would be correct if the biopsy had shown atypical hyperplasia, if she had failed to regress on treatment, or if she preferred surgery. Option 3 leaves a proliferative endometrium untreated for a year. Option 4 confuses cause with treatment: unopposed oestrogen in obesity is what drives the hyperplasia, and combined HRT is not a therapy for it. Option 5 uses too low a dose for too short a time to achieve regression.",
    "s": "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/management-of-endometrial-hyperplasia-green-top-guideline-no-67/",
    "k": "Hyperplasia without atypia: levonorgestrel intrauterine system first line, then repeat biopsy at 3 to 6 months to prove regression."
  },
  {
    "t": "Pathology",
    "q": "A 41-year-old woman with a BMI of 29 has a biopsy showing atypical endometrial hyperplasia. She has no children and wants to conceive in the next two years. What is the most appropriate management?",
    "o": [
      "Levonorgestrel intrauterine system with endometrial biopsy every 3 to 6 months, and conception only after regression is confirmed",
      "Total hysterectomy with bilateral salpingo-oophorectomy now",
      "Oral progestogen for 3 months, then stop and try to conceive straight away",
      "Hysteroscopic resection of the endometrium followed by immediate IVF",
      "Observation with annual ultrasound, because atypical hyperplasia usually regresses"
    ],
    "a": 0,
    "e": "Fertility-sparing treatment of atypical hyperplasia is possible with a levonorgestrel system and close histological surveillance, but only after full counselling about the risk of progression and of a synchronous cancer. Option 2 is the definitive treatment and would be correct if she had completed her family or declined conservative management. Option 3 omits the repeat biopsy that must confirm regression before conception. Option 4 is not an accepted treatment for atypical hyperplasia, and it still leaves her without proof of regression. Option 5 is wrong because atypical hyperplasia progresses to cancer in roughly a third of women over years, unlike hyperplasia without atypia.",
    "s": "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/management-of-endometrial-hyperplasia-green-top-guideline-no-67/",
    "k": "Atypical hyperplasia is premalignant: hysterectomy is definitive, and fertility-sparing treatment needs documented regression before conception."
  },
  {
    "t": "Pathology",
    "q": "In a woman with endometrial hyperplasia, which single feature best predicts progression to endometrial carcinoma?",
    "o": [
      "Nuclear atypia",
      "Gland crowding with a back-to-back pattern",
      "Mitotic activity in the glandular epithelium",
      "Stromal breakdown and haemorrhage",
      "Age over 50 years"
    ],
    "a": 0,
    "e": "Atypia is the discriminator in the current binary classification, and it separates a lesion that progresses in about a third of cases from one that progresses in only a few per cent. Option 2 describes the crowded architecture that used to be called complex hyperplasia; without atypia it carries a low risk. Option 3 is a feature of proliferation but does not define the risk group. Option 4 is a feature of shedding and bleeding, not of malignant potential. Option 5 raises the baseline risk of endometrial cancer in the population but does not classify the lesion itself.",
    "s": "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/management-of-endometrial-hyperplasia-green-top-guideline-no-67/",
    "k": "Atypia, not crowding, drives malignant potential in endometrial hyperplasia."
  },
  {
    "t": "Pathology",
    "q": "A 54-year-old woman taking tamoxifen after breast cancer has vaginal bleeding. Transvaginal ultrasound shows an endometrium of 12 mm with no focal lesion, and her last cervical screening was normal. What is the most appropriate next step?",
    "o": [
      "Hysteroscopy with endometrial biopsy",
      "Stop tamoxifen and repeat the scan in 6 months",
      "Repeat the transvaginal ultrasound in 3 months",
      "Perform a Pipelle biopsy alone in the clinic",
      "Proceed to hysterectomy"
    ],
    "a": 0,
    "e": "Tamoxifen produces subepithelial stromal hypertrophy and cystic change that make endometrial thickness unreliable, so a symptomatic woman needs direct visualisation and tissue. Option 2 is not a decision for the gynaecologist to take unilaterally, because tamoxifen is preventing recurrence of her breast cancer. Option 3 delays diagnosis in a woman who is already bleeding. Option 4 can miss a polyp or a focal cancer that a blind sample never reaches, which is precisely the tamoxifen problem. Option 5 is surgery without a diagnosis.",
    "s": "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/management-of-endometrial-hyperplasia-green-top-guideline-no-67/",
    "k": "On tamoxifen, thickness alone is unreliable; bleeding needs hysteroscopy and biopsy."
  },
  {
    "t": "Reproductive Endocrinology",
    "q": "A 24-year-old woman has cycles every 45 to 60 days, a Ferriman-Gallwey score of 12, a normal total testosterone, and 14 follicles of 3 to 8 mm in each ovary on ultrasound. TSH and prolactin are normal. What is the most likely diagnosis?",
    "o": [
      "Polycystic ovary syndrome",
      "Idiopathic hirsutism",
      "Non-classical congenital adrenal hyperplasia",
      "An androgen-secreting ovarian tumour",
      "Hypothalamic amenorrhoea"
    ],
    "a": 0,
    "e": "She meets two of the three Rotterdam criteria, oligo-ovulation and polycystic ovarian morphology, which is enough for the diagnosis once other causes are excluded. Option 2 requires regular ovulatory cycles with hirsutism and no ovarian abnormality. Option 3 would need a raised 17-hydroxyprogesterone, and it does not cause polycystic morphology. Option 4 causes rapid virilisation with a markedly raised testosterone, not a two-year history with normal androgens. Option 5 causes amenorrhoea with low gonadotrophins and typically a low BMI, and the ovaries are quiet rather than polycystic.",
    "s": "https://www.eshre.eu/Guidelines-and-Legal/Guidelines/Polycystic-Ovary-Syndrome",
    "k": "PCOS is two of three Rotterdam criteria after excluding thyroid, prolactin and adrenal causes."
  },
  {
    "t": "Reproductive Endocrinology",
    "q": "A 29-year-old woman with PCOS and a BMI of 31 has been trying to conceive for 18 months. Her tubes are patent and her partner's semen analysis is normal. What is the first-line treatment for ovulation induction?",
    "o": [
      "Letrozole",
      "Clomiphene citrate",
      "Metformin alone",
      "Gonadotrophin injections",
      "Laparoscopic ovarian drilling"
    ],
    "a": 0,
    "e": "Letrozole is now first line for ovulation induction in PCOS and gives higher live birth rates than clomiphene. Option 2 is the second-line oral agent and would be first line only where letrozole is unavailable or not tolerated. Option 3 alone is not an ovulation-induction agent of first choice; it is an adjunct, most useful with insulin resistance. Option 4 is reserved for oral-agent failure because of the risk of multiple pregnancy and ovarian hyperstimulation. Option 5 is a surgical second-line option for clomiphene-resistant women.",
    "s": "https://www.nice.org.uk/guidance/ng156",
    "k": "Letrozole is first-line ovulation induction in PCOS; clomiphene is second."
  },
  {
    "t": "Reproductive Endocrinology",
    "q": "A 26-year-old woman with PCOS has troublesome facial hirsutism and a BMI of 29. She does not want to conceive. What is the most appropriate first-line drug treatment?",
    "o": [
      "A combined oral contraceptive containing levonorgestrel and ethinylestradiol",
      "Spironolactone alone",
      "Finasteride alone",
      "Metformin",
      "Topical eflornithine alone"
    ],
    "a": 0,
    "e": "A combined oral contraceptive is first line for hirsutism with menstrual irregularity: it suppresses ovarian androgen production and raises sex hormone binding globulin, lowering the free androgen index. Option 2 is an effective antiandrogen but is second line, and alone it is teratogenic in a woman who could conceive. Option 3 carries the same teratogenicity problem and is not first line. Option 4 helps insulin resistance and cycles but has little effect on hair. Option 5 slows facial hair growth and is an adjunct to androgen suppression and cosmetic treatment, not a substitute for it.",
    "s": "https://www.eshre.eu/Guidelines-and-Legal/Guidelines/Polycystic-Ovary-Syndrome",
    "k": "Combined oral contraceptive is first line for PCOS hirsutism; antiandrogens are second line and need contraception."
  },
  {
    "t": "Reproductive Endocrinology",
    "q": "A 31-year-old woman reports 6 months of rapidly worsening hirsutism with a deepening voice and clitoromegaly. Her total testosterone is 9 nmol/L and ultrasound shows a 4 cm solid right ovarian mass. What is the most appropriate next step?",
    "o": [
      "Refer to gynaecological oncology for assessment of an androgen-secreting tumour",
      "Start a combined oral contraceptive and review in 6 months",
      "Request a 17-hydroxyprogesterone level and treat as non-classical adrenal hyperplasia",
      "Reassure her that this is PCOS and offer cosmetic treatment",
      "Start metformin and a weight-loss programme"
    ],
    "a": 0,
    "e": "Rapid onset, virilisation and a markedly raised testosterone with a solid ovarian mass point to an androgen-secreting tumour, which needs oncology assessment and surgery. Option 2 would suppress the visible androgens while the tumour grows. Option 3 is the right test for hirsutism with an early onset and a negative pelvic scan, but it does not explain a 4 cm solid mass or virilisation. Option 4 ignores virilisation, which PCOS does not cause. Option 5 addresses insulin resistance, which is irrelevant to a virilising mass.",
    "s": "https://www.eshre.eu/Guidelines-and-Legal/Guidelines/Polycystic-Ovary-Syndrome",
    "k": "Virilisation with a very high testosterone and an adnexal mass means an androgen-secreting tumour, not PCOS."
  },
  {
    "t": "Anatomy",
    "q": "Which structure is deliberately preserved by a correctly performed mediolateral episiotomy?",
    "o": [
      "External anal sphincter",
      "Bulbospongiosus",
      "Superficial transverse perineal muscle",
      "Perineal body",
      "Posterior vaginal wall"
    ],
    "a": 0,
    "e": "The mediolateral cut is directed away from the midline at about 60 degrees precisely so that the anal sphincter complex is not divided. Options 2, 3, 4 and 5 are all incised in the course of the cut: bulbospongiosus and the superficial and deep transverse perineal muscles are divided, the perineal body is cut through, and the posterior vaginal wall is opened as the incision extends into the vagina. A midline episiotomy would put the sphincter at risk, which is the main argument against it.",
    "s": "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/third-and-fourth-degree-perineal-tears-management-green-top-guideline-no-29/",
    "k": "Mediolateral episiotomy at 60 degrees spares the anal sphincter; midline does not."
  },
  {
    "t": "Anatomy",
    "q": "After a forceps delivery, examination shows a tear involving about 60 per cent of the thickness of the external anal sphincter. The internal anal sphincter and the anal epithelium are intact. How is this tear classified?",
    "o": [
      "Third degree, 3b",
      "Third degree, 3a",
      "Third degree, 3c",
      "Fourth degree",
      "Second degree"
    ],
    "a": 0,
    "e": "A third degree tear with more than 50 per cent of the external sphincter torn is 3b. Option 2 would be correct if less than 50 per cent of the external sphincter were involved. Option 3 would be correct if the internal anal sphincter were also torn. Option 4 would require the anal epithelium to be breached as well. Option 5 would be correct if the perineal muscles alone were torn and the sphincter were intact.",
    "s": "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/third-and-fourth-degree-perineal-tears-management-green-top-guideline-no-29/",
    "k": "3a is under 50 per cent of the external sphincter, 3b over 50 per cent, 3c adds the internal sphincter, 4th adds the anal epithelium."
  },
  {
    "t": "Anatomy",
    "q": "Which suture technique for repairing a second degree perineal tear is associated with the least perineal pain?",
    "o": [
      "Continuous non-locking subcuticular suture with rapidly absorbable polyglactin",
      "Interrupted transcutaneous sutures with nylon",
      "Interrupted figure-of-eight sutures through skin and muscle",
      "Interrupted chromic catgut sutures with a separate skin layer",
      "Skin closure with staples over interrupted muscle sutures"
    ],
    "a": 0,
    "e": "A continuous non-locking subcuticular technique with rapidly absorbable material reduces pain and needs no suture removal. Option 2 uses a non-absorbable material that has to be removed and causes more pain in the days after birth. Option 3 describes the technique that is specifically avoided in sphincter repair and is more painful in the perineum. Option 4 uses two layers of interrupted sutures, which is slower and more painful than a continuous technique. Option 5 adds staples, which are painful to remove and are not used on the perineum.",
    "s": "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/third-and-fourth-degree-perineal-tears-management-green-top-guideline-no-29/",
    "k": "Continuous non-locking subcuticular repair with rapidly absorbable suture is the least painful technique for a second degree tear."
  },
  {
    "t": "Anatomy",
    "q": "A 3c tear has been repaired in theatre. Which postoperative regimen is correct?",
    "o": [
      "Broad-spectrum antibiotics plus a stool softener and a laxative",
      "Codeine phosphate with a constipating agent to protect the repair",
      "No antibiotics, with review only if she becomes symptomatic",
      "Antibiotics alone, with a phosphate enema on the first day",
      "A rectal tube for 48 hours and nil by mouth for 24 hours"
    ],
    "a": 0,
    "e": "Broad-spectrum antibiotics reduce wound breakdown and fistula, and laxatives keep the stool soft so the repair is not disrupted. Option 2 is the opposite of correct: constipating agents and codeine cause hard stools and increase dehiscence. Option 3 omits prophylaxis that is recommended for every obstetric anal sphincter injury. Option 4 adds an enema, which stresses the fresh repair. Option 5 is not part of the management and would delay recovery.",
    "s": "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/third-and-fourth-degree-perineal-tears-management-green-top-guideline-no-29/",
    "k": "After obstetric anal sphincter injury: broad-spectrum antibiotics and laxatives, never constipating agents."
  },
  {
    "t": "Pathology",
    "q": "A 24-year-old woman has sudden severe right iliac fossa pain with vomiting. Ultrasound shows a 6 cm right ovarian cyst, and colour Doppler shows flow in both ovaries. Her pregnancy test is negative and she is afebrile. What is the most appropriate next step?",
    "o": [
      "Diagnostic laparoscopy",
      "Appendicectomy",
      "Repeat ultrasound in 6 weeks",
      "Magnetic resonance imaging of the pelvis",
      "Intravenous antibiotics and observation"
    ],
    "a": 0,
    "e": "Torsion is a clinical diagnosis and laparoscopic assessment is urgent, because the ovary is lost with delay. Option 2 treats the commonest mimic but would leave a torted ovary to infarct. Option 3 would be reasonable for an asymptomatic simple cyst, not for acute pain with a 6 cm cyst. Option 4 delays definitive treatment without adding information that changes the need for surgery. Option 5 would be right for a tubo-ovarian abscess, which this history and scan do not suggest.",
    "s": "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/management-of-suspected-ovarian-masses-in-premenopausal-women-green-top-guideline-no-62/",
    "k": "Normal Doppler flow does not exclude ovarian torsion; acute pain with an enlarged ovary needs laparoscopy."
  },
  {
    "t": "Pathology",
    "q": "At laparoscopy for suspected torsion, the right ovary is black and congested with a pedicle twisted twice. What is the correct management?",
    "o": [
      "Detorse the pedicle and conserve the ovary",
      "Remove the ovary and tube",
      "Leave the ovary untwisted and close the abdomen",
      "Detorse, and remove the ovary if colour has not returned after 10 minutes",
      "Convert to laparotomy and remove the ovary"
    ],
    "a": 0,
    "e": "Detorsion with conservation is correct even when the ovary looks non-viable, because most such ovaries recover function over days to weeks. Option 2 would be reserved for a frankly necrotic ovary in a postmenopausal woman. Option 3 leaves the pedicle twisted. Option 4 uses a colour test that is unreliable within the timescale of an operation. Option 5 replaces a completed laparoscopic procedure with a laparotomy and an unnecessary oophorectomy.",
    "s": "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/management-of-suspected-ovarian-masses-in-premenopausal-women-green-top-guideline-no-62/",
    "k": "Always detorse and conserve, even a black ovary; appearance does not predict viability."
  },
  {
    "t": "Pathology",
    "q": "A 61-year-old asymptomatic woman has a 4 cm simple ovarian cyst found on ultrasound. Her CA125 is 12 IU/mL and there is no family history of ovarian cancer. What is the most appropriate management?",
    "o": [
      "Repeat ultrasound and CA125 in 4 to 6 months",
      "Immediate laparoscopic oophorectomy",
      "Calculate the Risk of Malignancy Index and refer to a cancer centre",
      "Request magnetic resonance imaging of the pelvis now",
      "Discharge her with no further follow-up"
    ],
    "a": 0,
    "e": "A simple cyst under 50 mm with a normal CA125 in a postmenopausal woman carries a very low risk of malignancy and is managed with surveillance. Option 2 would be correct if the cyst were complex, if she were symptomatic, or if CA125 were raised. Option 3 is unnecessary because the Risk of Malignancy Index in this scenario is far below the referral threshold of 250. Option 4 is for an indeterminate or complex lesion, not a simple cyst. Option 5 is wrong because follow-up is recommended to detect change.",
    "s": "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/management-of-suspected-ovarian-masses-in-premenopausal-women-green-top-guideline-no-62/",
    "k": "Postmenopausal simple cyst under 50 mm with normal CA125: surveillance, not surgery."
  },
  {
    "t": "Pathology",
    "q": "A 28-year-old woman who wants children has an asymptomatic 7 cm mature cystic teratoma. What is the most appropriate management?",
    "o": [
      "Laparoscopic ovarian cystectomy",
      "Laparoscopic salpingo-oophorectomy",
      "Observation with annual ultrasound",
      "Ultrasound-guided aspiration of the cyst",
      "Bilateral oophorectomy"
    ],
    "a": 0,
    "e": "Ovarian cystectomy removes the teratoma and preserves healthy ovarian tissue, which matters for fertility. Option 2 removes the whole ovary and is reserved for a postmenopausal woman or a suspicious mass. Option 3 leaves a 7 cm dermoid with a real risk of torsion and of malignant change in 1 to 2 per cent. Option 4 is not a treatment for a dermoid, because the sebaceous contents cannot be aspirated completely and spillage causes chemical peritonitis. Option 5 is never appropriate for a benign unilateral lesion in a woman who wants children.",
    "s": "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/management-of-suspected-ovarian-masses-in-premenopausal-women-green-top-guideline-no-62/",
    "k": "Dermoids are treated by ovarian cystectomy; they torse and have a 1 to 2 per cent malignant risk."
  },
  {
    "t": "Pathology",
    "q": "A 27-year-old woman has 7 weeks of amenorrhoea, mild left iliac fossa pain and is haemodynamically stable. Transvaginal ultrasound shows an empty uterus and a 2 cm left adnexal mass with no fetal heart activity and no free fluid. Serum hCG is 1800 IU/L and rises to 2400 IU/L after 48 hours. What is the most appropriate management?",
    "o": [
      "Single-dose intramuscular methotrexate with hCG follow-up",
      "Expectant management with repeat hCG in 48 hours",
      "Laparoscopic salpingectomy",
      "Laparoscopic salpingotomy",
      "Immediate laparotomy"
    ],
    "a": 0,
    "e": "She meets the criteria for methotrexate: stable, unruptured, hCG under 5000 IU/L, mass under 35 mm, no fetal cardiac activity and no significant free fluid. Option 2 needs a low and falling hCG, and hers is rising. Option 3 would be correct if she were unstable, had ruptured, or had hCG above 5000 IU/L. Option 4 would be chosen at surgery if the contralateral tube were damaged, but she does not need surgery. Option 5 is a resuscitation emergency operation and she is stable.",
    "s": "https://www.nice.org.uk/guidance/ng126",
    "k": "Methotrexate fits the stable patient with hCG under 5000, mass under 35 mm and no cardiac activity."
  },
  {
    "t": "Pathology",
    "q": "In which situation is salpingotomy preferred to salpingectomy for a tubal ectopic pregnancy?",
    "o": [
      "When the contralateral tube is absent or badly damaged and she wishes to conceive",
      "When the contralateral tube is healthy",
      "When the ectopic has already ruptured",
      "When the woman has completed her family",
      "When the serum hCG is above 5000 IU/L"
    ],
    "a": 0,
    "e": "Salpingotomy preserves the affected tube and is offered when the other tube is compromised, accepting a persistent trophoblast rate of 8 to 15 per cent and the hCG follow-up that goes with it. Option 2 is the situation where salpingectomy is preferred, because the remaining tube is normal and salpingectomy avoids persistent trophoblast. Option 3 makes conservation unsafe and uncontrolled bleeding the priority. Option 4 removes the only reason to preserve fertility. Option 5 is a marker of a larger, more advanced ectopic where conservative surgery is less likely to succeed.",
    "s": "https://www.nice.org.uk/guidance/ng126",
    "k": "Salpingotomy is for a damaged contralateral tube; salpingectomy when the other tube is healthy."
  },
  {
    "t": "Pathology",
    "q": "A woman has received single-dose intramuscular methotrexate for a tubal ectopic pregnancy. Which result confirms that treatment is working?",
    "o": [
      "A fall in hCG of at least 15 per cent between day 4 and day 7",
      "Any fall in hCG by day 4",
      "A halving of hCG by day 7",
      "Resolution of the adnexal mass on ultrasound at one week",
      "A negative urine pregnancy test at two weeks"
    ],
    "a": 0,
    "e": "The protocol measures hCG on day 4 and day 7, and success is a fall of at least 15 per cent between those days, with weekly hCG until it is below 5 IU/L. Option 2 misreads the expected rise between day 1 and day 4, which is part of the normal response to methotrexate. Option 3 demands a faster fall than the protocol requires and would lead to unnecessary second dosing. Option 4 is unreliable, because the mass can take weeks or months to resolve even when treatment succeeds. Option 5 is far too early and does not measure the trophoblast response.",
    "s": "https://www.nice.org.uk/guidance/ng126",
    "k": "After methotrexate: day 4 and day 7 hCG, success is a 15 per cent fall between them."
  },
  {
    "t": "Pathology",
    "q": "A 30-year-old Rh-negative woman has a laparoscopically confirmed right tubal ectopic pregnancy and undergoes salpingectomy. What is the correct management regarding anti-D immunoglobulin?",
    "o": [
      "Give anti-D immunoglobulin after surgery",
      "Withhold it because the pregnancy is extrauterine",
      "Give it only if the gestation is beyond 12 weeks",
      "Give it only if a Kleihauer test is positive",
      "Give it only if she has had a previous pregnancy"
    ],
    "a": 0,
    "e": "Rh-negative women who have surgical or medical management of an ectopic pregnancy should receive anti-D immunoglobulin, because trophoblast can enter the maternal circulation. Option 2 is wrong: an ectopic is still a pregnancy with RhD-positive potential. Option 3 imposes a gestation threshold that does not apply to ectopic pregnancy. Option 4 inverts the logic, since anti-D is given on the basis of potential sensitisation, not a positive Kleihauer. Option 5 confuses sensitisation risk with parity, and a first pregnancy can sensitise.",
    "s": "https://www.nice.org.uk/guidance/ng126",
    "k": "Give anti-D to Rh-negative women after surgical or medical management of an ectopic pregnancy."
  }
];
  batch.forEach(function(q){QUESTIONS.push(q);});
})();
