/* Part 2 question bank - motion layer v3
   Adds stagger indices, a card swap, tap rings and visible count-ups.
   Nothing here changes quiz logic; it only observes the DOM the bank builds. */
(function(){
  'use strict';
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function reduced(){ return !!(mq && mq.matches); }
  function ready(fn){ if(document.readyState!=='loading') fn(); else document.addEventListener('DOMContentLoaded',fn); }

  function index(container){
    if(!container) return;
    var kids = container.children;
    for(var i=0;i<kids.length;i++) kids[i].style.setProperty('--p2p-i', Math.min(i,14));
  }

  function enhance(){
    ['#emqOptList','#qOpts','#emqGrid','.grid','#emqReviewList','#reviewList'].forEach(function(sel){
      var els=document.querySelectorAll(sel);
      for(var i=0;i<els.length;i++) index(els[i]);
    });
  }

  /* count a number up so the change is visible, not a jump */
  function countUp(el){
    if(!el) return;
    var raw=(el.textContent||'').trim();
    var m=raw.match(/-?\d+(\.\d+)?/);
    if(!m) return;
    var target=parseFloat(m[0]);
    if(!isFinite(target)) return;
    var prefix=raw.slice(0,m.index), suffix=raw.slice(m.index+m[0].length);
    if(target===0){ el.textContent=prefix+m[0]+suffix; return; }
    var from=parseFloat(el.getAttribute('data-p2p-from'));
    if(!isFinite(from)) from=0;
    el.setAttribute('data-p2p-from', String(target));
    if(from===target) return;
    var dur=reduced()?300:700;
    var start=performance.now();
    function step(now){
      var p=Math.min(1,(now-start)/dur);
      var eased=1-Math.pow(1-p,3);
      var v=from+(target-from)*eased;
      el.textContent=prefix+Math.round(v)+suffix;
      if(p<1) requestAnimationFrame(step); else el.textContent=prefix+m[0]+suffix;
    }
    requestAnimationFrame(step);
  }

  function bump(chip){
    if(!chip) return;
    chip.classList.remove('p2p-bump');
    void chip.offsetWidth;
    chip.classList.add('p2p-bump');
    setTimeout(function(){chip.classList.remove('p2p-bump')},640);
  }

  function watchNumber(id){
    var el=document.getElementById(id);
    if(!el) return;
    el.setAttribute('data-p2p-from', (el.textContent||'').replace(/[^\d.-]/g,'') || '0');
    var last=el.textContent;
    new MutationObserver(function(){
      if(el.textContent===last) return;
      last=el.textContent;
      el.classList.remove('p2p-roll');
      void el.offsetWidth;
      el.classList.add('p2p-roll');
      setTimeout(function(){el.classList.remove('p2p-roll')},480);
      countUp(el);
      bump(el.closest('.chip')||el.parentElement);
    }).observe(el,{childList:true,characterData:true,subtree:true});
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

    ['emqScCorrect','emqScAttempted','emqScPct','emqFinalScore','scCorrect','scAttempted','scPct','finalScore'].forEach(watchNumber);

    /* A tap should be felt: ring the option you touched. */
    document.addEventListener('pointerdown', function(e){
      var t=e.target && e.target.closest ? e.target.closest('.opts>*') : null;
      if(!t) return;
      t.classList.remove('p2p-tapped');
      void t.offsetWidth;
      t.classList.add('p2p-tapped');
      setTimeout(function(){t.classList.remove('p2p-tapped')},560);
    }, true);

    /* New options, new question text: re-stagger and bring the card back in. */
    var card=document.getElementById('quizCard')||document.querySelector('#emqSection .card')||document.querySelector('.card');
    var stem=document.getElementById('emqStemQ')||document.getElementById('qStem');
    var lastStem=stem?stem.textContent:'';
    function swap(){
      enhance();
      if(!card) return;
      card.classList.remove('p2p-in','p2p-out');
      void card.offsetWidth;
      card.classList.add('p2p-in');
      setTimeout(function(){card.classList.remove('p2p-in')},700);
    }
    var mo=new MutationObserver(function(muts){
      var touched=false;
      for(var i=0;i<muts.length;i++){
        var t=muts[i].target;
        if(!t||!t.closest) continue;
        if(t.closest('#emqAnswers,#emqOptList,#qOpts,#emqGrid,#emqReviewList,#reviewList,#emqResults,#emqFeedback,#feedback')){touched=true;break;}
      }
      if(!touched) return;
      var nowStem=stem?stem.textContent:'';
      if(stem && nowStem!==lastStem){ lastStem=nowStem; swap(); } else { enhance(); }
    });
    ['emqAnswers','emqOptList','qOpts','emqGrid','emqReviewList','reviewList','emqResults','emqFeedback','feedback'].forEach(function(id){
      var el=document.getElementById(id); if(el) mo.observe(el,{childList:true,subtree:true,characterData:true});
    });
    if(stem) mo.observe(stem,{childList:true,subtree:true,characterData:true});

    /* Nav sections: the button stays lit while its panel is open, and a second
       tap on the same button closes it again. */
    var NAV='#p2progBtn,#p2notesBtn,#p2fcBtn,#p2knBtn,#p2guBtn,#p2preBtn,#p2enBtn,#p2mmBtn,#p2taBtn,#p2dailyBtn';
    function panelEl(){ return document.getElementById('p2panel'); }
    function clearOn(){ [].slice.call(document.querySelectorAll('button.p2p-on')).forEach(function(b){b.classList.remove('p2p-on');b.removeAttribute('aria-expanded')}); }
    function light(b){ clearOn(); if(!b) return; b.classList.add('p2p-on'); b.setAttribute('aria-expanded','true'); }
    document.addEventListener('click', function(e){
      var b=e.target && e.target.closest ? e.target.closest(NAV) : null;
      if(!b) return;
      var p=panelEl();
      if(b.classList.contains('p2p-on')){          /* second tap: close it */
        e.preventDefault(); e.stopPropagation();
        if(p){ p.style.display='none'; }
        clearOn();
        return;
      }
      setTimeout(function(){ light(b); }, 0);
    }, true);
    var p0=panelEl();
    if(p0){
      new MutationObserver(function(){
        if(p0.style.display==='none'||getComputedStyle(p0).display==='none') clearOn();
      }).observe(p0,{attributes:true,attributeFilter:['style','class']});
    }
    document.addEventListener('click', function(e){
      var t=e.target && e.target.closest ? e.target.closest('#p2panel button') : null;
      if(t && /close|✕|×|إغلاق/i.test(t.textContent||'')) setTimeout(clearOn,0);
    }, true);
  });
})();
