// Snowy mountains blizzard: long streaks and pale drifts.
export const info={title:'Snowy mountains blizzard: long streaks and pale drifts',where:'Full strip, wind blows to the right',size:'streaks 10 to 37 x 2'};
export const draw=(c)=>{const{W,H,R,t,T,md,cyc,isN}=c;
const a=isN?'#E9F0FF':'#FFFFFF',b=isN?'#A9BEF0':'#8FAACB';
const n=Math.min(40,Math.round(W/9));for(let i=0;i<n;i++){const l=10+(i%4)*9,span=W+60,k=Math.max(2,Math.round(1500/span))+i%2,x=md(i*span/n*1.7+t/T*k*span,span)-50,y=4+(i*29)%72;R(x,y+2*cyc(t,3,i),l,2,(i%2?a:b)+(i%3?'D8':'90'),'b');if(i%2)R(x+l+4,y+2*cyc(t,3,i),3,3,a,'b')}
for(let i=0;i<4;i++){const w=W*.5,x=md(i*W*.37+t/T*(W+w)*2,W+w)-w;R(x,H-14-i*15,w,10,(isN?'#8FA6E8':'#FFFFFF')+'2C','m:drift')}};
