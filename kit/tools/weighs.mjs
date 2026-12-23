// How heavy is it? A game that takes a minute to load is not played. kit weighs --at=30 FOLDER
import {isDir,walk,statSync,write,mkdirSync,writeFileSync,join,yes,no} from '../lib.mjs';
export const about='folders that are too heavy',takes=['folder','film','picture','page'],asks='light enough',needs=[],unit='MB';
export function run([f],o={}){const v=+((isDir(f)?walk(f):[f]).reduce((a,p)=>a+statSync(p).size,0)/1e6).toFixed(2),m=+(o.at??40);return v<=m?yes(v,unit):no(`${v} MB, ${m} allowed`,v,unit)}
const D=(d,n,mb)=>{const p=join(d,n);mkdirSync(p);writeFileSync(join(p,'x.bin'),Buffer.alloc(mb*1e6));return[p]};
export const samples=d=>({good:[D(d,'a',1),D(d,'b',12),D(d,'c',30)],bad:[D(d,'x',44),D(d,'y',60),D(d,'z',90)]});
