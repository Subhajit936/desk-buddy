// Blue sea by the ice shelf.
export const info={title:'Blue sea by the ice shelf',where:'Full width, 16 px tall',size:'full width x 16'};
export const draw=(c)=>{const{W,H,R,L,tone,t,cyc,isN,isE,wet,storm}=c;
R(0,H-24,W,16,tone(isE?'#6F7FC0':storm?'#5F86A8':'#4E93C6'));R(0,H-24,W,2,tone('#8FC4E6'));
if((isE||isN)&&!wet){const x=L(isE?.3:.07)+13;for(let i=0;i<4;i++){const w=18-i*3+3*cyc(t,2,i);R(x-w/2,H-22+i*3,w,1.5,(isE?'#FFD98A':'#FFF2C2')+['E0','B0','90','60'][i],'m:glitter')}}};
