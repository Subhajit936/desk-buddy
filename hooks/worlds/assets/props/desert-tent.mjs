// Long low desert tent, lit in the evening and at night.
import{fits,foot}from'../../desert-tools.mjs';
import{glow}from'../../tools.mjs';
export const info={title:"Long low desert tent, lit in the evening and at night",where:"7.5% across when wider than 600. Between 230 and 600 only in the evening and at night. Not at 200",size:"56 x 20"};
export const grids={tent:{key:{"b": "#4A3444", "c": "#6A4A58", "r": "#C8385A", "y": "#FFC24A", "o": "#2A1E2C", "p": "#8A5B3A"},rows:[
  '........p..........p........',
  '.......ccc........ccc.......',
  '.....ccccccc....ccccccc.....',
  '...cccccccccccccccccccccc...',
  '..rrrrrrrrrrrrrrrrrrrrrrrr..',
  '.yryryryryryryryryryryryryr.',
  '.bbbbbbbbbbbbbbbbbbbbbbbbbb.',
  '.bbbbooooooobbbbbbbbbbbbbbb.',
  '.bbbbooooooobbbbbbbbbbbbbbb.',
  '.bbbbooooooobbbbbbbbbbbbbbb.']}};
const D=fits(grids);
export const draw=(c)=>{const{W,H,R,L,isN,isE,wet,storm,big}=c,narrow=W<=230;
const tx=big?L(.075):narrow?0:2,showT=big||(!narrow&&(isE||isN)&&!wet);if(showT){foot(c,D.tent,tx,6);if((isE||isN||storm)&&!wet||wet&&isN){const y=H-6-20;glow(c,tx+12,y+14,10,6,.9);R(tx+10,y+14,14,6,'#FFD98A');R(tx+13,y+16,8,4,'#FFF2C0')}}
};
