// Falling rain, slanting in a storm.
export const info={title:'Falling rain, slanting in a storm',where:'Full strip, at most 30 drops. None fall on him',size:'2 x 6, or 2 x 12 in a storm'};
export const draw=(c)=>{const{W,R,t,T,md,isN,storm,X,fy}=c;
const n=Math.min(30,Math.round(W/(storm?10:13)));for(let i=0;i<n;i++){const k=storm?15:11,u=md(t/T*k+(i*.618)%1,1),y=10+u*70,x=md(i*W/n+(i*7)%9-(storm?u*26:0),W);const ux=x-X;if(ux>-8&&ux<56&&y>fy-54)continue;R(x,y,2,storm?8:6,isN?'#8FB8F0':'#5B9BDD','b');if(storm)R(x-1,y+8,1.5,4,isN?'#8FB8F0':'#5B9BDD','tail')}};
