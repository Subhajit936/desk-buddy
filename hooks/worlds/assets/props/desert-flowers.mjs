// Flowers that open after the rain, on the ground and on the dunes.
import{r2,shade,ss}from'../../desert-tools.mjs';
import{spots}from'./dunes.mjs';
export const info={title:"Flowers that open after the rain, on the ground and on the dunes",where:"One per 15 px on the ground, not under him. They open one after another over 8 seconds",size:"8 x 8 heads, stems 3 to 15 tall"};
const flower=(c,x,y,k,open,tall=0)=>{const g=shade(c);if(open<.15)return;const h=Math.round(2+open*(3+tall));c.R(x+2,y-h,2,h,g('#3F9A5A'),'m:bloom');if(open<.55){c.R(x+1,y-h-2,4,3,g(k),'m:bloom');return}c.R(x-1,y-h-3,8,3,g(k),'m:bloom');c.R(x+1,y-h-5,4,7,g(k),'m:bloom');c.R(x+2,y-h-3,2,3,g('#FFE58A'),'m:bloom')};
export const draw=(c)=>{const{W,H,R,t,slow,cyc,X}=c,B=H-8;
const n=Math.round(W/15),cs=['#F0568C','#FFC24A','#B07BE8','#FFF3E6','#FF8A5C'];for(let i=0;i<n;i++){const x=Math.round(W*(i+.5)/n+(i*11)%17-8);if(x>X-2&&x<X+48)continue;const o=ss(slow,.02+(i*.618%1)*.12,.08+(i*.618%1)*.12)*(1-ss(slow,.94,1))*(.92+.08*cyc(t,2,i));flower(c,x,H-3-(i%3)*2,cs[(i*3+(i>>2))%5],i%4===1?Math.min(.5,o):o,[1,0,7,3,10,2][i%6])}
spots(c).forEach(([u,h,l],q)=>{for(let i=0;i<7;i++){const f=.35+i*.09,x=r2(W*u-l*.5*f+(i*23)%30-8),y=r2(B-h+h*f);R(x,y,4,2,['#F0568C','#6DBB6E','#B07BE8','#FFC24A'][(i+q)%4])}})
};
