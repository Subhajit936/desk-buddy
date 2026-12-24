// Desert night: the darkest sky, with the star river across it and no moon.
import{fill,r2,sn}from'../../desert-tools.mjs';
export const info={title:"Desert night: the darkest sky, with the star river across it and no moon",where:"Full strip. The river climbs from lower left to upper right",size:"full strip"};
export const draw=(c)=>{const{W,R,t,cyc,big}=c,narrow=W<=230;
fill(c,['#0F1238','#171B4C','#222963','#37417F'],'FA');
// the star river. No moon tonight, so it shows.
const n=big?30:narrow?14:18,bw=W/n,at=u=>r2(58-u*52+5*sn(u*7));for(let i=0;i<n;i++){const u=(i+.5)/n,y=at(u),x=Math.round(i*bw),w=Math.round((i+1)*bw)-x,h=5+3*sn(u*Math.PI)+(i*7%5);for(const[d,k]of[[h+7,'#7C6BD01E'],[h+2,'#9C8CEB2E'],[h*.5,'#D8C6FF42']])R(x,r2(y-d),w,r2(d*2),k);if(i%3!==1)R(x+w*.2,y+(i%2?2:-2),w*.7,2,'#0F123866')}
for(let i=0;i<Math.min(30,Math.round(W/22));i++){const z=i%5===0?3:i%2?1.5:2;R(((i*.618+.27)%1)*(W-12)+4,4+(i*23)%46,z,z,cyc(t,1+i%2,i*2.1)>-.55?'#FFF6D8':'#8E97D6')}
const m=big?60:narrow?22:34;for(let i=0;i<m;i++){const u=(i*.618+.1)%1,y=at(u)+((i*37)%23-11)*.9,z=i%7===0?2:i%3?1:1.5;R(u*W,y,z,z,['#FFFFFF','#FFE9C2','#CFD8FF'][i%3]+(cyc(t,1+i%3,i*1.3)>-.3?'F0':'80'))}
for(let i=0;i<3;i++){const x=W*[.12,.47,.9][i]+4,y=[10,16,34][i],b=cyc(t,2,i*2)>0;R(x,y,2,2,'#FFFFFF');if(b){R(x-2,y,6,2,'#FFFFFF90');R(x,y-2,2,6,'#FFFFFF90')}}
};
