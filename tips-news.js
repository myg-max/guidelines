/* Tips & News banner: central messages per app. Edit M below (new id + text); all apps update at once. */
(function(){
var DEF={id:'t1',text:'Tip: you can search any word inside the guideline text itself, not only titles, and matches are highlighted in yellow.'};
var M={
 '1-pregnancy-breastfeeding-drug-reference.html':{id:'dr-1',text:'Tip: the search also looks inside the drug entries, not just drug names.'},
 '1-index.html':{id:'mt-1',text:'Tip: the search also looks inside the condition text, not just titles.'},
 '15-mrcog-part1-question-bank.html':{id:'p1-8',text:'Study notes search looks inside the topics themselves, not just the titles.'},
 '9-mrcog-question-bank.html':{id:'p2-5',text:'New: 10 Part 2 questions got harder answer options (round 5).'},
 '19-case-log.html':{id:'cl-5',text:'Case Log procedures are now grouped into tidy collapsible families (tap a family to open it), with caesarean sections split by category 1-4.'}
};
var CSS='#tnbox{position:relative;z-index:5;box-sizing:border-box;max-width:100%;align-self:stretch;margin:8px 10px 0;font-family:system-ui,-apple-system,sans-serif}'
+'#tnb{display:flex;width:100%;box-sizing:border-box;align-items:center;gap:9px;padding:13px 20px;min-height:54px;justify-content:center;background:linear-gradient(135deg,#FF2D55,#FF7A00);border:2px solid #fff;border-radius:16px;font:800 17px/1.2 system-ui,-apple-system,sans-serif;color:#fff;text-shadow:0 1px 1px rgba(120,0,30,.55);cursor:pointer;animation:tnring 1.6s ease-out infinite,tnbob 2.4s ease-in-out infinite}'
+'#tnb .tnn{background:#fff;color:#E11D48;border-radius:7px;padding:2px 8px;font-size:11px;font-weight:800;text-shadow:none;letter-spacing:.4px;animation:tnbadge 1.2s ease-in-out infinite}'
+'#tnp{margin:8px 0 0;padding:12px 14px;background:#FFF7ED;border:1.5px solid #FDBA74;border-radius:12px;font-size:14px;line-height:1.55;color:#7c2d12}#tnp[hidden]{display:none}'
+'#tnp button{display:block;margin:12px 0 0;padding:10px 20px;min-height:44px;border:0;border-radius:10px;background:#EA580C;color:#fff;font:700 14px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer}'
+'@keyframes tnring{0%{box-shadow:0 0 0 0 rgba(255,45,85,.85),0 0 16px 4px rgba(255,45,85,.7),0 0 30px 8px rgba(255,138,0,.55)}70%{box-shadow:0 0 0 18px rgba(255,45,85,0),0 0 28px 8px rgba(255,45,85,.9),0 0 46px 14px rgba(255,138,0,.7)}100%{box-shadow:0 0 0 0 rgba(255,45,85,0),0 0 16px 4px rgba(255,45,85,.7),0 0 30px 8px rgba(255,138,0,.55)}}@keyframes tnbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}@keyframes tnbadge{0%,100%{transform:scale(1)}50%{transform:scale(1.15)}}'
+'@media (prefers-reduced-motion:reduce){#tnb,#tnb .tnn{animation:none}#tnb{box-shadow:0 0 0 4px rgba(255,45,85,.5),0 0 22px 6px rgba(255,45,85,.8)}}'
+'@media (prefers-color-scheme:dark){#tnp{background:#3a2412;border-color:#9a5a1e;color:#fde3c4}}';
function show(){
 if(!document.body||document.getElementById('tnbox'))return;
 var app=(location.pathname.split('/').pop()||'index.html');
 var KEEP={'index.html':1};
 if(app==='index.html'&&!/^\/guidelines\/(index\.html)?$/.test(location.pathname))return;
 var TN=M[app]||(KEEP[app]?DEF:null);
 if(!TN)return;
 var seen='';
 try{seen=localStorage.getItem('tno_'+app)||''}catch(e){}
 if(seen===TN.id)return;
 var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
 var isNew=/^New/i.test(TN.text);
 var d=document.createElement('div');d.id='tnbox';
 var b=document.createElement('button');b.type='button';b.id='tnb';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','tnp');
 var lab=document.createElement('span');lab.textContent=isNew?'What is new':'Tips';b.appendChild(lab);
 var n=document.createElement('span');n.className='tnn';n.textContent='NEW';b.appendChild(n);
 var p=document.createElement('div');p.id='tnp';p.hidden=true;
 var t=document.createElement('div');var tx=TN.text.replace(/^Tip:\s*/i,'');t.textContent=tx.charAt(0).toUpperCase()+tx.slice(1);p.appendChild(t);
 var ok=document.createElement('button');ok.type='button';ok.textContent='Got it';p.appendChild(ok);
 function done(){try{localStorage.setItem('tno_'+app,TN.id)}catch(e){}d.remove()}
 b.onclick=function(){if(p.hidden){p.hidden=false;b.setAttribute('aria-expanded','true');b.style.animation='none';var x=b.querySelector('.tnn');if(x)x.remove()}else done()};
 ok.onclick=done;
 d.appendChild(b);d.appendChild(p);
 document.body.insertBefore(d,document.body.firstChild);
}
function gateUp(){var g=document.getElementById('glgate');if(!g)return false;var s=getComputedStyle(g);return s.display!=='none'&&s.visibility!=='hidden'&&g.offsetHeight>0}
function go(){var n=0;var iv=setInterval(function(){n++;var b=document.getElementById('tnbox');
 if(gateUp()){if(b)b.remove();return}
 if(!b&&document.body)show();
 if(n>1800)clearInterval(iv)},700)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
