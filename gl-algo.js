/* My Guidelines: Algorithm cards. An "Algorithm" button on the matching guideline card opens our own algorithm card in place. */
(function(){
var A={
 'GTG 57':[{id:1,t:'Algorithm 1: Reduced fetal movements',img:'algo-1-rfm.png',alt:'Algorithm 1, reduced fetal movements: assessment and management from the first report to a plan, based on RCOG Green-top 57, 2nd edition (2026).',src:'RCOG Green-top 57, 2nd edition (2026)'}]
};
var TX='<h4>Text version</h4><p><b>Trigger:</b> woman reports reduced or absent fetal movements.</p><p><b>Step 1, confirm:</b> handheld Doppler fetal heart at all gestations [C]; symphysis-fundal height, blood pressure, urinalysis [C]; no kick-count charts or formal counting [A].</p><p><b>Route by gestation:</b> under <span class=g>24+0</span> Doppler only [GPP]; <span class=g>24+0 to 28+0</span> Doppler plus history of stillbirth or FGR risk factors [GPP]; from <span class=g>26+0</span> computerised CTG [B].</p><p><b class=xr>CTG abnormal:</b> senior obstetrician review, decisions by gestation and degree of anomaly [GPP]. SGA, umbilical Doppler or liquor anomalies: manage as SGA / FGR (GTG 31) [GPP].</p><p><b class=xt>CTG normal:</b> after <span class=g>28+0</span>, ultrasound if RFM persists despite a normal CTG, there are extra FGR or stillbirth risk factors, and no scan in the last 2 weeks [B]. Growth, liquor and Dopplers all normal: continue.</p><p><b>Then:</b> no objective compromise: reassure, no indication to expedite birth [A]. Second episode: further assessment at the maternity unit [B].</p><p><b class=xr>Exam pearls:</b> movements plateau after <span class=g>32</span> weeks but do not fall in the 3rd trimester [B]; recurrent RFM: review predisposing causes [C]; multiple pregnancy: CTG, growth, liquor and umbilical Doppler [C]; after <span class=g>39+0</span> with RFM, expediting birth shows no added risk, individualise [A].</p>';
window.GL_ALGOS=A;window.GL_ALTX=TX;
function css(){if(document.getElementById('glalcss'))return;var s=document.createElement('style');s.id='glalcss';
s.textContent='.alb{text-decoration:none;position:absolute;top:50%;transform:translateY(-50%);right:10px;display:inline-flex;align-items:center;padding:2px 9px;border-radius:999px;background:#fff;color:#b45309;border:1.5px solid #b45309;font:700 11px/1.4 system-ui,-apple-system,sans-serif;cursor:pointer}.hasmn .alb{right:100px}.alb[aria-expanded=true]{background:#b45309;color:#fff}details.sum.hasal>summary{position:relative;padding-right:100px}details.sum.hasal.hasmn>summary{padding-right:190px}'
+'.alp{margin:0;padding:8px 10px 10px;background:#fff;border-top:1px dashed #d5dde6}.alp[hidden]{display:none}.alp img{display:block;width:100%;height:auto;border-radius:8px;border:1px solid #d5dde6}.alp .alc{font-size:12px;color:#5d6f84;margin:6px 0 0;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}.alx{font-size:13px;color:#1c2733}.alx h4{margin:10px 0 4px;color:#b42318;font-size:13px}.alx p{margin:0 0 6px}.alx .g{color:#15803d;font-weight:700}.alx .xr{font-size:inherit;color:#b42318}.alx .xt{font-size:inherit;color:#0f766e}.alp .alc a{color:#12355B;font-weight:700}';
document.head.appendChild(s)}
function apply(){css();document.querySelectorAll('.card:not([data-al])').forEach(function(c){var b=c.querySelector('.r .b');if(!b)return;var m=A[b.textContent.trim()];c.setAttribute('data-al','1');if(!m)return;
 var d=c.querySelector('details.sum');if(!d)return;var sm=d.querySelector('summary');if(!sm)return;d.classList.add('hasal');
 var p=document.createElement('div');p.className='alp';p.hidden=true;
 m.forEach(function(x){var img=document.createElement('img');img.alt=x.alt;img.src=x.img;p.appendChild(img);
  var q=document.createElement('div');q.className='alc';var a=document.createElement('a');a.href=x.img;a.target='_blank';a.rel='noopener';a.textContent='Open full size';q.appendChild(a);
  var l=document.createElement('a');l.href='algorithms.html';l.textContent='All algorithms';q.appendChild(l);p.appendChild(q);var tv=document.createElement('div');tv.className='alx';tv.innerHTML=TX;p.appendChild(tv)});
 var bt=document.createElement('a');bt.className='alb';bt.setAttribute('role','button');bt.setAttribute('aria-expanded','false');bt.textContent='Algorithm';bt.href='#';
 bt.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var o=p.hidden;p.hidden=!o;bt.setAttribute('aria-expanded',o?'true':'false')});
 sm.appendChild(bt);c.insertBefore(p,d)})}
function go(){apply()}
go();
if(window.MutationObserver){var t=null;new MutationObserver(function(){clearTimeout(t);t=setTimeout(go,60)}).observe(document.body,{childList:true,subtree:true})}
})();
