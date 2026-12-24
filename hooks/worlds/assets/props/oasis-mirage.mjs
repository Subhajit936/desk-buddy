// The oasis that is not there: a pool in the sand with palms at its edge.
import{TAU,hh,r2,sn,ss}from'../../desert-tools.mjs';
export const info={title:"The oasis that is not there: a pool in the sand with palms at its edge",where:"On the ground, 36% across, or 20 to 24% when narrower. Comes twice in 40 seconds",size:"108 x 39, 66 wide under 230"};
// how solid it is, 0 to 1. He sees it, turns the camel towards it, and it goes before he arrives.
export const strength=c=>ss(c.slow%.5,.02,.08)*(1-ss(c.slow%.5,.27,.36));
export const draw=(c)=>{const{W,H,R,L,t,T,cyc,big}=c,narrow=W<=230;
const mg=strength(c);if(mg<=.02)return;
const w=narrow?66:100,x=r2(L(big?.36:narrow?.2:.24)-w/2),a=q=>hh(q*mg),wob=j=>Math.round(sn(t/T*TAU*3+j*.9)*3*(1-mg));
const row=(y,h,f,col,q=1,j=y)=>{const z=r2(w*(1-f)/2);R(x+z+wob(j),H-y,w-z*2,h,col+a(q),'m:mirage')};
row(20,4,.74,'#F7D48C');row(18,2,.9,'#F7D48C');row(16,2,1.02,'#D9A55C');row(14,6,1.08,'#D9A55C');row(8,3,1,'#D9A55C');row(5,1,.86,'#D9A55C');
row(16,2,.8,'#5DB0DC');row(14,2,.94,'#6BBCE3');row(12,2,1,'#7CC8EA');row(10,2,.98,'#8CD2EF');row(8,2,.88,'#7CC8EA');row(6,1,.7,'#5DB0DC');
const ps=[[.24,18],[.5,22],[.74,16]];for(const[u,h]of ps){const px=r2(x+w*u),o=wob(9),top=H-17-h;for(let j=0;j<h/4;j++)R(px+wob(j)+(j>2?1:0),H-17-(j+1)*4,3,4,(j%2?'#9A7250':'#B08860')+a(1),'m:mirage');R(px-4+wob(0),H-18,11,2,'#5DAA5F'+a(1),'m:mirage');R(px-2+wob(0),H-20,3,2,'#5DAA5F'+a(1),'m:mirage');
for(const[dx,dy,ww,k]of[[-8,0,6,0],[-6,-2,8,1],[1,-2,9,1],[5,0,6,0],[-9,2,3,0],[9,2,3,0],[-2,-4,7,1]])R(px+dx+o,top+dy,ww,2,(k?'#4EA874':'#37875C')+a(1),'m:mirage');
for(let j=0;j<3;j++)R(px+wob(j+3),H-13+j*2,3,1.5,'#3E8FA8'+a(.6),'m:mirage')}
R(x+w*.3+3*cyc(t,2),H-10.5,w*.16,1.5,'#E9F8FF'+a(.9),'m:mirage');R(x+w*.58-3*cyc(t,2),H-8.5,w*.12,1.5,'#E9F8FF'+a(.9),'m:mirage')
};
