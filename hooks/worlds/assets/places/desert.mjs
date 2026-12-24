// Desert: what is drawn behind him (back), what he wears (wear), how he stands (pose), and what falls in front (over).
// Same shape as the other place files: add it to PLACES in scene.mjs and it works.
import{TAU,gust,lean,onHim,rideLeft,rideX,sn,starFall}from'../../desert-tools.mjs';
import*as dustSky from'../sky/dust-sky.mjs';
import*as desertRainSky from'../sky/desert-rain-sky.mjs';
import*as desertEveningSky from'../sky/desert-evening-sky.mjs';
import*as starRiver from'../sky/star-river.mjs';
import*as desertShootingStars from'../sky/desert-shooting-stars.mjs';
import*as heatShimmer from'../sky/heat-shimmer.mjs';
import*as dustClouds from'../weather/dust-clouds.mjs';
import*as sheetLightning from'../weather/sheet-lightning.mjs';
import*as rainbow from'../weather/rainbow.mjs';
import*as rainVeils from'../weather/rain-veils.mjs';
import*as desertRain from'../weather/desert-rain.mjs';
import*as sandStreaks from'../weather/sand-streaks.mjs';
import*as dunes from'../props/dunes.mjs';
import*as balloons from'../props/balloons.mjs';
import*as sandGround from'../props/sand-ground.mjs';
import*as oasisMirage from'../props/oasis-mirage.mjs';
import*as desertTent from'../props/desert-tent.mjs';
import*as pricklyPear from'../props/prickly-pear.mjs';
import*as tumbleweed from'../props/tumbleweed.mjs';
import*as desertFlowers from'../props/desert-flowers.mjs';
import*as desertPuddles from'../props/desert-puddles.mjs';
import*as clayPots from'../props/clay-pots.mjs';
import*as caravan from'../creatures/caravan.mjs';
import*as camel from'../creatures/camel.mjs';
import*as fennec from'../creatures/fennec.mjs';
import*as jerboa from'../creatures/jerboa.mjs';
import*as toad from'../creatures/toad.mjs';
import*as kestrel from'../creatures/kestrel.mjs';
import*as kite from'../accessories/kite.mjs';
import*as headWrap from'../accessories/head-wrap.mjs';
import*as headWrapTail from'../accessories/head-wrap-tail.mjs';
import*as headWrapStorm from'../accessories/head-wrap-storm.mjs';
import*as desertBlanket from'../accessories/desert-blanket.mjs';
import*as telescope from'../accessories/telescope.mjs';
import*as palmLeaf from'../accessories/palm-leaf.mjs';
export const info={title:'Desert',where:'Whole strip',size:'full strip'};
// It draws its own sky, rain and storm in its own colours, so cold keeps the shared umbrella and grey storm sky out, as at the poles.
export const cold=true,stars=0,moon=null;
// the shared sun; in the evening it hides below the strip, because the desert draws its own big one
export const sun=c=>c.W<230?[c.L(c.isE||c.isM?.3:.76),c.isE?200:c.isM?34:6]:[c.L(c.isE?.27:c.isM?.36:.2),c.isE?200:c.isM?34:6];
export const ownClouds=()=>true;
export const rides=c=>c.time==='day'&&!c.wet;
export const dx=c=>rides(c)?Math.round((c.big?90:c.W>230?34:22)*rideX(c)):0;
export const prep=c=>{if(c.storm){const g=gust(c);c.X+=Math.round(4*g-3*(1-g))}};
export const sky=c=>{const{R,W,isN,isE,isM,wet,storm}=c;
if(storm){dustSky.draw(c);dustClouds.draw(c);return}
if(wet){desertRainSky.draw(c);if(isN)sheetLightning.draw(c);else rainbow.draw(c);rainVeils.draw(c);return}
if(isE)desertEveningSky.draw(c);if(isM)R(0,30,W,14,'#FFC1C033');if(isN){starRiver.draw(c);desertShootingStars.draw(c)}};
// the background alone, without anything he wears or holds
export const scenery=c=>{const{isN,isE,isM,wet,storm,time}=c,clear=!wet;
if(!storm&&(!isE||wet))dunes.far(c);
if(isE&&clear)caravan.draw(c);if(time==='day'&&clear)heatShimmer.draw(c);
dunes.near(c);if(isM&&clear)balloons.draw(c);sandGround.draw(c);if(rides(c))oasisMirage.draw(c);
desertTent.draw(c);pricklyPear.draw(c);
if(storm){camel.nap(c);if(isN)fennec.nap(c);tumbleweed.draw(c)}else if(!rides(c))camel.sit(c);else if(!c.alone)camel.walk(c);
if(isM&&clear)jerboa.draw(c);
if(wet&&!storm){if(!isN)desertFlowers.draw(c);desertPuddles.draw(c);if(isN){toad.draw(c);clayPots.draw(c)}}
if(isN&&clear)fennec.draw(c);if(rides(c))kestrel.draw(c)};
// what belongs to him but goes behind him: the kite and the loose end of the wrap
export const behindHim=c=>{const{isE,wet,storm}=c;if(isE&&!wet)kite.draw(c);
if(!storm){ // the loose end of the wrap goes behind him, so it needs to know when he hops
const p=c.po??pose(c),hu=(c.t/c.T-.62)/.09,hop=wet&&hu>0&&hu<1?sn(hu*Math.PI)*12:0;headWrapTail.draw(c,{...p,y:p.y??hop},rides(c)&&rideLeft(c))}};
export const back=c=>{scenery(c);behindHim(c)};
export const pose=c=>{const{t,T,isE,isN,wet,storm,cyc,slow}=c;
if(storm)return{lean:lean(c),crouch:.6+.5*gust(c),armL:-1.5-.4*gust(c),armR:-.3,look:gust(c)>.72?'shut':'open',gaze:-.5};
if(wet)return isN?{armL:.2,armR:-2.1,gaze:-.4,crouch:.2}:{look:'happy',armL:-1.9+.5*cyc(t,5),armR:-1.9-.5*cyc(t,5),gaze:0,lean:.25*cyc(t,5)>.12?.2:.25*cyc(t,5)<-.12?-.2:0};
if(rides(c)){const go=Math.min(1,Math.abs(Math.cos(slow*2*TAU))*1.6),m=oasisMirage.strength(c),mx=c.L(c.W>600?.36:.2)+24;return{y:26+go*Math.abs(sn(t/T*TAU*4)),crouch:1.7,armL:m>.5&&c.X>mx?-1.2:.2,armR:m>.5&&c.X<=mx?-1.2:.2,gaze:m>.3?(c.X>mx?-.9:.9):rideLeft(c)?-.8:.8}}
if(isE)return{armL:.1,armR:-1.7+.35*cyc(t,5),gaze:.9};
if(isN){const q=starFall(c),up=q>-.1&&q<1.3;return up?{look:'happy',armL:-1.2,armR:-.6,gaze:0}:{armR:-1.3,armL:.3,gaze:.9,crouch:.25}}
return{armR:-1.7+.5*cyc(t,6),armL:cyc(t,1)>.4?-1.5:.1,gaze:.6*Math.sign(cyc(t,1,.4))}};
export const wear=c=>{const{isN,isE,wet,storm}=c,po=c.po??pose(c);headWrap.draw(c,po);if(storm){headWrapStorm.draw(c,po);return}
if(rides(c))camel.saddle(c,po);if(isE&&!wet)kite.handle(c,po);if(isN&&!wet){desertBlanket.draw(c,po);telescope.draw(c)}
if(wet&&isN)palmLeaf.draw(c,po);if(wet&&!isN){const{P}=onHim(c,po);P(20,13,8,5,'#7A2F3A');P(22,13,4,3,'#F27E9A')}}; // mouth open to catch the rain
export const over=c=>c.storm?sandStreaks.draw(c):desertRain.draw(c);
