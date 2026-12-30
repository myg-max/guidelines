/* Algorithms button on every topic card that has a flowchart.
   Charts come from the existing Flow Charts library (flow-manifest.js) plus drawings made for a
   topic that are not in the library yet. Nothing is invented: a topic shows the button only when a
   real chart exists for it. On the home the button joins the card's chip row as a sixth chip, next
   to Mnemonics; elsewhere it sits in the Key points line beside the Mnemonics button. */
(function(){
"use strict";
var BASE='/guidelines/flow/release/';
var MAN=window.FLOW_MANIFEST||[];
/* Charts that exist for a topic but are not in the shared library yet. */
var EXTRA={
 '76':[{slug:'thyroid-pregnancy-pathway',title:'Thyroid disease in pregnancy: the pathway',
        img:'thyroid-pregnancy-pathway.jpg',root:true,
        note:'RCOG Green-top 76 (2025). From booking to the drug, on one page.'}],
 '63':[{slug:'gtg63-aph-algorithm',title:'Antepartum haemorrhage: what to do first',
        img:'gtg63-aph-algorithm.png',root:true,
        note:'RCOG Green-top 63 (2011). From the call to the decision, on one page.'}],
 '42':[{slug:'gtg42-shoulder-dystocia-2026',title:'Shoulder dystocia 2026: from counselling to emergency care',
        img:'gtg42-shoulder-dystocia-2026.png',root:true,
        note:'RCOG Green-top 42, third edition (2026). The emergency sequence on one page.'}],
 '21':[{slug:'ectopic-pregnancy-pathway',title:'Ectopic pregnancy: choosing the treatment',
        img:'gtg21-ectopic.png',root:true,
        note:'RCOG Green-top 21 (2016). From the scan to the decision, on one page.'}]
};
var ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 4h5v5H6zM13 15h5v5h-5zM8.5 9v3.5a2 2 0 002 2h3"/></svg>';

function key(code){
  var s=String(code||'').replace(/^NICE\s+|^GTG\s+/i,'').trim();
  var m=s.match(/^(NG\d+|CG\d+|\d{1,3}[a-z]?|CHC|EC|IUC|FAM)/);
  return m?m[1]:'';
}
function norm(s){return String(s||'').toLowerCase().replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim()}
function fileOf(e){
  if(e.img)return BASE+e.img;
  return BASE+e.slug+(e.slug==='ovarian-cyst'?'-gtg34-2025.svg':'.png');
}
var BY={};
(function(){
  for(var i=0;i<MAN.length;i++){
    var e=MAN[i];var k=key(e.code);if(!k)continue;
    (BY[k]=BY[k]||[]).push({title:e.title,src:fileOf(e),note:e.source_line||'',slug:e.slug,lib:1});
  }
  for(var c in EXTRA){
    if(!Object.prototype.hasOwnProperty.call(EXTRA,c))continue;
    var list=EXTRA[c];
    for(var j=0;j<list.length;j++){
      var x=list[j];
      (BY[c]=BY[c]||[]).push({title:x.title,src:x.root?('/guidelines/'+x.img):(BASE+x.img),note:x.note||'',slug:x.slug});
    }
  }
})();
/* Charts whose code is not a guideline code (TOG articles, England screening series, supplements)
   are reached by their title instead, so a topic still gets the button when a chart exists for it. */
/* Library entries filed under a code that is not their own guideline. The chart stays in the
   Flow Charts library; it is just not offered as this topic's algorithm. */
var DROP={'73':{'ifh-caesarean':1},'56':{'cmv-confirmed-fetal':1},'66':{'rrso-hrt':1}};
/* Charts that are not an algorithm for any topic: a recognition card whose file is missing. */
var DROPANY={'term-breech-recognition':1};
/* A topic's own chart is already on the card as its Clinical Pearl picture, so the Algorithms
   button only appears when we have a chart that is NOT that same picture. */
function stem(u){
  var s=String(u||'').split('?')[0].split('#')[0];
  s=s.substring(s.lastIndexOf('/')+1);
  var d=s.lastIndexOf('.');
  return d>0?s.substring(0,d):s;
}
function ownCharts(m,c){
  var have={},im=c.querySelectorAll('.fc-inline img'),i;
  for(i=0;i<im.length;i++)have[stem(im[i].getAttribute('src'))]=1;
  var b=c.querySelector('.r .b'),d=DROP[key(b?b.textContent:'')]||{},out=[];
  for(i=0;i<m.length;i++){
    var x=m[i];
    if(d[x.slug]||DROPANY[x.slug]||have[stem(x.src)]||have[x.slug])continue;
    out.push(x);
  }
  return out;
}
var BYTITLE=[];
(function(){
  for(var i=0;i<MAN.length;i++){
    var e=MAN[i],t=norm(e.title);
    if(!t||t.split(' ').length<3)continue;
    BYTITLE.push({t:t,item:{title:e.title,src:fileOf(e),note:e.source_line||'',slug:e.slug}});
  }
  BYTITLE.sort(function(a,b){return b.t.length-a.t.length});
})();
function byTitle(title){
  var nt=norm(title);
  if(nt.length<12)return null;
  for(var i=0;i<BYTITLE.length;i++){
    var mt=BYTITLE[i].t;
    if(nt===mt||nt.indexOf(mt)>-1)return [BYTITLE[i].item];
  }
  return null;
}

function css(){
  if(document.getElementById('glalgcss'))return;
  var s=document.createElement('style');s.id='glalgcss';
  s.textContent=
   /* card chip row: a sixth chip, on the wide layout beside Mnemonics, on phones on its own line */
   /* The Algorithms chip gets its own full-width line under the card's chips, at every width.
     Squeezing it into a sixth column made the labels of every chip on the row overflow. */
   /* The button takes the empty sixth slot of the card's own chip row: one row, fixed slots, and
     the label is sized to fit inside it, so nothing spills and no slot is squeezed. */
   '#list .card>.fc-trow>.fc-chip[data-fc-slot="6"]{grid-column:6;grid-row:1;font-size:10px;padding:2px 6px;min-width:0}'
  +'#list .card>.fc-trow>.fc-chip svg{flex:none}'
   /* Key points line, for surfaces without the chip row */
  +'.algb{text-decoration:none;position:absolute;top:50%;transform:translateY(-50%);right:104px;display:inline-flex;align-items:center;padding:2px 9px;border-radius:999px;background:#fff;color:#6A1B9A;border:1.5px solid #6A1B9A;font:700 11px/1.4 system-ui,-apple-system,sans-serif;cursor:pointer;white-space:nowrap}'
  +'.algb.solo{right:10px}'
  +'details.sum.hasmn.hasalg>summary{padding-right:205px}'
  +'details.sum.hasalg:not(.hasmn)>summary{padding-right:118px}'
   /* viewer */
  +'#algOv{position:fixed;inset:0;z-index:99997;background:#0e1a24;display:flex;flex-direction:column;font-family:system-ui,-apple-system,sans-serif}'
  +'#algOv[hidden]{display:none}'
  +'#algOv .a-hd{flex:none;display:flex;align-items:center;gap:8px;padding:10px 12px;background:#12355b;color:#fff}'
  +'#algOv .a-tt{flex:1;min-width:0;font:700 14px/1.25 system-ui;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
  +'#algOv .a-hd button{flex:none;border:0;border-radius:8px;background:rgba(255,255,255,.16);color:#fff;font:700 13px/1 system-ui;padding:10px 12px;cursor:pointer}'
  +'#algOv .a-tabs{flex:none;display:flex;gap:6px;overflow-x:auto;padding:8px 10px;background:#0f2a45}'
  +'#algOv .a-tabs button{flex:none;border:1px solid rgba(255,255,255,.35);background:transparent;color:#dbe7f1;border-radius:999px;padding:7px 11px;font:600 12px/1 system-ui;cursor:pointer;max-width:70vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
  +'#algOv .a-tabs button.on{background:#fff;color:#12355b;border-color:#fff}'
  +'#algOv .a-bd{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:10px}'
  +'#algOv .a-bd img{display:block;width:100%;height:auto;border-radius:10px;background:#fff}'
  +'#algOv .a-note{margin:8px 2px 2px;color:#c3d2de;font-size:12px;line-height:1.4}'
  +'#algOv .a-ft{flex:none;display:flex;gap:8px;padding:8px 12px;background:#12355b}'
  +'#algOv .a-ft a{flex:1;text-align:center;background:#fff;color:#12355b;border-radius:9px;padding:11px;font:700 13px system-ui;text-decoration:none}';
  document.head.appendChild(s);
}

var ov=null,cur=0,list=[];
function armBack(){try{if(!history.state||!history.state.mygBack)history.pushState({mygBack:1},'',location.href)}catch(e){}}
function closeOv(){if(ov)ov.hidden=true}
function open(listIn,start){
  list=listIn||[];cur=start||0;
  if(!ov){
    ov=document.createElement('div');ov.id='algOv';ov.hidden=true;
    ov.innerHTML='<div class="a-hd"><div class="a-tt"></div><button type="button" class="a-x" aria-label="Close">Close</button></div>'
      +'<div class="a-tabs" hidden></div><div class="a-bd"><img alt=""></div><div class="a-ft"><a target="_blank" rel="noopener noreferrer">Open full size</a></div>';
    document.body.appendChild(ov);
    ov.querySelector('.a-x').addEventListener('click',closeOv);
    ov.addEventListener('click',function(e){if(e.target===ov)closeOv()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov&&!ov.hidden)closeOv()});
  }
  ov.hidden=false;
  armBack();
  render();
}
/* The phone's back gesture closes the viewer rather than showing the exit screen.
   The app keeps one armed history entry for its own back handling, so this closes the
   viewer, stops the event before the exit screen sees it, and re-arms the entry. */
window.addEventListener('popstate',function(ev){
  if(!ov||ov.hidden)return;
  if(ev&&ev.stopImmediatePropagation)ev.stopImmediatePropagation();
  ov.hidden=true;
  armBack();
},true);
function render(){
  if(!ov)return;
  var it=list[cur]||{};
  ov.querySelector('.a-tt').textContent=it.title||'Algorithms';
  var img=ov.querySelector('.a-bd img');if(it.src)img.src=it.src;img.alt=it.title||'';
  var note=ov.querySelector('.a-note');
  if(!note){note=document.createElement('div');note.className='a-note';ov.querySelector('.a-bd').appendChild(note)}
  note.textContent=it.note||'';
  ov.querySelector('.a-ft a').href=it.src||'#';
  var tabs=ov.querySelector('.a-tabs');
  if(list.length>1){
    tabs.hidden=false;tabs.innerHTML='';
    list.forEach(function(x,i){
      var b=document.createElement('button');b.type='button';b.textContent=x.title;b.className=(i===cur?'on':'');
      b.addEventListener('click',function(){cur=i;render()});tabs.appendChild(b);
    });
  } else { tabs.hidden=true; tabs.innerHTML=''; }
}

function newButton(code,m){
  var bt=document.createElement('a');
  bt.className='algb';bt.setAttribute('role','button');bt.href='#';
  bt.textContent='Algorithms';
  bt.setAttribute('data-code',code);
  bt.setAttribute('aria-label','Algorithms for '+code);
  bt.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();open(m,0)});
  return bt;
}
function cleanup(c){
  var b=c.querySelector('.algb');if(b)b.parentNode.removeChild(b);
  if(c.hasAttribute('data-alg'))c.removeAttribute('data-alg');
  var d=c.querySelector('details.sum.hasalg');if(d)d.classList.remove('hasalg');
  var row=c.querySelector(':scope > .fc-trow.hasalgrow');
  if(row&&!row.querySelector('[data-fc-slot="6"]'))row.classList.remove('hasalgrow');
}

function apply(){
  css();
  var cards=document.querySelectorAll('.card');
  for(var i=0;i<cards.length;i++){
    var c=cards[i];
    var chip=c.querySelector('.r .b');
    var code=chip?chip.textContent.trim():'';
    var m=code?BY[key(code)]:null,byCode=!!(m&&m.length);
    if((!m||!m.length)&&!c.classList.contains('k-pil')){
      var tt=c.querySelector('.r .t');
      if(tt){m=byTitle(tt.textContent);byCode=false}
    }
    /* A chart from the shared library that carries this topic's code IS the card's Clinical Pearl
       picture, so it is not offered again as an algorithm. */
    if(m&&m.length){
      if(byCode)m=m.filter(function(x){return !x.lib});
      m=ownCharts(m,c);
    }
    if(!m||!m.length){ if(c.hasAttribute('data-alg')||c.querySelector('.algb'))cleanup(c); continue; }
    var have=c.querySelector('.algb');
    if(have){
      if(have.getAttribute('data-code')!==code){have.setAttribute('data-code',code);have.setAttribute('aria-label','Algorithms for '+code);}
      continue;
    }
    var bt=newButton(code,m);
    var row=c.querySelector(':scope > .fc-trow');
    if(row){
      /* The home's chip row: join it as the sixth chip, after Mnemonics. */
      row.classList.add('hasalgrow');
      bt.setAttribute('data-fc-slot','6');
      bt.classList.add('fc-chip');
      bt.insertAdjacentHTML('afterbegin',ICON);
      row.appendChild(bt);
      c.setAttribute('data-alg','1');
      continue;
    }
    var d=c.querySelector('details.sum');
    if(!d){continue}
    var sm=d.querySelector('summary');
    if(!sm){continue}
    d.classList.add('hasalg');
    c.setAttribute('data-alg','1');
    if(!sm.querySelector('.mnb'))bt.classList.add('solo');
    sm.appendChild(bt);
  }
  /* keep the Key points line buttons clear of the Mnemonics button */
  var sums=document.querySelectorAll('details.sum.hasalg');
  for(var k=0;k<sums.length;k++){
    var s2=sums[k],bb=s2.querySelector('summary .algb');
    if(!bb)continue;
    if(s2.querySelector('summary .mnb'))bb.classList.remove('solo');else bb.classList.add('solo');
  }
}
function go(){try{apply()}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);
go();
if(window.MutationObserver){var t=null;new MutationObserver(function(){clearTimeout(t);t=setTimeout(go,60)}).observe(document.body,{childList:true,subtree:true})}
window.MYG_ALGORITHMS={open:open,map:BY};
})();
