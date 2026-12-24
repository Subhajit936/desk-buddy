// Mountain goat.
import{r2}from'../../tools.mjs';
export const info={title:'Mountain goat',where:'On a near peak, 44% across, or 36% under 600 wide',size:'18 x 16'};
export const grids={goat:{key:{"s": "#B3A691", "w": "#E6DCC8", "k": "#5C5148", "e": "#2B2A33", "b": "#B3A691"},rows:[
  '.....k.k.',
  '.....kk..',
  'w....wwe.',
  '.wwwwwwww',
  '.wwwwww.b',
  '.wwwwww..',
  '.s.s.s.s.',
  '.k.k.k.k.']}};
export const draw=(c)=>{const{W,H,put,S,big}=c;
put(S.goat,r2(big?W*.44:W*.36)-7,H-8-32-13,'m:goat');};
