// Lantern he carries through the blizzard.
export const info={title:'Lantern he carries through the blizzard',where:'In his left hand, swinging. It turns the snow near it gold',size:'8 x 18'};
export const draw=(c)=>{const{R}=c;
const[lx,ly]=c.lamp;R(lx-1,ly-10,8,2,'#4A4256','b0');R(lx+2,ly-9,2,3,'#4A4256','b0');R(lx-1,ly-6,8,2,'#4A4256','b0');R(lx-1,ly-4,8,10,'#FFD257','b0');R(lx+1,ly-2,4,6,'#FFF6C8','b0');R(lx-1,ly+6,8,2,'#4A4256','b0')};
