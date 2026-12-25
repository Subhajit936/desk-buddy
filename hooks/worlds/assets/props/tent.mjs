// Teal tent, lit from inside in the evening and at night.
import{glow}from'../../tools.mjs';
export const info={title:'Teal tent, lit from inside in the evening and at night',where:'73% across, or the left edge under 600 wide',size:'40 x 20'};
export const grids={tent:{key:{"b": "#25828A", "c": "#3FB0AE", "o": "#24454E", "p": "#8A6248"},rows:[
  '.........p..........',
  '........ccc.........',
  '.......cccbb........',
  '......cccobbb.......',
  '.....ccccoobbb......',
  '....ccccooobbbb.....',
  '...cccccoooobbbb....',
  '..ccccccoooobbbbb...',
  '.ccccccoooooobbbbb..',
  'cccccccoooooobbbbbb.']}};
export const draw=(c)=>{const{W,H,R,L,foot,S,isN,isE,big}=c;
const tx=big?L(.73):W>230?8:2;foot(S.tent,tx,5);
if(isE||isN){const y=H-5-20;glow(c,tx+16,y+10,10,8,.8);R(tx+16,y+8,8,12,'#FFD98A');R(tx+14,y+16,12,4,'#FFD98A');R(tx+18,y+6,4,3,'#FFD98A')}};
