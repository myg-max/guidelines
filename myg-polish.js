/* My Guidelines - polish kit v1 (preview). No dependencies. Remove this tag to revert. */
(function(){
  var reduce=false;
  try{reduce=matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){}
  function stamp(){
    var cards=document.querySelectorAll('#list>.card');
    for(var i=0;i<cards.length;i++)cards[i].style.setProperty('--myg-i',Math.min(i,9));
  }
  function lift(){document.body.classList.add('myg-in');stamp()}
  /* the app renders behind the sign-in overlay, so wait until it is gone before playing the entry */
  function gateOpen(){
    var g=document.getElementById('glgate');
    if(!g)return true;
    var s=getComputedStyle(g);
    return s.display==='none'||s.visibility==='hidden'||s.opacity==='0';
  }
  if(!reduce){
    var waited=0,iv=setInterval(function(){
      waited+=150;
      if(gateOpen()){clearInterval(iv);requestAnimationFrame(lift)}
      else if(waited>25000)clearInterval(iv);
    },150);
  }
  function scrollState(){document.body.classList.toggle('myg-scrolled',scrollY>4)}
  addEventListener('scroll',scrollState,{passive:true});scrollState();
  var list=document.getElementById('list');
  if(list)new MutationObserver(function(){stamp();if(document.body.classList.contains('myg-in'))return;lift()}).observe(list,{childList:true});
  stamp();
  /* count-up helper, for the banks and the dashboard where totals change */
  window.mygCount=function(el,to){
    var from=parseInt(String(el.textContent).replace(/[^\d]/g,''),10)||0;
    if(reduce||from===to){el.textContent=to;return}
    var t0=performance.now(),d=520;
    (function step(t){
      var p=Math.min(1,(t-t0)/d),e=1-Math.pow(1-p,3);
      el.textContent=Math.round(from+(to-from)*e);
      if(p<1)requestAnimationFrame(step);
    })(t0);
  };
  /* preview chip: says what this page is, then gets out of the way */
  function chip(){
    if(sessionStorage.getItem('mygPvHidden'))return;
    var b=document.createElement('div');b.id='mygPv';b.textContent='Preview - polish v1';
    document.body.appendChild(b);requestAnimationFrame(function(){b.classList.add('on')});
    setTimeout(function(){b.classList.remove('on')},7000);
    b.onclick=function(){sessionStorage.setItem('mygPvHidden','1');b.remove()};
  }
  if(document.body)chip();else addEventListener('DOMContentLoaded',chip);
})();
