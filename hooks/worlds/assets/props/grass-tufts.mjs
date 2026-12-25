// Grass tufts.
export const info={title:'Grass tufts',where:'Repeats, one per 100 px, 2 to 7 in all',size:'10 x 6'};
export const grids={tuft:{key:{"g": "#4F9F50"},rows:[
  '..g..',
  'g.g.g',
  'ggggg']}};
export const draw=(c,at)=>{const{W,foot,S}=c;
const n=Math.max(2,Math.min(7,Math.round(W/100)));for(let i=0;i<n;i++)foot(S.tuft,W*(i+at)/n,4);};
