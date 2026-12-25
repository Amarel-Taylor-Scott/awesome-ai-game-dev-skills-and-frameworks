#!/usr/bin/env node
// A film on paper: is there time to say it, to read it and to see it, and does what is planted pay off?
//   node frameworks/shots/shots.mjs check shots.json       0 good, 1 faults
//   node frameworks/shots/shots.mjs board shots.json OUT.svg   the storyboard: one frame a shot, with times and words
//   node frameworks/shots/shots.mjs subtitles shots.json   what is spoken, as .srt
//   node frameworks/shots/shots.mjs plan shots.json        a plan for frameworks/walkthrough, if the film shows a game
const words=t=>t?t.trim().split(/\s+/).length:0,sum=L=>L.reduce((a,b)=>a+b,0);
export const SPEAK=2.7,READ=3; // words a second that one can say calmly, and read while something moves
export const times=P=>{let t=0;return P.shots.map(s=>{const a=t;t+=s.secs;return[a,t]})};
export function check(P){
  const F=[],soft=[],S=P.shots,T=times(P),total=sum(S.map(s=>s.secs)),at=i=>`${T[i][0].toFixed(1)} s, "${S[i].name}"`,planted=new Map(),paid=new Set();
  S.forEach((s,i)=>{const w=words(s.say),r=words(s.read);
    if(s.secs<.5)F.push(`${at(i)}: ${s.secs} seconds are over before one has seen it`);
    if(w&&w/s.secs>SPEAK)F.push(`${at(i)}: ${w} words need ${(w/SPEAK).toFixed(1)} seconds, there are ${s.secs}`);
    if(r&&r/READ+.4>s.secs)F.push(`${at(i)}: ${r} words to read need ${(r/READ+.4).toFixed(1)} seconds, there are ${s.secs}`);
    if(w>5&&r>5&&s.say!==s.read)F.push(`${at(i)}: one cannot hear one text and read another`);
    for(const p of s.pays??[]){if(!planted.has(p))F.push(`${at(i)}: "${p}" pays off but was never shown before`);paid.add(p)}
    for(const p of s.plants??[])if(!planted.has(p))planted.set(p,i);
    if(i>1&&S[i-1].camera===s.camera&&S[i-2].camera===s.camera&&s.camera!=='page')soft.push(`${at(i)}: the third ${s.camera} shot in a row`);
    if(s.secs>12&&!s.moves&&!s.say)soft.push(`${at(i)}: ${s.secs} seconds in which nothing is said and the camera stands still`)});
  for(const[p,i]of planted)if(!paid.has(p))F.push(`${at(i)}: "${p}" is planted and never matters again`);
  if(P.seconds&&total<P.seconds[0])F.push(`${total.toFixed(1)} seconds are too short, at least ${P.seconds[0]}`);
  if(P.seconds&&total>P.seconds[1])F.push(`${total.toFixed(1)} seconds are too long, at most ${P.seconds[1]}`);
  if(S[0].secs>4&&!S[0].say&&!S[0].read&&!S[0].moves)soft.push('the first shot is long and quiet. Many are gone by then');
  return{faults:F,soft,total}}
const T=x=>`${String(Math.floor(x/3600)).padStart(2,'0')}:${String(Math.floor(x/60)%60).padStart(2,'0')}:${String(Math.floor(x)%60).padStart(2,'0')},${String(Math.round(x*1000)%1000).padStart(3,'0')}`;
export const subtitles=P=>{const t=times(P);return P.shots.map((s,i)=>[s,t[i]]).filter(([s])=>s.say).map(([s,[a,b]],i)=>`${i+1}\n${T(a)} --> ${T(b)}\n${s.say}\n`).join('\n')};
export const plan=P=>{if(!P.player)throw Error('this film shows no game: "player" is missing');return{size:P.size??[1080,1920],fps:30,player:P.player,...(P.ready?{ready:P.ready}:{}),shots:P.shots.map(s=>({name:s.name,secs:s.secs,...(s.skip?{skip:s.skip}:{}),...(s.until?{until:s.until}:{})}))}};
export function board(P){
  const x=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),[w,h]=P.size??[1080,1920],tall=h>w,W=300,H=tall?250:Math.round(W*h/w),t=times(P),wrap=(s,n)=>{const o=[''];for(const q of s.split(/\s+/)){if((o.at(-1)+' '+q).trim().length>n)o.push('');o[o.length-1]=(o.at(-1)+' '+q).trim()}return o},C=tall?P.shots.length===5?5:4:3,cells=P.shots.map((s,i)=>{const fw=tall?Math.round(H*w/h):W,fx=(W-fw)/2,k={wide:.32,above:.3,middle:.55,behind:.55,beside:.55,close:.95,still:.6,page:0}[s.camera],cx=W/2,by=H*.88,r=H*.2*k,lines=[...wrap(s.see,38).slice(0,4).map(l=>[l,600,'#222']),...(s.say?wrap(`Says: ${s.say}`,40).slice(0,4).map(l=>[l,400,'#7a3b12']):[]),...(s.hear?wrap(`Sound: ${s.hear}`,40).slice(0,2).map(l=>[l,400,'#3a5a86']):[]),...wrap(`Why: ${s.why}`,40).slice(0,3).map(l=>[l,400,'#667'])];
    const who=k?s.camera==='above'?`<circle cx="${cx}" cy="${H*.55}" r="${r*1.3}" fill="#34507e"/>`:`<circle cx="${cx}" cy="${by-r*3.1}" r="${r}" fill="#34507e"/><path d="M${cx-r*1.3} ${by}q0 ${-r*2.1} ${r*1.3} ${-r*2.1}q${r*1.3} 0 ${r*1.3} ${r*2.1}z" fill="#34507e"/>`:'';
    const read=s.read?wrap(s.read,Math.max(12,Math.round(fw/11))).slice(0,3).map((l,q)=>`<rect x="${cx-l.length*4.9-6}" y="${H*.2+q*22-16}" width="${l.length*9.8+12}" height="22" fill="#fffdf4"/><text x="${cx}" y="${H*.2+q*22}" text-anchor="middle" font-weight="800" font-size="16" fill="#1a1a2a">${x(l)}</text>`).join(''):'';
    return{lines,svg:`<clipPath id="c${i}"><rect x="${fx}" width="${fw}" height="${H}" rx="8"/></clipPath><g clip-path="url(#c${i})"><rect x="${fx}" width="${fw}" height="${H}" fill="#dfe7f2"/><rect x="${fx}" y="${H*.7}" width="${fw}" height="${H*.3}" fill="#c3cfe0"/>${who}</g><rect x="${fx}" width="${fw}" height="${H}" rx="8" fill="none" stroke="#223" stroke-width="2"/>${read}<text y="${H+24}" font-weight="800" font-size="16" fill="#111">${i+1}. ${x(s.name)}</text><text x="${W}" y="${H+24}" text-anchor="end" font-size="14" fill="#667">${t[i][0].toFixed(1)} to ${t[i][1].toFixed(1)} s, ${s.camera}</text>${lines.map(([l,b,c],q)=>`<text y="${H+46+q*18}" font-size="14" font-weight="${b}" fill="${c}">${x(l)}</text>`).join('')}`}});
  let y=86,out='';for(let r=0;r<cells.length;r+=C){const row=cells.slice(r,r+C);out+=row.map((c,i)=>`<g transform="translate(${30+i*(W+30)} ${y})">${c.svg}</g>`).join('');y+=H+66+Math.max(...row.map(c=>c.lines.length))*18}
  const wide=30+Math.min(C,cells.length)*(W+30);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${wide} ${y}" width="${wide}" height="${y}" font-family="system-ui,sans-serif"><rect width="100%" height="100%" fill="#fff"/><text x="30" y="48" font-size="28" font-weight="900" fill="#111">${x(P.title)}</text><text x="${wide-30}" y="48" text-anchor="end" font-size="16" fill="#667">${P.shots.length} shots, ${t.at(-1)[1].toFixed(1)} seconds</text>${out}</svg>\n`}

if(globalThis.process?.argv?.[1]?.replaceAll('\\','/').endsWith('shots/shots.mjs')){
  const{readFileSync,writeFileSync}=await import('node:fs'),[cmd,file,out]=process.argv.slice(2);
  try{const P=JSON.parse(readFileSync(file,'utf8'));
    if(cmd==='subtitles')console.log(subtitles(P));else if(cmd==='plan')console.log(JSON.stringify(plan(P),null,1));
    else if(cmd==='board'){if(!out)throw Error('say where to: OUT.svg');writeFileSync(out,board(P));console.log(out)}
    else if(cmd==='check'){const r=check(P);console.log([`${r.faults.length?'no ':'yes'} ${P.shots.length} shots, ${r.total.toFixed(1)} seconds`,...r.faults.map(f=>'    '+f),...r.soft.map(f=>'    note: '+f)].join('\n'));process.exitCode=r.faults.length?1:0}
    else throw Error('say check, board, subtitles or plan, and a file')}catch(e){console.log('?   '+e.message);process.exitCode=2}
}
