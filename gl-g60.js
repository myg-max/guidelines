/* Guideline in 60 seconds: banner on My Guidelines. Dated releases win: D lists (first Kuwait calendar day, card id); the latest entry whose day is today or past is shown. With no dated entry due, the cards in L cycle in list order by Kuwait calendar date. */
(function(){
var L=[{id:'g60-001',gl:'GTG 57',title:'Reduced Fetal Movements',n:5,img:'g60-001-gtg57.png',v:2},{id:'g60-002',gl:'GTG 63',title:'Antepartum Haemorrhage',n:6,img:'g60-002-gtg63.png',v:5},{id:'g60-003',gl:'NICE NG235 + WHO 2025',title:'Postpartum Haemorrhage',n:6,img:'g60-003-ng235.png',v:1}];
var R={'g60-004':{id:'g60-004',gl:'NICE NG207',title:'Induction from 41 Weeks',n:5,img:'g60-004-ng207.png',v:1},'g60-005':{id:'g60-005',gl:'NICE NG25',title:'Antenatal corticosteroids',n:5,img:'g60-005-ng25.png',v:1},'g60-006':{id:'g60-006',gl:'TOG 2026 review',title:'Azoospermia',n:5,img:'g60-006-azoospermia.png',v:1},'g60-007':{id:'g60-007',gl:'NICE NG257 + TOG 2026',title:'Unexplained infertility',n:5,img:'g60-007-unexplained-infertility.png',v:1},'g60-008':{id:'g60-008',gl:'NICE NG192',title:'Infection prevention at caesarean birth',n:5,img:'g60-008-caesarean-infection-prevention.png',v:1},'g60-009':{id:'g60-009',gl:'RCOG GTG 69',title:'Hyperemesis gravidarum',n:5,img:'g60-009-hyperemesis-gtg69.png',v:2},'g60-010':{id:'g60-010',gl:'NICE NG3',title:'After gestational diabetes',n:5,img:'g60-010-after-gestational-diabetes.png',v:1},'g60-011':{id:'g60-011',gl:'NICE NG133',title:'Pre-eclampsia: antenatal care',n:5,img:'g60-011-preeclampsia-antenatal-care.png',v:1},'g60-012':{id:'g60-012',gl:'NICE NG235',title:'Prelabour rupture of membranes at term',n:5,img:'g60-012-term-prelabour-rupture.png',v:1},'g60-013':{id:'g60-013',gl:'NICE NG126',title:'Pregnancy of unknown location',n:5,img:'g60-013-pregnancy-of-unknown-location.png',v:1},'g60-014':{id:'g60-014',gl:'NICE NG88',title:'Heavy menstrual bleeding',n:5,img:'g60-014-heavy-menstrual-bleeding.png',v:1},'g60-015':{id:'g60-015',gl:'NICE NG229',title:'Fetal monitoring in labour',n:5,img:'g60-015-fetal-monitoring-labour.png',v:1},'g60-016':{id:'g60-016',gl:'NICE NG73',title:'Endometriosis: suspect, scan, refer',n:5,img:'g60-016-endometriosis-ng73.png',v:1}};
var D=[{day:Date.UTC(2026,11,17)/86400000,id:'g60-004'},{day:Date.UTC(2026,11,18)/86400000,id:'g60-005'},{day:Date.UTC(2026,11,19)/86400000,id:'g60-006'},{day:Date.UTC(2026,11,20)/86400000,id:'g60-007'},{day:Date.UTC(2026,11,21)/86400000,id:'g60-008'},{day:Date.UTC(2026,11,22)/86400000,id:'g60-009'},{day:Date.UTC(2026,11,23)/86400000,id:'g60-010'},{day:Date.UTC(2026,11,24)/86400000,id:'g60-011'},{day:Date.UTC(2026,11,25)/86400000,id:'g60-012'},{day:Date.UTC(2026,11,26)/86400000,id:'g60-013'},{day:Date.UTC(2026,11,27)/86400000,id:'g60-014'},{day:Date.UTC(2026,11,28)/86400000,id:'g60-015'},{day:Date.UTC(2026,11,29)/86400000,id:'g60-016'}];
var KEY='gl_g60_closed_day',m=document.getElementById('list');if(!L.length||!m||!m.parentNode)return;
var DAY=86400000,START=Date.UTC(2026,11,10)/DAY;
var renderedDay=null,banner=null,dismissed=null;
function localDay(){var t=new Date(Date.now()+10800000);return Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate())/DAY}
function pick(day){for(var k=D.length-1;k>=0;k--)if(D[k].day<=day)return R[D[k].id];var i=((day-START)%L.length+L.length)%L.length;return L[i]}
var st=document.createElement('style');st.textContent='.g60{display:flex;gap:12px;align-items:center;margin:10px 12px 4px;padding:10px 12px 10px 10px;background:#fff;border-radius:14px;box-shadow:0 1px 4px #0003;border-left:5px solid #0e9488;color:#1c2733;position:relative}.g60 img{width:56px;height:70px;object-fit:cover;object-position:top;border-radius:8px;border:1px solid #d5dde6;flex:none}.g60 .k{font:800 10.5px system-ui,sans-serif;letter-spacing:.1em;color:#0e9488}.g60 .t{font:700 15.5px/1.25 system-ui,sans-serif;margin:2px 0}.g60 .s{font:12.5px system-ui,sans-serif;color:#5d6f84}.g60 .b{flex:none;font:700 12.5px system-ui,sans-serif;color:#fff;background:#12355B;border:0;border-radius:999px;padding:8px 12px;cursor:pointer}.g60 .x{position:absolute;top:2px;right:6px;border:0;background:none;color:#8a98a8;font-size:18px;cursor:pointer;line-height:1}.g60o{position:fixed;inset:0;background:#000c;z-index:99999;display:flex;align-items:center;justify-content:center;padding:10px}.g60o img{max-width:100%;max-height:100%;border-radius:10px}';
document.head.appendChild(st);
function renderDaily(){
 var day=localDay();if(day===renderedDay)return;
 renderedDay=day;if(banner){banner.remove();banner=null}
 var c=pick(day);
 var token=String(day);if(dismissed===token)return;
 try{if(localStorage.getItem(KEY)===token)return}catch(e){}
var d=document.createElement('div');d.className='g60';
d.innerHTML='<img alt="" src="'+c.img+'?v='+c.v+'"><div style="flex:1;min-width:0"><div class="k">GUIDELINE IN 60 SECONDS</div><div class="t">'+c.title+'</div><div class="s">'+c.gl+' - the top '+c.n+' points</div></div><button type="button" class="b">View card</button><button type="button" class="x" aria-label="Close">\u00d7</button>';
d.querySelector('.b').onclick=function(){var o=document.createElement('div');o.className='g60o';o.innerHTML='<img alt="Guideline in 60 seconds: '+c.title+'" src="'+c.img+'?v='+c.v+'">';o.onclick=function(){o.remove()};document.body.appendChild(o)};
d.querySelector('.x').onclick=function(){dismissed=token;try{localStorage.setItem(KEY,token)}catch(e){}d.remove();banner=null};
m.parentNode.insertBefore(d,m);banner=d;
}
renderDaily();
setInterval(renderDaily,30000);
window.addEventListener('pageshow',renderDaily);
document.addEventListener('visibilitychange',function(){if(!document.hidden)renderDaily()});
})();
