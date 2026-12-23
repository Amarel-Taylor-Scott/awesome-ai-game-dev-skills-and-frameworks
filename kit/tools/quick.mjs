// Is it done in time? kit quick --at=2 -- node game.mjs. Counts processor time, so a busy computer changes little.
import {spawnSync,yes,no} from '../lib.mjs';
export const about='slow commands',takes='command',asks='fast enough',needs=[],unit='seconds of work';
export function run(cmd,o={}){const m=+(o.at??1),r=spawnSync('bash',['-c','TIMEFORMAT="%U %S";time "$@" >/dev/null 2>&1','x',...cmd],{timeout:300000}),t=String(r.stderr).trim().split('\n').at(-1).split(' ').reduce((a,x)=>a+ +x,0);return t<=m?yes(+t.toFixed(2),unit):no(`${t.toFixed(1)} s, ${m} s allowed`,+t.toFixed(2),unit)}
const spin=s=>[process.execPath,'-e',`const t=process.cpuUsage().user;while(process.cpuUsage().user-t<${s*1e6});`];
export const samples=()=>({good:[spin(.05),spin(.2),['true']],bad:[spin(1.6),spin(2.2),spin(1.9)]});
