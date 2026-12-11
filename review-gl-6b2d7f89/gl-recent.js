(function(){
'use strict';
var list=document.getElementById('list');if(!list||document.getElementById('gl-recent'))return;
var KEY='gl_recent_guidelines_v1', LIMIT=10, entries=[];
function el(t,s){var n=document.createElement(t);if(s)n.textContent=s;return n}
function safeUrl(value){try{var u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch(e){return ''}}
function catalogue(){var items=Object.create(null);if(typeof TABS==='undefined'||typeof flat!=='function')return items;TABS.forEach(function(tab){flat(tab[0]).forEach(function(i){var url=safeUrl(i.u);if(url&&i.key&&i.t)items[i.key]={url:url,title:i.t,code:i.b}})});return items}
function read(){try{var a=JSON.parse(localStorage.getItem(KEY)||'[]');if(Array.isArray(a))return a.filter(function(k,i){return typeof k==='string'&&k.length<=512&&a.indexOf(k)===i}).slice(0,LIMIT)}catch(e){}return entries}
function write(){try{localStorage.setItem(KEY,JSON.stringify(entries));return true}catch(e){return false}}
var panel=el('details');panel.id='gl-recent';var summary=el('summary','Recently opened');panel.append(summary);var wrap=el('div');wrap.className='gl-recent-body';panel.append(wrap);list.before(panel);
function paint(){var current=catalogue(),keys=entries.filter(function(k){return current[k]});summary.textContent='Recently opened'+(keys.length?' ('+keys.length+')':'');if(!panel.open)return;wrap.replaceChildren();if(!keys.length){wrap.append(el('p','Open a guideline or its Key points to see it here.'));return}var ul=el('ul');keys.forEach(function(k){var c=current[k],li=el('li'),a=el('a',c.code+' · '+c.title);a.href=c.url;a.addEventListener('click',function(){remember(k)});a.addEventListener('auxclick',function(e){if(e.button===1)remember(k)});li.append(a);ul.append(li)});wrap.append(ul);var clear=el('button','Clear recent history');clear.type='button';clear.addEventListener('click',function(){entries=[];var saved=write();paint();summary.focus();if(!saved)wrap.append(el('p','Cleared for this session only. Browser storage is unavailable.'))});wrap.append(clear,el('p','Saved on this device only.'))}
function remember(k){if(!Object.prototype.hasOwnProperty.call(catalogue(),k))return;entries=[k].concat(entries.filter(function(v){return v!==k})).slice(0,LIMIT);write();if(panel.open){summary.textContent='Recently opened ('+entries.length+')'}else paint()}
function record(e){if(e.type==='auxclick'&&e.button!==1)return;var target=e.target.closest&&e.target.closest('a.r[id^="i-"],details.sum > summary');if(!target)return;var a=target;if(target.tagName==='SUMMARY'){if(e.type!=='click'||target.parentElement.open)return;var card=target.closest('.card');a=card&&card.querySelector('a.r[id^="i-"]')}if(!a)return;try{remember(decodeURIComponent(a.id.slice(2)));paint()}catch(x){}}
list.addEventListener('click',record,true);list.addEventListener('auxclick',record,true);panel.addEventListener('toggle',paint);
window.addEventListener('storage',function(e){if(e.key===KEY||e.key===null){entries=read();paint()}});
window.addEventListener('pageshow',function(){entries=read();paint()});document.addEventListener('visibilitychange',function(){if(!document.hidden){entries=read();paint()}});
entries=read();paint();
})();
