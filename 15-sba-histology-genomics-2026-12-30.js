/* Part 1 histology and genomics: ten original questions each (30 December 2026). */
(function(){
  if (typeof QUESTIONS === "undefined" || QUESTIONS.length <= 50) return;
  var batch = [
  {
      "t": "Anatomy",
      "q": "A section of ovary shows an oocyte surrounded by a single layer of flattened granulosa cells, with no antrum. What stage is this follicle?",
      "o": [
          "Primordial follicle",
          "Primary follicle",
          "Secondary follicle",
          "Graafian follicle",
          "Corpus luteum"
      ],
      "a": 0,
      "e": "A primordial follicle has a single layer of flattened (squamous) granulosa cells. Once the cells become cuboidal the follicle is primary; an antrum defines the secondary follicle, and a large single cavity with an eccentric oocyte defines the Graafian follicle.",
      "s": "https://www.ncbi.nlm.nih.gov/books/NBK545187/",
      "k": "Flattened single layer is primordial; cuboidal is primary."
  },
  {
      "t": "Anatomy",
      "q": "Which structure is the main source of progesterone during the luteal phase of the menstrual cycle?",
      "o": [
          "Theca interna cells",
          "Corpus luteum",
          "Corpus albicans",
          "Endometrial stroma",
          "Ovarian surface epithelium"
      ],
      "a": 1,
      "e": "The corpus luteum, formed from the ruptured follicle, secretes progesterone and oestradiol. The theca interna supplies androgen precursor for oestrogen synthesis, and the corpus albicans is an inactive fibrous remnant.",
      "s": "https://www.ncbi.nlm.nih.gov/books/NBK545187/",
      "k": "Luteal progesterone comes from the corpus luteum."
  },
  {
      "t": "Anatomy",
      "q": "An endometrial biopsy taken on day 21 shows coiled glands with luminal secretion and stromal oedema. What does this indicate?",
      "o": [
          "Proliferative phase, before ovulation",
          "Secretory phase, consistent with ovulation having occurred",
          "Menstrual phase",
          "Atrophic endometrium",
          "Decidual reaction of pregnancy"
      ],
      "a": 1,
      "e": "Coiled glands with luminal secretion and stromal oedema are the features of the mid-secretory phase, which indicates that ovulation has occurred and progesterone is being produced.",
      "s": "https://www.ncbi.nlm.nih.gov/books/NBK541135/",
      "k": "Luminal secretion and stromal oedema on day 21 mean ovulation happened."
  },
  {
      "t": "Anatomy",
      "q": "Subnuclear vacuoles in endometrial glands are characteristic of which point in the cycle?",
      "o": [
          "Day 5 to 7",
          "Day 10 to 12",
          "Day 16 to 17",
          "Day 26 to 28",
          "Any point in the proliferative phase"
      ],
      "a": 2,
      "e": "Subnuclear vacuoles appear in the early secretory phase, around day 16 to 17, as glycogen accumulates below the nucleus. They are one of the standard histological landmarks used for dating the endometrium.",
      "s": "https://www.ncbi.nlm.nih.gov/books/NBK541135/",
      "k": "Subnuclear vacuoles date the endometrium to about day 16 to 17."
  },
  {
      "t": "Anatomy",
      "q": "Which layer of the endometrium regenerates the lining after menstruation?",
      "o": [
          "Functionalis",
          "Basalis",
          "Myometrium",
          "Perimetrium",
          "Decidua parietalis"
      ],
      "a": 1,
      "e": "The basalis, the deepest layer adjacent to the myometrium, is retained at menstruation and regenerates the functionalis. The functionalis is the layer that sheds.",
      "s": "https://www.ncbi.nlm.nih.gov/books/NBK541135/",
      "k": "Basalis stays and regenerates; functionalis sheds."
  },
  {
      "t": "Anatomy",
      "q": "What best describes the cervical transformation zone?",
      "o": [
          "The area between the original and current squamocolumnar junction where squamous metaplasia occurs",
          "The endocervical canal lined by columnar cells",
          "The vaginal fornix",
          "The junction of cervix and uterine body",
          "The area covered only by columnar epithelium"
      ],
      "a": 0,
      "e": "The transformation zone lies between the original and the current squamocolumnar junction and is the site of squamous metaplasia. It is where most cervical intraepithelial neoplasia and cancers arise, and it is the target of screening and treatment.",
      "s": "https://www.ncbi.nlm.nih.gov/books/NBK544371/",
      "k": "Metaplasia between the two squamocolumnar junctions is the transformation zone."
  },
  {
      "t": "Anatomy",
      "q": "A pregnant woman has a red, velvety area on the ectocervix. Biopsy shows columnar epithelium. What is the diagnosis?",
      "o": [
          "Cervical intraepithelial neoplasia",
          "Ectropion",
          "Cervical polyp",
          "Squamous cell carcinoma",
          "Endocervical hyperplasia"
      ],
      "a": 1,
      "e": "Ectropion is endocervical columnar epithelium visible on the ectocervix, common in pregnancy and with combined hormonal contraception. It is benign; CIN would show dysplastic squamous epithelium at the transformation zone.",
      "s": "https://www.ncbi.nlm.nih.gov/books/NBK544371/",
      "k": "Columnar epithelium on the ectocervix in pregnancy is an ectropion."
  },
  {
      "t": "Anatomy",
      "q": "In a term placental villus, which layer is in direct contact with maternal blood?",
      "o": [
          "Cytotrophoblast",
          "Syncytiotrophoblast",
          "Villous stroma",
          "Fetal capillary endothelium",
          "Decidua basalis"
      ],
      "a": 1,
      "e": "The syncytiotrophoblast is the outer multinucleated layer and the only layer in contact with maternal blood in the intervillous space. The cytotrophoblast lies beneath it and becomes sparse at term.",
      "s": "https://www.ncbi.nlm.nih.gov/books/NBK53256/",
      "k": "Syncytiotrophoblast is the interface with maternal blood."
  },
  {
      "t": "Anatomy",
      "q": "Which finding in a placenta at term is a normal feature of ageing rather than pathology?",
      "o": [
          "Syncytial knots with calcification",
          "Villous oedema with a single umbilical artery",
          "Chorioamnionitis",
          "Perivillous fibrinoid necrosis covering more than half the villi",
          "Avascular villi throughout"
      ],
      "a": 0,
      "e": "Syncytial knots, fibrinoid deposition and calcification increase with gestational age and are normal at term. Villous oedema with a single umbilical artery, inflammation and extensive avascular change are abnormal.",
      "s": "https://www.ncbi.nlm.nih.gov/books/NBK53256/",
      "k": "Syncytial knots and calcification are normal at term."
  },
  {
      "t": "Anatomy",
      "q": "The maternal surface of the placenta is formed by which layer?",
      "o": [
          "Decidua capsularis",
          "Decidua basalis",
          "Chorion laeve",
          "Amnion",
          "Decidua parietalis"
      ],
      "a": 1,
      "e": "The decidua basalis, the part of the decidua under the implantation site, forms the maternal surface and is shed with the placenta. The capsularis covers the sac and the parietalis lines the rest of the cavity.",
      "s": "https://www.ncbi.nlm.nih.gov/books/NBK53256/",
      "k": "Decidua basalis is the maternal surface."
  },
  {
      "t": "Genetics",
      "q": "A 30-year-old at 12 weeks has a combined screening risk for trisomy 21 of 1 in 150. What is the most appropriate next step?",
      "o": [
          "Reassure her that no further testing is needed",
          "Offer cfDNA testing as a secondary screening test, and discuss diagnostic testing",
          "Arrange immediate termination of pregnancy",
          "Repeat the combined test at 16 weeks",
          "Arrange a fetal echocardiogram"
      ],
      "a": 1,
      "e": "A risk at or above the screening cut-off (commonly 1 in 150) is high risk. The next step is to offer cfDNA as a secondary screening test or to discuss diagnostic testing by CVS or amniocentesis; cfDNA itself still needs confirmation if positive.",
      "s": "https://www.nice.org.uk/guidance/ng201",
      "k": "High-risk screening leads to cfDNA or diagnostic testing, never to reassurance or to action on the risk alone."
  },
  {
      "t": "Genetics",
      "q": "Which of the following is a recognised limitation of cfDNA testing?",
      "o": [
          "It cannot detect trisomy 21",
          "It gives a risk estimate and can fail because of low fetal fraction",
          "It causes miscarriage",
          "It requires a placental biopsy",
          "It detects structural anomalies more reliably than ultrasound"
      ],
      "a": 1,
      "e": "cfDNA is a screening test: it gives a risk estimate, can fail when the fetal fraction is low, and can be confounded by confined placental mosaicism or a vanishing twin. It does not detect structural anomalies and carries no procedure risk.",
      "s": "https://www.ncbi.nlm.nih.gov/books/NBK557702/",
      "k": "cfDNA is screening: it can fail and it does not diagnose."
  },
  {
      "t": "Genetics",
      "q": "A woman has a high-risk cfDNA result for trisomy 21. What must follow?",
      "o": [
          "No further testing, because cfDNA is diagnostic",
          "Diagnostic testing by CVS or amniocentesis",
          "A repeat cfDNA in four weeks",
          "Delivery by caesarean section",
          "Karyotype of the parents only"
      ],
      "a": 1,
      "e": "cfDNA is a screening test, so a high-risk result must be confirmed by a diagnostic test before any irreversible decision. CVS from 11 weeks or amniocentesis from 15 weeks provides the diagnosis.",
      "s": "https://www.nice.org.uk/guidance/ng201",
      "k": "A positive cfDNA result is confirmed by an invasive diagnostic test."
  },
  {
      "t": "Genetics",
      "q": "A woman at 13 weeks has a high-risk screening result and wants a diagnosis as early as possible. Which test is most appropriate?",
      "o": [
          "Amniocentesis",
          "Chorionic villus sampling",
          "Cordocentesis",
          "Maternal serum screening again",
          "Preimplantation genetic testing"
      ],
      "a": 1,
      "e": "CVS can be performed from about 11 weeks and gives a result earlier than amniocentesis, which is usually performed from 15 weeks. Cordocentesis is reserved for later or specific indications.",
      "s": "https://www.nice.org.uk/guidance/ng201",
      "k": "CVS is the earliest diagnostic option."
  },
  {
      "t": "Genetics",
      "q": "A fetus has a structural heart anomaly on ultrasound and a normal karyotype. Which test adds the most diagnostic information?",
      "o": [
          "Chromosomal microarray",
          "Repeat karyotype",
          "Maternal cfDNA",
          "Fetal MRI alone",
          "Parental karyotype"
      ],
      "a": 0,
      "e": "Chromosomal microarray detects submicroscopic deletions and duplications that a karyotype misses, and it is the recommended first-line test when a structural anomaly is present.",
      "s": "https://www.ncbi.nlm.nih.gov/books/NBK557691/",
      "k": "Microarray adds copy-number information that a karyotype cannot show."
  },
  {
      "t": "Genetics",
      "q": "A couple has a known balanced reciprocal translocation. Which test is needed to detect it in a fetus?",
      "o": [
          "Chromosomal microarray",
          "Karyotype",
          "cfDNA screening",
          "Exome sequencing",
          "Methylation analysis"
      ],
      "a": 1,
      "e": "A balanced translocation has no net loss or gain of DNA, so microarray is usually normal; a karyotype is required because it shows the rearranged chromosomes themselves.",
      "s": "https://www.ncbi.nlm.nih.gov/books/NBK557691/",
      "k": "Balanced rearrangements need a karyotype, not a microarray."
  },
  {
      "t": "Genetics",
      "q": "A prenatal report describes a variant of uncertain significance. What is the correct action?",
      "o": [
          "Treat it as pathogenic and offer termination",
          "Treat it as benign and discharge",
          "Do not treat it as diagnostic; seek genetics review and parental testing",
          "Repeat the same test on the same sample",
          "Ignore the report entirely"
      ],
      "a": 2,
      "e": "A variant of uncertain significance has insufficient evidence for either classification. It must not be acted on as if diagnostic; the correct step is genetics review, parental testing and, where relevant, further phenotyping.",
      "s": "https://www.ncbi.nlm.nih.gov/books/NBK557691/",
      "k": "A VUS is not a diagnosis."
  },
  {
      "t": "Genetics",
      "q": "Both parents are carriers of the same autosomal recessive condition. What is the recurrence risk for each pregnancy?",
      "o": [
          "0%",
          "25%",
          "50%",
          "75%",
          "100%"
      ],
      "a": 1,
      "e": "Two carrier parents give a 25% chance of an affected child, a 50% chance of a carrier child and a 25% chance of a non-carrier child for each pregnancy.",
      "s": "https://www.ncbi.nlm.nih.gov/books/NBK557691/",
      "k": "Carrier by carrier gives a one in four risk."
  },
  {
      "t": "Genetics",
      "q": "A woman is a carrier of an X-linked recessive condition. What is the risk that each son is affected?",
      "o": [
          "0%",
          "25%",
          "50%",
          "75%",
          "100%"
      ],
      "a": 2,
      "e": "A carrier mother passes the affected X chromosome to half her sons, so each son has a 50% chance of being affected; each daughter has a 50% chance of being a carrier.",
      "s": "https://www.ncbi.nlm.nih.gov/books/NBK557691/",
      "k": "Half of the sons of a carrier are affected."
  },
  {
      "t": "Genetics",
      "q": "Which of these tests will NOT detect a fetal structural anomaly?",
      "o": [
          "Detailed ultrasound at 20 weeks",
          "Fetal MRI",
          "cfDNA testing",
          "Chorionic villus sampling under ultrasound guidance",
          "Amniocentesis under ultrasound guidance"
      ],
      "a": 2,
      "e": "cfDNA analyses cell-free DNA for aneuploidy risk and says nothing about anatomy. Ultrasound, and MRI where needed, are the imaging tests for structure.",
      "s": "https://www.ncbi.nlm.nih.gov/books/NBK557702/",
      "k": "cfDNA answers an aneuploidy question, not an anatomy question."
  }
];
  batch.forEach(function(q){QUESTIONS.push(q);});
})();
