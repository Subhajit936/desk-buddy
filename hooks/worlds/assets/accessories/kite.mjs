// Kite on a long line, with a tail of small bows.
// draw goes behind him, handle in his hand goes in front.
import{TAU,fits,onHim,put,sn}from'../../desert-tools.mjs';
export const info={title:"Kite on a long line, with a tail of small bows",where:"Right of him, high up. The line runs from his raised hand",size:"22 x 22, line up to 150 px, 92 or 72 when narrower"};
export const grids={kite:{key:{"r": "#E5445F", "y": "#FFD257", "t": "#1FA39A", "w": "#FFF3DC"},rows:[
  '.....r.....',
  '....rry....',
  '...rrryy...',
  '..rrrryyy..',
  '.rrrrryyyy.',
  'wwwwwwwwwww',
  '.ttttwrrrr.',
  '..tttwrrr..',
  '...ttwrr...',
  '....twr....',
  '.....w.....']}};
const D=fits(grids);
export const draw=(c)=>{const{W,H,R,t,T,cyc,X,big}=c,narrow=W<=230;
const kx=X+(narrow?72:big?150:92)+10*cyc(t,2)+4*cyc(t,5),ky=(narrow?6:5)+4*cyc(t,3,1);const hx=X+46,hy=H-30,n=narrow?9:big?20:13;for(let i=1;i<n;i++){const u=i/n,x=hx+(kx+10-hx)*u,y=hy+(ky+12-hy)*u+sn(u*Math.PI)*7;R(x,y,big?5:4,1.2,'#FFF1D0','m:line')}
put(c,D.kite,kx,ky,'m:kite',{tone:k=>k});for(let i=0;i<5;i++){const x=kx+10+(i+1)*5+2*sn(t/T*TAU*5-i),y=ky+22+i*3.4+3*sn(t/T*TAU*5-i*1.1);R(x,y,5,2,'#FFF3DC','m:tail');if(i%2===0)R(x+1,y-2,3,6,i%4?'#FFD257':'#E5445F','m:tail')}
};
export const handle=(c,po)=>{const{}=c;
const{P}=onHim(c,po);P(44,24,5,3,'#8A6248');P(45,22,3,7,'#FFF1D0');
};
