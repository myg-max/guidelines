/* Hysteroscopy Essentials for My Guidelines only. Uses the existing app gate. */
(function(){
'use strict';
var D=window.HYST_CONTENT;
if(!D||!/^\/guidelines(?:\/|\/index\.html)?$/.test(location.pathname))return;
var ROOT='/guidelines/hysteroscopy/';
var NAMES=['Key points','Revision cards','Cards','Clinical Pearl'];
var IDS=['points','traps','gallery','pearl'];
var ICONS=['M9 6h11M9 12h11M9 18h11M4 6h1M4 12h1M4 18h1','M5 4h14v16H5zM8 8h8M8 12h8M8 16h5','M4 5h7v6H4zM13 5h7v6h-7zM4 13h7v6H4zM13 13h7v6h-7z','M12 3l9 9-4 1-3 5-8-8 5-3 1-4zM10 14l-6 6'];
function escape(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function allowed(){return !document.getElementById('gl-prelock')&&!document.getElementById('glgate')}
function asset(f){return ROOT+f}
function cardFile(n){return 'card-'+(n<10?'0':'')+n+'.jpg'}
function item(){return {k:'hys',g:'Gynaecological surgery and procedures',b:'Hysteroscopy Essentials',t:D.title,s:'RCOG GTG 59 (2024)',u:D.source}}
function deep(){
 var out=[{src:'Key points',txt:D.subtitle}];
 D.cards.forEach(function(c){
  out.push({src:'Key points',txt:c.n+'. '+c.title+'. '+c.sub+' '+c.blocks.map(function(b){return b[1]}).join(' ')});
  out.push({src:'Exam trap',txt:c.trap});
  out.push({src:'In theatre',txt:c.theatre});
 });
 out.push({src:'Clinical Pearl',txt:'Hysteroscopy Essentials instrument page quick reference view-only PDF RCOG GTG 59 2024'});
 return out;
}
function link(url,text){return '<a href="'+escape(url)+'" target="_blank" rel="noopener noreferrer">'+escape(text)+' \u2197</a>'}
function pointsHtml(){
 var rows=D.sections.map(function(s){
  var body=s.cards.map(function(n){
   var c=D.cards[n-1];
   return '<div class="esc-point"><b>'+escape(c.n+'. '+c.title)+'</b><p>'+escape(c.blocks.map(function(b){return b[1]}).join(' '))+'</p><small>'+escape(c.src)+'</small></div>';
  }).join('');
  return '<div class="hys-sec"><h5>'+escape(s.label)+'</h5>'+body+'</div>';
 }).join('');
 return '<p class="esc-note">Hysteroscopy Essentials summary for revision and theatre. Follow the full guideline and local protocols for patient care.</p><div class="tb kp-table"><div class="tbt">Key points</div><div class="kp-tbw">'+rows+'</div></div><div class="esc-sources">'+link(D.source,'RCOG GTG 59 (2024)')+link(D.pdf,'View-only PDF')+'</div>';
}
function trapsHtml(){
 return '<div class="esc-cardnav"><button type="button" data-hys-trap-step="-1" aria-label="Previous card" disabled>\u2039</button><b data-hys-trap-counter aria-live="polite">1 / '+D.cards.length+'</b><button type="button" data-hys-trap-step="1" aria-label="Next card">\u203a</button></div>'+
  '<div class="hys-trap"><div class="hys-trap-k">MRCOG EXAM TRAP</div><p data-hys-trap-text></p><small data-hys-trap-src></small></div>'+
  '<div class="hys-theatre"><div class="hys-trap-k">IN THEATRE / CLINIC</div><p data-hys-theatre-text></p></div>'+
  '<p class="esc-note">One card per topic, in the same order as the picture cards.</p>';
}
function galleryHtml(){
 return '<div class="esc-cardnav"><button type="button" data-hys-card-step="-1" aria-label="Previous card" disabled>\u2039</button><b data-hys-card-counter aria-live="polite">1 / '+D.cards.length+'</b><button type="button" data-hys-card-step="1" aria-label="Next card">\u203a</button></div>'+
  '<button type="button" class="esc-image" data-hys-view="card"><img data-hys-card alt=""></button><p class="esc-note" data-hys-card-cap></p><p class="esc-note">Tap the card to open full size.</p>';
}
function pearlHtml(){
 var imgs=D.pearl.map(function(p){return '<button type="button" class="esc-image hys-pearl-img" data-hys-view="'+escape(p.file)+'" data-hys-label="'+escape(p.label)+'"><img src="'+escape(asset(p.file))+'" alt="'+escape(p.label)+'" loading="lazy"></button><p class="esc-note">'+escape(p.label)+'</p>'}).join('');
 return '<button type="button" class="esc-map-btn" data-hys-view="quick-reference" data-hys-label="Quick reference">Open the quick reference full size</button>'+imgs+'<div class="esc-sources">'+link(D.pdf,'Hysteroscopy Essentials PDF (view only)')+'</div><p class="esc-note">The PDF opens in Drive as a view-only reader: no download, print or copy.</p>';
}
function row(i,snippet){
 var ctr=IDS.map(function(id,n){return '<button type="button" data-hys-open="'+id+'" aria-expanded="false" aria-controls="hys-'+id+'"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="'+ICONS[n]+'"/></svg><span>'+NAMES[n]+'</span></button>'}).join('');
 var panes=[pointsHtml(),trapsHtml(),galleryHtml(),pearlHtml()];
 return '<article class="card k-hys esc-topic" data-card-index="0" data-trap-index="0"><a class="r k-hys" id="i-'+encodeURIComponent(i.key)+'" href="'+escape(i.u)+'" target="_blank" rel="noopener noreferrer"><span class="b">Hysteroscopy</span><span><span class="t"><b>'+escape(i.t)+'</b></span><span class="s">RCOG GTG 59 (2024) \u00b7 <span class="esc-source-label">Official guideline \u2197</span></span></span></a>'+(snippet||'')+'<div class="esc-actions hys-actions">'+ctr+'</div>'+IDS.map(function(id,n){return '<details class="sum esc-details" id="hys-'+id+'"><summary>'+NAMES[n]+'</summary><div class="esc-panel"><h4>'+NAMES[n]+'</h4>'+panes[n]+'</div></details>'}).join('')+'</article>';
}
function sync(card){IDS.forEach(function(id){var d=card.querySelector('#hys-'+id),b=card.querySelector('[data-hys-open="'+id+'"]');if(b&&d)b.setAttribute('aria-expanded',String(d.open))})}
function updateCard(card,at){
 var c=D.cards[at],im=card.querySelector('[data-hys-card]');
 card.dataset.cardIndex=String(at);
 if(im){im.src=asset(cardFile(c.n));im.alt='Card '+c.n+': '+c.title}
 var cap=card.querySelector('[data-hys-card-cap]');if(cap)cap.textContent=c.n+'. '+c.title+' \u2014 '+c.sub;
 var ctr=card.querySelector('[data-hys-card-counter]');if(ctr)ctr.textContent=(at+1)+' / '+D.cards.length;
 var prev=card.querySelector('[data-hys-card-step="-1"]'),next=card.querySelector('[data-hys-card-step="1"]');
 if(prev)prev.disabled=at===0; if(next)next.disabled=at===D.cards.length-1;
}
function updateTrap(card,at){
 var c=D.cards[at];card.dataset.trapIndex=String(at);
 card.querySelector('[data-hys-trap-text]').textContent=c.trap;
 card.querySelector('[data-hys-trap-src]').textContent=c.n+'. '+c.title+' \u2014 '+c.src;
 card.querySelector('[data-hys-theatre-text]').textContent=c.theatre;
 card.querySelector('[data-hys-trap-counter]').textContent=(at+1)+' / '+D.cards.length;
 card.querySelector('[data-hys-trap-step="-1"]').disabled=at===0;
 card.querySelector('[data-hys-trap-step="1"]').disabled=at===D.cards.length-1;
}
function toggle(card,id){
 var target=card.querySelector('#hys-'+id);if(!target)return;
 var opening=!target.open;
 card.querySelectorAll('details.esc-details').forEach(function(d){d.open=opening&&d===target});
 if(target.open&&id==='gallery')updateCard(card,Number(card.dataset.cardIndex)||0);
 if(target.open&&id==='traps')updateTrap(card,Number(card.dataset.trapIndex)||0);
 sync(card);
}
var viewer,returnTo;
function closeViewer(){if(!viewer||!viewer.open)return false;if(typeof viewer.close==='function')viewer.close();else{viewer.removeAttribute('open');if(returnTo&&returnTo.isConnected)returnTo.focus()}return true}
function view(file,title,trigger){
 if(!viewer){viewer=document.createElement('dialog');viewer.className='esc-viewer';viewer.setAttribute('aria-labelledby','hys-view-title');viewer.innerHTML='<div class="esc-view-top"><b id="hys-view-title"></b><button type="button" data-hys-zoom>Zoom in</button><button type="button" data-hys-close>Close</button></div><div class="esc-view-scroll"><img alt=""></div>';viewer.addEventListener('close',function(){if(returnTo&&returnTo.isConnected)returnTo.focus()});document.body.appendChild(viewer)}
 var im=viewer.querySelector('img'),sc=viewer.querySelector('.esc-view-scroll');
 returnTo=trigger;viewer.querySelector('b').textContent=title;
 viewer.querySelector('[data-hys-zoom]').textContent='Zoom in';sc.dataset.zoom='0';sc.scrollTop=0;sc.scrollLeft=0;
 im.alt=title;im.src=asset(file);
 if(typeof viewer.showModal==='function')viewer.showModal();else viewer.setAttribute('open','');
 viewer.querySelector('[data-hys-close]').focus();
}
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('button');if(!b)return;
 var card=b.closest('.esc-topic');if(card&&card.classList.contains('k-hys')&&allowed()){
  if(b.dataset.hysOpen){toggle(card,b.dataset.hysOpen);return}
  if(b.dataset.hysCardStep){var a=(Number(card.dataset.cardIndex)||0)+Number(b.dataset.hysCardStep);if(a>=0&&a<D.cards.length)updateCard(card,a);return}
  if(b.dataset.hysTrapStep){var t=(Number(card.dataset.trapIndex)||0)+Number(b.dataset.hysTrapStep);if(t>=0&&t<D.cards.length)updateTrap(card,t);return}
  if(b.dataset.hysView==='card'){var at=Number(card.dataset.cardIndex)||0,c=D.cards[at];view(cardFile(c.n),c.n+'. '+c.title,b);return}
  if(b.dataset.hysView){view(b.dataset.hysView,b.dataset.hysLabel||'Hysteroscopy Essentials',b);return}
 }
 if(viewer&&viewer.open&&b.closest('.esc-viewer')){
  if(b.hasAttribute('data-hys-close'))closeViewer();
  if(b.hasAttribute('data-hys-zoom')){var sc=viewer.querySelector('.esc-view-scroll'),zoom=sc.dataset.zoom!=='1';sc.dataset.zoom=zoom?'1':'0';b.textContent=zoom?'Zoom out':'Zoom in'}
 }
});
document.addEventListener('toggle',function(e){var card=e.target.closest&&e.target.closest('.esc-topic');if(card&&card.classList.contains('k-hys')&&e.target.classList.contains('esc-details'))sync(card)},true);
function installBack(){var prev=window.appBack;window.appBack=function(){if(closeViewer())return true;var d=document.querySelector('.k-hys details.esc-details[open]');if(d){var close=document.getElementById('glBackLib');if(close&&close.style.display!=='none'){close.click();return true}d.open=false;sync(d.closest('.esc-topic'));return true}return prev?prev():false};window.addEventListener('popstate',closeViewer)}
window.HYST={item:item,deep:deep,row:row,installBack:installBack};
})();
