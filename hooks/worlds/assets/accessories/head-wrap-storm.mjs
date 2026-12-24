// The wrap pulled over his face in a sandstorm, its end flying, sand stuck to one side. At night dry sand rubs up tiny blue sparks.
import{TAU,hh,onHim,sn}from'../../desert-tools.mjs';
export const info={title:"The wrap pulled over his face in a sandstorm, its end flying, sand stuck to one side. At night dry sand rubs up tiny blue sparks",where:"All over him, only his eyes show",size:"82 x 43"};
export const draw=(c,po,streamer=true)=>{const{isN,t,T}=c;
const{P,st}=onHim(c,po),A='#1FA39A',B='#14766F',Lt='#62D3C4',Y='#FFC24A',fl=k=>sn(t/T*TAU*10-k);
P(7,8,34,13,st(A));P(7,18,34,3,st(Lt));P(7,8,34,3,st(B));P(18,12,2,6,st(B));P(30,11,2,7,st(B));P(6,20,4,12,st(A));P(38,20,4,12,st(B));
if(streamer)for(let i=0;i<7;i++)P(40+i*6,24+Math.round(fl(i*.95)*(1+i*.6))-i*.5,7,i>4?4:6,st(i===6?Y:i%2?B:A));
P(2,32,4,3,st('#F6D798'));P(8,41,12,2,st('#F6D798'));
if(isN)for(let i=0;i<4;i++){const u=c.md(t/T*3+i*.27,1),a=u<.3?sn(u/.3*Math.PI):0;if(a<=.05)continue;const x=44+i*11,y=34+(i*5)%9;P(x,y,2,2,'#E8F4FF'+hh(a));P(x-2,y-2,2,2,'#8FC4FF'+hh(a));P(x+2,y+2,2,2,'#8FC4FF'+hh(a))}
};
