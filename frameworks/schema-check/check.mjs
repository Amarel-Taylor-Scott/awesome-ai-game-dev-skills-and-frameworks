#!/usr/bin/env node
// Does a file have the shape its tool expects? Plain sentences instead of stack traces. No dependencies.
//   node frameworks/schema-check/check.mjs FILE [SCHEMA]   0 it fits, 1 it does not, 2 cannot tell
//   node frameworks/schema-check/check.mjs guess FILE      which schema is it?
//   node frameworks/schema-check/check.mjs list            all schemas
//   node frameworks/schema-check/check.mjs example NAME    an example to change
//   node frameworks/schema-check/check.mjs all             every file named in schemas/index.json
//   node frameworks/schema-check/check.mjs pages           writes schemas/README.md
// SCHEMA is a name from schemas/ or a path. JSON, lists of JSON objects, .jsonl (line by line) and SKILL.md can be checked.
// It knows the part of JSON Schema 2020-12 that is in KNOWN. A word it does not know is an error, never silently skipped.
import {existsSync,readFileSync,readdirSync,realpathSync,writeFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';

const NOTE=['$schema','$id','$defs','$comment','title','description','examples','default'];
const KNOWN=[...NOTE,'$ref','type','enum','const','required','properties','patternProperties','additionalProperties','propertyNames','minProperties','items','minItems','maxItems','uniqueItems','minLength','maxLength','pattern','minimum','maximum','exclusiveMinimum','multipleOf','anyOf','allOf','not'];
const kind=v=>v===null?'null':Array.isArray(v)?'array':Number.isInteger(v)?'integer':typeof v;
const PLAIN={array:'a list',object:'an object in { }',string:'text in quotes',number:'a number',integer:'a whole number',boolean:'true or false',null:'null'};
const show=v=>{const t=JSON.stringify(v)??'nothing';return t.length>50?t.slice(0,47)+'...':t};
const len=s=>[...s].length;
// Two values are the same if they say the same, in whatever order an object names its fields
const same=v=>JSON.stringify(v,(k,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.entries(x).sort(([a],[b])=>a<b?-1:1)):x);
// Somebody wrote "colour" and we know "color": say so
const near=(a,L)=>{const d=(s,t)=>{let p=[...t].map((_,i)=>i+1);p.unshift(0);for(let i=1;i<=s.length;i++){const q=[i];for(let j=1;j<=t.length;j++)q[j]=Math.min(q[j-1]+1,p[j]+1,p[j-1]+(s[i-1]!==t[j-1]));p=q}return p[t.length]};const part=L.find(x=>x.length>1&&(a.toLowerCase().endsWith(x.toLowerCase())||x.toLowerCase().endsWith(a.toLowerCase())));if(part)return part;const b=L.map(x=>[d(a.toLowerCase(),x.toLowerCase()),x]).sort((x,y)=>x[0]-y[0])[0];return b&&b[0]<=Math.max(1,Math.floor(a.length/3))?b[1]:null};

export function faults(v,S,root=S,at=''){
  const F=[],here=at||'the file',say=t=>F.push(`${here}: ${t}`),has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
  if(S===true)return F;
  if(S===false)return[`${here}: this must not be here`];
  for(const k of Object.keys(S))if(!KNOWN.includes(k))throw Error(`this checker does not know the word "${k}"`);
  if(S.$ref){if(!S.$ref.startsWith('#/'))throw Error(`only references inside one file are followed, not ${S.$ref}`);const to=S.$ref.slice(2).split('/').reduce((o,k)=>o?.[k],root);if(to===undefined)throw Error(`${S.$ref} leads nowhere`);F.push(...faults(v,to,root,at))}
  const k=kind(v);
  if(S.type){const T=[S.type].flat();if(!T.includes(k)&&!(k==='integer'&&T.includes('number'))){say(`has to be ${T.map(t=>PLAIN[t]).join(' or ')}, not ${show(v)}`);return F}}
  if(S.enum&&!S.enum.some(x=>same(x)===same(v))){const n=typeof v==='string'&&near(v,S.enum.filter(x=>typeof x==='string'));say(`${show(v)} is not one of ${S.enum.map(show).join(', ')}${n?`. Did you mean "${n}"?`:''}`)}
  if(has(S,'const')&&same(S.const)!==same(v))say(`has to be ${show(S.const)}`);
  if(k==='string'){
    if(S.minLength&&len(v)<S.minLength)say(v===''?'is empty':`needs at least ${S.minLength} letters`);
    if(S.maxLength!==undefined&&len(v)>S.maxLength)say(`has ${len(v)} letters, at most ${S.maxLength} fit`);
    if(S.pattern&&!RegExp(S.pattern,'u').test(v))say(`${show(v)} does not look right${S.examples?`. Like this: ${show(S.examples[0])}`:` (${S.pattern})`}`);
  }
  if(typeof v==='number'){
    if(has(S,'minimum')&&v<S.minimum)say(`${v} is less than ${S.minimum}`);
    if(has(S,'maximum')&&v>S.maximum)say(`${v} is more than ${S.maximum}`);
    if(has(S,'exclusiveMinimum')&&v<=S.exclusiveMinimum)say(`has to be more than ${S.exclusiveMinimum}, not ${v}`);
    if(S.multipleOf&&Math.abs(v/S.multipleOf-Math.round(v/S.multipleOf))>1e-9)say(`${v} is not a multiple of ${S.multipleOf}`);
  }
  if(k==='array'){
    if(S.minItems&&v.length<S.minItems)say(`needs at least ${S.minItems} ${S.minItems===1?'entry':'entries'}, has ${v.length}`);
    if(has(S,'maxItems')&&v.length>S.maxItems)say(`has ${v.length} entries, at most ${S.maxItems} fit`);
    if(S.uniqueItems){const seen=new Set();for(const x of v){if(seen.has(same(x))){say(`${show(x)} stands there twice`);break}seen.add(same(x))}}
    if(has(S,'items'))v.forEach((x,i)=>F.push(...faults(x,S.items,root,`${at}[${i+1}]`)));
  }
  if(k==='object'){
    const P=S.properties??{},R=Object.entries(S.patternProperties??{}),K=Object.keys(v),go=n=>at?`${at}.${n}`:n;
    for(const r of S.required??[])if(!has(v,r))say(`"${r}" is missing${P[r]?.description?` (${P[r].description})`:''}`);
    if(S.minProperties&&K.length<S.minProperties)say(`needs at least ${S.minProperties} ${S.minProperties===1?'entry':'entries'}`);
    for(const n of K){
      if(S.propertyNames)F.push(...faults(n,S.propertyNames,root,`the name "${n}"`));
      let known=false;
      if(has(P,n)){known=true;F.push(...faults(v[n],P[n],root,go(n)))}
      for(const[r,s]of R)if(RegExp(r,'u').test(n)){known=true;F.push(...faults(v[n],s,root,go(n)))}
      if(!known&&S.additionalProperties===false){const m=near(n,Object.keys(P).filter(x=>!has(v,x)));say(`nobody reads "${n}"${m?`. Did you mean "${m}"?`:''}`)}
      else if(!known&&S.additionalProperties)F.push(...faults(v[n],S.additionalProperties,root,go(n)));
    }
  }
  for(const s of S.allOf??[])F.push(...faults(v,s,root,at));
  if(S.anyOf){const A=S.anyOf.map(s=>faults(v,s,root,at));if(!A.some(a=>!a.length))F.push(...A.sort((a,b)=>a.length-b.length)[0])}
  if(S.not&&!faults(v,S.not,root,at).length)say('has the one shape that is not allowed here');
  return F;
}

const HERE=join(dirname(fileURLToPath(import.meta.url)),'../../schemas');
export const names=()=>readdirSync(HERE).filter(f=>f.endsWith('.schema.json')).map(f=>f.slice(0,-12)).sort();
export const schema=n=>JSON.parse(readFileSync(existsSync(n)&&n.endsWith('.json')?n:join(HERE,n+'.schema.json'),'utf8'));
// A SKILL.md becomes {name, description, ..., text}. Only the simple front matter that skills use: one field on one line
export function skill(t){const m=t.replace(/\r\n/g,'\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);if(!m)throw Error('a skill begins with a block between two lines of ---');const o={};let last=null;for(const l of m[1].split('\n')){const p=l.match(/^([\w-]+):\s*(.*)$/);if(p){last=p[1];o[last]=p[2].replace(/^(["'])(.*)\1$/,'$2')}else if(l.trim()&&last)o[last]=(o[last].replace(/^[>|]-?$/,'')+' '+l.trim()).trim()}return{...o,text:m[2].trim()}}
// Everything in a file that is to be checked: [{at, v}]
export function read(f){
  const t=readFileSync(f,'utf8');
  if(f.endsWith('.md'))return[{at:'',v:skill(t)}];
  if(f.endsWith('.jsonl'))return t.split('\n').map((l,i)=>[l,i]).filter(([l])=>l.trim()).map(([l,i])=>{try{return{at:`line ${i+1}`,v:JSON.parse(l)}}catch(e){throw Error(`line ${i+1} is not JSON: ${e.message}`)}});
  let v;try{v=JSON.parse(t)}catch(e){throw Error(`this is not JSON: ${e.message}`)}
  return Array.isArray(v)?v.map((x,i)=>({at:`entry ${i+1}`,v:x})):[{at:'',v}];
}
const test=(L,S)=>L.flatMap(({at,v})=>faults(v,S).map(f=>at?`${at}, ${f}`:f));
export const check=(file,name)=>{const L=read(file);if(!L.length)throw Error('the file is empty');return{n:L.length,faults:test(L,schema(name))}};
export function guess(file){const L=read(file).slice(0,20);return names().map(n=>{const S=schema(n),need=S.required??[],v=L[0]?.v??{};return{n,faults:test(L,S).length,own:need.filter(k=>k in v).length/(need.length||1)*Math.min(1,need.length/2)}}).filter(x=>x.own>0).sort((a,b)=>a.faults-b.faults||b.own-a.own)}

export function page(){
  const type=(S,root)=>{if(S===true)return'anything';if(S.$ref)return type(S.$ref.slice(2).split('/').reduce((o,k)=>o?.[k],root),root);if(S.enum)return S.enum.map(x=>'`'+x+'`').join(', ');if(S.anyOf)return[...new Set(S.anyOf.map(s=>type(s,root)))].join(' or ');if('const'in S)return'`'+JSON.stringify(S.const)+'`';const t=[S.type??'object'].flat();return t.map(x=>x==='array'?`list${S.items?' of '+type(S.items,root):''}`:x==='object'?'object':x==='integer'?'whole number':x==='boolean'?'true or false':x).join(' or ')};
  const I=JSON.parse(readFileSync(join(HERE,'index.json'),'utf8')),o=['# Schemas','','The shape of every data file in this collection, as [JSON Schema 2020-12](https://json-schema.org). Each works with any checker, or with ours, which needs nothing installed and answers in sentences:','','    node frameworks/schema-check/check.mjs starter/world.json world','    node frameworks/schema-check/check.mjs guess my.json','    node frameworks/schema-check/check.mjs example talk > my-talk.json','','To get help while typing, put `"$schema"` with the path of the schema into the first line of your file. Most editors understand it.','','| Schema | What it describes | Read by |','|---|---|---|'];
  for(const n of names()){const S=schema(n);o.push(`| [${n}](#${n}) | ${S.description} | ${I[n]?.by?.map(b=>`[${b.split('/').at(-1)}](../${b})`).join(', ')??''} |`)}
  for(const n of names()){const S=schema(n),R=new Set(S.required);o.push('',`## ${n}`,'',`${S.description} [The schema](${n}.schema.json)${existsSync(join(HERE,'examples',n+'.json'))?`, [an example](examples/${n}.json)`:''}.`,'','| Field | | What it is |','|---|---|---|');for(const[k,p]of Object.entries(S.properties??{}))if(k!=='$schema')o.push(`| \`${k}\`${R.has(k)?'':' (may be left out)'} | ${type(p,S).replaceAll('|','\\|')} | ${(p.description??'').replaceAll('|','\\|')} |`)}
  return o.join('\n')+'\n';
}

if(process.argv[1]&&realpathSync(process.argv[1])===fileURLToPath(import.meta.url)){
  const[a,b]=process.argv.slice(2),end=(c,t)=>{console.log(t);process.exitCode=c};
  try{
    if(!a)end(2,readFileSync(fileURLToPath(import.meta.url),'utf8').split('\n').slice(1,11).map(l=>l.replace(/^\/\/ ?/,'')).join('\n'));
    else if(a==='list')for(const n of names())console.log(n.padEnd(17)+schema(n).description);
    else if(a==='example')console.log(readFileSync(join(HERE,'examples',b+'.json'),'utf8').trim());
    else if(a==='pages'){writeFileSync(join(HERE,'README.md'),page());console.log('schemas/README.md')}
    else if(a==='guess'){const G=guess(b),g=G[0];if(!g)end(2,'?   no schema looks like this file');else end(g.faults?1:0,g.faults?`no  nearest is ${g.n}, with ${g.faults} faults`:`yes ${g.n}`)}
    else if(a==='all'){const I=JSON.parse(readFileSync(join(HERE,'index.json'),'utf8'));let bad=0,n=0;for(const[s,x]of Object.entries(I))for(const f of x.files){const r=check(join(HERE,'..',f),s);n++;if(r.faults.length){bad++;console.log(`no  ${f} as ${s}\n    ${r.faults.slice(0,5).join('\n    ')}`)}}end(bad?1:0,`${bad?'no ':'yes'} ${n-bad} of ${n} files fit their schema`)}
    else{
      if(!existsSync(a))throw Error(`there is no file ${a}`);
      const s=b??JSON.parse(a.endsWith('.json')?readFileSync(a,'utf8'):'{}').$schema?.split('/').at(-1).replace('.schema.json','')??guess(a)[0]?.n;if(!s)throw Error('no schema looks like this file. Name one');
      const r=check(a,s);if(r.faults.length)end(1,`no  ${a} is not a ${s} yet\n`+r.faults.slice(0,20).map(f=>'    '+f).join('\n')+(r.faults.length>20?`\n    and ${r.faults.length-20} more`:''));else end(0,`yes ${a} is a ${s}${r.n>1?`, all ${r.n} of them`:''}`);
    }
  }catch(e){end(2,'?   '+e.message)}
}
