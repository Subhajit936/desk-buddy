// Rain puddles with rings.
export const info={title:"Rain puddles with rings",where:"32, 62 and 88% across, or 20 and 80% when narrower",size:"32 x 3 each"};
export const draw=(c)=>{const{W,H,R,isN,t,T,md,big}=c;
for(const u of big?[.32,.62,.88]:[.2,.8]){R(W*u-15,H-5,32,3,isN?'#7FA2EE':'#8CC4EA');const v=md(t/T*4+u*3,1);R(W*u-1-v*11,H-4,4+v*22,1,isN?'#D3E0FF':'#F2FBFF','m:ring')}
};
