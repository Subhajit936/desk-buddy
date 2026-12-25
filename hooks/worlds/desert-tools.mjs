// Small helpers the desert's pieces share. Works beside tools.mjs from the first package and changes nothing in it.
import{fit}from'./tools.mjs';
export const sn=Math.sin,TAU=Math.PI*2,r2=v=>Math.round(v/2)*2,cl=v=>Math.max(0,Math.min(1,v)),hh=v=>Math.round(cl(v)*255).toString(16).padStart(2,'0');
// All letter grids of a piece, turned into rectangles once. flip() mirrors one.
export const fits=grids=>Object.fromEntries(Object.entries(grids).map(([n,g])=>[n,fit(g.rows,g.key)]));
export const flip=g=>fit(g.rows.map(r=>[...r].reverse().join('')),g.key);
// ---- colours: far dunes, middle dunes, their bright edge, ground top / middle / bottom, ripples ----
export const PAL={
day:['#F1DBB0','#E2C194','#F7D48C','#E4B270','#FFEBB8','#FCE0A0','#F1C87C','#D9A55C','#E0B068'],
morning:['#F4D2BC','#CDB0CB','#FAD7AC','#CC9DB6','#FFF1D2','#FCE0BA','#EFC5A0','#CB9EA8','#D3A6AE'],
evening:['#B25F8C','#8C4C88','#80457F','#5C326C','#FFA26A','#B25C78','#713D73','#4C2A5E','#94507A'],
night:['#38478F','#2A3778','#485DAF','#2E3D84','#90A6EE','#7188D8','#4458A5','#304187','#5B71C1'],
rain:['#DCCBB2','#BFA99A','#E9CB92','#C8A276','#F9E6BA','#F0D498','#DBB57A','#BA8E5D','#C59A66'],
rainN:['#34427F','#283468','#41549B','#2B3872','#7B91D8','#647AC6','#3D4F94','#2B3A78','#5166B0'],
storm:['#DDB783','#D0A56C','#DFAD6A','#C58D50','#F6D798','#EFC988','#D7A25E','#B17A42','#C48E50'],
stormN:['#4C3650','#422E49','#604254','#473148','#A3746A','#875F66','#5E4154','#402C44','#775462']};
export const pal=c=>c.storm?(c.isN?PAL.stormN:c.isE?PAL.storm.map(k=>c.mix(k,'#8E3F62',.4)):PAL.storm):c.wet?(c.isN?PAL.rainN:c.isE?PAL.evening:PAL.rain):PAL[c.time];
export const mul=(k,m,a)=>'#'+[1,3,5].map((i,q)=>Math.min(255,Math.round(parseInt(k.slice(i,i+2),16)*m[q]+a[q])).toString(16).padStart(2,'0')).join('');
export const shade=c=>k=>c.storm?(c.isN?c.mix(k,'#3E2A42',.5):c.mix(k,'#C9945A',.32)):c.isN?mul(k,[.56,.62,.84],[8,12,34]):c.isE?mul(k,[.84,.62,.74],[18,0,20]):c.wet?c.mix(k,'#7C88A8',.12):c.isM?c.mix(k,'#FFC9A6',.14):k;
export const ss=(p,a,b)=>{const u=cl((p-a)/(b-a));return u*u*(3-2*u)};
export const put=(c,s,x,y,tag='s',o={})=>{const{z=2,tone=shade(c),a}=o;x=Math.round(x);y=Math.round(y);for(const[p,q,w,h,k]of s.rects)c.R(x+p*z,y+q*z,w*z,h*z,tone(k)+(a===undefined?'':hh(a)),tag)};
export const foot=(c,s,x,up=0,tag,o)=>put(c,s,x,c.H-up-s.h*(o?.z??2),tag,o);
// ---- slow clocks: wind, falling stars, the camel ride ----
export const gust=c=>.5+.32*sn(c.slow*TAU*5+1)+.18*sn(c.slow*TAU*13);
export const lean=c=>-.5-.6*gust(c);
export const starFall=c=>{const p=c.md(c.slow*3+.02,1);return(p-.1)/.07}; // three shooting stars in one 40 second story
export const rideX=c=>{const u=c.slow*2;return sn(u*TAU)};
export const rideLeft=c=>Math.cos(c.slow*2*TAU)<0;
// Drawing on him: P counts from his left edge and up from his feet, and follows his lean and crouch. po is his pose.
export const onHim=(c,po)=>{const{H,X,isN}=c,y0=(po.y??H-c.fy)-(po.crouch??0)*4,le=po.lean??0,st=k=>isN?c.mix(k,'#141B4D',.14):k,sx=y=>le*Math.max(0,y)*.2;
const P=(x,y,w,h,k)=>c.R(X+x+sx(y+h/2),H-y0-y-h,w,h,k,'b0'),grid=(s,x,y,tn=st)=>{for(const[a,b,w,h,k]of s.rects){const yy=y-b*2-h*2;c.R(X+x+a*2+sx(yy+h),H-y0-yy-h*2,w*2,h*2,tn(k),'b0')}};return{P,grid,st,y0,le}};
// four flat bands over the whole strip, and a stepped disc
export const fill=(c,q,a='F4')=>{const{R,W}=c;[[0,2,6],[2,4,2],[6,16,0]].forEach(([y,h,i])=>R(i,y,W-i*2,h,q[0]+a));R(0,22,W,16,q[1]+a);R(0,38,W,14,q[2]+a);R(0,52,W,28,q[3]+a)};
export const disc=(c,cx,cy,r,k)=>{const{R}=c;const n=Math.round(r);for(let j=-n;j<n;j+=2){const w=r2(Math.sqrt(Math.max(0,r*r-(j+1)**2)));if(w>0)R(cx-w,cy+j,w*2,2,k)}};
