// Palm leaf held up as a roof.
import{fits,onHim,shade}from'../../desert-tools.mjs';
export const info={title:"Palm leaf held up as a roof",where:"Over his head, held on his right",size:"60 x 14 and a stem"};
export const grids={leaf:{key:{"g": "#3F9E63", "l": "#84CC7A", "d": "#2A7450", "s": "#8A6248"},rows:[
  '...........lllllll............',
  '......lllllggggggglllll.......',
  '...llllgggggssssggggggglll....',
  '.lllggggggsssddsssggggggggll..',
  'llggdggdggdggddggdggdggdggdgl.',
  'lg.dg.dg.dg.dd.gd.gd.gd.gd.gl.',
  'g..g..g..g..dd..g..g..g..g..g.']}};
const D=fits(grids);
export const draw=(c,po)=>{const{H,t,cyc,X}=c;
const{P,y0}=onHim(c,po);const k=Math.round(cyc(t,3));P(42,20,2,22,'#8A6248');for(const[a,b,w,h,q]of D.leaf.rects)c.R(X-6+k+a*2,H-y0-56+b*2,w*2,h*2,c.mix(shade(c)(q),q,.35),'b0')
};
