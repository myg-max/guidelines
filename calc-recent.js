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
    var head='<title>Compare results</title><meta name=viewport content="width=device-width,initial-scale=1"><style>body{font:13px/1.5 system-ui,sans-serif;padding:14px;color:#0d2b28}div.col{min-width:0;margin:0 0 14px}p{white-space:pre-wrap;padding:10px;border:1px solid #dfe6e4;border-radius:10px}h2{font-size:14px;margin:0 0 2px}small{color:#5b6b6a}</style>';
    var body=head+'<div class="col"><h2>'+esc(a.title)+'</h2><small>'+new Date(a.ts).toLocaleString()+'</small><p>'+esc(a.text)+'</p></div>'+
      '<div class="col"><h2>'+esc(b.title)+'</h2><small>'+new Date(b.ts).toLocaleString()+'</small><p>'+esc(b.text)+'</p></div>';
    openHTML(body);
  }
  /* no history strip: compare and print live in the calculator's own header */
  function mountActions(){
    try{
      if(!document.querySelector("iframe"))return;
      var back=document.querySelector("a.back");
      if(!back||!back.parentNode)return;
      if(document.getElementById("mygCalcActions"))return;
      var d=document.createElement("div");
      d.id="mygCalcActions";
      d.style.cssText="display:flex;gap:8px;margin:8px 0 2px;flex-wrap:wrap";
      var mk=function(label,act){
        var b=document.createElement("button");
        b.type="button";b.textContent=label;b.dataset.act=act;
        b.style.cssText="flex:0 0 auto;padding:8px 12px;border:1px solid #0d645c;border-radius:999px;background:#fff;color:#0d645c;font:700 12px/1 system-ui,sans-serif";
        return b;
      };
      d.appendChild(mk("Compare last two","compare"));
      d.appendChild(mk("Print sheet","sheet"));
      d.onclick=function(e){
        var b=e.target.closest("button");if(!b)return;
        var a=load();
        if(b.dataset.act==="compare"){
          if(a.length<2){b.textContent="Need two results";setTimeout(function(){b.textContent="Compare last two"},1600);return}
          var same=a.filter(function(r){return r.title===a[0].title}).slice(0,2);
          if(same.length<2)same=a.slice(0,2);
          compare(same[0],same[1]);return;
        }
        if(b.dataset.act==="sheet"){
          if(!a.length){b.textContent="No results yet";setTimeout(function(){b.textContent="Print sheet"},1600);return}
          sheet(a.slice(0,6),"Combined calculator sheet");
        }
      };
      back.parentNode.insertBefore(d,back.nextSibling);
    }catch(e){}
  }
  setInterval(mountActions,900);
  addEventListener("hashchange",function(){setTimeout(mountActions,300)});
  mountActions();
})();
