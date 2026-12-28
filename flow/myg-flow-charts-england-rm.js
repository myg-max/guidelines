/* Flow Charts library v1 - shared viewer for the 77 redrawn guideline flow diagrams.
   Surfaces: My Guidelines (guidelines), Algorithms & Flowcharts (algorithms),
   MRCOG Question Bank (part2), MRCOG Part 3 OSCE and Viva (part3).
   Favourites are stored per surface (localStorage key flowFav:<surface>). No gating here:
   whoever passed the app's own access gate sees the whole library. */
(function(){
"use strict";
var MAN=window.FLOW_MANIFEST||[];
if(!MAN.length)return;
var BASE='/guidelines/flow/release/';
var wrappedCharts=["england-cervical-screening-1","england-cervical-screening-2","england-cervical-screening-3","england-cervical-screening-4","recurrent-miscarriage-card-1","recurrent-miscarriage-card-2","recurrent-miscarriage-card-3","abnormal-amniotic-fluid-assessment","acute-fatty-liver-of-pregnancy","adolescent-heavy-menstrual-bleeding","androgen-excess-initial-workup","borderline-ovarian-tumours-fertility","endometrioma-fertility-surgery","failed-pelvic-sentinel-node-mapping","hrt-unscheduled-bleeding","hydrops-fetal-assessment","lam-postpartum","lynch-testing-endometrial-cancer","ovarian-torsion-urgent","peripartum-hyponatraemia","persistent-hcg-assay-check","pessary-choice-follow-up","postmenopausal-bleeding-referral","pregnancy-unknown-location","premature-ovarian-insufficiency-diagnosis","recurrent-miscarriage-genetic-testing","tubo-ovarian-abscess","vulvovaginal-lump-differentiation","maternal-stroke-first-response","red-cell-alloimmunisation-pregnancy","postpartum-perineal-wound-breakdown","recurrent-vulvovaginal-candidiasis-diagnosis","term-breech-recognition","postcoital-bleeding-assessment"];
// Approved Facebook G60 masters use the existing topic viewer and the same
// image as the daily banner. Add a row only after clinical and publication review.
var topicArchive = [
 {"slug":"tog-70059-fetal-medicine-00","topic_url":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059","title":"01/10: Cover: Fetal Medicine","subtitle":"Original clinical teaching by Dr. Mostafa ElGendy, MRCOG.","category":"tog","code":"TOG 2026","guideline_title":"Spotlight on fetal medicine","app_group":"The Obstetrician & Gynaecologist","source_line":"Spotlight on fetal medicine. The Obstetrician & Gynaecologist. October 2026. DOI: 10.1111/tog.70059.","source_urls":["https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059"],"source_links":[{"label":"Open the TOG article","url":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059"}],"cross_references":[],"keywords":["fetal medicine","Cover: Fetal Medicine"],"asset_sha256":"7a11d3c3a7579a69de11083be8e7089260a8a0b7839fdb7914afd175bc3dbe64"},
 {"slug":"tog-70059-fetal-medicine-01","topic_url":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059","title":"02/10: AI in the anomaly scan","subtitle":"Original clinical teaching by Dr. Mostafa ElGendy, MRCOG.","category":"tog","code":"TOG 2026","guideline_title":"Spotlight on fetal medicine","app_group":"The Obstetrician & Gynaecologist","source_line":"Spotlight on fetal medicine. The Obstetrician & Gynaecologist. October 2026. DOI: 10.1111/tog.70059.","source_urls":["https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059"],"source_links":[{"label":"Open the TOG article","url":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059"}],"cross_references":[],"keywords":["fetal medicine","AI in the anomaly scan"],"asset_sha256":"b0535d7fcd3531fd357a7fa7db6f356f7e4488686f524165a8d7072da1ebd9f7"},
 {"slug":"tog-70059-fetal-medicine-02","topic_url":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059","title":"03/10: Small does not always mean FGR","subtitle":"Original clinical teaching by Dr. Mostafa ElGendy, MRCOG.","category":"tog","code":"TOG 2026","guideline_title":"Spotlight on fetal medicine","app_group":"The Obstetrician & Gynaecologist","source_line":"Spotlight on fetal medicine. The Obstetrician & Gynaecologist. October 2026. DOI: 10.1111/tog.70059.","source_urls":["https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059"],"source_links":[{"label":"Open the TOG article","url":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059"}],"cross_references":[],"keywords":["fetal medicine","Small does not always mean FGR"],"asset_sha256":"baf48c246b8a034490f13d1b973918e7e95163a92831497d92a2db2954310ed0"},
 {"slug":"tog-70059-fetal-medicine-03","topic_url":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059","title":"04/10: cfDNA: a screening result, not a fetal diagnosis","subtitle":"Original clinical teaching by Dr. Mostafa ElGendy, MRCOG.","category":"tog","code":"TOG 2026","guideline_title":"Spotlight on fetal medicine","app_group":"The Obstetrician & Gynaecologist","source_line":"Spotlight on fetal medicine. The Obstetrician & Gynaecologist. October 2026. DOI: 10.1111/tog.70059.","source_urls":["https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059"],"source_links":[{"label":"Open the TOG article","url":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059"}],"cross_references":[],"keywords":["fetal medicine","cfDNA: a screening result, not a fetal diagnosis"],"asset_sha256":"1b1bbd9fb7f877b7b67de9b0743edd24fd9dcf7ab3176078b36d0e9f8da09bf9"},
 {"slug":"tog-70059-fetal-medicine-04","topic_url":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059","title":"05/10: When to consider fetal exome","subtitle":"Original clinical teaching by Dr. Mostafa ElGendy, MRCOG.","category":"tog","code":"TOG 2026","guideline_title":"Spotlight on fetal medicine","app_group":"The Obstetrician & Gynaecologist","source_line":"Spotlight on fetal medicine. The Obstetrician & Gynaecologist. October 2026. DOI: 10.1111/tog.70059.","source_urls":["https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059"],"source_links":[{"label":"Open the TOG article","url":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059"}],"cross_references":[],"keywords":["fetal medicine","When to consider fetal exome"],"asset_sha256":"fda6c8372738f9ca02a2700ef3e7bee6085b9ac059b0fad96ae401b1d16b0438"},
 {"slug":"tog-70059-fetal-medicine-05","topic_url":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059","title":"06/10: Neurosonography first. MRI for a specific question.","subtitle":"Original clinical teaching by Dr. Mostafa ElGendy, MRCOG.","category":"tog","code":"TOG 2026","guideline_title":"Spotlight on fetal medicine","app_group":"The Obstetrician & Gynaecologist","source_line":"Spotlight on fetal medicine. The Obstetrician & Gynaecologist. October 2026. DOI: 10.1111/tog.70059.","source_urls":["https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059"],"source_links":[{"label":"Open the TOG article","url":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059"}],"cross_references":[],"keywords":["fetal medicine","Neurosonography first. MRI for a specific question."],"asset_sha256":"56e850394cc73d88d5733403cf18c423b584060d8b2535544325d8d4a58aaa75"},
 {"slug":"tog-70059-fetal-medicine-06","topic_url":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059","title":"07/10: CMV: preventing transmission is not the same as treating fetal injury","subtitle":"Original clinical teaching by Dr. Mostafa ElGendy, MRCOG.","category":"tog","code":"TOG 2026","guideline_title":"Spotlight on fetal medicine","app_group":"The Obstetrician & Gynaecologist","source_line":"Spotlight on fetal medicine. The Obstetrician & Gynaecologist. October 2026. DOI: 10.1111/tog.70059.","source_urls":["https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059"],"source_links":[{"label":"Open the TOG article","url":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059"}],"cross_references":[],"keywords":["fetal medicine","CMV: preventing transmission is not the same as treating fetal injury"],"asset_sha256":"85b532172adc4feec18bc16c725af3f268904497c81f3ffc8f1ad54e7de167e2"},
 {"slug":"tog-70059-fetal-medicine-07","topic_url":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059","title":"08/10: Shared placenta, different fetal procedures","subtitle":"Original clinical teaching by Dr. Mostafa ElGendy, MRCOG.","category":"tog","code":"TOG 2026","guideline_title":"Spotlight on fetal medicine","app_group":"The Obstetrician & Gynaecologist","source_line":"Spotlight on fetal medicine. The Obstetrician & Gynaecologist. October 2026. DOI: 10.1111/tog.70059.","source_urls":["https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059"],"source_links":[{"label":"Open the TOG article","url":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059"}],"cross_references":[],"keywords":["fetal medicine","Shared placenta, different fetal procedures"],"asset_sha256":"a979f379d720aae0da71914723f74dbeab6945a0065f1e2084f346a1cb76ec4f"},
 {"slug":"tog-70059-fetal-medicine-08","topic_url":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059","title":"09/10: Fetal surgery: who benefits, and at what cost?","subtitle":"Original clinical teaching by Dr. Mostafa ElGendy, MRCOG.","category":"tog","code":"TOG 2026","guideline_title":"Spotlight on fetal medicine","app_group":"The Obstetrician & Gynaecologist","source_line":"Spotlight on fetal medicine. The Obstetrician & Gynaecologist. October 2026. DOI: 10.1111/tog.70059.","source_urls":["https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059"],"source_links":[{"label":"Open the TOG article","url":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059"}],"cross_references":[],"keywords":["fetal medicine","Fetal surgery: who benefits, and at what cost?"],"asset_sha256":"561710a6a0e93083ba7b7b0a81fb59c7ad1186eb90f406de73970ba35bd6101c"},
 {"slug":"tog-70059-fetal-medicine-09","topic_url":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059","title":"10/10: Quick recap: Fetal medicine in five points","subtitle":"Original clinical teaching by Dr. Mostafa ElGendy, MRCOG.","category":"tog","code":"TOG 2026","guideline_title":"Spotlight on fetal medicine","app_group":"The Obstetrician & Gynaecologist","source_line":"Spotlight on fetal medicine. The Obstetrician & Gynaecologist. October 2026. DOI: 10.1111/tog.70059.","source_urls":["https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059"],"source_links":[{"label":"Open the TOG article","url":"https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/tog.70059"}],"cross_references":[],"keywords":["fetal medicine","Quick recap: Fetal medicine in five points"],"asset_sha256":"c0e0bb4810b545fa4b00675cea48fe60ffd53577479b8f893d2640446092e089"},
 {"slug":"chart-fb-20261213-pul-algorithm-2","topic_url":"https://www.nice.org.uk/guidance/ng126/","title":"Pregnancy of unknown location: initial assessment and safety-netting","subtitle":"Original Algorithm 2 educational companion by Dr. Mostafa ElGendy, MRCOG.","category":"nice","code":"NICE NG126","guideline_title":"Ectopic pregnancy and miscarriage: diagnosis and initial management","app_group":"Early pregnancy and gynaecology","source_line":"NICE NG126 recommendations 1.4.1 and 1.8.1–1.8.6. This chart covers initial assessment and safety-netting; see 1.8.7–1.8.10 for interpreting serial hCG and choosing follow-up.","source_urls":["https://www.nice.org.uk/guidance/ng126/chapter/symptoms-and-signs-of-ectopic-pregnancy-and-initial-assessment","https://www.nice.org.uk/guidance/ng126/chapter/diagnosis-of-viable-intrauterine-pregnancy-and-of-tubal-ectopic-pregnancy"],"source_links":[{"url":"https://www.nice.org.uk/guidance/ng126/chapter/symptoms-and-signs-of-ectopic-pregnancy-and-initial-assessment","label":"NICE NG126: initial assessment"},{"url":"https://www.nice.org.uk/guidance/ng126/chapter/diagnosis-of-viable-intrauterine-pregnancy-and-of-tubal-ectopic-pregnancy","label":"NICE NG126: diagnosis and hCG follow-up"}],"cross_references":[],"keywords":["pregnancy of unknown location","PUL","ectopic pregnancy","initial assessment","safety-netting","hCG","Algorithm 2"],"asset_sha256":"d323192f467237534eac576b96513b22df2a8763f01db105d6e5840516b251a8","publish_record":"https://www.facebook.com/1587736961080629_122110723749566524"},
 {"slug":"g60-004-ng207","topic_url":"https://www.nice.org.uk/guidance/ng207/","title":"Guideline in 60 seconds: Induction from 41 Weeks","subtitle":"Clinical revision card","category":"nice","code":"NICE NG207","guideline_title":"Inducing labour","app_group":"Intrapartum","source_line":"NICE NG207, recommendations 1.2.3–1.2.4 and 1.2.6–1.2.9.","source_urls":["https://www.nice.org.uk/guidance/ng207/chapter/Recommendations"],"cross_references":[],"keywords":["Guideline in 60 seconds","G60","Induction from 41 Weeks"],"publish_record":"https://www.facebook.com/1587736961080629_122112221589566524","asset_sha256":"0ca9e696bda5e2e989640ced6a4c705a16be78ee811455e1d6c25eea0876b466"},
 {"slug":"g60-005-ng25","topic_url":"https://www.nice.org.uk/guidance/ng25/","title":"Guideline in 60 seconds: Antenatal corticosteroids","subtitle":"Clinical revision card","category":"nice","code":"NICE NG25","guideline_title":"Preterm labour and birth","app_group":"Intrapartum","source_line":"NICE NG25, recommendations 1.9.1–1.9.6.","source_urls":["https://www.nice.org.uk/guidance/ng25/chapter/Recommendations#maternal-corticosteroids"],"cross_references":[],"keywords":["Guideline in 60 seconds","G60","Antenatal corticosteroids"],"publish_record":"https://www.facebook.com/1587736961080629_122112743787566524","asset_sha256":"a40743652458f4c85b4eb6ac994c49689e7178a5c03d1d6b000c01787e6d70b9"},
 {"slug":"g60-006-azoospermia","topic_url":"https://obgyn.onlinelibrary.wiley.com/doi/10.1111/tog.70043","title":"Guideline in 60 seconds: Management of Azoospermia","subtitle":"Clinical revision card","category":"tog","code":"TOG 2026","guideline_title":"Management of azoospermia","app_group":"The Obstetrician & Gynaecologist","source_line":"Raza et al., The Obstetrician & Gynaecologist (2026).","source_urls":["https://obgyn.onlinelibrary.wiley.com/doi/10.1111/tog.70043"],"cross_references":[],"keywords":["Guideline in 60 seconds","G60","Management of Azoospermia"],"publish_record":"https://www.facebook.com/1587736961080629_122113103097566524","asset_sha256":"75f9298ded2a289d99ac4a68db99015961f08fbb0ab5cdc5795200915dd4a972"},
 {"slug":"g60-fb-20261213-ng88","topic_url":"https://www.nice.org.uk/guidance/ng88/","title":"Guideline in 60 seconds: Heavy Menstrual Bleeding","subtitle":"Clinical revision card","category":"nice","code":"NICE NG88","guideline_title":"Heavy menstrual bleeding: assessment and management","app_group":"Early pregnancy and gynaecology","source_line":"NICE NG88, recommendations 1.2.6, 1.3.4, 1.3.10–1.3.11, 1.5.2 and 1.5.7–1.5.8.","source_urls":["https://www.nice.org.uk/guidance/ng88/chapter/Recommendations"],"cross_references":[],"keywords":["Guideline in 60 seconds: Heavy Menstrual Bleeding","educational chart"],"publish_record":"https://www.facebook.com/1587736961080629_122110697559566524","asset_sha256":"7b134b654a04931eb18ff6789e87ebc47d75fe2b338b405b9b451dd79a219bec"},
 {"slug":"g60-fb-20261214-ng123","topic_url":"https://www.nice.org.uk/guidance/ng123/","title":"Guideline in 60 seconds: Urinary Incontinence","subtitle":"Clinical revision card","category":"nice","code":"NICE NG123","guideline_title":"Urinary incontinence and pelvic organ prolapse in women: management","app_group":"Urogynaecology","source_line":"NICE NG123, recommendations 1.3.1, 1.3.5, 1.3.13, 1.3.15–1.3.16 and 1.4.4–1.4.5.","source_urls":["https://www.nice.org.uk/guidance/ng123/chapter/Recommendations"],"cross_references":[],"keywords":["Guideline in 60 seconds: Urinary Incontinence","educational chart"],"publish_record":"https://www.facebook.com/1587736961080629_122111104941566524","asset_sha256":"2f3197dba21ff0dc50cf55171e077b35a5a2d0dc6621aa7ce404bcb90358adbf"},
 {"slug":"chart-fb-20261219-hrt-ng23","topic_url":"https://www.nice.org.uk/guidance/ng23/","title":"Unscheduled bleeding on HRT","subtitle":"Clinical revision card","category":"nice","code":"NICE NG23","guideline_title":"Menopause: identification and management","app_group":"Early pregnancy and gynaecology","source_line":"NICE NG23, 1.8.4–1.8.5; BMS joint guideline: offer urgent transvaginal ultrasound (within 6 weeks) for prolonged/heavy bleeding irrespective of when systemic HRT was started or changed.","source_urls":["https://www.nice.org.uk/guidance/NG23/chapter/recommendations","https://thebms.org.uk/publications/bms-guidelines/management-of-unscheduled-bleeding-on-hormone-replacement-therapy-hrt/"],"cross_references":[],"keywords":["Unscheduled bleeding on HRT","educational chart"],"publish_record":"https://www.facebook.com/1587736961080629_122113185813566524","asset_sha256":"d27df82fc76dc7c9825c320f7f049fbc04e430a7ae9032070875655bea82501d"},
 {"slug":"g60-003-ng235","topic_url":"https://www.nice.org.uk/guidance/ng235/","title":"Guideline in 60 seconds: Postpartum Haemorrhage","subtitle":"Clinical revision card","category":"nice","code":"NICE NG235 + WHO 2025","guideline_title":"Intrapartum care","app_group":"Intrapartum","source_line":"NICE NG235 1.10.11 and 1.10.13; WHO 2025, recommendations 15, 22, 24, 27, 29, 39 and 41. Use the full guideline and local protocol for emergency management.","source_urls":["https://www.nice.org.uk/guidance/NG235/chapter/recommendations","https://www.who.int/publications/i/item/9789240115637"],"cross_references":[],"keywords":["Guideline in 60 seconds: Postpartum Haemorrhage","educational chart"],"publish_record":"https://www.facebook.com/1587736961080629_122110320435566524","asset_sha256":"c84159c6cd245f0c95249596a3dd2010e467b936abe091800583bdf95fb8058c"},
 {"slug":"chart-fb-20261220-fertility-01-ivf","topic_url":"https://www.nice.org.uk/guidance/ng257/","title":"NICE fertility 1/6: Who gets IVF?","subtitle":"Selected changes from the 2016 CG156 update to NG257 (2026).","category":"nice","code":"NICE NG257","guideline_title":"Fertility problems: assessment and treatment","app_group":"Early pregnancy and gynaecology","source_line":"Original educational comparison by Dr. Mostafa ElGendy, MRCOG. Current source: NG257 1.39.2–1.39.9. CG156 is shown for historical comparison only.","source_urls":["https://www.nice.org.uk/guidance/ng257/","https://www.nice.org.uk/guidance/ng257/resources/fertility-problems-assessment-and-treatment-pdf-66144022104517","https://www.ncbi.nlm.nih.gov/books/NBK554709/"],"cross_references":[],"keywords":["NICE fertility","Who gets IVF?","IVF access and cycle offers"],"publish_record":"https://www.facebook.com/1587736961080629_122113650987566524","asset_sha256":"fe77faa85d9fea2786415a66b04a4d92f5ce2a2cd6a619fe242454fdb733c6b9"},
 {"slug":"chart-fb-20261220-fertility-02-iui","topic_url":"https://www.nice.org.uk/guidance/ng257/","title":"NICE fertility 2/6: When to consider IUI","subtitle":"Selected changes from the 2016 CG156 update to NG257 (2026).","category":"nice","code":"NICE NG257","guideline_title":"Fertility problems: assessment and treatment","app_group":"Early pregnancy and gynaecology","source_line":"Original educational comparison by Dr. Mostafa ElGendy, MRCOG. Current source: NG257 1.36 and 1.38. CG156 is shown for historical comparison only.","source_urls":["https://www.nice.org.uk/guidance/ng257/","https://www.nice.org.uk/guidance/ng257/resources/fertility-problems-assessment-and-treatment-pdf-66144022104517","https://www.ncbi.nlm.nih.gov/books/NBK554709/"],"cross_references":[],"keywords":["NICE fertility","When to consider IUI","Unexplained infertility and endometriosis"],"publish_record":"https://www.facebook.com/1587736961080629_122113650987566524","asset_sha256":"326db92b087408177b78cbe518e226df5814438e99febc9551df9f9cd4301506"},
 {"slug":"chart-fb-20261220-fertility-03-tests","topic_url":"https://www.nice.org.uk/guidance/ng257/","title":"NICE fertility 3/6: Tests and timing","subtitle":"Selected changes from the 2016 CG156 update to NG257 (2026).","category":"nice","code":"NICE NG257","guideline_title":"Fertility problems: assessment and treatment","app_group":"Early pregnancy and gynaecology","source_line":"Original educational comparison by Dr. Mostafa ElGendy, MRCOG. Current source: NG257 1.16.7 and 1.18.3–1.18.5. CG156 is shown for historical comparison only.","source_urls":["https://www.nice.org.uk/guidance/ng257/","https://www.nice.org.uk/guidance/ng257/resources/fertility-problems-assessment-and-treatment-pdf-66144022104517","https://www.ncbi.nlm.nih.gov/books/NBK554709/"],"cross_references":[],"keywords":["NICE fertility","Tests and timing","Investigation timelines and ovarian reserve"],"publish_record":"https://www.facebook.com/1587736961080629_122113650987566524","asset_sha256":"6c50fc92bc4749dbdb24a77e7552d6684fd9434dce0f1ffdf93f3b5e4af552a8"},
 {"slug":"chart-fb-20261220-fertility-04-male-factor","topic_url":"https://www.nice.org.uk/guidance/ng257/","title":"NICE fertility 4/6: Male-factor infertility","subtitle":"Selected changes from the 2016 CG156 update to NG257 (2026).","category":"nice","code":"NICE NG257","guideline_title":"Fertility problems: assessment and treatment","app_group":"Early pregnancy and gynaecology","source_line":"Original educational comparison by Dr. Mostafa ElGendy, MRCOG. Current source: NG257 1.17.7 and 1.28.1. CG156 is shown for historical comparison only.","source_urls":["https://www.nice.org.uk/guidance/ng257/","https://www.nice.org.uk/guidance/ng257/resources/fertility-problems-assessment-and-treatment-pdf-66144022104517","https://www.ncbi.nlm.nih.gov/books/NBK554709/"],"cross_references":[],"keywords":["NICE fertility","Male-factor infertility","Varicocele and Y chromosome microdeletions"],"publish_record":"https://www.facebook.com/1587736961080629_122113650987566524","asset_sha256":"b5376d9c6a58305b4512e0fa154529003148ea3ddf24bf7cb591cd5b233cba5d"},
 {"slug":"chart-fb-20261220-fertility-05-ovulation-tubes-preservation","topic_url":"https://www.nice.org.uk/guidance/ng257/","title":"NICE fertility 5/6: Ovulation, tubes and fertility preservation","subtitle":"Selected changes from the 2016 CG156 update to NG257 (2026).","category":"nice","code":"NICE NG257","guideline_title":"Fertility problems: assessment and treatment","app_group":"Early pregnancy and gynaecology","source_line":"Original educational comparison by Dr. Mostafa ElGendy, MRCOG. Current source: NG257 1.32, 1.34 and 1.53. CG156 is shown for historical comparison only.","source_urls":["https://www.nice.org.uk/guidance/ng257/","https://www.nice.org.uk/guidance/ng257/resources/fertility-problems-assessment-and-treatment-pdf-66144022104517","https://www.ncbi.nlm.nih.gov/books/NBK554709/"],"cross_references":[],"keywords":["NICE fertility","Ovulation, tubes and fertility preservation","Hyperprolactinaemia, hydrosalpinx and preservation"],"publish_record":"https://www.facebook.com/1587736961080629_122113650987566524","asset_sha256":"d1521aab7c0d2a3f5de6b7f8beb4f430a9fb4b5e5590be884ea662c4557cb48e"},
 {"slug":"chart-fb-20261220-fertility-06-icsi-add-ons","topic_url":"https://www.nice.org.uk/guidance/ng257/","title":"NICE fertility 6/6: ICSI and IVF add-ons","subtitle":"Selected changes from the 2016 CG156 update to NG257 (2026).","category":"nice","code":"NICE NG257","guideline_title":"Fertility problems: assessment and treatment","app_group":"Early pregnancy and gynaecology","source_line":"Original educational comparison by Dr. Mostafa ElGendy, MRCOG. Current source: NG257 1.40.1 and 1.50. CG156 is shown for historical comparison only.","source_urls":["https://www.nice.org.uk/guidance/ng257/","https://www.nice.org.uk/guidance/ng257/resources/fertility-problems-assessment-and-treatment-pdf-66144022104517","https://www.ncbi.nlm.nih.gov/books/NBK554709/"],"cross_references":[],"keywords":["NICE fertility","ICSI and IVF add-ons","ICSI indications and selected add-ons"],"publish_record":"https://www.facebook.com/1587736961080629_122113650987566524","asset_sha256":"c70d4b0a3be61cd910dfd6d4673ccf0569e2b8c18dc465291a241611deb735a5"},
 {"slug":"chart-nice-ng257-fertility-comparison","topic_url":"https://www.nice.org.uk/guidance/ng257/","title":"NICE fertility: quick comparison (CG156 vs NG257)","subtitle":"Selected changes from the 2016 CG156 update to NG257 (2026). Local IVF funding rules may differ.","category":"nice","code":"NICE NG257","guideline_title":"Fertility problems: assessment and treatment","app_group":"Early pregnancy and gynaecology","source_line":"Original educational comparison by Dr. Mostafa ElGendy. NICE NG257 sections 1.18, 1.28, 1.32, 1.38–1.39 and 1.50. CG156 is shown for historical comparison only.","source_urls":["https://www.nice.org.uk/guidance/ng257/","https://www.nice.org.uk/guidance/ng257/resources/fertility-problems-assessment-and-treatment-pdf-66144022104517","https://www.nice.org.uk/guidance/cg156"],"source_links":[{"label":"NICE NG257: current guidance","url":"https://www.nice.org.uk/guidance/ng257/"},{"label":"NICE NG257: full recommendations (PDF)","url":"https://www.nice.org.uk/guidance/ng257/resources/fertility-problems-assessment-and-treatment-pdf-66144022104517"},{"label":"NICE CG156: previous guidance (superseded)","url":"https://www.nice.org.uk/guidance/cg156"}],"cross_references":[],"keywords":["fertility","quick comparison","CG156","NG257"],"asset_sha256":"219e849d57bbd6e0af69346bac6661540db1780d3dabed61d544fc1b23e5ca92"},
 {"slug":"g60-007-unexplained-infertility","topic_url":"https://www.nice.org.uk/guidance/ng257/","title":"Guideline in 60 seconds: Unexplained infertility","subtitle":"Clinical revision card","category":"nice","code":"NICE NG257 + TOG 2026","guideline_title":"Fertility problems: assessment and treatment","app_group":"Early pregnancy and gynaecology","source_line":"NICE NG257, recommendations 1.18.3–1.18.4, 1.18.7 and 1.38.1–1.38.3; Raperport et al., The Obstetrician & Gynaecologist (2026), section 4.3.","source_urls":["https://www.nice.org.uk/guidance/ng257/chapter/investigation-of-fertility-problems-and-management-strategies","https://www.nice.org.uk/guidance/ng257/resources/fertility-problems-assessment-and-treatment-pdf-66144022104517","https://obgyn.onlinelibrary.wiley.com/doi/10.1111/tog.70037"],"cross_references":[],"keywords":["Guideline in 60 seconds","G60","Unexplained infertility"],"publish_record":"https://www.facebook.com/1587736961080629_122113538439566524","asset_sha256":"edb70e3d3d55a5e198bab784bbba349b304bbe66dd595b7afde1a46c42d9332c"},
 {"slug":"g60-008-caesarean-infection-prevention","topic_url":"https://www.nice.org.uk/guidance/ng192/","title":"Guideline in 60 seconds: Infection prevention at caesarean birth","subtitle":"Original educational revision card by Dr. Mostafa ElGendy, MRCOG.","category":"nice","code":"NICE NG192","guideline_title":"Caesarean birth","app_group":"Intrapartum care","source_line":"NICE NG192 recommendations 1.4.24–1.4.25 and 1.4.43–1.4.45. For chlorhexidine contraindications, alternative skin preparations and diathermy precautions, see the linked NICE surgical site infections guideline (NG125).","source_urls":["https://www.nice.org.uk/guidance/ng192/chapter/recommendations","https://www.nice.org.uk/guidance/ng125/chapter/Recommendations"],"source_links":[{"url":"https://www.nice.org.uk/guidance/ng192/chapter/recommendations","label":"NICE NG192: Caesarean birth"},{"url":"https://www.nice.org.uk/guidance/ng125/chapter/Recommendations","label":"NICE NG125: Surgical site infections"}],"cross_references":[],"keywords":["caesarean birth","infection prevention","antibiotic prophylaxis","skin preparation","vaginal preparation","ruptured membranes"],"asset_sha256":"f76c353f8888b3add781abcda4b0e8394528c722ba6b7426c5bf7b345e25488a","publish_record":"https://www.facebook.com/1587736961080629_122113813581566524"},
 {"slug":"chart-fb-20261220-ureter-01","topic_url":"https://doi.org/10.1111/tog.70056","title":"01/13: Mind the Ureter: cover","subtitle":"Original teaching material by Dr. Mostafa ElGendy, MRCOG.","category":"tog","code":"TOG 2026","guideline_title":"Mind the Ureter","app_group":"The Obstetrician & Gynaecologist","source_line":"Mitchell et al., TOG 28(4):199–204. DOI: 10.1111/tog.70056. TOG teaching review and article citation.","source_urls":["https://doi.org/10.1111/tog.70056"],"source_links":[{"url":"https://doi.org/10.1111/tog.70056","label":"Open the TOG article"}],"cross_references":[],"keywords":["ureter","Mind the Ureter: cover"],"asset_sha256":"f64c5a776a21221fda1ad3d84bad47d4ff375a3150a105894b2fec53c7ee2c15","publish_record":"https://www.facebook.com/1587736961080629_122113567413566524"},
 {"slug":"chart-fb-20261220-ureter-02","topic_url":"https://doi.org/10.1111/tog.70056","title":"02/13: Why ureteric injury matters","subtitle":"Original teaching material by Dr. Mostafa ElGendy, MRCOG.","category":"tog","code":"TOG 2026","guideline_title":"Mind the Ureter","app_group":"The Obstetrician & Gynaecologist","source_line":"Mitchell et al., TOG 28(4):199–204. DOI: 10.1111/tog.70056. TOG section 2.","source_urls":["https://doi.org/10.1111/tog.70056"],"source_links":[{"url":"https://doi.org/10.1111/tog.70056","label":"Open the TOG article"}],"cross_references":[],"keywords":["ureter","Why ureteric injury matters"],"asset_sha256":"98200432ec8c55abee592727a26d85223dea326062de2758bc9c5c29f25ea5d7","publish_record":"https://www.facebook.com/1587736961080629_122113567413566524"},
 {"slug":"chart-fb-20261220-ureter-03","topic_url":"https://doi.org/10.1111/tog.70056","title":"03/13: Ureteric anatomy and blood supply","subtitle":"Original teaching material by Dr. Mostafa ElGendy, MRCOG.","category":"tog","code":"TOG 2026","guideline_title":"Mind the Ureter","app_group":"The Obstetrician & Gynaecologist","source_line":"Mitchell et al., TOG 28(4):199–204. DOI: 10.1111/tog.70056. TOG section 3.","source_urls":["https://doi.org/10.1111/tog.70056"],"source_links":[{"url":"https://doi.org/10.1111/tog.70056","label":"Open the TOG article"}],"cross_references":[],"keywords":["ureter","Ureteric anatomy and blood supply"],"asset_sha256":"09d35ef93e67c0db1fd709949a6653f3502baf0da7ce47e87464b89c6380d015","publish_record":"https://www.facebook.com/1587736961080629_122113567413566524"},
 {"slug":"chart-tog-70056-danger-points","title":"04/13: Ureteric injury: four danger points","source_line":"Original teaching schematic from Dr. Mostafa ElGendy’s slide 4. Based on Mitchell et al., TOG 2026, sections 3–4. The measurements are anatomical landmarks, not safe margins.","keywords":["ureteric injury","danger points","pelvic brim","uterine vessels","vaginal vault"],"topic_url":"https://doi.org/10.1111/tog.70056","subtitle":"Original teaching illustration from a TOG Tips and Techniques review, not a Green-top guideline","category":"tog","code":"TOG 2026","guideline_title":"‘Mind the Ureter’: Tips and Tricks for Ureteric Tracking in Gynaecological Surgery","app_group":"The Obstetrician & Gynaecologist","source_urls":["https://doi.org/10.1111/tog.70056"],"source_links":[{"url":"https://doi.org/10.1111/tog.70056","label":"Open the TOG article"}],"cross_references":[],"asset_sha256":"b3d1f93cb95185021edfe0ef0362ce7c381df42eab1fefdc6abe83808eec03c7","publish_record":"https://www.facebook.com/1587736961080629_122113567413566524"},
 {"slug":"chart-fb-20261220-ureter-05","topic_url":"https://doi.org/10.1111/tog.70056","title":"05/13: Exposure and identifying the ureter","subtitle":"Original teaching material by Dr. Mostafa ElGendy, MRCOG.","category":"tog","code":"TOG 2026","guideline_title":"Mind the Ureter","app_group":"The Obstetrician & Gynaecologist","source_line":"Mitchell et al., TOG 28(4):199–204. DOI: 10.1111/tog.70056. TOG section 4.","source_urls":["https://doi.org/10.1111/tog.70056"],"source_links":[{"url":"https://doi.org/10.1111/tog.70056","label":"Open the TOG article"}],"cross_references":[],"keywords":["ureter","Exposure and identifying the ureter"],"asset_sha256":"1f9c7a66e024c8e1383fa0484aa2f75f57943596c5ffd8059d4d6a3052ac6651","publish_record":"https://www.facebook.com/1587736961080629_122113567413566524"},
 {"slug":"chart-fb-20261220-ureter-06","topic_url":"https://doi.org/10.1111/tog.70056","title":"06/13: Medial or lateral ureterolysis","subtitle":"Original teaching material by Dr. Mostafa ElGendy, MRCOG.","category":"tog","code":"TOG 2026","guideline_title":"Mind the Ureter","app_group":"The Obstetrician & Gynaecologist","source_line":"Mitchell et al., TOG 28(4):199–204. DOI: 10.1111/tog.70056. TOG section 4.","source_urls":["https://doi.org/10.1111/tog.70056"],"source_links":[{"url":"https://doi.org/10.1111/tog.70056","label":"Open the TOG article"}],"cross_references":[],"keywords":["ureter","Medial or lateral ureterolysis"],"asset_sha256":"ff2ae1a2c6add9c9933da0fd5ac092c095947705944969903bdf27f54d5e5ed9","publish_record":"https://www.facebook.com/1587736961080629_122113567413566524"},
 {"slug":"chart-tog-70056-pararectal-spaces","title":"07/13: Ureteric landmarks: Okabayashi and Latzko spaces","source_line":"Original teaching schematic from Dr. Mostafa ElGendy’s slide 7. Based on Mitchell et al., TOG 2026, section 4. Schematic, not to scale.","keywords":["ureterolysis","pararectal spaces","Okabayashi","Latzko","deep planes"],"topic_url":"https://doi.org/10.1111/tog.70056","subtitle":"Original teaching illustration from a TOG Tips and Techniques review, not a Green-top guideline","category":"tog","code":"TOG 2026","guideline_title":"‘Mind the Ureter’: Tips and Tricks for Ureteric Tracking in Gynaecological Surgery","app_group":"The Obstetrician & Gynaecologist","source_urls":["https://doi.org/10.1111/tog.70056"],"source_links":[{"url":"https://doi.org/10.1111/tog.70056","label":"Open the TOG article"}],"cross_references":[],"asset_sha256":"b62b854abc0d8c27499c74554334f28e9b92633388a5e2328b1bb19352c3bf82","publish_record":"https://www.facebook.com/1587736961080629_122113567413566524"},
 {"slug":"chart-fb-20261220-ureter-08","topic_url":"https://doi.org/10.1111/tog.70056","title":"08/13: Adjuncts: sling and catheter","subtitle":"Original teaching material by Dr. Mostafa ElGendy, MRCOG.","category":"tog","code":"TOG 2026","guideline_title":"Mind the Ureter","app_group":"The Obstetrician & Gynaecologist","source_line":"Mitchell et al., TOG 28(4):199–204. DOI: 10.1111/tog.70056. TOG sections 5.1–5.2.","source_urls":["https://doi.org/10.1111/tog.70056"],"source_links":[{"url":"https://doi.org/10.1111/tog.70056","label":"Open the TOG article"}],"cross_references":[],"keywords":["ureter","Adjuncts: sling and catheter"],"asset_sha256":"e699b957dad47ba3019c900ed22a5d225e2275564852abbac3f11635dd742168","publish_record":"https://www.facebook.com/1587736961080629_122113567413566524"},
 {"slug":"chart-fb-20261220-ureter-09","topic_url":"https://doi.org/10.1111/tog.70056","title":"09/13: Adjuncts: ICG, ultrasound and AI","subtitle":"Original teaching material by Dr. Mostafa ElGendy, MRCOG.","category":"tog","code":"TOG 2026","guideline_title":"Mind the Ureter","app_group":"The Obstetrician & Gynaecologist","source_line":"Mitchell et al., TOG 28(4):199–204. DOI: 10.1111/tog.70056. TOG sections 5.3–5.5.","source_urls":["https://doi.org/10.1111/tog.70056"],"source_links":[{"url":"https://doi.org/10.1111/tog.70056","label":"Open the TOG article"}],"cross_references":[],"keywords":["ureter","Adjuncts: ICG, ultrasound and AI"],"asset_sha256":"469ff655e43a9c3ef6958eee45e4fdd85426f4642cceb779f5d53e20d13536bc","publish_record":"https://www.facebook.com/1587736961080629_122113567413566524"},
 {"slug":"chart-fb-20261220-ureter-10","topic_url":"https://doi.org/10.1111/tog.70056","title":"10/13: Re-establishing orientation in a difficult field","subtitle":"Original teaching material by Dr. Mostafa ElGendy, MRCOG.","category":"tog","code":"TOG 2026","guideline_title":"Mind the Ureter","app_group":"The Obstetrician & Gynaecologist","source_line":"Mitchell et al., TOG 28(4):199–204. DOI: 10.1111/tog.70056. Teaching synthesis of TOG sections 4–6.","source_urls":["https://doi.org/10.1111/tog.70056"],"source_links":[{"url":"https://doi.org/10.1111/tog.70056","label":"Open the TOG article"}],"cross_references":[],"keywords":["ureter","Re-establishing orientation in a difficult field"],"asset_sha256":"6249bafbb49d9033294f8b77a5e92dd6589f847154e16323076b15f0a966c21b","publish_record":"https://www.facebook.com/1587736961080629_122113567413566524"},
 {"slug":"chart-fb-20261220-ureter-11","topic_url":"https://doi.org/10.1111/tog.70056","title":"11/13: Key takeaways and full TOG citation","subtitle":"Original teaching material by Dr. Mostafa ElGendy, MRCOG.","category":"tog","code":"TOG 2026","guideline_title":"Mind the Ureter","app_group":"The Obstetrician & Gynaecologist","source_line":"Mitchell et al., TOG 28(4):199–204. DOI: 10.1111/tog.70056. TOG section 6 and full citation.","source_urls":["https://doi.org/10.1111/tog.70056"],"source_links":[{"url":"https://doi.org/10.1111/tog.70056","label":"Open the TOG article"}],"cross_references":[],"keywords":["ureter","Key takeaways and full TOG citation"],"asset_sha256":"1133622fe49dd70ea055937aaeba244fa668a69e9495d9b34a6c0a787cacf290","publish_record":"https://www.facebook.com/1587736961080629_122113567413566524"},
 {"slug":"chart-fb-20261220-ureter-12","topic_url":"https://doi.org/10.1111/tog.70056","title":"12/13: Supplement: Vaginal hysterectomy and prolapse surgery","subtitle":"Separately sourced clinical supplement; not part of the TOG article.","category":"tog","code":"Supplement","guideline_title":"Mind the Ureter","app_group":"The Obstetrician & Gynaecologist","source_line":"Educational addendum by Dr. Mostafa ElGendy, MRCOG. See separate clinical references; not part of Mitchell et al., DOI: 10.1111/tog.70056.","source_urls":["https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/post-hysterectomy-vaginal-vault-prolapse-green-top-guideline-no-46/","https://www.augs.org/wp-content/uploads/2025/04/American_Urogynecologic_Society_Consensus_2.pdf","https://doi.org/10.1111/tog.70056"],"source_links":[{"url":"https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/post-hysterectomy-vaginal-vault-prolapse-green-top-guideline-no-46/","label":"RCOG/BSUG GTG 46"},{"url":"https://www.augs.org/wp-content/uploads/2025/04/American_Urogynecologic_Society_Consensus_2.pdf","label":"AUGS cystoscopy consensus"},{"url":"https://doi.org/10.1111/tog.70056","label":"Related TOG article"}],"cross_references":[],"keywords":["ureter","Vaginal hysterectomy and prolapse surgery"],"asset_sha256":"92b062ea147b5ddacc875277e4fa3dd1c295c6ddfeb75e447191e15c25c698db","publish_record":"https://www.facebook.com/1587736961080629_122113567413566524"},
 {"slug":"chart-fb-20261220-ureter-13","topic_url":"https://doi.org/10.1111/tog.70056","title":"13/13: Supplement: Recognition and management of ureteric injury","subtitle":"Separately sourced clinical supplement; not part of the TOG article.","category":"tog","code":"Supplement","guideline_title":"Mind the Ureter","app_group":"The Obstetrician & Gynaecologist","source_line":"Educational addendum by Dr. Mostafa ElGendy, MRCOG. See separate clinical references; not part of Mitchell et al., DOI: 10.1111/tog.70056.","source_urls":["https://uroweb.org/guidelines/urological-trauma/chapter/urogenital-trauma-guidelines","https://www.augs.org/wp-content/uploads/2025/04/American_Urogynecologic_Society_Consensus_2.pdf","https://doi.org/10.1111/tog.70056"],"source_links":[{"url":"https://uroweb.org/guidelines/urological-trauma/chapter/urogenital-trauma-guidelines","label":"EAU ureteral trauma guidance"},{"url":"https://www.augs.org/wp-content/uploads/2025/04/American_Urogynecologic_Society_Consensus_2.pdf","label":"AUGS cystoscopy consensus"},{"url":"https://doi.org/10.1111/tog.70056","label":"Related TOG article"}],"cross_references":[],"keywords":["ureter","Recognition and management of ureteric injury"],"asset_sha256":"b680645e3cd87b83c14e4aa2a90873afbc7082b15b919c3f430403ea03ac4fd9","publish_record":"https://www.facebook.com/1587736961080629_122113567413566524"},
 {"slug":"chart-tog-12101-headache-companion","topic_url":"https://obgyn.onlinelibrary.wiley.com/doi/10.1111/tog.12101","title":"Headache in pregnancy and after birth","subtitle":"Original educational companion. Triage new or changed headache before diagnosing a primary headache. Follow local obstetric and emergency protocols.","category":"tog","code":"TOG 2014 topic","guideline_title":"Headaches in pregnancy","app_group":"The Obstetrician & Gynaecologist","source_line":"Made by Dr. Mostafa ElGendy, MRCOG. A separate, original clinical companion linked to Revell and Morrish’s 2014 TOG review; this is not a figure from that article. Current clinical references follow the TOG link.","source_urls":["https://obgyn.onlinelibrary.wiley.com/doi/10.1111/tog.12101"],"source_links":[{"label":"Open the 2014 TOG article","url":"https://obgyn.onlinelibrary.wiley.com/doi/10.1111/tog.12101"},{"label":"ACOG CPG 3: headache","url":"https://www.acog.org/clinical/guidance/clinical-practice-guideline/2022/05/headaches-in-pregnancy-and-postpartum/"},{"label":"ACOG: pregnancy and postpartum symptoms","url":"https://www.acog.org/womens-health/faqs/headaches-and-pregnancy"},{"label":"NICE NG133: recommendations","url":"https://www.nice.org.uk/guidance/NG133/chapter/Recommendations"},{"label":"NICE NG133: definitions","url":"https://www.nice.org.uk/guidance/ng133/chapter/terms-used-in-this-guideline"},{"label":"BJGP: practical review","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC9710804/"},{"label":"Multisociety: post-dural puncture headache","url":"https://rapm.bmj.com/content/49/7/471"},{"label":"ACOG: diagnostic imaging","url":"https://www.acog.org/clinical/guidance/committee-opinion/2017/10/guidelines-for-diagnostic-imaging-during-pregnancy-and-lactation/"}],"cross_references":[],"keywords":["Headaches in pregnancy","headache after birth","headache postpartum","pre-eclampsia","secondary headache","obstetric triage"],"asset_sha256":"ca3be50f3727378f221cf5791b1db9b765b283ae6a55f78f81f9cb00b63fb746"},
 {"slug":"chart-nice-cg150-adult-headache","topic_url":"https://www.nice.org.uk/guidance/cg150","title":"Headache in adults: red flags and pattern clues","subtitle":"Adult-only educational companion, not a NICE figure or a rule-out checklist. Pregnancy and postpartum require a separate assessment.","category":"nice","code":"CG150 topic","guideline_title":"Headaches in over 12s: diagnosis and management","app_group":"Medical conditions and emergencies","source_line":"Made by Dr. Mostafa ElGendy, MRCOG. Original adult revision aid alongside NICE CG150. The additional emergency and classification references are linked separately.","source_urls":["https://www.nice.org.uk/guidance/cg150/chapter/Recommendations"],"source_links":[{"label":"Open NICE CG150 (main guideline)","url":"https://www.nice.org.uk/guidance/cg150"},{"label":"NICE NG228: subarachnoid haemorrhage","url":"https://www.nice.org.uk/guidance/NG228/chapter/Recommendations"},{"label":"NICE NG240: suspected bacterial meningitis","url":"https://www.nice.org.uk/guidance/NG240/chapter/recommendations"},{"label":"NICE NG128: stroke","url":"https://www.nice.org.uk/guidance/ng128/chapter/recommendations"},{"label":"NHS: acute glaucoma symptoms","url":"https://www.nhs.uk/conditions/glaucoma/"},{"label":"BSR: giant cell arteritis","url":"https://academic.oup.com/rheumatology/article/59/3/e1/5714024"},{"label":"ICHD-3: episodic tension-type headache","url":"https://ichd-3.org/2-tension-type-headache/2-2-frequent-episodic-tension-type-headache/"},{"label":"ICHD-3: cluster headache","url":"https://ichd-3.org/3-trigeminal-autonomic-cephalalgias/3-1-cluster-headache/"}],"cross_references":[],"keywords":["adult headache","thunderclap","migraine","cluster headache","tension-type headache","red flags"],"asset_sha256":"0137c39f76ba230c01a4cc597f66127c39deb2a6bb09c88e8b57ca62836113ea"}
];
var topicArchiveAssets=Object.create(null);
if(/^\/guidelines(?:\/|\/index\.html)?$/.test(location.pathname)){
 var archiveTopics=window.FLOW_BY_URL||{};
 topicArchive.forEach(function(entry){
  if(!/^(?:(?:g60-\d{3}|(?:g60|chart)-fb-\d{8})-[a-z0-9-]+|tog-70059-fetal-medicine-0[0-9]|chart-tog-70056-(?:danger-points|pararectal-spaces)|chart-tog-12101-headache-companion|chart-nice-cg150-adult-headache|chart-nice-ng257-fertility-comparison)$/.test(entry.slug))return;
  topicArchiveAssets[entry.slug]='/guidelines/'+entry.slug+'.png?v='+entry.asset_sha256.slice(0,12);
  if(!MAN.some(function(item){return item.slug===entry.slug}))MAN.push(entry);
  var siblings=archiveTopics[entry.topic_url]||(archiveTopics[entry.topic_url]=[]);
  if(!siblings.some(function(item){return item.slug===entry.slug}))siblings.push(entry);
 });
}
function chartFile(slug){return topicArchiveAssets[slug]||BASE+slug+(slug==='ovarian-cyst'?'-gtg34-2025.svg':(wrappedCharts.includes(slug)?'.svg':'.png'));}
var path=location.pathname;
var SURF=/^\/guidelines(?:\/|\/index\.html)?$/.test(path)?'guidelines':path==='/guidelines/9-mrcog-question-bank.html'?'part2':path==='/guidelines/21-algorithms-flowcharts.html'?'algorithms':null;
if(!SURF)return;
var CATC={nice:'#005EB8',gtg:'#00703C',cosrh:'#7B1FA2',sip:'#E65100'};
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function bySlug(s){for(var i=0;i<MAN.length;i++)if(MAN[i].slug===s)return MAN[i];return null}
function favs(){try{var v=JSON.parse(localStorage.getItem('flowFav:'+SURF)||'[]');return Array.isArray(v)?v:[]}catch(e){return[]}}
function isFav(s){return favs().indexOf(s)>=0}
function setFavs(a){try{localStorage.setItem('flowFav:'+SURF,JSON.stringify(a))}catch(e){}}
function toggleFav(s){var a=favs(),i=a.indexOf(s);if(i>=0)a.splice(i,1);else a.push(s);setFavs(a);return isFav(s)}
function hay(e){return (e.title+' '+e.code+' '+e.guideline_title+' '+e.app_group+' '+e.keywords.join(' ')).toLowerCase()}
function matchAll(q){return /^\s*flow\s?charts?\s*$/i.test(q)}
function match(e,q){if(matchAll(q))return true;var h=hay(e);return q.toLowerCase().split(/\s+/).filter(Boolean).every(function(w){return h.indexOf(w)>=0})}

var CSS='#fcOv{position:fixed;inset:0;z-index:99999;background:#f4f6f8;display:flex;flex-direction:column;font-family:system-ui,-apple-system,sans-serif}'
+'#fcOv[hidden]{display:none}'
+'.fc-hd{display:flex;align-items:center;gap:8px;padding:10px 12px;background:#0B5394;color:#fff;flex:none}'
+'.fc-hd .fc-tt{flex:1;min-width:0;font-weight:700;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
+'#fcPage .fc-hd.fc-detail .fc-tt,#fcOv .fc-hd.fc-detail .fc-tt{white-space:normal;overflow-wrap:anywhere;line-height:1.25}'
+'.fc-hd button{flex:none;border:0;border-radius:8px;background:rgba(255,255,255,.16);color:#fff;font:700 14px/1 system-ui;padding:9px 12px;cursor:pointer;min-height:40px}'
+'.fc-hd button.fc-star.on{background:#FFC107;color:#4e3300}'
+'.fc-bd{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px}'
+'.fc-sr{width:100%;box-sizing:border-box;padding:11px 14px;font-size:15px;border:1px solid #c9d2da;border-radius:10px;margin:0 0 10px}'
+'.fc-meta{display:flex;align-items:center;justify-content:space-between;color:#5a6572;font-size:12.5px;margin:0 2px 10px}'
+'.fc-favf{border:1px solid #c9d2da;background:#fff;border-radius:999px;padding:5px 12px;font:600 12.5px system-ui;cursor:pointer;color:#5a6572}'
+'.fc-favf.on{background:#FFF3CD;border-color:#E0A800;color:#7A5B00}'
+'.fc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px}'
+'.fc-card{position:relative;background:#fff;border:1px solid #dde3e9;border-radius:12px;padding:10px;text-align:left;cursor:pointer;font-family:inherit}'
+'.fc-card .fc-thumb{width:100%;border-radius:8px;border:1px solid #edf0f3;background:#fafbfc;display:block}'
+'.fc-card .fc-t{font:700 13px/1.3 system-ui;color:#1c2733;margin:6px 0 2px}'
+'.fc-card .fc-c{display:inline-block;font:700 10.5px/1 system-ui;color:#fff;border-radius:6px;padding:3px 6px;margin-top:4px}'
+'.fc-card .fc-fst{position:absolute;top:6px;right:6px;border:0;background:rgba(255,255,255,.92);border-radius:999px;width:30px;height:30px;font-size:15px;cursor:pointer;color:#9aa4ae}'
+'.fc-card .fc-fst.on{color:#E0A800}'
+'.fc-none{color:#5a6572;font-size:14px;padding:24px 4px;text-align:center}'
+'#fcPage .fc-bd.fc-detail,#fcOv .fc-bd.fc-detail{min-width:0;overflow-wrap:anywhere}'
+'#fcPage .fc-dimgw,#fcOv .fc-dimgw{box-sizing:border-box;width:100%;min-width:0;max-width:100%;background:#fff;border:1px solid #dde3e9;border-radius:12px;padding:6px}'
+'#fcPage .fc-dimg,#fcOv .fc-dimg{box-sizing:border-box;display:block;width:100%;min-width:0;max-width:100%;height:auto;margin:0;border-radius:8px}'
+'.fc-dimgw.fc-enlarged{max-height:60vh;max-height:60dvh;overflow:auto;overscroll-behavior:contain;text-align:left}'
+'#fcPage .fc-dimgw.fc-enlarged .fc-dimg,#fcOv .fc-dimgw.fc-enlarged .fc-dimg{width:200%;max-width:none;cursor:zoom-out}'
+'#fcPage .fc-dimgw:not(.fc-enlarged) .fc-dimg,#fcOv .fc-dimgw:not(.fc-enlarged) .fc-dimg{cursor:zoom-in}'
+'.fc-zoom-controls{display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px;margin:0 0 6px}'
+'.fc-zoom-btn{min-height:44px;padding:5px 10px;border:1px solid #0B5394;border-radius:8px;background:#fff;color:#0B5394;font:700 13px system-ui;cursor:pointer}'
+'.fc-zoom-hint{font:12px/1.35 system-ui;color:#405365}'
+'.fc-dt{font:700 17px/1.3 system-ui;color:#1c2733;margin:12px 2px 2px}'
+'.fc-ds{font:400 13.5px/1.4 system-ui;color:#5a6572;margin:2px 2px 8px}'
+'.fc-src{font-size:12.5px;color:#5a6572;margin:8px 2px}'
+'.fc-src a{color:#0B5394;font-weight:600}'
+'.fc-xrw{margin:12px 2px 4px;font:700 13px system-ui;color:#1c2733}'
+'.fc-xr{display:flex;flex-wrap:wrap;gap:8px;margin:4px 2px 18px}'
+'.fc-xr button{border:1px solid #0B5394;background:#fff;color:#0B5394;border-radius:999px;padding:8px 14px;font:600 13px system-ui;cursor:pointer;min-height:40px}'
+'.fc-embed-note{font-size:12px;color:#8a94a0;margin:14px 2px 0}'
+'.fc-sum:not([open])>.sw{display:none!important}'
+'.fc-inline{display:block;margin:8px 0 2px;border:0;background:none;padding:0;width:100%;cursor:zoom-in;text-align:center}'
+'.fc-inline img{width:100%;height:auto;border:1px solid #d7dce2;border-radius:10px;display:block}'
+'.fc-inline .fc-icap{display:block;font-size:11.5px;font-weight:600;color:#0B5394;margin:4px 0 8px;text-align:left}'
+'#fcBridge{margin:8px 0;padding:10px 14px;background:#E8F0FE;border:2px solid #0B5394;border-radius:10px;font-size:14px;color:#0B5394}'
+'#fcBridge button{margin-left:8px;border:0;border-radius:8px;background:#0B5394;color:#fff;font:700 13px system-ui;padding:8px 14px;cursor:pointer;min-height:40px}'
+'.fc-tip{margin:0 0 10px;padding:12px 14px;background:#FFF7ED;border:2px solid #FB923C;border-radius:10px;font-size:14px;line-height:1.5;color:#7c2d12}'
+'.fc-tip button{display:block;margin:10px 0 0;border:0;border-radius:10px;background:#EA580C;color:#fff;font:700 14px system-ui;padding:10px 20px;cursor:pointer;min-height:44px}'
+'#tabs .tab[data-flowtab]{background:#7B1FA2!important;color:#fff!important}'
+'.fc-entry{display:block;width:100%;box-sizing:border-box;margin:10px 0;padding:13px 16px;border:0;border-radius:12px;background:#0B5394;color:#fff;font:700 15px system-ui;cursor:pointer;text-align:center;min-height:48px}'
/* unified topic card: each topic reads as ONE rounded box - title, chips, revision card and ask pane inside it, no separate strips (his direction 2026-12-12) */
+'#list .card{background:#fff;border-radius:12px;box-shadow:0 1px 3px rgba(18,53,91,.10);overflow:hidden}'
+'#list .card a.r{background:transparent;box-shadow:none;border-radius:0;border-left:0;margin:0}'
+'#list .card a.r:active{background:var(--t)}'
+'#list .card>details.sum,#list .card>.sum.soon{background:transparent;border-left:0;border-radius:0;box-shadow:none;margin:0;border-top:1px solid #e8eef4}'
+'#list .card>.fc-trow{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.55fr) 0 minmax(0,1fr) minmax(0,1.17fr);align-items:center;column-gap:0;overflow-x:visible;min-width:0;padding:5px 5px 7px;border-top:1px solid #e8eef4;scrollbar-width:thin}'
+'#list .card>.fc-trow>.fc-chip{display:inline-flex;align-items:center;justify-content:center;position:static;transform:none;min-width:0;min-height:34px;box-sizing:border-box;gap:4px;padding:0 3px;border:1px solid #c9e1e7;border-radius:7px;background:#edf7f8;color:#124658;text-decoration:none;text-align:center;white-space:normal;letter-spacing:0;font:700 11px/1.05 system-ui,-apple-system,sans-serif;cursor:pointer}'
+'#list .card>.fc-trow>.fc-chip[data-fc-slot="1"]{grid-column:1;grid-row:1}'
+'#list .card>.fc-trow>.fc-chip[data-fc-slot="2"]{grid-column:2;grid-row:1}'
+'#list .card>.fc-trow>.fc-chip[data-fc-slot="3"]{grid-column:3;grid-row:1;font-size:10px;gap:2px}'
+'#list .card>.fc-trow>.fc-chip[data-fc-slot="4"]{grid-column:4;grid-row:1}'
+'#list .card>.fc-trow>.fc-chip[data-fc-slot="5"]{grid-column:5;grid-row:1;font-size:10px;gap:2px}'
+'#list .card>.fc-trow>.fc-chip:is([aria-expanded=true],:focus-visible){border-color:#287a89;background:#d5eef0;color:#122f42}'
+'#list .card>.fc-trow>.fc-chip:focus-visible{outline:2px solid #124658;outline-offset:-2px}'
+'#list .card>.fc-trow>.fc-chip{margin:0 2px;white-space:normal;min-height:38px;line-height:1.15;letter-spacing:-.12px;overflow-wrap:normal}'
+'#list .card>.fc-trow>.fc-chip[data-rc-combined]{gap:3px;font-weight:800}'
+'#list .card>.fc-trow>.fc-chip[data-rc-combined]>span{max-width:100%}'
+'@media(max-width:350px){#list .card>.fc-trow>.fc-chip{gap:2px;padding:0 2px;font-size:9.5px}#list .card>.fc-trow>.fc-chip>svg{width:9px;height:9px}#list .card>.fc-trow>.fc-chip[data-fc-slot="5"]{font-size:9px}}'
+'#list .card>.fc-trow>.fc-chip>svg{display:block;flex:none;width:12px;height:12px;color:#147484}'
+'#list .card>details.fc-controlled>summary{display:none}'
+'#list .card>details.fc-controlled:not([open]){display:none}'
+'#list .card>details.fc-controlled.sum{padding:3px 10px 10px}'
+'#list .card .gl-ask-local{display:none!important}'
+'#gl-recent{width:calc(100% - 24px);margin:4px auto 5px;border:1px solid #d6e1ec;border-radius:8px}'
+'#gl-recent>summary{padding:5px 10px;min-height:29px;font-size:12px;line-height:18px}'
+'#list>h2,#list[data-fc-browse]>h3{color:#6940a2;font-weight:750}'
+'#list>h3.k-gtg:first-child{margin-top:3px}';

function ensureCSS(){if(!document.getElementById('fc-css')){var st=document.createElement('style');st.id='fc-css';st.textContent=CSS;document.head.appendChild(st)}}

/* ---- one shared view; rendered either in the overlay or inline (My Guidelines tab) ---- */
function View(root,opts){
 this.root=root;this.opts=opts||{};this.stack=[];this.mode='list';this.slug=null;this.listScroll=0;this.favOnly=false;this.q='';
}
View.prototype.chip=function(e){var c=CATC[e.category]||'#455A64';return '<span class="fc-c" style="background:'+c+'">'+esc(e.code)+'</span>'};
View.prototype.render=function(){
 var self=this,bd=this.bd;
 if(this.mode==='list')this.renderList();else this.renderDetail(false);
};
View.prototype.renderList=function(){
 var self=this;
 this.mode='list';this.hd.classList.remove('fc-detail');this.bd.classList.remove('fc-detail');
 var items=MAN.filter(function(e){return match(e,self.q)});
 if(this.favOnly)items=items.filter(function(e){return isFav(e.slug)});
 var h='<input class="fc-sr" type="search" placeholder="Search flow charts..." value="'+esc(this.q)+'" aria-label="Search flow charts">'
 +'<div class="fc-meta"><span>'+items.length+' of '+MAN.length+' charts</span><button type="button" class="fc-favf'+(this.favOnly?' on':'')+'">★ Favourites</button></div>';
 if(!items.length)h+='<div class="fc-none">Nothing matches "'+esc(this.q)+'".</div>';
 else{h+='<div class="fc-grid">';items.forEach(function(e){
  h+='<div class="fc-card" data-fcopen="'+e.slug+'" role="button" tabindex="0">'
  +'<button type="button" class="fc-fst'+(isFav(e.slug)?' on':'')+'" data-fcfav="'+e.slug+'" aria-label="Favourite">★</button>'
  +'<img class="fc-thumb" loading="lazy" src="'+chartFile(e.slug)+'" alt="'+esc(e.title)+'">'
  +'<div class="fc-t">'+esc(e.title)+'</div>'+self.chip(e)+'</div>'});h+='</div>'}
 h+='<div class="fc-embed-note">Educational companions to the guidelines - always confirm details against the source guideline and local protocols.</div>';
 if(this.back)this.back.style.display='none';if(this.opts.inline&&this.hdTitle)this.hdTitle.style.display='none';this.bd.innerHTML=h;this.bd.scrollTop=this.listScroll;
 var q=this.bd.querySelector('.fc-sr');if(q)q.oninput=function(){self.q=q.value;var pos=q.selectionStart;self.renderList();var q2=self.bd.querySelector('.fc-sr');q2.focus();try{q2.setSelectionRange(pos,pos)}catch(e){}};
 var ff=this.bd.querySelector('.fc-favf');if(ff)ff.onclick=function(){self.favOnly=!self.favOnly;self.renderList()};
};
View.prototype.renderDetail=function(restoreScroll){
 var self=this,e=bySlug(this.slug);if(!e){this.renderList();return}
 this.mode='detail';this.hd.classList.add('fc-detail');this.bd.classList.add('fc-detail');
 var fav=isFav(e.slug);
 var src=e.source_urls&&e.source_urls[0];
 var h='<div class="fc-zoom-controls"><button type="button" class="fc-zoom-btn" aria-pressed="false">Enlarge chart</button><span class="fc-zoom-hint" hidden>Swipe inside the chart to see the rest.</span></div>'
 +'<div class="fc-dimgw"><img class="fc-dimg" src="'+chartFile(e.slug)+'" alt="'+esc(e.title)+'"></div>'
 +'<div class="fc-dt">'+esc(e.title)+' '+this.chip(e)+'</div>'
 +'<div class="fc-ds">'+esc(e.subtitle)+' · '+esc(e.guideline_title)+'</div>'
 +'<div class="fc-src">'+esc(e.source_line)+(e.source_links?e.source_links.map(function(s){return ' · <a href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(s.label)+'</a>';}).join(''):(src?' · <a href="'+esc(src)+'" target="_blank" rel="noopener">Open the source guideline</a>':''))+'</div>';
 if(e.cross_references&&e.cross_references.length){
  h+='<div class="fc-xrw">Related charts</div><div class="fc-xr">';
  e.cross_references.forEach(function(s){var x=bySlug(s);if(x)h+='<button type="button" data-fcopen="'+s+'">'+esc(x.title)+'</button>'});
  h+='</div>'}
 h+='<div class="fc-embed-note">Educational companion, not a replacement for the guideline or local clinical protocols.</div>';
 this.bd.innerHTML=h;
 var img=this.bd.querySelector('.fc-dimg'),frame=img.parentElement,zoom=this.bd.querySelector('.fc-zoom-btn'),hint=this.bd.querySelector('.fc-zoom-hint');
 function toggleZoom(){
  var on=frame.classList.toggle('fc-enlarged');
  zoom.textContent=on?'Fit to screen':'Enlarge chart';zoom.setAttribute('aria-pressed',String(on));hint.hidden=!on;
  frame.scrollLeft=0;frame.scrollTop=0;
 }
 zoom.onclick=toggleZoom;img.onclick=toggleZoom;
 if(this.back)this.back.style.display='';if(this.hdTitle)this.hdTitle.style.display='';if(restoreScroll!=null)this.bd.scrollTop=restoreScroll;else this.bd.scrollTop=0;
 this.hdTitle.textContent=e.title;this.star.style.display='';this.setStar(fav);
};
View.prototype.setStar=function(on){this.star.classList.toggle('on',!!on);this.star.textContent=on?'★':'☆'};
View.prototype.open=function(slug,fromXref){
 if(this.mode==='detail'&&fromXref)this.stack.push({slug:this.slug,scroll:this.bd.scrollTop});
 else if(this.mode==='list'){this.listScroll=this.bd.scrollTop;this.stack=[]}
 this.slug=slug;this.renderDetail(false);
 this.back.textContent='‹ Back';
 fcPush();
};
View.prototype.goBack=function(){
 if(this.mode==='detail'){
  var p=this.stack.pop();
  if(p){this.slug=p.slug;this.renderDetail(p.scroll);return true}
  if(this.entered==='list'){this.renderList();this.hdTitle.textContent='Flow Charts';this.star.style.display='none';return true}
  return false;
 }
 return false;
};
View.prototype.attach=function(hd,bd,back,star,titleEl){
 this.hd=hd;this.bd=bd;this.back=back;this.star=star;this.hdTitle=titleEl;
 var self=this;
 star.onclick=function(){var on=toggleFav(self.slug);self.setStar(on)};
 back.onclick=function(){fcBackPress()};
 bd.addEventListener('click',function(ev){
  var f=ev.target.closest('[data-fcfav]');if(f){ev.stopPropagation();var on=toggleFav(f.getAttribute('data-fcfav'));f.classList.toggle('on',on);return}
  var o=ev.target.closest('[data-fcopen]');if(o){self.open(o.getAttribute('data-fcopen'),self.mode==='detail')}
 });
 bd.addEventListener('keydown',function(ev){if(ev.key==='Enter'){var o=ev.target.closest('[data-fcopen]');if(o)self.open(o.getAttribute('data-fcopen'),self.mode==='detail')}});
};


/* ---- Back: one step per press, never out of the program ---- */
var fcDepth=0,fcInPop=false,fcSkip=0;
function fcActive(){return isOpen()||!!(fcPage&&fcPage.style.display!=='none')}
function fcCurView(){return isOpen()?ovView:(fcPage&&fcPage.style.display!=='none'?fcView:null)}
function fcPush(){fcDepth++;try{history.pushState({fcDepth:fcDepth},'',location.href)}catch(e){fcDepth--}}
function fcUnwind(){if(fcDepth>0){var n=fcDepth;fcDepth=0;fcSkip++;try{history.go(-n)}catch(e){}setTimeout(function(){fcSkip=0},700)}}
function fcCloseTop(){if(!fcCurView())return false;if(isOpen())close();else deactivate();return true}
function fcStep(){if(!fcCurView())return false;if(fcCurView().goBack())return true;if(!fcInPop)fcUnwind();return fcCloseTop()}
function fcBackPress(){if(fcDepth>0){try{history.back();return true}catch(e){}}return fcStep()}
function fcCloseViewer(){fcUnwind();close()}
window.addEventListener('popstate',function(ev){
 if(!fcActive())return;
 if(ev&&ev.stopImmediatePropagation)ev.stopImmediatePropagation();
 if(fcSkip>0){fcSkip=0;return}
 if(fcDepth>0)fcDepth--;
 fcInPop=true;try{fcStep()}finally{fcInPop=false}
});

/* ---- overlay (all surfaces) ---- */
var ov=null,ovView=null;
function buildOv(){
 ensureCSS();
 ov=document.createElement('div');ov.id='fcOv';ov.hidden=true;
 ov.innerHTML='<div class="fc-hd"><button type="button" class="fc-bk">‹ Back</button><div class="fc-tt">Flow Charts</div><button type="button" class="fc-star" style="display:none" aria-label="Favourite">☆</button><button type="button" class="fc-x" aria-label="Close">✕</button></div><div class="fc-bd"></div>';
 document.body.appendChild(ov);
 var hd=ov.querySelector('.fc-hd');
 ovView=new View(ov.querySelector('.fc-bd'),{onClose:close});
 ovView.attach(hd,ov.querySelector('.fc-bd'),hd.querySelector('.fc-bk'),hd.querySelector('.fc-star'),hd.querySelector('.fc-tt'));
 hd.querySelector('.fc-x').onclick=fcCloseViewer;
}
function open(slug){
 if(!ov)buildOv();
 ov.hidden=false;document.body.style.overflow='hidden';
 if(slug&&bySlug(slug)){ovView.entered='direct';ovView.stack=[];ovView.slug=slug;ovView.renderDetail(false)}
 else{ovView.entered='list';ovView.stack=[];ovView.renderList();ov.querySelector('.fc-tt').textContent='Flow Charts';ovView.star.style.display='none'}
 fcPush();
}
function close(){if(ov){ov.hidden=true;document.body.style.overflow=''}}
function isOpen(){return ov&&!ov.hidden}

/* delegated thumbnails embedded in guideline cards (My Guidelines) */
document.addEventListener('click',function(ev){
 var a=ev.target.closest('[data-flow]');if(!a)return;
 ev.preventDefault();open(a.getAttribute('data-flow'));
});


/* Keep native detail panels under one uninterrupted row of actions. */
var panelSequence=0;
function actionRow(card){
 var row=card.querySelector(':scope > .fc-trow');if(row)return row;
 row=document.createElement('div');row.className='fc-trow';
 var a=card.querySelector('a.r[href]');if(!a)return null;
 var host=a.closest('.fv-wrap')||a;host.insertAdjacentElement('afterend',row);return row;
}
var topicIcons=[
 '<path d="M9 6h11M9 12h11M9 18h11M4 6h1M4 12h1M4 18h1"/>',
 '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h8M8 16h4"/>',
 '<path d="M4 14v-2a8 8 0 0116 0v2M4 14a2 2 0 012-2h1v7H6a2 2 0 01-2-2zM20 14a2 2 0 00-2-2h-1v7h1a2 2 0 002-2z"/>',
 '<path d="M12 3l9 9-4 1-3 5-8-8 5-3 1-4zM10 14l-6 6"/>',
 '<path d="M12 19c-3-2-6-2-9-2V5c3 0 6 0 9 2 3-2 6-2 9-2v12c-3 0-6 0-9 2zM12 7v12"/>'
];
function action(row,el,slot){
 var oldIcon=el.querySelector('.rico');if(oldIcon)oldIcon.remove();
 if(el.hasAttribute('data-rc-combined')){var lab=document.createElement('span');lab.textContent=el.textContent;el.replaceChildren(lab);}
 el.setAttribute('data-fc-slot',String(slot));el.classList.add('fc-chip');
 el.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+topicIcons[slot-1]+'</svg>');
 var next=Array.from(row.children).find(function(child){return Number(child.dataset.fcSlot)>slot});
 row.insertBefore(el,next||null);
}
function panelAction(row,pane,label){
 if(!pane||pane.classList.contains('fc-controlled'))return;
 var original=pane.querySelector(':scope > summary');if(!original)return;
 var b=document.createElement('button');b.type='button';b.textContent=label;
 if(!pane.id)pane.id='fc-topic-panel-'+(++panelSequence);
 b.setAttribute('aria-controls',pane.id);
 if(pane.classList.contains('fc-sum'))b.classList.add('fc-chart-chip');
 else if(pane.classList.contains('sum'))b.classList.add('fc-key-chip');
 function sync(){b.setAttribute('aria-expanded',String(pane.open))}
 function toggle(){pane.open=!pane.open;sync()}
 b.addEventListener('click',toggle);pane.addEventListener('toggle',sync);sync();
 action(row,b,pane.classList.contains('fc-sum')?4:1);pane.classList.add('fc-controlled');
}
function decorate(){
 var M=window.FLOW_BY_URL||{};var list=document.getElementById('list');if(!list)return;
 var q=document.getElementById('q');list.toggleAttribute('data-fc-browse',!q||!q.value.trim());
 list.querySelectorAll('.card:not([data-fcdec])').forEach(function(card){
  card.setAttribute('data-fcdec','1');
  var a=card.querySelector('a.r[href]');if(!a)return;
  var es=M[a.href]||[];
  var kp=card.querySelector(':scope > details.sum');
  var rc=card.querySelector(':scope > .rcrow');
  if(!es.length&&!kp&&!rc)return;
  var row=actionRow(card);if(!row)return;
  if(es.length){
   var d=document.createElement('details');d.className='sum fc-sum';
   var sm=document.createElement('summary');sm.textContent='CLINICAL PEARL';d.appendChild(sm);
   var w=document.createElement('div');w.className='sw'; var contextual={"https://www.rcog.org.uk/for-the-public/browse-our-patient-information/cervical-screening-colposcopy-and-pregnancy/": "England routine screening only. If pregnant, follow the pregnancy-specific topic guidance. If the laboratory cannot get a result, the NHS usually invites you to repeat screening in 3 months.", "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/recurrent-miscarriage-green-top-guideline-no-17/": "Clinical revision companion to RCOG GTG 17 (2023); early-pregnancy progesterone also references NICE NG126."}[a.href]; if(contextual){var x=document.createElement('p');x.textContent=contextual;x.style.cssText='margin:8px 0 12px;font-size:14px;line-height:1.4';w.appendChild(x);}
   es.forEach(function(e){
    var b=document.createElement('button');b.type='button';b.className='fc-inline';b.setAttribute('data-flow',e.slug);
    b.innerHTML='<img loading="lazy" src="'+chartFile(e.slug)+'" alt="'+esc(e.title)+'"><span class="fc-icap">'+esc(e.title)+' - tap for full size</span>';
    w.appendChild(b);
   });
   d.appendChild(w);panelAction(row,d,sm.textContent);
   // External topic add-ons identify Key points as the first details.sum.
   // The chart panel stays after Key points independently of the action order.
   if(kp)kp.insertAdjacentElement('afterend',d);else row.insertAdjacentElement('afterend',d);
  }
  if(kp)panelAction(row,kp,kp.querySelector('summary').firstChild.textContent.trim());
  if(rc){Array.from(rc.children).forEach(function(el){
   if(el.matches('button'))action(row,el,el.hasAttribute('data-rclisten')?3:2);
   else {var title=card.querySelector('.fv-wrap');(title||card).appendChild(el)}
  });rc.remove()}
 });
 // Related tools, Mnemonics and Ask are injected after the card renderer.
 list.querySelectorAll('.card > .gl-ask-local').forEach(function(pane){pane.remove()});
 list.querySelectorAll('.card .mnb:not(.fc-chip)').forEach(function(el){
  var card=el.closest('.card'),row=actionRow(card);if(!row)return;
  action(row,el,5);
 });
}

/* ---- My Guidelines: charts live inline inside their guideline topics (no separate tab, by his direction) ---- */
function mgInit(){
 var list=document.getElementById('list');
 if(!list)return;
 ensureCSS();
 decorate();
 new MutationObserver(function(){decorate()}).observe(list,{childList:true,subtree:true});
 /* Android in-app back closes the overlay first */
 var old=window.appBack;
 window.appBack=function(){if(fcActive()){fcStep();return true}return old?old():false};
}

/* ---- first-class "Flow Charts" tab on every other surface ---- */
var fcPage=null,fcView=null,hiddenEls=[];
function tabButton(text,cls){
 var b=document.createElement('button');b.type='button';b.id='fcTabBtn';b.textContent=text;if(cls)b.className=cls;
 return b;
}
function keepVisible(el){
 if(!el||el===fcPage)return true;
 var t=el.tagName;
 if(t==='SCRIPT'||t==='STYLE'||t==='LINK')return true;
 if(el.id==='tnbox'||el.id==='fcOv')return true;
 var cs=getComputedStyle(el);
 if(cs.position==='fixed'||cs.position==='sticky')return true;
 return false;
}
function activate(){
 if(fcPage&&fcPage.style.display!=='none'){fcView.entered='list';fcView.stack=[];fcView.renderList();fcView.hdTitle.textContent='Flow Charts';fcView.star.style.display='none';fcUnwind();window.scrollTo(0,0);return}
 var cont=window.FC_TABCONT;
 document.querySelectorAll('body>*').forEach(function(el){
  if(el===cont||keepVisible(el))return;
  hiddenEls.push([el,el.style.display]);el.style.display='none';
 });
 if(cont){
  cont.querySelectorAll('.tab,.tab-btn,button').forEach(function(b){if(b.id!=='fcTabBtn'){b.classList.remove('active','on');b.setAttribute('aria-selected','false')}});
  var me=document.getElementById('fcTabBtn');if(me){me.classList.add(cont.className.indexOf('tabs')>=0?'active':'on');me.setAttribute('aria-selected','true')}
 }
 if(!fcPage){
  fcPage=document.createElement('div');fcPage.id='fcPage';
  fcPage.innerHTML='<div class="fc-hd" style="position:sticky;top:0;z-index:50"><button type="button" class="fc-bk">‹ Back</button><div class="fc-tt">Flow Charts</div><button type="button" class="fc-star" style="display:none" aria-label="Favourite">☆</button></div><div class="fc-bd"></div>';
  document.body.appendChild(fcPage);
  var hd=fcPage.querySelector('.fc-hd');
  fcView=new View(fcPage.querySelector('.fc-bd'),{inline:true,onClose:deactivate});
  fcView.attach(hd,fcPage.querySelector('.fc-bd'),hd.querySelector('.fc-bk'),hd.querySelector('.fc-star'),hd.querySelector('.fc-tt'));
  fcView.entered='list';fcView.renderList();
 }else{fcPage.style.display='';fcView.entered='list';fcView.stack=[];fcView.renderList();fcView.hdTitle.textContent='Flow Charts';fcView.star.style.display='none'}
 window.scrollTo(0,0);
 fcPush();
}
function deactivate(){
 fcUnwind();
 while(hiddenEls.length){var h=hiddenEls.pop();h[0].style.display=h[1]}
 if(fcPage)fcPage.style.display='none';
 var me=document.getElementById('fcTabBtn');if(me){me.classList.remove('active','on');me.setAttribute('aria-selected','false')}
}
function entryInit(){
 ensureCSS();
 var cont=null,btn=null;
 if(SURF==='part2'||SURF==='part1')cont=document.querySelector('.tabs');
 else if(SURF==='part3'){var r=document.getElementById('tab-stations');cont=r&&r.parentElement}
 if(cont){
  window.FC_TABCONT=cont;
  var sib=cont.querySelector('button');
  btn=tabButton('Flow Charts',SURF==='part3'?'tab-btn':'');
  btn.setAttribute('role','tab');btn.setAttribute('aria-selected','false');
  cont.appendChild(btn);
  cont.addEventListener('click',function(ev){var t=ev.target.closest('button');if(t&&t!==btn)deactivate()});
  btn.addEventListener('click',function(ev){ev.stopPropagation();ev.preventDefault();activate()},true);
 }else{
  /* slim tab bar of its own, above the app content (Algorithms and the single-page apps) */
  var bar=document.createElement('div');bar.id='fcBar';
  bar.style.cssText='display:flex;gap:8px;padding:8px 10px;background:#0B5394;position:sticky;top:0;z-index:40';
  btn=tabButton('Flow Charts','');
  btn.style.cssText='flex:1;border:0;border-radius:8px;background:#fff;color:#0B5394;font:700 14px system-ui;padding:10px;cursor:pointer;min-height:44px';
  bar.appendChild(btn);
  var hdr=document.querySelector('header');
  if(hdr&&hdr.parentNode)hdr.parentNode.insertBefore(bar,hdr.nextSibling);else document.body.insertBefore(bar,document.body.firstChild);
  btn.addEventListener('click',function(){activate()});
 }
}
function tipInit(){
 if(SURF==='guidelines')return;/* My Guidelines announces via its What-is-new banner (tips-news.js) */
 var txt=window.FLOW_TIP_TEXT;if(!txt)return;
 var key='flowTip:'+SURF,id='flow-rollout-1';
 try{if(localStorage.getItem(key)===id)return}catch(e){}
 ensureCSS();
 var d=document.createElement('div');d.className='fc-tip';d.dir='auto';
 d.textContent=txt;
 var ok=document.createElement('button');ok.type='button';ok.textContent='Got it';
 ok.onclick=function(){try{localStorage.setItem(key,id)}catch(e){}d.remove()};
 d.appendChild(ok);
 document.body.insertBefore(d,document.body.firstChild);
 window.scrollTo(0,0);
}
function init(){
 if(SURF==='guidelines')mgInit();
 else entryInit();
 tipInit();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.FlowCharts={open:open,close:close,isOpen:isOpen};
})();
