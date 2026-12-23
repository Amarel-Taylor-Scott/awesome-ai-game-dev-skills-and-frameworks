#!/usr/bin/env node
// The endless world on a typewriter: a map around the village where a ride begins.   node frameworks/endless-ride/terminal.mjs [word] [meters each letter]
import {Land,LANDS,WATER,WIDE} from './rules.mjs';
const seed=process.argv[2]??'fox',S=+(process.argv[3]??14),L=new Land(seed),h=L.home,W=78,H=30,A=['.',',','"',"'",':',';'];console.log(`World "${seed}". O is ${h.name}. # roads, o villages, ~ water, ^ hills\n`);
for(let j=-H/2;j<H/2;j++){let o='';for(let i=-W/2;i<W/2;i++){const x=h.x+i*S,z=h.z+j*S*2,n=L.square(x,z),y=L.height(x,z),w=L.way(x,z);o+=i===0&&j===0?'O':n<S?'o':w&&w.d<Math.max(WIDE,S*.75)?'#':y<WATER?'~':y>13?'^':A[L.land(x,z)%A.length]}console.log(o)}
const near=new Set();for(let a=0;a<6.28;a+=.2)for(let r=0;r<600;r+=60)near.add(LANDS[L.land(h.x+Math.sin(a)*r,h.z+Math.cos(a)*r)].title);console.log('\nLands around: '+[...near].join(', '));
