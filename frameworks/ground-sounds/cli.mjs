#!/usr/bin/env node
// Steps as a WAV file, for films.   node frameworks/ground-sounds/cli.mjs snow out.wav [steps 8] [each second 2.4] [weight 0.6]
// or exactly where the feet land:   node frameworks/ground-sounds/cli.mjs --at steps.json out.wav     steps.json: [{"t":0.4,"ground":"snow","weight":0.6}, ...]
import {readFileSync,writeFileSync} from 'node:fs';import {step,wav,GROUNDS} from './ground.mjs';
const a=process.argv.slice(2),R=48000;if(a.length<2){console.log('grounds: '+GROUNDS.join(', '));process.exit(2)}
const L=a[0]==='--at'?JSON.parse(readFileSync(a[1],'utf8')):Array.from({length:+(a[2]??8)},(_,i)=>({t:.1+i/+(a[3]??2.4),ground:a[0],weight:+(a[4]??.6)})),to=a[0]==='--at'?a[2]:a[1];const bad=L.find(s=>!GROUNDS.includes(s.ground));if(bad){console.log(`no ground called ${bad.ground}. There are: ${GROUNDS.join(', ')}`);process.exit(1)}
const o=new Float32Array(Math.ceil((Math.max(...L.map(s=>s.t))+.5)*R));L.forEach((s,i)=>{const d=step(s.ground,{weight:s.weight??.6,seed:i+1,rate:R}),at=Math.round(s.t*R);d.forEach((v,k)=>{o[at+k]+=v*(i%2?.94:1)})});writeFileSync(to,wav(o,R));console.log(`${to}: ${L.length} steps, ${(o.length/R).toFixed(1)} s`);
