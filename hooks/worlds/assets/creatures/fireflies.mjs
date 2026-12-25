// Four fireflies.
export const info={title:'Four fireflies',where:'At 22, 44, 66 and 80% across, low',size:'2 x 2, glow 6 x 6'};
export const draw=(c)=>{const{W,R,t,T,cyc,sn,TAU}=c;
for(let i=0;i<4;i++){const x=W*[.22,.44,.66,.8][i]+9*cyc(t,1,i*2),y=54+7*cyc(t,2,i);if(sn(t/T*TAU*2+i*1.7)>-.4){R(x-2,y-2,6,6,'#FFE27A55','m:firefly'+i);R(x,y,2,2,'#FFF3A8','m:firefly'+i)}}};
