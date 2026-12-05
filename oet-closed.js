/* Shared closed screen for the OET tools: the tool is temporarily unavailable.
   Owner access only: a whitelisted owner Gmail opens the tool from the Owner sign-in link. */
(function(){
function isOwn(v){var x=5381,i;v=String(v||"").toLowerCase();for(i=0;i<v.length;i++)x=(x*33+v.charCodeAt(i))|0;return x===219282474||x===-1318872269||x===258917994}
var KEY="gl_oet_owner";
function esc(s){return String(s).replace(/[&<>]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})}
function unlocked(){try{return isOwn(localStorage.getItem(KEY))}catch(e){return false}}
if(unlocked())return;
if("serviceWorker" in navigator){try{navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){r.unregister()})})}catch(e){}}
if(window.caches&&caches.keys){try{caches.keys().then(function(ks){ks.forEach(function(k){if(k.indexOf("oet")===0)caches.delete(k)})})}catch(e){}}
function NAME(){return document.title||"This tool"}
var st=document.createElement("style");
st.textContent="#glclosed{position:fixed;inset:0;z-index:99999;background:#f3f6fa;display:flex;align-items:flex-start;justify-content:center;padding:34px 16px;overflow:auto;font-family:sans-serif;color:#1c2733}"
+"#glclosed .box{background:#fff;border-radius:16px;padding:24px 20px;max-width:420px;width:100%;box-shadow:0 2px 14px rgba(18,53,91,.15);text-align:center}"
+"#glclosed h1{margin:0 0 2px;font-size:22px;color:#12355B!important;background:none!important;padding:0!important;border:0!important;border-radius:0!important;box-shadow:none!important}"
+"#glclosed .by{font-size:12px;color:#6b7886;margin-bottom:14px}"
+"#glclosed p{font-size:15px;line-height:1.5;margin:8px 0}"
+"#glclosed input{width:100%;box-sizing:border-box;font:inherit;font-size:15px;padding:12px;border:2px solid #dbe5ee;border-radius:10px;margin:6px 0}"
+"#glclosed button{font:inherit;font-size:16px;font-weight:700;border:0;border-radius:12px;padding:14px 16px;width:100%;margin:8px 0;background:#12355B;color:#fff;cursor:pointer}"
+"#glclosed .own{display:inline-block;margin-top:14px;font-size:12px;color:#8a97a8;cursor:pointer;text-decoration:underline}";
(document.head||document.documentElement).appendChild(st);
function closed(){
 var g=document.getElementById("glclosed");
 if(!g){g=document.createElement("div");g.id="glclosed";(document.body||document.documentElement).appendChild(g)}
 g.innerHTML='<div class="box"><a href="https://myg-max.github.io/#tools" style="display:block;color:#5c6a7c;font-size:13px;font-weight:700;text-decoration:none;margin:0 0 10px">🧰 More Tools by Dr. Mostafa ElGendy</a><h1>'+esc(NAME())+'</h1><div class="by">Made by Dr. Mostafa ElGendy, MRCOG</div>'
 +'<p>This tool is temporarily unavailable.</p><p>Please check back later.</p>'
 +'<span class="own" id="glown">Owner sign in</span></div>';
 g.querySelector("#glown").onclick=function(){ask(g)};
 wtMount();
}
function wtMount(){var WM={'14-og-calculators':'obstetrics-calculators'};var m=location.pathname.match(/([^\/]+?)(?:\.html)?$/),k=m&&WM[m[1]];if(!k||!document.querySelector('#glclosed .by'))return;if(!document.getElementById('wtfix')){var fx=document.createElement('style');fx.id='wtfix';fx.textContent='#glclosed .wt-b{background:linear-gradient(135deg,#ff3d54,#ff8a00)!important;color:#fff!important;width:100%!important;margin:12px 0 4px!important}#glclosed .wt-b i{background:#fff!important;color:#ff3d54!important;width:32px;height:32px;margin:0}';document.head.appendChild(fx)}var go=function(){if(window.WT&&!document.querySelector('#glclosed .wt-b'))WT.mount({after:'#glclosed .by',src:'/promo/'+k+'.mp4',poster:'/promo/'+k+'.jpg',size:'big',sub:'1-minute app description'})};if(window.WT)go();else if(!window.__wtl){window.__wtl=1;var sc=document.createElement('script');sc.src='/watch-this.js';sc.onload=go;document.head.appendChild(sc)}else setTimeout(go,700)}

function ask(g){
 var box=g.querySelector(".box");
 box.innerHTML='<a href="https://myg-max.github.io/#tools" style="display:block;color:#5c6a7c;font-size:13px;font-weight:700;text-decoration:none;margin:0 0 10px">🧰 More Tools by Dr. Mostafa ElGendy</a><h1>'+esc(NAME())+'</h1><div class="by">Made by Dr. Mostafa ElGendy, MRCOG</div>'
 +'<p>Sign in with the owner Gmail.</p>'
 +'<input id="glem" type="email" placeholder="name@gmail.com" autocomplete="email">'
 +'<button id="glgo">Continue</button>';
 var em=box.querySelector("#glem");em.focus();
 var go=function(){var v=(em.value||"").toLowerCase().trim();
  if(isOwn(v)){try{localStorage.setItem(KEY,v)}catch(e){}location.reload()}
  else{closed()}};
 box.querySelector("#glgo").onclick=go;
 em.onkeydown=function(e){if(e.key==="Enter")go()};
}
function start(){closed()}
if(!document.body){document.addEventListener("DOMContentLoaded",start)}else{start()}
})();
