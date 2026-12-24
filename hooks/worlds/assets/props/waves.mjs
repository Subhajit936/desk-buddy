// Stepped waves, three sheets.
export const info={title:'Stepped waves, three sheets',where:'Full width. Two behind the boat, one in front',size:'full width, bottom 24 px'};
export const draw=(c,which)=>{const{W,R,t,T,cyc,sn,TAU,isN,isE,isM,wet,storm}=c;
const amp=storm?7:wet?3:2,waves=storm?5:4,swell=(x,p=0)=>amp*sn(x/W*TAU*waves*Math.max(1,Math.round(W/400))-t/T*TAU*(storm?4:2)+p);
const sheet=(base,h,col,p,tag,step=16)=>{let from=0,last=null;for(let x=0;x<W+step;x+=step){const y=x>=W?null:Math.round((base+swell(x,p))/2)*2;if(y!==last){if(last!==null)R(from,last,Math.min(x,W)-from,h-last,col,tag);from=x;last=y}}};
const sq=isN?['#2A4FA0','#1F3D86','#182F6C']:isE?['#C87FA0','#8A639C','#5D4C86']:storm?['#5E7F93','#46667B','#345064']:wet?['#6E9DB4','#53849E','#3F6D87']:isM?['#8FC3D3','#66A7C2','#4C8DAE']:['#4FA3DA','#357FBE','#28689F'];
if(which===1)sheet(56,80,sq[0],0,'m:sea1');if(which===2)sheet(63,80,sq[1],1.3,'m:sea2');if(which===3)sheet(70,80,sq[2],2.4,'m:sea3');
if(which==='foam')for(let i=0;i<Math.round(W/70);i++){const x=(i+.3)*W/Math.round(W/70)+5*cyc(t,1,i);R(x,66+swell(x,1.3)*.8+i%2*5,storm?18:12,storm?2:1.5,isN?'#9DB8F0A0':'#F4FCFFB0','m:foam')}};
