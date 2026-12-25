#!/usr/bin/env node
// One file says what a player can do and with what. Keyboard, finger and gamepad read it, the help page too, and a check finds what is missing.
//   node frameworks/controls/controls.mjs check controls.json   0 good, 1 faults, 2 cannot tell
//   node frameworks/controls/controls.mjs help controls.json    the table for players
// In the game:
//   import {Controls} from './controls.mjs'
//   const C = new Controls(plan).listen(canvas)
//   every step of the game: C.step(); if (C.now('jump')) ...   if (C.held('duck')) ...
//   C.mode = 'menu'                 only actions for the menu answer
//   C.remap('jump', ['KeyW'])       C.own() is what to save, new Controls(plan, saved) brings it back
export const TOUCH={tap:'tap','tap-left':'tap on the left','tap-right':'tap on the right',hold:'hold','hold-left':'hold on the left','hold-right':'hold on the right','swipe-left':'swipe left','swipe-right':'swipe right','swipe-up':'swipe up','swipe-down':'swipe down',button:'button on the screen'};
const PAD={a:0,b:1,x:2,y:3,lb:4,rb:5,lt:6,rt:7,back:8,start:9,up:12,down:13,left:14,right:15},STICK={'stick-left':[0,-1],'stick-right':[0,1],'stick-up':[1,-1],'stick-down':[1,1]};
// Keys that belong to the browser or to people who cannot use a mouse
const TAKEN={Tab:'moves the focus for people without a mouse',F5:'loads the page again',F11:'fills the screen',F12:'opens the tools',MetaLeft:'belongs to the computer',MetaRight:'belongs to the computer',AltLeft:'opens the menu of the browser',ControlLeft:'closes the tab together with W',ControlRight:'closes the tab together with W'};
export const keyName=k=>({ArrowLeft:'left arrow',ArrowRight:'right arrow',ArrowUp:'up arrow',ArrowDown:'down arrow',Space:'space',Enter:'enter',Escape:'esc',ShiftLeft:'left shift',ShiftRight:'right shift'})[k]??k.replace(/^(Key|Digit)/,'');

export function check(plan){
  const F=[],soft=[],A=Object.entries(plan.actions),meet=(a,b)=>!a.when||!b.when||a.when.some(w=>b.when.includes(w));
  A.forEach(([n,a],i)=>{
    for(const k of a.keys)if(TAKEN[k])F.push(`"${n}" uses ${keyName(k)}, which ${TAKEN[k]}`);
    if(a.must!==false){
      if(!a.touch)F.push(`"${n}" cannot be done with a finger`);
      if(!a.keys.length)F.push(`"${n}" cannot be done with a keyboard`);
      if(!a.pad?.length)soft.push(`"${n}" cannot be done with a gamepad`);
    }
    for(const[m,b]of A.slice(i+1)){
      if(!meet(a,b))continue;
      for(const what of['keys','pad'])for(const k of a[what]??[])if(b[what]?.includes(k))F.push(`"${n}" and "${m}" both use ${what==='keys'?keyName(k):k}`);
      if(a.touch&&a.touch!=='button'&&b.touch!=='button'&&b.touch){
        const[p,q]=[a.touch.split('-'),b.touch.split('-')];
        if(p[0]===q[0]&&(p[0]==='swipe'?p[1]===q[1]:!p[1]||!q[1]||p[1]===q[1]))F.push(`"${n}" and "${m}" both use a ${TOUCH[a.touch]}`);
      }
    }
  });
  // One hand on the keys: is every needed key on one side?
  const RIGHT=/^(Arrow|Numpad|Enter|ShiftRight|Slash|Period|Comma|Key[YUIOPHJKLNM]|Digit[67890])/,must=A.filter(([,a])=>a.must!==false&&a.keys.length),side=right=>must.every(([,a])=>a.keys.some(k=>k==='Space'||RIGHT.test(k)===right));
  if(!side(true)&&!side(false))soft.push('nobody can play this with one hand on the keyboard');
  return{faults:F,soft};
}
export function help(plan,own={}){const L=['| | Keyboard | Finger | Gamepad |','|---|---|---|---|'];for(const[n,a]of Object.entries(plan.actions))L.push(`| ${a.say} | ${(own[n]??a.keys).map(keyName).join(' or ')} | ${a.touch?TOUCH[a.touch]:''} | ${(a.pad??[]).join(' or ')} |`);return L.join('\n')}

export class Controls{
  constructor(plan,own={}){this.plan=plan;this.mode=null;this.keys={};for(const[n,a]of Object.entries(plan.actions))this.keys[n]=own[n]??a.keys;this.down=new Set();this.fresh=new Set();this.finger=new Set();this.pads=new Set();this.hit=new Set();this.off=[]}
  on(n){const w=this.plan.actions[n]?.when;return!w||this.mode===null||w.includes(this.mode)}
  own(){const o={};for(const[n,k]of Object.entries(this.keys))if(k.join()!==this.plan.actions[n].keys.join())o[n]=k;return o}
  // Gives the names of actions that would then share a key, and changes nothing if there are any
  remap(n,keys){const a=this.plan.actions,clash=Object.keys(a).filter(m=>m!==n&&this.keys[m].some(k=>keys.includes(k))&&(!a[n].when||!a[m].when||a[n].when.some(w=>a[m].when.includes(w))));if(!clash.length)this.keys[n]=keys;return clash}
  press(n){if(this.plan.actions[n])this.fresh.add(n)}
  touch(kind,on=true){for(const[n,a]of Object.entries(this.plan.actions))if(a.touch===kind||a.touch===kind.split('-')[0]&&!kind.startsWith('swipe')){if(kind.startsWith('hold'))on?this.finger.add(n):this.finger.delete(n);if(on&&this.on(n))this.fresh.add(n)}}
  key(code,on){if(!on){this.down.delete(code);return false}const was=this.down.has(code);this.down.add(code);let used=false;for(const[n,k]of Object.entries(this.keys))if(k.includes(code)&&this.on(n)){used=true;if(!was)this.fresh.add(n)}return used}
  readPads(pads){const now=new Set();for(const p of pads){if(!p)continue;for(const[n,a]of Object.entries(this.plan.actions))for(const b of a.pad??[])if(STICK[b]?p.axes[STICK[b][0]]*STICK[b][1]>.5:p.buttons[PAD[b]]?.pressed)now.add(n)}for(const n of now)if(!this.pads.has(n)&&this.on(n))this.fresh.add(n);this.pads=now}
  // Once for every step of the game. A press between two steps is never lost, and never counts twice
  step(){this.readPads(globalThis.navigator?.getGamepads?.()??[]);this.hit=this.fresh;this.fresh=new Set()}
  now(n){return this.hit.has(n)&&this.on(n)}
  held(n){return this.on(n)&&(this.finger.has(n)||this.pads.has(n)||this.keys[n].some(k=>this.down.has(k)))}
  letGo(){this.down.clear();this.finger.clear();this.pads.clear();this.fresh.clear()}
  listen(el,win=globalThis){
    const on=(t,e,f,o)=>{t.addEventListener(e,f,o);this.off.push(()=>t.removeEventListener(e,f,o))},P=new Map(),typing=e=>e.target?.closest?.('input,textarea,select,[contenteditable]');
    on(win,'keydown',e=>{if(typing(e)||e.ctrlKey||e.metaKey||e.altKey)return;if(this.key(e.code,true))e.preventDefault()});
    on(win,'keyup',e=>this.key(e.code,false));
    // Somebody changes the window while a key is down: the key would stay down for ever
    on(win,'blur',()=>{this.letGo();P.clear()});
    const side=e=>{const r=el.getBoundingClientRect();return e.clientX-r.left<r.width/2?'left':'right'};
    on(el,'pointerdown',e=>{el.setPointerCapture?.(e.pointerId);const p={x:e.clientX,y:e.clientY,side:side(e),t:setTimeout(()=>{p.held=true;this.touch('hold-'+p.side)},180)};P.set(e.pointerId,p)});
    on(el,'pointermove',e=>{const p=P.get(e.pointerId);if(!p||p.done||p.held)return;const x=e.clientX-p.x,y=e.clientY-p.y;if(Math.hypot(x,y)<28)return;p.done=true;clearTimeout(p.t);this.touch('swipe-'+(Math.abs(x)>Math.abs(y)?x<0?'left':'right':y<0?'up':'down'))});
    const end=e=>{const p=P.get(e.pointerId);if(!p)return;P.delete(e.pointerId);clearTimeout(p.t);if(p.held)this.touch('hold-'+p.side,false);else if(!p.done&&e.type==='pointerup')this.touch('tap-'+p.side)};
    on(el,'pointerup',end);on(el,'pointercancel',end);el.style&&(el.style.touchAction='none');return this;
  }
  stop(){for(const f of this.off)f();this.off=[];this.letGo()}
}

if(globalThis.process?.argv?.[1]?.replaceAll('\\','/').endsWith('controls/controls.mjs')){
  const{readFileSync}=await import('node:fs'),[cmd,file]=process.argv.slice(2);
  try{const P=JSON.parse(readFileSync(file,'utf8'));if(cmd==='help')console.log(help(P));else if(cmd==='check'){const{faults,soft}=check(P);console.log([faults.length?'no ':'yes '+Object.keys(P.actions).length+' actions, each with a key and a finger',...faults.map(f=>'    '+f),...soft.map(f=>'    note: '+f)].join('\n'));process.exitCode=faults.length?1:0}else throw Error('say check or help, and a file')}catch(e){console.log('?   '+e.message);process.exitCode=2}
}
