// Shared wind: gusts, flying snow that turns gold in lamp light, torn clouds and snow along the ground.
// c.dir = -1 makes everything blow to the left. c.lamp and c.beam say where the light is.
import{hx2}from'../../tools.mjs';
export const info={title:'Wind helpers for both polar blizzards',where:'Used by blizzard-north-pole and blizzard-south-pole',size:'snow streaks 9 to 45 long'};
export const wind={
gust:c=>.5+.32*Math.sin(c.slow*Math.PI*2*6)+.18*Math.sin(c.slow*Math.PI*2*11+1),
R:c=>c.dir<0?(x,y,w,h,k,t)=>c.R(c.W-x-w,y,w,h,k,t):c.R,
fly(c,x,y,l,z,col,a,tag='b'){const R=wind.R(c);if(z<2){R(x-l,y,l,1.5,col+hx2(a*.55),tag);R(x,y,2,2,col+hx2(a),tag);return}R(x-l,y+(z>2?1:0),l*.55,Math.max(1,z-1.5),col+hx2(a*.4),tag);R(x-l*.45,y+(z>2?.5:0),l*.45,Math.max(1.5,z-1),col+hx2(a*.7),tag);R(x,y,z,z,col+hx2(a),tag)},
layer(c,n,secs,y0,y1,l,z,a,cols,skip){const{W,md,slow}=c,span=W+80,k=Math.max(1,Math.round(40.4/secs));for(let i=0;i<n;i++){const x=md((i*.618034%1)*span+slow*k*span*(1+i%3*0),span)-20,y=y0+(i*.3819*7.3%1)*(y1-y0)+3*Math.sin(x/38+i*1.7);const wx=c.dir<0?W-x:x;if(skip&&skip(wx,y))continue;let col=cols[i%cols.length],q=a;if(c.lamp){const d=Math.hypot(wx-c.lamp[0],(y-c.lamp[1])*1.2);if(d<34){col='#FFE7A0';q=1}}if(c.beam&&c.beam(wx,y)){col='#FFE7A0';q=1}wind.fly(c,x,y,l*(.7+i%4*.2),z,col,q)}},
clouds(c,list,pal){const{R,W,md,slow}=c;list.forEach(([s,gap,secs,y,up],q)=>{const n=Math.max(2,Math.ceil((W+80)/gap)),span=n*gap,k=Math.max(1,Math.round(40.4*W/(secs*span)));for(let i=0;i<n;i++){const x=Math.round(md(i*gap+(q*37)+slow*k*span,span)-76);for(const[a,b,w,h,col]of s.rects)R(x+a*2,y+(i%2)*up+b*2,w*2,h*2,pal[q][col],'m:cloud'+q+'-'+i)}})},
over(c){const{W,H,md,slow,isN,X,fy}=c,R=wind.R(c),sn=Math.sin,face=(x,y)=>x>X-6&&x<X+62&&y>fy-46&&y<fy-10;
// snow snaking along the ground
const n=Math.max(5,Math.round(W/(isN?46:32))),span=W+90,k=Math.round(40.4/3.4);for(let i=0;i<n;i++){const x=md((i*.618034%1)*span+slow*k*span,span)-60,y=H-3-(i*.37%1)*(isN?9:12)+2.5*sn(x/26+i*2),l=20+i%4*9;{const wx=c.dir<0?W-x:x;if(face(wx,y)||y<fy-9&&wx>X-20&&wx<X+50)continue}R(x-l,y+1,l*.6,1.5,(isN?'#BFD0FF':'#FFFFFF')+'70','m:drift');R(x-l*.4,y,l*.4,2,(isN?'#DCE6FF':'#FFFFFF')+'C8','m:drift');R(x,y-1,l*.35,3,(isN?'#F4F7FF':'#FFFFFF')+'F0','m:drift');if(i%2)R(x-l*.5,y+3,l*.7,1.5,(isN?'#5A76C8':'#6F88A8')+'80','m:drift')}
if(isN)wind.layer(c,Math.min(16,Math.round(W/26)),2.2,6,70,32,3,.95,['#FFFFFF','#EAF0FF'],face)}};
