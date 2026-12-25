#!/usr/bin/env node
// Measures planted-foot slide and stop settlement of parts/rigs/four-legs.mjs,
// and compares against the pre-mend rule (commit 0b893ad) to show the measure catches the slow-walk fault
// and that steady paces >= 0.6 did not drift.
import {execFileSync} from 'node:child_process';
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname,join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {walker,BODIES} from '../parts/rigs/four-legs.mjs';

const HERE=dirname(fileURLToPath(import.meta.url)),ROOT=join(HERE,'..');
const PACES=[.1,.2,.3,.4,.6,1,2,4,7],STEADY=[.6,1,2,4,7],BEFORE_COMMIT='0b893ad';

function measureSlide(makeWalker,B,pace,seconds=8,rate=60){
  const w=makeWalker(B),dt=1/rate,last={};let d=0,total=0,n=0,frames=0,stretch=1;
  for(let i=0;i<Math.round(seconds*rate);i++){
    d+=pace*dt;const p=w.pose({distance:d,pace,time:i*dt});frames++;
    for(const l of p.legs){
      const [x,,z0]=l.points[2],z=z0-d;
      if(l.stretch>stretch)stretch=l.stretch;
      if(l.planted&&last[l.name]){total+=Math.hypot(x-last[l.name][0],z-last[l.name][1])/dt;n++}
      if(l.planted)last[l.name]=[x,z];else delete last[l.name];
    }
  }
  return{ratio:n?total/n/pace:0,down:n/(4*frames),stretch};
}

function measureStop(makeWalker,B,pace=1,run=2,rest=3,rate=60){
  const w=makeWalker(B),dt=1/rate,size=B.high/.56,runFrames=Math.round(run*rate),totalFrames=Math.round((run+rest)*rate);
  let d=0,before=null,furthest=0,pictures=0,lastPose=null;
  for(let i=0;i<totalFrames;i++){
    const going=i<runFrames;d+=going?pace*dt:0;
    const p=w.pose({distance:d,pace:going?pace:0,time:i*dt});lastPose=p;
    const now=Object.fromEntries(p.legs.map(l=>[l.name,l.points[2]]));
    if(!going){
      let step=0;
      for(const k of Object.keys(now)){
        const a=now[k],b=before[k];
        step=Math.max(step,Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])/size);
      }
      if(step>furthest)furthest=step;
      if(step>1e-9)pictures=i-runFrames+1;
    }
    before=now;
  }
  const home=lastPose.legs.every(l=>Math.abs(l.points[2][2]-(l.front?-B.long:B.long))<1e-6&&Math.abs(l.points[2][1])<1e-6);
  return{furthest,pictures,home};
}

// Load pre-mend four-legs.mjs from git commit 0b893ad when .git is available; fall back to exact pre-mend formula otherwise.
async function loadBefore(){
  const tmp=mkdtempSync(join(tmpdir(),'four-legs-before-'));
  try{
    const src=execFileSync('git',['-C',ROOT,'show',`${BEFORE_COMMIT}:parts/rigs/four-legs.mjs`],{encoding:'utf8',stdio:['ignore','pipe','ignore']});
    const f=join(tmp,'before.mjs');writeFileSync(f,src);
    const mod=await import(pathToFileURL(f).href);
    return{walker:mod.walker,BODIES:mod.BODIES,source:`git ${BEFORE_COMMIT}:parts/rigs/four-legs.mjs`,cleanup:()=>rmSync(tmp,{recursive:true,force:true})};
  }catch{
    rmSync(tmp,{recursive:true,force:true});
    // Exact pre-mend rule from commit 0b893ad (no felt easing, stride counted with whole cycle)
    const {sin,cos,acos,atan2,hypot,PI,min,max,abs}=Math,TAU=2*PI,clamp=(v,a=0,b=1)=>max(a,min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
    const FEET={'back left':[0,.504],'front left':[-.25,.044],'back right':[-.5,-.404],'front right':[-.75,-.864]};
    const swing=(h,m,u)=>h*(4*u*u*u-6*u*u+1)+m*(2*u*u*u-3*u*u+u);
    const beforeWalker=(B=BODIES.fox)=>{let turns=0,before=null;const size=B.high/.56;
      return{body:B,pose({distance=0,pace=0,time=0,lean=0,air=0}={}){
        const q0=pace/size,rush=clamp(q0/2.9),low=.075*size*rush,far0=Math.sqrt((B.upper+B.lower)**2-(B.high-low*.6)**2)*1.86;
        const cycle=min(clamp(.95+.42*q0,.6,3.74)*size,far0/mix(.66,.24,clamp((q0-.6)/3.4))),stance=min(.68,far0/cycle),go=clamp(pace/.4)*(1-air),g=clamp((q0-2.6)/2),gallop=g*g*(3-2*g);
        if(before!==null&&abs(distance-before)<2*size)turns+=(distance-before)/cycle;before=distance;
        const ph=TAU*turns,run=rush*(1-air),body={y:-low*(1-air)+.02*size*run*sin(ph+.87)+.007*size*sin(3*time)*(1-run),pitch:.06*run*sin(ph+.41)+air*.05,roll:-lean*.12,breath:1+.012*sin(3*time)*(1-run)};
        const legs=Object.entries(FEET).map(([name,[a,b]])=>{const front=name.startsWith('front'),side=name.endsWith('left')?-1:1,q=((turns+mix(a,b,gallop))%1+1)%1,planted=q<stance&&air<.01,u=clamp((q-stance)/(1-stance));
          const home=front?-B.long:B.long,hip=[side*B.wide,B.high+body.y-body.pitch*home,home],reach=q<stance?cycle*(q-stance*.5):swing(cycle*stance*.5,min(cycle*(1-stance),1.3*size),u);
          const lift=q<stance?0:sin(PI*u)**1.15*(front?.2:.17)*size*go*(.45+.55*clamp(q0/4.5));let fz=home+go*reach+(front?-.3:.36)*size*air,fy=lift+air*.14*size;
          const dy=hip[1]-fy,dz=fz-home,far=hypot(dy,dz),L=B.upper+B.lower,r=clamp(far,abs(B.upper-B.lower)+.001,L-.0005),stretch=planted?max(1,far/(L-.0005)):1,aim=atan2(-dz,dy),bend=front?-1:1;
          const h=aim+bend*acos(clamp((B.upper**2+r*r-B.lower**2)/(2*B.upper*r),-1,1)),k=-bend*acos(clamp((r*r-B.upper**2-B.lower**2)/(2*B.upper*B.lower),-1,1));
          const knee=[hip[0],hip[1]-cos(h)*B.upper*stretch,home-sin(h)*B.upper*stretch],foot=[hip[0],knee[1]-cos(h+k)*B.lower*stretch,knee[2]-sin(h+k)*B.lower*stretch];
          return{name,front,side,planted,points:[hip,knee,foot],turns:[h,k],stretch}});
        return{body,legs}}}};
    return{walker:beforeWalker,BODIES:Object.fromEntries(Object.entries(BODIES).filter(([k])=>k!=='dog')),source:'inline pre-mend rule (0b893ad)',cleanup:()=>{}};
  }
}

function maxDrift(beforeWalker,afterWalker,B,pace,frames=240,rate=60){
  const a=beforeWalker(B),b=afterWalker(B),dt=1/rate;let d=0,worst=0;
  for(let i=0;i<frames;i++){
    d+=pace*dt;const pa=a.pose({distance:d,pace,time:i*dt}),pb=b.pose({distance:d,pace,time:i*dt});
    worst=Math.max(worst,Math.abs(pa.body.y-pb.body.y),Math.abs(pa.body.pitch-pb.body.pitch),Math.abs(pa.body.roll-pb.body.roll),Math.abs(pa.body.breath-pb.body.breath));
    for(let j=0;j<pa.legs.length;j++)for(let k=0;k<3;k++)for(let c=0;c<3;c++)worst=Math.max(worst,Math.abs(pa.legs[j].points[k][c]-pb.legs[j].points[k][c]));
  }
  return worst;
}

const fmt=r=>(r*100).toFixed(4).padStart(8)+'%';
const header='body      '+PACES.map(p=>String(p).padStart(9)).join('')+'  stop1_max  pics  home';

const before=await loadBefore();
try{
  console.log('=== After the mend (parts/rigs/four-legs.mjs, all bodies) ===');
  console.log(header);
  for(const [name,B] of Object.entries(BODIES)){
    const slides=PACES.map(p=>measureSlide(walker,B,p).ratio);
    const s=measureStop(walker,B,1);
    console.log(name.padEnd(10)+slides.map(fmt).join('')+s.furthest.toFixed(4).padStart(11)+String(s.pictures).padStart(6)+String(s.home).padStart(6));
  }
  console.log(`\n=== Before the mend (${before.source}) ===`);
  console.log(header);
  for(const [name,B] of Object.entries(before.BODIES)){
    const slides=PACES.map(p=>measureSlide(before.walker,B,p).ratio);
    const s=measureStop(before.walker,B,1);
    console.log(name.padEnd(10)+slides.map(fmt).join('')+s.furthest.toFixed(4).padStart(11)+String(s.pictures).padStart(6)+String(s.home).padStart(6));
  }
  let worstDrift=0;
  for(const [name,B] of Object.entries(before.BODIES))for(const pace of STEADY)worstDrift=Math.max(worstDrift,maxDrift(before.walker,walker,B,pace));
  console.log(`\nMax pose difference at steady paces [${STEADY.join(', ')}] across 8 original bodies: ${worstDrift.toExponential(3)} body lengths`);
}finally{before.cleanup()}
