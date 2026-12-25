// Under the sea: what is drawn behind him (back), what he wears (wear), how he stands (pose), and what falls in front (over or front).
import*as waterBands from'../props/water-bands.mjs';
import*as waterShine from'../props/water-shine.mjs';
import*as lightShafts from'../props/light-shafts.mjs';
import*as seabed from'../props/seabed.mjs';
import*as shipwreck from'../props/shipwreck.mjs';
import*as seaweed from'../props/seaweed.mjs';
import*as bubbles from'../props/bubbles.mjs';
import*as turtle from'../creatures/turtle.mjs';
import*as jellyfish from'../creatures/jellyfish.mjs';
import*as plankton from'../creatures/plankton.mjs';
import*as lightning from'../weather/lightning.mjs';
import*as stormCurrent from'../weather/storm-current.mjs';
import*as rainOnTheSea from'../weather/rain-on-the-sea.mjs';
import*as divingMask from'../accessories/diving-mask.mjs';
export const info={title:'Under the sea',where:'Whole strip',size:'full strip'};
export const back=c=>{const{W,R,L,put,foot,S,t,cyc,isN,isE,wet,storm,time,wx,big}=c;
waterBands.draw(c);
if(isE&&!wet){ // the setting sun, seen through the surface
const x=L(.3);for(const[a,b,w,h,k]of[[-22,8,44,10,'#FFD98A55'],[-16,8,32,14,'#FFD98A77'],[-12,8,24,8,'#FFC24A'],[-9,16,18,4,'#FFC24A'],[-5,20,10,2,'#FFC24A'],[-8,8,16,7,'#FFE08A']])R(x+a,b,w,h,k);for(let i=0;i<5;i++){const w=16-i*2.4+3*cyc(t,2,i);R(x-w/2+2*cyc(t,1,i*1.4),25+i*8,w,2,'#FFD98A'+['C0','A0','80','60','40'][i],'m:glitter')}}
waterShine.draw(c);lightShafts.draw(c);if(storm)lightning.draw(c,true);
seabed.draw(c);if(W>230)foot(S.rock,L(.3),4);foot(S.coral,W-34,4);if(W>230)foot(S.fan,L(.1),4);if(big){foot(S.coral,L(.42),4);foot(S.fan,L(.7),4);shipwreck.draw(c)}
seaweed.draw(c,W*.24,4,'#3FAE7B',1);seaweed.draw(c,W-46,5,'#58C48A',2);if(W>230)seaweed.draw(c,W*.27+2,3,'#58C48A',3);
if(storm)stormCurrent.draw(c,'streaks');
else if(isN){jellyfish.draw(c);plankton.draw(c)}
else{const dy=wx==='rain'?18:0;put(S.fish,W*.63+16*cyc(t),22+dy+3*cyc(t,2),'m:fish1');put(S.fish2,W*.2+12*cyc(t,1,2),34+dy/2+2*cyc(t,2,1),'m:fish2');if(big){put(S.fish2,W*.83+14*cyc(t,1,4),30+dy/2+3*cyc(t,2,3),'m:fish3');if(time==='day'&&!wet)turtle.draw(c);put(S.fish,W*.35+13*cyc(t,1,3),44+2*cyc(t,2,2),'m:fish4');for(let i=0;i<3;i++)put(S.fish2,W*.73+i*15+10*cyc(t,1,5),50+(i%2)*7+2*cyc(t,2,i),'m:school')}}};
export const wear=c=>divingMask.draw(c);
export const front=c=>{if(c.storm)stormCurrent.draw(c,'surface');if(c.wx==='rain')rainOnTheSea.draw(c);bubbles.draw(c)};
