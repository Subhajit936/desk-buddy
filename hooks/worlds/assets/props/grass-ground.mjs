// Grass floor.
export const info={title:'Grass floor',where:'Full width, bottom 6 px',size:'full width x 6'};
export const draw=(c,low,top)=>{const{W,H,R,tone}=c;
R(0,H-6,W,6,tone(low));R(0,H-6,W,2,tone(top));};
