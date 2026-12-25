// South Pole: what is drawn behind him (back), what he wears (wear), how he stands (pose), and what falls in front (over or front).
import{wind}from'../weather/wind.mjs';
import*as southernCross from'../sky/southern-cross.mjs';
import*as shootingStar from'../sky/shooting-star.mjs';
import*as snowSky from'../weather/snow-sky.mjs';
import*as snow from'../weather/snow.mjs';
import*as blizzardSouthPole from'../weather/blizzard-south-pole.mjs';
import*as southSea from'../props/south-sea.mjs';
import*as iceberg from'../props/iceberg.mjs';
import*as iceShelf from'../props/ice-shelf.mjs';
import*as redHut from'../props/red-hut.mjs';
import*as snowGround from'../props/snow-ground.mjs';
import*as flags from'../props/flags.mjs';
import*as smallClouds from'../sky/small-clouds.mjs';
import*as penguinHat from'../accessories/penguin-hat.mjs';
import*as penguinHatBlizzard from'../accessories/penguin-hat-blizzard.mjs';
import*as chickBetweenHisFeet from'../accessories/chick-between-his-feet.mjs';
import*as breath from'../accessories/breath.mjs';
import*as snowOnTop from'../accessories/snow-on-top.mjs';
export const info={title:'South Pole',where:'Whole strip',size:'full strip'};
export const cold=true,stars=22,moon=.07,sun=c=>[c.L(c.isM?.26:c.isE?.3:.24),c.isE?34:c.isM?38:8];
export const prep=c=>{if(c.storm)blizzardSouthPole.prep(c)},ownClouds=c=>c.storm;
export const sky=c=>{if(c.storm)return blizzardSouthPole.sky(c);if(c.isN&&!c.wet){southernCross.draw(c);shootingStar.draw(c)}};
export const back=c=>{const{W,H,put,foot,S,t,T,md,cyc,isN,isE,isM,wet,storm,slow,X,big}=c;
if(!storm)snowSky.draw(c);southSea.draw(c);iceberg.draw(c);iceShelf.draw(c);redHut.draw(c);snowGround.draw(c,10);if(!storm)flags.draw(c);
const pg=(x,i,up=0)=>{const s=Math.floor(t/T*12+i)%2;put(up&&cyc(t,4,i)>.2?S.penUp:s?S.pen1:S.pen2,x+(s?0:1),H-6-20-(up?Math.max(0,cyc(t,4,i))*3:0),'m:pen'+i)};
if(storm)blizzardSouthPole.under(c);
else if(isE){const n=big?7:3;for(let i=0;i<n;i++)pg(md(W*.02+i*(big?26:24)+t/T*(big?60:30),big?W*.6:200)-(big?0:10),i)}
else if(isN){foot(S.chick,X+56,4,'m:chick');const up=Math.abs(slow*2%1-.47)<.06;[[X-22,0],[X+70,1]].concat(big?[[W*.24,2],[W*.24+13,3],[W*.24+27,4],[W*.66,5]]:[]).forEach(([x,i])=>put(up?S.penUp:S.pen1,x,H-26-(up?2*Math.abs(cyc(t,6,i)):0),'m:pen'+i))}
else if(wet){[[X-26,0],[X+60,1]].concat(big?[[W*.28,2],[W*.31,3],[W*.66,4]]:[]).forEach(([x,i])=>pg(x,i,1));if(big)foot(S.chick,W*.34,4)}
else if(isM){(big?[.24,.262,.283,.66,.685]:[.02]).forEach((u,i)=>pg(W*u,i));if(big)foot(S.chick,W*.305,4);else pg(W*.72,3)}
else{if(big){pg(W*.27,1);pg(W*.295,2,1);pg(W*.67,3,1)}for(let i=0;i<2;i++){const ph=t/T*Math.PI*2-(big?.75:1.1)*(i+1),x=c.X0+12+(big?60:34)*Math.sin(ph);put(Math.cos(ph)>0?S.slide:S.slideL,x,H-6-9+i*2,'m:pslide'+i)}if(!big)pg(W*.72,3,1)}
if(!wet&&!isN&&!isE)smallClouds.draw(c,c.big?[[.05,9,'puff'],[.2,5,'cloud'],[.41,8,'puff'],[.6,4,'cloud'],[.76,12,'puff'],[.93,6,'puff']]:c.W>230?[[.03,8,'puff'],[.45,4,'cloud'],[.74,9,'puff']]:[[.42,4,'puff'],[.78,8,'puff']])};
const blizzardPose=c=>{const g=wind.gust(c);return{lean:.35+.5*g,crouch:.6+.6*g,armL:.5,armR:-1.9,look:g>.74?'shut':'open',gaze:.4}};
export const pose=c=>c.storm?blizzardPose(c):c.wet?{armL:-1.6+.4*c.cyc(c.t,4),armR:-1.6-.4*c.cyc(c.t,4)}:c.time==='day'?{crouch:1.75,armL:-.2,armR:-1.1,look:'happy',gaze:.8}:{};
export const dx=c=>c.time==='day'&&!c.wet?Math.round((c.big?60:34)*c.cyc(c.t,1)):0; // he slides on his belly by day
export const wear=c=>{if(c.storm){penguinHatBlizzard.draw(c);chickBetweenHisFeet.draw(c);return}const{P,t,T,wet}=c,slide=c.time==='day'&&!wet,drop=slide?6.6:0;penguinHat.draw(c,drop);
if(slide){for(let i=0;i<6;i++){const u=c.md(t/T*6+i/6,1),d=Math.cos(t/T*Math.PI*2)>0?-1:1;P((d<0?2:44)+d*u*20,1+Math.sin(u*Math.PI)*9,3,3,i%2?'#FFFFFF':'#A9C3E2')}}else breath.draw(c);
if(wet)snowOnTop.draw(c,[[14,41,20,2],[18,43,12,2]])};
export const over=c=>c.storm?blizzardSouthPole.over(c):snow.draw(c);
