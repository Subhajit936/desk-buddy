// Beach: what is drawn behind him (back), what he wears (wear), how he stands (pose), and what falls in front (over or front).
import*as seaAndSand from'../props/sea-and-sand.mjs';
import*as parasol from'../props/parasol.mjs';
import*as beachLantern from'../props/beach-lantern.mjs';
import*as smallClouds from'../sky/small-clouds.mjs';
import*as sunglasses from'../accessories/sunglasses.mjs';
import*as umbrella from'../accessories/umbrella.mjs';
export const info={title:'Beach',where:'Whole strip',size:'full strip'};
export const moon=.31,sun=c=>[c.L(.3),c.isE?46:c.isM?40:8];
export const back=c=>{const{W,L,put,foot,S,t,cyc,isN,isM,wet,storm,time,wx,big}=c;
seaAndSand.draw(c);foot(storm?S.palmWind:S.palm,W-72+(storm?2*Math.sign(cyc(t,6)):0),10);
if(W>230){parasol.draw(c);if(!wet)foot(S.castle,L(.6),3);foot(S.star,L(.27),1)}
if(big){foot(storm?S.palmWind:S.palm,L(.05),8);foot(S.star,L(.42),1)}
if(wx==='clear'&&(isM||time==='day'))smallClouds.draw(c,big?[[.17,8,'cloud'],[.4,20,'puff'],[.61,6,'cloud'],[.76,22,'puff'],[.86,8,'puff']]:[[.06,6,'cloud'],[.62,8,'puff']]);
if(!wet&&!isN)for(let i=0;i<2;i++)put(cyc(t,4,i)>0?S.gull:S.gull2,W*(.42+i*.1)+8*cyc(t,1,i),12+i*8+2*cyc(t,2),'m:gull'+i);
if(isN&&!wet)beachLantern.draw(c)};
export const wear=c=>{if(!c.wet&&c.time==='day')sunglasses.draw(c);if(c.wet)umbrella.draw(c)};
