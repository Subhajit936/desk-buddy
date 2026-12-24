// North Pole: what is drawn behind him (back), what he wears (wear), how he stands (pose), and what falls in front (over or front).
import{r2,hx2}from'../../tools.mjs';
import{wind}from'../weather/wind.mjs';
import*as northernLights from'../sky/northern-lights.mjs';
import*as sparkFox from'../sky/spark-fox.mjs';
import*as snowSky from'../weather/snow-sky.mjs';
import*as snow from'../weather/snow.mjs';
import*as blizzardNorthPole from'../weather/blizzard-north-pole.mjs';
import*as peaks from'../props/peaks.mjs';
import*as iceWater from'../props/ice-water.mjs';
import*as igloo from'../props/igloo.mjs';
import*as snowGround from'../props/snow-ground.mjs';
import*as iceCracks from'../props/ice-cracks.mjs';
import*as smallClouds from'../sky/small-clouds.mjs';
import*as parka from'../accessories/parka.mjs';
import*as parkaBlizzard from'../accessories/parka-blizzard.mjs';
import*as handLantern from'../accessories/hand-lantern.mjs';
import*as warmDrink from'../accessories/warm-drink.mjs';
import*as breath from'../accessories/breath.mjs';
import*as snowOnTop from'../accessories/snow-on-top.mjs';
export const info={title:'North Pole',where:'Whole strip',size:'full strip'};
export const cold=true,stars=26,moon=null,sun=c=>[c.L(.3),c.isE?40:c.isM?38:8];
export const prep=c=>{if(c.storm)blizzardNorthPole.prep(c)},ownClouds=c=>c.storm;
export const sky=c=>c.storm?blizzardNorthPole.sky(c):northernLights.draw(c);
export const back=c=>{const{W,H,R,put,foot,tone,mix,S,t,T,cyc,isN,isE,isM,wet,storm,X,big}=c;
if(storm)return blizzardNorthPole.back(c);snowSky.draw(c);
const far=big?[[.04,14,40],[.18,20,46],[.43,12,40],[.58,22,54],[.97,18,46]]:[[.05,16,34],[.52,14,32],[.98,18,34]];for(const[u,h,w]of far)peaks.draw(c,W*u,H-18,h,w,{c1:'#CADBEE',c2:'#9FB8D6'});
R(0,H-20,W,3,tone('#DCE8F5'));if(isN&&!wet)sparkFox.draw(c);iceWater.draw(c);
// everything on the ice picks up a little of the green above
const g0=isN&&!wet?Math.round(c.glow*8)/8:0,green=(s,x,up)=>{for(const[a,b,w,h,k]of s.rects)R(r2(x)+a*2,H-up-s.h*2+b*2,w*2,h*2,g0?mix(tone(k),'#5CF0A8',g0*(b<s.h*.45?.42:.22)):isE?mix(tone(k),k,.5):tone(k))};
igloo.draw(c,green);snowGround.draw(c,10);const gl=isN?c.glow:0;if(gl){R(0,H-10,W,2,'#B8FFD6'+hx2(gl*.8));R(0,H-8,W,8,'#45E58C'+hx2(gl*.3))}
iceCracks.draw(c);
const bx=big?W*.2:W>230?4:0;
if(isN||isE){green(S.bearSit,bx+8,4);if(isN&&!wet)green(S.cubSit,X+52,3);else if(W>230)green(S.cubSit,bx+34,4)}
else{const m=16*cyc(t,1),st=Math.floor(t/T*14)%2;if(wet)foot(st?S.bear1:S.bear2,bx+m*.3,4,'m:bear');else if(isM){foot(st?S.bear1:S.bear2,bx+m*.4,4,'m:bear');if(big)for(let i=0;i<2;i++)foot((st+i)%2?S.cub1:S.cub2,bx-34-i*32+m*.4,4,'m:cub')}
else{ // she fishes at a hole in the ice
foot(S.bearSit,bx+4,4);const x=bx+(W>230?28:26);R(x,H-6,20,4,'#2F5F96');R(x+2,H-6,16,2,'#4C86C0');const u=(t/T-.3)/.22;if(u>0&&u<1)put(S.fish2,x+2+u*6,H-8-Math.sin(u*Math.PI)*28,'m:fish',true);if(big)foot(st?S.cub1:S.cub2,bx+70+m,4,'m:cub')}}
if(!wet&&!isN&&!isE)smallClouds.draw(c,c.big?[[.05,9,'puff'],[.2,5,'cloud'],[.41,8,'puff'],[.6,4,'cloud'],[.76,12,'puff'],[.93,6,'puff']]:c.W>230?[[.03,8,'puff'],[.45,4,'cloud'],[.74,9,'puff']]:[[.42,4,'puff'],[.78,8,'puff']])};
const northBlizzardPose=c=>{const g=wind.gust(c),k=Math.PI*2*(g>.7?0:1);return{lean:parkaBlizzard.lean(c),crouch:.5+.6*g,armL:c.isN?.4:-1.5-.4*g,armR:c.isN?-1.8:-.2,look:g>.72?'shut':'open',gaze:-.45,vx:-34*(1-g),stride:c.t/c.T*Math.PI*9}};
export const pose=c=>c.storm?northBlizzardPose(c):c.wet?{armL:.5+.3*c.cyc(c.t,9),armR:.5-.3*c.cyc(c.t,9)}:c.isN?{crouch:1.7,armL:.9,armR:.9,gaze:0}:{armL:.4,armR:.4};
export const shiver=c=>c.storm||c.isN&&!c.wet?0:(Math.sin(c.t/c.T*Math.PI*2*40)>0?.5:-.5)*(Math.floor(c.t/c.T*4)%2||c.wet?1:0);
export const wear=c=>{if(c.storm){parkaBlizzard.draw(c);if(c.isN)handLantern.draw(c);return}
parka.draw(c);if(c.isE&&!c.wet)warmDrink.draw(c,'mug');else breath.draw(c);if(c.wet)snowOnTop.draw(c,[[14,41,20,2],[18,43,12,2]])};
export const over=c=>c.storm?blizzardNorthPole.over(c):snow.draw(c);
