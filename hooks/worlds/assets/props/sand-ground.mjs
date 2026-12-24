// Packed sand with wind ripples.
import{pal,r2}from'../../desert-tools.mjs';
export const info={title:"Packed sand with wind ripples",where:"Full width, bottom 8 px. Ripples repeat every 64 px",size:"full width x 8"};
export const draw=(c)=>{const{W,H,R}=c,k=pal(c);
R(0,H-8,W,8,k[6]);R(0,H-8,W,2,k[5]);R(0,H-2,W,2,k[7]);{const n=Math.max(3,Math.round(W/64));for(let i=0;i<n;i++){const x=r2(W*(i+.25)/n);R(x,H-5,18+i%3*6,1.5,k[8]);R(x+8,H-3.5,12+i%2*8,1.5,k[8])}}
};
