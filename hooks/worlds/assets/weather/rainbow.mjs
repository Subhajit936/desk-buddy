// Rainbow after the rare rain.
// One letter is 4 x 4 screen pixels here.
import{fits}from'../../desert-tools.mjs';
export const info={title:"Rainbow after the rare rain",where:"13% across, or the left edge when narrower",size:"164 x 64"};
export const grids={rainbow:{key:{"r": "#F2667A", "o": "#FFA45C", "y": "#FFDF6B", "g": "#6FCF97", "b": "#7C9CF0"},rows:[
  '................rrrrrrrrr................',
  '.............rrrrooooooorrrr.............',
  '...........rrroooooyyyooooorrr...........',
  '.........rroooyyyyyyyyyyyyyooorr.........',
  '........rrooyyygggggggggggyyyoorr........',
  '.......rooyyygggbbbbbbbbbgggyyyoor.......',
  '......rooyyggbbb.........bbbggyyoor......',
  '.....rooyyggbb.............bbggyyoor.....',
  '....rooyygbb.................bbgyyoor....',
  '...rroyygbb...................bbgyyorr...',
  '...royygbb.....................bbgyyor...',
  '..rooyggb.......................bggyoor..',
  '..royygb.........................bgyyor..',
  '.rroygbb.........................bbgyorr.',
  '.royygb...........................bgyyor.',
  '.royggb...........................bggyor.']}};
// each colour is its own set of blocks, so the bands can be see-through without mixing
const bands=Object.keys(grids.rainbow.key).map(k=>fits({b:{key:{[k]:grids.rainbow.key[k]},rows:grids.rainbow.rows.map(r=>r.replace(new RegExp('[^'+k+']','g'),'.'))}}).b);
export const draw=(c)=>{const{W,R,L,isE,big}=c,narrow=W<=230;
for(const b of bands){const x=L(narrow?.02:big?.13:.03);for(const[a,q,w,h,k]of b.rects)R(x+a*4,8+q*4,w*4,h*4,k+(isE?'70':'B0'))}
};
