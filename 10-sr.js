/* Spaced repetition and missed-only review for the Part 3 viva question bank.
   Saved on this device only (localStorage). Rule: a question you mark partial or
   incorrect comes back for review after 1 day. Mark it correct and it returns once
   more after 1 week. Correct again and it leaves the list. */
(function(){
var KEY='p3VivaSrV1';
var DAY=24*60*60*1000, WEEK=7*DAY;
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}}
function put(m){try{localStorage.setItem(KEY,JSON.stringify(m))}catch(e){}}
function vkey(v){var t=String(v.q||''),h=5381;for(var i=0;i<t.length;i++){h=((h<<5)+h+t.charCodeAt(i))|0;}return 'v'+(h>>>0).toString(36);}
var missedOnly=false, dueOnly=false;

/* record every self-mark (capture phase: runs before the card advances) */
document.addEventListener('click',function(e){
  var b=e.target&&e.target.closest?e.target.closest('[data-viva-mark]'):null;
  if(!b)return;
  if(typeof viva==='undefined'||!viva||!viva.deck)return;
  var v=viva.deck[viva.pos];
  if(!v)return;
  var val=parseFloat(b.getAttribute('data-viva-mark'));
  var m=load(),k=vkey(v);
  if(val===1){
    var x=m[k];
    if(x){if(x.s>=2){delete m[k];}else{m[k]={s:2,d:Date.now()+WEEK};}}
  }else{
    m[k]={s:1,d:Date.now()+DAY};
  }
  put(m);
},true);

/* feed the chosen review mode into the round pool */
var oldPool=window.vivaPool;
window.vivaPool=function(){
  var p=oldPool.apply(this,arguments);
  var m=load(),now=Date.now();
  if(missedOnly)p=p.filter(function(v){return m[vkey(v)];});
  if(dueOnly)p=p.filter(function(v){var x=m[vkey(v)];return x&&x.d<=now;});
  return p;
};

/* add the two review chips to the viva home filters */
var oldHome=window.renderVivaHome;
window.renderVivaHome=function(){
  oldHome.apply(this,arguments);
  var sh=document.getElementById('viva-shuffle');
  if(!sh)return;
  var m=load(),now=Date.now(),tot=0,due=0;
  VIVA.forEach(function(v){var x=m[vkey(v)];if(x){tot++;if(x.d<=now)due++;}});
  var row=sh.parentNode;
  var mb=document.createElement('button');
  mb.type='button';mb.className='chip';mb.id='viva-missed-only';
  mb.textContent='Missed only ('+tot+')';
  mb.setAttribute('aria-pressed',missedOnly?'true':'false');
  mb.addEventListener('click',function(){missedOnly=!missedOnly;if(missedOnly)dueOnly=false;renderVivaHome();});
  var db=document.createElement('button');
  db.type='button';db.className='chip';db.id='viva-due-only';
  db.textContent='Due for review ('+due+')';
  db.setAttribute('aria-pressed',dueOnly?'true':'false');
  db.addEventListener('click',function(){dueOnly=!dueOnly;if(dueOnly)missedOnly=false;renderVivaHome();});
  row.appendChild(mb);row.appendChild(db);
  var note=document.createElement('p');
  note.style.cssText='font-size:.85rem;color:var(--ink-2);margin:0 0 14px;';
  note.textContent=tot===0
    ?'Questions you mark partial or incorrect are saved on this device and come back after 1 day, then 1 week.'
    :(dueOnly?'Showing the '+due+' question'+(due===1?'':'s')+' due for review now.':(missedOnly?'Showing all '+tot+' question'+(tot===1?'':'s')+' you have marked partial or incorrect.':tot+' missed question'+(tot===1?'':'s')+' saved on this device, '+due+' due for review now.'));
  row.parentNode.insertBefore(note,row.nextSibling);
};
renderVivaHome();
})();
