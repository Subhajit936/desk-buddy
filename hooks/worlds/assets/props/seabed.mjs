// Sandy seabed.
export const info={title:'Sandy seabed',where:'Full width, bottom 7 px',size:'full width x 7'};
export const draw=(c)=>{const{W,H,R,tone}=c;
R(0,H-7,W,7,tone('#E9CE96'));R(0,H-7,W,2,tone('#F7E4B5'));R(0,H-3,W,3,tone('#CDAA6E'));};
