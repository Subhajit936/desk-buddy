// The sun.
// Drawn 27 x 27 in the evening.
export const info={title:'The sun',where:'High by day, low in the morning, bigger and setting in the evening. Each place file says where',size:'18 x 18'};
export const grids={sun:{key:{"y": "#FFBE3B", "c": "#FFDD75"},rows:[
  '...yyy...',
  '.yyccyyy.',
  '.yccccyy.',
  'yccccccyy',
  'yccccccyy',
  'yyccccyyy',
  '.yyccyyy.',
  '.yyyyyyy.',
  '...yyy...']}};
export const draw=(c,at)=>{const{put,S,isE}=c;
const[x,y]=at;put(S.sun,x,y,'s',true,isE?3:2);};
