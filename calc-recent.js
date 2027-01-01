/* My O&G Calculators trial: recent calculations, compare, combined sheet. Additive only. */
/* 24 recent calculations, 27 compare two results, 28 combined print sheet.
   The calculator screens run in sandboxed frames, so they post each finished result here. */
(function(){
  var KEY='mygCalcRecent';
  function load(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')||[]}catch(e){return []}}
  function save(a){try{localStorage.setItem(KEY,JSON.stringify(a.slice(0,12)))}catch(e){}}
  addEventListener('message',function(e){
    var d=e.data||{};
    if(!d||d.myg!=='res'||!d.text)return;
    var a=load();
    var head=String(d.text).slice(0,120);
    var same=-1;
    for(var i=0;i<a.length;i++){
      if(a[i].title===d.title&&a[i].text.slice(0,120)===head){same=i;break}
    }
    if(same>-1){a[same].ts=Date.now();save(a);return}
    a.unshift({hash:location.hash||'',title:(d.title||'Calculator').slice(0,80),text:String(d.text).slice(0,600),ts:Date.now()});
    save(a);render();
  });
  function esc(s){return String(s).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
  function openHTML(html){
    try{
      var b=new Blob([html],{type:'text/html'});
      var u=URL.createObjectURL(b);
      var w=open(u,'_blank');
      if(!w)return null;
      setTimeout(function(){try{URL.revokeObjectURL(u)}catch(e){}},60000);
      return w;
    }catch(e){return null}
  }
  function sheetHTML(items,title){
    var head='<meta name=viewport content="width=device-width,initial-scale=1"><style>body{font:14px/1.5 system-ui,sans-serif;padding:18px;color:#0d2b28}h2{font-size:16px;margin:18px 0 4px}p{white-space:pre-wrap;margin:0 0 10px;padding:10px;border:1px solid #dfe6e4;border-radius:10px}small{color:#5b6b6a}</style>';
    var body='<title>'+esc(title)+'</title>'+head+'<h1 style="font-size:18px">'+esc(title)+'</h1><small>Dr. Mostafa ElGendy - MRCOG</small>';
    items.forEach(function(r){body+='<h2>'+esc(r.title)+'</h2><small>'+new Date(r.ts).toLocaleString()+'</small><p>'+esc(r.text)+'</p>'});
    body+='<scr'+'ipt>setTimeout(function(){window.print()},500)</scr'+'ipt>';
    return body;
  }
  window.__mygSheetHTML=function(){return sheetHTML(load().slice(0,6),'Combined calculator sheet')};
  function sheet(items,title){openHTML(sheetHTML(items,title))}
  function compare(a,b){
    var host=document.getElementById('mygRecent');
    if(!host)return;
    var old=host.querySelector('.myg-cmp');if(old)old.parentNode.removeChild(old);
    var d=document.createElement('div');d.className='myg-cmp';
    d.innerHTML='<div><h4>'+esc(a.title)+'</h4><small>'+new Date(a.ts).toLocaleString()+'</small><p>'+esc(a.text)+'</p></div>'+
      '<div><h4>'+esc(b.title)+'</h4><small>'+new Date(b.ts).toLocaleString()+'</small><p>'+esc(b.text)+'</p></div>';
    host.appendChild(d);
    try{d.scrollIntoView({block:'nearest'})}catch(e){}
  }
  var lastSig='';
  function render(){
    var a=load();
    var sig=JSON.stringify(a.map(function(r){return r.title+'|'+r.text.slice(0,60)}));
    if(sig===lastSig&&document.getElementById('mygRecent'))return;
    lastSig=sig;
    var home=document.querySelector('.tile');
    var host=document.getElementById('mygRecent');
    if(!home){if(host)host.style.display='none';return}
    if(!host){
      host=document.createElement('div');host.id='mygRecent';
      home.parentNode.insertBefore(host,home);
    }
    if(!a.length){host.style.display='none';return}
    host.style.display='block';
    var rows=a.slice(0,5).map(function(r,i){
      return '<button class="myg-recent-row" data-i="'+i+'"><b>'+esc(r.title)+'</b><span>'+new Date(r.ts).toLocaleTimeString()+'</span></button>';
    }).join('');
    host.innerHTML='<h3>Recent calculations</h3><div class="myg-recent-list">'+rows+'</div>'+
      '<div class="myg-recent-actions"><button data-act="compare">Compare last two</button><button data-act="sheet">Print sheet</button></div>';
    host.onclick=function(e){
      var b=e.target.closest('button');if(!b)return;
      if(b.dataset.act==='compare'){
        var same=a.filter(function(r){return r.title===a[0].title}).slice(0,2);
        if(same.length<2){same=a.slice(0,2)}
        if(same.length<2)return;
        compare(same[0],same[1]);return;
      }
      if(b.dataset.act==='sheet'){sheet(a.slice(0,6),'Combined calculator sheet');return}
      var rec=a[parseInt(b.dataset.i,10)];
      if(rec&&rec.hash){location.hash=rec.hash;setTimeout(function(){location.reload()},120)}
    };
  }
  render();setInterval(render,3000);
  addEventListener('hashchange',function(){setTimeout(render,300)});
})();
