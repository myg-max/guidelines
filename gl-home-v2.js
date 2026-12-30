/* My Guidelines home v2: slim pinned header (search buttons row, action row, tabs),
   collapsed search field, compact actions, glowing what's-new dot. */
(function(){
'use strict';
var CSS=[
 'header{position:sticky!important;top:0;z-index:60;background:#12355B;padding:4px 0 3px!important;box-shadow:0 2px 6px rgba(0,0,0,.18)}',
 'header h1{font-size:15px!important;line-height:1.1}',
 '#sub{font-size:10px!important}',
 '.hv-row{display:flex;gap:3px;margin:4px 2px 0;flex-wrap:nowrap}',
 '.hv-b{display:inline-flex;align-items:center;justify-content:center;gap:4px;flex:1 1 auto;min-width:max-content;height:28px;padding:0 5px;letter-spacing:-.2px;border-radius:7px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.14);color:#fff;font:700 9.5px/26px system-ui,sans-serif;white-space:nowrap;overflow:visible;cursor:pointer}',
 '.hv-b.on{background:#fff;color:#12355B;border-color:#fff}',
 '.hv-b svg{width:12px;height:12px;flex:0 0 auto;display:block}',
 '.hv-b.blue{background:#1B6F8A;border-color:#155a70;color:#fff}',
 '.hv-b.indigo{background:#4B4FA8;border-color:#3b3f8a;color:#fff}',
 '.hv-b.green{background:#0E6B4F;border-color:#0a553f;color:#fff}',
 '.hv-b.red{background:#C62828;border-color:#8E1F1F;color:#fff}',
 '.hv-panel{display:none;margin:4px 2px 0}',
 '.hv-panel.open{display:block}',
 '#q{width:100%;box-sizing:border-box;height:32px;font-size:13px}',
 '.hv-in{width:100%;box-sizing:border-box;height:32px;font-size:13px;border-radius:8px;border:0;padding:0 10px;outline:none}',
 '#hvAppsOut{max-height:132px;overflow:auto;margin:4px 0 0;background:#fff;border-radius:8px;padding:1px 7px}',
 '#hvAppsOut .hv-sec{font-size:8.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#0e6b6e;padding:6px 1px 1px}',
 '#hvAppsOut .hv-hit{display:block;padding:6px 1px;border-bottom:1px solid #e6ecf2;text-decoration:none;color:#12355B}',
 '#hvAppsOut .hv-hit:last-child{border-bottom:0}',
 '#hvAppsOut .hv-t{font-size:11.5px;font-weight:700;line-height:1.25;display:block}',
 '#hvAppsOut .hv-m{font-size:9.5px;color:#5a6b7a;display:block;margin-top:1px}',
 '#hvAppsOut .hv-empty{font-size:10.5px;color:#5a6b7a;padding:9px 1px}',
 '.myg-install-tip{display:none!important}',
 '#apRow{display:none!important}',
 '#list .alert{display:none!important}',
 '#hvDot{display:inline-block;vertical-align:middle;margin-left:7px;width:9px;height:9px;border-radius:50%;background:#FFC107;box-shadow:0 0 7px 2px rgba(255,193,7,.9);border:1px solid #fff;cursor:pointer}',
 'header{position:sticky!important}',
 '.fv-wrap{gap:0!important}',
 '.rt-b{min-width:26px!important;min-height:30px!important;padding:0 1px!important;font-size:0!important;line-height:0!important}',
 '.rt-b svg{width:13px!important;height:13px!important}',
 '.fv-star{min-width:26px!important;min-height:30px!important;font-size:17px!important;padding:0!important;line-height:1!important}',
 '.x-wa{min-height:26px!important;margin:4px 0!important;padding:3px 10px!important;border-radius:8px!important;font-size:11px!important;gap:5px!important;line-height:1.25!important}',
 '#xCount{font-size:10px!important;margin:3px 0!important}',
 'footer{font-size:10px!important;padding:3px 8px 6px!important;margin:2px 0 0!important;line-height:1.35!important}',
 'footer *{font-size:10px!important;margin:0!important}',
 '.g60{display:none!important}',
 '.g60{margin:4px 10px 2px!important;padding:9px 10px 9px 9px!important;border-radius:12px!important}',
 '.g60 img{width:46px!important;height:58px!important}',
 '.g60 .k{font-size:9px!important;letter-spacing:.07em!important;white-space:nowrap!important}',
 '.g60 .k.hasico{display:flex;align-items:center;gap:4px}',
 '.g60 .k svg{width:12px;height:12px;flex:0 0 auto;color:#0e9488}',
 '.g60 .t{font-size:14.5px!important;line-height:1.22!important}',
 '.g60 .s{font-size:11px!important}',
 '.g60 .b{height:26px!important;min-height:0!important;padding:0 10px!important;font-size:11.5px!important;line-height:24px!important}',
 '#hvG60Panel{padding:4px 2px 0}',
 '#hvG60Panel .hv-g60img{display:block;width:100%;max-height:44vh;object-fit:contain;border-radius:9px;background:#fff}',
 '#hvG60Panel .hv-g60row{display:flex;justify-content:flex-end;margin-top:4px}',
 '#hvG60Panel .hv-g60btn{display:inline-flex;align-items:center;justify-content:center;text-decoration:none;margin-left:6px;height:24px;padding:0 10px;border-radius:7px;border:1px solid rgba(255,255,255,.5);background:rgba(255,255,255,.16);color:#fff;font:700 10.5px system-ui,sans-serif;cursor:pointer}',
 '#hvRefreshTop{display:inline-flex;align-items:center;justify-content:center;width:21px;height:21px;min-height:0;padding:0;margin-left:6px;border-radius:50%;border:1px solid #8E1F1F;background:#C62828;color:#fff;vertical-align:middle;cursor:pointer;line-height:0;box-shadow:0 1px 3px rgba(0,0,0,.35)}',
 '#hvRefreshTop svg{width:12px;height:12px;display:block}',
 '#hvExitTop{display:inline-flex;align-items:center;justify-content:center;width:21px;height:21px;min-height:0;padding:0;margin-left:5px;border-radius:50%;border:1px solid rgba(255,255,255,.55);background:rgba(255,255,255,.18);color:#fff;vertical-align:middle;cursor:pointer;line-height:0}',
 '#hvExitTop svg{width:12px;height:12px;display:block}',
 '#hvTopRight{position:absolute;top:5px;right:10px;display:flex;align-items:center;gap:6px;z-index:3}',
 '#hvTopRight #hvRefreshTop,#hvTopRight #hvExitTop{margin-left:0}',
 '#hvExitNote{position:fixed;left:50%;transform:translateX(-50%);top:52px;z-index:9999;background:#12355B;color:#fff;font:600 12px system-ui,sans-serif;padding:9px 14px;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.3)}',
 '.hv-wrap{position:relative}'
].join('');
function css(){if(document.getElementById('hvCss'))return;var s=document.createElement('style');s.id='hvCss';s.textContent=CSS;document.head.appendChild(s)}
var TOOLS_BTN=null;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function btn(c,t,fn){var b=el('button','hv-b '+c,t);b.type='button';b.addEventListener('click',fn);return b}
function ibtn(c,svg,t,fn){var b=el('button','hv-b '+c);b.type='button';b.innerHTML=svg+'<span>'+t+'</span>';b.addEventListener('click',fn);return b}
var IC={
 install:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v10"/><path d="M8 9.5l4 4 4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>',
 tools:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/></svg>',
 calendar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13.6" r="7.4"/><path d="M12 9.8v3.9l2.6 1.6"/><path d="M9.4 2.6h5.2"/><path d="M12 2.6v2.2"/><path d="M18.6 6.6l1.3-1.3"/></svg>',
 refresh:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 12a8.5 8.5 0 1 1-2.5-6"/><path d="M20.5 3.5v5h-5"/></svg>'
};
function ensure(){
 var header=document.querySelector('header');if(!header)return null;
 if(document.getElementById('hvRowA'))return header;
 css();
 var q=document.getElementById('q');
 var deep=document.getElementById('deepq');
 var tabs=document.getElementById('tabs');
 var rowA=el('div','hv-row');rowA.id='hvRowA';
 var titlePanel=el('div','hv-panel');titlePanel.id='hvTitlePanel';
 var deepPanel=el('div','hv-panel');deepPanel.id='hvDeepPanel';
 var appsPanel=el('div','hv-panel');appsPanel.id='hvAppsPanel';
 var recentPanel=el('div','hv-panel');recentPanel.id='hvRecentPanel';
 var g60Panel=el('div','hv-panel');g60Panel.id='hvG60Panel';
   collapsed search field, compact actions, glowing what's-new dot. */
(function(){
'use strict';
var CSS=[
 'header{position:sticky!important;top:0;z-index:60;background:#12355B;padding:4px 0 3px!important;box-shadow:0 2px 6px rgba(0,0,0,.18)}',
 'header h1{font-size:15px!important;line-height:1.1}',
 '#sub{font-size:10px!important}',
 '.hv-row{display:flex;gap:3px;margin:4px 2px 0;flex-wrap:nowrap}',
 '.hv-b{display:inline-flex;align-items:center;justify-content:center;gap:4px;flex:1 1 auto;min-width:max-content;height:28px;padding:0 5px;letter-spacing:-.2px;border-radius:7px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.14);color:#fff;font:700 9.5px/26px system-ui,sans-serif;white-space:nowrap;overflow:visible;cursor:pointer}',
 '.hv-b.on{background:#fff;color:#12355B;border-color:#fff}',
 '.hv-b svg{width:12px;height:12px;flex:0 0 auto;display:block}',
 '.hv-b.blue{background:#1B6F8A;border-color:#155a70;color:#fff}',
 '.hv-b.indigo{background:#4B4FA8;border-color:#3b3f8a;color:#fff}',
 '.hv-b.green{background:#0E6B4F;border-color:#0a553f;color:#fff}',
 '.hv-b.red{background:#C62828;border-color:#8E1F1F;color:#fff}',
 '.hv-panel{display:none;margin:4px 2px 0}',
 '.hv-panel.open{display:block}',
 '#q{width:100%;box-sizing:border-box;height:32px;font-size:13px}',
 '.hv-in{width:100%;box-sizing:border-box;height:32px;font-size:13px;border-radius:8px;border:0;padding:0 10px;outline:none}',
 '#hvAppsOut{max-height:132px;overflow:auto;margin:4px 0 0;background:#fff;border-radius:8px;padding:1px 7px}',
 '#hvAppsOut .hv-sec{font-size:8.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#0e6b6e;padding:6px 1px 1px}',
 '#hvAppsOut .hv-hit{display:block;padding:6px 1px;border-bottom:1px solid #e6ecf2;text-decoration:none;color:#12355B}',
 '#hvAppsOut .hv-hit:last-child{border-bottom:0}',
 '#hvAppsOut .hv-t{font-size:11.5px;font-weight:700;line-height:1.25;display:block}',
 '#hvAppsOut .hv-m{font-size:9.5px;color:#5a6b7a;display:block;margin-top:1px}',
 '#hvAppsOut .hv-empty{font-size:10.5px;color:#5a6b7a;padding:9px 1px}',
 '.myg-install-tip{display:none!important}',
 '#apRow{display:none!important}',
 '#list .alert{display:none!important}',
 '#hvDot{display:inline-block;vertical-align:middle;margin-left:7px;width:9px;height:9px;border-radius:50%;background:#FFC107;box-shadow:0 0 7px 2px rgba(255,193,7,.9);border:1px solid #fff;cursor:pointer}',
 'header{position:sticky!important}',
 '.fv-wrap{gap:0!important}',
 '.rt-b{min-width:26px!important;min-height:30px!important;padding:0 1px!important;font-size:0!important;line-height:0!important}',
 '.rt-b svg{width:13px!important;height:13px!important}',
 '.fv-star{min-width:26px!important;min-height:30px!important;font-size:17px!important;padding:0!important;line-height:1!important}',
 '.x-wa{min-height:26px!important;margin:4px 0!important;padding:3px 10px!important;border-radius:8px!important;font-size:11px!important;gap:5px!important;line-height:1.25!important}',
 '#xCount{font-size:10px!important;margin:3px 0!important}',
 'footer{font-size:10px!important;padding:3px 8px 6px!important;margin:2px 0 0!important;line-height:1.35!important}',
 'footer *{font-size:10px!important;margin:0!important}',
 '.g60{display:none!important}',
 '.g60{margin:4px 10px 2px!important;padding:9px 10px 9px 9px!important;border-radius:12px!important}',
 '.g60 img{width:46px!important;height:58px!important}',
 '.g60 .k{font-size:9px!important;letter-spacing:.07em!important;white-space:nowrap!important}',
 '.g60 .k.hasico{display:flex;align-items:center;gap:4px}',
 '.g60 .k svg{width:12px;height:12px;flex:0 0 auto;color:#0e9488}',
 '.g60 .t{font-size:14.5px!important;line-height:1.22!important}',
 '.g60 .s{font-size:11px!important}',
 '.g60 .b{height:26px!important;min-height:0!important;padding:0 10px!important;font-size:11.5px!important;line-height:24px!important}',
 '#hvG60Panel{padding:4px 2px 0}',
 '#hvG60Panel .hv-g60img{display:block;width:100%;max-height:44vh;object-fit:contain;border-radius:9px;background:#fff}',
 '#hvG60Panel .hv-g60row{display:flex;justify-content:flex-end;margin-top:4px}',
 '#hvG60Panel .hv-g60btn{display:inline-flex;align-items:center;justify-content:center;text-decoration:none;margin-left:6px;height:24px;padding:0 10px;border-radius:7px;border:1px solid rgba(255,255,255,.5);background:rgba(255,255,255,.16);color:#fff;font:700 10.5px system-ui,sans-serif;cursor:pointer}',
 '#hvRefreshTop{display:inline-flex;align-items:center;justify-content:center;width:21px;height:21px;min-height:0;padding:0;margin-left:6px;border-radius:50%;border:1px solid #8E1F1F;background:#C62828;color:#fff;vertical-align:middle;cursor:pointer;line-height:0;box-shadow:0 1px 3px rgba(0,0,0,.35)}',
 '#hvRefreshTop svg{width:12px;height:12px;display:block}',
 '#hvTopRight{position:absolute;top:5px;right:10px;display:flex;align-items:center;gap:6px;z-index:3}',
 '#hvTopRight #hvRefreshTop{margin-left:0}',
 '.hv-wrap{position:relative}'
].join('');
function css(){if(document.getElementById('hvCss'))return;var s=document.createElement('style');s.id='hvCss';s.textContent=CSS;document.head.appendChild(s)}
var TOOLS_BTN=null;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function btn(c,t,fn){var b=el('button','hv-b '+c,t);b.type='button';b.addEventListener('click',fn);return b}
function ibtn(c,svg,t,fn){var b=el('button','hv-b '+c);b.type='button';b.innerHTML=svg+'<span>'+t+'</span>';b.addEventListener('click',fn);return b}
var IC={
 install:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v10"/><path d="M8 9.5l4 4 4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>',
 tools:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/></svg>',
 calendar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13.6" r="7.4"/><path d="M12 9.8v3.9l2.6 1.6"/><path d="M9.4 2.6h5.2"/><path d="M12 2.6v2.2"/><path d="M18.6 6.6l1.3-1.3"/></svg>',
 refresh:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 12a8.5 8.5 0 1 1-2.5-6"/><path d="M20.5 3.5v5h-5"/></svg>'
};
function ensure(){
 var header=document.querySelector('header');if(!header)return null;
 if(document.getElementById('hvRowA'))return header;
 css();
 var q=document.getElementById('q');
 var deep=document.getElementById('deepq');
 var tabs=document.getElementById('tabs');
 var rowA=el('div','hv-row');rowA.id='hvRowA';
 var titlePanel=el('div','hv-panel');titlePanel.id='hvTitlePanel';
 var deepPanel=el('div','hv-panel');deepPanel.id='hvDeepPanel';
 var appsPanel=el('div','hv-panel');appsPanel.id='hvAppsPanel';
 var recentPanel=el('div','hv-panel');recentPanel.id='hvRecentPanel';
 var g60Panel=el('div','hv-panel');g60Panel.id='hvG60Panel';
 var PANELS=[titlePanel,deepPanel,appsPanel,recentPanel,g60Panel];
 var tsb=btn('','Title search',function(){if(deep)deep.checked=false;var o=openPanel(titlePanel,tsb);if(q&&q.value)q.dispatchEvent(new Event('input',{bubbles:true}));if(o&&q)setTimeout(function(){q.focus()},30)});
 var dsb=btn('','Deep search',function(){var o=openPanel(deepPanel,dsb);if(o){if(deep)deep.checked=true;dsb.classList.add('on');if(q&&q.value)deepIn.value=q.value;setTimeout(function(){deepIn.focus()},30)}});
 var asb=btn('','Search along apps',function(){if(openPanel(appsPanel,asb)){setTimeout(function(){appsIn.focus();renderApps()},30)}});
 var rb=btn('','Recently opened',function(){if(openPanel(recentPanel,rb)){var r=document.getElementById('gl-recent');if(r)r.open=true}});
 rowA.appendChild(tsb);rowA.appendChild(dsb);rowA.appendChild(asb);rowA.appendChild(rb);
 var BTNS=[tsb,dsb,asb,rb];
 function openPanel(panel,b){
  var willOpen=!panel.classList.contains('open');
  for(var i=0;i<PANELS.length;i++)PANELS[i].classList.remove('open');
  for(var j=0;j<BTNS.length;j++)BTNS[j].classList.remove('on');
  if(willOpen){panel.classList.add('open');b.classList.add('on')}
  if(panel!==recentPanel){var r0=document.getElementById('gl-recent');if(r0)r0.open=false}
  return willOpen;
 }
 var rowB=el('div','hv-row');rowB.id='hvRowB';
 var ib=ibtn('blue',IC.install,'Install app',function(){var i=document.querySelector('.myg-install-action');if(i)i.click()});
 rowB.appendChild(ib);
 var gb=ibtn('green',IC.calendar,'Daily G60 card',function(){if(openPanel(g60Panel,gb))fillG60()});
 rowB.appendChild(gb);
 var toolsBtn=ibtn('indigo',IC.tools,'More tools',function(e){
  if(e&&e.stopPropagation)e.stopPropagation();
  if(inAppsMode()){exitAppsMode();toolsBtn.classList.remove('on')}
  else{var a=document.getElementById('apBtn');if(a){a.click();toolsBtn.classList.add('on')}}
 });
 rowB.appendChild(toolsBtn);TOOLS_BTN=toolsBtn;
 document.addEventListener('click',function(e){
  if(!toolsBtn.classList.contains('on'))return;
  if(e.target===toolsBtn||toolsBtn.contains(e.target))return;
  if(e.target.closest&&(e.target.closest('#list')||e.target.closest('#tabs')))return;
  if(inAppsMode()){exitAppsMode();toolsBtn.classList.remove('on')}
 },true);
 header.insertBefore(rowA,tabs);
 header.insertBefore(titlePanel,tabs);
 header.insertBefore(deepPanel,tabs);
 header.insertBefore(appsPanel,tabs);
 header.insertBefore(recentPanel,tabs);
 header.insertBefore(g60Panel,tabs);
 header.insertBefore(rowB,tabs);
 if(q)titlePanel.appendChild(q);

 /* deep search field: drives the same #q input with deep mode on */
 var deepIn=el('input','hv-in');deepIn.type='search';deepIn.id='hvDeepIn';
 deepIn.placeholder='Search inside key points, content & Pearls';deepIn.autocomplete='off';
 deepIn.addEventListener('input',function(){if(deep)deep.checked=true;if(q){q.value=deepIn.value;q.dispatchEvent(new Event('input',{bubbles:true}))}});
 deepPanel.appendChild(deepIn);

 /* search along apps: inline field over apps, guidelines, drugs and question banks */
 var appsIn=el('input','hv-in');appsIn.type='search';appsIn.id='hvAppsIn';
 appsIn.placeholder='Search apps, drugs & questions';appsIn.autocomplete='off';
 var appsOut=el('div','');appsOut.id='hvAppsOut';
 appsPanel.appendChild(appsIn);appsPanel.appendChild(appsOut);
 var idxState=0,idxWait=[];
 function loadIdx(){
  if(window.SIDX)return true;
  idxWait.push(renderApps);
  if(idxState)return false;
  idxState=1;
  var sc=document.createElement('script');sc.src='search-index.js';
  sc.onload=sc.onerror=function(){var w=idxWait.slice();idxWait.length=0;for(var i=0;i<w.length;i++){try{w[i]()}catch(e){}}};
  document.head.appendChild(sc);
  return false;
 }
 var BANKN={1:{n:'Part 1 bank',u:'15-mrcog-part1-question-bank.html'},2:{n:'Part 2 bank',u:'9-mrcog-question-bank.html'}};
 var SECN={gtg:'Green-top',nice:'NICE',tog:'TOG',sip:'SIP',pil:'Patient leaflet',cosrh:'CoSRH / FSRH',bashh:'BASHH',consent:'Consent advice'};
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function cut(s,n){s=String(s);return s.length>n?s.slice(0,n-1)+'\u2026':s}
 function aHit(t,u,m){return '<a class="hv-hit" href="'+esc(u)+'"><span class="hv-t">'+esc(cut(t,96))+'</span>'+(m?'<span class="hv-m">'+esc(m)+'</span>':'')+'</a>'}
 function renderApps(){
  var X=window.SIDX;
  if(!X){if(!loadIdx())appsOut.innerHTML='<div class="hv-empty">Loading search\u2026</div>';return}
  var v=(appsIn.value||'').trim().toLowerCase();
  if(!v){appsOut.innerHTML='';return}
  var ts=v.split(/\s+/).filter(Boolean);
  function m(t){t=String(t).toLowerCase();for(var i=0;i<ts.length;i++){if(t.indexOf(ts[i])<0)return false}return true}
  var h='',CAP=3;
  function sec(t){h+='<div class="hv-sec">'+t+'</div>'}
  var ra=(X.apps||[]).filter(function(a){return m(a.t+' '+a.u)});
  if(ra.length){sec('Apps');ra.slice(0,CAP).forEach(function(a){h+=aHit(a.t,a.u,'')})}
  var rg=(X.g||[]).filter(function(x){return m(x.t+' '+x.n+' '+(SECN[x.s]||x.s)+' '+x.l)});
  if(rg.length){sec('Guidelines');rg.slice(0,CAP).forEach(function(x){h+=aHit(x.t,x.u,((SECN[x.s]||x.s)+(x.n?' '+x.n:''))+' \u00b7 '+x.l)})}
  var rd=(X.d||[]).filter(function(x){return m(x.n+' '+x.a+' '+x.c)});
  if(rd.length){sec('Drugs');rd.slice(0,CAP).forEach(function(x){h+=aHit(x.n,'1-pregnancy-breastfeeding-drug-reference.html',String(x.c||'').toLowerCase()+(x.a?' \u00b7 '+x.a:''))})}
  var rq=(X.q||[]).filter(function(x){return m(x.q+' '+x.t)});
  if(rq.length){sec('Questions');rq.slice(0,CAP).forEach(function(x){var b=BANKN[x.b]||BANKN[1];h+=aHit(x.q,b.u,b.n+' \u00b7 '+x.t)})}
  appsOut.innerHTML=h||('<div class="hv-empty">Nothing found for \u201c'+esc(appsIn.value.trim())+'\u201d</div>');
 }
 function fillG60(){
  var src='',cap='';
  var gi=document.querySelector('.g60 img');
  if(gi&&gi.getAttribute('src'))src=gi.getAttribute('src');
  var gt=document.querySelector('.g60 .t');if(gt)cap=gt.textContent||'';
  g60Panel.innerHTML='';
  if(!src){g60Panel.appendChild(el('div','hv-empty','No card for today yet.'));return}
  var im=document.createElement('img');im.src=src;im.alt=cap;im.className='hv-g60img';
  var row=el('div','hv-g60row');
  var d=new Date(),pad=function(n){return (n<10?'0':'')+n};
  var fn='g60-'+d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+'.png';
  var sv=document.createElement('a');sv.className='hv-g60btn';sv.textContent='Save';
  sv.href=src;sv.setAttribute('download',fn);sv.setAttribute('title','Save '+fn);
  sv.addEventListener('click',function(){sv.setAttribute('download',fn)});
  var full=el('button','hv-g60btn','Open full card');full.type='button';
  full.addEventListener('click',function(){var b=document.querySelector('.g60 .b');if(b)b.click()});
  row.appendChild(sv);row.appendChild(full);
  g60Panel.appendChild(im);g60Panel.appendChild(row);
 }
 var appT=null;
 appsIn.addEventListener('input',function(){clearTimeout(appT);appT=setTimeout(renderApps,120)});
 appsIn.addEventListener('focus',function(){loadIdx()});

 var dot=el('span','');dot.id='hvDot';dot.title='What is new';dot.setAttribute('role','button');dot.setAttribute('aria-label','What is new');
 dot.addEventListener('click',function(){var n=document.getElementById('glnws');if(n)n.click();dot.style.display='none'});
 var sub=document.getElementById('sub');
 var rf=el('button','');rf.id='hvRefreshTop';rf.type='button';rf.title='Refresh';rf.setAttribute('aria-label','Refresh');
 rf.innerHTML=IC.refresh;
 rf.addEventListener('click',function(){var r=document.getElementById('refresh');if(r)r.click()});
 var tr=document.createElement('div');tr.id='hvTopRight';
 tr.appendChild(dot);tr.appendChild(rf);
 header.appendChild(tr);
 function adoptExit(){
  var e=document.getElementById('hvExitTop');
  if(e&&e.parentNode!==tr){e.style.marginLeft='0';tr.appendChild(e)}
 }
 adoptExit();setTimeout(adoptExit,400);setTimeout(adoptExit,1500);
 if(window.MutationObserver&&header)new MutationObserver(adoptExit).observe(header,{childList:true,subtree:true});
 return header;
}
function inAppsMode(){var l=document.getElementById('list');if(!l)return false;var h=l.querySelector('h3');return !!(h&&/More tools by Dr/i.test(h.textContent||''))}
function exitAppsMode(){var t=document.querySelector('#tabs .tab.on:not(.fv-tab)')||document.querySelector('#tabs .tab:not(.fv-tab)');if(t){t.click();return true}return false}
function maintain(){
 var deepLabel=null,q=document.getElementById('q');
 
 var labs=document.querySelectorAll('header label');for(var i=0;i<labs.length;i++){if(labs[i].querySelector('#deepq'))labs[i].style.display='none'}
 var links=document.querySelectorAll('header div[style*="justify-content:space-between"]');for(var j=0;j<links.length;j++)links[j].style.display='none';
 var dets=document.querySelectorAll('header details');for(var k=0;k<dets.length;k++){if((dets[k].textContent||'').indexOf('Pregnancy calculator')>-1)dets[k].style.display='none'}
 var rpanel=document.getElementById('hvRecentPanel');
 var rc=document.getElementById('gl-recent');
 if(rc&&rpanel&&rc.parentNode!==rpanel){rpanel.appendChild(rc);rc.style.margin='0'}
 var btns=document.querySelectorAll('button');for(var m=0;m<btns.length;m++){
  if((btns[m].textContent||'').trim()==='View card'&&!btns[m].__sm){btns[m].__sm=1;btns[m].style.cssText='height:26px;padding:0 10px;font-size:11.5px;border-radius:7px;min-height:0;line-height:24px'}
 }
 var gk=document.querySelector('.g60 .k');
 if(gk&&!gk.querySelector('svg')){
  var span=document.createElement('span');span.innerHTML=IC.calendar;span.className='g60ico';
  var sv=span.firstChild;if(sv){gk.insertBefore(sv,gk.firstChild);gk.classList.add('hasico')}
 }
 var hd=document.querySelector('header'),tb=document.getElementById('tabs'),g6=document.querySelector('.g60');

 var dot=document.getElementById('hvDot');
 if(dot){var n=document.getElementById('glnws');var unseen=n&&!/display:\s*none/.test(n.style.display||'');if(!n)dot.style.display='none'}
 if(TOOLS_BTN&&TOOLS_BTN.classList.contains('on')&&!inAppsMode())TOOLS_BTN.classList.remove('on');
 var ib=document.getElementById('hvRowB')&&document.getElementById('hvRowB').firstChild;
 if(ib&&!document.querySelector('.myg-install-action'))ib.style.display='none';
}
function run(){try{ensure();maintain()}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
[400,900,1600,2600,4000].forEach(function(t){setTimeout(run,t)});
if(window.MutationObserver){var mo=new MutationObserver(function(){try{maintain()}catch(e){}});mo.observe(document.body,{childList:true,subtree:true})}
})();
