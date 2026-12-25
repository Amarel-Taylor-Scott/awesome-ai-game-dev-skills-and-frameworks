// One engine for all factories. A factory is data and three small functions:
//   parts   {slot: {option: {tags, needs, not, ...anything}}}     what one can choose
//   make    (choice, order) -> thing                              puts it together
//   check   (thing, choice, order) -> [faults]                    says what is wrong, in words
//   features (choice) -> [words]                                  what makes two things alike
// The engine walks through the slots, keeps to what fits together, prefers links that proved good, throws away what fails and what is a copy.
import {existsSync,readFileSync,writeFileSync} from 'node:fs';
export const rng=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);h>>>=0;return()=>{h=h+0x6d2b79f5>>>0;let t=Math.imul(h^h>>>15,h|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}};
const FILE=new URL('strengths.json',import.meta.url),S=existsSync(FILE)?JSON.parse(readFileSync(FILE,'utf8')):{};
const low=(g,n,z=1.28)=>{if(!n)return .5;const p=g/n,q=z*z;return(p+q/(2*n)-z*Math.sqrt(p*(1-p)/n+q/(4*n*n)))/(1+q/n)},high=(g,n,z=1.28)=>{if(!n)return 1;const p=g/n,q=z*z;return(p+q/(2*n)+z*Math.sqrt(p*(1-p)/n+q/(4*n*n)))/(1+q/n)};
const pair=(a,b)=>[a,b].sort().join(' + ');
// how strong is a link between two choices? The middle of what is possible after so many tries. Unknown is .5, never 0
export const link=(f,a,b)=>{const x=S[f]?.[pair(a,b)];return x?(low(x[0],x[1])+high(x[0],x[1]))/2:.5};
export const fits=(parts,choice,slot,opt)=>{const o=parts[slot][opt],T=new Set(Object.entries(choice).flatMap(([s,c])=>[c,...(parts[s][c].tags??[])]));if((o.not??[]).some(x=>T.has(x)))return false;for(const [s,c] of Object.entries(choice))if((parts[s][c].not??[]).some(x=>x===opt||(o.tags??[]).includes(x)))return false;return(o.needs??[]).every(n=>[].concat(n).some(x=>T.has(x)))};
function walk(F,r,fixed){const c={};for(const slot of Object.keys(F.parts)){const O=Object.keys(F.parts[slot]).filter(o=>(!fixed[slot]||fixed[slot]===o)&&fits(F.parts,c,slot,o));if(!O.length)return null;
  // one in five is a free choice, so that nothing new is locked out by old votes
  const w=O.map(o=>r()<.2?1:.15+Object.values(c).reduce((a,x)=>a+link(F.id,x,o),0)/Math.max(1,Object.keys(c).length)**1);let u=r()*w.reduce((a,b)=>a+b,0),i=0;while((u-=w[i])>0&&i<O.length-1)i++;c[slot]=O[i]}return c}
export const alike=(a,b)=>{const A=new Set(a),B=new Set(b);let n=0;for(const x of A)n+=B.has(x);return n/(A.size+B.size-n||1)};
export function run(F,order={},n=12,{fixed={},most=.67,tries=400}={}){const out=[],refused={},seen=[];let k=0;for(;k<n*tries&&out.length<n;k++){const seed=`${order.seed??1}.${k}`,r=rng(F.id+seed),c=walk(F,r,fixed);if(!c){refused['nothing fits']=(refused['nothing fits']??0)+1;continue}
    const f=(F.features??(c=>Object.entries(c).map(([s,o])=>s+':'+o)))(c);if(seen.some(x=>alike(x,f)>most)){refused['too much like another']=(refused['too much like another']??0)+1;continue}
    const thing=F.make(c,{...order,r,seed}),faults=F.check(thing,c,order);if(faults.length){for(const x of faults)refused[x.replace(/[\d.]+/g,'#')]=(refused[x.replace(/[\d.]+/g,'#')]??0)+1;continue}seen.push(f);out.push({id:`${F.id}-${out.length+1}`,seed,choice:c,thing})}
  return{made:out,tried:k,refused}}
// every way through the slots that fits together, counted exactly
// Two half finished choices that allow and forbid the same things have the same number of endings, so that number is worked out once
export function count(F){const P=F.parts,slots=Object.keys(P),asked=new Set(slots.flatMap(s=>Object.values(P[s]).flatMap(o=>[...(o.not??[]),...(o.needs??[]).flat()]))),M=new Map();const go=(i,c)=>{if(i===slots.length)return 1;const T=new Set(),N=new Set();for(const[s,o]of Object.entries(c)){for(const x of[o,...(P[s][o].tags??[])])if(asked.has(x))T.add(x);for(const x of P[s][o].not??[])N.add(x)}const k=i+'|'+[...T].sort()+'|'+[...N].sort();if(M.has(k))return M.get(k);let n=0;for(const o of Object.keys(P[slots[i]]))if(fits(P,c,slots[i],o))n+=go(i+1,{...c,[slots[i]]:o});M.set(k,n);return n};return go(0,{})}
// votes: [{choice, good: true or false}]. Every pair inside a good thing gets a little stronger
export function learn(F,votes){const M=S[F.id]??={};for(const v of votes){const C=Object.values(v.choice);for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){const x=M[pair(C[i],C[j])]??=[0,0];x[1]++;x[0]+=v.good?1:0}}writeFileSync(FILE,JSON.stringify(S,null,1)+'\n');return Object.keys(M).length}
// ---- colors, used by several factories
export const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),lum=h=>{const [r,g,b]=hex(h).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b},contrast=(a,b)=>{const [x,y]=[lum(a),lum(b)].sort((p,q)=>q-p);return(x+.05)/(y+.05)},blend=(a,b,t)=>'#'+hex(a).map((v,i)=>Math.round(v+(hex(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
export const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// how wide a line is, a little on the safe side. Compared in a browser with Nunito, Arial, system-ui and DejaVu Sans: none is wider than this
const W={i:.34,l:.34,I:.38,j:.38,'.':.34,',':.34,"'":.3,'!':.38,t:.44,f:.42,r:.46,' ':.28,m:1,w:.9,M:1,W:1.08};export const wide=(t,s)=>[...String(t)].reduce((a,c)=>a+(W[c]??(/[A-Z0-9]/.test(c)?.76:.66)),0)*s*1.08;
const fill=(t,s,max)=>{const o=[''];for(const w of String(t).split(' ')){const x=(o.at(-1)+' '+w).trim();if(wide(x,s)<=max)o[o.length-1]=x;else if(o.at(-1))o.push(w);else o[0]=w}return o};
// the same number of lines, but as even as possible: no single word left alone at the end
export function lines(t,s,max,most=3){let o=fill(t,s,max);if(o.length>most||o.some(l=>wide(l,s)>max))return null;for(let m=max;m>max*.35;m*=.97){const x=fill(t,s,m);if(x.length>o.length||x.some(l=>wide(l,s)>m))break;o=x}return o}
