/* Keeps the tips bulb at the top of the page, beside the refresh button,
   instead of inside the scrolling tabs strip where it disappears on a phone. */
(function(){
"use strict";
function css(){
 if(document.getElementById('tnTopCss'))return;
 var s=document.createElement('style');s.id='tnTopCss';
 s.textContent='#tnbox.tn-top{position:absolute;top:6px;right:80px;margin:0;padding:0;display:flex;align-items:center;z-index:61}'+
 '#tnbox.tn-top .tnbtn.tn-bulb{width:26px;height:26px;min-height:0;padding:0;border:0;border-radius:50%;background:transparent;box-shadow:none;display:flex;align-items:center;justify-content:center}';
 document.head.appendChild(s);
}
function place(){
 var box=document.getElementById('tnbox');
 var header=document.querySelector('header');
 if(!box||!header)return;
 if(box.parentNode!==header)header.appendChild(box);
 if(!box.classList.contains('tn-top'))box.classList.add('tn-top');
}
function start(){
 css();place();
 try{new MutationObserver(place).observe(document.body,{childList:true,subtree:true})}catch(e){}
 setInterval(place,1500);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
