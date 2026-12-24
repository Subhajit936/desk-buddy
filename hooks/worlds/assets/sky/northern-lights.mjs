// Northern lights: a pale arc, a folding curtain, rays, a short burst, then soft patches.
import{r2,hx2}from'../../tools.mjs';
export const info={title:'Northern lights: a pale arc, a folding curtain, rays, a short burst, then soft patches',where:'Upper two thirds of the strip, full width. One story in 40 seconds at night. Evening shows only the arc, snow only a dim glow',size:'full width, about 55 tall'};
export const draw=(c)=>{const{W,R,mix,t,sn,TAU,isN,isE,wet,slow,big}=c;
c.glow=0;if(!(isN||isE))return;const p=slow;
const ss=(a,b)=>{const u=Math.max(0,Math.min(1,(p-a)/(b-a)));return u*u*(3-2*u)},hex=hx2;
const GREEN='#45E58C',PALE='#C9F7DC',turn=k=>sn(p*TAU*k);
const patch=(x,y,w,h,a,k=GREEN)=>{for(const[f,g,q]of[[1,.4,.22],[.86,.58,.24],[.7,.74,.26],[.52,.88,.26],[.32,1,.26]])R(r2(x-w*f/2),r2(y-h*g/2),r2(w*f),r2(h*g),k+hex(a*q),'m:patch')};
if(wet){const n=big?4:2;for(let i=0;i<n;i++){const a=.13+.09*sn(p*TAU*5+i*1.9);patch(W*(i+.5)/n,18+i%2*8,W*.8/n,34,a);}c.glow=.18+.08*turn(5);return}
if(isE){const n=Math.min(48,Math.ceil(W/8)),w=W/n;for(let i=0;i<n;i++){const u=(i+.5)/n,y=r2(27-15*sn(u*Math.PI)),a=sn(u*Math.PI)**.7*(.8+.2*turn(3));R(i*w,y,w,2,'#F1FFE9'+hex(.75*a),'m:arc');R(i*w,y-4,w,4,'#C6F5D2'+hex(.5*a),'m:arc');R(i*w,y-10,w,6,'#B6EBCB'+hex(.22*a),'m:arc')}return}
const fold=ss(.12,.38)*(1-ss(.8,.96)),rays=ss(.32,.48)*(1-ss(.68,.8)),burst=ss(.55,.62)*(1-ss(.65,.75)),arc=1-ss(.7,.82)+ss(.94,1),soft=ss(.7,.8)*(1-ss(.93,1));
c.glow=.28*arc+.3*fold*arc+.5*burst+.2*soft*(.7+.3*turn(9));
const m=W/420,waves=Math.max(1,Math.round(m*1.6)),k0=mix(PALE,GREEN,Math.min(1,.35+fold*.65)),ph=p*TAU;c.pink=burst;
const at=(q,u)=>{const s=u*1.16-.08,x=W*s+fold*(W<400?W*.028:q?15:20)*sn(s*TAU*waves*1.5+ph*3+q*2)*(1+burst*.3),y=(q?27:45)-(1-fold)*(q?6:16)*sn(Math.max(0,Math.min(1,u))*Math.PI)+(q?0:-4*(1-fold))+fold*((q?5:7)*sn(s*TAU*waves+ph*2+q*2.4)+3*sn(s*TAU*waves*2.3-ph*4));return[x,y]};
const light=(q,u)=>(.62+.38*sn(u*TAU*waves*1.3-ph*4+q*2))*(q?.55:1);
// neighbours with the same height and colour become one long block
const runs=new Map(),lay=(key,x,x2,y,h,col,a,tag)=>{const l=Math.round(Math.min(x,x2)),e=Math.round(Math.max(x,x2)),k=Math.round(a*22)/22;y=r2(y);h=Math.max(2,r2(h));const last=runs.get(key);if(last&&last.y===y&&last.h===h&&last.k===k&&last.col===col&&last.e===l){last.e=e;return}if(last&&last.k>0)R(last.l,last.y,last.e-last.l,last.h,last.col+hex(last.k),last.tag);runs.set(key,{l,e,y,h,k,col,tag})},flush=()=>{for(const v of runs.values())if(v.k>0)R(v.l,v.y,v.e-v.l,v.h,v.col+hex(v.k),v.tag);runs.clear()};
const top=burst>.02?mix(GREEN,'#A55BD6',Math.round(Math.min(1,burst*1.4)*6)/6):GREEN,edge=mix(k0,'#F2FFF4',.55);
if(arc>.01)for(const q of fold>.05?[1,0]:[0]){const n=Math.min(q?26:50,Math.ceil(W/(q?10:6)));for(let i=0;i<n;i++){const u=i/n,[x,y]=at(q,u),[x2]=at(q,(i+1)/n),l=light(q,u),e=arc*(q?fold:1)*((1-fold)*.75+fold*l)*(1+.35*burst),h=(q?22:15+17*fold*(.55+.45*l))+burst*(q?5:12),t='m:curtain'+q,b=r2(y),h1=r2(h*.26),h2=r2(h*.32),h3=r2(h*.34);
lay('a',x,x2,b-2,2,edge,.85*e,t);if(burst>.02&&!q)lay('p',x,x2,b,2,'#FF8CC6',.8*burst*l,t);
lay('b',x,x2,b-2-h1,h1,k0,.62*e,t);lay('c',x,x2,b-2-h1-h2,h2,k0,.37*e,t);lay('d',x,x2,b-2-h1-h2-h3,h3,q?GREEN:top,(.17+(q?0:.2*burst))*e,t)}flush()}
if(soft>.01){const np=Math.max(2,Math.round(W/150)),n=Math.min(44,Math.ceil(W/6));for(let i=0;i<n;i++){const u=i/n,k=Math.floor(u*np),v=u*np-k,m=sn(v*Math.PI)**1.6*(.55+.4*sn(ph*(8+k%3)+k*2.3))*soft,y=36+(k*7)%9-6*sn(v*Math.PI)+3*sn(u*TAU*waves*2+ph*2),x=u*W,x2=(i+1)/n*W,g=k%3===1?'#9FEFC0':GREEN,h=8+10*sn(v*Math.PI);
lay('a',x,x2,y-2,4,g,.18*m,'m:patch');lay('b',x,x2,r2(y-2)-r2(h*.6),h*.6,g,.6*m,'m:patch');lay('c',x,x2,r2(y-2)-r2(h*.6)-r2(h*.7),h*.7,g,.36*m,'m:patch');lay('d',x,x2,r2(y-2)-r2(h*.6)-r2(h*.7)-r2(h*.6),h*.6,g,.16*m,'m:patch')}flush()}
if(rays>.01){const nr=Math.min(26,Math.round(W/13));for(let i=0;i<nr;i++){const dir=i%3?1:-1,u=c.md(i*.618+dir*p*(i%2?1:2),1),[x,y0]=at(0,u),lf=sn(u*Math.PI)**.5*(.45+.55*sn(p*TAU*(7+i%5)+i*2.1)),y=r2(y0),h=(20+(i*13)%17)*(1+.35*burst);if(lf<=.03)continue;const a=rays*lf*arc;R(r2(x),y-h*.45,2,h*.45,'#DFFFE8'+hex(.75*a),'m:rays');R(r2(x),y-h*.8,2,h*.35,'#7DF2AC'+hex(.5*a),'m:rays');R(r2(x),y-h*1.1,2,h*.3,(burst>.3?'#C07BE0':'#45E58C')+hex(.28*a),'m:rays')}}};
