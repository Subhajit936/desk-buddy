// Tall wall of ice.
import{r2}from'../../tools.mjs';
export const info={title:'Tall wall of ice',where:'Right 36% of the width, 50 px tall',size:'36% of the width x 50'};
export const draw=(c)=>{const{W,H,R,tone}=c;
const w0=r2(W*.36),x0=W-w0;const top=H-50;for(const[a,y,h]of[[0,16,34],[8,8,8],[22,2,6],[38,0,2]])if(w0>a+20){R(x0+a,top+y,w0-a,h,tone('#DCE8F5'))}R(x0+38,top,w0-38,2,tone('#F2F7FC'));R(x0+22,top+2,16,2,tone('#F2F7FC'));R(x0+8,top+8,14,2,tone('#F2F7FC'));
for(const[a,y,h]of[[0,24,3],[4,34,3]])R(x0+a,top+y,w0-a,h,tone('#A9C3E2'));R(x0,top+16,6,34,tone('#B4CAE5'));for(let i=0;i<Math.round(w0/34);i++){const cx=x0+20+i*34+(i*i*7)%13,cy=top+10+i%3*5;R(cx,cy,2,8,tone('#8FB1D8'));R(cx+2,cy+8,2,6+i%2*6,tone('#8FB1D8'));R(x0+30+i*34,top+38-i%2*4,2,10,tone('#8FB1D8'))}};
