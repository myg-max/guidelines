/* End-of-access feedback card, shown inside the gate screen when a trial or free period ends. */
(function(){
var FORM='https://docs.google.com/forms/d/e/1FAIpQLSehaHzS_6MMYqfra-v_O9hVag6dxlHF6_uc4o1RDaSkz0UilA/viewform';
var TO='mostafa.elgendy.obgyn@gmail.com',LS=localStorage;
window.glEndFb=function(g,app){
  try{
    if(!g||g.querySelector('.x-efb'))return;
    var txt=g.innerText||'';
    if(/session ended/i.test(txt)||!/(access|subscription|free trial)[\s\S]{0,80}ended|used all the free/i.test(txt))return;
    var key='glEndFbDone_'+app.replace(/\W+/g,''),box=g.querySelector('.box');
    if(!box||LS[key])return;
    var m=txt.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/),email=m?m[0]:'';
    if(!document.getElementById('xEfbCss')){var st=document.createElement('style');st.id='xEfbCss';
      st.textContent='.x-efb{margin-top:16px;padding-top:14px;border-top:1px solid #d5dbe6;text-align:left;color:#14213d}.x-efb b{font-size:16px}.x-efb p{margin:8px 0 4px;font-size:15px}'
      +'.x-efb .rate{display:flex;gap:6px;margin:6px 0}.x-efb .rate button{flex:1;min-height:46px;border-radius:10px;border:2px solid #d5dbe6;background:#fff;color:#14213d;font-size:17px;font-weight:700;cursor:pointer;margin:0}'
      +'.x-efb .rate button.on{background:#0e7490;border-color:#0e7490;color:#fff}'
      +'.x-efb textarea{width:100%;box-sizing:border-box;min-height:70px;border-radius:10px;border:1px solid #d5dbe6;padding:10px;font-size:16px;background:#fff;color:#14213d;font-family:inherit}'
      +'.x-efb .row{display:flex;gap:8px;margin-top:8px}.x-efb .row button,.x-efb .row a{flex:1;min-height:46px;border-radius:10px;border:1px solid #d5dbe6;background:#fff;color:#14213d;font-weight:700;font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center;text-decoration:none;margin:0}'
      +'.x-efb .row a,.x-efb .row button{text-align:center;line-height:1.35}.x-efb .row .go{background:#0e7490;border-color:#0e7490;color:#fff}.x-efb .row.tg>div{flex:1;display:flex;flex-direction:column}.x-efb .row.tg a{font-size:14px;flex:none;width:100%;box-sizing:border-box;padding:6px 4px}.x-efb .tn{font-size:12px;color:#5b6b85;text-align:center;margin-top:4px}.x-efb .row .go[disabled]{opacity:.5}';
      document.head.appendChild(st)}
    var d=document.createElement('div');d.className='x-efb';
    var AR=function(t,x){return '<div dir="rtl" lang="ar" style="text-align:right;'+(x||'')+'">'+t+'</div>'};
    d.innerHTML='<b>Your feedback decides what we add next</b>'+AR('<b style="font-size:16px">رأيك هو الذي يحدد ما سنضيفه بعد ذلك</b>')
     +'<div style="font-size:15px;color:#33415c;margin:4px 0 2px">It helps us improve the program for you and for every doctor who uses it. Thank you.</div>'+AR('يساعدنا على تحسين البرنامج لك ولكل طبيب يستخدمه. شكرا لك.','font-size:15px;color:#33415c;margin:0 0 2px')
     +'<p>1. How useful was '+app.replace(/[<>&]/g,'')+' for you?</p>'+AR('١. ما مدى فائدة البرنامج لك؟','font-size:15px;margin:0 0 4px')
     +'<div class="rate">'+[1,2,3,4,5].map(function(n){return '<button type="button" data-n="'+n+'">'+n+'</button>'}).join('')+'</div><div style="font-size:12px;color:#5b6b85;display:flex;justify-content:space-between"><span>1 = not useful<br><span dir="rtl" lang="ar">١ = غير مفيد</span></span><span style="text-align:right">5 = very useful<br><span dir="rtl" lang="ar">٥ = مفيد جدا</span></span></div>'
     +'<p>2. What should we add or improve?</p>'+AR('٢. ماذا تريد أن نضيف أو نحسن؟','font-size:15px;margin:0 0 4px')
     +'<textarea class="xt" maxlength="400" placeholder="Topics, features, anything&#10;مواضيع، مميزات، أي شيء"></textarea>'
     +'<div class="row tg"><div><a href="https://t.me/+7vA8ctY7SYM1NzM0" target="_blank" rel="noopener"><span>Join the group<br>MRCOG Tools Community</span></a><div class="tn">Have a question? Ask in the group.</div></div><div><a href="https://t.me/MRCOGToolsDrMostafa" target="_blank" rel="noopener"><span>Join the channel<br>MRCOGToolsDr Mostafa</span></a><div class="tn">Get the latest updates.</div></div></div>'
     +'<div class="row"><a href="'+FORM+'" target="_blank" rel="noopener"><span>Use the form<br><span dir="rtl" lang="ar">استخدم النموذج</span></span></a><button type="button" class="go" disabled><span>Send by email<br><span dir="rtl" lang="ar">أرسل بالبريد</span></span></button></div>';
    box.appendChild(d);
    var rate=0,go=d.querySelector('.go');
    d.querySelectorAll('.rate button').forEach(function(b){b.addEventListener('click',function(){rate=+b.getAttribute('data-n');d.querySelectorAll('.rate button').forEach(function(x){x.classList.toggle('on',x===b)});go.disabled=false})});
    go.addEventListener('click',function(){
      var t=d.querySelector('.xt').value.trim();
      var body=app+' feedback at the end of my access.\n1) Usefulness: '+rate+'/5\n2) Suggestions: '+(t||'-')+(email?'\nAccount: '+email:'');
      try{LS[key]=1}catch(e){}
      location.href='mailto:'+TO+'?subject='+encodeURIComponent('Feedback: '+app)+'&body='+encodeURIComponent(body);
      d.innerHTML='<b>Thank you. شكرا لك.</b>';
    });
  }catch(e){}
};
})();
