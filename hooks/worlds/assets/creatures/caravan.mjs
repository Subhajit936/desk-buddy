// Camel train on a long low ridge, led by a walker with a staff, all in silhouette.
import{TAU,fits,foot,pal,sn}from'../../desert-tools.mjs';
export const info={title:"Camel train on a long low ridge, led by a walker with a staff, all in silhouette",where:"Walks the ridge once in 40 seconds, 6 of them, 4 or 3 when narrower",size:"24 x 18 each"};
export const grids={walker:{key:{"s": "#4A2456"},rows:[
  '.ss.',
  '.ss.',
  '.sss',
  'ssss',
  'sss.',
  'sss.',
  'sss.',
  's.s.']},
caravan:{key:{"s": "#4A2456"},rows:[
  '.........ss.',
  '.........sss',
  '...ss....s..',
  '..ssss...s..',
  '.ssssssss...',
  'ssssssss....',
  's.s.s.s.....',
  '..s.s.s.....',
  '..s.s.s.....']}};
const D=fits(grids);
export const draw=(c)=>{const{W,H,R,t,T,slow,md,big}=c,narrow=W<=230,k=pal(c);
const y=H-28;R(0,y,W,20,k[1]);R(0,y,W,2,'#FF9A66');const n=narrow?3:big?6:4,gap=30,span=W+n*gap+60,x0=md(slow*span+W*.3,span)-30;for(let i=0;i<n;i++){const x=x0-i*gap,s=Math.round(Math.abs(sn(t/T*TAU*5+i)));if(i===0){foot(c,D.walker,x+10,28+s*.5,'m:caravan',{tone:q=>q});R(x+18,y-20,2,20,'#4A2456','m:caravan')}else foot(c,D.caravan,x-10,28+s*.7,'m:caravan'+i,{tone:q=>q})}
};
