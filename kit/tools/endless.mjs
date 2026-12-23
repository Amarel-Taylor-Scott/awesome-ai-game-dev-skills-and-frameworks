// Is an endless world really a world? The same word gives the same place, roads are dry, and a letter arrives. kit endless amber
import {yes,no} from '../lib.mjs';import {Land,tour,WATER} from '../../frameworks/endless-ride/rules.mjs';
export const about='worlds with holes in them',takes='words',asks='a whole world',needs=[],unit='of 100 checks';
export function check(seed,spoil=x=>x){const F=[],a=spoil(new Land(seed)),b=spoil(new Land(seed));let n=0;for(let i=0;i<40;i++){const x=(i*7919)%2400-1200,z=(i*4721)%2400-1200,h=a.height(x,z);n++;if(h!==b.height(x,z)||!Number.isFinite(h))F.push('not the same twice')}for(let i=-2;i<2;i++)for(let j=-2;j<2;j++)for(const d of [0,1]){const r=a.road(i,j,d);if(!r)continue;for(const p of r.P){n++;if(!(a.height(...p)>WATER+1))F.push('a road under water')}}const t=tour(seed,'bike',1,0,240,a);n+=5;if(!t.ok)F.push('the letter never arrived');return{F,n}}
export function run([seed]){const {F,n}=check(seed);const v=Math.round(100*(1-F.length/n));return F.length?no(F[0],v,unit):yes(v,unit)}
export const samples=()=>({good:[['fox'],['amber'],['quill 7']],bad:[]});
// here a planted fault is a spoiled world, not a file
export const planted=()=>[L=>{const h=L.height.bind(L);L.height=(x,z)=>h(x,z)+Math.random()*.01;return L},L=>{const h=L.height.bind(L);L.height=(x,z)=>h(x,z)-14;return L},L=>{const r=L.route.bind(L);let k=0;L.route=(...a)=>{const q=r(...a);if(q)q.P=q.P.map(([x,z])=>[x+900,z]);return q};return L}].map(f=>check('fox',f).F.length>0);
