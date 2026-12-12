/* Flow Charts library v1 - shared viewer for the 77 redrawn guideline flow diagrams.
   Surfaces: My Guidelines (guidelines), Algorithms & Flowcharts (algorithms),
   MRCOG Question Bank (part2), MRCOG Part 3 OSCE and Viva (part3).
   Favourites are stored per surface (localStorage key flowFav:<surface>). No gating here:
   whoever passed the app's own access gate sees the whole library. */
(function(){
"use strict";
var MAN=window.FLOW_MANIFEST||[];
if(!MAN.length)return;
var BASE='/guidelines/flow/release/';
function surface(){
 if(window.FLOW_SURFACE)return window.FLOW_SURFACE;
 var p=location.pathname;
 if(/21-algorithms-flowcharts/.test(p))return 'algorithms';
 if(/9-mrcog-question-bank/.test(p))return 'part2';
 if(/25-mrcog-part3/.test(p))return 'part3';
 return 'guidelines';
}
var SURF=surface();
var CATC={nice:'#005EB8',gtg:'#00703C',cosrh:'#7B1FA2',sip:'#E65100'};
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function bySlug(s){for(var i=0;i<MAN.length;i++)if(MAN[i].slug===s)return MAN[i];return null}
function favs(){try{var v=JSON.parse(localStorage.getItem('flowFav:'+SURF)||'[]');return Array.isArray(v)?v:[]}catch(e){return[]}}
function isFav(s){return favs().indexOf(s)>=0}
function setFavs(a){try{localStorage.setItem('flowFav:'+SURF,JSON.stringify(a))}catch(e){}}
function toggleFav(s){var a=favs(),i=a.indexOf(s);if(i>=0)a.splice(i,1);else a.push(s);setFavs(a);return isFav(s)}
function hay(e){return (e.title+' '+e.code+' '+e.guideline_title+' '+e.app_group+' '+e.keywords.join(' ')).toLowerCase()}
function matchAll(q){return /^\s*flow\s?charts?\s*$/i.test(q)}
function match(e,q){if(matchAll(q))return true;var h=hay(e);return q.toLowerCase().split(/\s+/).filter(Boolean).every(function(w){return h.indexOf(w)>=0})}

var CSS='#fcOv{position:fixed;inset:0;z-index:99999;background:#f4f6f8;display:flex;flex-direction:column;font-family:system-ui,-apple-system,sans-serif}'
+'#fcOv[hidden]{display:none}'
+'.fc-hd{display:flex;align-items:center;gap:8px;padding:10px 12px;background:#0B5394;color:#fff;flex:none}'
+'.fc-hd .fc-tt{flex:1;min-width:0;font-weight:700;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
+'.fc-hd button{flex:none;border:0;border-radius:8px;background:rgba(255,255,255,.16);color:#fff;font:700 14px/1 system-ui;padding:9px 12px;cursor:pointer;min-height:40px}'
+'.fc-hd button.fc-star.on{background:#FFC107;color:#4e3300}'
+'.fc-bd{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px}'
+'.fc-sr{width:100%;box-sizing:border-box;padding:11px 14px;font-size:15px;border:1px solid #c9d2da;border-radius:10px;margin:0 0 10px}'
+'.fc-meta{display:flex;align-items:center;justify-content:space-between;color:#5a6572;font-size:12.5px;margin:0 2px 10px}'
+'.fc-favf{border:1px solid #c9d2da;background:#fff;border-radius:999px;padding:5px 12px;font:600 12.5px system-ui;cursor:pointer;color:#5a6572}'
+'.fc-favf.on{background:#FFF3CD;border-color:#E0A800;color:#7A5B00}'
+'.fc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px}'
+'.fc-card{position:relative;background:#fff;border:1px solid #dde3e9;border-radius:12px;padding:10px;text-align:left;cursor:pointer;font-family:inherit}'
+'.fc-card .fc-thumb{width:100%;border-radius:8px;border:1px solid #edf0f3;background:#fafbfc;display:block}'
+'.fc-card .fc-t{font:700 13px/1.3 system-ui;color:#1c2733;margin:6px 0 2px}'
+'.fc-card .fc-c{display:inline-block;font:700 10.5px/1 system-ui;color:#fff;border-radius:6px;padding:3px 6px;margin-top:4px}'
+'.fc-card .fc-fst{position:absolute;top:6px;right:6px;border:0;background:rgba(255,255,255,.92);border-radius:999px;width:30px;height:30px;font-size:15px;cursor:pointer;color:#9aa4ae}'
+'.fc-card .fc-fst.on{color:#E0A800}'
+'.fc-none{color:#5a6572;font-size:14px;padding:24px 4px;text-align:center}'
+'.fc-dimgw{text-align:center;overflow:auto;background:#fff;border:1px solid #dde3e9;border-radius:12px;padding:6px}'
+'.fc-dimg{width:100%;height:auto;display:block;border-radius:8px;cursor:zoom-in}'
+'.fc-dimg.zoom{width:1200px;max-width:none;cursor:zoom-out}'
+'.fc-dt{font:700 17px/1.3 system-ui;color:#1c2733;margin:12px 2px 2px}'
+'.fc-ds{font:400 13.5px/1.4 system-ui;color:#5a6572;margin:2px 2px 8px}'
+'.fc-src{font-size:12.5px;color:#5a6572;margin:8px 2px}'
+'.fc-src a{color:#0B5394;font-weight:600}'
+'.fc-xrw{margin:12px 2px 4px;font:700 13px system-ui;color:#1c2733}'
+'.fc-xr{display:flex;flex-wrap:wrap;gap:8px;margin:4px 2px 18px}'
+'.fc-xr button{border:1px solid #0B5394;background:#fff;color:#0B5394;border-radius:999px;padding:8px 14px;font:600 13px system-ui;cursor:pointer;min-height:40px}'
+'.fc-embed-note{font-size:12px;color:#8a94a0;margin:14px 2px 0}'
+'#fcBridge{margin:8px 0;padding:10px 14px;background:#E8F0FE;border:2px solid #0B5394;border-radius:10px;font-size:14px;color:#0B5394}'
+'#fcBridge button{margin-left:8px;border:0;border-radius:8px;background:#0B5394;color:#fff;font:700 13px system-ui;padding:8px 14px;cursor:pointer;min-height:40px}'
+'.fc-tip{margin:0 0 10px;padding:12px 14px;background:#FFF7ED;border:2px solid #FB923C;border-radius:10px;font-size:14px;line-height:1.5;color:#7c2d12}'
+'.fc-tip button{display:block;margin:10px 0 0;border:0;border-radius:10px;background:#EA580C;color:#fff;font:700 14px system-ui;padding:10px 20px;cursor:pointer;min-height:44px}'
+'#tabs .tab[data-flowtab]{background:#7B1FA2!important;color:#fff!important}'
+'.fc-entry{display:block;width:100%;box-sizing:border-box;margin:10px 0;padding:13px 16px;border:0;border-radius:12px;background:#0B5394;color:#fff;font:700 15px system-ui;cursor:pointer;text-align:center;min-height:48px}';

function ensureCSS(){if(!document.getElementById('fc-css')){var st=document.createElement('style');st.id='fc-css';st.textContent=CSS;document.head.appendChild(st)}}

/* ---- one shared view; rendered either in the overlay or inline (My Guidelines tab) ---- */
function View(root,opts){
 this.root=root;this.opts=opts||{};this.stack=[];this.mode='list';this.slug=null;this.listScroll=0;this.favOnly=false;this.q='';
}
View.prototype.chip=function(e){var c=CATC[e.category]||'#455A64';return '<span class="fc-c" style="background:'+c+'">'+esc(e.code)+'</span>'};
View.prototype.render=function(){
 var self=this,bd=this.bd;
 if(this.mode==='list')this.renderList();else this.renderDetail(false);
};
View.prototype.renderList=function(){
 var self=this;
 this.mode='list';
 var items=MAN.filter(function(e){return match(e,self.q)});
 if(this.favOnly)items=items.filter(function(e){return isFav(e.slug)});
 var h='<input class="fc-sr" type="search" placeholder="Search flow charts..." value="'+esc(this.q)+'" aria-label="Search flow charts">'
 +'<div class="fc-meta"><span>'+items.length+' of '+MAN.length+' charts</span><button type="button" class="fc-favf'+(this.favOnly?' on':'')+'">★ Favourites</button></div>';
 if(!items.length)h+='<div class="fc-none">Nothing matches "'+esc(this.q)+'".</div>';
 else{h+='<div class="fc-grid">';items.forEach(function(e){
  h+='<div class="fc-card" data-fcopen="'+e.slug+'" role="button" tabindex="0">'
  +'<button type="button" class="fc-fst'+(isFav(e.slug)?' on':'')+'" data-fcfav="'+e.slug+'" aria-label="Favourite">★</button>'
  +'<img class="fc-thumb" loading="lazy" src="'+BASE+e.slug+'.png" alt="'+esc(e.title)+'">'
  +'<div class="fc-t">'+esc(e.title)+'</div>'+self.chip(e)+'</div>'});h+='</div>'}
 h+='<div class="fc-embed-note">Educational companions to the guidelines - always confirm details against the source guideline and local protocols.</div>';
 if(this.back)this.back.style.display='none';if(this.opts.inline&&this.hdTitle)this.hdTitle.style.display='none';this.bd.innerHTML=h;this.bd.scrollTop=this.listScroll;
 var q=this.bd.querySelector('.fc-sr');if(q)q.oninput=function(){self.q=q.value;var pos=q.selectionStart;self.renderList();var q2=self.bd.querySelector('.fc-sr');q2.focus();try{q2.setSelectionRange(pos,pos)}catch(e){}};
 var ff=this.bd.querySelector('.fc-favf');if(ff)ff.onclick=function(){self.favOnly=!self.favOnly;self.renderList()};
};
View.prototype.renderDetail=function(restoreScroll){
 var self=this,e=bySlug(this.slug);if(!e){this.renderList();return}
 this.mode='detail';
 var fav=isFav(e.slug);
 var src=e.source_urls&&e.source_urls[0];
 var h='<div class="fc-dimgw"><img class="fc-dimg" src="'+BASE+e.slug+'.png" alt="'+esc(e.title)+'" ></div>'
 +'<div class="fc-dt">'+esc(e.title)+' '+this.chip(e)+'</div>'
 +'<div class="fc-ds">'+esc(e.subtitle)+' · '+esc(e.guideline_title)+'</div>'
 +'<div class="fc-src">'+esc(e.source_line)+(src?' · <a href="'+esc(src)+'" target="_blank" rel="noopener">Open the source guideline</a>':'')+'</div>';
 if(e.cross_references&&e.cross_references.length){
  h+='<div class="fc-xrw">Related charts</div><div class="fc-xr">';
  e.cross_references.forEach(function(s){var x=bySlug(s);if(x)h+='<button type="button" data-fcopen="'+s+'">'+esc(x.title)+'</button>'});
  h+='</div>'}
 h+='<div class="fc-embed-note">Educational companion, not a replacement for the guideline or local clinical protocols.</div>';
 this.bd.innerHTML=h;
 var img=this.bd.querySelector('.fc-dimg');img.onclick=function(){img.classList.toggle('zoom')};
 if(this.back)this.back.style.display='';if(this.hdTitle)this.hdTitle.style.display='';if(restoreScroll!=null)this.bd.scrollTop=restoreScroll;else this.bd.scrollTop=0;
 this.hdTitle.textContent=e.title;this.star.style.display='';this.setStar(fav);
};
View.prototype.setStar=function(on){this.star.classList.toggle('on',!!on);this.star.textContent=on?'★':'☆'};
View.prototype.open=function(slug,fromXref){
 if(this.mode==='detail'&&fromXref)this.stack.push({slug:this.slug,scroll:this.bd.scrollTop});
 else if(this.mode==='list'){this.listScroll=this.bd.scrollTop;this.stack=[]}
 this.slug=slug;this.renderDetail(false);
 this.back.textContent='‹ Back';
};
View.prototype.goBack=function(){
 if(this.mode==='detail'){
  var p=this.stack.pop();
  if(p){this.slug=p.slug;this.renderDetail(p.scroll);return true}
  if(this.entered==='list'){this.renderList();this.hdTitle.textContent='Flow Charts';this.star.style.display='none';return true}
  return false;
 }
 return false;
};
View.prototype.attach=function(hd,bd,back,star,titleEl){
 this.hd=hd;this.bd=bd;this.back=back;this.star=star;this.hdTitle=titleEl;
 var self=this;
 star.onclick=function(){var on=toggleFav(self.slug);self.setStar(on)};
 back.onclick=function(){if(!self.goBack()&&self.opts.onClose)self.opts.onClose()};
 bd.addEventListener('click',function(ev){
  var f=ev.target.closest('[data-fcfav]');if(f){ev.stopPropagation();var on=toggleFav(f.getAttribute('data-fcfav'));f.classList.toggle('on',on);return}
  var o=ev.target.closest('[data-fcopen]');if(o){self.open(o.getAttribute('data-fcopen'),self.mode==='detail')}
 });
 bd.addEventListener('keydown',function(ev){if(ev.key==='Enter'){var o=ev.target.closest('[data-fcopen]');if(o)self.open(o.getAttribute('data-fcopen'),self.mode==='detail')}});
};

/* ---- overlay (all surfaces) ---- */
var ov=null,ovView=null;
function buildOv(){
 ensureCSS();
 ov=document.createElement('div');ov.id='fcOv';ov.hidden=true;
 ov.innerHTML='<div class="fc-hd"><button type="button" class="fc-bk">‹ Back</button><div class="fc-tt">Flow Charts</div><button type="button" class="fc-star" style="display:none" aria-label="Favourite">☆</button><button type="button" class="fc-x" aria-label="Close">✕</button></div><div class="fc-bd"></div>';
 document.body.appendChild(ov);
 var hd=ov.querySelector('.fc-hd');
 ovView=new View(ov.querySelector('.fc-bd'),{onClose:close});
 ovView.attach(hd,ov.querySelector('.fc-bd'),hd.querySelector('.fc-bk'),hd.querySelector('.fc-star'),hd.querySelector('.fc-tt'));
 hd.querySelector('.fc-x').onclick=close;
}
function open(slug){
 if(!ov)buildOv();
 ov.hidden=false;document.body.style.overflow='hidden';
 if(slug&&bySlug(slug)){ovView.entered='direct';ovView.stack=[];ovView.slug=slug;ovView.renderDetail(false)}
 else{ovView.entered='list';ovView.stack=[];ovView.renderList();ov.querySelector('.fc-tt').textContent='Flow Charts';ovView.star.style.display='none'}
}
function close(){if(ov){ov.hidden=true;document.body.style.overflow=''}}
function isOpen(){return ov&&!ov.hidden}

/* delegated thumbnails embedded in guideline cards (My Guidelines) */
document.addEventListener('click',function(ev){
 var a=ev.target.closest('[data-flow]');if(!a)return;
 ev.preventDefault();open(a.getAttribute('data-flow'));
});

/* ---- My Guidelines: Flow Charts tab + search bridge ---- */
function mgInit(){
 var tabs=document.getElementById('tabs'),list=document.getElementById('list');
 if(!tabs||!list)return;
 ensureCSS();
 var panel=document.createElement('div');panel.id='fcPanel';panel.hidden=true;
 list.parentNode.insertBefore(panel,list.nextSibling);
 var pv=new View(panel,{inline:true});
 var built=false;
 function ensurePanel(){if(built)return;built=true;
  panel.innerHTML='<div class="fc-bd" style="padding:12px 0"></div>';
  var bd=panel.querySelector('.fc-bd');
  var hd=document.createElement('div');hd.style.display='none';
  hd.innerHTML='<div class="fc-tt">Flow Charts</div><button type="button" class="fc-bk">‹ Back</button><button type="button" class="fc-star" style="display:none">☆</button>';
  panel.insertBefore(hd,panel.firstChild);hd.hidden=false;
  var bk=hd.querySelector('.fc-bk');bk.style.cssText='margin:0 8px 8px 0;border:1px solid #0B5394;background:#fff;color:#0B5394;border-radius:8px;font:700 13px system-ui;padding:8px 14px;cursor:pointer;min-height:40px';
  var st=hd.querySelector('.fc-star');st.style.cssText='display:none;border:1px solid #c9d2da;background:#fff;border-radius:8px;font-size:16px;padding:8px 12px;cursor:pointer;min-height:40px;color:#9aa4ae';
  var tt=hd.querySelector('.fc-tt');tt.style.cssText='font:700 16px system-ui;color:#1c2733;margin:0 0 8px';
  pv.attach(hd,bd,bk,st,tt);
  pv.entered='list';pv.renderList();
  hd.style.display='block';
 }
 var btn=null;
 function activate(){ensurePanel();
  document.querySelectorAll('#tabs .tab').forEach(function(b){b.classList.remove('on')});
  btn.classList.add('on');list.hidden=true;panel.hidden=false;window.scrollTo(0,0)}
 function deactivate(){if(btn)btn.classList.remove('on');panel.hidden=true;list.hidden=false}
 function ensureTab(){
  if(btn&&btn.isConnected)return;
  btn=document.createElement('button');btn.className='tab k-flow';btn.setAttribute('data-flowtab','1');
  btn.innerHTML='Flow Charts<small>'+MAN.length+'</small>';
  btn.onclick=function(){var q=document.getElementById('q');if(q)q.value='';activate()};
  tabs.appendChild(btn);
 }
 ensureTab();
 new MutationObserver(ensureTab).observe(tabs,{childList:true});
 tabs.addEventListener('click',function(ev){var t=ev.target.closest('.tab');if(t&&t!==btn)deactivate()});
 var q=document.getElementById('q');
 if(q)q.addEventListener('input',function(){
  deactivate();
  var br=document.getElementById('fcBridge');
  if(matchAll(q.value)){if(!br){br=document.createElement('div');br.id='fcBridge';
   br.innerHTML='<b>'+MAN.length+' flow charts</b> match this search.<button type="button">Open the Flow Charts tab</button>';
   br.querySelector('button').onclick=function(){q.value='';q.dispatchEvent(new Event('input'));activate()};
   list.parentNode.insertBefore(br,list)}}
  else if(br)br.remove();
 });
 /* Android in-app back closes the overlay first */
 var old=window.appBack;
 window.appBack=function(){if(isOpen()){close();return true}return old?old():false};
}

/* ---- entry points on the other three surfaces ---- */
function entryInit(){
 ensureCSS();
 if(SURF==='part2'){
  var tabs=document.querySelector('.tabs');
  if(tabs){var b=document.createElement('button');b.type='button';b.id='fcTabBtn';b.textContent='Flow Charts — 77 guideline diagrams';
   b.addEventListener('click',function(ev){ev.stopPropagation();open()});tabs.appendChild(b)}
 }else if(SURF==='part3'){
  var ref=document.getElementById('tab-stations');
  if(ref&&ref.parentElement){var b2=document.createElement('button');b2.type='button';b2.className='tab-btn';b2.id='fcTabBtn';
   b2.setAttribute('aria-selected','false');
   b2.innerHTML='Flow Charts<span class="t-sub">77 guideline diagrams</span>';
   b2.addEventListener('click',function(ev){ev.stopPropagation();ev.preventDefault();open()},true);
   ref.parentElement.appendChild(b2)}
 }else if(SURF==='algorithms'){
  var root=document.getElementById('alroot');
  if(root&&root.parentElement){var b3=document.createElement('button');b3.type='button';b3.className='fc-entry';b3.id='fcTabBtn';
   b3.textContent='Flow Charts — 77 redrawn guideline diagrams';
   b3.onclick=function(){open()};root.parentElement.insertBefore(b3,root)}
 }
}
function tipInit(){
 if(SURF==='guidelines')return;/* My Guidelines announces via its What-is-new banner (tips-news.js) */
 var txt=window.FLOW_TIP_TEXT;if(!txt)return;
 var key='flowTip:'+SURF,id='flow-rollout-1';
 try{if(localStorage.getItem(key)===id)return}catch(e){}
 ensureCSS();
 var d=document.createElement('div');d.className='fc-tip';d.dir='auto';
 d.textContent=txt;
 var ok=document.createElement('button');ok.type='button';ok.textContent='Got it';
 ok.onclick=function(){try{localStorage.setItem(key,id)}catch(e){}d.remove()};
 d.appendChild(ok);
 document.body.insertBefore(d,document.body.firstChild);
 window.scrollTo(0,0);
}
function init(){
 if(SURF==='guidelines'){mgInit();entryInitNoop()}
 else entryInit();
 tipInit();
}
function entryInitNoop(){}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.FlowCharts={open:open,close:close,isOpen:isOpen};
})();
