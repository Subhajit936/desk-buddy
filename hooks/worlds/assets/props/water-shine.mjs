// White dashes on the water surface.
export const info={title:'White dashes on the water surface',where:'Repeats across the surface',size:'30% of a 90 px step x 1.5'};
export const draw=(c)=>{const{W,R,t,cyc,wx}=c;
const n=Math.max(3,Math.ceil(W/90)),s=cyc(t)*8,top=wx==='rain'?28:8;for(let i=0;i<n;i++)R((i+.1)*W/n+s*1.4,top+1,W/n*.3,1.5,'#FFFFFFA0','m:shine');};
