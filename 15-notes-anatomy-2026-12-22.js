/* Original Part 1 Anatomy notes and surgical-space extension. */
(function(w){
  var notes = [
  {
    "g": "Anatomy",
    "title": "Fetal skull: fontanelles, attitude and engagement",
    "pts": [
      "Sutures and fontanelles: the sagittal suture runs between the parietal bones. At its front end, the metopic and coronal sutures meet at the diamond-shaped anterior fontanelle. At its back end, the lambdoid sutures meet it at the triangular posterior fontanelle.",
      "Position versus attitude: position describes the direction of the presenting landmark within the maternal pelvis. Attitude describes flexion or extension of the fetal head. In vertex presentation, use the posterior fontanelle and sagittal suture to locate the occiput.",
      "Brow versus face: with partial extension, the forehead and supraorbital ridges present. The chin is not reachable. With full extension, the face presents and the chin (mentum) is the landmark used to describe position.",
      "Engagement versus station: in vertex presentation, engagement means the biparietal diameter has passed through the pelvic inlet. Station is the level of the presenting bony part relative to the ischial spines, which mark station 0. Caput can make the head feel lower than the underlying bone.",
      "Moulding: the mobile vault bones can overlap at the sutures. This is different from caput, which is swelling of the scalp."
    ],
    "src": "Fetal cranial anatomy (Cambridge); Face and brow presentation (NCBI Bookshelf)"
  },
  {
    "g": "Anatomy",
    "title": "Breast and axilla: lymph drainage and nerve injury",
    "pts": [
      "Surface anatomy: the breast overlies primarily pectoralis major, with a superolateral axillary tail. Most lymph drains to axillary nodes. Some medial drainage reaches the parasternal nodes along the internal thoracic vessels.",
      "Axillary walls guide nerve localisation: the long thoracic nerve runs on serratus anterior along the medial wall. The thoracodorsal nerve runs towards latissimus dorsi along the posterior wall. The intercostobrachial nerve crosses the axilla towards the upper medial arm.",
      "Read the deficit before naming the nerve: scapular winging during a wall push points to a serratus anterior problem. Weakness pulling the raised arm down and back suggests latissimus dorsi dysfunction. An isolated patch of upper medial arm numbness with normal motor function points to the intercostobrachial nerve.",
      "Sensory distinction: the intercostobrachial nerve is usually the lateral cutaneous branch of T2. It is not a motor branch of the brachial plexus; sensory territories can overlap."
    ],
    "src": "Breast anatomy (NCBI Bookshelf); Axillary lymphadenectomy (NCBI Bookshelf); Intercostobrachial nerve (NCBI Bookshelf); Thoracodorsal nerve (NCBI Bookshelf)"
  }
];
  var extra = {
  "Fetal skull: fontanelles, attitude and engagement": {
    "svgt": "Find the occiput from the smaller fontanelle",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 378\" role=\"img\" aria-label=\"Fetal skull from above showing the anterior diamond and posterior triangle and their sutures\"><title>Fetal skull from above</title><desc>Anterior: metopic, sagittal and coronal sutures meet. Posterior: sagittal and lambdoid sutures meet.</desc><rect width=\"360\" height=\"378\" rx=\"15\" fill=\"#f6fafb\"/><g font-family=\"system-ui,sans-serif\" text-anchor=\"middle\" fill=\"#17334c\" font-size=\"14\" font-weight=\"700\"><text x=\"158\" y=\"25\">Anterior · forehead</text><text x=\"158\" y=\"360\">Posterior · occiput</text></g><path d=\"M158 40C222 40 259 99 264 173C269 242 226 320 158 339C90 320 47 242 52 173C57 99 94 40 158 40Z\" fill=\"#e4f1f4\" stroke=\"#466d82\" stroke-width=\"2\"/><path d=\"M158 41V103M52 151Q106 152 141 126M175 126Q210 152 264 151M158 148V267M146 288Q115 307 76 279M170 288Q201 307 240 279\" stroke=\"#42697e\" stroke-width=\"3\" fill=\"none\"/><path d=\"M158 103L176 126L158 148L140 126Z\" fill=\"#c6a1eb\" stroke=\"#62368b\" stroke-width=\"2\"/><path d=\"M158 267L171 289H145Z\" fill=\"#ffc986\" stroke=\"#93521b\" stroke-width=\"2\"/><g stroke-width=\"1.5\" fill=\"none\"><path d=\"M174 118L199 93H335\" stroke=\"#62368b\"/><path d=\"M170 279L195 253H335\" stroke=\"#93521b\"/><path d=\"M145 74H155M140 206H155\" stroke=\"#647c89\"/></g><g font-family=\"system-ui,sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#244b61\"><text x=\"140\" y=\"79\" text-anchor=\"end\">Metopic</text><text x=\"101\" y=\"171\" text-anchor=\"middle\">Coronal</text><text x=\"136\" y=\"211\" text-anchor=\"end\">Sagittal</text><text x=\"108\" y=\"263\" text-anchor=\"middle\">Lambdoid</text></g><g font-family=\"system-ui,sans-serif\" font-size=\"13\" font-weight=\"700\"><text x=\"203\" y=\"88\" fill=\"#62368b\">Anterior fontanelle</text><text x=\"210\" y=\"112\" fill=\"#62368b\">Diamond</text><text x=\"198\" y=\"248\" fill=\"#93521b\">Posterior fontanelle</text><text x=\"207\" y=\"272\" fill=\"#93521b\">Triangle</text></g></svg>\n",
    "hy": [
      "sagittal suture",
      "posterior fontanelle",
      "biparietal diameter",
      "station 0"
    ],
    "tbl": {
      "h": [
        "Head attitude",
        "Presenting AP diameter"
      ],
      "r": [
        [
          "Well-flexed vertex",
          "Suboccipitobregmatic, about 9.5 cm"
        ],
        [
          "Deflexed vertex",
          "Occipitofrontal, about 11.5 cm"
        ],
        [
          "Brow (partial extension)",
          "Mentovertical, about 13.5 cm"
        ],
        [
          "Face (full extension)",
          "Submentobregmatic, about 9.5 cm"
        ]
      ]
    },
    "mn": "Front diamond, back triangle. The posterior fontanelle points you towards the occiput.",
    "qr": [
      "The values are teaching approximations. The biparietal diameter, about 9.5 cm, is transverse and is not another point on the flexion-extension sequence."
    ]
  },
  "Breast and axilla: lymph drainage and nerve injury": {
    "hy": [
      "axillary tail",
      "long thoracic nerve",
      "thoracodorsal nerve",
      "intercostobrachial nerve"
    ],
    "tbl": {
      "h": [
        "Nerve",
        "Target",
        "Deficit"
      ],
      "r": [
        [
          "Long thoracic",
          "Serratus anterior",
          "Medial scapular winging on wall push"
        ],
        [
          "Thoracodorsal",
          "Latissimus dorsi",
          "Weak shoulder extension and adduction"
        ],
        [
          "Intercostobrachial",
          "Upper medial arm skin",
          "Sensory loss, no direct motor deficit"
        ]
      ]
    },
    "qr": [
      "Winged scapula, weak pull, numb patch: first separate scapular control, shoulder power and sensation."
    ],
    "svgt": "Axillary nerve injury: wing, weak pull or numb patch?",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 336\" role=\"img\" aria-label=\"Three axillary nerve routes and the main deficits after injury\"><title>Axilla: three nerves to recognise</title><desc>Long thoracic along the medial wall to serratus anterior; thoracodorsal along the posterior wall to latissimus dorsi; intercostobrachial across the axilla to upper medial arm skin.</desc><rect width=\"360\" height=\"336\" rx=\"15\" fill=\"#f7fafc\"/><g font-family=\"system-ui,sans-serif\" fill=\"#153248\"><text x=\"180\" y=\"27\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\">Follow the nerve to the deficit</text><g><rect x=\"12\" y=\"43\" width=\"336\" height=\"83\" rx=\"12\" fill=\"#e2f3f1\"/><path d=\"M29 71q19-8 30 4M30 81q18-8 29 4M31 91q18-8 28 3M32 101q17-8 27 3\" fill=\"none\" stroke=\"#176960\" stroke-width=\"3\"/><path d=\"M45 59v50\" stroke=\"#14877c\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"76\" y=\"68\" fill=\"#0b6259\" font-size=\"17\" font-weight=\"800\">Long thoracic</text><text x=\"76\" y=\"90\" font-size=\"14\">Medial wall → serratus anterior</text><text x=\"76\" y=\"112\" font-size=\"14\" font-weight=\"700\">Wing on a wall push</text></g><g><rect x=\"12\" y=\"136\" width=\"336\" height=\"83\" rx=\"12\" fill=\"#eee8f9\"/><path d=\"M31 196q9-26 32-44l-9 40z\" fill=\"#ceb7ec\" stroke=\"#644087\" stroke-width=\"2\"/><path d=\"M53 150q5 12-13 33\" fill=\"none\" stroke=\"#7e48a9\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"76\" y=\"161\" fill=\"#5c327a\" font-size=\"17\" font-weight=\"800\">Thoracodorsal</text><text x=\"76\" y=\"183\" font-size=\"14\">Posterior wall → latissimus dorsi</text><text x=\"76\" y=\"205\" font-size=\"14\" font-weight=\"700\">Weak pull down and back</text></g><g><rect x=\"12\" y=\"229\" width=\"336\" height=\"93\" rx=\"12\" fill=\"#fff0dd\"/><path d=\"M30 271q17-21 26-10l7 30\" fill=\"none\" stroke=\"#a65a24\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"55\" cy=\"274\" r=\"8\" fill=\"#f6bb79\" stroke=\"#a65a24\" stroke-width=\"2\"/><text x=\"76\" y=\"254\" fill=\"#86420d\" font-size=\"17\" font-weight=\"800\">Intercostobrachial</text><text x=\"76\" y=\"276\" font-size=\"14\">Across axilla → medial upper arm</text><text x=\"76\" y=\"300\" font-size=\"14\" font-weight=\"700\">Numb patch, no motor loss</text></g></g></svg>\n",
    "mn": "Wing, weak pull, numb patch: long thoracic, thoracodorsal, intercostobrachial."
  }
};
  var source = {
  "Fetal cranial anatomy (Cambridge)": "https://assets.cambridge.org/97811074/72341/excerpt/9781107472341_excerpt.pdf",
  "Face and brow presentation (NCBI Bookshelf)": "https://www.ncbi.nlm.nih.gov/books/NBK567727/",
  "Breast anatomy (NCBI Bookshelf)": "https://www.ncbi.nlm.nih.gov/books/NBK519575/",
  "Axillary lymphadenectomy (NCBI Bookshelf)": "https://www.ncbi.nlm.nih.gov/sites/books/NBK557873/",
  "Intercostobrachial nerve (NCBI Bookshelf)": "https://www.ncbi.nlm.nih.gov/books/NBK557619/",
  "Thoracodorsal nerve (NCBI Bookshelf)": "https://www.ncbi.nlm.nih.gov/books/NBK539761/",
  "Surgical spaces of the female pelvis": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7291144/"
};
  w.P1_NOTES_NEW=(w.P1_NOTES_NEW||[]).concat(notes);
  w.P1_NOTES_X=Object.assign(w.P1_NOTES_X||{},extra);
  w.P1_SRC=Object.assign(w.P1_SRC||{},source);
  var title="Blood supply, lymphatics and the ureter in the pelvis";
  var extension=w.P1_NOTES_X[title]||(w.P1_NOTES_X[title]={});
  if(extension.svg)extension.svg += "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 310\" role=\"img\" aria-label=\"Simplified pelvic orientation. Retzius is between pubis and bladder, paravesical is beside bladder, pararectal is beside rectum, and Douglas is the recess between uterus and rectum.\"><title>Pelvic spaces: locate the organ first</title><desc>Orientation diagram, not to scale. Anterior at the top, posterior below. The four coloured labels show general relationships, not operative boundaries.</desc><rect width=\"360\" height=\"310\" rx=\"15\" fill=\"#f8fafc\"/><g font-family=\"system-ui,sans-serif\" text-anchor=\"middle\" fill=\"#17334c\"><text x=\"180\" y=\"26\" font-size=\"14\" font-weight=\"800\">Anterior</text><text x=\"180\" y=\"293\" font-size=\"14\" font-weight=\"800\">Posterior</text><rect x=\"139\" y=\"39\" width=\"82\" height=\"24\" rx=\"7\" fill=\"#dfe6ed\"/><text x=\"180\" y=\"56\" font-size=\"13\" font-weight=\"700\">Pubis</text><rect x=\"130\" y=\"70\" width=\"100\" height=\"27\" rx=\"8\" fill=\"#cdece5\"/><text x=\"180\" y=\"88\" fill=\"#10645b\" font-size=\"14\" font-weight=\"800\">Retzius</text><rect x=\"131\" y=\"106\" width=\"98\" height=\"36\" rx=\"12\" fill=\"#dde8f3\" stroke=\"#647f99\"/><text x=\"180\" y=\"129\" font-size=\"14\" font-weight=\"700\">Bladder</text><rect x=\"13\" y=\"110\" width=\"104\" height=\"28\" rx=\"8\" fill=\"#d9eafa\"/><rect x=\"243\" y=\"110\" width=\"104\" height=\"28\" rx=\"8\" fill=\"#d9eafa\"/><text x=\"65\" y=\"129\" fill=\"#235a85\" font-size=\"13\" font-weight=\"800\">Paravesical</text><text x=\"295\" y=\"129\" fill=\"#235a85\" font-size=\"13\" font-weight=\"800\">Paravesical</text><rect x=\"137\" y=\"151\" width=\"86\" height=\"30\" rx=\"10\" fill=\"#f4e0e8\" stroke=\"#a56a82\"/><text x=\"180\" y=\"171\" font-size=\"14\" font-weight=\"700\">Uterus</text><rect x=\"130\" y=\"190\" width=\"100\" height=\"27\" rx=\"8\" fill=\"#ffe3bc\"/><text x=\"180\" y=\"208\" fill=\"#824208\" font-size=\"14\" font-weight=\"800\">Douglas*</text><rect x=\"132\" y=\"226\" width=\"96\" height=\"33\" rx=\"11\" fill=\"#ede8e5\" stroke=\"#9b8376\"/><text x=\"180\" y=\"247\" font-size=\"14\" font-weight=\"700\">Rectum</text><rect x=\"13\" y=\"229\" width=\"104\" height=\"28\" rx=\"8\" fill=\"#ede0fa\"/><rect x=\"243\" y=\"229\" width=\"104\" height=\"28\" rx=\"8\" fill=\"#ede0fa\"/><text x=\"65\" y=\"248\" fill=\"#5c3d80\" font-size=\"13\" font-weight=\"800\">Pararectal</text><text x=\"295\" y=\"248\" fill=\"#5c3d80\" font-size=\"13\" font-weight=\"800\">Pararectal</text><text x=\"15\" y=\"278\" text-anchor=\"start\" fill=\"#824208\" font-size=\"11\" font-weight=\"700\">* Peritoneal recess</text></g></svg>\n";
  else {extension.svgt="Pelvic spaces: locate the organ first"; extension.svg="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 310\" role=\"img\" aria-label=\"Simplified pelvic orientation. Retzius is between pubis and bladder, paravesical is beside bladder, pararectal is beside rectum, and Douglas is the recess between uterus and rectum.\"><title>Pelvic spaces: locate the organ first</title><desc>Orientation diagram, not to scale. Anterior at the top, posterior below. The four coloured labels show general relationships, not operative boundaries.</desc><rect width=\"360\" height=\"310\" rx=\"15\" fill=\"#f8fafc\"/><g font-family=\"system-ui,sans-serif\" text-anchor=\"middle\" fill=\"#17334c\"><text x=\"180\" y=\"26\" font-size=\"14\" font-weight=\"800\">Anterior</text><text x=\"180\" y=\"293\" font-size=\"14\" font-weight=\"800\">Posterior</text><rect x=\"139\" y=\"39\" width=\"82\" height=\"24\" rx=\"7\" fill=\"#dfe6ed\"/><text x=\"180\" y=\"56\" font-size=\"13\" font-weight=\"700\">Pubis</text><rect x=\"130\" y=\"70\" width=\"100\" height=\"27\" rx=\"8\" fill=\"#cdece5\"/><text x=\"180\" y=\"88\" fill=\"#10645b\" font-size=\"14\" font-weight=\"800\">Retzius</text><rect x=\"131\" y=\"106\" width=\"98\" height=\"36\" rx=\"12\" fill=\"#dde8f3\" stroke=\"#647f99\"/><text x=\"180\" y=\"129\" font-size=\"14\" font-weight=\"700\">Bladder</text><rect x=\"13\" y=\"110\" width=\"104\" height=\"28\" rx=\"8\" fill=\"#d9eafa\"/><rect x=\"243\" y=\"110\" width=\"104\" height=\"28\" rx=\"8\" fill=\"#d9eafa\"/><text x=\"65\" y=\"129\" fill=\"#235a85\" font-size=\"13\" font-weight=\"800\">Paravesical</text><text x=\"295\" y=\"129\" fill=\"#235a85\" font-size=\"13\" font-weight=\"800\">Paravesical</text><rect x=\"137\" y=\"151\" width=\"86\" height=\"30\" rx=\"10\" fill=\"#f4e0e8\" stroke=\"#a56a82\"/><text x=\"180\" y=\"171\" font-size=\"14\" font-weight=\"700\">Uterus</text><rect x=\"130\" y=\"190\" width=\"100\" height=\"27\" rx=\"8\" fill=\"#ffe3bc\"/><text x=\"180\" y=\"208\" fill=\"#824208\" font-size=\"14\" font-weight=\"800\">Douglas*</text><rect x=\"132\" y=\"226\" width=\"96\" height=\"33\" rx=\"11\" fill=\"#ede8e5\" stroke=\"#9b8376\"/><text x=\"180\" y=\"247\" font-size=\"14\" font-weight=\"700\">Rectum</text><rect x=\"13\" y=\"229\" width=\"104\" height=\"28\" rx=\"8\" fill=\"#ede0fa\"/><rect x=\"243\" y=\"229\" width=\"104\" height=\"28\" rx=\"8\" fill=\"#ede0fa\"/><text x=\"65\" y=\"248\" fill=\"#5c3d80\" font-size=\"13\" font-weight=\"800\">Pararectal</text><text x=\"295\" y=\"248\" fill=\"#5c3d80\" font-size=\"13\" font-weight=\"800\">Pararectal</text><text x=\"15\" y=\"278\" text-anchor=\"start\" fill=\"#824208\" font-size=\"11\" font-weight=\"700\">* Peritoneal recess</text></g></svg>\n";}
  extension.mn=[].concat(extension.mn||[], "Pubis then Retzius then bladder. Para means beside: vesical beside bladder, rectal beside rectum. Douglas is a pouch, not a sidewall plane.");
  extension.more=(extension.more||[]).concat([
  "Retropubic space (Retzius): an extraperitoneal plane immediately behind the pubic symphysis and in front of the bladder. This is not the vesicouterine peritoneal reflection.",
  "Sidewall orientation: paravesical spaces lie beside the bladder, and pararectal spaces beside the rectum. The ureter is an important landmark for surgical subdivisions of the pararectal space; naming and precise boundaries vary across descriptions.",
  "Peritoneal recess versus tissue plane: the rectouterine pouch (pouch of Douglas) lies between uterus and rectum and communicates with the peritoneal cavity. The space of Retzius, the paravesical spaces and the pararectal spaces are extraperitoneal."
]);
  var original=(w.P1_NOTES||[]).find(function(n){return n.title===title;});
  if(original)original.src += "; Surgical spaces of the female pelvis";
})(window);
