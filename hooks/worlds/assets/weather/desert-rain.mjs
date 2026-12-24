// The few drops that do land.
export const info={title:"The few drops that do land",where:"Full strip, one per 22 px by day and per 16 px at night, at most 26",size:"2 x 5 and 2 x 7"};
export const draw=(c)=>{const{W,H,R,isN,t,T,md,X,fy}=c;
const n=Math.min(26,Math.round(W/(isN?16:22)));for(let i=0;i<n;i++){const k=8+i%3,u=md(t/T*k+(i*.618)%1,1),x=md(i*W/n+(i*7)%9,W),y=12+u*62;if(isN&&x>X-8&&x<X+56&&y>fy-56)continue;R(x,y,2,isN?7:5,isN?'#9DB8FF':'#5B9BDD','b');if(u>.93)R(x-3,H-8,8,1.5,isN?'#D3E0FF':'#CFEBFA','b')}
};
