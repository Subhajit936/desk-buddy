// Glowing specks in the night water.
export const info={title:'Glowing specks in the night water',where:'Eight, scattered',size:'2 x 2 each'};
export const draw=(c)=>{const{W,R,t,md,cyc,wx}=c;
const top=wx==='rain'?28:8;for(let i=0;i<8;i++)if(cyc(t,2,i*1.9)>-.5&&16+(i*29)%44>top+3)R(md(i*71+20,W),16+(i*29)%44,2,2,'#8FF5E0','s');};
