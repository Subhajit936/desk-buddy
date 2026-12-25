// Brass telescope on a tripod.
import{fits,shade}from'../../desert-tools.mjs';
export const info={title:"Brass telescope on a tripod",where:"On the ground at his right hand",size:"40 x 28"};
export const grids={telescope:{key:{"y": "#FFC24A", "o": "#D08F2C", "c": "#A9E4F2", "k": "#4A3444", "l": "#FFE7A0"},rows:[
  '................cy..',
  '..............llyyy.',
  '............llyyyoo.',
  '..........llyyyoo...',
  '........llyyyoo.....',
  '......llyyyoo.......',
  '....kkyyyoo.........',
  '...kk..koo..........',
  '..kk...kkk..........',
  '......kk.kk.........',
  '......k.k.k.........',
  '.....kk.k.kk........',
  '.....k..k..k........',
  '....kk..k..kk.......']}};
const D=fits(grids);
export const draw=(c)=>{const{H,X}=c;
for(const[a,b,w,h,k]of D.telescope.rects)c.R(X+40+a*2,H-4-28+b*2,w*2,h*2,c.mix(shade(c)(k),k,.6),'b0')
};
