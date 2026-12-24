// Far-off lightning with no bolt and no sound: one slow violet glow.
import{hh,r2,sn}from'../../desert-tools.mjs';
export const info={title:"Far-off lightning with no bolt and no sound: one slow violet glow",where:"Behind the dunes, 30% across, or 24% under 230 wide. One soft swell of 2 seconds in every 6.7",size:"up to 380 x 52"};
export const draw=(c)=>{const{W,H,R,L,t,T,big}=c,narrow=W<=230;
const f=t/T,a=f>.22&&f<.52?sn((f-.22)/.3*Math.PI)**2:0,x=L(narrow?.24:.3);if(a>.03)for(const[k,q]of[[1,.2],[.74,.2],[.48,.24]]){const h=54*k,n=Math.round(h/4);for(let j=0;j<n;j++){const w=r2((big?190:narrow?84:110)*k*Math.sqrt(1-((j+.5)/n)**2));R(x-w,H-12-(j+1)*4,w*2,4,'#B9A8FF'+hh(q*a),'m:sheet')}}
};
