// Sunken boat, window lit in the evening and at night.
export const info={title:'Sunken boat, window lit in the evening and at night',where:'83% across, only wider than 600',size:'36 x 22'};
export const grids={wreck:{key:{"h": "#7A5A4C", "b": "#A47C5F", "c": "#C9A98A", "m": "#6B4E42", "n": "#3E3A4A"},rows:[
  '.........m........',
  '.........m........',
  '......cccccc......',
  '......cnnccc......',
  '......cnnccc.....b',
  'b.....cccccc....bb',
  'bbbbbbbbbbbbbbbbbb',
  '.hhhhhhhhhhhhhhhh.',
  '..hhhnhhnhhnhhhh..',
  '...hhhhhhhhhhhh...',
  '....hhhhhhhhhh....']}};
export const draw=(c)=>{const{H,R,L,foot,S,isN,isE}=c;
const x=L(.83);foot(S.wreck,x,3);if(isE||isN){const y=H-3-22+6;R(x+10,y-4,12,12,'#FFE27A30');R(x+12,y-2,8,8,'#FFE27A55');R(x+14,y,4,4,'#FFE27A')}};
