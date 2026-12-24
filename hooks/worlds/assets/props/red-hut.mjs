// Red hut on legs, windows lit in the evening, at night and in bad weather.
import{glow}from'../../tools.mjs';
export const info={title:'Red hut on legs, windows lit in the evening, at night and in bad weather',where:'On the ice shelf, 84% across or the right edge under 600 wide',size:'36 x 20'};
export const grids={hut:{key:{"k": "#4A4A5E", "q": "#A8364A", "r": "#D9485E", "n": "#BFE4F2", "z": "#A9C0DC", "s": "#E3EDF8"},rows:[
  '...............k..',
  '..............kkk.',
  '.zssssssssssss.k..',
  '.rrrrrrrrrrrrrrr..',
  '.rrnnnrrrrnnnrrr..',
  '.rrnnnrrrrnnnrrr..',
  '.rrrrrrrrrrrrrrr..',
  '.qqqqqqqqqqqqqqq..',
  '..k...k...k...k...',
  '..k...k...k...k...']}};
export const draw=(c)=>{const{W,H,R,L,put,S,isN,isE,wet,big}=c;
const top=H-50,hx=big?L(.84):W-42;put(S.hut,hx,top-(big?20:18),'s');if(isE||isN||wet){const y=top-(big?20:18)+8;glow(c,hx+6,y,6,4,.8);R(hx+6,y,6,4,'#FFE27A');R(hx+20,y,6,4,'#FFE27A')}};
