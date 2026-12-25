// Plays the starter match game: thinks for a moment, then swaps the best pair it sees. It presses "Next" by itself.
const G=window.game;let rest=20,won=0;
window.PLAYER=()=>{const m=document.getElementById('page');if(!m.hidden){if(rest--<0){rest=30;won++;m.querySelector('button')?.click()}return{say:m.querySelector('h1')?.textContent}}
 if(G.busy)return{};if(rest-->0)return{};rest=16;const best=G.choose(G.board,G.CARE.sharp);if(best)G.go(...best);return{say:document.getElementById('say').textContent}};
