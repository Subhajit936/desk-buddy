// One soft flash with a bolt, once per 6.7 seconds.
export const info={title:'One soft flash with a bolt, once per 6.7 seconds',where:'Bolt 20% across',size:'bolt 14 x 42'};
export const draw=(c,under)=>{const{W,H,R,L,al,t,T}=c;
const f=t/T,on=f>.27&&f<.30?.34:f>.30&&f<.34?.14:0;if(under){if(on)R(0,8,W,72,al('#FFFFFF',on*.6),'m:flash');return}
if(on)R(0,0,W,H,al('#DCE6FF',on*1.5),'m:flash');if(f>.27&&f<.33){const x=L(.2);for(const[a,b,w,h]of[[8,12,6,10],[4,20,6,10],[0,28,12,4],[6,32,6,8],[3,40,5,8],[0,48,4,6]])R(x+a,b,w,h,'#FFE27A','m:bolt')}};
