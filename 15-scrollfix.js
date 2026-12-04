/* Keep the active question / results / mock card in view after every change.
   The app calls window.scrollTo({top:0}) (some smooth) after Next, Previous, new quiz,
   mock navigation and results. That sends phones to the page top, far above the card.
   We redirect those calls to the visible card and re-assert after layout settles. */
(function(){
  var orig=window.scrollTo.bind(window), userMoved=false, timers=[];
  function vis(el){return !!el&&el.getClientRects().length>0;}
  function pick(){
    var ids=['mockSection','notesSection'],i,e;
    for(i=0;i<ids.length;i++){e=document.getElementById(ids[i]);if(vis(e))return e;}
    e=document.getElementById('quizCard');if(vis(e))return e;
    e=document.getElementById('resultsCard');if(vis(e)&&e.classList.contains('show'))return e;
    return null;
  }
  function toCard(){
    var el=pick();if(!el)return false;
    var top=el.getBoundingClientRect().top;
    if(Math.abs(top-8)>6){orig({top:Math.max(0,(window.pageYOffset||0)+top-8),behavior:'instant'});}
    return true;
  }
  function settle(){
    timers.forEach(clearTimeout);timers=[];userMoved=false;
    if(!toCard())return;
    requestAnimationFrame(function(){if(!userMoved)toCard();});
    [80,250,600].forEach(function(ms){timers.push(setTimeout(function(){if(!userMoved)toCard();},ms));});
  }
  ['touchstart','wheel','keydown','mousedown'].forEach(function(ev){
    document.addEventListener(ev,function(e){
      /* a tap on a nav button starts a change; only later scrolls by the user count as manual */
      if(e.target&&e.target.closest&&e.target.closest('button'))return;
      userMoved=true;
    },{passive:true,capture:true});
  });
  window.scrollTo=function(a,b){
    var top=(a&&typeof a==='object')?a.top:b;
    if(top===0&&pick()){settle();return;}
    return orig.apply(window,arguments);
  };
  window.__p1Settle=settle;
  try{
    if(typeof render==='function'){
      var r0=render;
      render=function(){var r=r0.apply(this,arguments);settle();return r;};
    }
  }catch(e){}
})();

/* Counts shown in labels always follow the real bank size */
(function(){
  function fix(){
    try{
      var n=QUESTIONS.length;
      var t=document.getElementById('tabSba');
      if(t) t.textContent=t.textContent.replace(/\d+(\s+questions)/,n+'$1');
      var o=document.querySelector('#topicSel option[value="ALL"],select option[value="ALL"]');
      if(o) o.textContent=o.textContent.replace(/\d+(\s+questions)/,n+'$1');
      var s=document.querySelector('.sub');
      if(s) s.innerHTML=s.innerHTML.replace(/\d+(\s+single-best-answer)/,n+'$1');
    }catch(e){}
  }
  fix();
  document.addEventListener('DOMContentLoaded',fix);
})();
