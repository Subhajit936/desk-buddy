// Ranger hat with a green band and a feather.
export const info={title:'Ranger hat with a green band and a feather',where:'On his head',size:'36 x 12'};
export const grids={ranger:{key:{"d": "#6E5136", "h": "#9A744C", "r": "#2F7355", "f": "#E5547C"},rows:[
  '......hhhhhh......',
  '.....hhhhhhhh.....',
  '.....hhhhhhhh..f..',
  '.....rrrrrrrrrf...',
  'hhhhhhhhhhhhhhhhhh',
  '.dddddddddddddddd.']}};
export const draw=(c)=>{const{put,S,X,fy}=c;
put(S.ranger,X+6,fy-40,'b0',true);};
