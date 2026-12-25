#!/usr/bin/env node
// What by others is in your project, may you use it like this, and is everybody named?
//   node frameworks/credits/credits.mjs check credits.json [FOLDER]   0 good, 1 no, 2 a person has to read the terms
//   node frameworks/credits/credits.mjs page credits.json             the page with thanks, as Markdown
// FOLDER is the project. Pictures, sounds, models and fonts in it that stand nowhere are named.
// It knows common licences by name. It is no lawyer, and it cannot know whether what you wrote down is true.
const L={ // may one sell with it, may one change it, does one have to name the maker, do changes have to be shared the same way
  'CC0-1.0':[1,1,0,0],'Unlicense':[1,1,0,0],'Public-Domain':[1,1,0,0],'0BSD':[1,1,0,0],
  'MIT':[1,1,1,0],'Apache-2.0':[1,1,1,0],'BSD-2-Clause':[1,1,1,0],'BSD-3-Clause':[1,1,1,0],'ISC':[1,1,1,0],'Zlib':[1,1,0,0],'OFL-1.1':[1,1,1,1],
  'CC-BY-3.0':[1,1,1,0],'CC-BY-4.0':[1,1,1,0],'CC-BY-SA-3.0':[1,1,1,1],'CC-BY-SA-4.0':[1,1,1,1],'CC-BY-ND-4.0':[1,0,1,0],
  'CC-BY-NC-3.0':[0,1,1,0],'CC-BY-NC-4.0':[0,1,1,0],'CC-BY-NC-SA-4.0':[0,1,1,1],'CC-BY-NC-ND-4.0':[0,0,1,0],
  'GPL-2.0':[1,1,1,1],'GPL-3.0':[1,1,1,1],'AGPL-3.0':[1,1,1,1],'LGPL-3.0':[1,1,1,1],'MPL-2.0':[1,1,1,1]};
const clean=s=>s.trim().toLowerCase().replace(/\s+/g,'-').replace(/-(only|or-later)$/,''),BY=Object.fromEntries(Object.entries(L).map(([k,v])=>[k.toLowerCase(),{name:k,sell:v[0],change:v[1],credit:v[2],share:v[3]}]));Object.assign(BY,{cc0:BY['cc0-1.0'],ofl:BY['ofl-1.1'],'cc-by':undefined});
export const terms=s=>BY[clean(s)];
export const MEDIA=/\.(png|jpe?g|webp|gif|avif|svg|psd|hdr|exr|ktx2|wav|mp3|ogg|flac|m4a|glb|gltf|fbx|obj|blend|bvh|ttf|otf|woff2?|mp4|webm)$/i;
export function check(C,files=[]){
  const F=[],ask=[],soft=[],inside=(f,d)=>f===d||f.startsWith(d.replace(/\/?$/,'/')),seen=new Map();
  for(const x of C.things){const t=terms(x.licence),n=`"${x.name}"`;
    if(seen.has(x.file))F.push(`${x.file} stands there twice`);seen.set(x.file,x);
    if(!t){ask.push(`${n}: read the terms "${x.licence}" yourself. This tool does not know them`);continue}
    if(C.sold&&!t.sell)F.push(`${n} must not be used to earn money (${t.name})`);
    if(x.changed&&!t.change)F.push(`${n} must not be changed (${t.name}), but you did: ${x.changed}`);
    if(t.credit&&!x.by)F.push(`${n} has to name its maker (${t.name})`);
    if(t.credit&&!x.from)F.push(`${n} has no link to where it comes from`);
    if(!x.from&&!t.credit)soft.push(`${n} has no link. In a year nobody will know where it came from`);
    if(t.share)ask.push(`${n}: ${t.name} wants changes, and sometimes more, to be given on under the same terms. Read what that means for you`);
    if(!x.on)soft.push(`${n} has no date. Terms on websites change`)}
  for(const f of files)if(!C.things.some(x=>inside(f,x.file))&&!(C.ours??[]).some(o=>o==='.'||inside(f,o)))F.push(`${f} stands nowhere. Whose is it?`);
  if(files.length)for(const x of C.things)if(!files.some(f=>inside(f,x.file)))soft.push(`${x.file} is in the list but not in the folder`);
  return{faults:F,ask,soft}}
const md=s=>String(s).replace(/[\[\]|<>]/g,c=>'\\'+c);
export function page(C){const G=new Map();for(const x of C.things){const k=terms(x.licence)?.name??x.licence;if(!G.has(k))G.set(k,[]);G.get(k).push(x)}return[`# ${md(C.project)} uses work by others. Thank you.`,...[...G].sort(([a],[b])=>a<b?-1:1).flatMap(([k,X])=>['',`## ${md(k)}`,'',...X.map(x=>`- ${x.from?`[${md(x.name)}](${x.from})`:md(x.name)}${x.by?` by ${md(x.by)}`:''}${x.changed?`. Changed: ${md(x.changed)}`:''}`)])].join('\n')+'\n'}

if(globalThis.process?.argv?.[1]?.replaceAll('\\','/').endsWith('credits/credits.mjs')){
  const{readFileSync,readdirSync}=await import('node:fs'),{join,relative}=await import('node:path'),[cmd,file,folder]=process.argv.slice(2);
  const walk=(d,o=[])=>{for(const e of readdirSync(d,{withFileTypes:true})){if(e.name.startsWith('.')||e.name==='node_modules')continue;const p=join(d,e.name);if(e.isDirectory())walk(p,o);else if(MEDIA.test(e.name))o.push(relative(folder,p).replaceAll('\\','/'))}return o};
  try{const C=JSON.parse(readFileSync(file,'utf8'));if(cmd==='page')console.log(page(C).trim());else if(cmd==='check'){const r=check(C,folder?walk(folder):[]),c=r.faults.length?1:r.ask.length?2:0;console.log([['yes nothing speaks against it','no ','?   a person has to read this'][c],...r.faults.map(f=>'    '+f),...r.ask.map(f=>'    to read: '+f),...r.soft.map(f=>'    note: '+f)].join('\n'));process.exitCode=c}else throw Error('say check or page, and a file')}catch(e){console.log('?   '+e.message);process.exitCode=2}
}
