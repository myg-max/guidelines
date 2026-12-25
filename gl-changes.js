(function(){
'use strict';
var list=document.getElementById('list');if(!list)return;
var data=window.GL_CLINICAL_CHANGES||{};
var notes=window.GL_TOPIC_UPDATE_NOTES||{};
var kinds={added:'Added',changed:'Changed',removed:'Removed',replaced:'Replaced'};
var supported=/^(gtg|nice|cosrh|bashh|consent|sip)\|/;
var hosts=['www.nice.org.uk','www.rcog.org.uk','obgyn.onlinelibrary.wiley.com','cosrh.org','www.cosrh.org','www.bashh.org','www.who.int','www.resus.org.uk','www.gov.uk'];
function el(tag,text){var n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n}
function url(s){try{var u=new URL(s);if(u.protocol==='https:' && !u.username && !u.password && hosts.indexOf(u.hostname)>=0)return u.href}catch(e){}return ''}
function validSource(s){return !!(s&&s.label&&url(s.url))}
function link(s){var a=el('a',s.label);a.href=url(s.url);a.target='_blank';a.rel='noopener noreferrer';return a}
function iso(s){return typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)}
function valid(r){return r&&r.status==='approved'&&typeof r.reviewer==='string'&&r.reviewer.trim()&&iso(r.reviewedOn)&&iso(r.publishedOn)&&r.previousEdition&&r.currentEdition&&r.previousEdition!==r.currentEdition&&Array.isArray(r.sources)&&r.sources.length>=2&&r.sources.every(validSource)&&Array.isArray(r.rows)&&((r.rows.length===0&&r.noClinicalChanges===true)||(r.rows.length>0&&r.noClinicalChanges!==true&&r.rows.every(function(x){return x&&Object.prototype.hasOwnProperty.call(kinds,x.kind)&&x.title&&x.before&&x.after&&Array.isArray(x.sources)&&x.sources.length>=2&&x.sources.every(validSource)})))}
function sources(node,items){var p=el('p');p.className='gl-change-links';items.forEach(function(s,i){if(i)p.append(' · ');p.append(link(s))});node.append(p)}
function paint(out,r){out.textContent='';out.append(el('h4',r.currentEdition+' compared with '+r.previousEdition));out.append(el('p','Clinically reviewed '+r.reviewedOn+' by '+r.reviewer+'.'));sources(out,r.sources);if(!r.rows.length){out.append(el('p','No substantive recommendation changes were identified in this reviewed comparison.'));return}var ol=el('ol');r.rows.forEach(function(x){var li=el('li');li.append(el('strong',kinds[x.kind]+': '+x.title));[['Previous: ',x.before],['Current: ',x.after]].forEach(function(a){var p=el('p');p.append(el('b',a[0]),a[1]);li.append(p)});sources(li,x.sources);ol.append(li)});out.append(ol)}
function validNote(n){return !!(n&&n.title&&n.edition&&n.month&&Array.isArray(n.rows)&&n.rows.length&&n.rows.every(function(r){return r&&r.title&&r.now&&r.ref&&url(r.url)&&(r.before===undefined||typeof r.before==='string')}))}
function attachNote(card,n){
 var content=card.querySelector(':scope > details.sum > .sw');if(!content||!validNote(n))return;
 var ds=el('details');ds.className='gl-changes gl-topic-update';ds.lang='en';ds.dir='ltr';
 ds.append(el('summary','What changed'));
 var out=el('div');out.className='gl-change-body';out.append(el('h4',n.title),el('p',n.edition),el('p',n.month+' update roundup'));
 var ol=el('ol');n.rows.forEach(function(r){
  var li=el('li');li.append(el('strong',r.title));
  [['Before',r.before],['Now',r.now]].forEach(function(x){if(!x[1])return;var p=el('p');p.append(el('b',x[0]+': '),x[1]);li.append(p)});
  sources(li,[{label:r.ref+' · NICE',url:r.url}]);ol.append(li);
 });out.append(ol);ds.append(out);
 content.prepend(ds);
}
function attach(card){if(card.querySelector(':scope > .gl-changes, :scope > details.sum > .sw > .gl-topic-update'))return;var a=card.querySelector(':scope > a.r[id^="i-"], :scope > .fv-wrap > a.r[id^="i-"]');if(!a)return;var key;try{key=decodeURIComponent(a.id.slice(2))}catch(e){return}if(!supported.test(key))return;var releases=(Array.isArray(data[key])?data[key]:[]).filter(function(r){return valid(r)&&r.rows.length>0}).sort(function(a,b){return b.publishedOn.localeCompare(a.publishedOn)});if(!releases.length){if(Object.prototype.hasOwnProperty.call(notes,key))attachNote(card,notes[key]);return;}var ds=el('details');ds.className='gl-changes';var sum=el('summary',"What's new");ds.append(sum);ds.addEventListener('toggle',function(){if(!ds.open||ds.childElementCount>1)return;var wrap=el('div');wrap.className='gl-change-body';ds.append(wrap);var out=el('div');if(releases.length>1){var label=el('label','Compare editions: '),select=el('select');releases.forEach(function(r,i){var o=el('option',r.previousEdition+' → '+r.currentEdition);o.value=String(i);select.append(o)});select.addEventListener('change',function(){paint(out,releases[Number(select.value)])});label.append(select);wrap.append(label)}wrap.append(out);paint(out,releases[0])});card.append(ds)}
function scan(){list.querySelectorAll('.card').forEach(attach)}
scan();new MutationObserver(scan).observe(list,{childList:true});
})();
