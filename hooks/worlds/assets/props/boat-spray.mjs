// Spray thrown up by the hull.
export const info={title:'Spray thrown up by the hull',where:'Both sides of the boat',size:'3 x 3 each, 8 of them'};
export const draw=(c)=>{const{R,t,T,md,sn,X,fy}=c;
for(let i=0;i<8;i++){const u=md(t/T*8+i*.37,1),q=i%2?1:-1;R(X+24+q*(34+u*12),fy-2-sn(u*Math.PI)*16,3,3,'#F4FCFFD0','m:spray')}};
