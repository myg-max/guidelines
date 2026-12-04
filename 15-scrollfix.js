/* Keep the question card in view after Next / Previous / new quiz / topic change */
(function(){
  try{
    if(typeof render!=='function') return;
    var orig=render, first=true;
    render=function(){
      var r=orig.apply(this,arguments);
      if(first){first=false;return r;}
      try{
        var card=document.getElementById('quizCard');
        if(card&&!card.classList.contains('hidden')){
          var top=card.getBoundingClientRect().top;
          if(top<0||top>40){
            var y=(window.pageYOffset||0)+top-8;
            window.scrollTo(0,y<0?0:y);
          }
        }
      }catch(e){}
      return r;
    };
  }catch(e){}
})();
