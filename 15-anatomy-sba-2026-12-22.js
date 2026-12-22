/* Part 1 Anatomy: six original questions. */
(function(){
  if (typeof QUESTIONS === "undefined" || QUESTIONS.length <= 50) return;
  var batch = [
  {
    "t": "Anatomy",
    "q": "On vaginal examination in labour, the examiner feels the frontal suture, the anterior fontanelle and the upper margins of both orbits. The mouth and chin cannot be felt. Which presentation best explains this combination?",
    "o": [
      "Well-flexed vertex",
      "Face",
      "Brow",
      "Breech",
      "Shoulder"
    ],
    "a": 2,
    "e": "Partial extension brings the forehead and supraorbital ridges into the presenting part, with the anterior fontanelle still reachable. In full extension the mouth and chin are palpable. A flexed vertex presents the vault, not the orbital margins. Neither breech nor shoulder has these cranial landmarks.",
    "s": "https://www.ncbi.nlm.nih.gov/books/NBK567727/",
    "k": "Forehead and orbital ridges without a palpable chin point to brow."
  },
  {
    "t": "Anatomy",
    "q": "On vaginal examination in labour, the examiner identifies the fetal mouth and the bony chin. The chin points towards the maternal pubic symphysis. How should this position be recorded?",
    "o": [
      "Occipitoanterior",
      "Mentoposterior",
      "Mentotransverse",
      "Mentoanterior",
      "Sacrum anterior"
    ],
    "a": 3,
    "e": "The palpable chin identifies the denominator of a face presentation: the mentum. Towards the pubic symphysis means anterior. Occipital labels describe vertex presentation; sacral labels describe breech. Posterior is towards the sacrum and transverse is towards a pelvic sidewall.",
    "s": "https://www.ncbi.nlm.nih.gov/books/NBK567727/",
    "k": "In face presentation, name position by the chin: chin towards pubis is mentoanterior."
  },
  {
    "t": "Anatomy",
    "q": "After axillary lymph node dissection, the medial border of a patient’s scapula lifts off the chest wall when she pushes against a wall. Sensation over the upper medial arm is unchanged. Which nerve was most likely injured?",
    "o": [
      "Long thoracic",
      "Intercostobrachial",
      "Thoracodorsal",
      "Axillary",
      "Suprascapular"
    ],
    "a": 0,
    "e": "The long thoracic nerve supplies serratus anterior, which holds the medial scapula against the thorax during a push. The intercostobrachial nerve supplies sensation; thoracodorsal injury weakens latissimus dorsi. Axillary and suprascapular injury primarily affect shoulder muscles, not serratus anterior.",
    "s": "https://www.ncbi.nlm.nih.gov/sites/books/NBK557873/",
    "k": "Winging on a wall push localises to serratus anterior and the long thoracic nerve."
  },
  {
    "t": "Anatomy",
    "q": "After axillary surgery, a patient has a new patch of reduced light touch over the upper medial arm. Shoulder strength is unchanged and there is no scapular winging on a wall push. Which nerve best explains this isolated deficit?",
    "o": [
      "Thoracodorsal",
      "Axillary",
      "Long thoracic",
      "Suprascapular",
      "Intercostobrachial"
    ],
    "a": 4,
    "e": "The intercostobrachial nerve crosses the axilla and supplies skin of the upper medial arm. The axillary nerve supplies the upper lateral arm as well as motor branches. Thoracodorsal, long thoracic and suprascapular injuries would produce different motor deficits.",
    "s": "https://www.ncbi.nlm.nih.gov/books/NBK557619/",
    "k": "A numb patch on the upper medial arm after axillary surgery suggests intercostobrachial nerve injury."
  },
  {
    "t": "Anatomy",
    "q": "During a pelvic operation, the surgeon describes an extraperitoneal plane immediately posterior to the pubic symphysis and anterior to the bladder. Which space is being described?",
    "o": [
      "Rectouterine pouch",
      "Retropubic space",
      "Vesicouterine pouch",
      "Pararectal space",
      "Presacral space"
    ],
    "a": 1,
    "e": "The retropubic space, or space of Retzius, is the extraperitoneal plane between the pubic symphysis and bladder. The vesicouterine pouch is a peritoneal reflection between bladder and uterus. The rectouterine pouch is behind the uterus. The pararectal and presacral spaces are posterior pelvic planes.",
    "s": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7291144/",
    "k": "Behind the pubis and in front of the bladder is the extraperitoneal space of Retzius."
  },
  {
    "t": "Anatomy",
    "q": "During pelvic surgery, the operator describes a plane lateral to the rectum and outside the peritoneal cavity. A trainee labels it the pouch of Douglas. Which label best fits the plane described?",
    "o": [
      "Vesicouterine pouch",
      "Paravesical space",
      "Rectouterine pouch",
      "Pararectal space",
      "Retropubic space"
    ],
    "a": 3,
    "e": "Pararectal spaces are extraperitoneal and lie beside the rectum. The pouch of Douglas is the rectouterine intraperitoneal recess, not a lateral tissue plane. Paravesical spaces lie beside the bladder, the retropubic space is behind the pubis and the vesicouterine pouch is a peritoneal reflection between bladder and uterus.",
    "s": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7291144/",
    "k": "Beside the rectum outside the peritoneum is pararectal; Douglas is an intraperitoneal recess."
  }
];
  batch.forEach(function(q){QUESTIONS.push(q);});
})();
