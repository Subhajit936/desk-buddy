// Rain seen from under the water: drops, splashes, clouds.
export const info={title:'Rain seen from under the water: drops, splashes, clouds',where:'The top 28 px, above the lowered surface',size:'drops 2 x 6'};
export const draw=(c)=>{const{W,R,put,S,t,T,md,cyc,isN}=c;
const k=Math.max(2,Math.min(9,Math.round(W/84)));for(let i=0;i<k;i++)put(S.dark,(i+.5)*W/k-17+5*cyc(t,1,i*1.3),-3+(i%2)*3,'m:clouds');
const n=Math.min(30,Math.round(W/14));for(let i=0;i<n;i++){const x=md(i*W/n+(i*7)%9,W),u=md(t/T*9+(i*.618)%1,1);
if(u<.5)R(x,9+u*34,2,6,isN?'#8FB8F0':'#5B9BDD','b');
else{const v=(u-.5)*2;R(x-2-v*5,26,3,2,'#F4FCFF','b');R(x+1+v*5,26,3,2,'#F4FCFF','b');if(i%3===0)R(x,30+v*12,2,2,'#F2FDFFB0','b')}}};
