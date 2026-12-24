// Blue umbrella.
export const info={title:'Blue umbrella',where:'Held on his right side',size:'60 x 44 with the handle'};
export const grids={brolly:{key:{"c": "#2F6FC0", "b": "#4C94E8", "l": "#A9D2FF", "k": "#3A3D44"},rows:[
  '.........ccbblkklbbcc.........',
  '......cccbbbllllllbbbccc......',
  '....cccbbbbbllllllbbbbbccc....',
  '...cccbbbbbllllllllbbbbbccc...',
  '..cccbbbbbbllllllllbbbbbbccc..',
  '.ccccbbbbbbllllllllbbbbbbcccc.',
  'ccccbbbbbbbllllllllbbbbbbbcccc',
  'ccccbbbbbbbllllllllbbbbbbbcccc',
  'ccccb.....bllll.....bbbbb.....',
  '..............................']}};
export const draw=(c)=>{const{P,put,S,t,cyc,storm,X,fy}=c;
const k=storm?Math.round(cyc(t,6)):0;P(42,14,2,34,'#6B4A3A');put(S.brolly,X-6+k*2,fy-58,'b0',true);};
