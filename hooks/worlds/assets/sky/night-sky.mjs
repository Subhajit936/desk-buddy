// Night: four dark blue bands.
export const info={title:'Night: four dark blue bands',where:'Full strip, corners stepped',size:'full strip'};
export const draw=(c)=>{const{W,R,al}=c;
const q=['#1E2558','#262F6B','#313C80','#414E96'],al2=.96,[a,b,d,e]=q,list=[[0,2,al2,6,a],[2,4,al2,2,a],[6,18,al2,0,a],[24,18,al2,0,b],[42,16,al2,0,d],[58,22,al2,0,e]];for(const[y,h,a,inset,k]of list)R(inset,y,W-inset*2,h,al(k,a));};
