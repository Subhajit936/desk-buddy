// Rolling dust along the top, and the storm front, a tower of dust.
// One letter is 3 x 3 screen pixels here.
import{fits,put}from'../../desert-tools.mjs';
export const info={title:"Rolling dust along the top, and the storm front, a tower of dust",where:"Along the top edge, side by side. The front rolls across twice in 40 seconds",size:"84 x 36 each, front 72 x 78"};
export const grids={billow1:{key:{"d": "#BD8247", "b": "#CE9859", "l": "#DDAE70"},rows:[
  '.......lllllbd.........d....',
  '......lllllllbd......lllbd..',
  '..blbblllllllbblllbdlllllbd.',
  '.blllblllllllblllllblllllbbd',
  '.blllblllllllblllllblllllbbd',
  '.bblbblllllllblllllbblllbbdd',
  '.dbbbbblllllbblllllbbbbbbbdd',
  '.ddbbdbbbbbbbbblllbbbbbbbdd.',
  '..ddddddbbbbddbbbbbbddddddd.',
  '.......ddddddddbbbbdddddd...',
  '.........ddd..ddddddd.......',
  '................ddd.........']},
wall:{key:{"d": "#BD8247", "b": "#CE9859", "l": "#DDAE70"},rows:[
  '........................',
  '...........d............',
  '........blllbbd.........',
  '.......dlllllbdd........',
  '.......blllllbbd........',
  '.......blllllbbd........',
  '......dblllllbbdd.......',
  '.......bblllbbbbbbbd....',
  '.......dbbbbbblllllbd...',
  '......bbbbbbbblllllbbd..',
  '.....lllllbddlllllllbdd.',
  '....lllllllbdlllllllbdd.',
  '...blllllllbbblllllbbdd.',
  '...blllllllbbblllllbbdd.',
  '...blllllllbbbbbbbbbbdd.',
  '...dblllllbbdbbbbbbddd..',
  '...dbbbbbbbblllllbbdd...',
  '....bbbbbbblllllllbd....',
  '...lllllbdlllllllllbd...',
  '..blllllbblllllllllbdd..',
  '.dlllllllblllllllllbdd..',
  '.dlllllllblllllllllbdd..',
  '.dblllllbbblllllllbbdd..',
  '.dblllllbbbblllllbbbdd..',
  '.dbbbbbbbbdbbbbbbbbdd...',
  '..ddbbbbddddbbbbbbdd....']}};
const D=fits(grids);
export const draw=(c)=>{const{W,isN,isE,storm,t,slow,md,cyc}=c;
const tn=k=>isN?({'#BD8247':'#3A2943','#CE9859':'#473249','#DDAE70':'#584054'})[k]:isE?c.mix(k,'#8E3F62',.45):k;
const roll=(s,gap,secs,y,up,z,tag)=>{const n=Math.max(2,Math.ceil((W+110)/gap)),span=n*gap,k=Math.max(1,Math.round(40.4*W/(secs*span)));for(let i=0;i<n;i++)put(c,s,md(i*gap+slow*k*span,span)-90,y+i%2*up,'m:dust'+tag+i,{tone:tn,z})};
roll(D.billow1,72,17,-14,5,3,'b');
// the storm front itself: a tower of dust that rolls through twice in 40 seconds
const u=md(slow*2+.62,1),wx=-80+u*(W+160);put(c,D.wall,wx,2+2*cyc(t,2),'m:wall',{tone:tn,z:3});
};
