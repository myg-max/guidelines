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

/* Cross-app tips: a small dismissible strip at the end of a guideline's expanded
   summary, pointing to the matching drug cards (or a tool view) in My O&G Drugs.
   Dismissal is remembered on this device (gl_tips_off). */
(function(){
var APP='1-pregnancy-breastfeeding-drug-reference.html';
var TIPS={
'gtg|GTG 69':{d:['Doxylamine + pyridoxine','Cyclizine','Ondansetron']},
'gtg|GTG 1b':{d:['Nifedipine','Atosiban','Indomethacin']},
'gtg|GTG 10a':{d:['Magnesium sulfate','Labetalol','Nifedipine']},
'gtg|GTG 37a':{d:['Enoxaparin']},
'gtg|GTG 37b':{d:['Enoxaparin']},
'gtg|GTG 52':{d:['Oxytocin','Tranexamic acid','Misoprostol']},
'gtg|GTG 68':{d:['Lamotrigine','Levetiracetam','Folic acid']},
'gtg|GTG 76':{d:['Propylthiouracil','Carbimazole','Levothyroxine']},
'gtg|GTG 74':{d:['Betamethasone (antenatal steroids)','Dexamethasone']},
'gtg|GTG 30':{d:['Aciclovir']},
'gtg|GTG 39':{d:['Tenofovir / emtricitabine / dolutegravir']},
'gtg|GTG 64':{d:['Benzylpenicillin (Penicillin G)','Gentamicin','Co-amoxiclav']},
'gtg|GTG 73':{d:['Erythromycin']},
'gtg|GTG 17':{d:['Aspirin (low dose)','Progesterone (vaginal)']},
'gtg|GTG 21':{d:['Methotrexate']},
'gtg|GTG 31':{d:['Aspirin (low dose)']},
'gtg|GTG 72':{d:['Enoxaparin']},
'gtg|GTG 40':{d:['Combined oral contraceptive']},
'gtg|GTG 55':{d:['Mifepristone','Misoprostol']},
'gtg|GTG 38':{d:['Methotrexate']},
'gtg|GTG 24':{d:['Combined oral contraceptive','Mefenamic acid']},
'gtg|GTG 41':{d:['Amitriptyline','Gabapentin']},
'gtg|GTG 70':{d:['Amitriptyline']},
'gtg|GTG 58':{d:['Hydrocortisone cream','Clotrimazole']},
'nice|NG3':{d:['Metformin','Insulin','Folic acid']},
'nice|NG133':{d:['Labetalol','Nifedipine','Methyldopa']},
'nice|NG25':{d:['Nifedipine','Atosiban','Betamethasone (antenatal steroids)']},
'nice|NG207':{d:['Dinoprostone','Misoprostol','Oxytocin']},
'nice|NG126':{d:['Mifepristone','Misoprostol','Methotrexate']},
'nice|NG140':{d:['Mifepristone','Misoprostol']},
'nice|CG192':{d:['Sertraline','Amitriptyline','Quetiapine']},
'nice|NG255':{d:['Benzylpenicillin (Penicillin G)','Gentamicin','Co-amoxiclav']},
'nice|NG158':{d:['Rivaroxaban','Warfarin','Enoxaparin']},
'nice|NG89':{d:['Enoxaparin']},
'nice|NG257':{d:['Letrozole','Clomifene','Metformin']},
'nice|NG23':{d:['Oestradiol valerate','Dydrogesterone','Norethisterone']},
'nice|NG201':{d:['Folic acid','Vitamin D']},
'nice|NG73':{d:['Combined oral contraceptive','Mefenamic acid']},
'cosrh|EC':{d:['Levonorgestrel (emergency contraception)']},
'cosrh|CHC':{d:['Combined oral contraceptive']},
'cosrh|UKMEC':{d:['Combined oral contraceptive','Progestogen-only pill']},
'cosrh|PP':{d:['Combined oral contraceptive','Progestogen-only pill']},
'cosrh|DDI':{d:['Combined oral contraceptive'],f:['intx','Interaction checker']}
};
var OFF='gl_tips_off';
function off(){try{var o=JSON.parse(localStorage.getItem(OFF)||'[]');return o instanceof Array?o:[]}catch(e){return[]}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var st=document.createElement('style');
st.textContent='.gltip{position:relative;display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:8px;padding:6px 28px 6px 10px;border:1px dashed var(--c,#1F8A5B);border-radius:10px;background:rgba(255,255,255,.5);font-size:12px;color:#24323f}'
+'.gltip .gtlab{font-weight:600;white-space:nowrap}'
+'.gltip .gtchips{display:inline-flex;flex-wrap:wrap;gap:4px}'
+'.gltip a.gtchip{color:var(--c,#1F8A5B);font-weight:700;font-size:11.5px;text-decoration:none;border:1px solid var(--c,#1F8A5B);background:#fff;border-radius:999px;padding:1px 9px;white-space:nowrap}'
+'.gltip a.gtchip.gtf{background:var(--c,#1F8A5B);color:#fff}'
+'.gltip .gtx{position:absolute;top:3px;right:6px;border:none;background:none;color:#7d8b98;font-size:15px;line-height:1;cursor:pointer;padding:2px}'
+'body.dark .gltip{background:rgba(255,255,255,.04);color:#d7e2de}'
+'body.dark .gltip a.gtchip{background:transparent}'
+'body.dark .gltip a.gtchip.gtf{background:var(--c,#1F8A5B);color:#fff}';
document.head.appendChild(st);
function addTips(){
 var list=document.getElementById('list');if(!list)return;
 var offList=off();
 for(var key in TIPS){
  if(offList.indexOf(key)>-1)continue;
  var a=document.getElementById('i-'+encodeURIComponent(key));
  if(!a||!a.closest)continue;
  var card=a.closest('.card');if(!card)continue;
  var sub=card.querySelector('.r .s');if(sub&&sub.textContent.trim()==='Archived')continue;
  var sw=card.querySelector('.sum .sw');if(!sw)continue;
  if(sw.querySelector('.gltip'))continue;
  var cfg=TIPS[key];
  var h='<div class="gltip" role="note"><span class="gtlab">&#128138; Prescribing? <b>My O&amp;G Drugs</b></span><span class="gtchips">';
  h+=cfg.d.map(function(d){return '<a class="gtchip" href="'+APP+'?drug='+encodeURIComponent(d)+'">'+esc(d)+'</a>'}).join('');
  if(cfg.f)h+='<a class="gtchip gtf" href="'+APP+'?view='+cfg.f[0]+'">'+esc(cfg.f[1])+'</a>';
  h+='</span><button class="gtx" type="button" aria-label="Hide this tip" data-gtx="'+esc(key)+'">&times;</button></div>';
  var w=document.createElement('div');w.innerHTML=h;
  sw.appendChild(w.firstChild);
 }
}
document.addEventListener('click',function(ev){
 var b=ev.target&&ev.target.closest?ev.target.closest('[data-gtx]'):null;
 if(!b)return;
 var k=b.getAttribute('data-gtx');
 var o=off();if(o.indexOf(k)<0){o.push(k);try{localStorage.setItem(OFF,JSON.stringify(o))}catch(e){}}
 var t=b.closest('.gltip');if(t&&t.parentNode)t.parentNode.removeChild(t);
});
if(typeof render==='function'){var __rt=render;render=function(){__rt();addTips()}}
document.addEventListener('DOMContentLoaded',addTips);
addTips();
})();
