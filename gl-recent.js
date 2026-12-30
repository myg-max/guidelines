/* Recently opened v3: one clean line per item (code + title, no repeats), each code chip
   coloured by its guideline type, and a tap opens the topic inside the app. */
(function(){
'use strict';
var list=document.getElementById('list');if(!list||document.getElementById('gl-recent'))return;
var KEY='gl_recent_guidelines_v1', LIMIT=10, entries=[];
function el(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
function norm(s){return String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
function safeUrl(v){try{var u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch(e){return ''}}
function catalogue(){
 var items=Object.create(null);
 if(typeof TABS==='undefined'||typeof flat!=='function')return items;
 TABS.forEach(function(tab){try{flat(tab[0]).forEach(function(i){if(i&&i.key&&i.t)items[i.key]={url:safeUrl(i.u),title:String(i.t),code:i.b?String(i.b):''}})}catch(e){}});
 return items;
}
function read(){try{var a=JSON.parse(localStorage.getItem(KEY)||'[]');if(Array.isArray(a))return a.filter(function(k,i){return typeof k==='string'&&k.length<=512&&a.indexOf(k)===i}).slice(0,LIMIT)}catch(e){}return entries}
function write(){try{localStorage.setItem(KEY,JSON.stringify(entries));return true}catch(e){return false}}

/* one clean label: the code chip only when it says something the title does not */
var TABSHORT={gtg:'GTG',nice:'NICE',cosrh:'CoSRH',bashh:'BASHH',consent:'Consent',tog:'TOG',sip:'SIPs',pil:'Leaflet',hys:'Hys',lap:'Lap',esc:'ESC'};
function label(c,k){
 var code=(c.code||'').replace(/\s+/g,' ').trim(), title=(c.title||'').replace(/\s+/g,' ').trim();
 var tab=String(k||'').split('|')[0], fallback=TABSHORT[tab]||'';
 if(!code)return {code:fallback,title:title};
 var nc=norm(code), nt=norm(title);
 if(!nc||nc===nt||nt.indexOf(nc)===0||nc.indexOf(nt)===0)return {code:fallback,title:title};
 return {code:code,title:title};
}



var panel=el('details');panel.id='gl-recent';
var summary=el('summary','Recently opened');panel.append(summary);
var wrap=el('div');wrap.className='gl-recent-body';panel.append(wrap);
list.before(panel);

function closeHomePanel(){
 var p=document.getElementById('hvRecentPanel');
 if(p&&p.classList.contains('open')){
  var b=document.querySelectorAll('#hvRowA .hv-b');
  for(var i=0;i<b.length;i++){if((b[i].textContent||'').trim()==='Recently opened'){b[i].click();break}}
 }
 if(panel.open)panel.open=false;
}
function openInside(k){
 var a=null;
 if(typeof window.xjump==='function'){try{window.xjump(k)}catch(e){}}
 a=document.getElementById('i-'+encodeURIComponent(k));
 if(!a){
  /* not rendered yet: retry once after the app re-renders */
  setTimeout(function(){
   var b=document.getElementById('i-'+encodeURIComponent(k));
   if(b){b.scrollIntoView({block:'center'});var c=b.closest('.card')||b;c.classList.add('flash');setTimeout(function(){c.classList.remove('flash')},2300);expand(b)}
  },160);
 }else{expand(a)}
 closeHomePanel();
}
function expand(a){
 var card=a.closest('.card')||a, d=card.querySelector('details.sum');
 if(d&&!d.open)d.open=true;
}
function paint(){
 var current=catalogue(),keys=entries.filter(function(k){return current[k]});
 summary.textContent='Recently opened'+(keys.length?' ('+keys.length+')':'');
 if(!panel.open)return;
 wrap.replaceChildren();
 if(!keys.length){wrap.append(el('p','rc-empty','Open a guideline or its Key points to see it here.'));return}
 var box=el('div','rc-list');
 keys.forEach(function(k){
  var c=current[k],L=label(c,k);
  var tab=String(k||'').split('|')[0].toLowerCase();
  var row=el('a','rc-row'+(tab?' rc-'+tab.replace(/[^a-z0-9]/g,''):''));row.href='#';row.setAttribute('data-k',k);
  if(L.code)row.append(el('span','rc-code',L.code));
  row.append(el('span','rc-t',L.title));
  row.append(el('span','rc-x','\u203A'));
  row.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();remember(k);openInside(k);paint()});
  box.append(row);
 });
 wrap.append(box);
 var bar=el('div','rc-bar');
 var clear=el('button','rc-clear','Clear');clear.type='button';
 clear.addEventListener('click',function(){
  entries=[];var saved=write();paint();
  if(!saved)wrap.append(el('p','rc-empty','Cleared for this session only.'));
 });
 bar.append(clear,el('span','rc-note','Saved on this device'));
 wrap.append(bar);
}
function remember(k){if(!Object.prototype.hasOwnProperty.call(catalogue(),k))return;entries=[k].concat(entries.filter(function(v){return v!==k})).slice(0,LIMIT);write();if(panel.open){summary.textContent='Recently opened ('+entries.length+')'}else paint()}
function record(e){if(e.type==='auxclick'&&e.button!==1)return;var target=e.target.closest&&e.target.closest('a.r[id^="i-"],details.sum > summary');if(!target)return;var a=target;if(target.tagName==='SUMMARY'){if(e.type!=='click'||target.parentElement.open)return;var card=target.closest('.card');a=card&&card.querySelector('a.r[id^="i-"]')}if(!a)return;try{remember(decodeURIComponent(a.id.slice(2)));paint()}catch(x){}}
list.addEventListener('click',record,true);list.addEventListener('auxclick',record,true);
panel.addEventListener('toggle',paint);
window.addEventListener('storage',function(e){if(e.key===KEY||e.key===null){entries=read();paint()}});
window.addEventListener('pageshow',function(){entries=read();paint()});
document.addEventListener('visibilitychange',function(){if(!document.hidden){entries=read();paint()}});
entries=read();paint();
})();
