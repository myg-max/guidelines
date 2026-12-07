/* Tips & News banner: central messages per app. Edit M below (new id + text); all apps update at once. */
(function(){
var DEF={id:'t1',text:'Tip: you can search any word inside the guideline text itself, not only titles, and matches are highlighted in yellow.'};
var M={
 '1-pregnancy-breastfeeding-drug-reference.html':{id:'dr-1',text:'Tip: the search also looks inside the drug entries, not just drug names.'},
 '1-index.html':{id:'mt-1',text:'Tip: the search also looks inside the condition text, not just titles.'},
 '10-mrcog-part3-osce.html':{id:'os-1',text:'Tip: the search also looks inside the station text, not just titles.'},
 '15-mrcog-part1-question-bank.html':{id:'p1-8',text:'Study notes search looks inside the topics themselves, not just the titles.'},
 '9-mrcog-question-bank.html':{id:'p2-5',text:'New: 10 Part 2 questions got harder answer options (round 5).'},
 '19-case-log.html':{id:'cl-5',text:'Case Log procedures are now grouped into tidy collapsible families (tap a family to open it), with caesarean sections split by category 1-4.'}
};
var CSS='#tnbar{display:flex;box-sizing:border-box;width:auto;max-width:100%;align-self:stretch;position:relative;z-index:5;align-items:center;gap:8px;margin:8px 10px 0;padding:8px 12px;background:#FFF7ED;border:1px solid #FDBA74;border-radius:10px;font:600 13px/1.4 system-ui,-apple-system,sans-serif;color:#7c2d12}'
+'#tnbar .tnt{flex:1}'
+'#tnbar .tnnew{display:inline-block;background:#E8A317;color:#fff;border-radius:6px;padding:1px 6px;margin-right:5px;font-size:10px;font-weight:700;vertical-align:1px}'
+'#tnbar .tnx{border:0;background:none;font-size:17px;line-height:1;color:#7c2d12;cursor:pointer;padding:0 2px}';
function show(){
 if(!document.body||document.getElementById('tnbar'))return;
 var app=(location.pathname.split('/').pop()||'index.html');
 var KEEP={'index.html':1};
 if(app==='index.html'&&!/^\/guidelines\/(index\.html)?$/.test(location.pathname))return;
 var TN=M[app]||(KEEP[app]?DEF:null);
 if(!TN)return;
 var seen='',dis='';
 try{seen=localStorage.getItem('tns_'+app)||'';dis=localStorage.getItem('tnd_'+app)||''}catch(e){}
 if(dis===TN.id)return;
 var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
 var d=document.createElement('div');d.id='tnbar';
 var sp=document.createElement('span');sp.className='tnt';
 if(seen!==TN.id){var n=document.createElement('span');n.className='tnnew';n.textContent='NEW';sp.appendChild(n)}
 sp.appendChild(document.createTextNode(TN.text));
 var b=document.createElement('button');b.className='tnx';b.setAttribute('aria-label','Dismiss');b.textContent='×';
 b.onclick=function(){try{localStorage.setItem('tnd_'+app,TN.id)}catch(e){}d.remove()};
 d.appendChild(sp);d.appendChild(b);
 document.body.insertBefore(d,document.body.firstChild);
 try{localStorage.setItem('tns_'+app,TN.id)}catch(e){}
}
function gateUp(){var g=document.getElementById('glgate');if(!g)return false;var s=getComputedStyle(g);return s.display!=='none'&&s.visibility!=='hidden'&&g.offsetHeight>0}
function go(){var n=0;var iv=setInterval(function(){n++;var b=document.getElementById('tnbar');
 if(gateUp()){if(b)b.remove();return}
 if(!b&&document.body)show();
 if(n>1800)clearInterval(iv)},700)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
