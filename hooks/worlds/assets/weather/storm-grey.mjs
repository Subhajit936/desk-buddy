// Grey sky for a storm by day.
export const info={title:'Grey sky for a storm by day',where:'Top 50 px, full width',size:'full width x 50'};
export const draw=(c)=>{const{W,R,al}=c;
for(const[y,h,a]of[[0,30,.22],[30,20,.13]])R(0,y,W,h,al('#51617C',a));};
