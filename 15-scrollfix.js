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

/* Headline counts show the FULL bank size (captured before the gate trims it) */
(function(){
  function full(){try{return localStorage.p1_plan==='full'}catch(e){return false}}
  function fix(){
    try{
      var n=window.P1_TOTAL||QUESTIONS.length;
      var t=document.getElementById('tabSba');
      if(t) t.textContent=t.textContent.replace(/\d+(\s+questions)/,n+'$1');
      var sel=document.getElementById('topicFilter');
      var o=sel&&sel.querySelector('option[value="ALL"]');
      if(o) o.textContent=(full()||!window.P1_LOCKED)?'All modules ('+n+' questions)':'Open modules ('+QUESTIONS.length+' questions)';
      if(sel&&!full()&&window.P1_LOCKED&&!sel.querySelector('option[data-lk]')){
        window.P1_LOCKED.forEach(function(x){var op=document.createElement('option');op.value='LOCK:'+x.t;op.setAttribute('data-lk','1');op.textContent='\uD83D\uDD12 '+x.t+' ('+x.n+') - locked';sel.appendChild(op)});
        var nt=document.createElement('div');nt.id='lkNote';nt.style.cssText='margin:8px 0;padding:10px 12px;border-radius:10px;background:#fff7e6;border:1px solid #f0b429;color:#5c3b00;font-size:13.5px;line-height:1.4';
        nt.innerHTML='<b>\uD83D\uDD12 Free trial:</b> '+window.P1_FREE_TOPICS.join(', ')+(window.P1_FREE_TOPICS.length>1?' are open':' is open')+'. All other topics are locked. '+(window.p1Rq?window.p1Rq():'');
        sel.parentNode.insertBefore(nt,sel.nextSibling);
        sel.parentNode.addEventListener('change',function(e){if(e.target===sel&&/^LOCK:/.test(sel.value)){e.stopImmediatePropagation();var t=sel.value.slice(5);sel.value='ALL';nt.innerHTML='<b>\uD83D\uDD12 '+t.replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})+' is locked on the free trial.</b> Open topics: '+window.P1_FREE_TOPICS.join(', ')+'. To unlock all topics, tap Request access.'+(window.p1Rq?window.p1Rq():'');nt.style.background='#ffe9e6';nt.style.borderColor='#e5533d';nt.scrollIntoView({block:'center',behavior:'smooth'})}},true);
      }
      var s=document.querySelector('.sub');
      if(s) s.innerHTML=s.innerHTML.replace(/\d+ single-best-answer questions( \(first 50 free[^)]*\))?/,n+' single-best-answer questions'+(full()?'':(window.P1_LOCKED?' (first 50 free, '+window.P1_FREE_TOPICS.join(', ')+' open)':' (first 50 free)')));
    }catch(e){}
  }
  try{
    if(typeof fillFilter==='function'){var f0=fillFilter;fillFilter=function(){var r=f0.apply(this,arguments);fix();return r;};}
  }catch(e){}
  fix();
  document.addEventListener('DOMContentLoaded',fix);
  window.addEventListener('load',fix);
  [300,1200,3000].forEach(function(ms){setTimeout(fix,ms)});
})();
