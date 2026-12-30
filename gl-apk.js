/* Install app -> direct Android APK download.
   Relabels the Install app button and makes one tap download the APK hosted
   beside this page, so it installs from the browser with no instructions page. */
(function(){
'use strict';
var APK='MyGuidelines.apk', LABEL='Android install';
function download(){
 var a=document.createElement('a');
 a.href=APK;a.download='MyGuidelines.apk';a.rel='noopener';
 a.style.display='none';
 document.body.appendChild(a);
 try{a.click()}catch(e){location.href=APK}
 setTimeout(function(){if(a.parentNode)a.parentNode.removeChild(a)},4000);
}
function isInstall(b){
 if(!b||b.tagName!=='BUTTON')return false;
 if(b.classList&&b.classList.contains('myg-install-action'))return true;
 var t=(b.textContent||'').trim().toLowerCase();
 return t==='install app'||t==='android install';
}
function relabel(){
 var bs=document.querySelectorAll('button');
 for(var i=0;i<bs.length;i++){
  var b=bs[i];
  if(b.__apkLabel)continue;
  var t=(b.textContent||'').trim();
  if(t==='Install app'||t==='Android install'){
   b.__apkLabel=1;
   if(t!=='Android install')b.textContent=LABEL;
   b.setAttribute('aria-label','Download the Android app');
   b.title='Download the Android app';
  }
 }
}
document.addEventListener('click',function(e){
 var n=e.target;
 while(n&&n!==document.body){
  if(isInstall(n)){e.preventDefault();e.stopPropagation();download();return}
  n=n.parentNode;
 }
},true);
function run(){relabel()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
if(window.MutationObserver){var mo=new MutationObserver(function(){relabel()});mo.observe(document.body,{childList:true,subtree:true})}
setInterval(relabel,1500);
})();
