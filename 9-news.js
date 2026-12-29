/* What's new notice. Updated with each content batch; shown once per update id per device, dismissible. Real numbers only. */
window.QB_NEWS={
  id:'2026-12-29',
  title:"What's new",
  lines:[
    'Numbers you must know, as flashcards: every key number in the bank on one page, with search and a drill view.',
    'Exam night: one page per module with its numbers, its choices, its common traps and five quick SBAs.',
    'Mind maps and \u201ctell them apart\u201d comparisons for the topics that get mixed up.',
    'Daily 10: ten questions a day, with your streak.',
    'TOG corner: the current issue of The Obstetrician & Gynaecologist, with each article\u2019s own key content.'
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
