// Stepped green hills.
import{r2}from'../../tools.mjs';
export const info={title:'Stepped green hills',where:'Behind the ground, two per scene',size:'70 to 90% of the width, 18 to 24 tall'};
export const draw=(c,list)=>{const{W,H,R,tone}=c;
for(const[u,wide,h,k]of list){const cx=W*u,w=W*wide,n=(h-6)/2;for(let i=0;i<n;i++){const q=Math.sqrt(1-((i+.2)/n)**2);R(r2(cx-w*q/2),H-8-i*2,r2(w*q),i===n-1?2:h-i*2-6-(h-8-i*2),tone(k))}}};
