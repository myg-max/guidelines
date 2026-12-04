/* What's new notice. Updated with each content batch; shown once per update id per device, dismissible. Real numbers only. */
window.QB_NEWS={
  id:'2026-12-04',
  title:"What's new",
  lines:[
    'Full-length mock papers: 50 SBA + 50 EMQ in 3 hours, like the real Part 2 (full plan; free plan gets one free trial of Mock Paper 1).',
    'Star your favourite questions and practise only the starred ones.',
    'EMQ themes and stems now come in a fresh order each time, new ones first.'
  ]
};
(function(){
  var n=window.QB_NEWS,K='mrcogQbNewsV1',LS=localStorage;
  try{if(!n||LS[K]===n.id)return}catch(e){return}
  var tabs=document.querySelector('.tabs');if(!tabs)return;
  var d=document.createElement('div');d.id='xNews';
  d.style.cssText='background:var(--card);border:1px solid var(--line);border-left:4px solid var(--teal);border-radius:12px;padding:12px 14px;margin:0 0 14px;font-size:15px';
  d.innerHTML='<b></b><ul style="margin:6px 0 8px;padding-left:20px"></ul><button type="button" style="min-height:44px;padding:8px 16px;border-radius:10px;border:1px solid var(--line);background:var(--btn);color:var(--ink);font-weight:700;font-size:15px;cursor:pointer">Got it</button>';
  d.querySelector('b').textContent=n.title;
  var ul=d.querySelector('ul');n.lines.forEach(function(t){var li=document.createElement('li');li.textContent=t;ul.appendChild(li)});
  d.querySelector('button').addEventListener('click',function(){try{LS[K]=n.id}catch(e){}d.remove()});
  tabs.parentNode.insertBefore(d,tabs);
})();
