#!/usr/bin/env node
// node frameworks/level-works/cli.mjs help
import {mkdirSync,readdirSync,writeFileSync} from 'node:fs';import {rng,seedOf} from './lib/belief.mjs';import {Memory,shelf} from './lib/memory.mjs';import {desk} from './lib/desk.mjs';import {draw} from './lib/graph.mjs';import {run} from './lib/run.mjs';import * as keeper from './engines/keeper.mjs';import * as boss from './engines/boss.mjs';
const [,,cmd='help',...R]=process.argv,opt=Object.fromEntries(R.filter(a=>a.startsWith('--')).map(a=>{const [k,v]=a.slice(2).split('=');return[k,v??true]})),arg=R.filter(a=>!a.startsWith('--')),all=readdirSync(new URL('domains',import.meta.url)).map(f=>f.slice(0,-4)),load=d=>{if(!all.includes(d)){console.log(`There is no "${d}". There are: ${all.join(', ')}`);process.exit(1)}return import(`./domains/${d}.mjs`)};
const ctx=(D,k)=>({D,home:opt.home,mem:Object.assign(new Memory(D.id,opt.worker??'a',opt.home),{off:!!opt.dry}),rand:rng(seedOf((opt.seed??'1')+k)),ship:D.good??75,dry:!!opt.dry});
const C={help(){console.log(`  one DOMAIN N [--engine=pathfinder|grower|mosaic|swarm] [--dry]   make one thing and show its graph
  many DOMAIN FROM TO        make all that are missing
  boss [--minutes=1]         let the boss decide what is worth the time
  see DOMAIN                 what is on the shelf
  next DOMAIN                one small question. answer ID "text" answers it
  ship DOMAIN                write the finished things
  --home=FOLDER/             keep shelf, memory and desk somewhere else
Domains: ${all.join(', ')}`)},
 async one([d,n]){const D=await load(d),r=await keeper.make(opt.engine??'grower',D,D.order(+n),ctx(D,n));console.log(draw(r.g));console.log(`\n${r.ok?'GOOD':'NOT GOOD ENOUGH'} sure ${r.level} of 100 ${JSON.stringify(r.out?.made??r.why)}`);process.exitCode=r.ok?0:1},
 async many([d,a,b]){const D=await load(d),orders=[];for(let i=+a;i<=+b;i++)orders.push(D.order(i));const c=Object.assign(ctx(D,a+'-'+b),{orders,say:console.log});await run(keeper.compile({D,orders}),keeper.extra(D),c);const have=new Set(shelf.all(d,opt.home).map(x=>x.id));console.log(`made ${orders.filter(o=>have.has(o.id)).length} of ${orders.length}`)},
 async boss(){const DS={};for(const d of all)DS[d]=await load(d);const r=await run(boss.compile(),boss.nodes(DS),{home:opt.home,rand:rng(+(opt.seed??Date.now())),batch:6,slice:30,until:Date.now()+(+(opt.minutes??1))*6e4,say:console.log});console.log((r.val?.check?.out??[]).reduce((a,e)=>a+e.grew,0)+' new things')},
 async see([d]){const D=await load(d);console.log(JSON.stringify(boss.state(D,opt.home)))},
 next([d]){const q=desk.all(d,opt.home).find(q=>q.answer===undefined);console.log(q?`${q.id}\n${q.ask}\n${q.about}\nFor example: ${q.usual}`:'No open questions.')},
 answer([id,a]){const old=desk.get(id,opt.home)?.answer;if(old!==undefined&&!opt.again){console.log(`This one is answered already: "${old}". Add --again to change it.`);process.exitCode=1;return}const F=desk.answer(id,a,'somebody',opt.home);console.log(F.length?'Not taken. '+F.join('. '):'Taken. Thank you.');process.exitCode=F.length?1:0},
 async ship([d]){const D=await load(d);mkdirSync(new URL('out',import.meta.url),{recursive:true});console.log(D.ship(shelf.all(d,opt.home),desk,{writeFileSync}))}};
if(!C[cmd]){console.log(`I do not know "${cmd}".`);C.help();process.exitCode=1}else await C[cmd](arg);
