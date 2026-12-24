// Blue bobble hat.
export const info={title:'Blue bobble hat',where:'On his head',size:'36 x 16'};
export const grids={bobble:{key:{"b": "#3D62AE", "l": "#8FB2EE", "v": "#CFC2AA", "c": "#F1E7D3"},rows:[
  '.......cc.........',
  '......cccc........',
  '......cccc........',
  '....bbbbbbbbbb....',
  '...bbbbbbbbbbbb...',
  '..bblbblbblbblbb..',
  '.cccccccccccccccc.',
  '.vvvvvvvvvvvvvvvv.']}};
export const draw=(c)=>{const{put,S,X,fy}=c;
put(S.bobble,X+6,fy-44,'b0',true);};
