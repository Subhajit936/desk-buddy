// The North Pole blizzard. The wind blows to the right. By day low dark clouds and snow blown along the ground carry it;
// at night the snow itself flies, a lantern lights it gold, and now and then a green glow shows behind the clouds.
import{fit,hx2,r2,peak,glow}from'../../tools.mjs';import{wind}from'./wind.mjs';import*as snowFloor from'../props/snow-ground.mjs';
const snowGround=(c,h)=>snowFloor.draw(c,h);
export const info={title:'North Pole blizzard: whole scene, sky to snow',where:'Full strip, wind blows to the right',size:'full strip'};
export const grids={sun0:{key:{"y": "#FFFFFF"},rows:[
  '...yyy...',
  '.yyyyyyy.',
  '.yyyyyyy.',
  'yyyyyyyyy',
  'yyyyyyyyy',
  'yyyyyyyyy',
  '.yyyyyyy.',
  '.yyyyyyy.',
  '...yyy...']},
rag1:{key:{"c": "#3E4C66", "b": "#546581", "a": "#7587A3"},rows:[
  '............aaaaaaaa..............',
  '......aaaaaaaaaaaaaaaaa...aaaa....',
  '...aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.',
  '.aaaaabbbbbbbaaaaaaabbbbbbbbbaaaaa',
  'aaabbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  '.bbbbbbccccccbbbbbbbbbcccccccbbbb.',
  '...cccccccccccc..ccccccccccccccc..',
  '......ccccc..........cccccc.......']},
rag2:{key:{"c": "#3E4C66", "b": "#546581", "a": "#7587A3"},rows:[
  '.......aaaaaa........',
  '...aaaaaaaaaaaaaa....',
  '.aaaabbbbbaaaaaaaaaa.',
  'aabbbbbbbbbbbbbbbbbaa',
  '.bbccccbbbbbccccccb..',
  '...cccc.....cccc.....']}};
export const sky=c=>{const{R,W,isN,slow:p,L}=c,G=wind.gust(c);c.glow=0;
if(!isN){const e=c.isE,q=e?['#6A6590','#8D7BA0','#B08FA6','#CDA9AE']:['#66788F','#8597AE','#A6B6C9','#C6D2DF'];[[0,2,6],[2,4,2],[6,16,0]].forEach(([y,h,i])=>R(i,y,W-i*2,h,q[0]+'F0'));R(0,22,W,16,q[1]+'F0');R(0,38,W,14,q[2]+'F0');R(0,52,W,28,q[3]+'F0');
// a pale sun, dim behind the cloud
const x=L(W<230?.74:.3);for(const[a,b,w,h]of c.S.sun0.rects)R(x-6+a*3,8+b*3,w*3,h*3,'#F6F1DF2A');for(const[a,b,w,h]of c.S.sun0.rects)R(x+a*2,14+b*2,w*2,h*2,'#F3EEDD');return}
const ss=(a,b)=>{const u=Math.max(0,Math.min(1,(p-a)/(b-a)));return u*u*(3-2*u)},peek=ss(.12,.2)*(1-ss(.3,.4))+ss(.58,.66)*(1-ss(.78,.88));c.glow=.6*peek;
if(peek>.01){const n=W>600?2:1,right=p>.5,sn=Math.sin,m=14;for(let i=0;i<n;i++){const w=r2(W>600?W*.3:W*.8),x0=r2(W*((i+(right?.72:.34))/n)-w/2);for(let k=0;k<m;k++){const v=(k+.5)/m,q=sn(v*Math.PI)**1.5*peek*(.92+.08*sn(k*.8+p*Math.PI*2*16)),x=x0+Math.round(k*w/m),x2=x0+Math.round((k+1)*w/m),y=r2(43+3*sn(v*5+i*2+p*Math.PI*8)-7*sn(v*Math.PI)),h=6+7*sn(v*Math.PI);if(q<.04)continue;
R(x,y,x2-x,2,'#C9F7DC'+hx2(q*.7),'m:peek');for(const[u,a]of[[1,.6],[2,.36],[3,.17]])R(x,r2(y-r2(h)*u),x2-x,r2(h),'#45E58C'+hx2(q*a),'m:peek')}}}}
export const back=c=>{const{W,H,R,L,tone,foot,put,isN,isE,t,T,cyc,md,slow,X}=c,big=W>600,G=wind.gust(c),sn=Math.sin;
const pal=(a,b,d)=>({'#7587A3':a,'#546581':b,'#3E4C66':d});
// the far ice is almost lost in blown snow
const far=big?[[.04,14,40],[.18,20,46],[.43,12,40],[.58,22,54],[.97,18,46]]:[[.05,16,34],[.52,14,32],[.98,18,34]];for(const[u,h,w]of far)peak(c,W*u,H-18,h,w,isN?{c1:'#6F7FB4',c2:'#56669F'}:isE?{c1:'#E3C4C8',c2:'#C6A4B4'}:{c1:'#DCE6F0',c2:'#B4C3D6'});
if(isN)wind.clouds(c,[[c.S.rag2,130,16,8,5],[c.S.rag1,112,11,-6,4]],[pal('#35417F','#2A356F','#222B60'),pal('#2C3672','#1F2859','#161D45')]);
else wind.clouds(c,[[c.S.rag2,84,15,8,6],[c.S.rag1,82,9,-5,5]],isE?[pal('#A893B4','#8A789F','#6D6088'),pal('#7E6F95','#5F5479','#463F61')]:[pal('#9AABC1','#8092AB','#687A95'),pal('#71839E','#51627D','#3B4A63')]);
// rough black water with torn white caps
R(0,H-20,W,3,tone('#DCE8F5'));R(0,H-18,W,8,isN?'#1D3E86':isE?'#5F5F98':'#3F6488');R(0,H-18,W,2,isN?'#4468B4':'#7F9DBB');
{const n=Math.max(3,Math.round(W/46)),k=Math.round(40.4/9);for(let i=0;i<n;i++){const x=md(i*W/n+slow*k*W,W+20)-14;R(x,H-17+i%3*2-(sn(t/T*Math.PI*4+i)>0?1:0),12+i%3*5,2,isN?'#A9BEF0C0':'#F4F9FFE0','m:caps')}}
if(c.glow)R(0,H-18,W,8,'#45E58C'+hx2(c.glow*.35));
// igloo, half buried on the windy side, snow streaming off its roof
const ix=big?L(.72):W-70;foot(c.S.igloo,ix,7);const y=H-7-14,x=ix+46,fl=.75+.25*sn(t/T*Math.PI*2*7);glow(c,x+2,y+4,8,10,isN?1.5:1);R(x,y+4,12,10,'#FFD98A');R(x+2,y+2,8,2,'#FFD98A');R(x+3,y+8,6,6,'#FFF2C0'+hx2(fl));
const sn1=tone('#F2F7FC'),sn2=tone('#C6D6E8');for(const[a,b,w]of[[-14,0,40],[-10,3,30],[-6,6,22],[-2,9,16],[2,12,11],[6,15,7]])R(ix+a,H-10-b,w,3,b>3?sn1:sn2);R(ix+14,H-7-31,24,2,sn1);R(ix+20,H-7-33,12,2,sn1);
for(let i=0;i<7;i++){const u=md(t/T*7+i/7,1);R(ix+30+u*46,H-7-32+u*9-3*sn(u*6+i),9-u*5,2-u*.8,(isN?'#C9D8FF':'#FFFFFF')+hx2((1-u)*.85),'m:plume')}
snowGround(c,10);if(c.glow){R(0,H-10,W,2,'#B8FFD6'+hx2(c.glow*.6));R(0,H-8,W,8,'#45E58C'+hx2(c.glow*.22))}
// mother bear as a windbreak, slowly drifting over, the cub tucked in behind her
const bx=big?W*.2:W>230?4:0;if(W>230)foot(c.S.cubSit,bx+44,4);foot(c.S.bearNap,bx,4+(cyc(t,2)>.3?.5:0));for(const[a,b,w]of[[-14,0,26],[-10,3,20],[-6,6,15],[-2,9,11]])R(bx+a,H-7-b,w,3,b?sn1:sn2);R(bx+6,H-8-12,22,2.5,sn1);R(bx+10,H-8-14,14,2,sn1);
for(let i=0;i<4;i++){const u=md(t/T*7+i/4,1);R(bx+24+u*30,H-22+u*7,7-u*4,1.5,(isN?'#C9D8FF':'#FFFFFF')+hx2((1-u)*.8),'m:plume')}
if(!isN&&!isE){ // a snow whirl crosses the ice
const p=md(slow*3,1),x=-30+p*(W+60);for(let j=0;j<11;j++){const w=6+j*2.3+2*sn(t/T*Math.PI*2*8+j),dx=sn(t/T*Math.PI*2*9-j*.75)*(2+j*.45)+j*1.6;R(x+dx-w/2,H-10-j*4,w,4,'#FFFFFF'+hx2(.8-j*.055),'m:whirl');R(x+dx+w*.12,H-8-j*4,w*.38,2,'#8DA3BF'+hx2(.7-j*.05),'m:whirl')}}
if(isN){ // lantern light on the snow around him
const lx=c.lamp[0],ly=c.lamp[1];for(const[a,b,q]of[[34,20,.09],[27,25,.1],[19,18,.14],[11,11,.22]])R(lx-a,Math.max(4,ly-b),a*2,Math.min(H,ly+b)-Math.max(4,ly-b),'#FFD257'+hx2(q*(.85+.15*fl)));
wind.layer(c,Math.min(26,Math.round(W/14)),7,6,62,9,1.5,.5,['#8FA6E8','#A9BEF0']);wind.layer(c,Math.min(24,Math.round(W/16)),3.6,8,66,20,2,.8,['#DCE6FF','#BFD0FF'])}
else wind.layer(c,Math.min(14,Math.round(W/34)),4.5,24,60,16,2,.85,['#FFFFFF','#F2F7FC'])}
export const prep=c=>{const g=wind.gust(c);c.X+=Math.round(5*g-6*(1-g));c.lamp=c.isN?[c.X-7+4*Math.sin(c.t/c.T*Math.PI*2*5),c.H-15]:null}
export const over=wind.over;
