// A tail, a scarf, a rope, long ears: a chain that hangs on one point and follows it, never faster or slower on another computer.
//   const t=chain({links:7, length:.9});  t.step(dt,{at:[x,y,z], back:[0,.3,1], ground:0, wind:[0,0,0]});  t.points
const {hypot,min,max}=Math;
export function chain({links=7,length=.9,stiff=.5,weight=1,drag=3}={}){const L=length/links,H=1/120;let P=null,V,rest=0,was=null;
  return{get points(){return P},step(dt,{at=[0,0,0],back=[0,.2,1],ground=-1e9,wind=[0,0,0]}={}){
    const bl=hypot(...back)||1,B=back.map(v=>v/bl);if(!P){P=Array.from({length:links+1},(_,i)=>at.map((v,k)=>v+B[k]*L*i));V=P.map(()=>[0,0,0])}
    dt=min(.25,max(0,dt));const from=was??at,next=[...at];let gone=H-rest;rest+=dt; // small steps on a clock of their own; the point it hangs on is where it was at that very moment
    for(;rest>=H-1e-9;rest-=H,gone+=H){const f=dt?min(1,gone/dt):1;for(let k=0;k<3;k++)P[0][k]=from[k]+(next[k]-from[k])*f;
      for(let i=1;i<=links;i++){const o=[...P[i]],soft=stiff*(1-i/(links+2))**1.5*260;for(let k=0;k<3;k++){const want=P[0][k]+B[k]*L*i;V[i][k]+=((want-P[i][k])*soft+(k===1?-9.8*weight:0)+(wind[k]-V[i][k])*drag)*H;P[i][k]+=V[i][k]*H}
        for(let r=0;r<2;r++){const a=P[i-1],d=[0,1,2].map(k=>P[i][k]-a[k]),l=hypot(...d)||1e-6;for(let k=0;k<3;k++)P[i][k]=a[k]+d[k]/l*L;if(P[i][1]<ground)P[i][1]=ground}
        for(let k=0;k<3;k++)V[i][k]=(P[i][k]-o[k])/H}}
    was=next;P[0]=[...next];return P}}}
