// Blue parka with a cream fur hood.
import{hx2}from'../../tools.mjs';
export const info={title:'Blue parka with a cream fur hood',where:'All over him. At night he sits, and the lights shine in his eyes and along his edge',size:'44 x 41'};
export const draw=(c)=>{const{isN,wet}=c;
const sit=isN&&!wet?6.8:0,P=(x,y,...a)=>c.P(x,Math.max(0,y-sit),...a);const b='#3F72B5',d='#2E5794',f='#F1E7D3',g='#CFC2AA';P(12,38,24,3,d);P(6,32,36,6,b);P(4,22,6,14,b);P(38,22,6,14,b);P(8,31,32,4,f);P(8,31,32,1.5,g);P(7,18,4,14,f);P(37,18,4,14,f);P(8,7,32,9,b);P(8,7,32,2,d);P(23,7,2,9,f);P(11,15,26,3,f);
if(sit){ // face tipped up to the sky, with the light in his eyes and along his edge
P(11,18,26,13,'#C16E50');const g=c.glow,hx=hx2,shut=c.t%3.7<.13;for(const x of[14,30]){P(x,shut?25:23,4,shut?2:6,'#000000');if(!shut)P(x+1,26.5,2,2.5,'#B4FFD2'+hx(.45+g*.55))}
P(22,18,4,3,'#7A2F3A');P(12,41,24,1.5,'#A8FFCB'+hx(g*.9));P(6,38,6,1.5,'#A8FFCB'+hx(g*.9));P(36,38,6,1.5,'#A8FFCB'+hx(g*.9));P(4,24,1.5,12,'#A8FFCB'+hx(g*.6));P(42.5,24,1.5,12,'#A8FFCB'+hx(g*.6))}};
