/* Laparoscopy Essentials for My Guidelines only. Uses the existing app gate. */
(function(){
'use strict';
var D=window.LAP_CONTENT;
if(!D)return;
var NAMES=['Key points','Revision cards','Cards'];
var IDS=['points','traps','gallery'];
var ICONS=['M9 6h11M9 12h11M9 18h11M4 6h1M4 12h1M4 18h1','M5 4h14v16H5zM8 8h8M8 12h8M8 16h5','M4 5h7v6H4zM13 5h7v6h-7zM4 13h7v6H4zM13 13h7v6h-7z'];
function escape(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function allowed(){return !document.getElementById('gl-prelock')&&!document.getElementById('glgate')}
function cardFile(n){return 'lap-card-'+(n<10?'0':'')+n+'.jpg'}
function item(){return {k:'lap',g:'Gynaecological surgery and procedures',b:'Laparoscopy Essentials',t:D.title,s:'Illustrated card series \u00b7 '+D.cards.length+' cards',u:D.source}}
function deep(){
 var out=[{src:'Key points',txt:D.subtitle}];
 D.cards.forEach(function(c){
  out.push({src:'Key points',txt:c.n+'. '+c.title+'. '+c.sub+' '+c.blocks.map(function(b){return b[1]}).join(' ')});
  if(c.trap)out.push({src:'Exam trap',txt:c.trap});
  if(c.theatre)out.push({src:'In theatre',txt:c.theatre});
 });
 return out;
}
function link(url,text){return '<a href="'+escape(url)+'" target="_blank" rel="noopener noreferrer">'+escape(text)+' \u2197</a>'}
function pointsHtml(){
 var rows=D.sections.map(function(s){
  var body=s.cards.map(function(n){
   var c=D.cards[n-1];if(!c)return '';
   var bl=c.blocks.map(function(b){return '<p>'+(b[0]?'<b>'+escape(b[0])+':</b> ':'')+escape(b[1])+'</p>'}).join('');
   return '<div class="esc-point"><b>'+escape(c.n+'. '+c.title)+'</b>'+bl+'<small>'+escape(c.src||'')+'</small></div>';
  }).join('');
  return '<div class="hys-sec"><h5>'+escape(s.label)+'</h5>'+body+'</div>';
 }).join('');
 return '<p class="esc-note">Laparoscopy Essentials summary for revision and theatre. Follow the full series, the guideline and local protocols for patient care.</p><div class="tb kp-table"><div class="tbt">Key points</div><div class="kp-tbw">'+rows+'</div></div><div class="esc-sources">'+link(D.pdf,'View the full series (PDF, view only)')+'</div>';
}
function trapsHtml(){
 var rows=D.cards.filter(function(c){return c.trap||c.theatre}).map(function(c){
  return '<div class="hys-trap"><div class="hys-trap-k">CARD '+c.n+' \u00b7 MRCOG EXAM TRAP</div><p>'+escape(c.trap||'\u2014')+'</p><small>'+escape(c.title)+'</small></div>'+
         '<div class="hys-theatre"><div class="hys-trap-k">IN THEATRE / CLINIC</div><p>'+escape(c.theatre||'\u2014')+'</p></div>';
 }).join('');
 return '<p class="esc-note">Every card\u2019s exam trap and theatre point, in card order.</p>'+rows;
}
function galleryHtml(){
 return '<div class="esc-cardnav"><button type="button" data-lap-card-step="-1" aria-label="Previous card" disabled>\u2039</button><b data-lap-card-counter aria-live="polite">1 / '+D.cards.length+'</b><button type="button" data-lap-card-step="1" aria-label="Next card">\u203a</button></div>'+
  '<button type="button" class="esc-image" data-lap-view="card"><img data-lap-card alt=""></button><p class="esc-note" data-lap-card-cap></p><p class="esc-note">Tap the card to open full size.</p>'+
  '<div class="esc-sources">'+link(D.pdf,'Full series PDF (view only)')+'</div>';
}
function row(i,snippet){
 var ctr=IDS.map(function(id,n){return '<button type="button" data-lap-open="'+id+'" aria-expanded="false" aria-controls="lap-'+id+'"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="'+ICONS[n]+'"/></svg><span>'+NAMES[n]+'</span></button>'}).join('');
 var panes=[pointsHtml(),trapsHtml(),galleryHtml()];
 return '<article class="card k-lap esc-topic" data-card-index="0"><a class="r k-lap" id="i-'+encodeURIComponent(i.key)+'" href="'+escape(i.u)+'" target="_blank" rel="noopener noreferrer"><span class="b">Laparoscopy</span><span><span class="t"><b>'+escape(i.t)+'</b></span><span class="s">Illustrated card series \u00b7 <span class="esc-source-label">View-only PDF \u2197</span></span></span></a>'+(snippet||'')+'<div class="esc-actions hys-actions">'+ctr+'</div>'+IDS.map(function(id,n){return '<details class="sum esc-details" id="lap-'+id+'"><summary>'+NAMES[n]+'</summary><div class="esc-panel"><h4>'+NAMES[n]+'</h4>'+panes[n]+'</div></details>'}).join('')+'</article>';
}
function sync(card){IDS.forEach(function(id){var d=card.querySelector('#lap-'+id),b=card.querySelector('[data-lap-open="'+id+'"]');if(b&&d)b.setAttribute('aria-expanded',String(d.open))})}
function updateCard(card,at){
 var c=D.cards[at],im=card.querySelector('[data-lap-card]');
 card.dataset.cardIndex=String(at);
 if(im){im.src=cardFile(c.n);im.alt='Card '+c.n+': '+c.title}
 var cap=card.querySelector('[data-lap-card-cap]');if(cap)cap.textContent=c.n+'. '+c.title+(c.sub?' \u2014 '+c.sub:'');
 var ctr=card.querySelector('[data-lap-card-counter]');if(ctr)ctr.textContent=(at+1)+' / '+D.cards.length;
 var prev=card.querySelector('[data-lap-card-step="-1"]'),next=card.querySelector('[data-lap-card-step="1"]');
 if(prev)prev.disabled=at===0; if(next)next.disabled=at===D.cards.length-1;
}
function toggle(card,id){
 var target=card.querySelector('#lap-'+id);if(!target)return;
 var opening=!target.open;
 card.querySelectorAll('details.esc-details').forEach(function(d){d.open=opening&&d===target});
 if(target.open&&id==='gallery')updateCard(card,Number(card.dataset.cardIndex)||0);
 sync(card);
}
var viewer,returnTo;
function closeViewer(){if(!viewer||!viewer.open)return false;if(typeof viewer.close==='function')viewer.close();else{viewer.removeAttribute('open');if(returnTo&&returnTo.isConnected)returnTo.focus()}return true}
function view(file,title,trigger){
 if(!viewer){viewer=document.createElement('dialog');viewer.className='esc-viewer';viewer.setAttribute('aria-labelledby','lap-view-title');viewer.innerHTML='<div class="esc-view-top"><b id="lap-view-title"></b><button type="button" data-lap-zoom>Zoom in</button><button type="button" data-lap-close>Close</button></div><div class="esc-view-scroll"><img alt=""></div>';viewer.addEventListener('close',function(){if(returnTo&&returnTo.isConnected)returnTo.focus()});document.body.appendChild(viewer)}
 var im=viewer.querySelector('img'),sc=viewer.querySelector('.esc-view-scroll');
 returnTo=trigger;viewer.querySelector('b').textContent=title;
 viewer.querySelector('[data-lap-zoom]').textContent='Zoom in';sc.dataset.zoom='0';sc.scrollTop=0;sc.scrollLeft=0;
 im.alt=title;im.src=file;
 if(typeof viewer.showModal==='function')viewer.showModal();else viewer.setAttribute('open','');
 viewer.querySelector('[data-lap-close]').focus();
}
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('button');if(!b)return;
 var card=b.closest('.esc-topic');if(card&&card.classList.contains('k-lap')&&allowed()){
  if(b.dataset.lapOpen){toggle(card,b.dataset.lapOpen);return}
  if(b.dataset.lapCardStep){var a=(Number(card.dataset.cardIndex)||0)+Number(b.dataset.lapCardStep);if(a>=0&&a<D.cards.length)updateCard(card,a);return}
  if(b.dataset.lapView==='card'){var at=Number(card.dataset.cardIndex)||0,c=D.cards[at];view(cardFile(c.n),c.n+'. '+c.title,b);return}
 }
 if(viewer&&viewer.open&&b.closest('.esc-viewer')){
  if(b.hasAttribute('data-lap-close'))closeViewer();
  if(b.hasAttribute('data-lap-zoom')){var sc=viewer.querySelector('.esc-view-scroll'),zoom=sc.dataset.zoom!=='1';sc.dataset.zoom=zoom?'1':'0';b.textContent=zoom?'Zoom out':'Zoom in'}
 }
});
document.addEventListener('toggle',function(e){var card=e.target.closest&&e.target.closest('.esc-topic');if(card&&card.classList.contains('k-lap')&&e.target.classList.contains('esc-details'))sync(card)},true);
window.LAP={item:item,deep:deep,row:row};
})();
