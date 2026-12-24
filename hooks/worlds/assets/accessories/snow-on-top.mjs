// Snow gathering on his hat or hood.
export const info={title:'Snow gathering on his hat or hood',where:'On top of his head',size:'up to 28 x 6'};
export const draw=(c,list)=>{const{P}=c;
for(const[x,y,w,h]of list)P(x,y,w,h,'#FFFFFF');};
