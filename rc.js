/* My Guidelines: one-page revision cards + audio summaries.
   Builds a standardized revision card per guideline from its official key points
   (window.SUMS, sourced from the guideline text itself), ranks the recommendations,
   pulls numbers/doses/thresholds into a table, and prints on one page.
   Audio: window.RC_AUDIO maps a guideline URL to its audio file; a play button
   appears on the guideline row and inside the card when audio exists. */
(function(){
var SM=window.SUMS||{};
var AUD=window.RC_AUDIO||{};
var GRADE=/\(([A-D]|GPP|P)\)/;
var NUM=/\b\d+(?:\.\d+)?(?:\+\d+)?(?:\s?[-\u2013]\s?\d+(?:\.\d+)?(?:\+\d+)?)?\s?(?:mg\/kg|mg|mcg|micrograms?|kg|g\/dl|g\/l|IU|units?|mL|ml|mmol\/L|mmol|mmHg|cm|mm|%|weeks?|hours?|minutes?|days?|months?|years?|yrs?|bpm|mIU\/ml|ng\/ml|x ?10\^?9\/l|-fold|fold|kPa|\/min|centile)\b/i;
var FLAG=/\b(avoid|contraindicated|do not|must not|never|urgent(?:ly)?|immediate(?:ly)?|emergency|high risk|caution|warning|fatal|life-threatening|should not|not recommended|stop|discontinue|withhold|teratogenic|harmful|death|mortality|unsafe|dangerous)\b/i;
var ACT=/\b(offer|advise|should|must|recommend|consider|indicated|first-line|second-line|start|stop|give|use|measure|check|screen|refer|arrange|perform|take|do not|avoid|discuss|explain|document|monitor|assess|provide|involve|ensure|record|prescribe|administer|repeat|test|treat|manage|diagnose|suspect|exclude|confirm|follow)\b/i;
var HDR=/^([A-Z0-9][A-Z0-9 \/,'()&+\u2013-]{2,}?(?: \((?:[A-Z]|GPP)\))?:)\s/;
var RNK={A:0,B:1,C:2,D:3,GPP:4,P:4};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function parseG(u){
 var a=SM[u]||[],src="",safety="",items=[];
 a.forEach(function(x){
  var upd=typeof safetyUpdate==="function"?safetyUpdate(x):null;
  if(upd){safety={body:x.slice(upd.p.length),title:upd.t,url:upd.u};return}
  if(/^SOURCE NOTE/.test(x)){src=x.replace(/^SOURCE NOTE:\s*/,"");return}
  var h="",t=x,m=HDR.exec(x);
  if(m){h=m[1].replace(/:$/,"");t=x.slice(m[0].length)}
  var g=GRADE.exec(x),gr=g?g[1]:"";
  items.push({h:h,t:t,gr:gr,rank:gr?RNK[gr]:5,n:NUM.test(t),f:FLAG.test(t),a:ACT.test(t)||!!gr});
 });
 return {src:src,safety:safety,items:items};
}
function cleanHdr(h){return h.replace(/\s*\((?:[A-D]|GPP|P)\)$/,"")}
var IN_PREVIEW=/instinct\.com$|\.instinct\.com$/.test(location.hostname);
var STRONG=/\b(do not|must not|never|contraindicated|avoid|urgent(?:ly)?|immediate(?:ly)?|life-threatening|emergency|not recommended|should not|NOT)\b/;
function sents(t){return t.split(/(?<=[.;])\s+(?=[A-Z0-9])/).map(function(x){return x.trim()}).filter(Boolean)}
function cut(x,n){x=x.replace(/\s+/g," ").trim();if(x.length<=n)return x;var c=x.slice(0,n),k=Math.max(c.lastIndexOf(", "),c.lastIndexOf(" "));return c.slice(0,k>n*0.6?k:n).replace(/[,;:\s]+$/,"")+"\u2026"}
function cardHTML(it){
 var p=parseG(it.u),k=it.k,flags=[],nums=[],recs=[];
 p.items.forEach(function(i,ix){
  if(/^WHAT THESE KEY POINTS LEAVE OUT/i.test(i.h||i.t))return;
  var ss=sents(i.t),lab=i.h?cleanHdr(i.h):"";
  ss.forEach(function(x){if(STRONG.test(x)&&flags.length<40)flags.push({l:lab,t:x,n:(x.match(/\d/g)||[]).length})});
  var ns=ss.filter(function(x){return NUM.test(x)});
  if(ns.length)nums.push({l:lab||cut(ss[0],40),t:ns.slice(0,2).join(" "),d:ns.length,ix:ix});
  if(ss.length)recs.push({l:lab,t:ss[0],gr:i.gr,rank:i.rank,ix:ix});
 });
 flags=flags.slice(0,6);
 nums.sort(function(a,b){return b.d-a.d||a.ix-b.ix});nums=nums.slice(0,10).sort(function(a,b){return a.ix-b.ix});
 recs.sort(function(a,b){return a.rank-b.rank||a.ix-b.ix});recs=recs.slice(0,12);
 var h='<div class="rcc k-'+k+'">';
 h+='<div class="rctop"><span class="rcb2">'+esc(it.b)+'</span><span class="rcgl">'+esc(grpLabel(it))+'</span></div>';
 h+='<h2 class="rct">'+esc(it.t)+'</h2>';
 if(p.src)h+='<div class="rcsrc">'+esc(cut(p.src,230))+'</div>';
 h+='<div class="rcbar"><a class="rcfull" href="'+esc(it.u)+'" target="_blank" rel="noopener">Full guideline \u2197</a>'
   +(IN_PREVIEW?'':'<button type="button" class="rcp" data-rcprint>Print / save as PDF</button>')
   +(AUD[it.u]?'<button type="button" class="rcplay" data-rcaud="'+esc(it.u)+'"><span class="rico">\u25B6</span> Listen ('+(AUD[it.u].dur||"audio")+')</button>':'')
   +'<button type="button" class="rcclose" data-rcclose>Close</button></div>';
 if(p.safety)h+='<div class="rcsec rcf"><h3>'+esc(p.safety.title)+'</h3><div>'+esc(p.safety.body)+' <a href="'+esc(p.safety.url)+'" target="_blank" rel="noopener">Update source</a></div></div>';
 if(flags.length)h+='<div class="rcsec rcf"><h3>Don\u2019t miss</h3><ul>'+flags.map(function(i){return '<li>'+(i.l?'<b>'+esc(i.l)+':</b> ':'')+esc(cut(i.t,190))+'</li>'}).join("")+'</ul></div>';
 if(nums.length)h+='<div class="rcsec"><h3>Key numbers &amp; thresholds</h3><table class="rcn">'+nums.map(function(i){return '<tr><th>'+esc(i.l)+'</th><td>'+esc(cut(i.t,200))+'</td></tr>'}).join("")+'</table></div>';
 if(recs.length)h+='<div class="rcsec"><h3>Recommendations, ranked by evidence grade</h3><ol class="rcr">'+recs.map(function(i){var g=i.gr?'<span class="rcg g'+i.gr+'">'+i.gr+'</span> ':'';return '<li>'+g+(i.l?'<b>'+esc(i.l)+'.</b> ':'')+esc(cut(i.t,200))+'</li>'}).join("")+'</ol></div>';
 h+='<div class="rcfoot">Condensed from the official text. Open the full guideline for detail. Made by Dr. Mostafa ElGendy, MRCOG \u00b7 My Guidelines</div></div>';
 return h;
}
var GRPL={gtg:"RCOG Green-top Guideline",nice:"NICE guideline",cosrh:"CoSRH guideline",bashh:"BASHH guideline",consent:"RCOG Consent Advice",tog:"TOG article",sip:"RCOG Scientific Impact Paper",pil:"RCOG patient leaflet"};
function grpLabel(it){return GRPL[it.k]||it.k}
var ov=null,au=null,auBtn=null,plb=null,plFill=null,plTm=null,plPp=null;
function openCard(it){
 closeCard();
 ov=document.createElement("div");ov.id="rcov";
 ov.innerHTML=cardHTML(it);
 var wm=document.createElement('div');wm.className='rc-print-watermark';wm.setAttribute('aria-hidden','true');wm.textContent='Dr. Mostafa ElGendy';ov.appendChild(wm);
 document.body.appendChild(ov);
 document.body.classList.add("rcopen");
}
function closeCard(){
 if(ov&&ov.parentNode)ov.parentNode.removeChild(ov);ov=null;
 document.body.classList.remove("rcopen");
 stopAudio();
}
function rmPlayer(){if(plb&&plb.parentNode)plb.parentNode.removeChild(plb);plb=plFill=plTm=plPp=null}
function stopAudio(){if(au){au.pause();au=null}if(auBtn){auBtn.classList.remove("on");var i=auBtn.querySelector(".rico");if(i)i.textContent="\u25B6";auBtn=null}rmPlayer()}
function fmtLeft(a){if(!a||!isFinite(a.duration)||!a.duration)return "--";var s=Math.max(0,Math.ceil(a.duration-a.currentTime));return s+"s left"}
function updPlayer(){if(!au||!plb)return;if(plFill&&isFinite(au.duration)&&au.duration)plFill.style.width=Math.min(100,au.currentTime/au.duration*100)+"%";if(plTm)plTm.textContent=fmtLeft(au)}
function mkPlayer(){
 if(!ov)return null;
 var bar=ov.querySelector(".rcbar");if(!bar)return null;
 rmPlayer();
 plb=document.createElement("div");plb.className="rcplayer";
 plPp=document.createElement("button");plPp.type="button";plPp.className="rcpp";plPp.setAttribute("aria-label","Pause or play");plPp.textContent="\u23F8";
 plPp.onclick=function(){if(!au)return;if(au.paused){au.play().catch(function(){})}else{au.pause()}};
 var trk=document.createElement("div");trk.className="rctrk";plFill=document.createElement("div");plFill.className="rcfill";trk.appendChild(plFill);
 plTm=document.createElement("span");plTm.className="rctm";plTm.textContent="--";
 plb.appendChild(plPp);plb.appendChild(trk);plb.appendChild(plTm);
 bar.parentNode.insertBefore(plb,bar.nextSibling);
 return plb;
}
function playAudio(u,btn){
 if(auBtn===btn){stopAudio();return}
 stopAudio();
 var a=AUD[u];if(!a)return;
 au=new Audio(a.src);
 auBtn=btn;btn.classList.add("on");var i=btn.querySelector(".rico");if(i)i.textContent="\u23F8";
 mkPlayer();
 au.addEventListener("timeupdate",updPlayer);
 au.addEventListener("loadedmetadata",updPlayer);
 au.addEventListener("play",function(){if(plPp)plPp.textContent="\u23F8"});
 au.addEventListener("pause",function(){if(plPp)plPp.textContent="\u25B6"});
 au.onended=function(){stopAudio()};
 au.onerror=function(){stopAudio();btn.classList.add("err")};
 au.play().catch(function(){stopAudio()});
 updPlayer();
}
function findItem(key){
 var k=key.split("|")[0],items=(window.__rcflat||{});return items[key]||null;
}
/* ---- feature #7: personal notes + key-point highlights (saved on this device) ---- */
window.GLN=window.GLN||{notes:{},hl:{}};
try{var __n=JSON.parse(localStorage.getItem("gl_notes")||"null");if(__n)window.GLN.notes=__n}catch(e){}
try{var __h=JSON.parse(localStorage.getItem("gl_hl")||"null");if(__h)window.GLN.hl=__h}catch(e){}
function gnSave(){try{localStorage.setItem("gl_notes",JSON.stringify(window.GLN.notes));localStorage.setItem("gl_hl",JSON.stringify(window.GLN.hl))}catch(e){}}
function gnApply(){
 document.querySelectorAll("ul[data-u]").forEach(function(ul){
  var u=ul.getAttribute("data-u"),a=(window.GLN.hl||{})[u]||[];
  var lis=ul.querySelectorAll("li");
  for(var i=0;i<lis.length;i++){lis[i].classList.toggle("hl",a.indexOf(i)>=0)}
 });
}
document.addEventListener("input",function(e){
 var t=e.target;
 if(t&&t.classList&&t.classList.contains("gnote")){
  var u=t.getAttribute("data-u");
  if(t.value.trim())window.GLN.notes[u]=t.value;else delete window.GLN.notes[u];
  gnSave();
 }
});
document.addEventListener("click",function(e){
 var t=e.target&&e.target.closest?e.target:null;if(!t)return;
 if(t.closest("a,button,textarea,summary"))return;
 var li=t.closest(".sum li");if(!li)return;
 var ul=li.parentNode,u=ul.getAttribute("data-u");if(!u)return;
 var idx=Array.prototype.indexOf.call(ul.children,li);
 var a=window.GLN.hl[u]||(window.GLN.hl[u]=[]);
 var p=a.indexOf(idx);
 if(p>=0){a.splice(p,1);if(!a.length)delete window.GLN.hl[u]}else a.push(idx);
 gnSave();li.classList.toggle("hl");
});
/* ---- feature #10: what-is-new alerts for new/updated guidelines ---- */
function wnApply(){
 var al=document.querySelector(".alert");
 if(!al||al.querySelector(".wnbtn"))return;
 var b=document.createElement("button");b.type="button";b.className="wnbtn";b.textContent="See what\u2019s new";
 b.onclick=function(){wnOpen()};
 al.appendChild(b);
}
function wnOpen(){
 var old=document.getElementById("wnov");if(old)old.parentNode.removeChild(old);
 var ov=document.createElement("div");ov.id="wnov";
 var h='<div class="wncc"><h2>New &amp; updated guidelines</h2><div class="wnsub">Found when the app last checked the official sources. Tap one to open it.</div>';
 if(!AL.length)h+='<div class="wnnone">Nothing new since your last refresh.</div>';
 AL.forEach(function(a){
  h+='<button type="button" class="wnrow" data-wnkey="'+esc(a.key)+'"><span class="wnchip '+(a.t==="Updated"?"u":"n")+'">'+esc(a.t)+'</span><span class="wnlbl">'+esc(a.l)+'</span>'+(a.d?'<span class="wnd">'+esc(a.d)+'</span>':'')+'</button>';
 });
 h+='<button type="button" class="wnclose" data-wnclose>Close</button></div>';
 ov.innerHTML=h;
 document.body.appendChild(ov);
 ov.addEventListener("click",function(e){
  var t=e.target&&e.target.closest?e.target:null;if(!t)return;
  if(t.closest("[data-wnclose]")||t===ov){ov.parentNode.removeChild(ov);return}
  var r=t.closest("[data-wnkey]");
  if(r){ov.parentNode.removeChild(ov);try{xjump(r.getAttribute("data-wnkey"))}catch(err){}}
 });
}
/* styles */
var st=document.createElement("style");
st.textContent=[
'.rcrow{display:flex;gap:6px;background:var(--t);border-left:4px solid var(--c);padding:0 12px 8px;margin:0}',
'.rcrow button{font-family:inherit;font-size:11.5px;font-weight:700;border:0;border-radius:8px;padding:5px 10px;cursor:pointer}',
'.rcb1{background:var(--c);color:#fff}',
'.rcb2a{background:#fff;color:var(--c);box-shadow:inset 0 0 0 1.5px var(--c)}',
'.rcb2a.err{opacity:.5}',
'#rcov{position:fixed;inset:0;z-index:90;background:rgba(10,25,40,.55);overflow-y:auto;-webkit-overflow-scrolling:touch;padding:14px 10px 30px}',
'.rcc{max-width:720px;margin:0 auto;background:#fff;border-radius:14px;border-top:6px solid var(--c);padding:14px 14px 10px;box-shadow:0 6px 30px rgba(0,0,0,.35);font-size:13px;color:#1c2733;line-height:1.42}',
'.rctop{display:flex;align-items:center;gap:8px;margin-bottom:6px}',
'.rcb2{font-size:12px;font-weight:700;color:var(--c);background:var(--t);border-radius:7px;padding:3px 8px}',
'.rcgl{font-size:11px;color:#5b6b7a}',
'.rct{font-size:18px;line-height:1.25;margin:2px 0 6px;color:#12243a}',
'.rcsrc{font-size:11.5px;color:#5b6b7a;font-style:italic;margin-bottom:8px}',
'.rcbar{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px;padding-bottom:10px;border-bottom:1px solid #e3e9ef}',
'.rcbar a,.rcbar button{font-family:inherit;font-size:11.5px;font-weight:700;border-radius:8px;padding:6px 10px;cursor:pointer;text-decoration:none;border:0}',
'.rcfull{background:var(--c);color:#fff}',
'.rcp{background:#12243a;color:#fff}',
'.rcplay{background:var(--t);color:var(--c)}',
'.rcplay.on{background:var(--c);color:#fff}',
'.rcplay.err{opacity:.5;text-decoration:line-through}',
'.rcclose{background:#eef2f6;color:#3d4c5c;margin-left:auto}',
'.rcplayer{display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;margin:-4px 0 10px;padding:7px 9px;background:var(--t);border-radius:10px}',
'.rcplayer .rcpp{flex:none;width:34px;height:34px;border:0;border-radius:50%;background:var(--c);color:#fff;font-size:14px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}',
'.rcplayer .rctrk{flex:1;height:6px;border-radius:3px;background:#dbe3ea;overflow:hidden}',
'.rcplayer .rcfill{height:100%;width:0;background:var(--c);border-radius:3px;transition:width .25s linear}',
'.rcplayer .rctm{flex:none;font-size:11.5px;font-weight:700;color:var(--c);min-width:46px;text-align:right;font-variant-numeric:tabular-nums}',
'.rcsec{margin:0 0 12px}',
'.rcsec h3{font-size:12px;color:var(--c);margin:0 0 6px;text-transform:uppercase;letter-spacing:.5px}',
'.rcf{background:#FDECEA;border:1px solid #F5B7B1;border-radius:10px;padding:8px 10px}',
'.rcf h3{color:#B03A2E}',
'.rcf ul{margin:0;padding-left:16px}.rcf li{font-size:12.5px;margin-bottom:4px}',
'.rcn{width:100%;border-collapse:collapse;font-size:12px}',
'.rcn th{text-align:left;vertical-align:top;width:38%;padding:5px 8px;background:var(--t);color:#12243a;border:1px solid #dbe3ea;font-size:11.5px}',
'.rcn td{vertical-align:top;padding:5px 8px;border:1px solid #dbe3ea}',
'.rcr{margin:0;padding-left:20px}.rcr li{font-size:12.5px;margin-bottom:5px}',
'.rcg{display:inline-block;font-size:10px;font-weight:800;color:#fff;background:#8a97a5;border-radius:5px;padding:1px 5px;vertical-align:1px}',
'.rcg.gA{background:#1F8A5B}.rcg.gB{background:#2F6FDE}.rcg.gC{background:#D9791A}.rcg.gD{background:#B03A2E}',
'.rcfoot{margin-top:6px;padding-top:8px;border-top:1px solid #e3e9ef;font-size:10.5px;color:#7d8b98;text-align:center}',
'body.rcopen{overflow:hidden}',
'.sum li.hl{background:#FFF3B0;border-radius:4px;padding:1px 3px;margin-left:-3px}',
'.sum .sw li{cursor:pointer}',
'.gnw{margin-top:8px;border-top:1px dashed #cfdae4;padding-top:7px}',
'.gnhint{font-size:10.5px;color:#7d8b98;margin-bottom:4px}',
'.gnote{width:100%;box-sizing:border-box;font-family:inherit;font-size:12px;border:1px solid #cfdae4;border-radius:8px;padding:6px 8px;resize:vertical;background:#fff;color:#1c2733}',
'.gnmark{font-size:13px;color:var(--c);align-self:center}',
'.wnbtn{margin-left:auto;font-family:inherit;font-size:11px;font-weight:700;border:0;border-radius:8px;padding:4px 9px;background:#12243a;color:#fff;cursor:pointer}',
'#wnov{position:fixed;inset:0;z-index:95;background:rgba(10,25,40,.55);overflow-y:auto;padding:14px 10px 30px}',
'.wncc{max-width:640px;margin:0 auto;background:#fff;border-radius:14px;padding:14px}',
'.wncc h2{font-size:16px;margin:0 0 4px;color:#12243a}',
'.wnsub{font-size:11.5px;color:#5b6b7a;margin-bottom:10px}',
'.wnrow{display:flex;align-items:center;gap:8px;width:100%;text-align:left;font-family:inherit;font-size:12.5px;background:#f6f8fa;border:1px solid #e3e9ef;border-radius:9px;padding:7px 9px;margin-bottom:6px;cursor:pointer}',
'.wnchip{flex:none;font-size:10px;font-weight:800;color:#fff;border-radius:6px;padding:2px 6px}',
'.wnchip.n{background:#1F8A5B}.wnchip.u{background:#D9791A}',
'.wnlbl{flex:1}',
'.wnd{font-size:10.5px;color:#7d8b98}',
'.wnnone{font-size:12.5px;color:#5b6b7a;padding:10px 2px}',
'.wnclose{width:100%;font-family:inherit;font-size:12px;font-weight:700;border:0;border-radius:9px;padding:8px;background:#eef2f6;color:#3d4c5c;cursor:pointer}',
'.rc-print-watermark{display:none}',
'@media print{',
' .rc-print-watermark{display:block;position:fixed;inset:0;display:grid;place-items:center;transform:rotate(-28deg);z-index:20;white-space:nowrap;pointer-events:none;color:rgba(25,48,71,.19);font-family:Arial,sans-serif;font-weight:700;font-size:38pt;letter-spacing:.015em}',
' body>*:not(#rcov){display:none!important}',
' body.rcopen{overflow:visible}',
' #rcov{position:static;padding:0;background:transparent;overflow:visible}',
' .rcc{background:transparent!important}',
' .rcc{box-shadow:none;border-radius:0;border-top-width:3px;max-width:none;padding:0;font-size:9.5pt;line-height:1.3}',
' .rcbar,.rcclose,.rcplayer{display:none!important}',
' .rct{font-size:13pt;margin-bottom:3px}',
' .rcsrc{font-size:8pt;margin-bottom:5px}',
' .rcsec{margin-bottom:7px}.rcsec h3{font-size:9pt;margin-bottom:3px}',
' .rcf{padding:5px 7px}.rcf li,.rcr li{font-size:9pt;margin-bottom:2px}',
' .rcn th,.rcn td{font-size:8.5pt;padding:3px 5px}',
' .rcfoot{font-size:7.5pt}',
'}'
].join("\n");
document.head.appendChild(st);
/* wire up: remember flattened items so buttons can find their guideline */
function indexItems(){
 var m={},byURL={};
 if(typeof flat==="function"){["gtg","nice","cosrh","bashh","consent","tog","sip","pil"].forEach(function(k){try{flat(k).forEach(function(i){m[i.key]=i;byURL[i.u]=i})}catch(e){}})}
 window.__rcflat=m;window.__rcurl=byURL;
}
document.addEventListener("click",function(e){
 var t=e.target&&e.target.closest?e.target:null;if(!t)return;
 var b=t.closest("[data-rcard]");
 if(b){e.preventDefault();var it=(window.__rcurl||{})[b.getAttribute("data-rcurl")]||findItem(decodeURIComponent(b.getAttribute("data-rcard")));if(it)openCard(it);return}
 var c=t.closest("[data-rcclose]");
 if(c){closeCard();return}
 var pr=t.closest("[data-rcprint]");
 if(pr){window.print();return}
 var pl=t.closest("[data-rcaud]");
 if(pl){playAudio(pl.getAttribute("data-rcaud"),pl);return}
 var rl=t.closest("[data-rclisten]");
 if(rl){e.preventDefault();var u=rl.getAttribute("data-rclisten");playAudio(u,rl);return}
});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeCard()});
if(ov===null){/* overlay background click closes */document.addEventListener("click",function(e){if(ov&&e.target===ov)closeCard()})}
/* re-index after each render */
if(typeof render==="function"){var __r=render;render=function(){__r();indexItems();gnApply();wnApply()}}
indexItems();gnApply();wnApply();
window.RC={open:function(key){var it=findItem(key);if(it)openCard(it)},close:closeCard};
})();
