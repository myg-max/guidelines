/* MRCOG Part 1: original study notes per syllabus topic. Free plan: first FREE notes open; full plan: all. */
(function(){
var FREE=3, LS=localStorage;
function $(s){return document.querySelector(s)}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var N0=(window.P1_NOTES||[]).concat(window.P1_NOTES_NEW||[]);
var CHS=['1. Cell biology, embryology and placenta','2. Anatomy','3. General physiology and biochemistry','4. Endocrinology','5. Pathology','6. Microbiology and immunology','7. Pharmacology','8. Statistics and research','9. Data interpretation','10. Ethics and governance'];
var CHT={"Pelvic floor, perineum and the pudendal nerve":1,"Blood supply, lymphatics and the ureter in the pelvis":1,"Pelvic supports and pelvic types":1,"Development of the genital tract":0,"Fetal circulation and early development":0,"Inheritance, chromosomal conditions and prenatal screening":0,"The menstrual cycle and ovarian hormones":3,"Hormones of pregnancy":3,"Maternal physiological adaptation to pregnancy":2,"Fetal oxygen delivery and lung maturation":2,"Diagnostic test accuracy":7,"Study design, bias and hypothesis testing":7,"Choosing a statistical test":7,"Drugs in pregnancy: key safety points":6,"Infections in pregnancy and fetal consequences":5,"Immunology relevant to obstetrics":5,"Gynaecological tumours: key facts":4,"Anterior abdominal wall, nerves and surgical hazards":1,"Uterus, tubes and ovary: relations and supports":1,"Thyroid, diabetes and prolactin in pregnancy":3,"Consent, capacity and confidentiality":9},OLDN=(window.P1_NOTES||[]).length;
var N=N0.map(function(n,i){var c=CHT[n.title];if(c==null)c=/Embryo|Genetic/.test(n.g)?0:/Anat/.test(n.g)?1:/Endocrin/.test(n.g)?3:/Physiol/.test(n.g)?2:/Patho/.test(n.g)?4:/Microb|Immun/.test(n.g)?5:/Pharm/.test(n.g)?6:/^Data Interpretation$/.test(n.g)?8:/Statist/.test(n.g)?7:9;var o={};for(var k in n)o[k]=n[k];o.g=CHS[c];o._c=c;o._f=/Physiol/.test(n.g);o._phys=o._f;o._i=(i>=OLDN?-1:i);return o}).sort(function(a,b){return a._c-b._c||a._i-b._i});
var TRIAL_NOTES=["Acid-base balance and blood gases", "Steroid hormone synthesis and the adrenal cortex", "Vitamin B12 and folate: absorption, deficiency and megaloblastic anaemia", "Maternal physiological adaptation to pregnancy", "Fetal oxygen delivery and lung maturation"];
N.forEach(function(n){n._f=n._phys&&TRIAL_NOTES.indexOf(n.title)!==-1});
window.P1_FREE_NOTE_TITLES=TRIAL_NOTES.filter(function(title){return N.some(function(n){return n._f&&n.title===title})});
var tabs=$('.tabs');if(!tabs||!N.length)return;
var st=document.createElement('style');
st.textContent='#notesSection{margin-bottom:20px}#notesSection h2{font-size:20px;margin:0 0 6px}'
+'#notesSection .nt-sub{font-size:14px;color:var(--muted);margin:0 0 12px}'
+'#notesSection .nt-grp{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--teal-d);margin:16px 0 6px}'
+'#notesSection details{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--teal);border-radius:12px;padding:10px 14px;margin:0 0 8px}'
+'#notesSection .nt-tipb{display:flex;align-items:center;gap:9px;margin:0 0 12px;padding:10px 16px;min-height:46px;background:linear-gradient(135deg,#FBBF24,#F97316);border:0;border-radius:14px;font:800 15px/1.2 system-ui,-apple-system,sans-serif;color:#fff;text-shadow:0 1px 1px rgba(124,45,18,.45);cursor:pointer;animation:ntring 1.6s ease-out infinite,ntbob 2.4s ease-in-out infinite}'
+'#notesSection .nt-tipn{background:#fff;color:#C2410C;border-radius:7px;padding:2px 8px;font-size:11px;font-weight:800;text-shadow:none;letter-spacing:.4px;animation:ntbadge 1.2s ease-in-out infinite}'
+'#notesSection .nt-tipc{font-size:13px;transition:transform .2s}#notesSection .nt-tipb[aria-expanded=true] .nt-tipc{transform:rotate(180deg)}'
+'#notesSection .nt-tipp{margin:-2px 0 12px;padding:12px 14px;background:#FFF7ED;border:1.5px solid #FDBA74;border-radius:12px;font-size:14px;line-height:1.55;color:#7c2d12}#notesSection .nt-tipp[hidden]{display:none}'
+'#notesSection .nt-tipok{display:block;margin:12px 0 0;padding:10px 20px;min-height:44px;border:0;border-radius:10px;background:#EA580C;color:#fff;font:700 14px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer}'
+'@keyframes ntring{0%{box-shadow:0 0 0 0 rgba(249,115,22,.75),0 0 14px rgba(251,191,36,.8)}70%{box-shadow:0 0 0 14px rgba(249,115,22,0),0 0 22px rgba(251,191,36,.9)}100%{box-shadow:0 0 0 0 rgba(249,115,22,0),0 0 14px rgba(251,191,36,.8)}}@keyframes ntbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}@keyframes ntbadge{0%,100%{transform:scale(1)}50%{transform:scale(1.15)}}@media (prefers-reduced-motion:reduce){#notesSection .nt-tipb,#notesSection .nt-tipn{animation:none}#notesSection .nt-tipb{box-shadow:0 0 0 3px rgba(249,115,22,.4),0 0 14px rgba(251,191,36,.9)}}'
+'#notesSection .nt-ic{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.22)}'
+'#notesSection summary{cursor:pointer;font-weight:700;font-size:16px;min-height:30px;line-height:1.35}'
+'#notesSection ul{margin:8px 0 8px;padding-left:20px}#notesSection li{margin:5px 0;font-size:15px;line-height:1.5}'
+'#notesSection .nt-src{font-size:12.5px;color:var(--muted);font-weight:700;margin-top:6px}'
+'#notesSection .nt-lbl{color:#B42318;font-weight:700}#notesSection .pbx{color:#1D4ED8;font-weight:700;background:#DBEAFE;border-radius:3px;padding:0 2px}#notesSection .pg{color:#047857;font-weight:600}#notesSection .po{color:#C2410C;font-weight:600}'
+'@media(prefers-color-scheme:dark){#notesSection .nt-lbl{color:#f28b82}#notesSection .pbx{color:#bcd3ff;background:#1e3a6e}#notesSection .pg{color:#6ee7b7}#notesSection .po{color:#fdba74}}'
+'#notesSection .nt-fig{margin:10px 0;padding:8px;border:1px solid var(--line);border-radius:10px;background:var(--card)}#notesSection .nt-fig svg{width:100%;height:auto;display:block}#notesSection .nt-figt{font-size:12.5px;font-weight:700;color:var(--teal-d);margin:0 0 4px;text-transform:uppercase;letter-spacing:.04em}'
+'#notesSection .nt-tw{overflow-x:auto;margin:10px 0;border:1px solid var(--line);border-radius:10px}#notesSection table{border-collapse:collapse;width:100%;font-size:12px;line-height:1.35}#notesSection th{background:var(--btn);text-align:left;padding:5px 6px;border:1px solid var(--line);color:#B42318}#notesSection td{padding:5px 6px;border:1px solid var(--line);vertical-align:top;min-width:84px}'
+'#notesSection .nt-mn{margin:10px 0;padding:9px 12px;border-left:4px solid #C2410C;background:var(--btn);border-radius:8px;font-size:14.5px;line-height:1.5}#notesSection .nt-mn b{color:#C2410C}'
+'#notesSection .nt-grp{background:var(--gc);color:#fff!important;border:0!important;border-radius:10px;padding:8px 12px;font-size:13px;margin:18px 0 8px}'
+'.nt-chw{margin:10px 0}#notesSection .nt-grp{display:flex;align-items:center;gap:10px;width:100%;min-height:56px;text-align:left;font:inherit;font-size:15px;font-weight:800;letter-spacing:0;text-transform:none;border-radius:14px!important;padding:10px 14px!important;margin:0!important;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.14)}#notesSection .nt-gt{flex:1}#notesSection .nt-cnt{font-size:12px;font-weight:700;background:rgba(255,255,255,.22);border-radius:999px;padding:3px 10px;white-space:nowrap}#notesSection .nt-chev{width:10px;height:10px;border-right:3px solid #fff;border-bottom:3px solid #fff;transform:rotate(-45deg);transition:transform .15s;margin:0 4px}#notesSection .nt-chw.open .nt-chev{transform:rotate(45deg)}#notesSection .nt-chb{display:none;padding:8px 0 4px 6px;border-left:3px solid var(--gc);margin:0 0 0 10px}#notesSection .nt-chw.open .nt-chb{display:block}'
+'#notesSection details{border-left-width:6px;background:linear-gradient(90deg,var(--gt),transparent 55%),var(--card)}'
+'#notesSection summary{color:var(--gc)!important;font-size:17px}'
+'#notesSection .nt-ks{color:var(--gc);font-weight:600}'
+'#notesSection th{background:var(--gc)!important;color:#fff!important;border-color:var(--gc)!important}'
+'#notesSection tbody tr:nth-child(even) td{background:var(--gt)}'
+'#notesSection .nt-figt{background:var(--gc);color:#fff;border-radius:6px;padding:4px 8px;display:inline-block}'
+'#notesSection .nt-mn{background:#FFF7ED;border:1px solid #FDBA74;border-left:5px solid #C2410C;color:#431407}#notesSection .nt-mn b{color:#C2410C}'
+'#notesSection .nt-qr{margin:10px 0;padding:10px 12px;border:2px solid var(--gc);border-radius:10px;background:var(--gt);font-size:14px}#notesSection .nt-qr b{display:block;color:var(--gc);margin-bottom:4px;text-transform:uppercase;font-size:12.5px;letter-spacing:.04em}#notesSection .nt-qr ul{margin:4px 0 0;padding-left:18px}#notesSection .nt-qr li{font-size:14px;margin:3px 0}'
+'#notesSection .nt-src{border-top:1px dashed var(--line);padding-top:6px;color:var(--gc)}'
+'@media(prefers-color-scheme:dark){#notesSection .nt-mn{background:#3a2a1c;border-color:#9a4f1a;color:#fde8d4}#notesSection .nt-ks{filter:brightness(1.8)}}'
+'#notesSection summary{display:flex;align-items:center;justify-content:space-between;gap:8px}#notesSection .nt-star{font-size:26px;line-height:1;color:#94a3b8;min-width:44px;min-height:44px;display:flex;align-items:center;justify-content:center;cursor:pointer}#notesSection .nt-star.on{color:#e0a100}'
+'#notesSection .nt-favb{min-height:44px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:12px;padding:0 12px;font-size:14px;font-weight:700;cursor:pointer;margin-right:8px}#notesSection .nt-favb.on{background:#e0a100;color:#fff;border-color:#e0a100}'
+'#notesSection .nt-src a.nt-sl{color:var(--gc);text-decoration:underline;font-weight:700}'
+'#notesSection .nt-lock{background:var(--btn);border:1px dashed var(--line);border-radius:12px;padding:10px 14px;margin:0 0 8px;font-size:15px;color:var(--muted)}'
+'#notesSection .nt-sw{display:flex;gap:8px;align-items:center;margin:0 0 12px}#notesSection #ntSearch{flex:1;padding:8px 12px;border:1px solid var(--line);border-radius:10px;font-size:14px;background:var(--card);color:inherit}'
+'#notesSection .nt-trialtip{margin:8px 0 15px;padding:14px 14px 12px;border:1px solid #a9d9d3;border-radius:12px;background:#edf8f6;color:#183538}#notesSection .nt-trialtag{color:#0c6460;font-size:11px;line-height:1.3;font-weight:800;letter-spacing:.08em}#notesSection .nt-trialtip h3{font:700 18px/1.25 system-ui,sans-serif;margin:5px 0 8px}#notesSection .nt-trialtip ol{margin:0;padding-inline-start:22px;font-size:14px;line-height:1.3}#notesSection .nt-trialtip li{padding-inline-start:3px;margin:0 0 6px}#notesSection .nt-trialtip p{border-top:1px solid #bcded9;margin:9px 0 0;padding-top:8px;color:#285252;font-size:12.5px;line-height:1.4}'
+'#notesSection #ntCount{font-size:12.5px;color:var(--muted);white-space:nowrap}#notesSection mark.qh{background:#FFEB3B;color:inherit;padding:0 1px;border-radius:2px}';
document.head.appendChild(st);
var btn=document.createElement('button');btn.type='button';btn.id='tabNotes';btn.textContent='Study notes';
tabs.insertBefore(btn,$('#tabMock')||null);
var sec=document.createElement('div');sec.id='notesSection';sec.className='hidden';
var anchor=$('#emqSection');anchor.parentNode.insertBefore(sec,anchor.nextSibling);
var PAL=[[/\b(\d+(?:\.\d+)?(?:\+\d+)?(?:\s?[-\u2013]\s?\d+(?:\.\d+)?(?:\+\d+)?)?\s?(?:mg\/kg|mg|mcg|micrograms?|kg|g|IU|units|mL|ml|mmol\/L|mmHg|mm|cm|%|weeks?|hours?|minutes?|days?|months?|cycles?))\b/g,'pg'],[/\b(avoid|contraindicated|do not|must not|never|urgent(?:ly)?|immediate(?:ly)?|emergency|high risk|risk of|caution|warning|fatal|life-threatening|should not|at risk|injury)\b/gi,'po']];
function pal(h){var parts=h.split(/(<[^>]+>)/),dep=0;for(var i=0;i<parts.length;i++){var p=parts[i];if(p.charAt(0)==='<'){if(/^<span class="(pbx|nt-lbl)">/.test(p))dep++;else if(/^<\/span>/.test(p)&&dep>0)dep--;continue}if(dep>0||!p)continue;PAL.forEach(function(r){p=p.replace(r[0],function(s){return '\u0001'+r[1]+'\u0002'+s+'\u0003'})});parts[i]=p.replace(/\u0001(\w+)\u0002/g,'<span class="$1">').replace(/\u0003/g,'</span>')}return parts.join('')}
var CCOL=['#6D28D9','#0F766E','#1D4ED8','#BE185D','#B45309','#047857','#B91C1C','#4338CA','#0E7490','#475569'];
var ICO=['<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>','<path d="M7 17l10-10"/><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/>','<path d="M2 12h5l2.5-6 4 12 2.5-6h6"/>','<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>','<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l6 6"/>','<rect x="5" y="8" width="14" height="8" rx="4"/><path d="M3 12h2M19 12h2M12 4v4M12 16v4"/>','<g transform="rotate(-45 12 12)"><rect x="3" y="8" width="18" height="8" rx="4"/><path d="M12 8v8"/></g>','<path d="M5 20V12M12 20V5M19 20v-9"/>','<path d="M3 12h4l3-7 4 14 3-7h4"/>','<path d="M12 4v16M5 20h14M5 8h14M5 8l-3 6h6zM19 8l-3 6h6z"/>'],RAD=['14px','22px 8px 22px 8px','8px 22px 8px 22px','28px','6px','22px 22px 8px 8px','14px 4px 14px 4px','8px 8px 22px 22px','18px','4px'];
function icon(ci){return '<span class="nt-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+ICO[ci]+'</svg></span>'}
function gc(g){g=String(g||'');var ci=CHS.indexOf(g);if(ci>-1)return CCOL[ci];return /embryo|genetic/i.test(g)?'#6D28D9':/endocrin/i.test(g)?'#BE185D':/physiol/i.test(g)?'#0E7490':/statist/i.test(g)?'#1D4ED8':/pharm|microb|patho|immun/i.test(g)?'#047857':/ethic/i.test(g)?'#475569':'#0e6b6e'}
function gt(g){var c=gc(g);return 'rgba('+parseInt(c.slice(1,3),16)+','+parseInt(c.slice(3,5),16)+','+parseInt(c.slice(5,7),16)+',.10)'}
function ks(h){var d=0,tag=false,i;for(i=0;i<h.length;i++){var c=h[i];if(c==='<'){tag=true;if(h.substr(i,5)==='<span')d++;else if(h.substr(i,7)==='</span>')d--}else if(c==='>')tag=false;else if(!tag&&d===0&&c==='.'&&h[i+1]===' '&&i>25&&i<190){return '<span class="nt-ks">'+h.slice(0,i+1)+'</span>'+h.slice(i+1)}}return h}
function fmt(x,hy,noks){var lab='',m=/^([^:.]{3,48}):\s/.exec(x);if(m){lab=m[1];x=x.slice(m[0].length)}(hy||[]).forEach(function(p){var k=x.indexOf(p);if(k>=0)x=x.slice(0,k)+'\u0004'+p+'\u0005'+x.slice(k+p.length)});if(x.indexOf('\u0004')<0){x=x.replace(/\b(first-line|commonest|most common|highest|lowest|gold standard|most favourable|most at risk)\b(\s+[A-Za-z0-9-]+){0,5}/i,function(m){return '\u0004'+m+'\u0005'})}var h=esc(x).replace(/\u0004/g,'<span class="pbx">').replace(/\u0005/g,'</span>');h=pal(h);return (lab?'<span class="nt-lbl">'+esc(lab)+':</span> ':'')+(noks?h:ks(h))}
function srcl(x){var M=window.P1_SRC||{};return String(x).split(/;\s*/).map(function(p){var v=M[p];if(!v)return esc(p);var a=function(l,u){return '<a class="nt-sl" href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(l)+' \u2197</a>'};return Array.isArray(v)?v.map(function(z){return a(z[0],z[1])}).join('; '):a(p,v)}).join('; ')}
function extra(n){var X=(window.P1_NOTES_X||{})[n.title]||{},h='';if(X.svg)h+='<div class="nt-fig"><div class="nt-figt">'+esc(X.svgt||'Diagram')+'</div>'+X.svg+'</div>';(Array.isArray(X.tbl)?X.tbl:X.tbl?[X.tbl]:[]).forEach(function(T){h+='<div class="nt-tw"><table><thead><tr>'+T.h.map(function(c){return '<th>'+esc(c)+'</th>'}).join('')+'</tr></thead><tbody>'+T.r.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+fmt(c,null,1)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>';});(Array.isArray(X.mn)?X.mn:X.mn?[X.mn]:[]).forEach(function(m){h+='<div class="nt-mn"><b>Mnemonic (ours):</b> '+esc(m)+'</div>'});if(X.qr&&X.qr.length)h+='<div class="nt-qr"><b>Quick revision (ours)</b><ul>'+X.qr.map(function(q){return '<li>'+esc(q)+'</li>'}).join('')+'</ul></div>';return h}
function full(){try{return LS.p1_plan==='full'&&!!LS.p1_tok}catch(e){return false}}
var SQ='',FAVONLY=false,FK='mrcogP1NotesFavV1';
function fl(){try{return JSON.parse(LS.getItem(FK)||'{}')||{}}catch(e){return {}}}
function ftog(t){var m=fl();if(m[t])delete m[t];else m[t]=1;try{LS.setItem(FK,JSON.stringify(m))}catch(e){}return !!m[t]}
function wb(x,k,n){return k===0||!/[A-Za-z0-9\u00C0-\u024F]/.test(x[k-1])}
function hasw(h,w){var p=0;for(;;){var k=h.indexOf(w,p);if(k<0)return false;if(wb(h,k,w.length))return true;p=k+w.length}}
function unmark(el){var ms=el.querySelectorAll('mark.qh');for(var i=0;i<ms.length;i++){ms[i].replaceWith(document.createTextNode(ms[i].textContent))}if(ms.length)el.normalize()}
function markAll(el,ws){var tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:function(nd){var p=nd.parentNode;if(!p||/^(SCRIPT|STYLE|MARK)$/.test(p.nodeName))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}});var nodes=[],nd;while((nd=tw.nextNode()))nodes.push(nd);nodes.forEach(function(tn){var t=tn.nodeValue,lt=t.toLowerCase(),iv=[];ws.forEach(function(w){var p=0;for(;;){var k=lt.indexOf(w,p);if(k<0)break;if(wb(lt,k,w.length))iv.push([k,k+w.length]);p=k+w.length}});if(!iv.length)return;iv.sort(function(a,b){return a[0]-b[0]});var frag=document.createDocumentFragment(),pos=0;iv.forEach(function(v){if(v[0]<pos)return;if(v[0]>pos)frag.appendChild(document.createTextNode(t.slice(pos,v[0])));var m=document.createElement('mark');m.className='qh';m.textContent=t.slice(v[0],v[1]);frag.appendChild(m);pos=v[1]});if(pos<t.length)frag.appendChild(document.createTextNode(t.slice(pos)));tn.replaceWith(frag)})}
function txtOf(el){var tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),o=[],nd;while((nd=tw.nextNode()))o.push(nd.nodeValue);return o.join(' ')}
var CHO={};
function applySearch(){
  var q=SQ.toLowerCase().trim(),ws=q?q.split(/\s+/).filter(function(w){return w.length}):[];
  var items=sec.querySelectorAll('details,.nt-lock'),vis=0;
  for(var i=0;i<items.length;i++){var el=items[i];
    unmark(el);
    if(!ws.length){el.style.display='';if(el.dataset.so){el.open=false;delete el.dataset.so}continue}
    var t=txtOf(el).toLowerCase();
    var ok=ws.every(function(w){return hasw(t,w)});
    el.style.display=ok?'':'none';
    if(ok){vis++;if(el.tagName==='DETAILS'&&!el.open){el.open=true;el.dataset.so='1'}markAll(el,ws)}
  }
  if(FAVONLY){var fm=fl(),vf=0;for(var q2=0;q2<items.length;q2++){var e2=items[q2];if(e2.tagName!=='DETAILS'||!fm[e2.dataset.t]){e2.style.display='none'}else if(e2.style.display!=='none')vf++}vis=vf}
  var chs=sec.querySelectorAll('.nt-chw'),filt=!!(ws.length||FAVONLY);
  for(var j=0;j<chs.length;j++){var w=chs[j],its=w.querySelectorAll('details,.nt-lock'),k=0,tot=its.length;for(var m=0;m<its.length;m++){if(its[m].style.display!=='none')k++}
    var hd=w.querySelector('.nt-grp'),cn=w.querySelector('.nt-cnt'),open;
    if(filt){w.style.display=k?'':'none';open=k>0;cn.textContent=k+' of '+tot}
    else{w.style.display='';open=!!CHO[w.dataset.c];cn.textContent=tot+(tot===1?' topic':' topics')}
    w.classList.toggle('open',open);hd.setAttribute('aria-expanded',open?'true':'false')}
  var ce=document.getElementById('ntCount');if(ce)ce.textContent=(ws.length||FAVONLY)?(vis+' topic'+(vis===1?'':'s')):'';
}
sec.addEventListener('click',function(e){var t=e.target;var ok=t&&t.closest&&t.closest('#ntTipOk');if(ok){var p1=document.getElementById('ntTipP');if(p1)p1.remove();return}var tb=t&&t.closest&&t.closest('#ntTipB');if(tb){try{LS.setItem('mrcogP1TipDone','1')}catch(x){}var tp=document.getElementById('ntTipP');tb.remove();if(tp)tp.hidden=false;return}if(t&&t.classList&&t.classList.contains('nt-star')){e.preventDefault();e.stopPropagation();var d=t.closest('details'),on=ftog(d.dataset.t);t.textContent=on?'\u2605':'\u2606';t.classList.toggle('on',on);if(FAVONLY)applySearch()}else if(t&&t.closest&&t.closest('.nt-grp')){var gb=t.closest('.nt-grp'),cw=gb.parentNode,key=cw.dataset.c;if(!(SQ.trim()||FAVONLY)){CHO[key]=!CHO[key];cw.classList.toggle('open',CHO[key]);gb.setAttribute('aria-expanded',CHO[key]?'true':'false')}}else if(t&&t.id==='ntFav'){FAVONLY=!FAVONLY;t.classList.toggle('on',FAVONLY);applySearch()}});
sec.addEventListener('input',function(e){if(e.target&&e.target.id==='ntSearch'){SQ=e.target.value;applySearch()}});
function render(){
  var f=full(),h='<h2>Study notes</h2>';
  if(!f){h+='<aside class="nt-trialtip" aria-label="Free trial study-note tips"><div class="nt-trialtag">TRIAL TIPS</div><h3>5 study-note topics free in your trial</h3><ol>'+window.P1_FREE_NOTE_TITLES.map(function(title){return '<li>'+esc(title)+'</li>'}).join('')+'</ol><p>Your free trial ends after 2 days or 50 SBA questions, whichever comes first.</p></aside>'}
  else{h+='<p class="nt-sub">Short original summaries of the Part 1 syllabus topics, written for revision. Each note names its source.</p>'}
  var td=false;try{td=LS.getItem('mrcogP1TipDone')==='1'}catch(e){}if(!td)h+='<button type="button" id="ntTipB" class="nt-tipb" aria-expanded="false" aria-controls="ntTipP"><span>Tips</span><span class="nt-tipn">NEW</span><span class="nt-tipc" aria-hidden="true">\u25BE</span></button><div id="ntTipP" class="nt-tipp" hidden><b>New:</b> more topics were added in every chapter.<br><b>Search:</b> it looks inside the note text, and matches from the start of a word.<button type="button" id="ntTipOk" class="nt-tipok">Got it</button></div>';
  h+='<div class="nt-sw"><button type="button" id="ntFav" class="nt-favb'+(FAVONLY?' on':'')+'">\u2605 Favourites</button><input id="ntSearch" type="search" placeholder="Search the notes\u2026" value="'+esc(SQ)+'"><span id="ntCount"></span></div>';
  var L=N;if(!f){var hasF={};N.forEach(function(n){if(n._f)hasF[n._c]=1});L=N.map(function(n,i){return {n:n,i:i}}).sort(function(a,b){var ha=hasF[a.n._c]?0:1,hb=hasF[b.n._c]?0:1;return ha-hb||a.n._c-b.n._c||(a.n._f?0:1)-(b.n._f?0:1)||a.i-b.i}).map(function(x){return x.n});for(var hc in hasF){var gn=CHS[hc];if(typeof CHO[gn]==='undefined')CHO[gn]=true}}
  var g=null,cnt={},dno=0;L.forEach(function(n){cnt[n.g]=(cnt[n.g]||0)+1});
  L.forEach(function(n,i){
    if(n.g!==g){if(g!==null)h+='</div></div>';g=n.g;dno++;var gl=f?g:String(dno)+'. '+g.replace(/^\d+\.\s*/,'');h+='<div class="nt-chw" data-c="'+esc(g)+'" style="--gc:'+gc(g)+'"><button type="button" class="nt-grp" aria-expanded="false" style="border-radius:'+RAD[Math.max(0,CHS.indexOf(g))]+'!important">'+icon(Math.max(0,CHS.indexOf(g)))+'<span class="nt-gt">'+esc(gl)+'</span><span class="nt-cnt">'+cnt[g]+' topics</span><span class="nt-chev" aria-hidden="true"></span></button><div class="nt-chb">'}
    if(!f&&!n._f){h+='<div class="nt-lock">\ud83d\udd12 '+esc(n.title)+'</div>';return}
    h+='<details data-t="'+esc(n.title)+'" style="--gc:'+gc(n.g)+';--gt:'+gt(n.g)+';border-left-color:'+gc(n.g)+'"><summary><span class="nt-st">'+esc(n.title)+'</span><span class="nt-star'+(fl()[n.title]?' on':'')+'" role="button" aria-label="Favourite">'+(fl()[n.title]?'\u2605':'\u2606')+'</span></summary><ul>'+n.pts.concat(((window.P1_NOTES_X||{})[n.title]||{}).more||[]).map(function(p){return '<li>'+fmt(p,((window.P1_NOTES_X||{})[n.title]||{}).hy)+'</li>'}).join('')+'</ul>'+extra(n)+'<div class="nt-src">Source: '+srcl(n.src)+'</div></details>';
  });
  if(g!==null)h+='</div></div>';
  sec.innerHTML=h;
  applySearch();
}
function others(){['#sbaSection','#emqSection','#mockSection'].forEach(function(s){var e=$(s);if(e)e.classList.add('hidden')})}
btn.addEventListener('click',function(){
  others();sec.classList.remove('hidden');
  ['tabSba','tabEmq','tabMock'].forEach(function(i){var e=document.getElementById(i);if(e)e.classList.remove('active')});
  btn.classList.add('active');render();window.scrollTo({top:0});
});
['tabSba','tabMock'].forEach(function(id){
  var e=document.getElementById(id);if(!e)return;
  e.addEventListener('click',function(){sec.classList.add('hidden');btn.classList.remove('active')},true);
});
})();
