(() => {
  const {poster,video,title} = document.currentScript.dataset;
  function styleExistingEntry() {
    const box = document.querySelector('#glgate > .box');
    if (!box || box.classList.contains('myl-unified')) return;
    const action = box.querySelector(':scope > #gs');
    const h1 = box.querySelector(':scope > h1');
    const credit = box.querySelector(':scope > .by');
    if (!action || !h1) return;
    const intro = [...box.children].find(x=>x.matches('p,.myg-verify-first') && !!(x.compareDocumentPosition(action)&Node.DOCUMENT_POSITION_FOLLOWING));
    if (!intro) return;
    const existingPromo=box.querySelector(':scope > .myg-program-promo');
    const verifyFirst=box.querySelector(':scope > .myg-verify-first');
    const expectsLegacyPromo=!!document.querySelector('#myg-promo-template');
    if(expectsLegacyPromo&&!existingPromo)return;
    if(title&&h1.textContent.trim()!==title)h1.textContent=title;
    const promo = existingPromo || document.createElement('section');
    promo.classList.add('myl-promo');
    const heading=document.createElement('h2'); heading.textContent='Watch the program preview';
    const player=document.createElement('video'); player.controls=true; player.playsInline=true; player.preload='none'; player.poster=poster; player.setAttribute('aria-label',h1.textContent.trim()+' promo video');
    const source=document.createElement('source'); source.src=video; source.type='video/mp4'; player.append(source,'Your browser does not support embedded video.');
    if(existingPromo){
      const v=promo.querySelector('video'); v.preload='none';
      if(v.poster!==poster)v.poster=poster;
      const oldSource=v.querySelector('source'); if(oldSource&&oldSource.src!==video){oldSource.src=video;v.load();}
      promo.querySelector('.myg-program-promo-label')?.remove(); promo.prepend(heading);
    }else promo.append(heading,player);
    (credit||h1).after(promo);
    const access = document.createElement('section'); access.className='myl-access';
    const head = document.createElement('h2'); head.textContent='Sign in';
    intro.before(access);
    if(verifyFirst)access.appendChild(verifyFirst); else access.appendChild(head);
    const status=box.querySelector(':scope > #gss');
    const alt=box.querySelector(':scope > #galt');
    [intro,action,status,alt].filter(Boolean).forEach(n=>access.appendChild(n));
    const request = box.querySelector(':scope > .access-request');
    if(request)box.appendChild(request);
    box.classList.add('myl-unified');
  }
  document.addEventListener('DOMContentLoaded',()=>{
    styleExistingEntry();
    new MutationObserver(changes=>{
      if(changes.some(c=>c.target===document.body||c.target.closest?.('#glgate')))styleExistingEntry();
    }).observe(document.body,{childList:true,subtree:true});
  },{once:true});
})();
