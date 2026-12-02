var REFRESH_URL="https://raw.githubusercontent.com/myg-max/guidelines-data/main/data.json";
var D=window.DATA,DATE=window.DATA_DATE;
try{var sv=JSON.parse(localStorage.getItem("gl_data")||"null");if(sv&&sv.data&&sv.data.gtg){D=sv.data;DATE=sv.date||DATE;}}catch(e){}
var TABS=[["gtg","Green-top"],["nice","NICE"],["tog","TOG"],["sip","SIPs"],["pil","Leaflets"]];
var tab=localStorage.getItem("gl_tab")||"gtg";
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function flat(k){
 var a=[];
 if(k=="gtg"||k=="nice"){D[k].forEach(function(g){g.items.forEach(function(i){a.push({k:k,g:g.label,b:(k=="gtg"?"GTG "+i.num:i.num),t:i.title,s:i.archived?"Archived":"",u:i.url})})})}
 else if(k=="tog"){D.tog.forEach(function(i){a.push({k:k,g:"",b:i.year,t:i.title,s:"TOG · Wiley (full text may need a subscription)",u:i.url})})}
 else if(k=="sip"){D.sip.forEach(function(i){a.push({k:k,g:"",b:"SIP "+i.num,t:i.title,s:i.year||"",u:i.url})})}
 else{D.pil.forEach(function(i){a.push({k:k,g:"",b:"PIL",t:i.title,s:"Patient leaflet · RCOG",u:i.url})})}
 return a}
function match(i,q){var h=(i.b+" "+i.t).toLowerCase();return q.split(/\s+/).every(function(w){return h.indexOf(w)>=0})}
function row(i){return '<a class="r k-'+i.k+'" href="'+esc(i.u)+'"><span class="b">'+esc(i.b)+'</span><span><div class="t">'+esc(i.t)+'</div>'+(i.s?'<div class="s">'+esc(i.s)+'</div>':'')+'</span></a>'}
function render(){
 var q=document.getElementById("q").value.trim().toLowerCase(),out="",tot=0,counts={};
 TABS.forEach(function(t){var a=flat(t[0]);counts[t[0]]=q?a.filter(function(i){return match(i,q)}).length:a.length});
 var th="";TABS.forEach(function(t){th+='<button class="tab k-'+t[0]+(!q&&tab==t[0]?" on":"")+'" data-t="'+t[0]+'">'+t[1]+'<small>'+counts[t[0]]+'</small></button>'});
 document.getElementById("tabs").innerHTML=th;
 var keys=q?TABS.map(function(t){return t[0]}):[tab];
 keys.forEach(function(k){
  var a=flat(k);if(q)a=a.filter(function(i){return match(i,q)});if(!a.length)return;
  if(q)out+='<h3 class="k-'+k+'">'+TABS.filter(function(t){return t[0]==k})[0][1]+'</h3>';
  var last=null;a.forEach(function(i){tot++;if(i.g&&i.g!==last){out+=(q?'<h2>':'<h3 class="k-'+k+'">')+esc(i.g)+(q?'</h2>':'</h3>');last=i.g}out+=row(i)})});
 if(!tot)out='<div class="none">Nothing matches "'+esc(q)+'".</div>';
 document.getElementById("list").innerHTML=out;
 document.getElementById("sub").textContent=(q?tot+" matches · ":"")+"Links checked "+DATE+(window.Android?" · works offline":"");
 document.querySelectorAll(".tab").forEach(function(b){b.onclick=function(){document.getElementById("q").value="";tab=b.getAttribute("data-t");localStorage.setItem("gl_tab",tab);render();window.scrollTo(0,0)}})}
document.getElementById("q").oninput=render;
window.appBack=function(){var q=document.getElementById("q");if(q.value){q.value="";render();return true}return false};
var rb=document.getElementById("refresh"),rm=document.getElementById("rmsg");
if(!REFRESH_URL||!window.Android){document.getElementById("refreshrow").style.display="none"}
rb.onclick=function(){rm.textContent="Checking...";Android.fetch(REFRESH_URL)};
window.onFetched=function(txt,err){
 if(err){rm.textContent="No connection. Using the saved list.";return}
 try{var j=JSON.parse(txt);if(!j.data||!j.data.gtg)throw 1;D=j.data;DATE=j.date||DATE;localStorage.setItem("gl_data",JSON.stringify(j));rm.textContent="Updated.";render()}catch(e){rm.textContent="Update file not valid. Using the saved list."}};
render();
if(!window.Android&&window.fetch){fetch(REFRESH_URL,{cache:"no-cache"}).then(function(r){return r.json()}).then(function(j){if(j&&j.data&&j.data.gtg){D=j.data;DATE=j.date||DATE;try{localStorage.setItem("gl_data",JSON.stringify(j))}catch(e){}render()}}).catch(function(){})}
