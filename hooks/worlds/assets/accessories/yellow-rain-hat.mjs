// Yellow rain hat.
export const info={title:'Yellow rain hat',where:'On his head',size:'32 x 8'};
export const grids={rainhat:{key:{"o": "#D99A1E", "y": "#FFC93C"},rows:[
  '....yyyyyyyy....',
  '...yyyyyyyyyy...',
  '...ooooooooooo..',
  'yyyyyyyyyyyyyyyy']}};
export const draw=(c)=>{const{put,S,X,fy}=c;
put(S.rainhat,X+8,fy-38,'b0',true);};
