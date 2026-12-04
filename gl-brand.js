/* Shared brand bits for every app: small copyright line + More Tools link (apps that already have a More Tools button are left alone). */
(function(){
if(window.__glBrand)return;window.__glBrand=1;
var p=location.pathname,isIndex=/\/guidelines\/?$/.test(p)||/\/guidelines\/index\.html$/.test(p);
function go(){
 if(!document.body)return;
 if(!document.getElementById('glCopy')){
  var f=document.createElement('div');f.id='glCopy';
  f.style.cssText='text-align:center;font-size:11px;line-height:1.4;color:inherit;opacity:.55;padding:14px 10px 18px;margin:0;font-family:inherit';
  f.textContent='\u00A9 2026 Dr Mostafa ElGendy, MRCOG. All rights reserved.';
  document.body.appendChild(f)}
 if(!isIndex&&!document.getElementById('glMore')){
  var has=false,els=document.body.querySelectorAll('a,button');
  for(var i=0;i<els.length;i++){if(/More Tools/i.test(els[i].textContent||'')){has=true;break}}
  if(!has){
   var a=document.createElement('a');a.id='glMore';a.href='/guidelines/#tools';
   a.textContent='\uD83E\uDDF0 More Tools by Dr. Mostafa ElGendy';
   a.style.cssText='display:block;box-sizing:border-box;max-width:560px;margin:8px auto;padding:10px 14px;border-radius:10px;background:#0e7490;color:#fff;font:700 14px/1.3 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;text-align:center;text-decoration:none;box-shadow:0 2px 6px rgba(14,116,144,.3)';
   document.body.insertBefore(a,document.body.firstChild)}}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
