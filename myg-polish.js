/* My Guidelines - preview polish kit v3. No dependencies. Remove this tag to revert. */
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
  function gateOpen(){
    var g=document.getElementById('glgate');
    if(!g)return true;
    var s=getComputedStyle(g);
    return s.display==='none'||s.visibility==='hidden'||s.opacity==='0';
  }
  var started=false;
  function start(){
    if(started)return;started=true;
    document.body.classList.add('myg-in');
    stamp();demoRoll();markRead();indexTitles();
  }
  if(!reduce){
    var waited=0,iv=setInterval(function(){
      waited+=150;
      if(gateOpen()){clearInterval(iv);requestAnimationFrame(start)}
      else if(waited>25000)clearInterval(iv);
    },150);
  }else{started=true;document.body.classList.add('myg-in')}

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
      if(r.bottom>60&&r.top<window.innerHeight-60)return p[i];
    }
    return null;
  }
  function progress(){
    var p=openPanel(),y=window.scrollY||document.documentElement.scrollTop||0;
    if(p){
      var r=p.getBoundingClientRect(),h=r.height||1;
      return Math.max(0,Math.min(1,(window.innerHeight-r.top)/h));
    }
    var doc=document.documentElement;
    var max=(doc.scrollHeight||0)-window.innerHeight;
    return max>0?Math.max(0,Math.min(1,y/max)):0;
  }
  var rafP=false;
  function scrollState(){
    rafP=false;
    var y=window.scrollY||document.documentElement.scrollTop||0;
    document.body.classList.toggle('myg-scrolled',y>4);
    topBtn.classList.toggle('on',y>700);
    topBtn.style.setProperty('--p',progress().toFixed(3));
    checkRead();
  }
  addEventListener('scroll',function(){if(!rafP){rafP=true;requestAnimationFrame(scrollState)}},{passive:true});
  scrollState();

  /* ---------- favourite star: pop, ring, sparks ---------- */
  document.addEventListener('click',function(e){
    var t=e.target;
    while(t&&t!==document&&!(t.classList&&t.classList.contains('fv-star')))t=t.parentNode;
    if(!t||t===document||!t.classList)return;
    t.classList.remove('myg-pop');void t.offsetWidth;t.classList.add('myg-pop');
    setTimeout(function(){t.classList.remove('myg-pop')},560);
    if(reduce)return;
    var r=t.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
    var ring=document.createElement('span');ring.className='myg-ring';
    ring.style.cssText='left:'+(cx-20)+'px;top:'+(cy-20)+'px;width:40px;height:40px';
    document.body.appendChild(ring);setTimeout(function(){ring.remove()},560);
    var burst=document.createElement('span');burst.className='myg-burst';
    burst.style.cssText='left:'+cx+'px;top:'+cy+'px';
    for(var i=0;i<7;i++){
      var s=document.createElement('i'),a=(i/7)*Math.PI*2-Math.PI/2,dist=22+(i%3)*7;
      s.style.setProperty('--dx',(Math.cos(a)*dist).toFixed(1)+'px');
      s.style.setProperty('--dy',(Math.sin(a)*dist).toFixed(1)+'px');
      s.style.animationDelay=(i*12)+'ms';
      burst.appendChild(s);
    }
    document.body.appendChild(burst);setTimeout(function(){burst.remove()},820);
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
  var skTimer=null,guard=false;
  function showSk(){
    var list=document.getElementById('list');if(!list)return;
    var r=list.getBoundingClientRect();
    var top=Math.max(0,r.top),h=Math.min(window.innerHeight-top,r.height||window.innerHeight-top);
    if(h<60)return;
    sk.style.cssText='left:'+r.left+'px;top:'+top+'px;width:'+r.width+'px;height:'+h+'px';
    sk.classList.add('on');
  }
  function hideSk(){sk.classList.remove('on')}
  document.addEventListener('input',function(e){
    if(guard||!e.target||e.target.id!=='q')return;
    e.stopPropagation();
    var q=e.target;
    var term=(q.value||'').trim();
    if(term.length>=2)showSug(term);else hideSug();
    showSk();
    clearTimeout(skTimer);
    skTimer=setTimeout(function(){
      guard=true;
      try{q.dispatchEvent(new Event('input',{bubbles:true}))}finally{guard=false}
      requestAnimationFrame(function(){setTimeout(hideSk,60)});
    },130);
    setTimeout(hideSk,1500);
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
      +'<button id="mygDemoRoll" type="button">Roll</button></div></div>';
    list.parentNode.insertBefore(demo,list);
    demoNum=document.getElementById('mygDemoNum');
    document.getElementById('mygDemoRoll').onclick=demoRoll;
    demo.querySelector('.dx').onclick=function(){demo.remove();demo=null;demoNum=null};
  }
  buildDemo();

  /* ---------- cards tilt with the finger ---------- */
  var tiltEl=null;
  function resetTilt(){if(tiltEl){tiltEl.style.transform='';tiltEl=null}}
  if(!reduce&&matchMedia('(hover:none)').matches){
    document.addEventListener('pointermove',function(e){
      var t=e.target;
      while(t&&t!==document&&!(t.classList&&t.classList.contains('card')))t=t.parentNode;
      if(!t||t===document||!t.classList){resetTilt();return}
      if(tiltEl&&tiltEl!==t)resetTilt();
      var r=t.getBoundingClientRect();
      var dx=Math.max(-1,Math.min(1,(e.clientX-r.left-r.width/2)/(r.width/2)));
      var dy=Math.max(-1,Math.min(1,(e.clientY-r.top-r.height/2)/(r.height/2)));
      t.style.transform='perspective(700px) rotateY('+(dx*3.2).toFixed(2)+'deg) rotateX('+(-dy*2.4).toFixed(2)+'deg)';
      tiltEl=t;
    },{passive:true});
    ['pointerup','pointercancel'].forEach(function(ev){document.addEventListener(ev,resetTilt,{passive:true})});
  }

  /* ---------- finishing a topic: tick + confetti ---------- */
  function loadRead(){try{return JSON.parse(localStorage.getItem(READKEY)||'{}')||{}}catch(e){return {}}}
  function saveRead(m){try{localStorage.setItem(READKEY,JSON.stringify(m))}catch(e){}}
  function cardKey(card){
    var a=card.querySelector('a.r');
    return a?(a.getAttribute('href')||''):'';
  }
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
    for(var i=0;i<26;i++){
      var s=document.createElement('i');
      s.style.left=(6+Math.random()*88)+'%';
      s.style.background=cols[i%cols.length];
      s.style.animationDelay=(Math.random()*180).toFixed(0)+'ms';
      s.style.setProperty('--rot',(180+Math.random()*420).toFixed(0)+'deg');
      s.style.transform='rotate('+(Math.random()*180).toFixed(0)+'deg)';
      w.appendChild(s);
    }
    document.body.appendChild(w);
    setTimeout(function(){w.remove()},1900);
  }
  var checking=false;
  function checkRead(){
    if(checking)return;
    var p=openPanel();
    if(!p)return;
    var r=p.getBoundingClientRect();
    if(r.height<240)return;
    if(r.bottom>window.innerHeight*0.55)return;
    var card=p.closest('.card');if(!card)return;
    var k=cardKey(card);if(!k)return;
    var m=loadRead();
    if(m[k])return;
    m[k]=Date.now();saveRead(m);
    card.classList.add('myg-read');
    celebrate();
  }


  /* ---------- sound waves while the revision audio plays ---------- */
  function waveOn(){
    var b=document.querySelector('#rcov .rcplay');
    if(!b||b.querySelector('.myg-wave'))return;
    var s=document.createElement('span');s.className='myg-wave';
    s.innerHTML='<i></i><i></i><i></i>';
    b.appendChild(s);
  }
  function waveOff(){
    var w=document.querySelectorAll('#rcov .rcplay .myg-wave');
    for(var i=0;i<w.length;i++)w[i].remove();
  }
  ['play','playing'].forEach(function(ev){document.addEventListener(ev,waveOn,true)});
  ['pause','ended','waiting'].forEach(function(ev){document.addEventListener(ev,waveOff,true)});

  /* ---------- tabs slide instead of cutting ---------- */
  var lastTab=0;
  document.addEventListener('click',function(e){
    var t=e.target;
    while(t&&t!==document&&!(t.classList&&t.classList.contains('tab')))t=t.parentNode;
    if(!t||t===document||!t.classList)return;
    var tabs=[].slice.call(document.querySelectorAll('#tabs .tab'));
    var i=tabs.indexOf(t);
    if(i<0)return;
    document.body.classList.remove('myg-slide-l','myg-slide-r');
    void document.body.offsetWidth;
    if(i!==lastTab)document.body.classList.add(i>lastTab?'myg-slide-r':'myg-slide-l');
    lastTab=i;
    setTimeout(function(){document.body.classList.remove('myg-slide-l','myg-slide-r')},900);
  },true);

  /* ---------- search suggestions ---------- */
  var titles=[],sug=null;
  function indexTitles(){
    var q=document.getElementById('q');
    if(q&&q.value.trim())return;
    titles=[];
    var rows=document.querySelectorAll('#list .card a.r');
    for(var i=0;i<rows.length;i++){
      var t=rows[i].querySelector('.t');
      if(t&&t.textContent)titles.push(t.textContent.trim());
    }
  }
  function hideSug(){if(sug)sug.classList.remove('on')}
  function showSug(term){
    var q=document.getElementById('q');
    if(!q||!titles.length)return;
    var t=term.toLowerCase(),hits=[],seen={};
    for(var i=0;i<titles.length&&hits.length<4;i++){
      var s=titles[i];
      if(s.toLowerCase().indexOf(t)<0||seen[s])continue;
      seen[s]=1;hits.push(s);
    }
    if(!hits.length){hideSug();return}
    if(!sug){
      sug=document.createElement('div');sug.id='mygSug';
      document.body.appendChild(sug);
      sug.addEventListener('click',function(e){
        var b=e.target;while(b&&b!==sug&&b.tagName!=='BUTTON')b=b.parentNode;
        if(!b||b===sug)return;
        var v=b.getAttribute('data-t')||b.textContent;
        q.value=v;hideSug();
        guard=true;
        try{q.dispatchEvent(new Event('input',{bubbles:true}))}finally{guard=false}
      });
    }
    var r=q.getBoundingClientRect(),html='';
    for(var j=0;j<hits.length;j++){
      var s2=hits[j],idx=s2.toLowerCase().indexOf(t);
      var marked=s2.slice(0,idx)+'<b>'+s2.slice(idx,idx+term.length)+'</b>'+s2.slice(idx+term.length);
      html+='<button type="button" class="myg-in" style="animation-delay:'+(j*35)+'ms" data-t="'+s2.replace(/"/g,'&quot;')+'">'+marked+'</button>';
    }
    sug.innerHTML=html;
    sug.style.cssText='left:'+r.left+'px;top:'+(r.bottom+4)+'px;width:'+r.width+'px';
    sug.classList.add('on');
  }
  document.addEventListener('blur',function(e){if(e.target&&e.target.id==='q')setTimeout(hideSug,150)},true);
  addEventListener('scroll',hideSug,{passive:true});

  /* ---------- badge pop when a tab count changes ---------- */
  var badgeVals=[];
  function popBadge(s){
    if(!s)return;
    s.classList.remove('myg-pop2');void s.offsetWidth;s.classList.add('myg-pop2');
    setTimeout(function(){s.classList.remove('myg-pop2')},470);
  }
  function badgeScan(){
    var list=document.querySelectorAll('#tabs .tab small');
    for(var i=0;i<list.length;i++){
      var v=list[i].textContent;
      if(badgeVals[i]!==undefined&&badgeVals[i]!==v)popBadge(list[i]);
      badgeVals[i]=v;
    }
  }
  badgeScan();
  var tabsEl=document.getElementById('tabs');
  if(tabsEl)new MutationObserver(badgeScan).observe(tabsEl,{childList:true,characterData:true,subtree:true});

  /* completion check also on a slow tick, so it never depends on one scroll event */
  setInterval(function(){try{checkRead()}catch(e){}},900);

  document.addEventListener('toggle',function(){setTimeout(function(){try{checkRead()}catch(e){}},400)},true);
  var listEl=document.getElementById('list');
  if(listEl)new MutationObserver(function(){stamp();indexTitles();if(!started)start()}).observe(listEl,{childList:true});
  stamp();

  function chip(){
    if(sessionStorage.getItem('mygPvHidden'))return;
    var b=document.createElement('div');b.id='mygPv';b.textContent='Preview - polish v3';
    document.body.appendChild(b);requestAnimationFrame(function(){b.classList.add('on')});
    setTimeout(function(){b.classList.remove('on')},7000);
    b.onclick=function(){sessionStorage.setItem('mygPvHidden','1');b.remove()};
  }
  if(document.body)chip();else addEventListener('DOMContentLoaded',chip);
})();
