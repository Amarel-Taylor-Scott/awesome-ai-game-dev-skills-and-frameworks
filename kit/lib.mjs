// What all tools share: the contract, a careful strength, and small helpers. No dependencies; film and sound tools need ffmpeg.
import {execFileSync,spawnSync} from 'node:child_process';import {createHash} from 'node:crypto';import {appendFileSync,existsSync,mkdirSync,mkdtempSync,readFileSync,readdirSync,statSync,writeFileSync} from 'node:fs';import {tmpdir} from 'node:os';import {extname,join} from 'node:path';
// The contract. A tool answers {ok: true, false or null for "cannot tell", value, unit, why, sure}. The command ends with 0, 1 or 2.
export const yes=(value,unit='',why='')=>({ok:true,value,unit,why}),no=(why,value,unit='')=>({ok:false,value,unit,why}),dunno=why=>({ok:null,why});
// how sure one can be after so many tries. Few tries never look sure (Wilson, one side, 90 in 100)
export const strength=(good,all,z=1.28)=>{if(!all)return 0;const p=good/all,q=z*z;return Math.round(100*(p+q/(2*all)-z*Math.sqrt(p*(1-p)/all+q/(4*all*all)))/(1+q/all))};
export const tmp=()=>mkdtempSync(join(tmpdir(),'kit-')),has=b=>spawnSync(process.platform==='win32'?'where':'which',[b]).status===0;
export const ff=(...a)=>{const r=spawnSync('ffmpeg',['-hide_banner','-nostdin','-y',...a.map(String)],{maxBuffer:1<<30});if(r.status!==0)throw Error('ffmpeg: '+String(r.stderr).trim().split('\n').at(-1).slice(0,160));return{out:r.stdout,log:String(r.stderr)}};
export const make=(file,...a)=>{ff('-v','error',...a,file);return file};
export const gray=(f,w,h,fps)=>{const b=ff('-v','error','-i',f,'-vf',`${fps?`fps=${fps},`:''}scale=${w}:${h}:flags=area,format=gray`,'-f','rawvideo','-').out;return{b,n:Math.floor(b.length/(w*h)),w,h}};
export const walk=(d,o=[])=>{for(const f of readdirSync(d)){if(['.git','node_modules','__pycache__'].includes(f))continue;const p=join(d,f);statSync(p).isDirectory()?walk(p,o):o.push(p)}return o};
export const isDir=f=>existsSync(f)&&statSync(f).isDirectory(),read=f=>readFileSync(f,'utf8'),write=(f,t)=>{writeFileSync(f,t);return f},sha=b=>createHash('sha256').update(b).digest('hex').slice(0,16);
export const KINDS={film:['.mp4','.webm','.mov','.gif'],picture:['.png','.jpg','.jpeg','.webp'],sound:['.wav','.mp3','.ogg','.m4a'],text:['.md','.txt'],page:['.html'],level:['.json']};
export const kindOf=f=>isDir(f)?'folder':Object.entries(KINDS).find(([,e])=>e.includes(extname(f).toLowerCase()))?.[0]??(existsSync(f)?'file':'words');
export {execFileSync,spawnSync,appendFileSync,existsSync,mkdirSync,readFileSync,readdirSync,statSync,writeFileSync,join};
