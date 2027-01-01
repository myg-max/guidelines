/* My O&G Calculators - trial polish kit v1. Additive only, no dependencies. */
(function(){
  var reduce=false;try{reduce=matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){}

  function ready(){
    var c=document.getElementById('calc-secure-content');
    if(!c)return false;
    var s=getComputedStyle(c);
    return s.visibility!=='hidden'&&s.display!=='none';
  }
  function start(){if(document.body.classList.contains('myg-in'))return;document.body.classList.add('myg-in');wire()}
  var waited=0,iv=setInterval(function(){
    waited+=150;
    if(ready()){clearInterval(iv);setTimeout(start,150)}
    else if(waited>2500){clearInterval(iv);setTimeout(start,150)}
    else if(waited>30000)clearInterval(iv);
  },150);
  addEventListener('pointerdown',function(){setTimeout(function(){try{start()}catch(e){}},300)},{passive:true});

  /* ---------- 22. press ---------- */
  function pressEl(t){
    while(t&&t!==document){
      if(t.tagName==='BUTTON'||t.tagName==='A'||t.tagName==='SUMMARY')return t;
      if(t.getAttribute&&t.getAttribute('role')==='button')return t;
      t=t.parentNode;
    }
    return null;
  }
  var pressed=null;
  function unpress(){if(pressed){pressed.classList.remove('myg-press');pressed=null}}
  addEventListener('touchstart',function(e){
    if(!e.touches||!e.touches.length)return;
    var el=pressEl(e.target);if(!el)return;
    unpress();el.classList.add('myg-press');pressed=el;
  },{passive:true});
  ['touchend','touchcancel'].forEach(function(ev){addEventListener(ev,function(){setTimeout(unpress,90)},{passive:true})});

  /* ---------- 12/21. field dots that turn green ---------- */
  function dotFor(inp){
    var lab=inp.closest('label')||(inp.id&&document.querySelector('label[for="'+inp.id+'"]'));
    var host=inp.parentNode;
    var d=host&&host.querySelector?host.querySelector('.myg-dot'):null;
    if(d)return d;
    d=document.createElement('span');d.className='myg-dot';
    if(lab&&lab.appendChild){lab.appendChild(d);return d}
    if(host&&host.insertBefore){host.insertBefore(d,inp);return d}
    return null;
  }
  function paintDot(inp){
    var d=dotFor(inp);if(!d)return;
    var v=(inp.value||'').trim();
    d.classList.toggle('on',!!v);
  }
  function wireInputs(){
    var ins=document.querySelectorAll('.calc-panel input, .calc-panel select, .calc-panel textarea, .panel input, .panel select, .panel textarea');
    for(var i=0;i<ins.length;i++){
      var inp=ins[i];
      if(inp.dataset.mygDot)continue;
      inp.dataset.mygDot='1';
      if(inp.type==='checkbox'||inp.type==='radio'||inp.type==='hidden'||inp.type==='datetime-local')continue;
      paintDot(inp);
      inp.addEventListener('input',function(){paintDot(this)});
      inp.addEventListener('change',function(){paintDot(this)});
    }
  }

  /* remember how every field started, so "nothing entered" means nothing changed */
  function stampInit(){
    var fs=document.querySelectorAll('.calc-wrap input,.calc-wrap select,.calc-wrap textarea,.calc-panel input,.calc-panel select,.panel input,.panel select');
    for(var i=0;i<fs.length;i++){
      var f=fs[i];
      if(f.__mygInit!==undefined)continue;
      f.__mygInit=(f.type==='checkbox'||f.type==='radio')?String(!!f.checked):String(f.value||'');
    }
  }
  setInterval(function(){try{stampInit()}catch(e){}},500);
  document.addEventListener('focusin',function(e){
    var f=e.target;
    if(f&&f.__mygInit===undefined&&(f.tagName==='INPUT'||f.tagName==='SELECT'||f.tagName==='TEXTAREA')){
      f.__mygInit=(f.type==='checkbox'||f.type==='radio')?String(!!f.checked):String(f.value||'');
    }
  },true);

  /* ---------- 26. Enter moves to the next field ---------- */
  document.addEventListener('keydown',function(e){
    if(e.key!=='Enter')return;
    var t=e.target;
    if(!t||(t.tagName!=='INPUT'&&t.tagName!=='SELECT'))return;
    var fields=[].slice.call(document.querySelectorAll('.calc-panel input:not([type=hidden]):not([disabled]), .calc-panel select:not([disabled]), .panel input:not([type=hidden]):not([disabled]), .panel select:not([disabled])'))
      .filter(function(f){return f.offsetParent!==null});
    var i=fields.indexOf(t);
    if(i<0||i===fields.length-1)return;
    e.preventDefault();
    fields[i+1].focus();
    try{fields[i+1].select&&fields[i+1].select()}catch(x){}
  },true);

  /* ---------- result numbers: 1 count-up, 7 step count, 18 pop, 2 panel open ---------- */
  var lastText={};
  function nfReady(){try{return !!(window.customElements&&customElements.get('number-flow'))}catch(e){return false}}
  (function ensureNF(){
    if(nfReady())return;
    try{
      var U='/guidelines/calc-numberflow.js?v=4';
      var s=document.createElement('script');
      s.src=U;
      s.async=false;
      (document.head||document.documentElement).appendChild(s);
      setTimeout(function(){
        if(nfReady())return;
        try{
          fetch(U,{cache:'force-cache'}).then(function(r){return r.text()}).then(function(t){
            try{(0,eval)(t)}catch(e){}
          }).catch(function(){});
        }catch(e){}
      },700);
    }catch(e){}
  })();
  function nfFor(el){
    if(!nfReady())return null;
    if(el.__mygNF)return el.__mygNF;
    var nf=document.createElement('number-flow');
    nf.style.font='inherit';nf.style.color='inherit';nf.style.letterSpacing='inherit';
    el.textContent='';
    el.appendChild(nf);
    el.__mygNF=nf;
    return nf;
  }
  function animateNumber(el){
    var txt=el.textContent||'';
    var m=txt.match(/^\s*(-?\d+(?:\.\d+)?)\s*$/);
    if(!m&&!el.__mygNF)return;
    var to=m?parseFloat(m[1]):NaN;
    if(m&&(isNaN(to)||Math.abs(to)>100000))return;
    var nf=nfFor(el);
    if(nf){ if(m){try{nf.update(to)}catch(e){}}
      el.classList.remove('myg-pop');void el.offsetWidth;el.classList.add('myg-pop');return }
    el.classList.add('myg-pop');
    /* digit by digit: reveal the number one digit at a time */
    var digits=m[1].replace(/[^0-9]/g,'');
    var lead=m[1].slice(0,m[1].indexOf(digits.charAt(0)));
    var i2=0;
    var iv3=setInterval(function(){
      i2++;
      el.textContent=lead+digits.slice(0,i2);
      if(i2>=digits.length){clearInterval(iv3);el.textContent=m[1]}
    },90);
  }
  function scanResults(root){
    var nodes=root.querySelectorAll?root.querySelectorAll('*'):[];
    for(var i=0;i<nodes.length;i++){
      var el=nodes[i];
      if(el.children.length)continue;
      var t=(el.textContent||'').trim();
      if(!t||t.length>12)continue;
      if(!/^-?\d+(\.\d+)?$/.test(t))continue;
      if(el.dataset.mygN===t)continue;
      el.dataset.mygN=t;
      animateNumber(el);
    }
  }
  /* the score circle keeps its number as a bare text node followed by <small>SCORE</small> */
  function animateScore(){
    var sc=document.getElementById('sc');if(!sc)return;
    var first=sc.firstChild;
    if(!first||first.nodeType!==3)return;
    var txt=(first.nodeValue||'').trim();
    if(!/^-?\d+$/.test(txt))return;
    if(sc.dataset.mygS===txt)return;
    sc.dataset.mygS=txt;
    
    var to=parseInt(txt,10),i=0,steps=18;
    sc.classList.remove('myg-pop');void sc.offsetWidth;sc.classList.add('myg-pop');
    if(nfReady()){
      var nf=sc.querySelector('number-flow');
      if(!nf){nf=document.createElement('number-flow');nf.style.font='inherit';nf.style.color='inherit';first.nodeValue='';sc.insertBefore(nf,sc.firstChild)}
      try{nf.update(to);return}catch(e){}
    }
    var iv=setInterval(function(){
      i++;
      var p=i/steps,e=1-Math.pow(1-p,3);
      first.nodeValue=String(Math.round(to*e));
      if(i>=steps){clearInterval(iv);first.nodeValue=txt}
    },28);
  }
  setInterval(function(){try{animateScore()}catch(e){}},700);
  setInterval(function(){try{scanResults(document.querySelector('.calc-wrap')||document.body)}catch(e){}},800);

  function wire(){
    wireInputs();
    var pane=document.getElementById('panes');
    if(pane)new MutationObserver(function(muts){
      for(var i=0;i<muts.length;i++){
        var t=muts[i].target;
        if(t&&t.nodeType===1)scanResults(t.parentNode||t);
      }
    }).observe(pane,{childList:true,subtree:true,characterData:true});
  }

  /* ---------- 3. risk badge pulse ---------- */
  function pulseBadges(){
    var els=document.querySelectorAll('b, strong, span, div');
    for(var i=0;i<els.length;i++){
      var t=(els[i].textContent||'').trim().toUpperCase();
      if(els[i].children.length)continue;
      if(/^(HIGH|HIGHER|MODERATE|INTERMEDIATE|LOW|LOWER)\s*RISK/.test(t)&&!els[i].classList.contains('myg-badge'))els[i].classList.add('myg-badge');
    }
  }
  setInterval(function(){try{pulseBadges()}catch(e){}},1500);

  /* ---------- 6 copy tick, 8 clear wipe, 20 success pulse ---------- */
  document.addEventListener('click',function(e){
    var b=pressEl(e.target);
    if(!b)return;
    var label=(b.textContent||'').toLowerCase();
    if(/copy/.test(label)){
      b.classList.add('myg-copied');
      var old=b.textContent;
      b.textContent='\u2713 Copied';
      setTimeout(function(){b.textContent=old;b.classList.remove('myg-copied')},1100);
    }else if(/clear|reset/.test(label)){
      b.classList.add('myg-wipe');
      setTimeout(function(){b.classList.remove('myg-wipe')},300);
    }else if(/calculate|add reading|compute|result/.test(label)){
      b.classList.add('myg-ok');
      setTimeout(function(){b.classList.remove('myg-ok')},700);
      setTimeout(function(){try{scanResults(document.getElementById('panes')||document.body)}catch(x){}},260);
    }
  },true);

  /* ---------- 2 result panel opens, 4 gentle shake, 11 interpretation slides in ---------- */
  document.addEventListener('click',function(e){
    var b=pressEl(e.target);
    if(!b)return;
    var label=(b.textContent||'').toLowerCase();
    if(!/calculate|compute|add reading/.test(label))return;
    window.__mygCalcClicks=(window.__mygCalcClicks||0)+1;
    var host=(b.closest&&b.closest('.calc-wrap,.panel,.calc-panel,.card'))||document.querySelector('.calc-wrap')||document.body;
    var fields=[].slice.call(document.querySelectorAll('.calc-wrap input,.calc-wrap select,.panel input,.panel select,.calc-panel input,.calc-panel select'))
      .filter(function(r){return r.offsetParent!==null&&['hidden','search','submit','button'].indexOf(r.type)<0});
    var touched=false;
    for(var i=0;i<fields.length;i++){
      var r0=fields[i];
      var cur=(r0.type==='checkbox'||r0.type==='radio')?String(!!r0.checked):String(r0.value||'');
      if(r0.__mygInit===undefined){r0.__mygInit=cur}
      else if(cur!==r0.__mygInit){touched=true;break}
    }
    if(fields.length&&!touched){
      host.classList.remove('myg-shake');void host.offsetWidth;host.classList.add('myg-shake');
      window.__mygShakes=(window.__mygShakes||0)+1;
      setTimeout(function(){host.classList.remove('myg-shake')},620);
      return;
    }
    setTimeout(function(){
      try{
        var res=document.getElementById('calc-results')||document.getElementById('res')||document.getElementById('resultCard')||host;
        res.classList.remove('myg-res-open');void res.offsetWidth;res.classList.add('myg-res-open');
        var nodes=document.querySelectorAll('#res p, #res li, #resultCard p, #resultCard li, .calc-wrap p, .calc-wrap li');
        for(var j=0,n=0;j<nodes.length&&n<8;j++){
          var el=nodes[j];
          if(el.offsetParent===null)continue;
          el.classList.remove('myg-slide');void el.offsetWidth;el.classList.add('myg-slide');n++;
        }
      }catch(x){}
    },140);
  },true);

  /* ---------- 13. calculator switch slides ---------- */
  (function(){try{document.body.classList.add('myg-pane-in');setTimeout(function(){document.body.classList.remove('myg-pane-in')},420)}catch(e){}})();
  addEventListener('hashchange',function(){
    var p=document.getElementById('panes');
    if(!p)return;
    p.classList.remove('myg-pane-in');void p.offsetWidth;p.classList.add('myg-pane-in');
    setTimeout(function(){p.classList.remove('myg-pane-in')},360);
    setTimeout(function(){try{wireInputs()}catch(e){}},320);
  });

  /* ---------- 17. favourite pin pop ---------- */
  document.addEventListener('click',function(e){
    var b=e.target;
    while(b&&b!==document&&!(b.classList&&(b.classList.contains('pin')||b.getAttribute&&/pin|favourite/i.test(b.getAttribute('aria-label')||''))))b=b.parentNode;
    if(!b||b===document||!b.classList)return;
    b.classList.remove('myg-star');void b.offsetWidth;b.classList.add('myg-star');
  },true);

  /* ---------- 19. share / review panel slides down ---------- */
  function watchPanels(){
    var cands=[].slice.call(document.querySelectorAll('[id*=share],[id*=review],[id*=explain],[id*=patient],[class*=share],[class*=review],[class*=explain],[class*=patient]'));
    cands.forEach(function(el){
      if(el.__mygW)return; el.__mygW=1;
      new MutationObserver(function(){
        if(el.hidden||getComputedStyle(el).display==='none')return;
        el.classList.remove('myg-drop');void el.offsetWidth;el.classList.add('myg-drop');
      }).observe(el,{attributes:true,attributeFilter:['hidden','style','class']});
    });
  }
  setInterval(function(){try{watchPanels()}catch(e){}},1500);
  var sh=document.getElementById('share-review'),pr=document.getElementById('patient-review');
  [sh,pr].forEach(function(el){
    if(!el)return;
    new MutationObserver(function(){
      if(el.hidden||getComputedStyle(el).display==='none')return;
      el.classList.remove('myg-drop');void el.offsetWidth;el.classList.add('myg-drop');
    }).observe(el,{attributes:true,attributeFilter:['hidden','style','class']});
  });

  /* ---------- 23. share the result as an image card ---------- */
  function shareCard(){
    var pane=document.getElementById('panes');if(!pane)return;
    var txt=(pane.innerText||'').split('\n').filter(function(s){return s.trim()}).slice(0,12).join('\n');
    if(!txt)return;
    var c=document.createElement('canvas');c.width=1080;c.height=1350;
    var g=c.getContext('2d');
    g.fillStyle='#0d645c';g.fillRect(0,0,1080,150);
    g.fillStyle='#fff';g.font='bold 46px system-ui,sans-serif';g.fillText('My O&G Calculators',40,95);
    g.fillStyle='#f7f5f0';g.fillRect(0,150,1080,1200);
    g.fillStyle='#12355B';g.font='30px system-ui,sans-serif';
    var y=230;
    txt.split('\n').forEach(function(line){
      if(y>1280)return;
      g.fillText(line.slice(0,52),50,y);y+=52;
    });
    g.fillStyle='#0d645c';g.fillRect(0,1280,1080,70);
    g.fillStyle='#fff';g.font='bold 28px system-ui,sans-serif';
    g.fillText('Dr. Mostafa ElGendy - MRCOG',40,1326);
    var a=document.createElement('a');
    a.href=c.toDataURL('image/png');a.download='myg-calculator-result.png';a.click();
  }

  /* the app already has its own Save to history in the result card, so the polish layer adds no save button */
})();

  /* ---------- 24/27/28: hand the finished result to the page, which keeps the history ---------- */
  var lastPosted='';
  function postResult(){
    try{
      var p=activePanel();if(!p)return;
      var t=(p.innerText||'').replace(/\s+/g,' ').trim();
      if(t.length<20)return;
      var head=String(document.title||'').split('|')[0].trim()||'Calculator';
      if(/^(My O&G Calculators|Obstetrics Calculators)/i.test(head))return;
      if(/CHOOSE A CALCULATOR|Six clinical calculators|Starred calculators appear first/i.test(t))return;
      var resEl=document.getElementById('res')||document.getElementById('resultCard');
      if(!resEl||(resEl.innerText||'').trim().length<20)return;
      var sig=head+'|'+t.slice(0,300);
      if(sig===lastPosted)return;
      lastPosted=sig;
      parent.postMessage({myg:'res',title:head.slice(0,80),text:t.slice(0,600)},'*');
    }catch(e){}
  }
  setInterval(function(){try{postResult()}catch(e){}},1800);

  /* ---------- 15 shock index needle gauge ---------- */
  function shockGauge(){
    var p=activePanel();if(!p)return;
    var t=(p.innerText||'');
    if(t.indexOf('Shock Index')<0&&t.indexOf('shock index')<0)return;
    var v=NaN;
    var tiles=[].slice.call(p.querySelectorAll('.idx,[class*=idx]'));
    for(var ti=0;ti<tiles.length&&isNaN(v);ti++){
      var tt=String(tiles[ti].innerText||'');
      if(/shock\s*index/i.test(tt)){
        var mt=tt.match(/([0-9]+(?:\.[0-9]+)?)/);
        if(mt){var cand=parseFloat(mt[1]);if(cand>=0&&cand<=5)v=cand}
      }
    }
    if(isNaN(v)){
      var m2=t.match(/([0-9]+(?:\.[0-9]+)?)[^0-9]{0,6}shock\s*index/i);
      if(m2)v=parseFloat(m2[1]);
    }
    if(isNaN(v)||v<0||v>5)return;
    var el=p.querySelector('.myg-gauge');
    if(!el){
      el=document.createElement('div');el.className='myg-gauge';
      el.innerHTML='<svg viewBox="0 0 200 116" aria-hidden="true">'+
        '<path class="track" d="M18 100 A82 82 0 0 1 182 100"/>'+
        '<path class="ok" d="M18 100 A82 82 0 0 1 74 27"/>'+
        '<path class="warn" d="M74 27 A82 82 0 0 1 140 34"/>'+
        '<path class="high" d="M140 34 A82 82 0 0 1 182 100"/>'+
        '<line class="needle" x1="100" y1="100" x2="100" y2="34"/>'+
        '<circle class="hub" cx="100" cy="100" r="6"/></svg><div class="val"></div>';
      var host=p.querySelector('#resultCard')||p.querySelector('#calc-results')||p;
      host.appendChild(el);
    }
    var pct=Math.max(0,Math.min(1,v/2));
    var ang=-90+pct*180;
    el.querySelector('.needle').setAttribute('transform','rotate('+ang.toFixed(1)+' 100 100)');
    el.querySelector('.val').textContent='Shock Index '+v.toFixed(2);
    el.dataset.v=String(v);
  }
  setInterval(function(){try{shockGauge()}catch(e){}},900);

  /* ---------- 25 example button, 16 Anti-D recommendation colour ---------- */
  function fillExample(){
    var p=activePanel();if(!p)return;
    var fs=[].slice.call(p.querySelectorAll('input,select')).filter(function(r){
      return r.offsetParent!==null&&['hidden','search','checkbox','radio','submit','button'].indexOf(r.type)<0});
    var today=new Date(),d90=new Date(today.getTime()-90*86400000);
    var iso=d90.toISOString().slice(0,10);
    fs.forEach(function(r){
      var v=String(r.value||''),d=String(r.defaultValue||'');
      if(v&&v!==d)return;
      if(r.tagName==='SELECT'){
        var opt=[].slice.call(r.options).filter(function(o){return o.value})[0];
        if(opt){r.value=opt.value;r.dispatchEvent(new Event('change',{bubbles:true}))}
        return;
      }
      if(r.type==='date'||r.type==='datetime-local'){
        r.value=r.type==='date'?iso:iso+'T09:00';
      }else if(r.type==='number'){
        var mn=parseFloat(r.min),mx=parseFloat(r.max);
        r.value=String(isNaN(mn)?(isNaN(mx)?28:Math.round(mx/2)):Math.min(mx||mn+5,mn+2));
      }
      r.dispatchEvent(new Event('input',{bubbles:true}));
      r.dispatchEvent(new Event('change',{bubbles:true}));
    });
    var calc=[].slice.call(p.querySelectorAll('button')).filter(function(b){return /calculate|compute/i.test(b.textContent)})[0];
    if(calc)calc.click();
  }
  function addExampleButton(){
    var p=activePanel();if(!p)return;
    if(p.querySelector('.myg-example'))return;
    var calc=[].slice.call(p.querySelectorAll('button')).filter(function(b){return /calculate|compute/i.test(b.textContent)&&b.offsetParent})[0];
    if(!calc||!calc.parentNode)return;
    var b=document.createElement('button');b.type='button';b.className='myg-example';b.textContent='Example';
    b.onclick=function(e){e.preventDefault();try{fillExample()}catch(x){}};
    calc.parentNode.insertBefore(b,calc.nextSibling);
  }
  function colourAntiD(){
    var p=activePanel();if(!p)return;
    if(!/anti-d|anti d|rh/i.test(p.innerText.slice(0,600)))return;
    var blocks=p.querySelectorAll('section,div');
    for(var i=0;i<blocks.length;i++){
      var el=blocks[i];
      if(el.children.length>3)continue;
      var t=(el.innerText||'').toLowerCase();
      if(t.length<40||t.length>400)continue;
      if(t.indexOf('routine')>-1&&t.indexOf('anti-d')>-1){el.classList.add('myg-antid-routine');el.classList.remove('myg-antid-event')}
      else if((t.indexOf('after')>-1||t.indexOf('event')>-1)&&t.indexOf('anti-d')>-1){el.classList.add('myg-antid-event');el.classList.remove('myg-antid-routine')}
    }
  }
  setInterval(function(){try{addExampleButton();colourAntiD()}catch(e){}},900);

  /* ---------- 14 pregnancy progress bar, 21 steps feel ---------- */
  function activePanel(){
    var ps=[].slice.call(document.querySelectorAll('.panel,.calc-panel'));
    for(var i=0;i<ps.length;i++){if(ps[i].offsetParent!==null)return ps[i]}
    var w=[].slice.call(document.querySelectorAll('.calc-wrap,.wrap')).filter(function(e){return e.offsetParent!==null});
    if(w.length)return w[0];
    var rc=document.getElementById('resultCard')||document.querySelector('.calc-results-title');
    if(rc){return rc.closest?rc.closest('.card'):rc.parentElement}
    return document.body;
  }
  function updSteps(){
    var p=activePanel();if(!p)return;
    var fs=[].slice.call(p.querySelectorAll('input,select')).filter(function(r){
      return r.offsetParent!==null&&['hidden','search','checkbox','radio','submit','button'].indexOf(r.type)<0});
    if(!fs.length)return;
    var done=0;
    fs.forEach(function(r){var v=String(r.value||''),d=String(r.defaultValue||'');
      var filled=!!(v&&v!==d);if(filled)done++;r.classList.toggle('myg-filled',filled)});
    var el=p.querySelector('.myg-steps');
    if(!el){
      el=document.createElement('div');el.className='myg-steps';
      var anchor=[].slice.call(p.querySelectorAll('button')).filter(function(b){return /calculate/i.test(b.textContent)})[0];
      if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(el,anchor);else p.appendChild(el);
    }
    el.textContent=done+' of '+fs.length+' filled';
    el.classList.toggle('myg-steps-done',done===fs.length);
  }
  function updPreg(){
    var p=activePanel();if(!p)return;
    var lmp=p.querySelector('#lmp');if(!lmp||!lmp.value)return;
    var d0=new Date(lmp.value+'T00:00:00'),now=new Date();
    var days=Math.floor((now-d0)/86400000);
    if(isNaN(days)||days<0||days>320)return;
    var weeks=days/7,pct=Math.max(0,Math.min(1,weeks/40));
    var el=p.querySelector('.myg-preg');
    if(!el){
      el=document.createElement('div');el.className='myg-preg';
      el.innerHTML='<div class="bar"><i></i></div><div class="lbl"></div>';
      if(lmp.parentNode)lmp.parentNode.appendChild(el);
    }
    el.querySelector('i').style.width=(pct*100).toFixed(1)+'%';
    el.querySelector('.lbl').textContent=Math.floor(weeks)+' weeks today - '+(weeks<13?'first':weeks<28?'second':'third')+' trimester';
  }
  setInterval(function(){try{updSteps();updPreg()}catch(e){}},800);

/* The calculators render inside a same-origin srcdoc iframe. When this kit runs in the top
   document, carry the same CSS and JS into every such frame so the calculator body is styled too. */
(function(){
  if(window.top!==window)return;
  var C='/guidelines/calc-polish.css?v=7',J='/guidelines/calc-polish.js?v=7';
  function carry(){
    var fs=document.querySelectorAll('iframe');
    for(var i=0;i<fs.length;i++){
      var cd=null;try{cd=fs[i].contentDocument}catch(e){}
      if(!cd||!cd.documentElement||!cd.head||!cd.body)continue;
      if(cd.getElementById('myg-kit-js'))continue;
      try{
        if(!cd.getElementById('myg-kit-css')){var l=cd.createElement('link');l.id='myg-kit-css';l.rel='stylesheet';l.href=C;cd.head.appendChild(l);}
        var sc=cd.createElement('script');sc.id='myg-kit-js';sc.src=J;cd.body.appendChild(sc);
      }catch(e){}
    }
  }
  setInterval(carry,400);
})();
