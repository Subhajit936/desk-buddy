// Open sea: what is drawn behind him (back), what he wears (wear), how he stands (pose), and what falls in front (over or front).
import*as waves from'../props/waves.mjs';
import*as lighthouse from'../props/lighthouse.mjs';
import*as boat from'../props/boat.mjs';
import*as boatLantern from'../props/boat-lantern.mjs';
import*as boatSpray from'../props/boat-spray.mjs';
import*as mist from'../props/mist.mjs';
import*as dolphin from'../creatures/dolphin.mjs';
import*as smallClouds from'../sky/small-clouds.mjs';
import*as captainCap from'../accessories/captain-cap.mjs';
import*as yellowRainHat from'../accessories/yellow-rain-hat.mjs';
import*as umbrella from'../accessories/umbrella.mjs';
export const info={title:'Open sea',where:'Whole strip',size:'full strip'};
export const moon=.24,sun=c=>[c.L(.24),c.isE?38:c.isM?40:8];
export const back=c=>{const{W,L,put,S,t,cyc,isN,isE,isM,wet,time,wx,big}=c;
if(W>230)lighthouse.draw(c);if(big&&!wet)put(S.far,L(.1)+10*cyc(t),44,'m:far');
if(wx==='clear'&&!isN&&!isE)smallClouds.draw(c,big?[[.12,8,'cloud'],[.38,18,'puff'],[.62,6,'cloud'],[.74,22,'puff'],[.94,8,'puff']]:[[.06,6,'cloud']]);
if(isM&&!wet){const n=Math.max(2,Math.round(W/190));mist.draw(c,n,.2,10,2,46,5,.13*n,3,'#FFFFFF90')}
if(!wet&&!isN)for(let i=0;i<2;i++)put(cyc(t,4,i)>0?S.gull:S.gull2,W*(.32+i*.35)+9*cyc(t,1,i*2),16+i*8+2*cyc(t,2),'m:gull'+i);
waves.draw(c,1);if(time==='day'&&!wet&&W>230)dolphin.draw(c);waves.draw(c,2)};
// the boat, the last wave and the foam go in front of him
export const wear=c=>{const{R,L,t,cyc,isN,isE,wet,storm}=c;
if(storm)yellowRainHat.draw(c);else if(!wet)captainCap.draw(c);
boat.draw(c,'mast');if(isN&&!wet)boatLantern.draw(c);boat.draw(c,'hull');if(storm)boatSpray.draw(c);waves.draw(c,3);
if((isE||isN)&&!wet){const x=L(.24)+(isE?13:12);for(let i=0;i<5;i++){const w=20-i*2+4*cyc(t,2,i);R(x-w/2+2*cyc(t,1,i*1.5),59+i*4,w,1.5,(isE?'#FFD98A':'#FFF2C2')+['E0','C0','A0','80','60'][i],'m:glitter')}}
waves.draw(c,'foam');if(wet&&!storm)umbrella.draw(c)};
