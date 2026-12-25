#!/usr/bin/env node
// What players earn and what things cost, played through by four kinds of players before anybody codes it.
//   node frameworks/economy/economy.mjs check economy.json   0 it holds, 1 it does not, 2 cannot tell
//   node frameworks/economy/economy.mjs run economy.json     minute by minute: who buys what, and when
// The players: "busy" always plays and buys what pays back soonest, "saver" buys the dearest it can reach,
// "spender" buys the cheapest at once, "calm" plays half of the time. They know no tricks. Real people do worse and better.
export const PLAYERS={busy:{part:1,pick:'pays'},saver:{part:1,pick:'dear'},spender:{part:1,pick:'cheap'},calm:{part:.5,pick:'cheap'}};
const size=c=>Object.values(c).reduce((a,b)=>a+b,0);
export function play(E,who='busy'){
  const{part,pick}=PLAYERS[who],have={...E.have},own=new Map(),more={},log=[],end=E.minutes*60,open=x=>(x.needs??[]).every(n=>own.has(n)),price=b=>Object.fromEntries(Object.entries(b.cost).map(([k,v])=>[k,Math.ceil(v*(b.grows??1)**(own.get(b.id)??0)-1e-9)]));
  // The way to earn the most a second of what is wanted; calm players need longer for a round
  const rate=(e,k)=>(e.gives[k]??0)*(more[e.id]??1)/e.every*part,best=k=>E.earn.filter(open).reduce((a,e)=>rate(e,k)>rate(a??e,k)||!a&&rate(e,k)>0?e:a,null);
  let t=0,last=0,wait=0,waited='';
  for(let guard=0;guard<20000&&t<end;guard++){
    const L=E.buy.filter(b=>open(b)&&(own.get(b.id)??0)<(b.times??1)).map(b=>{const p=price(b);let secs=0,ok=true;for(const[k,v]of Object.entries(p)){const miss=v-(have[k]??0);if(miss<=0)continue;const e=best(k);if(!e||!rate(e,k)){ok=false;break}secs+=miss/rate(e,k)}const gain=Object.entries(b.more??{}).reduce((a,[id,m])=>{const e=E.earn.find(e=>e.id===id);return e&&open(e)?a+size(e.gives)*(more[id]??1)*(m-1)/e.every*part:a},0);return{b,p,secs,ok,pays:gain?size(p)/gain+secs:Infinity}}).filter(x=>x.ok);
    if(!L.length)break;
    const s={pays:(a,b)=>a.pays-b.pays||a.secs-b.secs,cheap:(a,b)=>size(a.p)-size(b.p),dear:(a,b)=>size(b.p)-size(a.p)}[pick];L.sort((a,b)=>s(a,b)||(a.b.id<b.b.id?-1:1));
    const x=L[0];if(t+x.secs>end){t=end;break}
    for(const[k,v]of Object.entries(x.p)){const miss=v-(have[k]??0);if(miss<=0)continue;const e=best(k),n=Math.ceil(miss/(e.gives[k]*(more[e.id]??1))-1e-9);t+=n*e.every/part;for(const[g,a]of Object.entries(e.gives))have[g]=(have[g]??0)+n*a*(more[e.id]??1)}
    if(t>end){t=end;break}
    for(const[k,v]of Object.entries(x.p))have[k]-=v;own.set(x.b.id,(own.get(x.b.id)??0)+1);for(const[k,m]of Object.entries(x.b.more??{}))more[k]=(more[k]??1)*m;
    if(t-last>wait){wait=t-last;waited=x.b.id}last=t;log.push({at:t/60,id:x.b.id,price:x.p})}
  const done=E.buy.every(b=>(own.get(b.id)??0)>=(b.times??1)),stop=log.at(-1)?.at??0;
  // After the last purchase money has no use any more. That is a wait, too
  const rest=E.minutes-stop;if(done&&rest>0)for(const e of [best(Object.keys(E.earn[0].gives)[0])].filter(Boolean))for(const[k,a]of Object.entries(e.gives))have[k]=(have[k]??0)+rest*60*part/e.every*a*(more[e.id]??1);
  return{who,log,have,own,done,first:log[0]?.at??Infinity,wait:wait/60,waited,end:stop,never:E.buy.filter(b=>!own.has(b.id)).map(b=>b.id)}}
export function check(E){
  const F=[],soft=[],lim=E.limits??{},ids=E.buy.map(b=>b.id),earn=E.earn.map(e=>e.id),kinds=new Set([...Object.keys(E.have??{}),...E.earn.flatMap(e=>Object.keys(e.gives))]);
  for(const id of new Set(ids))if(ids.filter(x=>x===id).length>1)F.push(`"${id}" is for sale twice`);
  for(const x of[...E.earn,...E.buy])for(const n of x.needs??[])if(!ids.includes(n))F.push(`"${x.id}" needs "${n}", which nobody sells`);
  for(const b of E.buy){for(const k of Object.keys(b.cost))if(!kinds.has(k))F.push(`"${b.id}" costs ${k}, which nobody can earn`);for(const k of Object.keys(b.more??{}))if(!earn.includes(k))F.push(`"${b.id}" helps with "${k}", which does not exist`)}
  if(F.length)return{faults:F,soft,runs:[]};
  const runs=Object.keys(PLAYERS).map(w=>play(E,w)),m=x=>x===Infinity?'never':`${x.toFixed(1)} minutes`;
  for(const r of runs){
    if(lim.first&&r.first>lim.first)F.push(`${r.who}: the first thing after ${m(r.first)}, not within ${lim.first}`);
    if(lim.wait&&r.wait>lim.wait)F.push(`${r.who}: waits ${m(r.wait)} for "${r.waited}", more than ${lim.wait}`);
    if(r.done&&lim.wait&&E.minutes-r.end>lim.wait)F.push(`${r.who}: has everything after ${m(r.end)}, and then money is useless`);
    if(lim.left){const top=Math.max(...E.buy.map(b=>size(b.cost))),left=size(r.have);if(left>top*lim.left)F.push(`${r.who}: ends with ${Math.round(left)}, ${(left/top).toFixed(1)} times the dearest price`)}}
  const none=E.buy.filter(b=>runs.every(r=>r.never.includes(b.id)));for(const b of none)F.push(`nobody ever buys "${b.id}"`);
  for(const b of E.buy)if(!none.includes(b)&&runs.filter(r=>r.never.includes(b.id)).length>2)soft.push(`only one kind of player ever buys "${b.id}"`);
  if(!E.limits)soft.push('no limits are set, so only what is impossible was looked for');
  return{faults:F,soft,runs}}

if(globalThis.process?.argv?.[1]?.replaceAll('\\','/').endsWith('economy/economy.mjs')){
  const{readFileSync}=await import('node:fs'),[cmd,file]=process.argv.slice(2);
  try{const E=JSON.parse(readFileSync(file,'utf8'));
    if(cmd==='run')for(const w of Object.keys(PLAYERS)){const r=play(E,w);console.log(`${w}: longest wait ${r.wait.toFixed(1)} minutes${r.never.length?', never bought '+r.never.join(', '):''}`);for(const l of r.log)console.log(`  ${l.at.toFixed(1).padStart(6)}  ${l.id.padEnd(16)} ${Object.entries(l.price).map(([k,v])=>v+' '+k).join(', ')}`)}
    else if(cmd==='check'){const r=check(E);console.log([r.faults.length?'no ':'yes it holds for '+Object.keys(PLAYERS).join(', '),...r.faults.map(f=>'    '+f),...r.soft.map(f=>'    note: '+f)].join('\n'));process.exitCode=r.faults.length?1:0}
    else throw Error('say check or run, and a file')}catch(e){console.log('?   '+e.message);process.exitCode=2}
}
