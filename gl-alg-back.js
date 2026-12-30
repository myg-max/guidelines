/* Algorithms viewer: the phone's back gesture closes the viewer instead of showing the
   app's exit screen. The app keeps one armed history entry for its own back handling
   (gl-exit.js) and its handler still runs, so this closes the viewer, re-arms the entry,
   and clears the exit screen that the app's handler may have just drawn. */
(function(){
"use strict";
function ov(){return document.getElementById('algOv')}
function arm(){try{if(!history.state||!history.state.mygBack)history.pushState({mygBack:1},'',location.href)}catch(e){}}
function clearExit(){var e=document.getElementById('mygExit');if(e&&e.parentNode)e.parentNode.removeChild(e)}
window.addEventListener('popstate',function(ev){
  var o=ov();
  if(!o||o.hidden)return;
  if(ev&&ev.stopImmediatePropagation)ev.stopImmediatePropagation();
  o.hidden=true;
  arm();
  setTimeout(clearExit,0);
  setTimeout(clearExit,120);
},true);
})();
