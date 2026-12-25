// Circling eagle, two wing frames.
export const info={title:'Circling eagle, two wing frames',where:'62% across, or 68% under 600 wide, near the top',size:'22 x 8'};
export const grids={eagle:{key:{"w": "#6B5448", "y": "#FFC24A"},rows:[
  'ww.......ww',
  '.wwww.wwww.',
  '...wwwwwy..',
  '....www....']},
eagle2:{key:{"w": "#6B5448", "y": "#FFC24A"},rows:[
  '...........',
  '...wwwww...',
  '.wwwwwwwyw.',
  'ww..www..ww']}};
export const draw=(c)=>{const{W,put,S,t,T,cyc,big}=c;
const a=t/T*Math.PI*2;put(cyc(t,3)>-.2?S.eagle:S.eagle2,W*(big?.62:.68)+Math.cos(a)*24,14+Math.sin(a)*5,'m:eagle');};
