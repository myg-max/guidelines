/* MRCOG Part 1: Biostatistics flashcards. Original wording and layout. To add a card, push a new object to FC. */
(function(){
var tabs=document.querySelector('.tabs'),anchor=document.querySelector('#emqSection');if(!tabs||!anchor)return;
function T(c,t,x){return '<div class="fcm" style="--c:'+c+';--t:'+t+'"><div class="fcmh">'+x[0]+'</div><div class="fcmf">'+x[1]+'</div><div class="fcmd">'+x[2]+'</div></div>'}
var FC=[{id:'screening',title:'Screening and diagnostic tests',sub:'Before any formula, ask: out of whom?',html:
'<div class="fcs" style="--c:#0e7490"><span class="fcn">1</span> The four boxes</div>'
+'<table class="fct"><tr><th></th><th style="background:#0e7490">Has the disease</th><th style="background:#6d28d9">No disease</th></tr>'
+'<tr><th style="background:#1d4ed8">Test positive</th><td style="background:#d9f2e3"><b>TP</b><br>true positive</td><td style="background:#fde7d3"><b>FP</b><br>false positive</td></tr>'
+'<tr><th style="background:#b45309">Test negative</th><td style="background:#fddcdc"><b>FN</b><br>false negative</td><td style="background:#d3f1f4"><b>TN</b><br>true negative</td></tr></table>'
+'<div class="fcs" style="--c:#6d28d9"><span class="fcn">2</span> Four measures</div>'
+T('#1d4ed8','#e9effd',['Sensitivity','TP \u00f7 (TP + FN)','Of all people <b>with</b> the disease, the share the test picks up.'])
+T('#6d28d9','#f0eafc',['Specificity','TN \u00f7 (TN + FP)','Of all people <b>without</b> the disease, the share the test clears.'])
+T('#c2410c','#fdf0e6',['Positive predictive value (PPV)','TP \u00f7 (TP + FP)','Of all <b>positive</b> tests, the share that are truly diseased.'])
+T('#15803d','#e8f5ec',['Negative predictive value (NPV)','TN \u00f7 (TN + FN)','Of all <b>negative</b> tests, the share that are truly disease-free.'])
+'<div class="fcp">Sensitivity and specificity use the <b>disease columns</b> as the denominator. PPV and NPV use the <b>test rows</b>.</div>'
+'<div class="fcs" style="--c:#b45309"><span class="fcn">3</span> Worked example</div>'
+'<div class="fcx">1000 women screened, 10% have the disease: <b>TP 90, FP 60, FN 10, TN 840</b></div>'
+'<div class="fcg"><div style="--c:#1d4ed8;--t:#e9effd"><i>Sensitivity</i><b>90%</b><small>90 \u00f7 100</small></div><div style="--c:#6d28d9;--t:#f0eafc"><i>Specificity</i><b>93.3%</b><small>840 \u00f7 900</small></div><div style="--c:#c2410c;--t:#fdf0e6"><i>PPV</i><b>60%</b><small>90 \u00f7 150</small></div><div style="--c:#15803d;--t:#e8f5ec"><i>NPV</i><b>98.8%</b><small>840 \u00f7 850</small></div></div>'
+'<div class="fcs" style="--c:#be185d"><span class="fcn">4</span> Prevalence changes the predictive values</div>'
+'<div class="fcx">Same test, but only 1% have the disease (1000 women: <b>TP 9, FP 66, FN 1, TN 924</b>): sensitivity and specificity are unchanged, <b>PPV falls to 12%</b> and NPV rises to 99.9%.</div>'
+'<div class="fcb" style="--c:#be185d">Prevalence \u2191 \u2192 <b>PPV \u2191</b> and <b>NPV \u2193</b>. Prevalence \u2193 \u2192 PPV \u2193 and NPV \u2191.</div>'
+'<div class="fcs" style="--c:#0f766e"><span class="fcn">5</span> Likelihood ratios and error rates</div>'
+T('#0f766e','#e2f5f2',['Positive likelihood ratio (LR+)','sensitivity \u00f7 (1 \u2212 specificity)','Example: 0.90 \u00f7 0.067 = <b>13.5</b>. A higher LR+ means a positive result raises the odds of disease more.'])
+T('#4338ca','#ecebfb',['Negative likelihood ratio (LR\u2212)','(1 \u2212 sensitivity) \u00f7 specificity','Example: 0.10 \u00f7 0.933 = <b>0.107</b>. The closer to 0, the more a negative result lowers the odds.'])
+'<div class="fcp">False-positive rate = 1 \u2212 specificity. False-negative rate = 1 \u2212 sensitivity. <b>Pre-test odds \u00d7 LR = post-test odds.</b> Use proportions (0.90), not percentages, in the LR formulas.</div>'
+'<div class="fcs" style="--c:#7c3aed"><span class="fcn">6</span> Memory aids (our own wording)</div>'
+'<div class="fcm" style="--c:#1d4ed8;--t:#e9effd"><div class="fcmh">SnNout</div><div class="fcmd">A highly <b>Sen</b>sitive test, when <b>N</b>egative, rules the disease <b>out</b>.</div></div>'
+'<div class="fcm" style="--c:#c2410c;--t:#fdf0e6"><div class="fcmh">SpPin</div><div class="fcmd">A highly <b>Sp</b>ecific test, when <b>P</b>ositive, rules the disease <b>in</b>.</div></div>'
+'<div class="fcp">Always interpret a result together with the pre-test probability.</div>'
+'<div class="fcsrc">Formulas checked against StatPearls, Diagnostic Testing Accuracy (NCBI Bookshelf NBK557491) and the NCBI Methods Guide appendix (NBK98249). SnNout and SpPin: Oxford CEBM.</div>'}];
var st=document.createElement('style');
st.textContent='#fcSection{margin-bottom:20px}#fcSection h2{font-size:20px;margin:0 0 6px}#fcSection .fcsub{font-size:14px;color:var(--muted);margin:0 0 12px}'
+'#fcSection .fcc{background:#fbf7ff;border:1px solid var(--line);border-radius:18px;overflow:hidden;margin:0 0 16px}'
+'#fcSection .fcb0{height:8px;background:linear-gradient(90deg,#b42318,#c2410c,#eab308,#15803d,#0e7490,#1d4ed8,#6d28d9)}'
+'#fcSection .fch{background:linear-gradient(120deg,#0d2a4a,#3b2a8c 60%,#6d28d9);color:#fff;padding:14px 16px 12px}#fcSection .fch i{font:800 11px system-ui,sans-serif;letter-spacing:.14em;color:#ffd166;font-style:normal}#fcSection .fch b{display:block;font-size:22px;line-height:1.15;margin:4px 0 2px}#fcSection .fch span{font-size:13.5px;color:#e3dcff}'
+'#fcSection .fcbody{padding:12px 12px 4px}'
+'#fcSection .fcs{display:flex;align-items:center;gap:8px;font:800 15px/1.25 system-ui,sans-serif;color:var(--c);margin:14px 0 8px;padding-bottom:4px;border-bottom:2px solid var(--c)}#fcSection .fcn{flex:none;width:24px;height:24px;border-radius:50%;background:var(--c);color:#fff;font-size:13px;display:inline-flex;align-items:center;justify-content:center}'
+'#fcSection .fct{width:100%;border-collapse:separate;border-spacing:4px;table-layout:fixed;font-size:13.5px;text-align:center}#fcSection .fct th{color:#fff;padding:8px 4px;border-radius:8px;font-size:13px}#fcSection .fct td{padding:10px 4px;border-radius:8px;color:#1c2733;line-height:1.3}'
+'#fcSection .fcm{border:2px solid var(--c);background:var(--t);border-radius:12px;padding:9px 12px;margin:0 0 8px}#fcSection .fcmh{font:800 15px system-ui,sans-serif;color:var(--c)}#fcSection .fcmf{font:700 16px system-ui,sans-serif;color:#1c2733;margin:2px 0}#fcSection .fcmd{font-size:14px;line-height:1.4;color:#1c2733}#fcSection .fcmd b{color:var(--c)}'
+'#fcSection .fcp{font-size:13.5px;line-height:1.45;background:#fff;border:1px dashed #b9b2d8;border-radius:10px;padding:8px 10px;margin:4px 0 6px}'
+'#fcSection .fcx{font-size:14px;line-height:1.45;margin:0 0 8px}#fcSection .fcb{border-radius:10px;background:#fce7f3;border:2px solid var(--c);padding:9px 12px;font-size:15px;margin:0 0 6px}'
+'#fcSection .fcg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 6px}#fcSection .fcg>div{border:2px solid var(--c);background:var(--t);border-radius:12px;padding:8px 6px;text-align:center}#fcSection .fcg i{display:block;font:700 12.5px system-ui,sans-serif;font-style:normal;color:var(--c)}#fcSection .fcg b{display:block;font:800 24px system-ui,sans-serif;color:var(--c)}#fcSection .fcg small{font-size:12px;color:#5d6f84}'
+'#fcSection .fcsrc{font-size:11.5px;color:var(--muted);margin:8px 0 6px}'
+'#fcSection .fcf{background:linear-gradient(120deg,#0d2a4a,#3b2a8c);color:#fff;padding:10px 16px;font:700 14px system-ui,sans-serif}';
document.head.appendChild(st);
var btn=document.createElement('button');btn.type='button';btn.id='tabFc';btn.textContent='Flashcards';
tabs.insertBefore(btn,document.querySelector('#tabMock')||null);
var sec=document.createElement('div');sec.id='fcSection';sec.className='hidden';anchor.parentNode.insertBefore(sec,anchor.nextSibling);
var h='<h2>Biostatistics flashcards</h2><p class="fcsub">Quick colour-coded recaps in our own words.</p>';
FC.forEach(function(c){h+='<div class="fcc"><div class="fcb0"></div><div class="fch"><i>BIOSTATISTICS</i><b>'+c.title+'</b><span>'+c.sub+'</span></div><div class="fcbody">'+c.html+'</div><div class="fcf">Dr. Mostafa ElGendy - MRCOG</div></div>'});
sec.innerHTML=h;
function others(){['#sbaSection','#emqSection','#mockSection','#notesSection'].forEach(function(s){var e=document.querySelector(s);if(e)e.classList.add('hidden')});['tabSba','tabEmq','tabMock','tabNotes'].forEach(function(i){var e=document.getElementById(i);if(e)e.classList.remove('active')})}
btn.addEventListener('click',function(){others();sec.classList.remove('hidden');btn.classList.add('active');window.scrollTo({top:0})});
tabs.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button');if(b&&b!==btn){sec.classList.add('hidden');btn.classList.remove('active')}},true);
})();
