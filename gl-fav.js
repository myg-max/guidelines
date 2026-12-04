/* My Guidelines: favourites (star any guideline, find them under the Favourites tab). Saved on this device only (localStorage). */
(function(){
var KEY='glFavV1';
var tabsEl=document.getElementById('tabs'),listEl=document.getElementById('list'),qEl=document.getElementById('q'),subEl=document.getElementById('sub');
if(!tabsEl||!listEl||!qEl)return;
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}}
function put(m){try{localStorage.setItem(KEY,JSON.stringify(m))}catch(e){}}
function isFav(u){return !!load()[u]}
function countFav(){var m=load(),n=0;for(var k in m)if(m.hasOwnProperty(k))n++;return n}
function toggle(u){var m=load();if(m[u])delete m[u];else m[u]=1;put(m);return !!m[u]}
var favMode=false;
var st=document.createElement('style');
st.textContent='.fv-wrap{display:flex;align-items:stretch}'
+'.fv-wrap>a.r{flex:1;min-width:0}'
+'.fv-star{flex:none;align-self:center;min-width:44px;min-height:44px;border:0;background:transparent;color:#b8c2cc;font-size:26px;line-height:1;cursor:pointer;padding:0 2px 0 6px;font-family:inherit}'
+'.fv-star.on{color:#E8A317}'
+'.fv-tab{--c:#B97F10}';
document.head.appendChild(st);
function syncCount(){var b=document.getElementById('fvTab');if(b){var s=b.querySelector('small');if(s)s.textContent=countFav()}}
function starBtn(u){
 var b=document.createElement('button');b.type='button';b.className='fv-star';
 function paint(){var on=isFav(u);b.classList.toggle('on',on);b.textContent=on?'★':'☆';b.setAttribute('aria-pressed',on?'true':'false');var l=on?'Remove from favourites':'Add to favourites';b.setAttribute('aria-label',l);b.title=l}
 b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();toggle(u);paint();syncCount();if(favMode)render()});
 paint();return b}
function decorate(){
 listEl.querySelectorAll('a.r').forEach(function(a){
  if(a.parentNode&&a.parentNode.classList&&a.parentNode.classList.contains('fv-wrap'))return;
  var u=a.getAttribute('href');if(!u)return;
  var w=document.createElement('div');w.className='fv-wrap';
  a.parentNode.insertBefore(w,a);w.appendChild(a);w.appendChild(starBtn(u))})}
function paintFavList(){
 var m=load(),q=qEl.value.trim().toLowerCase(),out='',tot=0;
 TABS.forEach(function(t){
  var a=flat(t[0]).filter(function(i){return m[i.u]&&(!q||match(i,q))});
  if(!a.length)return;
  out+='<h3 class="k-'+t[0]+'">'+esc(t[1])+'</h3>';
  a.forEach(function(i){tot++;out+=row(i)})});
 if(!tot)out='<div class="none">'+(q?'No favourite matches &quot;'+esc(q)+'&quot;.':'No favourites yet.<br>Tap the star next to any guideline to keep it here.')+'</div>';
 listEl.innerHTML=out;
 var n=countFav();
 subEl.textContent=(q?tot+' matches · ':'')+n+' favourite'+(n==1?'':'s')+' · saved on this device only'}
function addFavTab(){
 var old=document.getElementById('fvTab');if(old)old.remove();
 var b=document.createElement('button');b.type='button';b.className='tab fv-tab'+(favMode?' on':'');b.id='fvTab';
 b.innerHTML='★ Favourites<small>'+countFav()+'</small>';
 b.addEventListener('click',function(){favMode=true;qEl.value='';render();window.scrollTo(0,0)});
 tabsEl.appendChild(b);
 tabsEl.querySelectorAll('.tab:not(.fv-tab)').forEach(function(t){
  if(t.getAttribute('data-fv'))return;t.setAttribute('data-fv','1');
  t.addEventListener('click',function(){if(favMode){favMode=false;render()}})})}
var origRender=window.render;
window.render=function(){
 origRender();
 addFavTab();
 if(favMode)paintFavList();
 decorate()};
qEl.oninput=function(){window.render()};
var oldBack=window.appBack;
window.appBack=function(){
 if(favMode){favMode=false;render();return true}
 return oldBack?oldBack():false};
render();
})();
