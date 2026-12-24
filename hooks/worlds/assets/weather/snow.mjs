// Falling snow.
export const info={title:'Falling snow',where:'Full strip, one flake per 9 px, at most 44',size:'2 x 2 and 4 x 4'};
export const draw=(c)=>{const{W,R,t,T,md,cyc,isN}=c;
const a=isN?'#E9F0FF':'#FFFFFF',b=isN?'#A9BEF0':'#8FAACB';
const n=Math.min(44,Math.round(W/9));for(let i=0;i<n;i++){const sp=2+i%2,u=md(t/T*sp+(i*.618)%1,1),x=md(i*W/n+(i*13)%11+8*cyc(t,sp,i),W);const z=i%3?2:4;R(x,4+u*74,z,z,i%2?a:b,'b')}};
