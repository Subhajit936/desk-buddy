// White captain cap.
export const info={title:'White captain cap',where:'On his head',size:'28 x 8'};
export const grids={cap:{key:{"n": "#2C3A5E", "w": "#EEF3FA", "y": "#FFC24A"},rows:[
  '..wwwwwwwwww..',
  '.wwwwwwwwwwww.',
  '.wwwwwyywwwww.',
  '..nnnnnnnnnn..']}};
export const draw=(c)=>{const{put,S,X,fy}=c;
put(S.cap,X+10,fy-38,'b0');};
