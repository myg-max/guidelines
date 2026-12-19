(() => {
  const template = document.getElementById('myg-promo-template');
  if (!(template instanceof HTMLTemplateElement) || !document.body) return;
  let currentGate = null;
  const insert = () => {
    if (!currentGate) return;
    const button = currentGate.querySelector('.box button#gs');
    if (!button || !button.parentElement || currentGate.querySelector('.myg-program-promo')) return;
    const view=template.content.cloneNode(true);
    const form=view.querySelector('.myg-intake-form');
    if(form) {
      const email=form.elements.email, submit=form.querySelector('button'), status=form.querySelector('[data-request-status]');
      form.addEventListener('submit', async event=>{
        event.preventDefault(); if(submit.disabled)return;
        submit.disabled=true;status.textContent='Sending request...';
        try {
          const res=await fetch(form.action,{method:'POST',credentials:'omit',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({program:form.dataset.program,email:email.value.trim()})});
          const data=await res.json(); if(!res.ok||data.recorded!==true)throw Error('Not recorded');
          form.reset();status.textContent='Request received. This does not grant access yet.';
        } catch {status.textContent='Your request could not be confirmed. Please try again.';}
        finally {submit.disabled=false;}
      });
    }
    button.before(view);
  };
  const panel = new MutationObserver(insert);
  const follow = () => {
    const gate = document.getElementById('glgate');
    if (currentGate === gate) return;
    panel.disconnect();
    currentGate = gate;
    if (gate) {
      panel.observe(gate, {childList:true, subtree:true});
      insert();
    }
  };
  new MutationObserver(follow).observe(document.body, {childList:true});
  follow();
})();
