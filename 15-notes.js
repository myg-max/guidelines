/* MRCOG Part 1: original study notes per syllabus topic. Free plan: first FREE notes open; full plan: all. */
(function(){
var FREE=3, LS=localStorage;
function $(s){return document.querySelector(s)}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var N=(window.P1_NOTES||[]).concat(window.P1_NOTES_NEW||[]);var tabs=$('.tabs');if(!tabs||!N.length)return;
var st=document.createElement('style');
st.textContent='#notesSection{margin-bottom:20px}#notesSection h2{font-size:20px;margin:0 0 6px}'
+'#notesSection .nt-sub{font-size:14px;color:var(--muted);margin:0 0 12px}'
+'#notesSection .nt-grp{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--teal-d);margin:16px 0 6px}'
+'#notesSection details{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--teal);border-radius:12px;padding:10px 14px;margin:0 0 8px}'
+'#notesSection summary{cursor:pointer;font-weight:700;font-size:16px;min-height:30px;line-height:1.35}'
+'#notesSection ul{margin:8px 0 8px;padding-left:20px}#notesSection li{margin:5px 0;font-size:15px;line-height:1.5}'
+'#notesSection .nt-src{font-size:12.5px;color:var(--muted);font-weight:700;margin-top:6px}'
+'#notesSection .nt-lbl{color:#B42318;font-weight:700}#notesSection .pbx{color:#1D4ED8;font-weight:700;background:#DBEAFE;border-radius:3px;padding:0 2px}#notesSection .pg{color:#047857;font-weight:600}#notesSection .po{color:#C2410C;font-weight:600}'
+'@media(prefers-color-scheme:dark){#notesSection .nt-lbl{color:#f28b82}#notesSection .pbx{color:#bcd3ff;background:#1e3a6e}#notesSection .pg{color:#6ee7b7}#notesSection .po{color:#fdba74}}'
+'#notesSection .nt-fig{margin:10px 0;padding:8px;border:1px solid var(--line);border-radius:10px;background:var(--card)}#notesSection .nt-fig svg{width:100%;height:auto;display:block}#notesSection .nt-figt{font-size:12.5px;font-weight:700;color:var(--teal-d);margin:0 0 4px;text-transform:uppercase;letter-spacing:.04em}'
+'#notesSection .nt-tw{overflow-x:auto;margin:10px 0;border:1px solid var(--line);border-radius:10px}#notesSection table{border-collapse:collapse;width:100%;font-size:12px;line-height:1.35}#notesSection th{background:var(--btn);text-align:left;padding:5px 6px;border:1px solid var(--line);color:#B42318}#notesSection td{padding:5px 6px;border:1px solid var(--line);vertical-align:top;min-width:84px}'
+'#notesSection .nt-mn{margin:10px 0;padding:9px 12px;border-left:4px solid #C2410C;background:var(--btn);border-radius:8px;font-size:14.5px;line-height:1.5}#notesSection .nt-mn b{color:#C2410C}'
+'#notesSection .nt-lock{background:var(--btn);border:1px dashed var(--line);border-radius:12px;padding:10px 14px;margin:0 0 8px;font-size:15px;color:var(--muted)}'
+'#notesSection .nt-sw{display:flex;gap:8px;align-items:center;margin:0 0 12px}#notesSection #ntSearch{flex:1;padding:8px 12px;border:1px solid var(--line);border-radius:10px;font-size:14px;background:var(--card);color:inherit}'
+'#notesSection #ntCount{font-size:12.5px;color:var(--muted);white-space:nowrap}#notesSection mark.qh{background:#FFEB3B;color:inherit;padding:0 1px;border-radius:2px}';
document.head.appendChild(st);
var btn=document.createElement('button');btn.type='button';btn.id='tabNotes';btn.textContent='Study notes';
tabs.insertBefore(btn,$('#tabMock')||null);
var sec=document.createElement('div');sec.id='notesSection';sec.className='hidden';
var anchor=$('#emqSection');anchor.parentNode.insertBefore(sec,anchor.nextSibling);
var PAL=[[/\b(\d+(?:\.\d+)?(?:\+\d+)?(?:\s?[-\u2013]\s?\d+(?:\.\d+)?(?:\+\d+)?)?\s?(?:mg\/kg|mg|mcg|micrograms?|kg|g|IU|units|mL|ml|mmol\/L|mmHg|mm|cm|%|weeks?|hours?|minutes?|days?|months?|cycles?))\b/g,'pg'],[/\b(avoid|contraindicated|do not|must not|never|urgent(?:ly)?|immediate(?:ly)?|emergency|high risk|risk of|caution|warning|fatal|life-threatening|should not|at risk|injury)\b/gi,'po']];
function pal(h){var parts=h.split(/(<[^>]+>)/),dep=0;for(var i=0;i<parts.length;i++){var p=parts[i];if(p.charAt(0)==='<'){if(/^<span class="(pbx|nt-lbl)">/.test(p))dep++;else if(/^<\/span>/.test(p)&&dep>0)dep--;continue}if(dep>0||!p)continue;PAL.forEach(function(r){p=p.replace(r[0],function(s){return '\u0001'+r[1]+'\u0002'+s+'\u0003'})});parts[i]=p.replace(/\u0001(\w+)\u0002/g,'<span class="$1">').replace(/\u0003/g,'</span>')}return parts.join('')}
function fmt(x,hy){var lab='',m=/^([^:.]{3,48}):\s/.exec(x);if(m){lab=m[1];x=x.slice(m[0].length)}(hy||[]).forEach(function(p){var k=x.indexOf(p);if(k>=0)x=x.slice(0,k)+'\u0004'+p+'\u0005'+x.slice(k+p.length)});var h=esc(x).replace(/\u0004/g,'<span class="pbx">').replace(/\u0005/g,'</span>');h=pal(h);return (lab?'<span class="nt-lbl">'+esc(lab)+':</span> ':'')+h}
function extra(n){var X=(window.P1_NOTES_X||{})[n.title]||{},h='';if(X.svg)h+='<div class="nt-fig"><div class="nt-figt">'+esc(X.svgt||'Diagram')+'</div>'+X.svg+'</div>';(Array.isArray(X.tbl)?X.tbl:X.tbl?[X.tbl]:[]).forEach(function(T){h+='<div class="nt-tw"><table><thead><tr>'+T.h.map(function(c){return '<th>'+esc(c)+'</th>'}).join('')+'</tr></thead><tbody>'+T.r.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+fmt(c)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>';});(Array.isArray(X.mn)?X.mn:X.mn?[X.mn]:[]).forEach(function(m){h+='<div class="nt-mn"><b>Mnemonic (ours):</b> '+esc(m)+'</div>'});return h}
function full(){try{return LS.p1_plan==='full'&&!!LS.p1_tok}catch(e){return false}}
var SQ='';
function wb(x,k,n){var b=k===0||!/[A-Za-z0-9]/.test(x[k-1]);var a=k+n>=x.length||!/[A-Za-z0-9]/.test(x[k+n]);return b&&a}
function hasw(h,w){var p=0;for(;;){var k=h.indexOf(w,p);if(k<0)return false;if(wb(h,k,w.length))return true;p=k+w.length}}
function unmark(el){var ms=el.querySelectorAll('mark.qh');for(var i=0;i<ms.length;i++){ms[i].replaceWith(document.createTextNode(ms[i].textContent))}if(ms.length)el.normalize()}
function markAll(el,ws){var tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:function(nd){var p=nd.parentNode;if(!p||/^(SCRIPT|STYLE|MARK)$/.test(p.nodeName))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}});var nodes=[],nd;while((nd=tw.nextNode()))nodes.push(nd);nodes.forEach(function(tn){var t=tn.nodeValue,lt=t.toLowerCase(),iv=[];ws.forEach(function(w){var p=0;for(;;){var k=lt.indexOf(w,p);if(k<0)break;if(wb(lt,k,w.length))iv.push([k,k+w.length]);p=k+w.length}});if(!iv.length)return;iv.sort(function(a,b){return a[0]-b[0]});var frag=document.createDocumentFragment(),pos=0;iv.forEach(function(v){if(v[0]<pos)return;if(v[0]>pos)frag.appendChild(document.createTextNode(t.slice(pos,v[0])));var m=document.createElement('mark');m.className='qh';m.textContent=t.slice(v[0],v[1]);frag.appendChild(m);pos=v[1]});if(pos<t.length)frag.appendChild(document.createTextNode(t.slice(pos)));tn.replaceWith(frag)})}
function applySearch(){
  var q=SQ.toLowerCase().trim(),ws=q?q.split(/\s+/).filter(function(w){return w.length}):[];
  var items=sec.querySelectorAll('details,.nt-lock'),vis=0;
  for(var i=0;i<items.length;i++){var el=items[i];
    unmark(el);
    if(!ws.length){el.style.display='';if(el.dataset.so){el.open=false;delete el.dataset.so}continue}
    var t=el.textContent.toLowerCase();
    var ok=ws.every(function(w){return hasw(t,w)});
    el.style.display=ok?'':'none';
    if(ok){vis++;if(el.tagName==='DETAILS'&&!el.open){el.open=true;el.dataset.so='1'}markAll(el,ws)}
  }
  var grps=sec.querySelectorAll('.nt-grp');
  for(var j=0;j<grps.length;j++){var g=grps[j],show=!ws.length,sib=g.nextElementSibling;while(sib&&!sib.classList.contains('nt-grp')){if((sib.tagName==='DETAILS'||sib.classList.contains('nt-lock'))&&sib.style.display!=='none'){show=true;break}sib=sib.nextElementSibling}g.style.display=show?'':'none'}
  var ce=document.getElementById('ntCount');if(ce)ce.textContent=ws.length?(vis+' topic'+(vis===1?'':'s')):'';
}
sec.addEventListener('input',function(e){if(e.target&&e.target.id==='ntSearch'){SQ=e.target.value;applySearch()}});
function render(){
  var f=full(),h='<h2>Study notes</h2><p class="nt-sub">Short original summaries of the Part 1 syllabus topics, written for revision. Each note names its source. Open a topic, then test yourself in the question bank.'+(f?'':' Free plan: the first '+FREE+' notes are open. To unlock all notes, contact Dr. Mostafa ElGendy.')+'</p>';
  h+='<div class="nt-sw"><input id="ntSearch" type="search" placeholder="Search the notes\u2026" value="'+esc(SQ)+'"><span id="ntCount"></span></div>';
  var g=null;
  N.forEach(function(n,i){
    if(n.g!==g){g=n.g;h+='<div class="nt-grp">'+esc(g)+'</div>'}
    if(!f&&i>=FREE){h+='<div class="nt-lock">🔒 '+esc(n.title)+'</div>';return}
    h+='<details><summary>'+esc(n.title)+'</summary><ul>'+n.pts.concat(((window.P1_NOTES_X||{})[n.title]||{}).more||[]).map(function(p){return '<li>'+fmt(p,((window.P1_NOTES_X||{})[n.title]||{}).hy)+'</li>'}).join('')+'</ul>'+extra(n)+'<div class="nt-src">Source: '+esc(n.src)+'</div></details>';
  });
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
