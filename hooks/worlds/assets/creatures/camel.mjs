// The camel: sitting, walking, and folded down in a sandstorm.
// walk: he rides it, and saddle draws his legs over the rug. The legs of the camel are blocks, not letters.
import{TAU,fits,flip,foot,hh,onHim,pal,put,rideLeft,shade,sn}from'../../desert-tools.mjs';
export const info={title:"The camel: sitting, walking, and folded down in a sandstorm",where:"Sitting 20% across in the morning, 83% in the evening and at night, 24% in rain, or the left edge when narrower. By day he rides it. In a sandstorm it lies beside him, on the windy side",size:"76 x 32 sitting, 76 x 50 walking, 76 x 22 lying"};
export const grids={camel:{key:{"d": "#8A5B3A", "b": "#B7824F", "l": "#D8A96F", "k": "#33262A", "r": "#C8385A", "t": "#1FA39A", "y": "#FFC24A", "o": "#33262A"},rows:[
  '............................d.........',
  '............................bbbb......',
  '...........................bbbobbb....',
  '...........................bbbbbbbk...',
  '...........................rrbbbbll...',
  '...........................brr.dd.....',
  '...........................bbd........',
  '...........bbbb............bbd........',
  '..........bbbbbb..........bbbd........',
  '.........bbbbbbbb.........bbbd........',
  '......bbbrrrrrrrrbbb......bbbd........',
  '....bbbbbryyyyyyrbbbbb...bbbbd........',
  '...bbbbbbrrrrrrrrbbbbbbbbbbbd.........',
  '..dbbbbbbrttttttrbbbbbbbbbbbd.........',
  '.ddbbbbbbrrrrrrrrbbbbbbbbbbd..........',
  '.d.bbbbbbryyyyyyrbbbbbbbbbd...........',
  '.d.bbbbbbrrrrrrrrbbbbbbbdd............',
  '.d..dddddy.y.y.y.ddddddd..............']},
camelSit:{key:{"d": "#8A5B3A", "b": "#B7824F", "l": "#D8A96F", "k": "#33262A", "r": "#C8385A", "t": "#1FA39A", "y": "#FFC24A", "o": "#33262A"},rows:[
  '...........................bbbb.......',
  '..........................bbbobbb.....',
  '..........................bbbbbbbk....',
  '..........................rrbbbbll....',
  '..........................bbr.dd......',
  '..........bbbb............bbd.........',
  '.........bbbbbb...........bbd.........',
  '........bbbbbbbb.........bbbd.........',
  '......bbrrrrrrrrbb.......bbbd.........',
  '....bbbbryyyyyyrbbbbb...bbbbd.........',
  '...bbbbbrrrrrrrrbbbbbbbbbbbd..........',
  '..bbbbbbrttttttrbbbbbbbbbbd...........',
  '.dbbbbbbrrrrrrrrbbbbbbbbbbd...........',
  '.dbbbbbbryyyyyyrbbbbbbbbbd............',
  '.ddbbbbby.y.y.y.bbbbddddbbbb..........',
  '..lddbbbbbbddddddddbbbbbbddd..........']},
camelNap:{key:{"d": "#8A5B3A", "b": "#B7824F", "l": "#D8A96F", "k": "#33262A", "r": "#C8385A", "t": "#1FA39A", "y": "#FFC24A", "o": "#33262A"},rows:[
  '.........bbbb.........................',
  '........bbbbbb........................',
  '......brrrrrrrrb......................',
  '....bbbryyyyyyrbbb....................',
  '...bbbbrrrrrrrrbbbbb..................',
  '..bbbbbrttttttrbbbbbbb................',
  '.dbbbbbrrrrrrrrbbbbbbbbb.....bb.......',
  '.dbbbbbryyyyyyrbbbbbbbbbbbbbbbbbbb....',
  '.dbbbbby.y.y.y.bbbbbbbbbbbbrbbkkbbbb..',
  '.ldbbbbbbbbbbbddbbbbbbbbbbbrbbbbbbbbk.',
  '...ddbbbbbdddddbbbbbddddddddddddddll..']}};
const D=fits(grids);
D.camelL=flip(grids.camel);D.camelSitL=flip(grids.camelSit);
const camelLegs=(c,x,left,go)=>{const k=shade(c),ph=c.t/c.T*TAU*4,cell=q=>left?x+(37-q)*2-2:x+q*2;[[6,0,1],[21,2.1,1],[9,Math.PI,0],[24,2.1+Math.PI,0]].sort((a,b)=>b[2]-a[2]).forEach(([q,p,far])=>{const s=go*sn(ph+p)*3*(left?-1:1),up=go*Math.max(0,Math.cos(ph+p))*2,X=cell(q);c.R(X+s*.4,c.H-20,4,9,k(far?'#8A5B3A':'#B7824F'),'m:camel');c.R(X+s,c.H-12-up,3,9,k(far?'#8A5B3A':'#A8744A'),'m:camel');c.R(X+s-1,c.H-5-up,5,3,k('#5E3E2C'),'m:camel')})};
export const walk=(c)=>{const{H,t,T,slow,X}=c;
const l=rideLeft(c),x=l?X-26:X-2,go=Math.min(1,Math.abs(Math.cos(slow*2*TAU))*1.6),b=go*Math.abs(sn(t/T*TAU*4))*1;camelLegs(c,x,l,go);put(c,l?D.camelL:D.camel,x,H-14-36-b+0,'m:camel')
};
export const sit=(c)=>{const{W,H,R,L,isN,isE,wet,t,cyc,big}=c,narrow=W<=230,st=shade(c);
if(!wet&&!isE&&!isN){const x=big?L(.2):narrow?-26:4;foot(c,D.camelSit,x,4);if(cyc(t,3)>.5)R(x+58,H-4-28,4,2,st('#B7824F'))} // chewing, half asleep
else if(big){const l=!wet;foot(c,l?D.camelSitL:D.camelSit,L(l?.83:.24),4,'m:camel')}else if(wet&&!narrow)foot(c,D.camelSit,2,4,'m:camel')
};
export const nap=(c)=>{const{W,H,R,isN,t,T,md,cyc}=c,narrow=W<=230,k=pal(c),st=shade(c);
const x=c.X0-70+(narrow?0:-2);foot(c,D.camelNap,x,2+(cyc(t,2)>.3?.5:0),'m:camel',{tone:k=>isN?c.mix(st(k),k,.65):c.mix(k,'#6A3F28',.28)});
for(const[a,b,w]of[[-10,0,24],[-7,2,17],[-4,4,12],[-1,6,7]])R(x+a,H-6-b,w,2,b>2?k[5]:k[4]);R(x+18,H-25,8,1.5,k[4]);
for(let i=0;i<4;i++){const u=md(t/T*7+i/4,1);R(x+26+u*32,H-25+u*10,7-u*4,1.5,(isN?'#D9A98A':'#FFF0C8')+hh((1-u)*.8),'m:plume')}
};
export const saddle=(c,po)=>{const{}=c;
const{P}=onHim(c,po);for(const x of[13,29]){P(x,-6,5,8,'#D97757');P(x,-8,6,3,'#7A3F2C')}P(10,1,28,3,'#C8385A');
};
