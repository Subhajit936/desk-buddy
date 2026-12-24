// Snowy mountains: what is drawn behind him (back), what he wears (wear), how he stands (pose), and what falls in front (over or front).
import*as snowSky from'../weather/snow-sky.mjs';
import*as snow from'../weather/snow.mjs';
import*as blizzardSnowyMountains from'../weather/blizzard-snowy-mountains.mjs';
import*as peaks from'../props/peaks.mjs';
import*as mist from'../props/mist.mjs';
import*as cableCar from'../props/cable-car.mjs';
import*as cabin from'../props/cabin.mjs';
import*as snowGround from'../props/snow-ground.mjs';
import*as fox from'../creatures/fox.mjs';
import*as smallClouds from'../sky/small-clouds.mjs';
import*as scarf from'../accessories/scarf.mjs';
import*as bobbleHat from'../accessories/bobble-hat.mjs';
import*as skiGoggles from'../accessories/ski-goggles.mjs';
import*as warmDrink from'../accessories/warm-drink.mjs';
import*as breath from'../accessories/breath.mjs';
import*as snowOnTop from'../accessories/snow-on-top.mjs';
export const info={title:'Snowy mountains',where:'Whole strip',size:'full strip'};
export const cold=true,moon=.42,sun=c=>{const[u,y]=(c.W<230?[[.31,18],[.32,4],[.29,10]]:[[.42,30],[.3,6],[.42,28]])[c.isE?2:c.isM?0:1];return[c.L(u),y]};
export const back=c=>{const{W,H,L,foot,S,isN,isE,isM,wet,storm,time,X,big}=c;
snowSky.draw(c);const B=H-10,a={c1:'#C6D7EB',c2:'#9DB5D3',s1:'#E6EFF9',s2:'#B4C8E1',cap:.55},b={c1:'#B3C7E0',c2:'#86A1C4',s1:'#DFEAF6',s2:'#A6BDDA',cap:.5};
const F=big?[[.02,44,64],[.2,60,76],[.36,42,56],[.55,56,72],[.74,44,60],[.92,62,80]]:[[.2,60,58],[.6,44,46],[.93,56,56]],M=big?[[.11,36,50],[.29,30,46],[.65,38,54],[.83,32,46]]:[[.42,30,38],[.76,32,40]];
for(const[u,h,w]of F)peaks.draw(c,W*u,B,h,w,a);if(isM&&!wet)mist.draw(c,Math.max(2,Math.round(W/200)),.1,12,2,42,5,.75,5,'#FFE6CDB0');
for(const[u,h,w]of M)peaks.draw(c,W*u,B,h,w,b);if(time==='day'&&!wet&&W>230)cableCar.draw(c);
const P=storm?S.spineB:S.spine,Q=S.spineS;if(big)for(const[u,s]of[[.01,P],[.05,Q],[.22,P],[.6,Q],[.94,P]])foot(s,L(u),8);else{foot(P,W-40,8);if(W>230)foot(Q,W-64,8)}
cabin.draw(c);snowGround.draw(c,10);if(big)foot(S.snowman,L(.34),4);else if(W>230&&wet)foot(S.snowman,W-92>X+54?W-92:W-88,3);
if(!wet)fox.draw(c);if(!wet&&!isN&&!isE)smallClouds.draw(c,c.big?[[.05,9,'puff'],[.2,5,'cloud'],[.41,8,'puff'],[.6,4,'cloud'],[.76,12,'puff'],[.93,6,'puff']]:c.W>230?[[.03,8,'puff'],[.45,4,'cloud'],[.74,9,'puff']]:[[.42,4,'puff'],[.78,8,'puff']])};
export const pose=c=>c.storm?{lean:.55,armL:-.4,armR:-.9}:c.wet?{armL:-1.7+.3*c.cyc(c.t,3),armR:-1.7-.3*c.cyc(c.t,3)}:c.time==='day'?{}:{armL:c.isM?0:.3,armR:.3};
export const wear=c=>{scarf.draw(c);bobbleHat.draw(c);if(c.time==='day'&&!c.wet)skiGoggles.draw(c);
if(c.wet){snowOnTop.draw(c,[[18,43,10,3],[11,37,9,3],[28,37,8,3]]);if(!c.storm)c.P(21,17,6,3,'#7A2F3A')} // mouth open, catching flakes
if((c.isE||c.isN)&&!c.wet)warmDrink.draw(c,'mug2');else breath.draw(c)};
export const over=c=>c.storm?blizzardSnowyMountains.draw(c):snow.draw(c);
