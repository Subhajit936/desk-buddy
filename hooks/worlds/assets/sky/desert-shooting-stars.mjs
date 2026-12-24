// Shooting star with a ten-part tail.
import{hh,starFall}from'../../desert-tools.mjs';
export const info={title:"Shooting star with a ten-part tail",where:"Starts at 55%, 20% and 62% across, three in 40 seconds, about 1 second each",size:"60 x 19 trail"};
export const draw=(c)=>{const{W,R,md}=c;
const q=starFall(c);if(q>0&&q<1){const k=Math.floor(md(c.slow*3+.02,3)),x0=W*[.55,.2,.62][k],dir=k===1?1:-1,x=x0+dir*q*W*.28,y=6+k*3+q*24;for(let i=0;i<10;i++)R(x-dir*i*6,y-i*1.7,6,i?1.5:3,'#FFF6D8'+hh((1-i*.1)*Math.min(1,(1-q)*4)),'m:shoot')}
};
