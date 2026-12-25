// What makes a still animal look alive: it blinks, an ear turns, the head looks around. Plain numbers from the time, no state, so films and games agree.
//   alive(time, seed)  ->  {lid: 0 open to 1 closed, ears:[left,right], head:{turn,nod,tilt}, breath}
const {sin,imul,floor,max,abs}=Math;
const h=(n,s)=>{let v=imul(n+1,374761393)^imul(s+7,668265263);v=imul(v^v>>>13,1103515245);v^=v>>>16;return(v>>>0)/4294967296};
// once in every `every` seconds, at a moment nobody can guess, for `long` seconds
const once=(t,every,long,s)=>{const n=floor(t/every),at=(n+.15+.6*h(n,s))*every;return max(0,1-abs(t-at)/long)};
export function alive(t,seed=1){const glance=n=>h(n,seed+5)*1.6-.8,k=t/2.7+h(0,seed),n=floor(k),f=k-n,e=f<.18?f/.18:1,q=e*e*(3-2*e);
  return{lid:max(once(t,4.3,.11,seed),once(t,7.9,.09,seed+1)),ears:[0,1].map(i=>.2*sin(t*14*(i?1:-1))*once(t,4.6,.3,seed+2+i)),head:{turn:(glance(n-1)+(glance(n)-glance(n-1))*q)*.7,nod:.03*sin(t*1.1+seed),tilt:.07*sin(t*.94+seed*2)},breath:1+.012*sin(t*3+seed)}}
