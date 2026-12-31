/* Marks on the Green-top cards that RCOG reissued in 2026.
   The mark sits UNDER the guideline label, in the same column, always in that
   place. The title sits beside them and wraps as needed. The list is kept here
   so every device shows the same marks; entries set by other tools are left
   alone. */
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

/* Label and mark share one narrow column: the label on top, the mark directly
   under it. The title is the second column, so a long title can never push the
   mark onto a line of its own. */
var CSS='a.r.updnw{display:grid;grid-template-columns:auto 1fr;column-gap:8px;align-items:start}'+
 'a.r.updnw>.updstack{grid-column:1;grid-row:1;display:flex;flex-direction:column;align-items:flex-start;gap:4px;min-width:0}'+
 'a.r.updnw>.updstack>.b{margin:0!important;white-space:nowrap}'+
 'a.r.updnw>.updstack>.nw{margin:0!important;align-self:flex-start}'+
 'a.r.updnw>span:last-child{grid-column:2;grid-row:1;min-width:0}';
function css(){
 if(document.getElementById('updCss'))return;
 var s=document.createElement('style');s.id='updCss';s.textContent=CSS;document.head.appendChild(s);
}
function mark(root){
 var scope=root&&root.querySelectorAll?root:document;
 var marks=scope.querySelectorAll('a.r > .nw');
 for(var i=0;i<marks.length;i++){
  var a=marks[i].parentNode, m=marks[i];
  if(!a||!a.classList)continue;
  if(!a.classList.contains('updnw'))a.classList.add('updnw');
  var b=a.querySelector(':scope > .b');
  if(!b)continue;
  var stack=a.querySelector(':scope > .updstack');
  if(!stack){
   stack=document.createElement('span');
   stack.className='updstack';
   a.insertBefore(stack,b);
   stack.appendChild(b);
  }
  if(m.parentNode!==stack)stack.appendChild(m);
 }
}
function start(){
 css();mark(document);
 var list=document.getElementById('list');
 if(list&&window.MutationObserver)new MutationObserver(function(){mark(list)}).observe(list,{childList:true,subtree:true});
 [800,2500,6000].forEach(function(t){setTimeout(function(){mark(document)},t)});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
