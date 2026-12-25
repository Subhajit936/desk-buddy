// Mountains: what is drawn behind him (back), what he wears (wear), how he stands (pose), and what falls in front (over or front).
import*as peaks from'../props/peaks.mjs';
import*as hills from'../props/hills.mjs';
import*as waterfall from'../props/waterfall.mjs';
import*as tent from'../props/tent.mjs';
import*as grassGround from'../props/grass-ground.mjs';
import*as grassTufts from'../props/grass-tufts.mjs';
import*as campfire from'../props/campfire.mjs';
import*as mist from'../props/mist.mjs';
import*as goat from'../creatures/goat.mjs';
import*as eagle from'../creatures/eagle.mjs';
import*as deer from'../creatures/deer.mjs';
import*as smallClouds from'../sky/small-clouds.mjs';
import*as backpack from'../accessories/backpack.mjs';
import*as rangerHat from'../accessories/ranger-hat.mjs';
import*as walkingStick from'../accessories/walking-stick.mjs';
import*as marshmallowStick from'../accessories/marshmallow-stick.mjs';
import*as umbrella from'../accessories/umbrella.mjs';
import*as umbrellaInsideOut from'../accessories/umbrella-inside-out.mjs';
export const info={title:'Mountains',where:'Whole strip',size:'full strip'};
export const moon=.12,sun=c=>{const[u,y]=(c.W<230?[[.26,20],[.14,8],[.23,18]]:[[.37,30],[.14,8],[.36,30]])[c.isE?2:c.isM?0:1];return[c.L(u),y]};
export const back=c=>{const{W,H,L,put,foot,S,t,T,md,cyc,isN,isE,isM,wet,storm,time,big}=c;
const B=H-8,far={c1:'#B8C6DE',c2:'#9AADCB',s1:'#EAF1FA',s2:'#C9D8EC',cap:.26},mid={c1:'#8FA3BE',c2:'#7389A8',s1:'#EAF1FA',s2:'#C3D3E8',cap:.2};
const F=big?[[.05,40,60],[.3,50,74],[.55,38,64],[.78,52,78],[.97,42,60]]:[[.12,42,54],[.62,50,66],[1,40,52]],M=big?[[.17,40,62],[.44,30,54],[.67,38,60],[.9,34,54]]:[[.36,30,42],[.85,36,48]];
for(const[u,h,w]of F)peaks.draw(c,W*u,B,h,w,far);if(isM&&!wet)mist.draw(c,Math.max(2,Math.round(W/200)),.05,12,2,46,4,.8,5,'#FFFFFFB0');
for(const[u,h,w]of M)peaks.draw(c,W*u,B,h,w,mid);if(time==='day'&&!wet)goat.draw(c);
if(isM&&!wet)mist.draw(c,Math.max(2,Math.round(W/170)),.4,-14,1,60,4,.55,4,'#FFFFFF9C');
hills.draw(c,[[.12,.7,18,'#8FC77F'],[.85,.8,20,'#7DBB74']]);if(wet)waterfall.draw(c);
const P=storm?S.pineB:S.pine,Q=S.pineS;if(big){for(const[u,s]of[[.02,P],[.065,Q],[.25,Q],[.6,Q],[.9,P],[.955,Q]])foot(s,L(u),6)}else{foot(P,W-38,6);if(W>230)foot(Q,W-62,6)}
tent.draw(c);if(big)foot(S.sign,L(.36),4);
grassGround.draw(c,'#64A85B','#86C672');grassTufts.draw(c,.62);if(big)foot(S.rock,L(.52),2);
if(!wet&&!isN&&!isE){smallClouds.draw(c,c.big?[[.05,9,'puff'],[.2,5,'cloud'],[.41,8,'puff'],[.6,4,'cloud'],[.76,12,'puff'],[.93,6,'puff']]:c.W>230?[[.03,8,'puff'],[.45,4,'cloud'],[.74,9,'puff']]:[[.42,4,'puff'],[.78,8,'puff']]);if(time==='day')eagle.draw(c);else for(let i=0;i<3;i++)put(cyc(t,5,i)>0?S.gull:S.gull2,W*.5+i*16+md(t/T,1)*30-15,14+i%2*7,'m:birds')}
if(isN&&!wet)deer.draw(c);if((isE||isN)&&!wet)campfire.draw(c)};
export const pose=c=>(c.isE||c.isN)&&!c.wet?{armR:-.5,gaze:.8}:c.storm?{armL:-1.2,armR:-1.2}:c.wet?{}:{armR:-.5+.4*c.cyc(c.t,3)};
export const wear=c=>{backpack.draw(c);if(c.storm)umbrellaInsideOut.draw(c);else if(c.wet)umbrella.draw(c);else{rangerHat.draw(c);if(c.isE||c.isN)marshmallowStick.draw(c);else walkingStick.draw(c)}};
