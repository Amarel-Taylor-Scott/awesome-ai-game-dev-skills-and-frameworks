// A shelf of ideas and storylines that can be asked, mixed and given other people.
//   formats({stay:'choose'})   quests({lock:'guard'})
//   ideas({who:'bear', play:'race', has:'soup'})      storylines({plant:'spoon'})      mixed(7)      cast(story,{Oda:'Mara',Pim:'Joss'})
import {readFileSync} from 'node:fs';
const load=f=>JSON.parse(readFileSync(new URL(f,import.meta.url),'utf8')),I=load('ideas.json'),S=load('storylines.json'),F=load('formats.json'),Q=load('quests.json');
const fits=(x,q)=>Object.entries(q).every(([k,v])=>k==='has'?JSON.stringify(x).toLowerCase().includes(String(v).toLowerCase()):x[k]===v);
export const ideas=(q={})=>I.filter(x=>fits(x,q)),formats=(q={})=>F.filter(x=>'has' in q?fits(x,q):fits(x.choice,q)),quests=(q={})=>Q.filter(x=>'has' in q?fits(x,q):fits(x.choice,q)),storylines=(q={})=>S.filter(x=>'has' in q?fits(x,q):fits(x.choice,q));
const h=(n,s)=>{let v=Math.imul(n+1,374761393)^Math.imul(s+7,668265263);v=Math.imul(v^v>>>13,1103515245);return((v^v>>>16)>>>0)/4294967296},from=(k,n,s)=>I[Math.floor(h(n,s)*I.length)][k];
// a new idea from parts of old ones: who, where, what one does, what is odd about it, what is different afterwards. The same number gives the same idea
export const mixed=n=>{const k=I[Math.floor(h(n,3)*I.length)];return{who:from('who',n,1),where:from('where',n,2),play:k.play,verb:k.verb,twist:from('twist',n,4),after:from('after',n,5)}};
export const cast=(story,names)=>({...story,beats:story.beats.map(b=>({...b,text:Object.entries(names).reduce((t,[a,c])=>t.replace(new RegExp(`\\b${a}\\b`,'g'),c),b.text)}))});
