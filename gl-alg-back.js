/* Algorithms viewer: let the phone's back gesture close the viewer instead of
   showing the app's exit screen. The app keeps one armed history entry for its own
   back handling (gl-exit.js), so this closes the viewer, stops the event before the
   exit screen sees it, and puts the armed entry back. */
(function(){
"use strict";
function ov(){return document.getElementById('algOv')}
function arm(){try{if(!history.state||!history.state.mygBack)history.pushState({mygBack:1},'',location.href)}catch(e){}}
window.addEventListener('popstate',function(ev){
  var o=ov();
  if(!o||o.hidden)return;
  if(ev&&ev.stopImmediatePropagation)ev.stopImmediatePropagation();
  o.hidden=true;
  arm();
},true);
})();
