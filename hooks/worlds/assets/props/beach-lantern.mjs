// Lantern standing in the sand.
export const info={title:'Lantern standing in the sand',where:'24% across, or 10% under 230 wide',size:'8 x 13, glow 20 x 20'};
export const draw=(c)=>{const{W,H,R,L}=c;
const x=L(W<230?.1:.24);R(x-8,H-20,20,16,'#FFE27A33');R(x-4,H-24,12,20,'#FFE27A33');R(x,H-15,6,9,'#FFD257');R(x+1,H-13,4,5,'#FFF6C8');R(x-1,H-17,8,2,'#3A3D55');R(x-1,H-6,8,2,'#3A3D55');};
