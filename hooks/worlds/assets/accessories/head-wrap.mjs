// Turquoise head wrap with a gold band, his desert outfit in every version.
import{fits,onHim}from'../../desert-tools.mjs';
export const info={title:"Turquoise head wrap with a gold band, his desert outfit in every version",where:"On his head",size:"36 x 14"};
export const grids={wrap:{key:{"t": "#1FA39A", "d": "#14766F", "l": "#62D3C4", "y": "#FFC24A"},rows:[
  '.....llllll.......',
  '...lltttttttt.....',
  '..lttttttttdddd...',
  '.ltttttdddtttttd..',
  '.ttdddtttttttttdd.',
  '.yyyyyyyyyyyyyyyy.',
  '.dttttttttttttttd.']}};
const D=fits(grids);
export const draw=(c,po)=>{const{}=c;
const{grid}=onHim(c,po);grid(D.wrap,6,42);
};
