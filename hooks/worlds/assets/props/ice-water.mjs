// Icy water with floating ice.
import{hx2}from'../../tools.mjs';
export const info={title:'Icy water with floating ice',where:'Full width, between the far ice and his floe',size:'full width x 8, ice 26 x 6'};
export const draw=(c)=>{const{W,H,R,tone,t,cyc,isN,isE}=c;
R(0,H-18,W,8,tone(isE?'#7E93CC':'#5E9BCB'));R(0,H-18,W,2,tone('#8FC0E2'));
const gl=isN?c.glow:0;if(gl){const n=Math.round(W/26);for(let i=0;i<n;i++){const w=10+(i%3)*6+4*cyc(t,2,i);R(i*W/n+4*cyc(t,1,i),H-17+i%3*2,w,1.5,(c.pink>.3&&i%4===0?'#FFB0D8':'#8CFFBE')+hx2(gl*(.45+.3*cyc(t,2,i*1.7))),'m:gleam')}}
for(let i=0;i<Math.max(2,Math.round(W/140));i++){const n=Math.max(2,Math.round(W/140)),x=W*(i+.55)/n+5*cyc(t,1,i);R(x,H-15,26,4,tone('#E6EFF9'),'m:floe');R(x+2,H-11,22,2,tone('#86A9D0'),'m:floe')}};
