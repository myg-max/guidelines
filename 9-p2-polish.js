/* Part 2 question bank - motion layer (preview)
   Adds stagger indices, a card swap animation, chip bumps and score count-ups.
   Nothing here changes quiz logic; it only observes the DOM the bank already builds. */
(function(){
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function ready(fn){ if(document.readyState!=='loading') fn(); else document.addEventListener('DOMContentLoaded',fn); }

  function index(container,sel){
    if(!container) return;
    var kids = container.querySelectorAll(sel||':scope > *');
    for(var i=0;i<kids.length;i++) kids[i].style.setProperty('--p2p-i', Math.min(i,12));
  }

  function countUp(el){
    if(!el||reduce) return;
    var raw=(el.textContent||'').trim();
    var m=raw.match(/-?\d+(\.\d+)?/);
    if(!m) return;
    var target=parseFloat(m[0]);
    if(!isFinite(target)||target===0) return;
    var suffix=raw.slice(m.index+m[0].length);
    var prefix=raw.slice(0,m.index);
    var start=performance.now(), dur=520;
    function step(now){
      var p=Math.min(1,(now-start)/dur);
      var eased=1-Math.pow(1-p,3);
      el.textContent=prefix+Math.round(target*eased)+suffix;
      if(p<1) requestAnimationFrame(step); else el.textContent=prefix+m[0]+suffix;
    }
    requestAnimationFrame(step);
  }

  function bump(el){
    if(!el||reduce) return;
    el.classList.remove('p2p-bump');
    void el.offsetWidth;
    el.classList.add('p2p-bump');
    setTimeout(function(){el.classList.remove('p2p-bump')},380);
  }

  function enhance(){
    var sel=['#emqGrid','.grid','#emqOptList','#emqAnswers','.opts','#emqReviewList'];
    for(var i=0;i<sel.length;i++){
      var els=document.querySelectorAll(sel[i]);
      for(var j=0;j<els.length;j++) index(els[j]);
    }
  }


  /* Boot helper: the bank loads its question payload once, at parse time, and only
     if a bank token is already in localStorage. On a fresh origin (or right after a
     sign-in) that token arrives later, so the questions never load and every option
     is inert. If the payload is missing and a token shows up, reload once. */
  function bootWatch(){
    try{
      if(window.QUESTIONS && window.QUESTIONS.length) return;
      if(sessionStorage.getItem('p2p_boot')==='1') return;
      var n=0;
      var iv=setInterval(function(){
        n++;
        var qb='',gl='';
        try{ qb=localStorage['qb_tok']||''; gl=localStorage['gl_tok']||''; }catch(e){}
        if(window.QUESTIONS && window.QUESTIONS.length){clearInterval(iv);return;}
        var tok=qb||gl;
        if(tok){
          clearInterval(iv);
          try{
            /* The page's loader only reads qb_tok, so adopt the session token once.
               The data endpoint accepts the guidelines token for the same account. */
            if(!qb) localStorage.setItem('qb_tok',gl);
            sessionStorage.setItem('p2p_boot','1');
          }catch(e){}
          location.reload();
          return;
        }
        if(n>80) clearInterval(iv);
      },250);
    }catch(e){}
  }

  ready(function(){
    document.body.classList.add('p2p');
    enhance();
    bootWatch();

    // Re-stagger whenever the bank swaps in new options, results or theme cards.
    var targets=['emqAnswers','emqOptList','emqGrid','emqReviewList','emqResults','emqFeedback'];
    var mo=new MutationObserver(function(muts){
      var touched=false;
      for(var i=0;i<muts.length;i++){
        var t=muts[i].target;
        if(!t||!t.closest) continue;
        if(t.closest('#emqAnswers,#emqOptList,#emqGrid,#emqReviewList,#emqResults,#emqFeedback')){touched=true;break;}
      }
      if(!touched) return;
      enhance();
      var card=document.querySelector('#emqSection .card');
      if(card){card.classList.remove('p2p-swap');void card.offsetWidth;card.classList.add('p2p-swap')}
    });
    targets.forEach(function(id){var el=document.getElementById(id); if(el) mo.observe(el,{childList:true,subtree:true})});

    // Score chips and final score: count up and nudge when they change.
    ['emqScCorrect','emqScAttempted','emqScPct','emqFinalScore'].forEach(function(id){
      var el=document.getElementById(id);
      if(!el) return;
      var last=el.textContent;
      new MutationObserver(function(){
        if(el.textContent===last) return;
        last=el.textContent;
        countUp(el);
        bump(el.closest('.chip')||el);
      }).observe(el,{childList:true,characterData:true,subtree:true});
    });
  });
})();
