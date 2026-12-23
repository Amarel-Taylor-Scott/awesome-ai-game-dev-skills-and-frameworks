// Every link inside a folder of texts leads to a file that is there.
import {isDir,walk,read,write,existsSync,mkdirSync,join,yes,no} from '../lib.mjs';import {dirname} from 'node:path';
export const about='links that lead nowhere',takes=['folder','text'],asks='connected',needs=[],unit='broken links';
export function run([f]){const L=(isDir(f)?walk(f):[f]).filter(x=>/\.(md|html)$/.test(x)),B=[];for(const p of L){const t=read(p).replace(/```[\s\S]*?```/g,'');for(const m of t.matchAll(/\]\(([^)\s]+)\)|(?:href|src)="([^"#]+)"/g)){const u=(m[1]??m[2]).split('#')[0].split('?')[0];if(!u||/^(\w+:|\/\/|\/|\$|\{|\.\.\/\.\.\/issues)/.test(u)||u.includes('${'))continue;if(!existsSync(join(dirname(p),decodeURI(u))))B.push(`${p.replace(f,'').replace(/^\//,'')||p}: ${u}`)}}return B.length?no(B.slice(0,3).join('; '),B.length,unit):yes(0,unit)}
const D=(d,n,t)=>{const p=join(d,n);mkdirSync(p);write(join(p,'a.md'),t);write(join(p,'b.md'),'# b');return[p]};
export const samples=d=>({good:[D(d,'g1','[b](b.md) and [web](https://example.com)'),D(d,'g2','no link at all'),D(d,'g3','[top](#a) [b](./b.md#x)')],bad:[D(d,'b1','[c](c.md)'),D(d,'b2','![p](img/p.png)'),D(d,'b3','[b](b.md) [b](../b.md)')]});
