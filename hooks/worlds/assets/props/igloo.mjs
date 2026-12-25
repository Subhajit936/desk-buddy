// Igloo, doorway lit in the evening, at night and in bad weather.
// The North Pole blizzard draws the same grid half buried in snow, in weather/blizzard-north-pole.
import{glow}from'../../tools.mjs';
export const info={title:'Igloo, doorway lit in the evening, at night and in bad weather',where:'72% across, or the right edge under 600 wide',size:'68 x 30'};
export const grids={igloo:{key:{"o": "#31466E", "z": "#9DB6D6", "m": "#C3D5EA", "s": "#DEE9F6"},rows:[
  '..................................',
  '..........ssssssz.................',
  '.......zzzzzzzzzzzzz..............',
  '......sssssszsssssmmz.............',
  '.....ssssssszsssssmmzm............',
  '....zzzzzzzzzzzzzzzzzzz...........',
  '...ssssszssssssszsmmmmmm..........',
  '..sssssszssssssszsmmmmmmsssss.....',
  '..zzzzzzzzzzzzzzzzzzzzzzzzzzzz....',
  '.ssszssssssszsssssmmzmssssossss...',
  '.ssszssssssszsssssmmzsssooooosss..',
  '.zzzzzzzzzzzzzzzzzzzzzzzooooozzz..',
  'zssssssszssssssszsmmsssooooooosss.',
  'zssssssszssssssszsmmsssooooooosss.',
  'zzzzzzzzzzzzzzzzzzzzsssooooooosss.']}};
export const draw=(c,green)=>{const{W,H,R,L,S,isN,isE,wet,big}=c;
const ix=big?L(.72):W-70;green(S.igloo,ix,7);if(isE||isN||wet){const x=ix+46,y=H-7-14;glow(c,x+2,y+4,8,10,1);R(x,y+4,12,10,'#FFD98A');R(x+2,y+2,8,2,'#FFD98A');R(x+3,y+8,6,6,'#FFF2C0')}};
