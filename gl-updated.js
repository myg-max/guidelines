/* Marks on the Green-top cards that RCOG reissued in 2026.
   The mark sits under the guideline label. The list is kept here so every
   device shows the same marks; entries set by other tools are left alone. */
(function(){
'use strict';
var SRC='app-updated';
var LIST=[
 {k:'gtg|GTG 57', t:'updated'},
 {k:'gtg|GTG 5', t:'updated'},
 {k:'gtg|GTG 27a', t:'updated'},
 {k:'gtg|GTG 31', t:'updated'},
 {k:'gtg|GTG 42', t:'updated'},
 {k:'gtg|GTG 37a', t:'updated'},
 {k:'gtg|GTG 77', t:'new'}
];
try{
 var al=[];
 try{al=JSON.parse(localStorage.getItem('gl_alerts')||'[]')}catch(e){al=[]}
 if(!Array.isArray(al))al=[];
 var keep=al.filter(function(x){return x&&x.src!==SRC});
 LIST.forEach(function(x){
  if(!keep.some(function(y){return y&&y.src===SRC&&y.key===x.k}))keep.push({key:x.k,t:x.t,src:SRC});
 });
 localStorage.setItem('gl_alerts',JSON.stringify(keep));
}catch(e){}

var CSS='a.r.updnw{display:grid;grid-template-columns:auto 1fr;column-gap:8px;align-items:start}'+
 'a.r.updnw>.b{grid-column:1;grid-row:1}'+
 'a.r.updnw>.nw{grid-column:1;grid-row:2;justify-self:start;margin-top:2px}'+
 'a.r.updnw>span:last-child{grid-column:2;grid-row:1/span 2;min-width:0}';
function css(){
 if(document.getElementById('updCss'))return;
 var s=document.createElement('style');s.id='updCss';s.textContent=CSS;document.head.appendChild(s);
}
function mark(root){
 var scope=root&&root.querySelectorAll?root:document;
 var marks=scope.querySelectorAll('a.r > .nw');
 for(var i=0;i<marks.length;i++){
  var a=marks[i].parentNode;
  if(a&&a.classList&&!a.classList.contains('updnw'))a.classList.add('updnw');
 }
}
function start(){
 css();mark(document);
 var list=document.getElementById('list');
 if(list&&window.MutationObserver)new MutationObserver(function(){mark(list)}).observe(list,{childList:true,subtree:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
