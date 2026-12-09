/* Tips & News banner: central messages per app. Edit M below (new id + text); all apps update at once. */
(function(){
var DEF={id:'t2',text:'Tip: you can search any word inside the guideline text itself, not only titles, and matches are highlighted in yellow. New: one search across apps, drugs and questions, and Emergency cards for PPH, eclampsia and shoulder dystocia, both linked under the search box.'};
var M={
 'index.html':[{id:'rt-1',text:'New: helper tools you can try now appear beside the related guideline, under its name. For example, Postpartum Haemorrhage (GTG 52) links to the Shock Index Calculator, the PPH emergency card and the Drug Dose Calculator. Cards with a Mnemonics button, on the Key points line, open a short memory aid.'},{id:'mnem-1',text:'New: Mnemonics memory aids - tap the Mnemonics button on the Key points line of a guideline card. Each letter is explained, and items marked our own mnemonic are suggestions for your review.'},{id:'gtg77-2',text:'New: a colour-coded aneuploidy screening flowchart now sits inside the GTG 77 card (Cell-Free Fetal DNA) - open Antenatal screening, tap Key points on that card, and tap the chart for full size.'}],
 '1-pregnancy-breastfeeding-drug-reference.html':{id:'dr-1',text:'Tip: the search also looks inside the drug entries, not just drug names.'},
 '1-index.html':{id:'mt-1',text:'Tip: the search also looks inside the condition text, not just titles.'},
 '15-mrcog-part1-question-bank.html':[{id:'p1-mn1',text:'New: Mnemonics buttons in Study notes - a chapter with a memory aid now shows a Mnemonics button beside its name. Every letter is explained.'},{id:'p1-14',text:"Tip: You're on the free trial: start with all 6 Physiology notes and the first 2 Endocrinology notes, listed first in Study notes. Subscribe to unlock everything else. New topics are being added to the study notes regularly, so check back often. Missed questions now come back after 1 day and 1 week, and you can practise wrong answers only."}],
 '9-mrcog-question-bank.html':[{id:'p2-mn1',text:'New: a Mnemonics tab sits next to SBA and EMQ - memory aids grouped by clinical topic, every letter explained.'}],
 '19-case-log.html':{id:'cl-5',text:'Case Log procedures are now grouped into tidy collapsible families (tap a family to open it), with caesarean sections split by category 1-4.'}
};
var G=[{id:'tgpoll-1',g:1,text:'Daily quiz poll on our Telegram channel - test yourself with a new question every day. \u0627\u062E\u062A\u0628\u0631 \u0646\u0641\u0633\u0643: \u0633\u0624\u0627\u0644 \u064A\u0648\u0645\u064A \u0639\u0644\u0649 \u0642\u0646\u0627\u062A\u0646\u0627 \u0641\u064A \u062A\u0644\u064A\u062C\u0631\u0627\u0645',href:'https://t.me/MRCOGToolsDrMostafa',hrefText:'Open Telegram channel'},{id:'fb-1',g:1,text:'Daily quiz polls and new tools on our Facebook page - follow us to stay updated.\u0020\u062A\u0627\u0628\u0639\u0020\u0635\u0641\u062D\u062A\u0646\u0627\u0020\u0639\u0644\u0649\u0020\u0641\u064A\u0633\u0628\u0648\u0643\u003A\u0020\u0623\u0633\u0626\u0644\u0629\u0020\u064A\u0648\u0645\u064A\u0629\u0020\u0648\u0623\u062F\u0648\u0627\u062A\u0020\u062C\u062F\u064A\u062F\u0629',href:'https://www.facebook.com/share/1JYbTHpSzF/',hrefText:'Open Facebook page',hrefColor:'#1877F2'}];
var CSS='#tnbox{position:relative;z-index:5;box-sizing:border-box;width:100%;max-width:100%;align-self:stretch;margin:0;font-family:system-ui,-apple-system,sans-serif}'
+'#tnbox .tnbtn{display:flex;width:100%;box-sizing:border-box;align-items:center;gap:8px;margin:0;padding:9px 14px;min-height:40px;border:0;border-radius:0;background:linear-gradient(90deg,#F2570C,#FF8A00);color:#fff;font:700 13.5px/1.25 system-ui,-apple-system,sans-serif;text-align:left;cursor:pointer;text-shadow:0 1px 1px rgba(110,30,0,.45);animation:tnglow 1.5s ease-in-out infinite}'
+'#tnbox .tnbtn .tni{flex:none;width:22px;height:22px;line-height:0;text-shadow:none;filter:drop-shadow(0 0 4px rgba(255,255,255,.8));animation:tnblink 1.1s ease-in-out infinite}'
+'@keyframes tnblink{0%,100%{opacity:1}50%{opacity:.15}}'
+'#tnbox .tnbtn .tnt{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
+'#tnbox .tnbtn .tnc{flex:none;font-size:12px;opacity:.9}'
+'#tnbox .tnpn{margin:0;padding:12px 14px;background:#FFF7ED;border-bottom:3px solid #FB923C;font-size:14px;line-height:1.55;color:#7c2d12}#tnbox .tnpn[hidden]{display:none}'
+'#tnbox .tnpn button{display:block;margin:12px 0 0;padding:10px 20px;min-height:44px;border:0;border-radius:10px;background:#EA580C;color:#fff;font:700 14px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer}'
+'@keyframes tnglow{0%,100%{box-shadow:0 2px 8px 0 rgba(255,90,0,.45);filter:brightness(1)}50%{box-shadow:0 3px 20px 5px rgba(255,100,0,.95);filter:brightness(1.12)}}'
+'@media (prefers-reduced-motion:reduce){#tnbox .tnbtn{animation:none;box-shadow:0 3px 16px 4px rgba(255,100,0,.8)}}'
+'@media (prefers-color-scheme:dark){#tnbox .tnpn{background:#3a2412;border-color:#9a5a1e;color:#fde3c4}}';
function show(){
 if(!document.body||document.getElementById('tnbox'))return;
 var app=(location.pathname.split('/').pop()||'index.html');
 var KEEP={'index.html':1};
 if(app==='index.html'&&!/^\/guidelines\/(index\.html)?$/.test(location.pathname))return;
 var L=M[app]||(KEEP[app]?DEF:null);
 var gd=Math.floor(Date.now()/864e5)%G.length;L=[].concat(L||[],G.length?[G[gd]]:[]);
 var d=document.createElement('div');d.id='tnbox';var any=0;
 L.forEach(function(TN,ix){
  var key='tno_'+app+((ix||TN.g)?'_'+TN.id:'');
  var seen='';try{seen=localStorage.getItem(key)||''}catch(e){}
  if(seen===TN.id)return;
  if(!document.getElementById('tnstyle')){var st=document.createElement('style');st.id='tnstyle';st.textContent=CSS;document.head.appendChild(st)}
  var it=document.createElement('div');it.className='tnitem';
  var b=document.createElement('button');b.type='button';b.id='tnb'+(ix||'');b.className='tnbtn';b.setAttribute('aria-expanded','false');
  var ic=document.createElement('span');ic.className='tni';ic.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#fff" d="M12 1.5l2.9 6.6 7.1.7-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 8.8l7.1-.7z"/></svg>';
  var raw=TN.text,pre=/^(Tip|New):\s*/i.test(raw)?'':'New: ';
  var tt=document.createElement('span');tt.className='tnt';tt.textContent=pre+raw;
  var ch=document.createElement('span');ch.className='tnc';ch.textContent='\u25BE';
  b.appendChild(ic);b.appendChild(tt);b.appendChild(ch);
  var p=document.createElement('div');p.className='tnpn';p.hidden=true;
  var t=document.createElement('div');t.dir='auto';var tx=raw.replace(/^(Tip|New):\s*/i,'');t.textContent=tx.charAt(0).toUpperCase()+tx.slice(1);p.appendChild(t);
  if(TN.href){var lk=document.createElement('a');lk.href=TN.href;lk.target='_blank';lk.rel='noopener';lk.textContent=TN.hrefText||'Open link';lk.style.cssText='display:block;margin:12px 0 0;padding:10px 20px;min-height:44px;box-sizing:border-box;border-radius:10px;background:'+(TN.hrefColor||'#229ED9')+';color:#fff;font:700 14px/1.2 system-ui,-apple-system,sans-serif;text-align:center;text-decoration:none';lk.onclick=function(){try{if(window.__tgsave)window.__tgsave()}catch(e){}};p.appendChild(lk)}
  var ok=document.createElement('button');ok.type='button';ok.textContent='Got it';p.appendChild(ok);
  function done(){try{localStorage.setItem(key,TN.id)}catch(e){}it.remove();if(!d.querySelector('.tnitem'))d.remove()}
  b.onclick=function(){if(p.hidden){p.hidden=false;b.setAttribute('aria-expanded','true');b.style.animation='none';b.style.boxShadow='none';b.style.filter='none';tt.style.whiteSpace='normal';ch.textContent='\u25B4'}else done()};
  ok.onclick=done;
  it.appendChild(b);it.appendChild(p);d.appendChild(it);any=1;
 });
 if(any)document.body.insertBefore(d,document.body.firstChild);
}
function gateUp(){var g=document.getElementById('glgate');if(!g)return false;var s=getComputedStyle(g);return s.display!=='none'&&s.visibility!=='hidden'&&g.offsetHeight>0}
function go(){var n=0;var iv=setInterval(function(){n++;var b=document.getElementById('tnbox');
 if(gateUp()){if(b)b.remove();return}
 if(!b&&document.body)show();
 if(n>1800)clearInterval(iv)},700)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
