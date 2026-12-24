// Row of coloured flags.
import{r2}from'../../tools.mjs';
export const info={title:'Row of coloured flags',where:'From the left edge, 6 flags 26 px apart, or 3 under 600 wide',size:'14 x 28 each'};
export const draw=(c)=>{const{W,H,R,tone,mix,t,T,sn,wet,storm,X,big}=c;
const cols=['#E0566A','#FFC24A','#4C94E8','#46B27A'];
if(!storm){const nf=big?6:3,fx0=big?W*.05:4,gap=big?26:22;for(let i=0;i<nf;i++){const x=r2(fx0+i*gap);if(!big&&x+16>X-6&&x<X+54)continue;R(x,H-34,2,28,tone('#6B5A66'));const k=cols[i%4];for(let j=0;j<3;j++)R(x+2+j*4,H-34+Math.round(Math.sin(t/T*Math.PI*2*3-j*1.1+i)*(j*.5))*2+(wet?j:0),4,7,tone(j===1?mix(k,'#FFFFFF',.25):k),'m:flag'+i)}}
else{ // straight out in the blizzard, blown to the left
const nf=big?6:3,fx0=big?W*.05+8:14,gap=big?26:22;for(let i=0;i<nf;i++){const x=r2(fx0+i*gap);if(!big&&x+4>X-24)continue;const bend=2;R(x,H-22,2,16,tone('#6B5A66'));R(x-bend,H-36,2,14,tone('#6B5A66'));const k=cols[i%4];for(let j=0;j<4;j++)R(x-bend-(j+1)*4,H-36+Math.round(sn(t/T*Math.PI*2*12-j*1.4+i)*(j*.55)),4,7-(j>2?2:0),tone(j%2?mix(k,'#FFFFFF',.25):k),'m:flag'+i)}}};
