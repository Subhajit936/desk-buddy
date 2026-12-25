// Storm under the sea: streaks of fast water, broken surface.
export const info={title:'Storm under the sea: streaks of fast water, broken surface',where:'Full strip',size:'streaks 22 to 46 x 1.5'};
export const draw=(c,part)=>{const{W,R,t,T,md}=c;
if(part==='streaks')for(let i=0;i<7;i++){const w=22+i%3*12;R(md(i*83+t/T*(W+60)*2,W+60)-50,14+(i*19)%52,w,1.5,'#FFFFFF80','b')}
else{const n=Math.round(W/34);for(let i=0;i<n;i++){const u=md(t/T*5+i*.37,1),x=(i+.5)*W/n;R(x-u*8,7,2+u*16,1.5,'#FFFFFFD0','m:rings')}}};
