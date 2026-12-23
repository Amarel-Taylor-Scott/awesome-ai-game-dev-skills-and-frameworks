// Loud enough to hear, never so loud that it breaks. Between -20 and -12 LUFS, peaks below -0.5 dB.
import {ff,make,yes,no,dunno,join} from '../lib.mjs';
export const about='loudness and peaks',takes=['film','sound'],asks='pleasant to hear',needs=['ffmpeg'],unit='LUFS';
export function run([f]){const L=ff('-i',f,'-vn','-af','ebur128=peak=true','-f','null','-').log;if(!/Audio:/.test(L))return dunno('there is no sound in it');const I=+(L.match(/I:\s+(-?[\d.]+|-inf) LUFS/g)?.at(-1).match(/-?[\d.]+/)?.[0]??-99),P=+(L.match(/Peak:\s+(-?[\d.]+) dBFS/g)?.at(-1).match(/-?[\d.]+/)?.[0]??0);return I<-20?no(`too quiet: ${I} LUFS`,I,unit):I>-12?no(`too loud: ${I} LUFS`,I,unit):P>-.5?no(`peaks at ${P} dB`,I,unit):yes(I,unit)}
const tone=(d,n,v,s=5)=>make(join(d,n),'-f','lavfi','-i',`anoisesrc=color=pink:d=${s}:a=${v}:seed=4`);
export const samples=d=>({good:[tone(d,'a.wav',.55),tone(d,'b.wav',.7),tone(d,'c.wav',.6)].map(x=>[x]),bad:[tone(d,'quiet.wav',.02),tone(d,'hush.wav',.08)].map(x=>[x]).concat([[make(join(d,'loud.wav'),'-f','lavfi','-i','sine=f=900:d=5','-af','volume=20dB')]])});
