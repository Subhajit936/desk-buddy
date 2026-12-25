// Lantern hanging on the boat.
export const info={title:'Lantern hanging on the boat',where:'Left of him, at the bow',size:'6 x 8, glow 14 x 16'};
export const draw=(c)=>{const{R,X,fy}=c;
R(X-8,fy-20,14,16,'#FFE27A33');R(X-4,fy-16,6,8,'#FFD257');R(X-3,fy-15,4,5,'#FFF6C8');};
