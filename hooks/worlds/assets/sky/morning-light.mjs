// Morning: three pale warm bands low in the sky.
export const info={title:'Morning: three pale warm bands low in the sky',where:'Full width, from 34 px down. The app background shows above',size:'full width x 46'};
export const draw=(c)=>{const{W,R,al}=c;
const list=[[34,14,.22,8,'#FFC1A6'],[48,14,.36,2,'#FFD9A0'],[62,18,.5,0,'#FFE9B8']];for(const[y,h,a,inset,k]of list)R(inset,y,W-inset*2,h,al(k,a));};
