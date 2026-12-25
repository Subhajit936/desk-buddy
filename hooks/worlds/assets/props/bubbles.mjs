// Bubbles, four of them from his snorkel.
export const info={title:'Bubbles, four of them from his snorkel',where:'By his snorkel and scattered',size:'2 to 4 px each'};
export const draw=(c)=>{const{W,R,t,T,md,sn,wx,X,fy}=c;
for(let i=0;i<9;i++){const u=md(t/T*(i<4?3:2)+i*.27,1),z=2+i%3;const x=i<4?X+46+3*sn(u*9+i):md(i*97,W)+3*sn(u*7);if(i>=4&&x>X-6&&x<X+52)continue;if((i<4?fy-44:70)-u*((i<4?fy-54:60))<(wx==='rain'?31:9))continue;R(x,(i<4?fy-44:70)-u*((i<4?fy-54:60)),z,z,'#F2FDFFC8','b')}};
