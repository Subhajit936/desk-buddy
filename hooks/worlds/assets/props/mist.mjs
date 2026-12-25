// Drifting morning mist.
export const info={title:'Drifting morning mist',where:'Full width, low, mornings only',size:'3 to 5 tall'};
export const draw=(c,n,from,sway,ph,y,dy,wide,h,col)=>{const{W,R,t,cyc}=c;
for(let i=0;i<n;i++)R(W*(i+from)/n+sway*cyc(t,1,i*ph),y+i%2*dy,W*wide/n,h,col,'m:mist');};
