// Waterfall that appears when it rains.
import{r2}from'../../tools.mjs';
export const info={title:'Waterfall that appears when it rains',where:'65.5% across, or 22% under 600 wide',size:'8 x 30, pool 28 x 4'};
export const draw=(c)=>{const{W,H,R,L,tone,t,T,md,big}=c;
const fx=big?L(.655):r2(W*.22),fh=big?30:24,top=H-6-fh;R(fx,top,8,fh,tone('#B5DAF2'));R(fx+2,top,2,fh,tone('#F1FAFF'));for(let i=0;i<5;i++)R(fx+1+(i%3)*2,top+md(t/T*9+i/5,1)*(fh-6),2,6,tone('#6FAEDB'),'m:fall');R(fx-10,H-6,28,4,tone('#8CC4EA'));for(let i=0;i<4;i++){const u=md(t/T*10+i/4,1),q=i%2?1:-1;R(fx+3+q*(3+u*9),H-7-Math.sin(u*Math.PI)*6,2,2,'#F4FCFF','m:spray')}};
