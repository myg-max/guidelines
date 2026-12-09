/* Telegram strip: channel + suggestions group. Compact, soft glow, dismissible. */
(function(){
  if(localStorage.getItem('tno_tg'))return;
  var css='.tgstrip{display:flex;align-items:center;gap:6px;margin:8px 0 0;padding:6px 8px;background:#f0f9ff;border:1px solid #bae6fd;border-radius:10px;font-size:11px}'
  +'.tgstrip a{flex:1.6;display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:5px 4px;white-space:nowrap;border-radius:8px;background:#229ED9;color:#fff;text-decoration:none;font-weight:600;animation:tgglow 2.4s ease-in-out infinite}'
  +'.tgstrip a svg{width:13px;height:13px;flex:none;fill:#fff}'
  +'@keyframes tgglow{0%,100%{box-shadow:0 0 3px 0 rgba(34,158,217,.35)}50%{box-shadow:0 0 10px 2px rgba(34,158,217,.65)}}'
  +'.tgstrip .tgx{flex:none;border:0;background:none;color:#64748b;font-size:14px;line-height:1;padding:4px;cursor:pointer}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var plane='<svg viewBox="0 0 24 24"><path d="M9.04 15.31l-.38 5.32c.54 0 .78-.23 1.06-.5l2.55-2.44 5.28 3.87c.97.53 1.66.25 1.92-.89l3.48-16.3c.31-1.43-.52-1.99-1.46-1.64L2.4 10.5c-1.4.54-1.38 1.32-.24 1.67l4.9 1.53L18.46 6.1c.53-.35 1.02-.16.62.19"/></svg>';
  var d=document.createElement('div');d.className='tgstrip';
  d.innerHTML='<a href="https://t.me/MRCOGToolsDrMostafa" target="_blank" rel="noopener">'+plane+'Join our Telegram channel</a>'
    +'<a style="flex:1" href="https://t.me/+7vA8ctY7SYM1NzM0" target="_blank" rel="noopener">'+plane+'Suggestions</a>'
    +'<button class="tgx" aria-label="Dismiss">&times;</button>';
  d.querySelector('.tgx').onclick=function(){localStorage.setItem('tno_tg','1');d.remove()};
  function saveState(){try{
    var open=[],ds=document.querySelectorAll('details');
    for(var i=0;i<ds.length;i++)if(ds[i].open)open.push(i);
    localStorage.setItem('tgstate',JSON.stringify({t:Date.now(),y:window.scrollY||window.pageYOffset||0,o:open,u:location.pathname}));
  }catch(e){}}
  window.__tgsave=saveState;
  var ls=d.querySelectorAll('a');
  for(var j=0;j<ls.length;j++)ls[j].addEventListener('click',saveState);
  window.addEventListener('pageshow',function(ev){
    if(ev.persisted)return;
    var st;try{st=JSON.parse(localStorage.getItem('tgstate')||'null')}catch(e){return}
    if(!st||st.u!==location.pathname||Date.now()-st.t>600000)return;
    localStorage.removeItem('tgstate');
    var tries=0,iv=setInterval(function(){
      tries++;
      var ds=document.querySelectorAll('details');
      for(var k=0;k<(st.o||[]).length;k++)if(ds[st.o[k]])ds[st.o[k]].open=true;
      window.scrollTo(0,st.y||0);
      if(tries>=10||document.documentElement.scrollHeight>=(st.y||0)+window.innerHeight)clearInterval(iv);
    },400);
  });
  var sels=['header','.disclaimer','.hub-head','.masthead','.intro','h1'],anchor=null;
  for(var i=0;i<sels.length;i++){anchor=document.querySelector(sels[i]);if(anchor)break}
  if(anchor&&anchor.closest('.wrap,.w,main'))d.style.margin='8px 0 0';else d.style.margin='8px 10px 0';
  if(anchor&&anchor.nextSibling)anchor.parentNode.insertBefore(d,anchor.nextSibling);else document.body.insertBefore(d,document.body.firstChild);
})();
