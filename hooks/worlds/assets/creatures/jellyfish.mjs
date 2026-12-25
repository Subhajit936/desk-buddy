// Glowing jellyfish.
export const info={title:'Glowing jellyfish',where:'64% across, a second at 20% when wider than 600',size:'16 x 8'};
export const grids={jelly:{key:{"j": "#D9A6FFCC", "w": "#FFFFFF"},rows:[
  '..jjjj..',
  '.jjjjjj.',
  'jjwjjwjj',
  'jjjjjjjj']}};
export const draw=(c)=>{const{W,R,put,S,t,cyc,wx,big}=c;
const rn=wx==='rain';for(const[jx,jy,p]of big?[[.64,22,0],[.2,30,2.4]]:[[.64,22,0]]){const x=W*jx,y=jy+(rn?18:0)+5*cyc(t,1,p);R(x-6,y-1,28,10,'#D9A6FF1C','m:jelly');R(x-2,y-5,20,18,'#D9A6FF1C','m:jelly');put(S.jelly,x,y,'m:jelly',true);for(let i=0;i<4;i++)R(x+2+i*4,y+8,1.5,8+3*cyc(t,2,i+p),'#E7C6FFB0','m:jelly')}};
