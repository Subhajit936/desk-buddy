// Clouds with veils of rain that dry up before they land.
// The cloud grid is the shared rain cloud, drawn at 3 x 3 pixels per letter.
import{fits,hh,put}from'../../desert-tools.mjs';
export const info={title:"Clouds with veils of rain that dry up before they land",where:"Along the top: four clouds when wider than 600, three or two otherwise",size:"51 x 18, veil up to 40 long"};
export const grids={dark:{key:{"w": "#8FA0B5", "s": "#6C7D94"},rows:[
  '.....wwwww.......',
  '...wwwwwwwww.....',
  '.wwwwwwwwwwwwww..',
  'wwwwwwwwwwwwwwwww',
  'wwwwwwwwwwwwwwwww',
  '.sssss.ssssss.ss.']}};
const D=fits(grids);
export const draw=(c)=>{const{W,R,isN,isE,t,cyc,big}=c;
const cs=big?[[.06,-2],[.3,2],[.74,1],[.95,-3]]:W>230?[[.1,-2],[.5,1],[.86,-3]]:[[.2,-3],[.78,-1]];const ct=k=>isN?({'#8FA0B5':'#4A5898','#6C7D94':'#333F7A'})[k]:isE?c.mix(k,'#7A4A86',.5):c.mix(k,'#8E88B8',.25);
cs.forEach(([u,y],i)=>{const x=W*u-28+6*cyc(t,1,i*1.6);for(let j=0;j<5;j++){const n=3+(j*7+i*3)%3;for(let g=0;g<n;g++)R(Math.round(x)+3+j*9-g*3,y+14+g*8,9,8,(isN?'#8FA6E8':isE?'#C9A9CE':'#6F82B4')+hh((.42-(j%2)*.08)*(1-g/n)),'m:veil'+i)}put(c,D.dark,x,y,'m:cloud'+i,{tone:ct,z:3})});
};
