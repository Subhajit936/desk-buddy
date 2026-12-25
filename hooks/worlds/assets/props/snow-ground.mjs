// Snowy floor.
import{r2}from'../../tools.mjs';
export const info={title:'Snowy floor',where:'Full width, bottom 10 px',size:'full width x 10'};
export const draw=(c,h)=>{const{W,H,R,tone}=c;
R(0,H-h,W,h,tone('#D5E3F2'));R(0,H-h,W,2,tone('#EEF4FB'));R(0,H-3,W,3,tone('#AFC5E0'));const n=Math.max(2,Math.round(W/110));for(let i=0;i<n;i++)R(r2(W*(i+.3)/n),H-h+4+(i%2)*2,18+i%3*8,2,tone('#B9CDE6'));};
