// Rain sky: a pale see-through grey by day, dark blue at night.
import{fill}from'../../desert-tools.mjs';
export const info={title:"Rain sky: a pale see-through grey by day, dark blue at night",where:"Full strip",size:"full strip"};
export const draw=(c)=>{const{W,R,isN,isE}=c;
const q=isN?['#171C49','#20275A','#2C356E','#3D4884']:isE?['#5F5296','#A85E8C','#DE8A76','#F2B478']:null;if(q)fill(c,q);else{R(4,0,W-8,2,'#8C95B45C');R(0,2,W,20,'#8C95B45C');R(0,22,W,18,'#A9B0C64C');R(0,40,W,40,'#E9DCC44C')}
};
