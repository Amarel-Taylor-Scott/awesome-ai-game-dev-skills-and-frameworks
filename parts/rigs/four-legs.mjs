// A walk for anything on four legs. Only numbers: put your own shapes on the joints, in any engine.
//   const w=walker({...BODIES.deer});  const p=w.pose({distance, pace, time})     once per picture. Forward is -z.
//   p.body  {y,pitch,roll,breath}      p.legs[i]  {name, points:[hip,knee,foot], turns:[hip,knee], stretch, planted}
// The ground sets the rhythm: a planted foot moves back exactly as fast as the body goes forward, so it cannot slide.
// Slow is a walk with one foot after the other, fast is a gallop, and between them one becomes the other.
const {sin,cos,acos,atan2,hypot,PI,min,max,abs}=Math,TAU=2*PI,clamp=(v,a=0,b=1)=>max(a,min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
// upper, lower: the two bones of a leg. high: height of the hips. long, wide: where the legs stand. All in body lengths
export const BODIES={
  fox:{upper:.31,lower:.3,high:.56,long:.39,wide:.15},wolf:{upper:.37,lower:.37,high:.69,long:.43,wide:.16},
  // dog: five leg numbers chosen by hand from general knowledge, since we have no measured dog
  dog:{upper:.34,lower:.33,high:.62,long:.41,wide:.17},
  bear:{upper:.36,lower:.33,high:.63,long:.46,wide:.24},deer:{upper:.48,lower:.5,high:.92,long:.45,wide:.13},
  horse:{upper:.56,lower:.56,high:1.04,long:.52,wide:.17},cat:{upper:.27,lower:.26,high:.48,long:.36,wide:.11},badger:{upper:.2,lower:.18,high:.33,long:.36,wide:.17},elephant:{upper:.6,lower:.58,high:1.13,long:.56,wide:.28}};
// when each foot begins its step, as a part of the whole cycle: in a walk, in a gallop
const FEET={'back left':[0,.504],'front left':[-.25,.044],'back right':[-.5,-.404],'front right':[-.75,-.864]};
const swing=(h,m,u)=>h*(4*u*u*u-6*u*u+1)+m*(2*u*u*u-3*u*u+u); // leaves the ground still moving back, and meets it already moving back
export function walker(B=BODIES.fox){let turns=0,before=null,felt=null;const size=B.high/.56;
  return{body:B,pose({distance=0,pace=0,time=0,lean=0,air=0}={}){
    // felt: the pace the legs feel. Rises with pace at once; falls over some pictures so a stop brings the feet home without a jump
    felt=felt===null||pace>=felt?pace:max(pace,felt-max(.025,.06*felt));
    const q0=felt/size,rush=clamp(q0/2.9),low=.075*size*rush,far0=Math.sqrt((B.upper+B.lower)**2-(B.high-low*.6)**2)*1.86;
    // no longer on the ground than the leg can reach. Slow: short steps, two or three feet down. Fast: more time in the air, never longer bones
    const cycle=min(clamp(.95+.42*q0,.6,3.74)*size,far0/mix(.66,.24,clamp((q0-.6)/3.4))),stance=min(.68,far0/cycle),step=clamp(felt/.4),go=step*(1-air),g=clamp((q0-2.6)/2),gallop=g*g*(3-2*g);
    // count the stride with the step as it is shown, so a slow walk does not slide
    const shown=cycle*step;if(before!==null&&abs(distance-before)<2*size&&shown>1e-9*size)turns+=(distance-before)/shown;before=distance;
    const ph=TAU*turns,run=rush*(1-air),body={y:-low*(1-air)+.02*size*run*sin(ph+.87)+.007*size*sin(3*time)*(1-run),pitch:.06*run*sin(ph+.41)+air*.05,roll:-lean*.12,breath:1+.012*sin(3*time)*(1-run)};
    const legs=Object.entries(FEET).map(([name,[a,b]])=>{const front=name.startsWith('front'),side=name.endsWith('left')?-1:1,q=((turns+mix(a,b,gallop))%1+1)%1,planted=q<stance&&air<.01,u=clamp((q-stance)/(1-stance));
      const home=front?-B.long:B.long,hip=[side*B.wide,B.high+body.y-body.pitch*home,home],reach=q<stance?cycle*(q-stance*.5):swing(cycle*stance*.5,min(cycle*(1-stance),1.3*size),u);
      const lift=q<stance?0:max(0,sin(PI*u))**1.15*(front?.2:.17)*size*go*(.45+.55*clamp(q0/4.5));let fz=home+go*reach+(front?-.3:.36)*size*air,fy=lift+air*.14*size;
      // two bones and one angle: the law of cosines says how far the knee has to bend
      const dy=hip[1]-fy,dz=fz-home,far=hypot(dy,dz),L=B.upper+B.lower,r=clamp(far,abs(B.upper-B.lower)+.001,L-.0005),stretch=planted?max(1,far/(L-.0005)):1,aim=atan2(-dz,dy),bend=front?-1:1;
      const h=aim+bend*acos(clamp((B.upper**2+r*r-B.lower**2)/(2*B.upper*r),-1,1)),k=-bend*acos(clamp((r*r-B.upper**2-B.lower**2)/(2*B.upper*B.lower),-1,1));
      const knee=[hip[0],hip[1]-cos(h)*B.upper*stretch,home-sin(h)*B.upper*stretch],foot=[hip[0],knee[1]-cos(h+k)*B.lower*stretch,knee[2]-sin(h+k)*B.lower*stretch];
      return{name,front,side,planted,points:[hip,knee,foot],turns:[h,k],stretch}});
    return{body,legs}}}}
