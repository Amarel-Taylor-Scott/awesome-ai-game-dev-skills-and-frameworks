// Two, three or four wheels: they roll as far as the road goes, the front one steers, the frame leans into the bend and sinks into its springs.
//   const v=wheels({radius:.42, base:1.84, track:0});  v.step(dt,{speed, turn, ground:(x,z)=>height})     forward is -z. track 0: a motorcycle that leans
const {sin,cos,atan,atan2,min,max,exp}=Math,G=9.8,clamp=(v,a,b)=>max(a,min(b,v));
export function wheels({radius=.42,base=1.84,track=0,spring=90,damp=11}={}){const S={x:0,z:0,rot:0,y:null,vy:0,roll:0,pitch:0,spin:0,steer:0};let rest=0;const H=1/120;
  return{state:S,step(dt,{speed=0,turn=0,ground=()=>0}={}){rest+=min(.25,max(0,dt));while(rest>=H){rest-=H;S.rot+=turn*H;S.x-=sin(S.rot)*speed*H;S.z-=cos(S.rot)*speed*H;S.spin+=speed/radius*H;
      const f=ground(S.x-sin(S.rot)*base/2,S.z-cos(S.rot)*base/2),b=ground(S.x+sin(S.rot)*base/2,S.z+cos(S.rot)*base/2),mid=(f+b)/2;if(S.y===null)S.y=mid;
      S.vy+=((mid-S.y)*spring-S.vy*damp)*H;S.y+=S.vy*H;S.pitch+=(atan2(f-b,base)-S.pitch)*(1-exp(-9*H));
      const lean=atan(speed*turn/G);S.roll+=((track?-lean*.12:lean)-S.roll)*(1-exp(-6*H));S.steer=speed>.1?clamp(atan(base*turn/max(speed,1.5)),-.7,.7):0}return S}}}
