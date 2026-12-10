/* My Guidelines: turn drug names in guideline summaries into links into the My O&G Drugs app.
   First mention of each drug per rendered view becomes a link; later mentions stay plain text. */
(function(){
var TERMS=[["tenofovir / emtricitabine / dolutegravir","Tenofovir / emtricitabine / dolutegravir"],["isoniazid, rifampicin, ethambutol","Isoniazid, rifampicin, ethambutol"],["nicotine replacement therapy","Nicotine replacement therapy"],["low molecular weight heparin","Enoxaparin"],["combined oral contraceptive","Combined oral contraceptive"],["cefuroxime / ceftriaxone","Cefuroxime / ceftriaxone"],["doxylamine + pyridoxine","Doxylamine + pyridoxine"],["leuprorelin / buserelin","Leuprorelin / buserelin (GnRH agonist)"],["cetrorelix / ganirelix","Cetrorelix / ganirelix (GnRH antagonist)"],["beclometasone inhaler","Beclometasone inhaler"],["vitamin a supplements","Vitamin A supplements"],["anti-d immunoglobulin","Anti-D immunoglobulin"],["progestogen-only pill","Progestogen-only pill"],["ferric carboxymaltose","Ferric carboxymaltose (IV iron)"],["hydrocortisone cream","Hydrocortisone cream"],["glyceryl trinitrate","Glyceryl trinitrate (GTN)"],["oestradiol valerate","Oestradiol valerate"],["alginate / antacid","Alginate / antacid"],["hydroxychloroquine","Hydroxychloroquine"],["magnesium sulphate","Magnesium sulfate"],["topical retinoids","Topical retinoids"],["magnesium sulfate","Magnesium sulfate"],["influenza vaccine","Influenza vaccine (inactivated)"],["pertussis vaccine","Pertussis vaccine"],["calcium gluconate","Calcium gluconate"],["sodium valproate","Sodium valproate"],["prochlorperazine","Prochlorperazine"],["propylthiouracil","Propylthiouracil"],["covid-19 vaccine","COVID-19 vaccine"],["benzylpenicillin","Benzylpenicillin (Penicillin G)"],["ferrous sulfate","Ferrous sulfate"],["tranexamic acid","Tranexamic acid"],["nitrofurantoin","Nitrofurantoin"],["clarithromycin","Clarithromycin"],["flucloxacillin","Flucloxacillin"],["metoclopramide","Metoclopramide"],["chlorphenamine","Chlorphenamine"],["spironolactone","Spironolactone"],["mefenamic acid","Mefenamic acid"],["levonorgestrel","Levonorgestrel (emergency contraception)"],["norethisterone","Norethisterone"],["dydrogesterone","Dydrogesterone"],["ciprofloxacin","Ciprofloxacin"],["metronidazole","Metronidazole"],["levetiracetam","Levetiracetam"],["carbamazepine","Carbamazepine"],["amitriptyline","Amitriptyline"],["empagliflozin","Empagliflozin"],["dexamethasone","Dexamethasone"],["levothyroxine","Levothyroxine"],["emtricitabine","Tenofovir / emtricitabine / dolutegravir"],["betamethasone","Betamethasone (antenatal steroids)"],["co-amoxiclav","Co-amoxiclav"],["azithromycin","Azithromycin"],["trimethoprim","Trimethoprim"],["erythromycin","Erythromycin"],["penicillin v","Penicillin V"],["promethazine","Promethazine"],["prednisolone","Prednisolone"],["methotrexate","Methotrexate"],["azathioprine","Azathioprine"],["isotretinoin","Isotretinoin"],["clotrimazole","Clotrimazole"],["atorvastatin","Atorvastatin"],["dolutegravir","Tenofovir / emtricitabine / dolutegravir"],["progesterone","Progesterone (vaginal)"],["dinoprostone","Dinoprostone"],["indomethacin","Indomethacin"],["mifepristone","Mifepristone"],["paracetamol","Paracetamol"],["amoxicillin","Amoxicillin"],["doxycycline","Doxycycline"],["fluconazole","Fluconazole"],["ceftriaxone","Cefuroxime / ceftriaxone"],["lamotrigine","Lamotrigine"],["mirtazapine","Mirtazapine"],["ondansetron","Ondansetron"],["rivaroxaban","Rivaroxaban"],["sitagliptin","Sitagliptin"],["montelukast","Montelukast"],["carbimazole","Carbimazole"],["sumatriptan","Sumatriptan"],["propranolol","Propranolol"],["venlafaxine","Venlafaxine"],["hydralazine","Hydralazine"],["chloroquine","Chloroquine"],["misoprostol","Misoprostol"],["domperidone","Domperidone"],["cabergoline","Cabergoline"],["ergometrine","Ergometrine"],["rsv vaccine","RSV vaccine"],["mmr vaccine","MMR vaccine"],["mebendazole","Mebendazole"],["clindamycin","Clindamycin"],["terbutaline","Terbutaline"],["follitropin","Follitropin (FSH)"],["menotropins","Menotropins (hMG)"],["leuprorelin","Leuprorelin / buserelin (GnRH agonist)"],["diclofenac","Diclofenac"],["gentamicin","Gentamicin"],["cefuroxime","Cefuroxime / ceftriaxone"],["methyldopa","Methyldopa"],["nifedipine","Nifedipine"],["amlodipine","Amlodipine"],["topiramate","Topiramate"],["gabapentin","Gabapentin"],["sertraline","Sertraline"],["fluoxetine","Fluoxetine"],["citalopram","Citalopram"],["doxylamine","Doxylamine + pyridoxine"],["pyridoxine","Doxylamine + pyridoxine"],["enoxaparin","Enoxaparin"],["gliclazide","Gliclazide"],["salbutamol","Salbutamol"],["cetirizine","Cetirizine"],["loratadine","Loratadine"],["omeprazole","Omeprazole"],["loperamide","Loperamide"],["famotidine","Famotidine"],["adalimumab","Adalimumab"],["folic acid","Folic acid"],["paroxetine","Paroxetine"],["olanzapine","Olanzapine"],["quetiapine","Quetiapine"],["ethambutol","Isoniazid, rifampicin, ethambutol"],["rifampicin","Isoniazid, rifampicin, ethambutol"],["carboprost","Carboprost"],["miconazole","Miconazole"],["vancomycin","Vancomycin"],["carbetocin","Carbetocin"],["cetrorelix","Cetrorelix / ganirelix (GnRH antagonist)"],["tranexamic","Tranexamic acid"],["ibuprofen","Ibuprofen"],["cefalexin","Cefalexin"],["labetalol","Labetalol"],["enalapril","Enalapril"],["phenytoin","Phenytoin"],["cyclizine","Cyclizine"],["metformin","Metformin"],["lactulose","Lactulose"],["macrogols","Macrogols"],["aciclovir","Aciclovir"],["vitamin d","Vitamin D"],["valsartan","Valsartan"],["isoniazid","Isoniazid, rifampicin, ethambutol"],["tenofovir","Tenofovir / emtricitabine / dolutegravir"],["clomifene","Clomifene"],["pethidine","Pethidine (meperidine)"],["letrozole","Letrozole"],["buserelin","Leuprorelin / buserelin (GnRH agonist)"],["ganirelix","Cetrorelix / ganirelix (GnRH antagonist)"],["vitamin k","Vitamin K (phytomenadione)"],["tramadol","Tramadol"],["ramipril","Ramipril"],["losartan","Losartan"],["atenolol","Atenolol"],["diazepam","Diazepam"],["warfarin","Warfarin"],["alginate","Alginate / antacid"],["morphine","Morphine"],["naproxen","Naproxen"],["oxytocin","Oxytocin"],["atosiban","Atosiban"],["codeine","Codeine"],["lithium","Lithium"],["aspirin","Aspirin (low dose)"],["insulin","Insulin"],["senna","Senna"],["mgso4","Magnesium sulfate"],["lmwh","Enoxaparin"],["txa","Tranexamic acid"]];
var MAP={},ALT=[],i;
for(i=0;i<TERMS.length;i++){MAP[TERMS[i][0]]=TERMS[i][1];ALT.push(TERMS[i][0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))}
var TEST=new RegExp('\\b('+ALT.join('|')+')\\b','i');
var FIND=new RegExp('\\b('+ALT.join('|')+')\\b','gi');
var SKIP={A:1,SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,SELECT:1,OPTION:1,BUTTON:1,CODE:1,PRE:1,MARK:1,H1:1,H2:1,H3:1,H4:1,SUMMARY:1};
var URL='1-pregnancy-breastfeeding-drug-reference.html?drug=';
var st=document.createElement('style');
st.textContent='a.gldrug{color:#046a52;text-decoration:none;border-bottom:1px dotted #046a52}body.dark a.gldrug{color:#5fc9b3;border-bottom-color:#5fc9b3}';
document.head.appendChild(st);
function linkify(root){
 var seen={},walker,nodes=[],n;
 try{walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(x){
   if(!x.nodeValue||x.nodeValue.length<4||!TEST.test(x.nodeValue))return NodeFilter.FILTER_REJECT;
   var p=x.parentNode;
   while(p&&p!==root){if(SKIP[p.tagName])return NodeFilter.FILTER_REJECT;p=p.parentNode}
   return NodeFilter.FILTER_ACCEPT}})}catch(e){return}
 while((n=walker.nextNode()))nodes.push(n);
 nodes.forEach(function(t){
   var v=t.nodeValue,frag=null,last=0,m;
   FIND.lastIndex=0;
   while((m=FIND.exec(v))){
     var drug=MAP[m[0].toLowerCase()];
     if(!drug||seen[drug])continue;
     seen[drug]=1;
     if(!frag)frag=document.createDocumentFragment();
     frag.appendChild(document.createTextNode(v.slice(last,m.index)));
     var a=document.createElement('a');
     a.className='gldrug';a.href=URL+encodeURIComponent(drug);a.textContent=m[0];
     frag.appendChild(a);
     last=m.index+m[0].length}
   if(frag){frag.appendChild(document.createTextNode(v.slice(last)));t.parentNode.replaceChild(frag,t)}})}
function run(){
 var l=document.getElementById('list');if(!l)return;
 var cards=l.querySelectorAll('.card');
 if(cards.length){for(var i=0;i<cards.length;i++)linkify(cards[i]);return}
 linkify(l)}
if(typeof render==='function'){var __r=render;render=function(){__r();run()}}
document.addEventListener('DOMContentLoaded',run);
run();
})();
