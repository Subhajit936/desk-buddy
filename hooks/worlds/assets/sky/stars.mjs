// Twinkling stars.
export const info={title:'Twinkling stars',where:'One per 26 px of width, at most 16, 22 or 26',size:'1.5 or 3 px each'};
export const draw=(c,most)=>{const{W,R,t,T,md,sn,TAU}=c;
const n=Math.min(most,Math.round(W/26));for(let i=0;i<n;i++){const x=md(i*61+17,W-12)+6,y=6+(i*23)%44,z=i%4?1.5:3;R(x,y,z,z,sn(t/T*TAU*(1+i%2)+i*2.1)>-.55?'#FFF6D8':'#8E97D6','s')}};
