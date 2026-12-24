// Desert toad that comes up after rain. Its throat puffs.
import{fits,foot,shade}from'../../desert-tools.mjs';
export const info={title:"Desert toad that comes up after rain. Its throat puffs",where:"By the puddles, nights only",size:"18 x 12"};
export const grids={toad:{key:{"g": "#7E9A4E", "l": "#C9D79A", "k": "#22261E", "y": "#FFC24A", "d": "#5C7539"},rows:[
  '.gg...gg.',
  'gyk...yk.',
  'ggggggggg',
  'gglllllgg',
  'dgglllgg.',
  'dd.ddd.dd']}};
const D=fits(grids);
export const draw=(c,at)=>{const{W,H,R,t,cyc,big}=c,st=shade(c);
for(const[u,l]of at??(big?[[.315,0],[.625,1]]:[[.78,1]])){const x=W*u-8,p=cyc(t,3,l*2)>.35;foot(c,D.toad,x,3,'m:toad',{tone:q=>c.mix(st(q),q,.35)});if(p)R(x+5,H-9,9,5,'#DCE6B4','m:toad')}
};
