// The Southern Cross.
export const info={title:'The Southern Cross',where:'58% across, or 60% under 600 wide',size:'28 x 28'};
export const draw=(c)=>{const{R,L,t,cyc,big}=c;
const x=L(big?.58:.6),z=cyc(t,2)>0?4:3;for(const[a,b]of[[0,0],[14,8],[-10,10],[2,24]])R(x+a,8+b,z,z,'#FFFFFF');R(x+8,8+16,2,2,'#CFE0FF');};
