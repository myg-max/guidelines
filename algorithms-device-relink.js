import {respondLegacy} from './algorithms-device-relink-proof.js';
const legacy='https://myg-max.github.io',worker='https://algorithms-gate.myg-programs.workers.dev';
const b=document.getElementById('confirm'),s=document.getElementById('status');
const n=location.hash.slice(1);if(location.hash)history.replaceState(null,'',location.pathname);
if(window.top!==window.self||location.origin!==legacy||location.pathname!=='/guidelines/algorithms-device-relink.html'||!window.opener||!/^[a-f0-9]{64}$/.test(n)){b.disabled=true;s.textContent='Open this check from the Algorithms sign-in page.';}
b.addEventListener('click',async()=>{b.disabled=true;try{const ok=await respondLegacy({localStorage,opener:window.opener,recipientOrigin:worker,nonce:n});s.textContent=ok?'Return to the Algorithms sign-in tab to finish.':'No previous Algorithms registration was found in this browser. Return to sign-in for help.';}catch{s.textContent='This browser blocked the check. Return to Algorithms sign-in.';}});
