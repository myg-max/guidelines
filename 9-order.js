/* Free-plan sample ordering. The free plan serves evenly spaced questions (position floor(i*N/50)).
   This puts the hardest vignettes at those positions so a trial user meets them first.
   Pure reorder of the in-memory list, no question is changed or removed. */
function p2BankOrder(Q){
try{
var N=Q.length,K=50;
if(!N||N<=K)return Q.slice();
var pos=[],i,seen={};
for(i=0;i<K;i++){var p=Math.floor(i*N/K);if(!seen[p]){seen[p]=1;pos.push(p);}}
function rank(q){var d=q.d||0,len=(q.q||'').length;return (d===3?3000:d===2?2000:0)+Math.min(len,900)/1000+(len>=150?1000:0);}
var idx=Q.map(function(q,j){return j;});
idx.sort(function(a,b){var r=rank(Q[b])-rank(Q[a]);return r||a-b;});
var take=idx.slice(0,pos.length),used={};
take.forEach(function(j){used[j]=1;});
var rest=[];for(i=0;i<N;i++)if(!used[i])rest.push(Q[i]);
var out=new Array(N),isPos={};
pos.forEach(function(p,k){out[p]=Q[take[k]];isPos[p]=1;});
var r=0;for(i=0;i<N;i++)if(!isPos[i])out[i]=rest[r++];
return out;
}catch(e){return Q.slice();}
}
QUESTIONS=p2BankOrder(QUESTIONS);
