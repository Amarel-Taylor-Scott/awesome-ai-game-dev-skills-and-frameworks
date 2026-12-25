// The page's clock in our hands. Runs before the game's own code. First it runs live, so the game can load. After HOLD() time moves only when STEP(ms) is called.
// Everything that asks for the time gets ours: requestAnimationFrame, performance.now, Date.now, setTimeout, setInterval, and the animations of the style sheet.
(()=>{const raf=window.requestAnimationFrame.bind(window),now=performance.now.bind(performance),wait=window.setTimeout.bind(window),D=Date,day=D.now()-now();
let t=now(),held=false,id=1,frames=new Map(),timers=new Map(),seen=new Map();
const chance=seed=>()=>{seed=seed+0x6D2B79F5|0;let x=Math.imul(seed^seed>>>15,1|seed);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296};
Math.random=chance(window.WALK_SEED??7); // the same film every time
performance.now=()=>t;
window.Date=class extends D{constructor(...a){a.length?super(...a):super(D.UTC(2026,0,1,12)+t)}static now(){return D.UTC(2026,0,1,12)+t}};
window.requestAnimationFrame=f=>{frames.set(++id,f);return id};window.cancelAnimationFrame=i=>frames.delete(i);
const timer=again=>(f,ms=0,...a)=>{timers.set(++id,{at:t+Math.max(1,+ms||0),f:typeof f==='function'?f:()=>{},a,again:again?Math.max(4,+ms||0):0});return id};
window.setTimeout=timer(false);window.setInterval=timer(true);window.clearTimeout=window.clearInterval=i=>timers.delete(i);
const styles=()=>{for(const a of document.getAnimations()){if(!seen.has(a)){seen.set(a,t-(+a.currentTime||0));a.pause()}a.currentTime=t-seen.get(a)}};
function step(ms){const end=t+ms;for(;;){let n=null;for(const [i,q] of timers)if(q.at<=end&&(!n||q.at<n[1].at))n=[i,q];if(!n)break;const [i,q]=n;t=Math.max(t,q.at);if(q.again)q.at=t+q.again;else timers.delete(i);try{q.f(...q.a)}catch(e){console.error(e)}}
 t=end;const L=[...frames.values()];frames=new Map();for(const f of L)try{f(t)}catch(e){console.error(e)}if(held)styles()}
const live=()=>{if(held)return;const n=now();step(Math.min(100,Math.max(0,n-t)));raf(live)};raf(live);
window.HOLD=()=>{held=true};
// While nobody looks, a visible 2D canvas is not painted: the game goes on, only faster. Hidden canvases (stores of ready pictures) are always painted.
{const C=CanvasRenderingContext2D.prototype;for(const m of ['fill','stroke','fillRect','strokeRect','clearRect','drawImage','fillText','strokeText','putImageData']){const own=C[m];C[m]=function(...a){if(!(window.BLIND&&this.canvas.isConnected))return own.apply(this,a)}}}
// one step, then a breath, so that promises of the game can go on
window.STEP=ms=>{step(ms);return new Promise(r=>wait(r,0))};
window.WALK={get time(){return t}}})();
