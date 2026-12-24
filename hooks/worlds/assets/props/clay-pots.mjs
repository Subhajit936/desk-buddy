// Clay pots catching the rain, drop by drop.
import{fits,foot,sn}from'../../desert-tools.mjs';
export const info={title:"Clay pots catching the rain, drop by drop",where:"56.5% and 59% across, or right of him when narrower. Nights only",size:"14 x 14"};
export const grids={pot:{key:{"c": "#B5603F", "d": "#8A4430", "y": "#FFC24A"},rows:[
  '.ccccc.',
  '..ccc..',
  '.ccccd.',
  'yyyyyyy',
  'ccccccd',
  'cccccdd',
  '.ccddd.']}};
const D=fits(grids);
export const draw=(c)=>{const{W,H,R,t,T,md,X,big}=c;
for(const[u,i]of big?[[.565,0],[.59,1]]:[[.62,0]]){const x=big?W*u:X+52+i*18;foot(c,D.pot,x,3);const v=md(t/T*6+i*.4,1);if(v<.6)R(x+6,v/.6*(H-22),2,6,'#A9C4FF','m:plink');else{const q=(v-.6)/.4;R(x+6-q*6,H-19-sn(q*Math.PI)*6,2,2,'#E4ECFF','m:plink');R(x+7+q*6,H-19-sn(q*Math.PI)*6,2,2,'#E4ECFF','m:plink')}}
};
