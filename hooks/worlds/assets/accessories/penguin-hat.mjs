// Penguin hat.
export const info={title:'Penguin hat',where:'On his head',size:'36 x 14'};
export const grids={penhat:{key:{"k": "#2C3347", "w": "#F4F6FA", "y": "#FFB52E", "e": "#1B1F2C", "g": "#4B5470"},rows:[
  '.....kkkkkkkk.....',
  '...kkkkkkkkkkkk...',
  '..kkkwwkkkkwwkkk..',
  '..kkwwewkkwewwkk..',
  '..kkwwwwyywwwwkk..',
  '.kkkkkkyyyykkkkkk.',
  '.gggggggggggggggg.']}};
export const draw=(c,drop)=>{const{put,S,X,fy}=c;
put(S.penhat,X+6,fy-42+drop,'b0',true);};
