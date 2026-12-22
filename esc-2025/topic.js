/* ESC 2025 content for My Guidelines only. Uses the existing app gate. */
(function(){
'use strict';
var D=window.ESC25_CONTENT;
if(!D||!/^\/guidelines(?:\/|\/index\.html)?$/.test(location.pathname))return;
var ROOT='/guidelines/esc-2025/', NAMES=['Key points','Revision cards','Clinical Pearl'];
var IDS=['points','cards','pearl'];
var ICONS=['M9 6h11M9 12h11M9 18h11M4 6h1M4 12h1M4 18h1','M5 4h14v16H5zM8 8h8M8 12h8M8 16h5','M12 3l9 9-4 1-3 5-8-8 5-3 1-4zM10 14l-6 6'];
function escape(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function allowed(){return !document.getElementById('gl-prelock')&&!document.getElementById('glgate')}
function item(){return {k:'esc',g:'Pregnancy and cardiovascular disease',b:'ESC 2025',t:D.title,s:'European Society of Cardiology',u:D.source}}
function deep(){return D.points.map(function(x){return {src:'Key points',txt:x.join(' ')}}).concat([{src:'Clinical Pearl',txt:'ESC 2025 mind map cardiovascular disease pregnancy mWHO risk PPCM valves thrombosis postpartum'}])}
function texts(a){return a.map(function(x){return '<div class="esc-point"><b>'+escape(x[0])+'</b><p>'+escape(x[1])+'</p><small>ESC 2025 · '+escape(x[2])+'</small></div>'}).join('')}
function link(url,text){return '<a href="'+escape(url)+'" target="_blank" rel="noopener noreferrer">'+escape(text)+' ↗</a>'}
function asset(file){return ROOT+file}
function row(i,snippet){
 var ctr=IDS.map(function(id,n){return '<button type="button" data-esc-open="'+id+'" aria-expanded="false" aria-controls="esc25-'+id+'"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="'+ICONS[n]+'"/></svg><span>'+NAMES[n]+'</span></button>'}).join('');
 var points='<p class="esc-note">ESC 2025 summary for revision. Follow the full guideline and local protocols for patient care.</p>'+'<div class="tb kp-table"><div class="tbt">Key points</div><div class="kp-tbw"><div class="kp-head" aria-hidden="true"><span>Point</span><span>Details</span></div><div class="kp-grid">'+texts(D.points)+'</div></div></div><div class="esc-sources">'+link(D.source,'Official guideline')+link(D.correction,'Published correction')+'</div>';
 var cards='<div class="esc-cardnav"><button type="button" data-esc-step="-1" aria-label="Previous card" disabled>‹</button><b data-esc-counter aria-live="polite">1 / '+D.cards.length+'</b><button type="button" data-esc-step="1" aria-label="Next card">›</button></div><button type="button" class="esc-image" data-esc-view="card"><img data-esc-card alt="Revision card: '+escape(D.cards[0][1])+'"></button><p class="esc-note">Tap the card to open full size.</p>';
 var pearl='<button type="button" class="esc-map-btn" data-esc-view="map">Open mind map full size</button><button type="button" class="esc-image" data-esc-view="map"><img data-esc-map alt="ESC 2025 cardiovascular disease in pregnancy mind map with nine topics"></button><p class="esc-note">For accessible text and source references, use Key points.</p>';
 var panes=[points,cards,pearl];
 return '<article class="card k-esc esc-topic" data-fcdec="1" data-card-index="0"><a class="r k-esc" id="i-'+encodeURIComponent(i.key)+'" href="'+escape(i.u)+'" target="_blank" rel="noopener noreferrer"><span class="b">ESC 2025</span><span><span class="t"><b>'+escape(i.t)+'</b></span><span class="s">European Society of Cardiology · <span class="esc-source-label">Official guideline ↗</span></span></span></a>'+(snippet||'')+'<div class="esc-actions">'+ctr+'</div>'+IDS.map(function(id,n){return '<details class="sum esc-details" id="esc25-'+id+'"><summary>'+NAMES[n]+'</summary><div class="esc-panel"><h4>'+NAMES[n]+'</h4>'+panes[n]+'</div></details>'}).join('')+'</article>';
}
function sync(card){IDS.forEach(function(id){var d=card.querySelector('#esc25-'+id),b=card.querySelector('[data-esc-open="'+id+'"]');if(b&&d)b.setAttribute('aria-expanded',String(d.open))})}
function updateCard(card,at){var im=card.querySelector('[data-esc-card]');card.dataset.cardIndex=String(at);im.src=asset(D.cards[at][0]);im.alt='Revision card: '+D.cards[at][1];card.querySelector('[data-esc-counter]').textContent=(at+1)+' / '+D.cards.length;card.querySelector('[data-esc-step="-1"]').disabled=at===0;card.querySelector('[data-esc-step="1"]').disabled=at===D.cards.length-1}
function toggle(card,id){var target=card.querySelector('#esc25-'+id);if(!target)return;var opening=!target.open;card.querySelectorAll('details.esc-details').forEach(function(d){d.open=opening&&d===target});if(target.open&&id==='cards')updateCard(card,Number(card.dataset.cardIndex)||0);if(target.open&&id==='pearl')card.querySelector('[data-esc-map]').src=asset(D.map);sync(card)}
var viewer,returnTo;
function closeViewer(){if(!viewer||!viewer.open)return false;if(typeof viewer.close==='function')viewer.close();else{viewer.removeAttribute('open');if(returnTo&&returnTo.isConnected)returnTo.focus()}return true}
function view(file,title,trigger){
 if(!viewer){viewer=document.createElement('dialog');viewer.className='esc-viewer';viewer.setAttribute('aria-labelledby','esc-view-title');viewer.innerHTML='<div class="esc-view-top"><b id="esc-view-title"></b><button type="button" data-esc-zoom>Zoom in</button><button type="button" data-esc-close>Close</button></div><div class="esc-view-scroll"><img alt=""></div>';viewer.addEventListener('close',function(){if(returnTo&&returnTo.isConnected)returnTo.focus()});document.body.appendChild(viewer)}
 var im=viewer.querySelector('img'),sc=viewer.querySelector('.esc-view-scroll');returnTo=trigger;viewer.querySelector('b').textContent=title;viewer.querySelector('[data-esc-zoom]').textContent='Zoom in';sc.dataset.zoom='0';sc.scrollTop=0;sc.scrollLeft=0;im.alt=title;im.src=asset(file);
 if(typeof viewer.showModal==='function')viewer.showModal();else viewer.setAttribute('open','');viewer.querySelector('[data-esc-close]').focus();
}
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('button');if(!b)return;
 var card=b.closest('.esc-topic');if(card&&allowed()){
  if(b.dataset.escOpen){toggle(card,b.dataset.escOpen);return}
  var old=Number(card.dataset.cardIndex)||0;if(b.dataset.escStep){var n=old+Number(b.dataset.escStep);if(n>=0&&n<D.cards.length)updateCard(card,n);return}
  if(b.dataset.escView==='map'){view(D.map,'ESC 2025 mind map',b);return}
  if(b.dataset.escView==='card'){view(D.cards[old][0],D.cards[old][1],b);return}
 }
 if(viewer&&viewer.open&&b.closest('.esc-viewer')){
  if(b.hasAttribute('data-esc-close'))closeViewer();
  if(b.hasAttribute('data-esc-zoom')){var sc=viewer.querySelector('.esc-view-scroll'), zoom=sc.dataset.zoom!=='1';sc.dataset.zoom=zoom?'1':'0';b.textContent=zoom?'Zoom out':'Zoom in'}
 }
});
document.addEventListener('toggle',function(e){var card=e.target.closest&&e.target.closest('.esc-topic');if(card&&e.target.classList.contains('esc-details'))sync(card)},true);
function installBack(){var prev=window.appBack;window.appBack=function(){if(closeViewer())return true;var d=document.querySelector('.esc-topic details.esc-details[open]');if(d){var close=document.getElementById('glBackLib');if(close&&close.style.display!=='none'){close.click();return true}d.open=false;sync(d.closest('.esc-topic'));return true}return prev?prev():false};window.addEventListener('popstate',closeViewer)}
window.ESC25={item:item,deep:deep,row:row,installBack:installBack};
})();
