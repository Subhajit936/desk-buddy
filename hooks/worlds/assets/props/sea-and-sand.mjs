// Strip of sea, moving tide and sand.
export const info={title:'Strip of sea, moving tide and sand',where:'Full width, bottom 20 px',size:'full width x 20'};
export const draw=(c)=>{const{W,H,R,L,tone,t,md,cyc,isN,wet,storm}=c;
const sea=storm?'#4C7F9C':'#4DB3D6';R(0,H-20,W,14,tone(sea));R(0,H-20,W,2,tone('#8FD6EC'));const k=cyc(t)*2;
if(isN&&!wet){const mx=L(.31)+12;for(let i=0;i<3;i++){const s=cyc(t,2,i*2)*3;R(mx-7+i*2+s,H-18+i*3,14-i*4,1.5,'#FFF2C2CC','m:glitter')}}
for(let i=0;i<Math.max(2,Math.round(W/150));i++)R(md(W*(i+.3)/Math.max(2,Math.round(W/150))+4*cyc(t,1,i),W),H-15,16,1.5,tone('#C6EEF8'),'m:ripple');
R(0,H-11+k-2,W,2,tone('#F4FCFF'),'m:tide');R(0,H-11+k,W,11-k,tone('#F2D79F'),'m:tide');
R(W-94,H-12,94,12,tone('#F2D79F'));R(W-80,H-14,80,2,tone('#F9E6BB'));R(0,H-4,W,4,tone('#E3BF82'));};
