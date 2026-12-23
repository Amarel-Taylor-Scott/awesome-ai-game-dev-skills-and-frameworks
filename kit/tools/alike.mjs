// How different two pictures are, from 0 the same to 100. Compare today with yesterday: --at=8 is the most that may change.
import {gray,make,yes,no,join} from '../lib.mjs';
export const about='the difference between two pictures',takes=['picture','picture'],asks='unchanged',needs=['ffmpeg'],unit='of 100 different';
export function run([a,b],o={}){const A=gray(a,48,48).b,B=gray(b,48,48).b;let s=0;for(let i=0;i<A.length;i++)s+=Math.abs(A[i]-B[i]);const v=+Math.min(100,s/A.length/255*400).toFixed(1),m=+(o.at??8);return v<=m?yes(v,unit):no(`${v} is more than ${m}`,v,unit)}
const P=(d,n,src,...x)=>make(join(d,n),'-f','lavfi','-i',src,...x,'-frames:v','1');
export const samples=d=>{const a=P(d,'a.png','testsrc2=s=320x200'),b=P(d,'b.jpg','testsrc2=s=320x200'),m=P(d,'m.png','mandelbrot=s=320x200'),n=P(d,'n.jpg','mandelbrot=s=320x200');return{good:[[a,a],[a,b],[m,n]],bad:[[a,m],[a,P(d,'f.png','testsrc2=s=320x200','-vf','hflip')],[m,P(d,'k.png','mandelbrot=s=320x200','-vf','negate')]]}};
