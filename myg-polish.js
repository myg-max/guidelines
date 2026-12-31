/* My Guidelines - preview polish kit v7. No dependencies. Remove this tag to revert. */
(function(){
  var reduce=false;
  try{reduce=matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){}
  var READKEY='mygReadV3';

  function countUp(el,to,ms){
    var from=parseInt(String(el.textContent).replace(/[^\d]/g,''),10)||0;
    if(reduce||from===to){el.textContent=Number(to).toLocaleString('en-US');return}
    var t0=performance.now(),d=ms||520;
    (function step(t){
      var p=Math.min(1,(t-t0)/d),e=1-Math.pow(1-p,3);
      el.textContent=Math.round(from+(to-from)*e).toLocaleString('en-US');
      if(p<1)requestAnimationFrame(step);
    })(t0);
  }
  window.mygCount=countUp;

  function stamp(){
    var cards=document.querySelectorAll('#list>.card');
    for(var i=0;i<cards.length;i++)cards[i].style.setProperty('--myg-i',Math.min(i,9));
  }

  /* the app renders under the sign-in overlay: wait until a card is actually visible */
  function appVisible(){
    var c=document.querySelector('#list>.card');
    if(!c)return false;
    var g=document.getElementById('glgate');
    if(g){var s=getComputedStyle(g);if(s.display!=='none'&&s.visibility!=='hidden'&&s.opacity!=='0')return false}
    return getComputedStyle(c).visibility!=='hidden';
  }
  var started=false;
  function start(){
    if(started)return;started=true;
    document.body.classList.add('myg-in');
    stamp();demoRoll();markRead();
  }
  var waited=0,iv=setInterval(function(){
    waited+=120;
    if(appVisible()){clearInterval(iv);setTimeout(start,120)}
    else if(waited>30000)clearInterval(iv);
  },120);

  function replayWave(){
    document.body.classList.remove('myg-in');
    stamp();
    void document.body.offsetWidth;
    requestAnimationFrame(function(){document.body.classList.add('myg-in')});
  }

  /* ---------- back to top with reading ring ---------- */
  var topBtn=document.createElement('button');
  topBtn.id='mygTop';topBtn.type='button';topBtn.textContent='\u2191';
  topBtn.setAttribute('aria-label','Back to top');
  topBtn.onclick=function(){try{scrollTo({top:0,behavior:reduce?'auto':'smooth'})}catch(e){scrollTo(0,0)}};
  document.body.appendChild(topBtn);

  function openPanel(){
    var p=document.querySelectorAll('#list .card details.sum[open]');
    for(var i=0;i<p.length;i++){
      var r=p[i].getBoundingClientRect();
      if(r.bottom>40&&r.top<window.innerHeight-40)return p[i];
    }
    return null;
  }
  function progress(){
    var p=openPanel(),y=window.scrollY||document.documentElement.scrollTop||0;
    if(p){
      var r=p.getBoundingClientRect(),h=r.height||1;
      return Math.max(0,Math.min(1,(window.innerHeight-r.top)/h));
    }
    var doc=document.documentElement,max=(doc.scrollHeight||0)-window.innerHeight;
    return max>0?Math.max(0,Math.min(1,y/max)):0;
  }
  var rafP=false;
  function scrollState(){
    rafP=false;
    var y=window.scrollY||document.documentElement.scrollTop||0;
    document.body.classList.toggle('myg-scrolled',y>4);
    topBtn.classList.toggle('on',y>380);
    topBtn.style.setProperty('--p',progress().toFixed(3));
    try{bar.style.transform='scaleX('+progress().toFixed(3)+')'}catch(e){}
    checkRead();
  }
  addEventListener('scroll',function(){if(!rafP){rafP=true;requestAnimationFrame(scrollState)}},{passive:true});
  try{var hd=document.querySelector('header');if(hd)document.body.style.setProperty('--myg-hdr',hd.offsetHeight+'px')}catch(e){}
  scrollState();

  /* ---------- favourite star ---------- */
  function popStar(t){
    if(!t)return;
    t.classList.remove('myg-pop');void t.offsetWidth;t.classList.add('myg-pop');
    setTimeout(function(){t.classList.remove('myg-pop')},760);
    if(reduce)return;
    var r=t.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
    var ring=document.createElement('span');ring.className='myg-ring';
    ring.style.cssText='left:'+(cx-30)+'px;top:'+(cy-30)+'px;width:60px;height:60px';
    document.body.appendChild(ring);setTimeout(function(){ring.remove()},560);
    var burst=document.createElement('span');burst.className='myg-burst';
    burst.style.cssText='left:'+cx+'px;top:'+cy+'px';
    for(var i=0;i<10;i++){
      var s=document.createElement('i'),a=(i/10)*Math.PI*2-Math.PI/2,dist=30+(i%4)*8;
      s.style.setProperty('--dx',(Math.cos(a)*dist).toFixed(1)+'px');
      s.style.setProperty('--dy',(Math.sin(a)*dist).toFixed(1)+'px');
      s.style.animationDelay=(i*14)+'ms';
      burst.appendChild(s);
    }
    document.body.appendChild(burst);setTimeout(function(){burst.remove()},1000);
  }
  document.addEventListener('click',function(e){
    var t=e.target;
    while(t&&t!==document&&!(t.classList&&t.classList.contains('fv-star')))t=t.parentNode;
    if(!t||t===document||!t.classList)return;
    popStar(t);flyStar(t);
  },true);

  var fvTab=document.getElementById('fvTab');
  if(fvTab){
    var fvSmall=fvTab.querySelector('small');
    if(fvSmall)new MutationObserver(function(){
      var v=parseInt(fvSmall.textContent,10);
      if(!isNaN(v))countUp(fvSmall,v,360);
    }).observe(fvSmall,{childList:true,characterData:true,subtree:true});
  }

  /* ---------- search shimmer ---------- */
  var sk=document.createElement('div');sk.id='mygSk';
  sk.innerHTML='<div class="r"></div><div class="r"></div><div class="r"></div><div class="r"></div>';
  document.body.appendChild(sk);
  var skTimer=null,guard=false,skShownAt=0;
  function showSk(ms){
    var list=document.getElementById('list');if(!list)return;
    var r=list.getBoundingClientRect();
    var top=Math.max(0,r.top),h=Math.min(window.innerHeight-top,r.height||window.innerHeight-top);
    if(h<60)return;
    sk.style.cssText='left:'+r.left+'px;top:'+top+'px;width:'+r.width+'px;height:'+h+'px';
    sk.classList.add('on');skShownAt=performance.now();
  }
  function hideSk(min){
    var wait=Math.max(0,(min||0)-(performance.now()-skShownAt));
    setTimeout(function(){sk.classList.remove('on')},wait);
  }
  document.addEventListener('input',function(e){
    if(guard||!e.target||e.target.id!=='q')return;
    e.stopPropagation();
    var q=e.target;
    showSk();
    clearTimeout(skTimer);
    skTimer=setTimeout(function(){
      guard=true;
      try{q.dispatchEvent(new Event('input',{bubbles:true}))}finally{guard=false}
      hideSk(320);
    },120);
    setTimeout(function(){sk.classList.remove('on')},1600);
  },true);

  /* ---------- demo panel ---------- */
  var demo=null,demoNum=null;
  function demoRoll(){
    if(!demoNum)return;
    countUp(demoNum,1284+Math.floor(Math.random()*40),620);
  }
  function buildDemo(){
    var list=document.getElementById('list');
    if(!list||!list.parentNode||document.getElementById('mygDemo'))return;
    demo=document.createElement('div');demo.id='mygDemo';
    demo.innerHTML='<div class="dh">Demo <span>- not real data</span><button class="dx" type="button" aria-label="Hide demo">&times;</button></div>'
      +'<div class="dr"><div class="dcard"><div class="card k-gtg" style="margin:0"><div class="r">'
      +'<span class="nw">NEW</span><span class="b">GTG 63</span><span class="t">New card, with the gold sweep</span>'
      +'</div></div></div><div class="dnum"><b id="mygDemoNum">0</b>'
      +'<button id="mygDemoRoll" type="button">Roll</button></div></div>'
      +'<div class="chips"><button data-t="wave" type="button">Card wave</button>'
      +'<button data-t="slide" type="button">Tab slide</button>'
      +'<button data-t="confetti" type="button">Confetti</button>'
      +'<button data-t="star" type="button">Star</button>'
      +'<button data-t="loading" type="button">Loading</button>'
      +'<button data-t="count" type="button">Counter</button></div>';
    list.parentNode.insertBefore(demo,list);
    demoNum=document.getElementById('mygDemoNum');
    document.getElementById('mygDemoRoll').onclick=demoRoll;
    demo.querySelector('.dx').onclick=function(){demo.remove();demo=null;demoNum=null};
    demo.querySelector('.chips').addEventListener('click',function(e){
      var b=e.target;while(b&&b!==demo&&b.tagName!=='BUTTON')b=b.parentNode;
      if(!b||b===demo)return;
      var t=b.getAttribute('data-t');
      if(t==='wave')replayWave();
      else if(t==='slide'){document.body.classList.remove('myg-slide-l','myg-slide-r');void document.body.offsetWidth;document.body.classList.add('myg-slide-r');setTimeout(function(){document.body.classList.remove('myg-slide-r')},900)}
      else if(t==='confetti')celebrate();
      else if(t==='star'){var s=document.querySelector('.fv-star');if(s){s.scrollIntoView({block:'center'});setTimeout(function(){popStar(s)},250)}}
      else if(t==='loading'){showSk();setTimeout(function(){hideSk(0)},1100)}
      else if(t==='count')demoRoll();
    });
  }
  buildDemo();
  try{
    var btns=document.querySelectorAll('button,a');
    for(var bi=0;bi<btns.length;bi++){
      var tx=(btns[bi].textContent||'').toLowerCase();
      if(tx.indexOf('g60')>=0){btns[bi].classList.add('myg-glow');break}
    }
  }catch(e){}

  /* ---------- cards tilt with the finger (touch, not hover) ---------- */
  var tiltEl=null;
  function resetTilt(){if(tiltEl){tiltEl.style.transform='';tiltEl=null}}
  function tiltAt(x,y,el){
    var t=el||document.elementFromPoint(x,y);
    while(t&&t!==document&&!(t.classList&&t.classList.contains('card')))t=t.parentNode;
    if(!t||t===document||!t.classList){resetTilt();return}
    if(tiltEl&&tiltEl!==t)resetTilt();
    var r=t.getBoundingClientRect();
    var dx=Math.max(-1,Math.min(1,(x-r.left-r.width/2)/(r.width/2)));
    var dy=Math.max(-1,Math.min(1,(y-r.top-r.height/2)/(r.height/2)));
    t.style.transform='perspective(620px) rotateY('+(dx*7).toFixed(2)+'deg) rotateX('+(-dy*5).toFixed(2)+'deg) scale(.995)';
    tiltEl=t;
  }
  if(!reduce){
    addEventListener('touchstart',function(e){
      if(!e.touches||!e.touches.length)return;
      tiltAt(e.touches[0].clientX,e.touches[0].clientY,e.target);
    },{passive:true});
    addEventListener('touchmove',function(e){
      if(!e.touches||!e.touches.length)return;
      tiltAt(e.touches[0].clientX,e.touches[0].clientY,e.target);
    },{passive:true});
    ['touchend','touchcancel'].forEach(function(ev){addEventListener(ev,resetTilt,{passive:true})});
    addEventListener('pointermove',function(e){if(e.pointerType==='mouse')tiltAt(e.clientX,e.clientY)},{passive:true});
    addEventListener('pointerup',resetTilt,{passive:true});
  }

  /* ---------- finishing a topic ---------- */
  function loadRead(){try{return JSON.parse(localStorage.getItem(READKEY)||'{}')||{}}catch(e){return {}}}
  function saveRead(m){try{localStorage.setItem(READKEY,JSON.stringify(m))}catch(e){}}
  function cardKey(card){var a=card.querySelector('a.r');return a?(a.getAttribute('href')||''):''}
  function markRead(){
    var m=loadRead();
    document.querySelectorAll('#list>.card').forEach(function(c){
      if(m[cardKey(c)])c.classList.add('myg-read');
    });
  }
  function celebrate(){
    if(reduce)return;
    var w=document.createElement('div');w.className='myg-confetti';
    var cols=['#E8A317','#1F8A5B','#1B6F8A','#D1486E','#8B4FC4','#FFF0C2'];
    for(var i=0;i<34;i++){
      var s=document.createElement('i');
      s.style.left=(4+Math.random()*92)+'%';
      s.style.background=cols[i%cols.length];
      s.style.animationDelay=(Math.random()*220).toFixed(0)+'ms';
      s.style.setProperty('--rot',(180+Math.random()*420).toFixed(0)+'deg');
      s.style.transform='rotate('+(Math.random()*180).toFixed(0)+'deg)';
      w.appendChild(s);
    }
    document.body.appendChild(w);
    setTimeout(function(){w.remove()},2100);
  }
  function checkRead(){
    var p=openPanel();
    if(!p)return;
    var r=p.getBoundingClientRect();
    if(r.height<200)return;
    if(r.bottom>window.innerHeight-6)return;   /* the end of the panel must be on screen */
    var card=p.closest('.card');if(!card)return;
    var k=cardKey(card);if(!k)return;
    var m=loadRead();
    if(m[k])return;
    m[k]=Date.now();saveRead(m);
    card.classList.add('myg-read');
    if(sectionDone(card)){celebrate();setTimeout(celebrate,260);setTimeout(celebrate,520);}else{celebrate()}
  }
  window.__mygCheck=checkRead;
  setInterval(function(){try{checkRead()}catch(e){}},700);
  document.addEventListener('toggle',function(){setTimeout(function(){try{checkRead()}catch(e){}},500)},true);

  /* ---------- Listen sound waves ---------- */
  function waveOn(){
    var b=document.querySelector('#rcov .rcplay');
    if(!b)return;
    if(b.querySelector('.myg-wave'))return;
    var s=document.createElement('span');s.className='myg-wave';
    s.innerHTML='<i></i><i></i><i></i>';
    b.appendChild(s);
  }
  function waveOff(){
    var w=document.querySelectorAll('#rcov .rcplay .myg-wave');
    for(var i=0;i<w.length;i++)w[i].remove();
  }
  ['play','playing'].forEach(function(ev){document.addEventListener(ev,waveOn,true)});
  ['pause','ended'].forEach(function(ev){document.addEventListener(ev,waveOff,true)});
  /* the button text is rewritten when playback starts, so put the bars back */
  var rcOv=document.getElementById('rcov');
  new MutationObserver(function(){
    var b=document.querySelector('#rcov .rcplay');
    if(!b)return;
    var a=document.querySelector('audio');
    if(a&&!a.paused&&!b.querySelector('.myg-wave')){
      var s=document.createElement('span');s.className='myg-wave';s.innerHTML='<i></i><i></i><i></i>';b.appendChild(s);
    }
  }).observe(document.body,{childList:true,subtree:true});


  /* ---------- the card grows as it opens ---------- */
  document.addEventListener('click',function(e){
    var t=e.target;
    while(t&&t!==document&&!(t.classList&&(t.classList.contains('r')||t.classList.contains('card'))))t=t.parentNode;
    if(!t||t===document||!t.classList)return;
    var card=t.classList.contains('card')?t:t.closest('.card');
    if(!card)return;
    card.classList.remove('myg-grow');void card.offsetWidth;card.classList.add('myg-grow');
    setTimeout(function(){card.classList.remove('myg-grow')},340);
  },true);

  /* ---------- search results deal in one after another ---------- */
  function dealIn(){
    var q=document.getElementById('q');
    if(!q||!q.value.trim())return;
    document.body.classList.add('myg-deal');
    clearTimeout(window.__mygDealT);
    window.__mygDealT=setTimeout(function(){document.body.classList.remove('myg-deal')},1400);
  }

  /* ---------- long press peek ---------- */
  var peek=null,peekT=null,peekStart=null;
  function hidePeek(){if(peek){peek.remove();peek=null}clearTimeout(peekT);peekT=null}
  function showPeek(card,x,y){
    var title=card.querySelector('.t'),badge=card.querySelector('.b');
    if(!title)return;
    var body='';
    var sw=card.querySelector('details .sw');
    if(sw){
      var txt=(sw.textContent||'').replace(/\s+/g,' ').trim();
      body=txt.slice(0,180)+(txt.length>180?'\u2026':'');
    }
    peek=document.createElement('div');peek.id='mygPeek';
    peek.innerHTML='<b>'+(badge?badge.textContent+' \u00b7 ':'')+title.textContent+'</b>'
      +(body?'<span>'+body+'</span>':'')
      +'<i>Peek - tap the card to open</i>';
    document.body.appendChild(peek);
    var w=Math.min(360,window.innerWidth*0.86);
    var left=Math.max(10,Math.min(window.innerWidth-w-10,x-w/2));
    var top=Math.max(70,Math.min(window.innerHeight-160,y+18));
    peek.style.left=left+'px';peek.style.top=top+'px';peek.style.width=w+'px';
    if(navigator.vibrate)try{navigator.vibrate(12)}catch(e){}
  }
  addEventListener('touchstart',function(e){
    if(!e.touches||!e.touches.length)return;
    var t=e.target;
    while(t&&t!==document&&!(t.classList&&t.classList.contains('card')))t=t.parentNode;
    if(!t||t===document||!t.classList)return;
    var card=t,x=e.touches[0].clientX,y=e.touches[0].clientY;
    peekStart={x:x,y:y};
    clearTimeout(peekT);
    peekT=setTimeout(function(){showPeek(card,x,y)},480);
  },{passive:true});
  addEventListener('touchmove',function(e){
    if(!peekT&&!peek)return;
    if(!e.touches||!e.touches.length)return;
    var dx=Math.abs(e.touches[0].clientX-(peekStart?peekStart.x:0)),dy=Math.abs(e.touches[0].clientY-(peekStart?peekStart.y:0));
    if(dx>12||dy>12)hidePeek();
  },{passive:true});
  ['touchend','touchcancel'].forEach(function(ev){addEventListener(ev,function(){setTimeout(hidePeek,900)},{passive:true})});
  addEventListener('scroll',hidePeek,{passive:true});

  /* ---------- pull to refresh ---------- */
  var pullStart=null,pullDist=0,pullReady=false;
  addEventListener('touchstart',function(e){
    var y=window.scrollY||document.documentElement.scrollTop||0;
    if(y<=0&&e.touches&&e.touches.length)pullStart=e.touches[0].clientY;
  },{passive:true});
  addEventListener('touchmove',function(e){
    if(pullStart===null||!e.touches||!e.touches.length)return;
    var d=e.touches[0].clientY-pullStart;
    if(d<=0){pullStart=null;pull.classList.remove('on','ready');return}
    pullDist=d;
    if(d>24){pull.classList.add('on');pullReady=d>95;pull.classList.toggle('ready',pullReady);pull.textContent=pullReady?'\u21bb':'\u2193'}
  },{passive:true});
  ['touchend','touchcancel'].forEach(function(ev){addEventListener(ev,function(){
    if(pullStart===null)return;
    pullStart=null;
    if(pullReady){pull.textContent='\u21bb';setTimeout(function(){try{location.reload()}catch(e){}},160)}
    else{pull.classList.remove('on','ready')}
    pullReady=false;
  },{passive:true})});


  /* ---------- latest updates ticker ---------- */
  try{
    var sub=document.getElementById('sub'),badges=document.querySelectorAll('#tabs .tab'),parts=[];
    if(sub&&sub.textContent.trim())parts.push(sub.textContent.trim());
    for(var bi2=0;bi2<badges.length;bi2++){
      var nm=(badges[bi2].textContent||'').replace(/\s+/g,' ').trim();
      if(nm)parts.push(nm);
    }
    if(parts.length){
      var tk=document.createElement('div');tk.id='mygTick';
      tk.innerHTML='<span class="t">'+parts.join('   \u00b7   ')+'   \u00b7   Made by Dr. Mostafa ElGendy, MRCOG</span>';
      var hd=document.querySelector('header');
      if(hd&&hd.parentNode)hd.parentNode.insertBefore(tk,hd.nextSibling);
      tk.addEventListener('touchstart',function(){tk.classList.add('pause')},{passive:true});
      tk.addEventListener('touchend',function(){tk.classList.remove('pause')},{passive:true});
    }
  }catch(e){}

  /* ---------- drag to reorder favourites ---------- */
  var FAVORD='mygFavOrderV1';
  function favMode(){
    var f=document.getElementById('fvTab');
    return !!(f&&(f.classList.contains('on')||f.getAttribute('aria-pressed')==='true'));
  }
  function loadOrder(){try{return JSON.parse(localStorage.getItem(FAVORD)||'[]')||[]}catch(e){return []}}
  function saveOrder(a){try{localStorage.setItem(FAVORD,JSON.stringify(a))}catch(e){}}
  function applyOrder(){
    if(!favMode())return;
    var list=document.getElementById('list');if(!list)return;
    var order=loadOrder();if(!order.length)return;
    var cards=[].slice.call(list.querySelectorAll(':scope > .card'));
    if(cards.length<2)return;
    var rank={};order.forEach(function(h,i){rank[h]=i});
    cards.sort(function(a,b){
      var ha=(a.querySelector('a.r')||{}).getAttribute?a.querySelector('a.r').getAttribute('href'):'';
      var hb=(b.querySelector('a.r')||{}).getAttribute?b.querySelector('a.r').getAttribute('href'):'';
      var ra=rank[ha]===undefined?1e9:rank[ha],rb=rank[hb]===undefined?1e9:rank[hb];
      return ra-rb;
    });
    cards.forEach(function(c){list.appendChild(c)});
  }
  var dragCard=null,dragStartY=0,dragFrom=0,dragCards=[],dragIdx=0,dragTimer=null;
  function beginDrag(card,y){
    var list=document.getElementById('list');if(!list)return;
    dragCards=[].slice.call(list.querySelectorAll(':scope > .card'));
    dragIdx=dragCards.indexOf(card);
    dragCard=card;dragStartY=y;dragFrom=dragIdx;
    card.classList.add('myg-drag');
    document.body.classList.add('myg-dragging');
    if(navigator.vibrate)try{navigator.vibrate(10)}catch(e){}
  }
  function moveDrag(y){
    if(!dragCard)return;
    var dy=y-dragStartY;
    dragCard.style.transform='translateY('+dy+'px) scale(1.02)';
    var h=dragCard.offsetHeight||80;
    var target=Math.max(0,Math.min(dragCards.length-1,dragFrom+Math.round(dy/h)));
    if(target!==dragIdx){
      dragIdx=target;
      for(var i=0;i<dragCards.length;i++){
        var c=dragCards[i];
        if(c===dragCard)continue;
        var shift=0;
        if(i>dragFrom&&i<=target)shift=-h;
        else if(i<dragFrom&&i>=target)shift=h;
        c.classList.add('myg-shift');
        c.style.transform=shift?'translateY('+shift+'px)':'';
      }
    }
  }
  function endDrag(){
    if(!dragCard)return;
    var card=dragCard,list=document.getElementById('list');
    dragCard=null;document.body.classList.remove('myg-dragging');
    card.classList.remove('myg-drag');card.style.transform='';
    dragCards.forEach(function(c){c.classList.remove('myg-shift');c.style.transform=''});
    if(dragIdx!==dragFrom&&list){
      var ref=dragCards[dragIdx];
      if(ref){ if(dragIdx>dragFrom) list.insertBefore(card,ref.nextSibling); else list.insertBefore(card,ref); }
      var order=[];
      list.querySelectorAll(':scope > .card').forEach(function(c){
        var a=c.querySelector('a.r');if(a)order.push(a.getAttribute('href'));
      });
      saveOrder(order);
    }
    dragCards=[];dragIdx=0;dragFrom=0;
  }
  addEventListener('touchstart',function(e){
    if(!favMode()||!e.touches||!e.touches.length)return;
    var t=e.target;
    while(t&&t!==document&&!(t.classList&&t.classList.contains('card')))t=t.parentNode;
    if(!t||t===document||!t.classList)return;
    var card=t,y=e.touches[0].clientY;
    clearTimeout(dragTimer);
    dragTimer=setTimeout(function(){beginDrag(card,y)},260);
  },{passive:true});
  addEventListener('touchmove',function(e){
    if(!e.touches||!e.touches.length)return;
    if(dragCard){e.preventDefault&&e.preventDefault();moveDrag(e.touches[0].clientY);return}
    if(dragTimer){clearTimeout(dragTimer);dragTimer=null}
  },{passive:false});
  ['touchend','touchcancel'].forEach(function(ev){addEventListener(ev,function(){clearTimeout(dragTimer);dragTimer=null;endDrag()},{passive:true})});

  /* ---------- night mode ---------- */
  var nightBtn=document.createElement('button');
  nightBtn.id='mygNight';nightBtn.type='button';
  function paintNight(){
    var on=document.body.classList.contains('myg-night');
    nightBtn.textContent=on?'\u2600':'\u263E';
    nightBtn.setAttribute('aria-label',on?'Switch to day mode':'Switch to night mode');
  }
  nightBtn.onclick=function(){
    var on=document.body.classList.toggle('myg-night');
    try{localStorage.setItem('mygNight',on?'1':'0')}catch(e){}
    nightBtn.classList.add('spin');
    setTimeout(function(){nightBtn.classList.remove('spin')},480);
    paintNight();
  };
  document.body.appendChild(nightBtn);
  try{if(localStorage.getItem('mygNight')==='1')document.body.classList.add('myg-night')}catch(e){}
  paintNight();


  /* ---------- reading progress line ---------- */
  var bar=document.createElement('div');bar.id='mygBar';document.body.appendChild(bar);
  var pull=document.createElement('div');pull.id='mygPull';pull.textContent='\u2193';document.body.appendChild(pull);

  /* ---------- star flies to the Favourites tab ---------- */
  function flyStar(el){
    var tab=document.getElementById('fvTab');if(!tab||!el)return;
    var a=el.getBoundingClientRect(),b=tab.getBoundingClientRect();
    if(!a.width)return;
    var s=document.createElement('span');s.className='myg-fly';s.textContent='\u2605';
    s.style.left=(a.left+a.width/2-10)+'px';s.style.top=(a.top+a.height/2-10)+'px';
    document.body.appendChild(s);
    var dx=(b.left+b.width/2)-(a.left+a.width/2),dy=(b.top+b.height/2)-(a.top+a.height/2);
    requestAnimationFrame(function(){
      s.style.transform='translate('+dx+'px,'+dy+'px) scale(.5) rotate(340deg)';
      s.style.opacity='.25';
    });
    setTimeout(function(){s.remove();tab.classList.add('myg-tabflash');setTimeout(function(){tab.classList.remove('myg-tabflash')},640)},720);
  }

  /* ---------- section completion celebration ---------- */
  function sectionDone(card){
    var list=document.getElementById('list');if(!list)return false;
    var kids=list.children,i=0,start=-1;
    for(i=0;i<kids.length;i++){if(kids[i]===card){start=i;break}}
    if(start<0)return false;
    var j=start;while(j>=0&&!(kids[j].tagName==='H3'))j--;
    if(j<0)return false;
    var total=0,read=0;
    for(var k=j+1;k<kids.length&&kids[k].tagName!=='H3';k++){
      if(kids[k].classList&&kids[k].classList.contains('card')){total++;if(kids[k].classList.contains('myg-read'))read++}
    }
    return total>0&&read===total;
  }

  /* ---------- tabs slide ---------- */
  var lastTab=0;
  document.addEventListener('click',function(e){
    var t=e.target;
    while(t&&t!==document&&!(t.classList&&t.classList.contains('tab')))t=t.parentNode;
    if(!t||t===document||!t.classList)return;
    var tabs=[].slice.call(document.querySelectorAll('#tabs .tab'));
    var i=tabs.indexOf(t);if(i<0)return;
    document.body.classList.remove('myg-slide-l','myg-slide-r');
    void document.body.offsetWidth;
    if(i!==lastTab)document.body.classList.add(i>lastTab?'myg-slide-r':'myg-slide-l');
    lastTab=i;
    setTimeout(function(){document.body.classList.remove('myg-slide-l','myg-slide-r')},900);
  },true);

  /* ---------- badge pop ---------- */
  var badgeVals=[];
  function popBadge(s){
    if(!s)return;
    s.classList.remove('myg-pop2');void s.offsetWidth;s.classList.add('myg-pop2');
    setTimeout(function(){s.classList.remove('myg-pop2')},480);
  }
  function badgeScan(first){
    var list=document.querySelectorAll('#tabs .tab small');
    for(var i=0;i<list.length;i++){
      var v=list[i].textContent;
      if(badgeVals[i]!==undefined&&badgeVals[i]!==v)popBadge(list[i]);
      badgeVals[i]=v;
    }
  }
  badgeScan(true);
  var tabsEl=document.getElementById('tabs');
  if(tabsEl)new MutationObserver(function(){badgeScan()}).observe(tabsEl,{childList:true,characterData:true,subtree:true});

  var listEl=document.getElementById('list');
  if(listEl)new MutationObserver(function(){stamp();dealIn();try{applyOrder()}catch(e){};if(!started)start()}).observe(listEl,{childList:true});
  stamp();

  function chip(){
    if(sessionStorage.getItem('mygPvHidden'))return;
    var b=document.createElement('div');b.id='mygPv';
    var v=(document.querySelector('link[href*="myg-polish.css"]')||{}).href||'';
    var m=v.match(/v=(\d+)/);
    b.textContent='Preview - polish '+(m?('v'+m[1]):'build');
    document.body.appendChild(b);requestAnimationFrame(function(){b.classList.add('on')});
    setTimeout(function(){b.classList.remove('on')},7000);
    b.onclick=function(){sessionStorage.setItem('mygPvHidden','1');b.remove()};
  }
  if(document.body)chip();else addEventListener('DOMContentLoaded',chip);
})();
