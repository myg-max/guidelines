/* The tips bulb moves up into the program header, immediately left of the red
   Refresh button. Only its place changes: the button itself, its click handler
   and the app's own "new tip" state (the is-off class on #tnbox) are untouched. */
(function(){
'use strict';
var CSS='#tnbox.tn-head{margin:0;padding:0;flex:none;display:flex;align-items:center;justify-content:center;height:22px;align-self:center;border:0;background:none;box-shadow:none}'+
 '#tnbox.tn-head .tnbtn.tn-bulb{width:22px;height:22px;min-height:0;padding:0;border-radius:50%;border:1px solid rgba(255,255,255,.5);background:rgba(255,255,255,.16);display:flex;align-items:center;justify-content:center;font-size:12px;line-height:1;box-shadow:none;text-shadow:none}'+
 '#tnbox.tn-head.is-off .tnbtn.tn-bulb{color:rgba(255,255,255,.34);animation:none}'+
 '#tnbox.tn-head:not(.is-off) .tnbtn.tn-bulb{color:#FFC43D;animation:tnPulse 2.2s ease-in-out infinite;box-shadow:0 0 0 2px rgba(255,196,61,.45)}'+
 '#tnbox.tn-head .tnpn{top:28px;right:0;left:auto}';
function css(){
 if(document.getElementById('tnHeadCss'))return;
 var s=document.createElement('style');s.id='tnHeadCss';s.textContent=CSS;(document.head||document.documentElement).appendChild(s);
}
function place(box,target){
 if(!box||!target||!target.parentNode)return false;
 if(box.parentNode===target.parentNode&&box.nextElementSibling===target)return true;
 target.parentNode.insertBefore(box,target);
 box.classList.add('tn-head');
 return true;
}
function move(){
 var box=document.getElementById('tnbox');
 if(!box)return;
 /* the shell header, on programs that use it */
 if(place(box,document.getElementById('msRf')))return;
 /* the Guidelines header: the red refresh in the top-right cluster */
 place(box,document.getElementById('hvRefreshTop'));
}
function tick(){try{css();move()}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tick);else tick();
setInterval(tick,800);
})();
