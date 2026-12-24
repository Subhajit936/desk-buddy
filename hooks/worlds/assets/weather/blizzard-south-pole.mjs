// The South Pole blizzard. The wind pours down off the ice shelf and blows to the left, under an open sky: a sun with a halo by day,
// stars and a sweeping lamp at night. The penguins close up around him and he keeps the smallest one warm.
import{hx2,r2}from'../../tools.mjs';import{wind}from'./wind.mjs';import*as flags from'../props/flags.mjs';
export const info={title:'South Pole blizzard: sky, blown snow and the huddle',where:'Full strip, wind blows to the left',size:'full strip'};
export const prep=c=>{c.dir=-1;const g=wind.gust(c);c.X+=Math.round(3-5*g);const{W,H,L,t,T}=c,big=W>600,hx=big?L(.84):W-42,top=H-50;c.hut=[hx,top-(big?20:18)];
if(c.isN){const a=Math.sin(c.slow*Math.PI*2*4)*.13+.13,ox=hx+2,oy=c.hut[1]+2;c.ray=[ox,oy,a];c.beam=(x,y)=>x<ox-4&&Math.abs(y-(oy+(ox-x)*a))<4+(ox-x)*.035&&ox-x<c.W*.62}}
export const sky=c=>{const{R,W,H,isN,L,t,T}=c,sn=Math.sin,big=W>600;
if(!isN){const q=c.isE?['#8B7DB8','#C48FAE','#EDB1A0','#F6D3B0']:['#5F8FBE','#84AFD4','#AFCDE6','#D3E5F4'];[[0,2,6],[2,4,2],[6,16,0]].forEach(([y,h,i])=>R(i,y,W-i*2,h,q[0]+'F0'));R(0,22,W,16,q[1]+'F0');R(0,38,W,14,q[2]+'F0');R(0,52,W,28,q[3]+'F0');
const x=L(W<230?.2:.24)+9,y=24,r=big?21:19;for(let i=0;i<20;i++){const a=i/20*Math.PI*2;R(r2(x+Math.cos(a)*r)-2,r2(y+sn(a)*r)-2,4,4,'#FFF8DC'+hx2(.42+.14*sn(t/T*Math.PI*4+i)))}for(const d of[-1,1]){R(x+d*r-3,y-4,6,8,'#FFE9A8D0');R(x+d*(r+6)-3,y-1,6,2,'#FFF8DC80')}c.put(c.S.sun,x-9,y-9,'s',true)}
else{for(let i=0;i<Math.min(20,Math.round(W/24));i++)R(c.md(i*61+17,W-12)+6,5+(i*23)%28,i%4?1.5:3,i%4?1.5:3,sn(t/T*Math.PI*2*(1+i%2)+i*2.1)>-.5?'#FFF6D8':'#8E97D6');const x=L(big?.5:.52),z=c.cyc(t,2)>0?4:3;for(const[a,b]of[[0,0],[14,8],[-10,10],[2,24]])R(x+a,5+b,z,z,'#FFFFFF');
const mx=c.L(.07)+12,my=20;for(let i=0;i<14;i++){const a=i/14*Math.PI*2;R(r2(mx+Math.cos(a)*19)-1,r2(my+sn(a)*19)-1,3,3,'#CFE0FF55')}c.put(c.S.moon,mx-12,my-12,'s',true);
const[ox,oy,a]=c.ray;const n=W>600?22:14,d=r2(W*.62/n);for(let i=0;i<n;i++){const x=ox-(i+1)*d,h=r2(5+(i+.5)*d*.06),y=r2(oy+(i+.5)*d*a-h/2);if(x+d<0||y>H-12)break;R(x,y,d,h,'#FFC968'+hx2(.62*(1-i/n)**1.3),'m:beam')}}
// thin torn clouds, racing left
const pal=isN?[['#35417F','#29346D','#20295C'],['#3A4684','#2C3672','#222B60']]:c.isE?[['#8E7BA0','#6F6188','#544B70'],['#D9A5B8','#B78BB0','#9A78A6']]:[['#6F8BAF','#526E94','#3E587D'],['#E9F1F9','#C3D6E9','#9BB7D5']];
[[c.S.rag1,isN?210:150,9,-7,4],[c.S.rag2,isN?230:190,13,6,5]].forEach(([s,gap,secs,y0,up],q)=>{const n=Math.max(2,Math.ceil((W+80)/gap)),span=n*gap,k=Math.max(1,Math.round(40.4*W/(secs*span)));for(let i=0;i<n;i++){const x=Math.round(W-c.md(i*gap+q*70+c.slow*k*span,span));for(const[a,b,w,h,e]of s.rects)R(x+a*2,y0+(i%2)*up+b*2,w*2,h*2,pal[q][e==='#7587A3'?0:e==='#546581'?1:2]+(isN?'E0':'F4'),'m:cloud'+q+'-'+i)}})}
export const under=c=>{const{W,H,R,md,t,T,slow,isN,tone,X,cyc}=c,sn=Math.sin,big=W>600,w0=r2(W*.36),x0=W-w0,top=H-50,white=isN?'#E4ECFF':'#FFFFFF',cool=isN?'#8FA6E8':'#A9C4DE';
// snow racing over the shelf, then falling from its edge like water
for(let i=0;i<(big?12:6);i++){const u=md(i*.618+slow*12,1),x=W-u*(w0-4),l=16+i%3*8;R(x,top-3+(i*5)%9+(u>.86?6:0),l,2,(i%3?white:cool)+'D0','m:over')}
for(let i=0;i<11;i++){const u=md(i*.618+t/T*4,1),x=r2(x0+4-(i%6)*3-u*8),y=top+8+u*u*26;R(x,y,2,Math.min(H-10-y,7+u*9),(i%3?white:cool)+hx2(.95-u*.45),'m:fall')}
for(let i=0;i<8;i++){const u=md(i/8+t/T*5,1);R(x0-10-i*3-u*22,H-13-sn(u*Math.PI)*12,4+u*5,3+u*3,white+hx2((1-u)*.7),'m:puff')}
wind.layer(c,Math.min(isN?18:16,Math.round(W/(isN?20:26))),isN?4.6:4,isN?22:30,66,16,2,.85,isN?['#BFD0FF','#DCE6FF']:['#FFFFFF','#F2F8FF']);
flags.draw(c);
// the huddle: shoulder to shoulder, taking turns to shuffle, snow on their backs
const row=big?[[-52,1],[-41,0],[-31,1],[-21,0],[-12,1],[46,0],[56,1],[66,0],[77,1]]:[[-24,1],[-13,0],[46,1],[57,0]];row.forEach(([d,b],i)=>{const step=Math.max(0,sn(t/T*Math.PI*2*3-i*.8))*2,x=X+d+Math.round(sn(t/T*Math.PI*2*18+i)*.5),y=H-26+b*2-step;c.put(c.S.pen1,x,y,'m:pen'+i);R(x+6,y-1,7,2,white,'m:pen'+i);R(x+12,y+7,2,8,white+'C0','m:pen'+i)})}
export const over=wind.over;
