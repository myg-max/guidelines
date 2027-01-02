/* Part 2 question bank - motion layer v5
   Adds stagger indices, a card swap, tap rings, lit nav buttons and visible count-ups.
   Everything is driven by polling and delegated listeners, so it keeps working when
   the bank rebuilds its own nodes (which it does on every question and every render). */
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
    ['#emqOptList','#qOpts','#ansList','#viva-answer ul','#viva-mark-row','#emqGrid','.grid','#emqReviewList','#reviewList','#home'].forEach(function(sel){
      var els=document.querySelectorAll(sel);
      for(var i=0;i<els.length;i++) index(els[i]);
    });
  }

  /* count a number up so the change is visible, not a jump */
  function countUp(el, from, target, raw){
    var prefix=raw.prefix, suffix=raw.suffix;
    var dur=reduced()?300:700;
    var start=performance.now();
    function step(now){
      var p=Math.min(1,(now-start)/dur);
      var eased=1-Math.pow(1-p,3);
      el.textContent=prefix+Math.round(from+(target-from)*eased)+suffix;
      if(p<1) requestAnimationFrame(step); else el.textContent=prefix+raw.num+suffix;
    }
    requestAnimationFrame(step);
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
    document.body.classList.add('p3p');
    enhance();
    bootWatch();

    /* ---- score numbers: poll the live nodes so a rebuild never stops the effect ---- */
    var NUM='#scoreTxt,#scCorrect,#scAttempted,#scPct,#finalScore,#emqScCorrect,#emqScAttempted,#emqScPct,#emqFinalScore';
    var last={}, busy={};
    function trackNumbers(){
      [].slice.call(document.querySelectorAll(NUM)).forEach(function(el){
        if(!el.id) return;
        var raw=(el.textContent||'').trim();
        if(last[el.id]===undefined){ last[el.id]=raw; return; }
        if(busy[el.id] || raw===last[el.id]) return;
        var prevRaw=last[el.id];
        last[el.id]=raw;
        var m=raw.match(/-?\d+(\.\d+)?/);
        if(!m){ return; }
        var target=parseFloat(m[0]);
        var pm=prevRaw.match(/-?\d+(\.\d+)?/);
        var from=pm?parseFloat(pm[0]):0;
        if(!isFinite(target)) return;
        var chip=el.closest('.chip')||el.parentElement;
        if(chip){ chip.classList.remove('p2p-bump'); void chip.offsetWidth; chip.classList.add('p2p-bump');
          setTimeout(function(){chip.classList.remove('p2p-bump')},700); }
        el.classList.remove('p2p-roll'); void el.offsetWidth; el.classList.add('p2p-roll');
        setTimeout(function(){el.classList.remove('p2p-roll')},520);
        if(target!==from && isFinite(from)){
          busy[el.id]=true;
          countUp(el, from, target, {prefix:raw.slice(0,m.index), suffix:raw.slice(m.index+m[0].length), num:m[0]});
          setTimeout(function(){ busy[el.id]=false; }, reduced()?340:760);
        }
      });
    }

    /* ---- question change: bring the card back in and re-stagger the options ---- */
    var lastStem='', lastCount=0;
    function trackQuestion(){
      var stem=document.getElementById('emqStemQ')||document.getElementById('qStem');
      var opts=document.getElementById('emqOptList')||document.getElementById('qOpts');
      var txt=stem?stem.textContent:'';
      var n=opts?opts.children.length:0;
      if(txt!==lastStem || n!==lastCount){
        lastStem=txt; lastCount=n;
        enhance();
        var card=document.getElementById('quizCard')||document.querySelector('#emqSection .card')||document.querySelector('.card');
        if(card){ card.classList.remove('p2p-in'); void card.offsetWidth; card.classList.add('p2p-in');
          setTimeout(function(){card.classList.remove('p2p-in')},760); }
      }
    }

    var lastVivaQ='', lastPct=null, vivaBusy=false;
    function vivaEls(){
      var area=document.getElementById('viva-area'); if(!area) return null;
      var q=area.querySelector('.viva-q');
      var ans=document.getElementById('viva-answer');
      var row=document.getElementById('viva-mark-row');
      var score=vivaScoreNode();
      return {q:q, ans:ans, row:row, score:score};
    }
    /* The viva tally is a bare text node ("Viva score: 100% ..."), so stamp the
       percentage into a span of our own and count that. Re-stamped if the app
       rewrites the line on the next mark. */
    function vivaScoreNode(){
      var area=document.getElementById('viva-area'); if(!area) return null;
      var el=document.getElementById('p3-viva-pct');
      if(el && area.contains(el)) return el;
      /* The tally renders as <span>Viva score: <b>100%</b></span>, so the digits
         live in the <b> child, not in the label's text node. */
      var cands=[].slice.call(area.querySelectorAll('span,div,p,li'));
      for(var i=0;i<cands.length;i++){
        var s=cands[i];
        if(/^Viva score/i.test((s.textContent||'').trim())){
          var b=s.querySelector('b,strong');
          if(b && /\d+%/.test(b.textContent||'')){ b.id='p3-viva-pct'; return b; }
        }
      }
      var w=document.createTreeWalker(area, NodeFilter.SHOW_TEXT, null);
      var n;
      while((n=w.nextNode())){
        var v=n.nodeValue||'';
        if(/Viva score/i.test(v)){
          var m=v.match(/(\d+)%/);
          if(!m) continue;
          try{
            var range=document.createRange();
            range.setStart(n, m.index);
            range.setEnd(n, m.index+m[0].length);
            var span=document.createElement('span');
            span.id='p3-viva-pct';
            span.textContent=m[0];
            range.deleteContents();
            range.insertNode(span);
            return span;
          }catch(e){ return null; }
        }
      }
      return null;
    }
    function trackViva(){
      var v=vivaEls(); if(!v) return;
      var qt=v.q?v.q.textContent:'';
      if(qt && qt!==lastVivaQ){
        lastVivaQ=qt;
        var card=v.q.closest('.viva-card');
        if(card){ card.classList.remove('p2p-in'); void card.offsetWidth; card.classList.add('p2p-in'); }
        enhance();
      }
      if(v.ans && v.ans.classList.contains('open')){ var ul=v.ans.querySelector('ul'); if(ul) index(ul); }
      if(v.row && v.row.classList.contains('open')) index(v.row);
      if(!vivaBusy){
        var area=document.getElementById('viva-area');
        var m=area?((area.textContent||'').match(/Viva score:\s*(\d+)%/i)):null;
        if(m){
          var pct=parseInt(m[1],10);
          var span=vivaScoreNode();
          if(span){
            if(lastPct!==null && pct!==lastPct){
              vivaBusy=true;
              countViva(span, lastPct+'%', pct+'%');
              setTimeout(function(){ vivaBusy=false; }, reduced()?400:800);
            }
            lastPct=pct;
          }
        }
      }
    }
    function countViva(el, prev, next){
      var b=(next||'').match(/(\d+)%/);
      if(!b) return;
      var to=parseInt(b[1],10);
      var a=(prev||'').match(/(\d+)%/);
      var from=a?parseInt(a[1],10):0;
      var line=document.getElementById('viva-area');
      var flashEl=line||el;
      flashEl.classList.remove('viva-score-flash'); void flashEl.offsetWidth; flashEl.classList.add('viva-score-flash');
      setTimeout(function(){flashEl.classList.remove('viva-score-flash')},700);
      if(from===to) { el.textContent=to+'%'; return; }
      var dur=reduced()?300:650, start=performance.now();
      function step(now){
        var p=Math.min(1,(now-start)/dur), e=1-Math.pow(1-p,3);
        el.textContent=Math.round(from+(to-from)*e)+'%';
        if(p<1) requestAnimationFrame(step); else el.textContent=to+'%';
      }
      requestAnimationFrame(step);
    }
    setInterval(function(){ try{ trackNumbers(); trackQuestion(); trackViva(); }catch(e){} }, 180);

    /* ---- a tap should be felt: ring the option you touched ---- */
    document.addEventListener('pointerdown', function(e){
      var t=e.target && e.target.closest ? (e.target.closest('.opts>*')||e.target.closest('#ansList>*')) : null;
      if(!t) return;
      t.classList.remove('p2p-tapped'); void t.offsetWidth; t.classList.add('p2p-tapped');
      setTimeout(function(){t.classList.remove('p2p-tapped')},600);
    }, true);

    /* ---- nav sections: the button stays lit while its panel is open ---- */
    var NAV='#p2progBtn,#p2notesBtn,#p2fcBtn,#p2knBtn,#p2guBtn,#p2preBtn,#p2enBtn,#p2mmBtn,#p2taBtn,#p2dailyBtn';
    function panelEl(){ return document.getElementById('p2panel'); }
    function clearOn(){ [].slice.call(document.querySelectorAll('button.p2p-on')).forEach(function(b){b.classList.remove('p2p-on');b.removeAttribute('aria-expanded');}); }
    function light(b){ clearOn(); if(!b) return; b.classList.add('p2p-on'); b.setAttribute('aria-expanded','true'); }
    document.addEventListener('click', function(e){
      var b=e.target && e.target.closest ? e.target.closest(NAV) : null;
      if(!b) return;
      var p=panelEl();
      if(b.classList.contains('p2p-on')){
        e.preventDefault(); e.stopPropagation();
        if(p) p.style.display='none';
        clearOn();
        return;
      }
      setTimeout(function(){ light(b); },0);
    }, true);
    document.addEventListener('click', function(e){
      var t=e.target && e.target.closest ? e.target.closest('#p2panel button') : null;
      if(t && /close|✕|×|إغلاق/i.test(t.textContent||'')) setTimeout(clearOn,0);
    }, true);
    setInterval(function(){
      var p=panelEl();
      if(!p) return;
      if(p.style.display==='none'||getComputedStyle(p).display==='none') clearOn();
    }, 400);
  });
})();
