// A demo: the engines compose short tunes. A step is a motif. The judge asks six plain questions that a program can answer about a melody.
import {clamp,pick,rng,seedOf} from '../lib/belief.mjs';
export const id='tunes',about='short tunes for the places of a game',COUNT=24,least=6,tries=6,good=60;
const M={home:[[0,2],[4,1],[7,1]],climb:[[0,1],[2,1],[4,1],[7,1]],fall:[[7,1],[4,1],[2,1],[0,1]],turn:[[4,.5],[5,.5],[4,1],[2,2]],leap:[[0,1],[9,2],[7,1]],wait:[[7,3],[null,1]],skip:[[0,.5],[4,.5],[0,.5],[4,.5],[7,2]],sigh:[[9,1],[7,3]],step:[[2,1],[0,1],[2,2]],lamp:[[0,1],[7,1],[12,2]]};
const ASK={home:.05,climb:.35,fall:.3,turn:.45,leap:.75,wait:.1,skip:.6,sigh:.4,step:.2,lamp:.95};
export const steps=Object.fromEntries(Object.keys(M).map(k=>[k,{about:`motif of ${M[k].length} notes`,ask:ASK[k],teaches:'tune'}])),teaches=()=>['tune'];
// your own places go here
const PLACES=['the bakery','the harbor','the attic','the snow road'];
export function order(n){const r=rng(seedOf('tune'+n));return{id:String(n).padStart(3,'0'),n,place:PLACES[(n-1)%4],hard:.25+.6*r(),seconds:32,known:['tune'],use:[pick(Object.keys(M).filter(k=>ASK[k]>.3),r)],root:57+Math.floor(r()*8)}}
const beats=k=>M[k].reduce((a,x)=>a+x[1],0);
export const allowed=()=>true,size=o=>o.seconds,cost=(o,k)=>beats(k),curve=u=>clamp(.1+.95*Math.sin(u*Math.PI*.85)),set=(o,k,t,rand)=>({up:[0,0,0,-3,2,5][Math.floor(rand()*6)]});
const SCALE=[0,2,4,7,9],fit=n=>{const o=Math.floor(n/12),q=((n%12)+12)%12;return o*12+SCALE.reduce((a,b)=>Math.abs(b-q)<Math.abs(a-q)?b:a)}; // everything is drawn to five friendly notes
export const build=(o,S)=>({id:o.id,place:o.place,steps:S.map(s=>({is:s.is,set:{...s.set}})),notes:S.flatMap(s=>M[s.is].map(([n,l])=>[n===null?null:o.root+fit(n+s.set.up),l])),root:o.root});
const real=p=>p.notes.filter(n=>n[0]!==null).map(n=>n[0]),QUESTIONS=[
 ['ends in the air',p=>((real(p).at(-1)-p.root)%12+12)%12===0],
 ['too wide to sing',p=>Math.max(...real(p))-Math.min(...real(p))<=17],
 ['jumps too far',p=>real(p).every((n,i,L)=>!i||Math.abs(n-L[i-1])<=9)],
 ['no place to breathe',p=>p.notes.some(n=>n[1]>=2)],
 ['says the same twice in a row',p=>p.steps.every((s,i,L)=>!i||s.is!==L[i-1].is)],
 ['never comes back',p=>new Set(p.steps.map(s=>s.is)).size<p.steps.length]];
export const attempt=(o,p,k)=>{const [kind,f]=QUESTIONS[k%6],ok=f(p);return{ok,kind:ok?null:kind}};
export const measure=(o,p)=>({beats:p.notes.reduce((a,n)=>a+n[1],0),motifs:new Set(p.steps.map(s=>s.is)).size,wide:Math.max(...real(p))-Math.min(...real(p))});
export const rules=(o,p)=>[...(p.steps.length<4?[{kind:'too short',must:true}]:[]),...o.use.filter(u=>!p.steps.some(s=>s.is===u)).map(u=>({kind:'left out',at:u,must:true}))];
export const weak=(o,p,R)=>R.filter(r=>r.kind).map(r=>({kind:r.kind,must:/air|wide/.test(r.kind)})),soft=(o,p,m)=>clamp(m.motifs/5)*.5+.5*clamp(1-Math.abs(m.beats-32)/16),cell=(o,p,m)=>`${m.motifs}|${Math.round(m.wide/4)}`;
export const fixes={'ends in the air':['go home'],'too wide to sing':['closer'],'jumps too far':['closer','another'],'no place to breathe':['breathe'],'says the same twice in a row':['another'],'never comes back':['come back'],'too short':['one more'],'left out':['put in'],any:['another'],dull:['another','come back']};
export function fix(name,o,p,f,rand){const S=p.steps.map(s=>({is:s.is,set:{...s.set}})),K=Object.keys(M),i=Math.floor(rand()*S.length);if(name==='go home')S.push({is:'fall',set:{up:0}});else if(name==='closer')for(const s of S)s.set.up=Math.sign(s.set.up)*Math.floor(Math.abs(s.set.up)/2);else if(name==='breathe')S.splice(i,0,{is:'wait',set:{up:0}});else if(name==='come back')S.splice(S.length-1,0,{...S[0],set:{...S[0].set}});else if(name==='put in')S.splice(1,0,{is:M[f.at]?f.at:o.use[0],set:{up:0}});else if(name==='one more')S.push({is:pick(K,rand),set:{up:0}});else{const j=S.findIndex((s,k)=>k&&s.is===S[k-1].is);S[j>0?j:i]={is:pick(K.filter(k=>k!==S[i].is),rand),set:{up:0}}}return build(o,S)}
export const words=(o)=>({name:{id:`tunes.name-${o.id}`,ask:'Give this tune a name. Two to four plain words.',about:`It is played at ${o.place}.`,words:{min:4,max:30,unique:'name'},usual:`Tune ${o.n}`}});
export const examples=[['home','climb','turn','wait','home','leap','sigh','fall'],['step','skip','step','wait','lamp','fall'],['climb','sigh','climb','turn','wait','fall']];
export function ship(have,desk,{writeFileSync}){const L=have.map(x=>({name:desk.get(`tunes.name-${x.id}`)?.answer??x.words?.name??x.id,place:x.place,notes:x.notes}));writeFileSync(new URL('../out/tunes.json',import.meta.url),JSON.stringify(L)+'\n');
  writeFileSync(new URL('../out/tunes.html',import.meta.url),`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Tunes</title><style>body{font:700 18px system-ui;background:#143a35;color:#fff4dd;max-width:640px;margin:40px auto;padding:0 16px}button{font:inherit;display:block;width:100%;text-align:left;margin:8px 0;padding:14px 18px;border-radius:16px;border:2px solid #fff3;background:#0c2723;color:inherit;cursor:pointer}</style><h1>Tunes made by five engines</h1><div id="l"></div><script>const L=${JSON.stringify(L)};let c;const play=t=>{c?.close();c=new AudioContext();let at=c.currentTime+.05;for(const [n,l] of t.notes){const s=l*.34;if(n!==null)for(const [h,v] of [[1,.16],[2,.05]]){const o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.value=440*2**((n-69)/12)*h;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(v,at+.015);g.gain.exponentialRampToValueAtTime(.0005,at+s*1.4);o.connect(g).connect(c.destination);o.start(at);o.stop(at+s*1.5)}at+=s}};for(const t of L){const b=document.createElement('button');b.textContent=t.name+', '+t.place;b.onclick=()=>play(t);l.append(b)}</script>`);return have.length+' tunes written. Open frameworks/level-works/out/tunes.html and listen'}
