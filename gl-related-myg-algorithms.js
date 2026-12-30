/* Algorithms button beside Mnemonics on every topic card that has a flowchart.
   Charts come from the existing Flow Charts library (flow-manifest.js) plus drawings made for a
   topic that are not in the library yet. Nothing here invents content: a topic shows the button
   only when a real chart exists for it. */
(function(){
"use strict";
var BASE='/guidelines/flow/release/';
var MAN=window.FLOW_MANIFEST||[];
/* Charts that exist for a topic but are not in the shared library yet. */
var EXTRA={
 '76':[{slug:'thyroid-pregnancy-pathway',title:'Thyroid disease in pregnancy: the pathway',
        img:'thyroid-pregnancy-pathway.jpg',root:true,
        note:'RCOG Green-top 76 (2025). From booking to the drug, on one page.'}]
};
function key(code){return String(code||'').replace(/^GTG\s+/i,'').replace(/^NICE\s+/i,'').trim()}
function fileOf(e){
  if(e.img)return BASE+e.img;
  return BASE+e.slug+(e.slug==='ovarian-cyst'?'-gtg34-2025.svg':'.png');
}
var BY={};
(function(){
  for(var i=0;i<MAN.length;i++){
    var e=MAN[i];var k=key(e.code);if(!k)continue;
    (BY[k]=BY[k]||[]).push({title:e.title,src:fileOf(e),note:e.source_line||'',slug:e.slug});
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

function css(){
  if(document.getElementById('glalgcss'))return;
  var s=document.createElement('style');s.id='glalgcss';
  s.textContent=
   '.algb{text-decoration:none;position:absolute;top:50%;transform:translateY(-50%);right:104px;display:inline-flex;align-items:center;padding:2px 9px;border-radius:999px;background:#fff;color:#6A1B9A;border:1.5px solid #6A1B9A;font:700 11px/1.4 system-ui,-apple-system,sans-serif;cursor:pointer;white-space:nowrap}'
  +'.algb.solo{right:10px}'
  +'.algb:active{background:#6A1B9A;color:#fff}'
  +'details.sum.hasmn.hasalg>summary{padding-right:205px}'
  +'details.sum.hasalg:not(.hasmn)>summary{padding-right:118px}'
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
function open(listIn,start){
  list=listIn;cur=start||0;
  if(!ov){
    ov=document.createElement('div');ov.id='algOv';ov.hidden=true;
    ov.innerHTML='<div class="a-hd"><div class="a-tt"></div><button type="button" class="a-x" aria-label="Close">Close</button></div>'
      +'<div class="a-tabs" hidden></div><div class="a-bd"><img alt=""></div><div class="a-ft"><a target="_blank" rel="noopener noreferrer">Open full size</a></div>';
    document.body.appendChild(ov);
    ov.querySelector('.a-x').addEventListener('click',function(){ov.hidden=true});
    ov.addEventListener('click',function(e){if(e.target===ov)ov.hidden=true});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov&&!ov.hidden)ov.hidden=true});
  }
  ov.hidden=false;
  render();
}
function render(){
  var it=list[cur]||{};
  ov.querySelector('.a-tt').textContent=it.title||'Algorithms';
  var img=ov.querySelector('.a-bd img');img.src=it.src;img.alt=it.title||'';
  var note=ov.querySelector('.a-note');
  if(!note){note=document.createElement('div');note.className='a-note';ov.querySelector('.a-bd').appendChild(note)}
  note.textContent=it.note||'';
  var ft=ov.querySelector('.a-ft a');ft.href=it.src;
  var tabs=ov.querySelector('.a-tabs');
  if(list.length>1){
    tabs.hidden=false;tabs.innerHTML='';
    list.forEach(function(x,i){
      var b=document.createElement('button');b.type='button';b.textContent=x.title;b.className=(i===cur?'on':'');
      b.addEventListener('click',function(){cur=i;render()});tabs.appendChild(b);
    });
  } else { tabs.hidden=true; tabs.innerHTML=''; }
}

function apply(){
  css();
  var cards=document.querySelectorAll('.card:not([data-alg])');
  for(var i=0;i<cards.length;i++){
    var c=cards[i];
    var b=c.querySelector('.r .b');if(!b)continue;
    var code=b.textContent.trim();
    var m=BY[key(code)];
    if(!m||!m.length)continue;
    var d=c.querySelector('details.sum');if(!d)continue;
    var sm=d.querySelector('summary');if(!sm)continue;
    c.setAttribute('data-alg','1');
    d.classList.add('hasalg');
    var bt=document.createElement('a');
    bt.className='algb';bt.setAttribute('role','button');bt.href='#';
    bt.textContent='Algorithms';
    bt.setAttribute('aria-label','Algorithms for '+code);
    if(!sm.querySelector('.mnb'))bt.classList.add('solo');
    (function(mm){
      bt.addEventListener('click',function(e){
        e.preventDefault();e.stopPropagation();
        open(mm,0);
      });
    })(m);
    sm.appendChild(bt);
  }
  /* If the Mnemonics button arrives after us, make room for it. */
  var sums=document.querySelectorAll('details.sum.hasalg');
  for(var k=0;k<sums.length;k++){
    var s2=sums[k],bb=s2.querySelector('summary .algb');
    if(!bb)continue;
    if(s2.querySelector('summary .mnb'))bb.classList.remove('solo');
    else bb.classList.add('solo');
  }
}
function go(){try{apply()}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);
go();
if(window.MutationObserver){var t=null;new MutationObserver(function(){clearTimeout(t);t=setTimeout(go,60)}).observe(document.body,{childList:true,subtree:true})}
window.MYG_ALGORITHMS={open:open,map:BY};
})();
