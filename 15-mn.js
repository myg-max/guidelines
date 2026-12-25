/* MRCOG Part 1: Mnemonics button next to each Study notes chapter that has one. Established mnemonics reworded; ours marked; all labelled for review; no sources. */
(function(){
var MN={
 '1. Cell biology, embryology and placenta':[
  {t:'Trisomy ages: number anchors (for your review)',l:['13: Patau syndrome - hits Puberty','18: Edwards syndrome - can Vote','21: Down syndrome - can Drink'],n:'A memory anchor that ties each trisomy to the age that sounds like its number.'},
  {t:'Testicular feminization S (Morris S): → MORRIS (for your review)',l:['M: Male "xy, hormones"','O: Only fat in breasts','R: Receptor insensitive to androgen','R: Recessive "x-linked dis."','I: Internal testis','S: Sexy female']},
 ],
 '2. Anatomy':[
  {t:'NAVY: femoral triangle, outside to inside (for your review)',l:['Nerve: femoral nerve','Artery: femoral artery','Vein: femoral vein','Y-fronts: the empty space, then lymphatics medially']},
  {t:'Water under the bridge: the ureter and the uterine artery (for your review)',l:['The uterine artery is the bridge','Water (urine) in the ureter flows under the bridge','So the artery crosses over the ureter, about 1.5 to 2 cm from the cervix']}
 ],
 '3. General physiology and biochemistry':[
  {t:'Blood up, pressure down: pregnancy circulation (our own mnemonic, for your review)',l:['Blood up: plasma volume and cardiac output rise','Pressure down: systemic vascular resistance and blood pressure fall, lowest in mid-pregnancy']}
 ],
 '4. Endocrinology':[
  {t:'FLAT PiG: anterior pituitary hormones (for your review)',l:['F: FSH','L: LH','A: ACTH','T: TSH','Pi: Prolactin','G: Growth hormone']}
 ],
 '5. Pathology':[
  {t:'Mole: bleeds early, grows fast, hormone very high (our own mnemonic, for your review)',l:['Bleeds early: irregular bleeding in early pregnancy','Grows fast: uterus large for dates','Hormone very high: hCG far above expected - think molar pregnancy']}
 ],
 '6. Microbiology and immunology':[
  {t:'TORCH: congenital infections (for your review)',l:['T: Toxoplasma','O: Other (syphilis, parvovirus, varicella)','R: Rubella','C: Cytomegalovirus','H: Herpes simplex']},
  {t:'First baby sensitises, second baby suffers (our own mnemonic, for your review)',l:['First Rh-positive baby: the mother makes anti-D antibodies, usually at delivery','Second Rh-positive baby: those antibodies cross and cause haemolytic disease']}
 ],
 '7. Pharmacology':[
  {t:'2, 3-8, after: teratogen timing (our own mnemonic, for your review)',l:['Up to 2 weeks: all or none - loss or no effect','Weeks 3 to 8: organs form - highest malformation risk','After that: growth and brain effects, not major malformations']}
 ],
 '8. Statistics and research':[
  {t:'SnNout and SpPin (for your review)',l:['SnNout: a very Sensitive test, when Negative, rules the disease out','SpPin: a very Specific test, when Positive, rules the disease in']},
  {t:'The study ladder: stronger as you climb (for your review)',l:['Case report or series','Case-control study','Cohort study','Randomised controlled trial','Systematic review and meta-analysis']}
 ],
 '9. Ethics and governance':[
  {t:'The 4 principles of medical ethics (for your review)',l:['Autonomy: respect her decisions','Beneficence: do good','Non-maleficence: do no harm','Justice: treat fairly']}
 ]
};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function css(){if(document.getElementById('p1mncss'))return;var st=document.createElement('style');st.id='p1mncss';
st.textContent='#notesSection .nt-chw{display:flex;flex-wrap:wrap;align-items:stretch}#notesSection .nt-chw>.nt-grp{flex:1;min-width:0;width:auto!important}#notesSection .nt-chw>.nt-chb,#notesSection .nt-chw>.nt-mnp{flex-basis:100%}'+
'#notesSection .nt-mnb{flex:none;align-self:center;min-height:40px;border:0;border-radius:999px;background:#fff;color:var(--gc,#0e6b6e);font:800 13px/1 system-ui,-apple-system,sans-serif;padding:0 14px;cursor:pointer;margin-left:8px;box-shadow:0 2px 6px rgba(0,0,0,.18)}#notesSection .nt-mnb[aria-expanded=true]{outline:3px solid #fff;outline-offset:-3px}'
+'#notesSection .nt-mnp{margin:8px 0 4px;padding:10px 12px;background:var(--card);border:1px solid var(--line);border-left:5px solid #C2410C;border-radius:10px}#notesSection .nt-mnp[hidden]{display:none}'
+'#notesSection .nt-mnp h4{margin:0 0 5px;font-size:14px;color:#B42318}#notesSection .nt-mnp ul{margin:0 0 8px;padding-left:18px}#notesSection .nt-mnp li{margin:3px 0;font-size:14px;line-height:1.5}'
+'#notesSection .nt-mnp .nt-mnn{margin:2px 0 8px;font-size:13px;color:var(--muted);font-style:italic}'
+'@media(prefers-color-scheme:dark){#notesSection .nt-mnp h4{color:#f28b82}}';
document.head.appendChild(st)}
function buildPanel(items){var p=document.createElement('div');p.className='nt-mnp';p.hidden=true;
p.innerHTML=items.map(function(it){return '<h4>'+esc(it.t)+'</h4><ul>'+it.l.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>'+(it.n?'<p class="nt-mnn">'+esc(it.n)+'</p>':'')}).join('');
return p}
function inject(){var sec=document.getElementById('notesSection');if(!sec)return;css();
sec.querySelectorAll('.nt-chw').forEach(function(w){
 if(w.querySelector('.nt-mnb'))return;
 var key=w.dataset.c,items=MN[key];if(!items)return;
 var hd=w.querySelector('.nt-grp');if(!hd)return;
 var b=document.createElement('button');b.type='button';b.className='nt-mnb';b.textContent='Mnemonics';b.setAttribute('aria-expanded','false');
 var p=buildPanel(items);
 hd.insertAdjacentElement('afterend',p);
 b.addEventListener('click',function(e){e.stopPropagation();var open=p.hidden;p.hidden=!open;b.setAttribute('aria-expanded',open?'true':'false')});
 hd.insertAdjacentElement('afterend',b);
})}
var sec=document.getElementById('notesSection');
if(sec){new MutationObserver(function(){inject()}).observe(sec,{childList:true,subtree:false});inject()}
else{var mo=new MutationObserver(function(){var s=document.getElementById('notesSection');if(s){mo.disconnect();new MutationObserver(function(){inject()}).observe(s,{childList:true,subtree:false});inject()}});mo.observe(document.body,{childList:true,subtree:true})}
})();
