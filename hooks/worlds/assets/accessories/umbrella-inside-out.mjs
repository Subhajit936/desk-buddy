// Umbrella blown inside out.
export const info={title:'Umbrella blown inside out',where:'Held up on his right side',size:'60 x 50 with the handle'};
export const grids={flip:{key:{"c": "#2F6FC0", "b": "#4C94E8", "l": "#A9D2FF"},rows:[
  '..............................',
  'ccccbbbbbbbllllllllbbbbbbbcccc',
  'ccccbbbbbbbllllllllbbbbbbbcccc',
  '.ccccbbbbbbllllllllbbbbbbcccc.',
  '.ccccbbbbbbllllllllbbbbbbcccc.',
  '..ccccbbbbbllllllllbbbbbcccc..',
  '....cccbbbbbllllllbbbbbccc....',
  '.....cccbbbbllllllbbbbccc.....',
  '..............................']}};
export const draw=(c)=>{const{P,put,S,t,cyc,X,fy}=c;
const k=Math.round(cyc(t,7));P(44,12,2,34,'#6B4A3A');put(S.flip,X+14+k*2,fy-62,'b0',true);P(44,46,2,6,'#6B4A3A');};
