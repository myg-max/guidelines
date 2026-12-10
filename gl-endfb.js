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
    d.innerHTML='<b>Your feedback decides what we add next</b>'
     +'<div style="font-size:15px;color:#33415c;margin:4px 0 2px">It helps us improve the program for you and for every doctor who uses it. Thank you.</div>'
     +'<p>1. How useful was '+app.replace(/[<>&]/g,'')+' for you?</p>'
     +'<div class="rate">'+[1,2,3,4,5].map(function(n){return '<button type="button" data-n="'+n+'">'+n+'</button>'}).join('')+'</div><div style="font-size:12px;color:#5b6b85;display:flex;justify-content:space-between"><span>1 = not useful</span><span style="text-align:right">5 = very useful</span></div>'
     +'<p>2. What should we add or improve?</p>'
     +'<textarea class="xt" maxlength="400" placeholder="Topics, features, anything"></textarea>'
     +'<div class="row tg"><div><a href="https://t.me/+7vA8ctY7SYM1NzM0" target="_blank" rel="noopener"><span>Join the group<br>MRCOG Tools Community</span></a><div class="tn">Have a question? Ask in the group.</div></div><div><a href="https://t.me/MRCOGToolsDrMostafa" target="_blank" rel="noopener"><span>Join the channel<br>MRCOGToolsDr Mostafa</span></a><div class="tn">Get the latest updates.</div></div></div>'
     +'<div class="row"><a href="'+FORM+'" target="_blank" rel="noopener"><span>Use the form</span></a><button type="button" class="go" disabled><span>Send by email</span></button></div>';
box.appendChild(d);
    var rate=0,go=d.querySelector('.go');
    d.querySelectorAll('.rate button').forEach(function(b){b.addEventListener('click',function(){rate=+b.getAttribute('data-n');d.querySelectorAll('.rate button').forEach(function(x){x.classList.toggle('on',x===b)});go.disabled=false})});
    go.addEventListener('click',function(){
      var t=d.querySelector('.xt').value.trim();
      var body=app+' feedback at the end of my access.\n1) Usefulness: '+rate+'/5\n2) Suggestions: '+(t||'-')+(email?'\nAccount: '+email:'');
      try{LS[key]=1}catch(e){}
      location.href='mailto:'+TO+'?subject='+encodeURIComponent('Feedback: '+app)+'&body='+encodeURIComponent(body);
      d.innerHTML='<b>Thank you.</b>';
    });
  }catch(e){}
};
})();
