// Fourteen surfaces, worked out in numbers. No picture files, no drawing program, no browser needed.
//   tile('moss',{size:256,seed:1})   ->  {width,height,data}   data: RGBA, one byte each. Left meets right, top meets bottom.
//   bumps(tile,{strong:2})           ->  the matching normal map, for light that rolls over it
//   png(tile)                        ->  the bytes of a PNG file (Node), or use new ImageData(tile.data,size) in a browser
// The same name, size and seed always give the same picture. colors:['#..','#..','#..'] repaints any surface.
const {floor,sin,cos,PI,min,max,abs,hypot,round}=Math,TAU=2*PI,mix=(a,b,t)=>a+(b-a)*t,clamp=(v,a=0,b=1)=>max(a,min(b,v)),step=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)},mod=(a,n)=>((a%n)+n)%n;
const hash=(x,y,s)=>{let h=Math.imul(x+1,374761393)^Math.imul(y+7,668265263)^Math.imul(s+13,1274126177);h=Math.imul(h^h>>>13,1103515245);h^=h>>>16;return(h>>>0)/4294967296};
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
// all of these repeat: n is how many cells fit into the tile, and cell n is cell 0 again
const noise=(u,v,n,s,m=n)=>{const x=u*n,y=v*m,i=floor(x),j=floor(y),f=x-i,g=y-j,a=f*f*(3-2*f),b=g*g*(3-2*g),h=(p,q)=>hash(mod(p,n),mod(q,m),s);return mix(mix(h(i,j),h(i+1,j),a),mix(h(i,j+1),h(i+1,j+1),a),b)};
const cloud=(u,v,n,s)=>noise(u,v,n,s)*.53+noise(u,v,n*2,s+1)*.27+noise(u,v,n*4,s+2)*.13+noise(u,v,n*8,s+3)*.07;
const cells=(u,v,n,s)=>{const x=u*n,y=v*n,i=floor(x),j=floor(y);let a=9,b=9,id=0;for(let p=-1;p<2;p++)for(let q=-1;q<2;q++){const I=mod(i+p,n),J=mod(j+q,n),d=hypot(i+p+.1+.8*hash(I,J,s)-x,j+q+.1+.8*hash(I,J,s+1)-y);if(d<a){b=a;a=d;id=hash(I,J,s+2)}else if(d<b)b=d}return[a,b,id]};
// every surface: three colors from dark to light, and a function that says for each point how light it is, from 0 to 1
export const SURFACES={
  paper:{title:'Paper',colors:['#d9cdb4','#f3ead6','#fffaf0'],at:(u,v,s)=>.55+(cloud(u,v,48,s)-.5)*.7+(noise(u,v,9,s+9,90)>.8?-.12:0)},
  card:{title:'Card',colors:['#a87f52','#c79c6a','#ddb98a'],at:(u,v,s)=>.5+(noise(u,v,24,s,160)-.5)*.5+(cloud(u,v,40,s+4)-.5)*.5},
  felt:{title:'Felt',colors:['#8a2f2a','#b7463b','#d9705e'],at:(u,v,s)=>{let t=cloud(u,v,60,s)*.6;for(let k=0;k<3;k++){const w=noise(u,v,5,s+k*5)*.24;t+=step(.78,.97,noise(mod(u+w,1),mod(v-w,1),k?70:30,s+20+k,k?30:70))*.32}return t+.12}},
  clay:{title:'Clay with thumb prints',colors:['#b4643c','#d08354','#e6a679'],at:(u,v,s)=>{const n=3,x=u*n,y=v*n,i=floor(x),j=floor(y);let d=9;for(let p=-1;p<2;p++)for(let q=-1;q<2;q++){const I=mod(i+p,n),J=mod(j+q,n);d=min(d,hypot(i+p+.25+.5*hash(I,J,s)-x,(j+q+.25+.5*hash(I,J,s+1)-y)*.72))}const c=cloud(u,v,5,s+5);return .45+(c-.5)*.8+sin(d*62+(c-.5)*9)*.17*step(.62,.2,d)}},
  weave:{title:'Woven cloth',colors:['#2e4a66','#4c7397','#86abc9'],at:(u,v,s)=>{const n=32,x=u*n,y=v*n,i=floor(x),j=floor(y),over=(i+j)%2===0,a=over?y-j:x-i,b=over?x-i:y-j;return clamp(.12+.72*sin(a*PI)*(.6+.4*sin(b*PI))+(hash(over?j:i,over?0:1,s)-.5)*.2+(noise(u,v,128,s)-.5)*.16)}},
  knit:{title:'Knitted wool',colors:['#7a4a1e','#b87532','#e2a85c'],at:(u,v,s)=>{const n=20,x=u*n,i=floor(x),f=x-i-.5,y=v*n+abs(f)*1.1,g=mod(y,1)-.5;return clamp(1.02-hypot((abs(f)-.24)*3.1,g*1.55)*1.05+(noise(u,v,100,s)-.5)*.3)}},
  wood:{title:'Wood grain',colors:['#6b4020','#976236','#c08a55'],at:(u,v,s)=>{const w=noise(u,v,2,s,3)*.9+noise(u,v,4,s+1,6)*.25;return .5+.3*sin((v*7+w)*TAU)*.8+(noise(u,v,10,s+2,150)-.5)*.5}},
  bark:{title:'Bark',colors:['#2f2119','#5d4431','#8d6d4f'],at:(u,v,s)=>{const w=(noise(u,v,4,s,8)-.5)*.16,k=noise(mod(u+w,1),v,18,s+1,5),l=noise(mod(u+w,1),v,40,s+2,9);return step(.2,.62,k)*.62+l*.34}},
  stone:{title:'Laid stones',colors:['#4c4a4b','#817d79','#b2ada5'],at:(u,v,s)=>{const [a,b,id]=cells(u,v,7,s);return step(.03,.16,b-a)*(.42+id*.4)+(cloud(u,v,24,s+6)-.5)*.34}},
  sand:{title:'Sand with ripples',colors:['#c99c5c','#e3bf84','#f6dfb2'],at:(u,v,s)=>.5+.27*sin((v*11+noise(u,v,4,s)*1.5)*TAU)+(noise(u,v,170,s+3)-.5)*.42},
  snow:{title:'Snow',colors:['#b9cde6','#e6eff9','#ffffff'],at:(u,v,s)=>.62+(cloud(u,v,5,s)-.5)*.95+(hash(floor(u*256),floor(v*256),s+4)>.992?.3:0)},
  water:{title:'Water with light on it',colors:['#155a78','#2f8ba6','#c9f2f0'],at:(u,v,s)=>{const x=mod(u+(noise(u,v,4,s+8)-.5)*.12,1),y=mod(v+(noise(u,v,4,s+9)-.5)*.12,1),[a,b]=cells(x,y,6,s),[c,d]=cells(y,x,9,s+3);return .22+step(.16,.0,b-a)*.62+step(.12,.0,d-c)*.26+a*.16}},
  moss:{title:'Moss',colors:['#2c4420','#557a33','#9cbc58'],at:(u,v,s)=>{const [a,,id]=cells(u,v,34,s);return clamp((1-a*1.15)*.62+id*.16+(cloud(u,v,5,s+4)-.5)*.75+.08)}},
  planks:{title:'Planks',colors:['#4b2f1c','#8a5d38','#b98b5e'],at:(u,v,s)=>{const n=5,j=floor(v*n),f=v*n-j,o=hash(j,0,s),x=mod(u+o,1),gap=min(f,1-f)*n>.13&&min(x,1-x)>.006;return gap?.4+hash(j,x<0?1:2,s)*.22+(noise(x,v,7,s+j,110)-.5)*.5+(noise(x,v,3,s+j+40,20)-.5)*.3:.04}}
};
export function tile(name,{size=256,seed=1,colors}={}){const S=SURFACES[name];if(!S)throw new Error(`No surface "${name}". There are: ${Object.keys(SURFACES).join(', ')}`);const C=(colors??S.colors).map(hex),data=new Uint8ClampedArray(size*size*4);
  for(let y=0,k=0;y<size;y++)for(let x=0;x<size;x++,k+=4){const l=clamp(S.at((x+.5)/size,(y+.5)/size,seed))*(C.length-1),i=min(C.length-2,floor(l)),f=l-i;for(let c=0;c<3;c++)data[k+c]=round(mix(C[i][c],C[i+1][c],f));data[k+3]=255}return{width:size,height:size,data}}
const light=(t,x,y)=>{const k=(mod(y,t.height)*t.width+mod(x,t.width))*4;return(t.data[k]*.3+t.data[k+1]*.59+t.data[k+2]*.11)/255};
export function bumps(t,{strong=2}={}){const data=new Uint8ClampedArray(t.data.length);for(let y=0,k=0;y<t.height;y++)for(let x=0;x<t.width;x++,k+=4){const a=(light(t,x-1,y)-light(t,x+1,y))*strong,b=(light(t,x,y+1)-light(t,x,y-1))*strong,l=hypot(a,b,1);data[k]=round((a/l*.5+.5)*255);data[k+1]=round((b/l*.5+.5)*255);data[k+2]=round((1/l*.5+.5)*255);data[k+3]=255}return{width:t.width,height:t.height,data}}
// how rough is the seam, next to the roughest line inside? Not above 1: nobody can see where the tile ends
export function seam(t){const n=t.width,D=(k,down)=>{let s=0;for(let i=0;i<n;i++)s+=down?abs(light(t,i,k-1)-light(t,i,k)):abs(light(t,k-1,i)-light(t,k,i));return s/n};let r=0;for(const down of [false,true]){let m=1e-9;for(let k=1;k<n;k++)m=max(m,D(k,down));r=max(r,D(0,down)/m)}return r}
export async function png(t){const {deflateSync,crc32}=await import('node:zlib'),raw=Buffer.alloc((t.width*4+1)*t.height);for(let y=0;y<t.height;y++)Buffer.from(t.data.buffer,t.data.byteOffset+y*t.width*4,t.width*4).copy(raw,y*(t.width*4+1)+1);
  const part=(n,d)=>{const b=Buffer.concat([Buffer.from(n),d]),l=Buffer.alloc(4),c=Buffer.alloc(4);l.writeUInt32BE(d.length);c.writeUInt32BE(crc32(b)>>>0);return Buffer.concat([l,b,c])},h=Buffer.alloc(13);h.writeUInt32BE(t.width);h.writeUInt32BE(t.height,4);h.set([8,6,0,0,0],8);
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),part('IHDR',h),part('IDAT',deflateSync(raw)),part('IEND',Buffer.alloc(0))])}
