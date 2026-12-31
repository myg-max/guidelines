/* The tips bulb moves up into the program header, immediately left of the red
   Refresh button. Only its place changes: the button itself, its click handler
   and the app's own "new tip" state (the is-off class on #tnbox) are untouched. */
(function(){
'use strict';
var CSS='#mygShell #tnbox.tn-instrip{margin:0;padding:0;flex:none;display:flex;align-items:center;justify-content:center;height:26px;align-self:center;border:0;background:none;box-shadow:none}'+
 '#mygShell #tnbox .tnbtn.tn-bulb{width:26px;height:26px;min-height:0;padding:0;border-radius:50%;border:1px solid rgba(255,255,255,.45);background:rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;font-size:15px;line-height:1;box-shadow:none;text-shadow:none}'+
 '#mygShell #tnbox.is-off .tnbtn.tn-bulb{color:rgba(255,255,255,.55);animation:none}'+
 '#mygShell #tnbox:not(.is-off) .tnbtn.tn-bulb{color:#FFC43D;animation:tnPulse 2.2s ease-in-out infinite;box-shadow:0 0 0 2px rgba(255,196,61,.45)}'+
 '#mygShell #tnbox .tnpn{top:34px;right:0;left:auto}';
function css(){
 if(document.getElementById('tnHeadCss'))return;
 var s=document.createElement('style');s.id='tnHeadCss';s.textContent=CSS;(document.head||document.documentElement).appendChild(s);
}
function move(){
 var box=document.getElementById('tnbox');
 var shell=document.getElementById('mygShell');
 var rf=document.getElementById('msRf');
 if(!box||!shell||!rf)return;
 if(box.parentNode===shell&&box.nextElementSibling===rf)return;
 shell.insertBefore(box,rf);
}
function tick(){try{css();move()}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tick);else tick();
setInterval(tick,800);
})();
