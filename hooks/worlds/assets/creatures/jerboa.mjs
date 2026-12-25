// Jerboa on its way home, leaving a line of small prints.
import{fits,foot,hh,shade,sn}from'../../desert-tools.mjs';
export const info={title:"Jerboa on its way home, leaving a line of small prints",where:"Hops across every 20 seconds, mornings",size:"16 x 16 and a tail"};
export const grids={jerboa:{key:{"j": "#D3A06A", "e": "#B77A5C", "w": "#FFF1DA", "k": "#2B2226", "d": "#9A6A42"},rows:[
  '.....e..',
  '.....ee.',
  '....jjj.',
  '..jjjkjj',
  '.jjjjjw.',
  '.jjjww..',
  '..dd....',
  '...ddd..']}};
const D=fits(grids);
export const draw=(c)=>{const{W,H,R,slow,md}=c,st=shade(c);
const u=md(slow*2+.1,1),far=u*(W+60)-30,hop=Math.abs(sn(u*W/16)),x=far;for(let i=1;i<9;i++)if(x-i*14>0)R(x-i*14,H-5,4,2,'#B98AA0'+hh(1-i*.11),'m:prints');foot(c,D.jerboa,x,4+hop*9,'m:jerboa');const y=H-4-hop*9;for(const[a,b]of[[0,6],[-3,8],[-6,9],[-9,8]])R(x+a-2,y-b,4,2,st(a<-8?'#FFF1DA':'#9A6A42'),'m:jerboa')
};
