// Kestrels circling, two wing frames.
// The shape is the shared gull, in brown.
import{TAU,fits,put,sn}from'../../desert-tools.mjs';
export const info={title:"Kestrels circling, two wing frames",where:"55% and 88% across, by day. None at 200",size:"14 x 6"};
export const grids={kestrel1:{key:{"w": "#8A5B3A", "s": "#5E3E2C"},rows:[
  'w.....w',
  '.ww.ww.',
  '...s...']},
kestrel2:{key:{"w": "#8A5B3A", "s": "#5E3E2C"},rows:[
  '.......',
  '..w.w..',
  'wwwswww']}};
const D=fits(grids);
export const draw=(c)=>{const{W,t,T,cyc,big}=c,narrow=W<=230;
const n=narrow?0:big?2:1;for(let i=0;i<n;i++){const x=W*(.55+i*.33)+26*Math.cos(t/T*TAU+i*2),y=12+i*4+5*sn(t/T*TAU+i*2),f=cyc(t,3,i)>-.2;put(c,f?D.kestrel1:D.kestrel2,x,y,'m:kestrel'+i,{tone:q=>q})}
};
