// Three flowers: pink, white, violet.
export const info={title:'Three flowers: pink, white, violet',where:'At 18%, 64% and 45% across. Two at 200 wide',size:'6 x 10'};
export const grids={flowerPink:{key:{"s": "#4F9F50", "f": "#F27EA9", "y": "#FFD257"},rows:[
  '.f.',
  'fyf',
  '.f.',
  '.s.',
  '.s.']},
flowerWhite:{key:{"s": "#4F9F50", "f": "#FFFFFF", "y": "#FFD257"},rows:[
  '.f.',
  'fyf',
  '.f.',
  '.s.',
  '.s.']},
flowerViolet:{key:{"s": "#4F9F50", "f": "#B58BEA", "y": "#FFD257"},rows:[
  '.f.',
  'fyf',
  '.f.',
  '.s.',
  '.s.']}};
export const draw=(c)=>{const{W,foot,S}=c;
const f=[S.flowerPink,S.flowerWhite,S.flowerViolet];for(let i=0;i<Math.min(3,Math.round(W/90));i++)foot(f[i],W*[.18,.64,.45][i],3);};
