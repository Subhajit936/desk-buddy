// Heat shimmer: thin pale lines that waver.
export const info={title:"Heat shimmer: thin pale lines that waver",where:"Just above the dunes, by day",size:"30 wide"};
export const draw=(c)=>{const{W,H,R,t,cyc}=c;
for(let i=0;i<Math.round(W/60);i++){const n=Math.round(W/60);R(W*(i+.2)/n+6*cyc(t,3,i*2),H-30-(i%3)*4+cyc(t,5,i),W/n*.5,1.5,'#FFF3D048','m:heat')}
};
