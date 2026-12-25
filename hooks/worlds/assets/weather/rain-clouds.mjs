// Dark clouds for rain, storm and snow.
export const info={title:'Dark clouds for rain, storm and snow',where:'Along the top, one per 62 px, at most 9',size:'34 x 12'};
export const grids={dark:{key:{"w": "#8FA0B5", "s": "#6C7D94"},rows:[
  '.....wwwww.......',
  '...wwwwwwwww.....',
  '.wwwwwwwwwwwwww..',
  'wwwwwwwwwwwwwwwww',
  'wwwwwwwwwwwwwwwww',
  '.sssss.ssssss.ss.']}};
export const draw=(c)=>{const{W,put,S,t,cyc,wet}=c;
const n=Math.max(2,Math.min(9,Math.round(W/(wet?62:130))));for(let i=0;i<n;i++)put(S.dark,(i+.5)*W/n-17+5*cyc(t,1,i*1.3),-3+(i%2)*3,'m:clouds');};
