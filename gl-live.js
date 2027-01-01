/* Live "Updated" stamp + a Refresh that really reloads.
   - The stamp is the newest of: the deploy stamp below, the data file's own date,
     and the latest commit date on GitHub (cached 6 hours). It is never in the future.
   - Refresh clears the caches and reloads the page from the network. */
(function(){
'use strict';
window.MYG_UPDATED='2026-12-30';           /* bumped with every deploy */
var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var CKEY='myg_upd_v1';
function fmt(d){return d.getDate()+' '+MON[d.getMonth()]+' '+d.getFullYear()}
function today(){var n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())}
function parseAny(s){
 if(!s)return null;
 var m=String(s).match(/(\d{1,2})\s+([A-Za-z]{3})[a-z]*\.?\s+(\d{4})/);
 if(m){var i=MON.indexOf(m[2].slice(0,1).toUpperCase()+m[2].slice(1,2).toLowerCase()+m[2].slice(2,3).toLowerCase());if(i<0)i=MON.map(function(x){return x.toLowerCase()}).indexOf(m[2].toLowerCase());if(i>=0)return new Date(+m[3],i,+m[1])}
 var k=String(s).match(/(\d{4})-(\d{2})-(\d{2})/);
 if(k)return new Date(+k[1],+k[2]-1,+k[3]);
 return null;
}
var best=null;
function take(d){if(!d)return;if(!best||d>best)best=d}
take(parseAny(window.MYG_UPDATED));
take(parseAny(window.DATA_DATE));
function stamp(){var t=today();return best&&best>t?t:(best||t)}
function label(){return 'Updated '+fmt(stamp())}

function paint(){
 var s=document.getElementById('sub');if(!s)return;
 var t=s.textContent||'';if(t.indexOf('Links checked')<0&&t.indexOf('Updated ')<0)return;
 var n=t.replace(/Links checked\s+\d{1,2}\s+[A-Za-z]{3,}\s+\d{4}/,label()).replace(/Updated\s+\d{1,2}\s+[A-Za-z]{3,}\s+\d{4}/,label());
 if(n!==t)s.textContent=n;
}
function apiStamp(cb,force){
 var c=null;
 try{c=JSON.parse(localStorage.getItem(CKEY)||'null')}catch(e){}
 if(!force&&c&&c.d&&(Date.now()-c.t)<21600000){cb(c.d);return}
 var x=new XMLHttpRequest();
 x.open('GET','https://api.github.com/repos/myg-max/guidelines/commits?per_page=1',true);
 x.timeout=6000;
 x.onload=function(){var d=null;try{var j=JSON.parse(x.responseText);d=j[0].commit.committer.date}catch(e){}
  if(d){try{localStorage.setItem(CKEY,JSON.stringify({d:d,t:Date.now()}))}catch(e){}}
  cb(d)};
 x.onerror=x.ontimeout=function(){cb(null)};
 try{x.send()}catch(e){cb(null)}
}

function veil(){
 try{var d=document.getElementById("mygVeil");if(d)return;d=document.createElement("div");d.id="mygVeil";
  d.style.cssText="position:fixed;inset:0;z-index:2147483647;background:#F1F5F9;color:#12355B;display:flex;align-items:center;justify-content:center;font:600 16px system-ui,-apple-system,sans-serif";
  d.textContent="Updating to the latest version...";document.body.appendChild(d)}catch(e){}
}
function hardReload(){
 var btn=document.getElementById('hvRefreshTop');
 if(btn){btn.style.opacity='.55'}
 veil();
 /* drop any service worker and stored caches so nothing can serve an old shell */
 try{if(navigator.serviceWorker&&navigator.serviceWorker.getRegistrations)navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){try{r.unregister()}catch(e){}})})}catch(e){}
 try{if(window.caches&&caches.keys)caches.keys().then(function(ks){ks.forEach(function(k){try{caches.delete(k)}catch(e){}})})}catch(e){}
 try{localStorage.removeItem(CKEY)}catch(e){}
 var u=location.pathname+'?r='+Date.now();
 /* fetch the page ourselves and rewrite the document: this lands on the current
    design even inside an app wrapper whose WebView would serve a cached copy */
 try{
  fetch(u,{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(html){
   if(!html||html.length<2000)throw 0;
   document.open();document.write(html);document.close();
  }).catch(function(){location.replace(u)});
 }catch(e){location.replace(u)}
}
function wire(){
 var ids=['hvRefreshTop','refreshFab','refresh'];
 for(var i=0;i<ids.length;i++){
  var b=document.getElementById(ids[i]);
  if(b&&!b.__live){b.__live=1;b.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();hardReload()},true)}
 }
}

function run(){
 apiStamp(function(d){take(parseAny(d));paint()});
 paint();wire();
 var s=document.getElementById('sub');
 if(s&&window.MutationObserver){
  var mo=new MutationObserver(function(){paint()});
  mo.observe(s,{childList:true,characterData:true,subtree:true});
 }
 if(window.MutationObserver){
  var mo2=new MutationObserver(function(){wire()});
  mo2.observe(document.body,{childList:true,subtree:true});
 }
 setInterval(function(){paint();wire()},1500);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
