// Two rain puddles with rings.
export const info={title:'Two rain puddles with rings',where:'At 36% and 70% across, on the ground',size:'32 x 3 each'};
export const draw=(c)=>{const{W,H,R,tone,t,T,md}=c;
for(const p of[.36,.7]){R(W*p-14,H-4,32,3,tone('#8CC4EA'),'s');const u=md(t/T*4+p,1);R(W*p+2-u*9,H-3,2+u*18,1,'#E8F6FF','m:ring')}};
