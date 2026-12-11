/* My Labour Room — WHO Labour Care Guide (2021) core logic. CC BY-NC-SA 3.0 IGO form. */
var LCG=(function(){
// WHO LCG alert reference values (who-lcg.pdf, extracted 2026-12-11)
var ALERTS={
 fhr:function(v){v=+v;return v<110||v>=160},
 pulse:function(v){v=+v;return v<60||v>=120},
 sbp:function(v){v=+v;return v<80||v>=140},
 dbp:function(v){v=+v;return v>=90},
 temp:function(v){v=+v;return v<35||v>=37.5},
 contractions:function(v){v=+v;return v<=2||v>5},
 duration:function(v){v=+v;return v<20||v>60}
};
var CHOICE_ALERTS={
 fhrDecel:['L'],          // late deceleration
 fluid:['M+++','B'],      // meconium/blood-stained liquor
 position:['P','T'],      // posterior/transverse
 caput:['+++'],
 moulding:['+++'],
 urine:['P++','A++']      // protein/acetone ++ or worse
};
// Lag-time alert (hours) by cervical dilatation — WHO LCG User's Manual
var LAG={5:6,6:5,7:3,8:2.5,9:2,10:2};
function lagFor(cm){cm=Math.floor(+cm);if(cm<5)return null;return LAG[cm]||2}
// A cervix observation alerts when no progress beyond lag time since last lower reading
function cervixAlert(obs,cm,hours){
 var lag=lagFor(cm); if(lag==null)return false;
 for(var i=obs.length-1;i>=0;i--){
  var o=obs[i]; if(o.cervix==null)continue;
  if(o.cervix<cm) return (hours-o.hours)>=lag;
  if(o.cervix===cm&&o.hours<hours) return (hours-o.hours)>=lag;
 }
 return false;
}
return {ALERTS:ALERTS,CHOICE_ALERTS:CHOICE_ALERTS,lagFor:lagFor,cervixAlert:cervixAlert};
})();
