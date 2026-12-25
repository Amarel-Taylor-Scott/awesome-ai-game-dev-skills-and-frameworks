#!/usr/bin/env node
// Saved games that survive a crash, a full disk, a new version and an old one. Works in browsers and in Node.
//   import {Saves} from './saves.mjs'
//   const S = new Saves({name:'harbor', version:3, steps:{1:d=>({...d,coins:0}), 2:d=>({...d,bag:[]})}, good:d=>Array.isArray(d.bag)})
//   S.save(data)      {ok:true} or {ok:false, why}. Never throws, never destroys the last good one
//   S.load()          {data, from, why}. data is null if there is nothing
//   S.code(data)      text a player can copy to another device, S.read(text) brings it back
//   node frameworks/saves/saves.mjs check SAVE.json    is this file whole?
//   node frameworks/saves/saves.mjs prove              breaks saves in every way we know and looks what is left
// It writes in turns into two places. If the power goes while one is written, the other is still there.
export const sum=t=>{let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(16).padStart(8,'0')};
export const memory=()=>{const m=new Map();return{getItem:k=>m.get(k)??null,setItem:(k,v)=>void m.set(k,String(v)),removeItem:k=>void m.delete(k)}};
export class Saves{
  constructor({name,version=1,steps={},good=()=>true,store}){Object.assign(this,{name,version,steps,good});
    // Reading localStorage throws in some private windows. Then the game still runs, it only forgets
    try{this.store=store??globalThis.localStorage??memory()}catch{this.store=memory()}
    for(let v=1;v<version;v++)if(typeof steps[v]!=='function')throw Error(`there is no step from version ${v} to ${v+1}`)}
  slot(i){return`${this.name}.${'ab'[i]}`}
  look(i){let t;try{t=this.store.getItem(this.slot(i))}catch{return{bad:'the storage does not answer'}}return t===null||t===undefined?null:this.open(t)}
  // Text to data: whole? known version? brought up to today? as it should be?
  open(t){let s;try{s=JSON.parse(t)}catch{return{bad:'half written'}}
    if(!s||typeof s!=='object'||!Number.isInteger(s.v)||!Number.isInteger(s.n)||!s.data||typeof s.data!=='object')return{bad:'not a saved game'};
    if(sum(JSON.stringify(s.data))!==s.sum)return{bad:'damaged',n:s.n};
    if(s.v>this.version)return{bad:'from a newer version',newer:true,n:s.n};
    let d=s.data;try{for(let v=s.v;v<this.version;v++)d=this.steps[v](d);if(!this.good(d))return{bad:'does not look right after the update',keep:true,n:s.n}}catch(e){return{bad:`the update failed: ${e.message}`,keep:true,n:s.n}}
    return{data:d,n:s.n,v:s.v}}
  all(){return[0,1].map(i=>({i,...this.look(i)})).filter(s=>s.data||s.bad)}
  load(){const L=this.all(),ok=L.filter(s=>s.data).sort((a,b)=>b.n-a.n)[0],bad=L.filter(s=>s.bad).map(s=>s.bad);return ok?{data:ok.data,from:ok.v,why:bad.join(', ')}:{data:null,from:null,why:bad.join(', ')}}
  pack(data,n){return JSON.stringify({v:this.version,n,at:new Date().toISOString(),sum:sum(JSON.stringify(data)),data})}
  save(data){
    if(!data||typeof data!=='object')return{ok:false,why:'there is nothing to save'};
    // What it reads back has to be what the game will get, so look at it the way it will be stored
    try{data=JSON.parse(JSON.stringify(data));if(!this.good(data))return{ok:false,why:'this does not look right, so the old one stays'}}catch(e){return{ok:false,why:e.message}}
    const L=this.all(),lost=L.find(s=>s.newer);if(lost)return{ok:false,why:'there is a saved game from a newer version. It stays'};
    if(L.some(s=>s.keep))return{ok:false,why:'an old saved game could not be updated. It stays until that is repaired'};
    const best=L.filter(s=>s.data).sort((a,b)=>b.n-a.n)[0],i=best?1-best.i:0,n=Math.max(0,...L.map(s=>s.n??0))+1,t=this.pack(data,n);
    try{this.store.setItem(this.slot(i),t);if(this.store.getItem(this.slot(i))!==t)throw Error('the storage did not keep it')}catch(e){return{ok:false,why:/quota|full/i.test(e.name+e.message)?'the storage is full':e.message}}
    return{ok:true,n}}
  code(data){const b=new TextEncoder().encode(this.pack(data,1));let s='';for(const x of b)s+=String.fromCharCode(x);return btoa(s).replaceAll('+','-').replaceAll('/','_').replaceAll('=','')}
  read(text){try{const b=atob(text.replace(/\s/g,'').replaceAll('-','+').replaceAll('_','/'));return this.open(new TextDecoder().decode(Uint8Array.from(b,c=>c.charCodeAt(0))))}catch{return{bad:'this is not a code from this game'}}}
}

// Every way to break a save that we know, and what has to be left afterwards
export function prove(){
  const R=[],cfg={name:'p',version:3,steps:{1:d=>({...d,coins:d.gold,gold:undefined}),2:d=>({...d,bag:[]})},good:d=>typeof d.coins==='number'&&Array.isArray(d.bag)},A={coins:1,bag:[]},B={coins:2,bag:['lamp']};
  const t=(name,f)=>{let ok=false,why='';try{ok=f()===true}catch(e){why=e.message}R.push({name,ok,why})},two=()=>{const store=memory(),S=new Saves({...cfg,store});S.save(A);S.save(B);return{store,S}},old=(v,data)=>JSON.stringify({v,n:1,sum:sum(JSON.stringify(data)),data});
  t('the newest one comes back',()=>two().S.load().data.coins===2);
  t('half written: the one before comes back',()=>{const{store,S}=two();store.setItem('p.b',store.getItem('p.b').slice(0,40));return S.load().data.coins===1});
  t('one letter changed: noticed',()=>{const{store,S}=two();store.setItem('p.b',store.getItem('p.b').replace('"coins":2','"coins":9'));return S.load().data.coins===1});
  t('after damage one can save again',()=>{const{store,S}=two();store.setItem('p.b','{');return S.save({coins:3,bag:[]}).ok&&S.load().data.coins===3});
  t('storage full: the old one stays, nothing throws',()=>{const{store,S}=two(),set=store.setItem;store.setItem=()=>{const e=Error('no');e.name='QuotaExceededError';throw e};const r=S.save({coins:3,bag:[]});store.setItem=set;return!r.ok&&/full/.test(r.why)&&S.load().data.coins===2});
  t('version 1 becomes version 3',()=>{const store=memory();store.setItem('p.a',old(1,{gold:7}));const d=new Saves({...cfg,store}).load().data;return d.coins===7&&Array.isArray(d.bag)});
  t('a newer version is not overwritten',()=>{const store=memory();store.setItem('p.a',old(9,{coins:5}));const S=new Saves({...cfg,store});return S.load().data===null&&!S.save(A).ok&&JSON.parse(store.getItem('p.a')).v===9});
  t('an update that fails keeps the old one',()=>{const store=memory();store.setItem('p.a',old(1,{gold:7}));const S=new Saves({...cfg,steps:{...cfg.steps,1:()=>{throw Error('oops')}},store});return S.load().data===null&&!S.save(A).ok&&JSON.parse(store.getItem('p.a')).data.gold===7});
  t('nonsense from the game is not saved',()=>{const{S}=two();return!S.save({coins:NaN,bag:[]}).ok&&!S.save(null).ok&&S.load().data.coins===2});
  t('storage that throws: the game runs on',()=>{const x=()=>{throw Error('denied')},S=new Saves({...cfg,store:{getItem:x,setItem:x}});return S.load().data===null&&!S.save(A).ok});
  t('the code goes to another device and back',()=>{const{S}=two(),c=S.code({coins:4,bag:['tea for Oda, 茶 ☕']});return/^[\w-]+$/.test(c)&&S.read(' '+c+'\n').data.bag[0].endsWith('☕')&&!!S.read(c.slice(0,-9)).bad&&!!S.read('hello').bad});
  t('three hundred saves, a third of them cut off: the last whole one always comes back',()=>{const store=memory(),S=new Saves({...cfg,store});let s=7,whole=0;const r=()=>(s=Math.imul(s,48271)>>>0)/2**32;for(let k=1;k<=300;k++){if(!S.save({coins:k,bag:[]}).ok)return false;if(r()<.33){const L=S.all().filter(x=>x.data).sort((a,b)=>b.n-a.n)[0],key='p.'+'ab'[L.i],x=store.getItem(key);store.setItem(key,x.slice(0,Math.floor(r()*x.length)))}else whole=k;if((S.load().data?.coins??0)!==whole)return false}return true});
  return R}

if(globalThis.process?.argv?.[1]?.replaceAll('\\','/').endsWith('saves/saves.mjs')){
  const{readFileSync}=await import('node:fs'),[cmd,file]=process.argv.slice(2);
  try{if(cmd==='prove'){const R=prove();for(const r of R)console.log(`${r.ok?'yes':'no '} ${r.name}${r.why?': '+r.why:''}`);process.exitCode=R.every(r=>r.ok)?0:1}
    else if(cmd==='check'){const s=JSON.parse(readFileSync(file,'utf8')),S=new Saves({name:'x',version:s.v,steps:Object.fromEntries(Array.from({length:Math.max(0,s.v-1)},(_,i)=>[i+1,d=>d]))}),r=S.open(JSON.stringify(s));console.log(r.data?`yes whole, version ${s.v}`:'no  '+r.bad);process.exitCode=r.data?0:1}
    else throw Error('say prove, or check and a file')}catch(e){console.log('?   '+e.message);process.exitCode=2}
}
