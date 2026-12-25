// Cracks in the ice.
export const info={title:'Cracks in the ice',where:'At 10, 50, 62 and 92% across, or 30% under 600 wide',size:'22 x 6'};
export const draw=(c)=>{const{H,R,L,tone,big}=c;
for(const u of big?[.1,.5,.62,.92]:[.3])for(const[a,b,w]of[[0,0,8],[6,2,8],[12,4,10]])R(L(u)+a,H-7+b,w,2,tone('#7FA5CC'));};
