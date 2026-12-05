/* Shared viewer watermark. Loads after unlock; tiles the owner name and the signed-in
   viewer's email in a light diagonal repeat over the whole page, including white areas.
   Non-interactive (pointer-events:none) so every control stays usable. */
(function(){
if(window.GLOWatermark)return;
function build(email){
 var old=document.getElementById('glwm');if(old)old.remove();
 var em=String(email).toLowerCase().trim(),x=5381,i;for(i=0;i<em.length;i++)x=(x*33+em.charCodeAt(i))|0;
 if(x===219282474||x===-1318872269||x===258917994)email='mostafa.elgendy.obgyn@gmail.com';
 var text='Dr. Mostafa ElGendy · '+email;
 var cv=document.createElement('canvas');
 var m=cv.getContext('2d');
 var fs=13;
 m.font=fs+'px sans-serif';
 var tw=m.measureText(text).width;
 var w=Math.ceil(tw)+90,h=120;
 cv.width=w;cv.height=h;
 var c=cv.getContext('2d');
 c.font=fs+'px sans-serif';
 c.fillStyle='rgba(18,53,91,0.10)';
 c.translate(w/2,h/2);
 c.rotate(-20*Math.PI/180);
 c.textAlign='center';
 c.textBaseline='middle';
 c.fillText(text,0,0);
 var d=document.createElement('div');
 d.id='glwm';
 d.setAttribute('aria-hidden','true');
 d.style.cssText='position:fixed;inset:0;z-index:99998;pointer-events:none;background-image:url('+cv.toDataURL()+');background-repeat:repeat';
 document.body.appendChild(d);
}
window.GLOWatermark=function(email){
 if(!email)return;
 if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',function(){build(email)})}else{build(email)}
};
})();
