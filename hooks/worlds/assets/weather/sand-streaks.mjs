// Blown sand: three speeds in the air, and sand snaking along the ground.
import{hh,sn}from'../../desert-tools.mjs';
export const info={title:"Blown sand: three speeds in the air, and sand snaking along the ground",where:"Full strip, wind to the right. It leaves his face and the camel clear",size:"14 to 60 long"};
const layer=(c,n,secs,y0,y1,l,z,a,cols,skip)=>{const{R,W,md,slow}=c,span=W+90,k=Math.max(1,Math.round(40.4/secs));for(let i=0;i<n;i++){const x=md((i*.618034%1)*span+slow*k*span,span)-30,y=y0+(i*2.788%1)*(y1-y0)+3*sn(x/34+i*1.7);if(skip&&skip(x,y))continue;const len=l*(.7+i%4*.2),col=cols[i%cols.length];R(x-len,y+(z>2?1:0),len*.6,Math.max(1,z-1.5),col+hh(a*.4),'b');R(x-len*.45,y,len*.45,Math.max(1.5,z-1),col+hh(a*.75),'b');R(x,y,z,z,col+hh(a),'b')}};
export const draw=(c)=>{const{W,H,R,isN,isE,slow,md,X,fy}=c;
const face=(x,y)=>x>X-4&&x<X+54&&y>fy-46&&y<fy-14||x>c.X0-62&&x<c.X0-4&&y>H-26&&y<H-7,A=isN?['#C98E72','#E8BE98','#8E6460']:isE?['#FFE0B0','#8E4A4E','#FFC98A']:['#FFF3D0','#A5682F','#FFE3A6'];
layer(c,Math.min(12,Math.round(W/34)),4.6,8,54,18,1.5,.75,A,face);layer(c,Math.min(18,Math.round(W/22)),2.6,H-30,H-2,30,2,.95,A,face);layer(c,Math.min(6,Math.round(W/70)),1.8,14,70,44,3,.95,A,(x,y)=>x>X-50&&x<X+60&&y>fy-50);
// sand snaking along the ground, over his feet
const n=Math.max(4,Math.round(W/70));for(let i=0;i<n;i++){const span=W+120,x=md(i*span/n+slow*14*span,span)-90,w=46+i%3*18;R(x,H-5-i%2*3,w,2,A[0]+'B0','m:drift');R(x+10,H-3-i%2*3,w*.6,2,A[2]+'90','m:drift')}
};
