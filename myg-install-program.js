(() => {
  const config = document.currentScript.dataset;
  const name = config.name;
  const standalone = matchMedia('(display-mode: standalone)');
  let promptEvent = null, installedHere = false, nextId = 0, queued = false;
  const installed = () => installedHere || standalone.matches || navigator.standalone === true;
  const findBlocks = () => document.querySelectorAll('.myi-block');
  const close = (block, focus = false) => {
    const button = block.querySelector('.myi-action');
    block.querySelector('.myi-help')?.remove();
    button.setAttribute('aria-expanded', 'false');
    button.removeAttribute('aria-controls');
    if (focus && button.isConnected) button.focus({preventScroll:true});
  };
  const sync = () => findBlocks().forEach(block => {
    if (block.hidden !== installed()) block.hidden = installed();
    if (block.hidden && block.querySelector('.myi-help')) close(block);
  });
  addEventListener('beforeinstallprompt', e => { promptEvent = e; });
  addEventListener('appinstalled', () => { promptEvent = null; installedHere = true; sync(); });
  standalone.addEventListener?.('change', sync);
  const isiOS = () => /iPad|iPhone|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function manual(block) {
    if (block.querySelector('.myi-help')) return close(block,true);
    const ios = isiOS();
    const panel = document.createElement('section');
    panel.className = 'myi-help';
    panel.id = 'myi-help-' + (++nextId);
    panel.setAttribute('aria-labelledby', panel.id+'-title');
    panel.innerHTML = '<h2 class="myi-title" tabindex="-1"></h2><p>Made by Dr. Mostafa ElGendy - MRCOG</p>' + (ios ?
      '<ol><li>Open this page in Safari.</li><li>Tap <strong>Share</strong> (sometimes under the page menu).</li><li>Tap <strong>Add to Home Screen</strong>. Turn on <strong>Open as Web App</strong> if shown, then tap <strong>Add</strong>.</li></ol>' :
      '<p>Open your browser menu and choose <strong>Install app</strong> or <strong>Add to Home screen</strong>. If neither appears, try Chrome or Edge.</p>') + '<button class="myi-button" type="button">Done</button>';
    const title = panel.querySelector('h2');
    title.id = panel.id+'-title';
    title.textContent = 'Add ' + name + ' to your device';
    const button = block.querySelector('.myi-action');
    button.setAttribute('aria-expanded','true');
    button.setAttribute('aria-controls',panel.id);
    panel.querySelector('button').addEventListener('click',()=>close(block,true));
    block.appendChild(panel);
    title.focus();
  }
  function create(place) {
    const block = document.createElement('aside');
    block.className = 'myi-block'; block.dataset.place = place; block.hidden = installed();
    block.style.setProperty('--myi-color',config.color);
    block.style.setProperty('--myi-bg',config.bg);
    block.style.setProperty('--myi-line',config.line);
    block.setAttribute('aria-label','Install '+name);
    block.innerHTML = '<div class="myi-row"><span class="myi-glyph" aria-hidden="true">＋</span><div class="myi-text"><strong>Add to home screen</strong><small>Open it from its own icon</small></div><button type="button" class="myi-button myi-action" aria-expanded="false">Install</button></div>';
    block.querySelector('.myi-button').addEventListener('click',async (e) => {
      if (installed()) return;
      if (isiOS() || !promptEvent) return manual(block);
      const pending = promptEvent, button = e.currentTarget;
      promptEvent = null;
      button.disabled = true;
      try { await pending.prompt(); if ((await pending.userChoice)?.outcome === 'accepted') { installedHere = true; sync(); } }
      catch (_) { if (button.isConnected) manual(block); }
      finally { button.disabled = false; }
    });
    return block;
  }
  function showAccessWaitCopy(box) {
    const text = 'Please wait while we check your access.';
    const status = box.querySelector('#gss');
    if (status && /^Finishing sign-in(?:…|\.\.\.)$/i.test(status.textContent.trim())) status.textContent = text;
    for (const p of box.querySelectorAll(':scope > p')) {
      if (!p.firstElementChild && /^Checking access(?:…|\.\.\.)$/i.test(p.textContent.trim())) p.textContent = text;
    }
  }
  function place() {
    queued = false;
    const app = document.querySelector(config.anchor);
    if (config.gate === "no" && app && !document.querySelector('.myi-block[data-place="page"]')) app.after(create('page'));
    if (config.gate === 'no') return;
    const box = document.querySelector('#glgate > .box');
    if (!box) return;
    showAccessWaitCopy(box);
    if (box.querySelector(':scope > .myi-block') || !box.querySelector('button, a.glrq, a.gl-renew, a[href*="signin"]')) return;
    const next = [...box.children].find(el=>!el.matches(".myl-promo")&&(el.matches('.myg-program-promo,.gl-offline-tip,video')||el.querySelector('video')));
    const request=box.querySelector(':scope > .access-request');
    if(request)request.before(create('gate')); else if(next)next.before(create('gate')); else box.appendChild(create('gate'));
  }
  document.addEventListener('DOMContentLoaded', () => {
    place();
    if(config.gate !== 'no') new MutationObserver(changes => {
      if (queued || !changes.some(c => c.target === document.body || c.target === document.documentElement || c.target.closest?.('#glgate'))) return;
      queued = true; queueMicrotask(place);
    }).observe(document.documentElement,{childList:true,subtree:true});
  }, {once:true});
})();
