#!/usr/bin/env node
// Words of a game in many languages: a check, a pretend language to test the layout with, and the function the game calls.
//   node frameworks/words/words.mjs check en.json de.json pt-BR.json   the first one is the original
//   node frameworks/words/words.mjs pretend en.json > xx.json          longer words with accents: what is cut off now will be cut off later
//   node frameworks/words/words.mjs missing en.json de.json            only what still has to be translated, as a file
// In the game: const t = words(de, en); t('hello', {name:'Pim'}); t('fish', {n: 3})
const holes=s=>[...String(s).matchAll(/\{(\w+)\}/g)].map(m=>m[1]),forms=w=>typeof w==='string'?{other:w}:w,len=s=>[...s].length,all=w=>[...new Set(Object.values(forms(w)).flatMap(holes))].sort();
export function words(W,first=W){const P=new Intl.PluralRules(W.language),Q=new Intl.PluralRules(first.language),N=new Intl.NumberFormat(W.language);return(key,x={})=>{let w=W.words[key],R=P;if(w===undefined){w=first.words[key];R=Q}if(w===undefined)return key;if(typeof w!=='string')w=x.n===0&&w.zero?w.zero:w[R.select(x.n??0)]??w.other;return w.replace(/\{(\w+)\}/g,(m,k)=>k in x?typeof x[k]==='number'?N.format(x[k]):String(x[k]):m)}}
export function check(A,B){
  const F=[],soft=[],same=[];let P;try{P=new Intl.PluralRules(B.language).resolvedOptions().pluralCategories}catch{return{faults:[`"${B.language}" is not a language`],soft}}
  if(!Intl.PluralRules.supportedLocalesOf([B.language]).length)soft.push(`this computer does not know the plurals of ${B.language}`);
  for(const[k,a]of Object.entries(A.words)){const b=B.words[k];if(b===undefined){F.push(`"${k}" is missing`);continue}
    const p=all(a),q=all(b),gone=p.filter(x=>!q.includes(x)),more=q.filter(x=>!p.includes(x));if(gone.length)F.push(`"${k}" lost {${gone.join('}, {')}}`);if(more.length)F.push(`"${k}" asks for {${more.join('}, {')}}, which the game does not give`);
    if(typeof a!=='string'){if(typeof b==='string')F.push(`"${k}" needs its plurals: ${P.join(', ')}`);else for(const c of P)if(!b[c]&&c!=='other')F.push(`"${k}" has no form for "${c}"`)}
    const most=A.most?.[k],long=Math.max(...Object.values(forms(b)).map(s=>len(s.replace(/\{\w+\}/g,'00'))));if(most&&long>most)F.push(`"${k}" has ${long} letters, ${most} fit`);
    for(const s of Object.values(forms(b))){if(s!==s.trim())soft.push(`"${k}" begins or ends with a space`);if(/<\/?[a-z]/i.test(s)&&!/<\/?[a-z]/i.test(JSON.stringify(a)))F.push(`"${k}" brings code of its own`)}
    if(B!==A&&JSON.stringify(a)===JSON.stringify(b)&&/\p{L}{4}/u.test(JSON.stringify(forms(a).other).replace(/\{\w+\}/g,'')))same.push(k)}
  for(const k of Object.keys(B.words))if(!(k in A.words))F.push(`nobody uses "${k}"`);
  if(same.length)soft.push(`${same.length} the same as in the original, perhaps not translated: ${same.slice(0,5).join(', ')}`);return{faults:F,soft}}
const TO=Object.fromEntries([...'aceinouyACEINOUY'].map((c,i)=>[c,[...'àçéîñöüýÀÇÉÎÑÖÜÝ'][i]]));
export function pretend(A){const f=s=>{const t=s.split(/(\{\w+\})/).map(p=>/^\{/.test(p)?p:p.replace(/[aceinouy]/gi,c=>TO[c]??c)).join(''),add=Math.max(1,Math.round(len(s)*.35));return`[${t} ${'~'.repeat(add)}]`};return{language:'en-XA',name:'Pretend',words:Object.fromEntries(Object.entries(A.words).map(([k,w])=>[k,typeof w==='string'?f(w):Object.fromEntries(Object.entries(w).map(([c,s])=>[c,f(s)]))]))}}
export const missing=(A,B)=>({language:B.language,words:Object.fromEntries(Object.entries(A.words).filter(([k])=>!(k in B.words)))});

if(globalThis.process?.argv?.[1]?.replaceAll('\\','/').endsWith('words/words.mjs')){
  const{readFileSync}=await import('node:fs'),[cmd,...files]=process.argv.slice(2);
  try{if(!files.length)throw Error('say check, pretend or missing, and files');const L=files.map(f=>JSON.parse(readFileSync(f,'utf8')));
    if(cmd==='pretend')console.log(JSON.stringify(pretend(L[0]),null,1));else if(cmd==='missing')console.log(JSON.stringify(missing(L[0],L[1]),null,1));
    else if(cmd==='check'){let bad=0;L.forEach((B,i)=>{const r=check(L[0],B);bad+=r.faults.length;console.log([`${r.faults.length?'no ':'yes'} ${files[i]}: ${Object.keys(B.words).length} of ${Object.keys(L[0].words).length}`,...r.faults.map(f=>'    '+f),...r.soft.map(f=>'    note: '+f)].join('\n'))});process.exitCode=bad?1:0}
    else throw Error('say check, pretend or missing, and files')}catch(e){console.log('?   '+e.message);process.exitCode=2}
}
