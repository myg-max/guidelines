/* MRCOG Part 1: original study notes per syllabus topic. Free plan: first FREE notes open; full plan: all. */
(function(){
var FREE=3, LS=localStorage;
function $(s){return document.querySelector(s)}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var N=window.P1_NOTES||[];var tabs=$('.tabs');if(!tabs||!N.length)return;
var st=document.createElement('style');
st.textContent='#notesSection{margin-bottom:20px}#notesSection h2{font-size:20px;margin:0 0 6px}'
+'#notesSection .nt-sub{font-size:14px;color:var(--muted);margin:0 0 12px}'
+'#notesSection .nt-grp{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--teal-d);margin:16px 0 6px}'
+'#notesSection details{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--teal);border-radius:12px;padding:10px 14px;margin:0 0 8px}'
+'#notesSection summary{cursor:pointer;font-weight:700;font-size:16px;min-height:30px;line-height:1.35}'
+'#notesSection ul{margin:8px 0 8px;padding-left:20px}#notesSection li{margin:5px 0;font-size:15px;line-height:1.5}'
+'#notesSection .nt-src{font-size:12.5px;color:var(--muted);font-weight:700;margin-top:6px}'
+'#notesSection .nt-lock{background:var(--btn);border:1px dashed var(--line);border-radius:12px;padding:10px 14px;margin:0 0 8px;font-size:15px;color:var(--muted)}';
document.head.appendChild(st);
var btn=document.createElement('button');btn.type='button';btn.id='tabNotes';btn.textContent='Study notes';
tabs.insertBefore(btn,$('#tabMock')||null);
var sec=document.createElement('div');sec.id='notesSection';sec.className='hidden';
var anchor=$('#emqSection');anchor.parentNode.insertBefore(sec,anchor.nextSibling);
function full(){try{return LS.p1_plan==='full'&&!!LS.p1_tok}catch(e){return false}}
function render(){
  var f=full(),h='<h2>Study notes</h2><p class="nt-sub">Short original summaries of the Part 1 syllabus topics, written for revision. Each note names its source. Open a topic, then test yourself in the question bank.'+(f?'':' Free plan: the first '+FREE+' notes are open. To unlock all notes, contact Dr. Mostafa ElGendy.')+'</p>';
  var g=null;
  N.forEach(function(n,i){
    if(n.g!==g){g=n.g;h+='<div class="nt-grp">'+esc(g)+'</div>'}
    if(!f&&i>=FREE){h+='<div class="nt-lock">🔒 '+esc(n.title)+'</div>';return}
    h+='<details><summary>'+esc(n.title)+'</summary><ul>'+n.pts.map(function(p){return '<li>'+esc(p)+'</li>'}).join('')+'</ul><div class="nt-src">Source: '+esc(n.src)+'</div></details>';
  });
  sec.innerHTML=h;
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
