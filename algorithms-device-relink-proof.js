const valid=/^[a-f0-9]{64}$/;
const tokenFormat=/^[A-Za-z0-9_-]{12,256}$/;
const tag='algorithms-legacy-relink-v1';
export async function programProof(token){
 if(!tokenFormat.test(token||''))return null;
 const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('algo-legacy-device-v1\u0000'+token));
 return Array.from(new Uint8Array(d),x=>x.toString(16).padStart(2,'0')).join('');
}
// The legacy-origin page reads only one existing value. It never writes browser storage or calls the legacy backend.
export async function respondLegacy({localStorage,opener,recipientOrigin,nonce}){
 if(!opener||!valid.test(nonce||''))return false;
 const proof=await programProof(localStorage.getItem('gl_dev'));
 opener.postMessage({tag,nonce,proof},recipientOrigin);
 return !!proof;
}
// The caller obtained the nonce after the Google identity and bound it to this browser and a short expiry.
export function acceptLegacy({event,expectedWindow,expectedOrigin,expectedNonce}){
 const m=event.data;if(!event.source||event.source!==expectedWindow||event.origin!==expectedOrigin||m?.tag!==tag||!valid.test(expectedNonce||'')||m.nonce!==expectedNonce||m.proof!==null&&!valid.test(m.proof||''))return null;
 return {nonce:m.nonce,proof:m.proof};
}
