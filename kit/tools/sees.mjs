// Is there anything to see? An empty, black or single colored picture is a page that did not load.
import {gray,make,yes,no,join} from '../lib.mjs';
export const about='empty pictures',takes='picture',asks='shows something',needs=['ffmpeg'],unit='contrast';
export function run([f]){const {b}=gray(f,64,64),m=b.reduce((a,x)=>a+x,0)/b.length,v=Math.sqrt(b.reduce((a,x)=>a+(x-m)**2,0)/b.length),k=+v.toFixed(1);return v>5?yes(k,unit):no('nearly one color everywhere',k,unit)}
const P=(d,n,src,...x)=>[make(join(d,n),'-f','lavfi','-i',src,...x,'-frames:v','1')];
export const samples=d=>({good:[P(d,'a.png','testsrc2=s=300x200'),P(d,'b.png','mandelbrot=s=300x200'),P(d,'c.png','gradients=s=300x200:seed=3:c0=black:c1=white')],bad:[P(d,'x.png','color=black:s=300x200'),P(d,'y.png','color=0x143a35:s=300x200'),P(d,'z.png','color=white:s=300x200','-vf','drawbox=4:4:6:6:color=gray')]});
