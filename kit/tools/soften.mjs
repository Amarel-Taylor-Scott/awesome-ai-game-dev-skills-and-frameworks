// A repair: pulls light and dark together where a film flashes. kit soften IN.mp4 OUT.mp4
import {make,yes,no,ff,join} from '../lib.mjs';import {worst} from './flash.mjs';
export const about='makes a flashing film calm',takes='film',gives='film',repairs='calm',needs=['ffmpeg'],unit='flashes a second';
export function run([a,b]){if(!b)return no('say where to write: kit soften IN.mp4 OUT.mp4');let last;for(const c of [.75,.6,.45,.3,.2,.12,.07]){ff('-v','error','-i',a,'-vf',`eq=contrast=${c}:brightness=${(-.02*(1-c)).toFixed(3)}`,'-c:v','libx264','-crf','18','-pix_fmt','yuv420p','-c:a','copy',b);last=worst(b).best;if(last<=3)return yes(last,unit,`contrast ${c}`)}return no('still flashes. Film it again',last,unit)}
