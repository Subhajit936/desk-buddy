// Walking stick.
export const info={title:'Walking stick',where:'In his right hand',size:'5 x 35'};
export const draw=(c)=>{const{P,t,cyc}=c;
const k=Math.round(cyc(t,3)*2);P(48+k,0,3,34,'#8A6248');P(47+k,32,5,3,'#6B4A3A');};
