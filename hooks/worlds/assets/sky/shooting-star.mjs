// Shooting star.
import{hx2}from'../../tools.mjs';
export const info={title:'Shooting star',where:'From 20 to 50% across, twice per 40 seconds',size:'48 x 16 trail'};
export const draw=(c)=>{const{W,R,slow}=c;
const p=slow*2%1,u=(p-.4)/.09;if(u>0&&u<1){const a=W*.2+u*W*.3,y=8+u*18;for(let i=0;i<8;i++)R(a-i*6,y-i*1.6,6,i?1.5:3,'#FFF6D8'+hx2(1-i*.12),'m:shoot')}};
