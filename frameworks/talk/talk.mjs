#!/usr/bin/env node
// Conversations with answers, as one file. A program has every possible talk and says where one gets stuck.
//   node frameworks/talk/talk.mjs check talk.json    0 good, 1 faults, 2 too big to try everything
//   node frameworks/talk/talk.mjs play talk.json     talk in the terminal
//   node frameworks/talk/talk.mjs map talk.json      a drawing for Markdown (mermaid)
// In the game: const t = new Talk(plan); t.line, t.answers(), t.go(0), t.over
const words=t=>t.trim().split(/\s+/).length;
export class Talk{
  constructor(plan,has=plan.has??[]){this.plan=plan;this.has=new Set(has);this.enter(plan.start)}
  enter(id){const l=this.plan.lines[id];if(!l)throw Error(`there is no line "${id}"`);this.id=id;this.line=l;this.change(l);return this}
  change(x){for(const g of x.gives??[])this.has.add(g);for(const g of x.takes??[])this.has.delete(g)}
  answers(){return(this.line.answers??[]).filter(a=>(a.needs??[]).every(n=>this.has.has(n))&&!(a.without??[]).some(n=>this.has.has(n)))}
  get over(){return!this.line.answers&&!this.line.to}
  // Number of an answer among those that are shown. Without a question it just goes on
  go(i=0){if(this.over)return this;if(!this.line.answers)return this.enter(this.line.to);const a=this.answers()[i];if(!a)throw Error(`there is no answer ${i} at "${this.id}"`);this.change(a);return this.enter(a.to)}
  key(){return this.id+'|'+[...this.has].sort().join()}
  copy(){const t=Object.create(Talk.prototype);return Object.assign(t,this,{has:new Set(this.has)})}
}
export function check(plan,{most=50000}={}){
  const F=[],soft=[],L=plan.lines,add=t=>F.includes(t)||F.push(t);
  const goes=(from,to)=>{if(!L[to])add(`"${from}" leads to "${to}", which does not exist`)};
  goes('start',plan.start);
  for(const[id,l]of Object.entries(L)){if(l.to)goes(id,l.to);for(const a of l.answers??[])goes(id,a.to);
    if(l.to&&l.answers)add(`"${id}" has answers and also goes on by itself`);if(l.end&&(l.to||l.answers))add(`"${id}" is an ending, but it goes on`);
    if(words(l.say)>(plan.longest??30))add(`"${id}" has ${words(l.say)} words, more than ${plan.longest??30}`);
    if(l.answers&&new Set(l.answers.map(a=>a.say)).size<l.answers.length)soft.push(`"${id}" has the same answer twice`)}
  const given=new Set([...(plan.has??[]),...Object.values(L).flatMap(l=>[...(l.gives??[]),...(l.answers??[]).flatMap(a=>a.gives??[])])]);
  for(const[id,l]of Object.entries(L))for(const a of l.answers??[])for(const n of a.needs??[])if(!given.has(n))add(`"${id}" asks for "${n}", which nobody ever gives`);
  if(F.some(f=>/does not exist/.test(f)))return{faults:F,soft,ends:{},talks:0,full:true};
  // Every state a talk can be in: the line and what one has. Then backwards from the endings
  const seen=new Map(),back=new Map(),todo=[new Talk(plan)],used=new Set(),ends={},goal=[];seen.set(todo[0].key(),todo[0]);let full=true;
  while(todo.length){const t=todo.pop(),k=t.key();
    if(t.over){ends[t.line.end??t.id]=(ends[t.line.end??t.id]??0)+1;goal.push(k);continue}
    const A=t.line.answers?t.answers():[null];if(!A.length)add(`at "${t.id}" there is nothing to answer if one has ${[...t.has].join(', ')||'nothing'}`);
    A.forEach((a,i)=>{if(a)used.add(a);const n=t.copy().go(i),q=n.key();if(!back.has(q))back.set(q,[]);back.get(q).push(k);if(!seen.has(q)){if(seen.size>=most){full=false;return}seen.set(q,n);todo.push(n)}})}
  if(full){const ok=new Set(goal),go=[...goal];while(go.length)for(const p of back.get(go.pop())??[])if(!ok.has(p)){ok.add(p);go.push(p)}
    const lost=new Set([...seen].filter(([k,t])=>!ok.has(k)&&!(t.line.answers&&!t.answers().length)).map(([,t])=>t.id));for(const id of lost)add(`from "${id}" one can get into a circle without an ending`);
    const there=new Set([...seen.values()].map(t=>t.id));for(const[id,l]of Object.entries(L)){if(!there.has(id))add(`nobody ever gets to "${id}"`);else for(const a of l.answers??[])if(!used.has(a))add(`at "${id}" the answer "${a.say}" can never be chosen`)}}
  return{faults:F,soft,ends,talks:seen.size,full}}
export function map(plan){const id=new Map(Object.keys(plan.lines).map((k,i)=>[k,'n'+i])),q=t=>'"'+t.replace(/"/g,"'").replace(/[<>]/g,'')+'"',o=['flowchart TD'];for(const[k,l]of Object.entries(plan.lines)){const s=q(`${l.who}: ${l.say}`);o.push(`  ${id.get(k)}${l.end?`([${s}])`:`[${s}]`}`);if(l.to)o.push(`  ${id.get(k)} --> ${id.get(l.to)}`);for(const a of l.answers??[])o.push(`  ${id.get(k)} -- ${q(a.say+(a.needs?` (needs ${a.needs.join(', ')})`:''))} --> ${id.get(a.to)}`)}return o.join('\n')}

if(globalThis.process?.argv?.[1]?.replaceAll('\\','/').endsWith('talk/talk.mjs')){
  const{readFileSync}=await import('node:fs'),[cmd,file]=process.argv.slice(2);
  try{const P=JSON.parse(readFileSync(file,'utf8'));
    if(cmd==='map')console.log(map(P));
    else if(cmd==='check'){const r=check(P);console.log([r.faults.length?'no ':r.full?`yes every way through was tried: ${r.talks} situations, endings: ${Object.keys(r.ends).join(', ')}`:'?   too many situations to try them all',...r.faults.map(f=>'    '+f),...r.soft.map(f=>'    note: '+f)].join('\n'));process.exitCode=r.faults.length?1:r.full?0:2}
    else if(cmd==='play'){const{createInterface}=await import('node:readline'),I=createInterface({input:process.stdin})[Symbol.asyncIterator](),t=new Talk(P);for(;;){console.log(`\n${t.line.who}: ${t.line.say}`);if(t.over){console.log(`\nThe end: ${t.line.end??t.id}`);break}if(!t.line.answers){t.go();continue}const A=t.answers();if(!A.length){console.log('\nNothing to answer. Run check.');process.exitCode=1;break}A.forEach((a,i)=>console.log(`  ${i+1}  ${a.say}`));const n=await I.next();if(n.done)break;const i=parseInt(n.value,10)-1;if(A[i])t.go(i);else console.log(`A number from 1 to ${A.length}.`)}process.stdin.destroy()}
    else throw Error('say check, play or map, and a file')}catch(e){console.log('?   '+e.message);process.exitCode=2}
}
