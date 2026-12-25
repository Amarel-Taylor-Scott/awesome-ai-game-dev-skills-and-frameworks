// Drives the starter ride with the thumb, as a person would: one finger down, moved left and right. It knows where the road goes; it never touches the rules.
// The finger has to come down in the middle first. Where it touches is straight ahead, so a crooked first touch means a crooked ride.
const {rider,WIDE}=await import(new URL('./rules.mjs',location.href)),R=window.ride.R,go=rider(R,.15,3),x0=Math.round(innerWidth/2),y=Math.round(innerHeight*.75);let n=0,x=0,letters=0,say='',first=true;
window.OFF={seen:0,off:0}; // how much of the way was beside the road
window.PLAYER=()=>{if(first){first=false;return{mouse:[x0,y],down:true}}const q=go(),w=R.L.way(R.p.x,R.p.z);OFF.seen++;if(!w||w.d>WIDE)OFF.off++;x+=(q.x-x)*.6;n++;
 if(R.letters>letters){letters=R.letters;say=`Letter number ${letters} is delivered.`;n=0}else if(R.job&&(n>110||!say))say=`On the way to ${R.job.to.name}.`;return{mouse:[Math.round(x0+x*70),y],down:true,say}};
