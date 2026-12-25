// Meadow: what is drawn behind him (back), what he wears (wear), how he stands (pose), and what falls in front (over or front).
import*as hills from'../props/hills.mjs';
import*as cottage from'../props/cottage.mjs';
import*as grassGround from'../props/grass-ground.mjs';
import*as grassTufts from'../props/grass-tufts.mjs';
import*as flowers from'../props/flowers.mjs';
import*as puddles from'../props/puddles.mjs';
import*as lampPost from'../props/lamp-post.mjs';
import*as butterfly from'../creatures/butterfly.mjs';
import*as fireflies from'../creatures/fireflies.mjs';
import*as umbrella from'../accessories/umbrella.mjs';
export const info={title:'Meadow',where:'Whole strip',size:'full strip'};
export const moon=.13,sun=c=>c.isE?[c.L(.2),46]:c.isM?[c.L(c.big?.2:.1),40]:[c.L(.16),8];
export const back=c=>{const{W,L,put,foot,S,t,cyc,isN,isE,wet,wx,big}=c;
hills.draw(c,[[.2,.8,20,'#B4DFA0'],[.86,.9,24,'#9BD28C']]);cottage.draw(c);
foot(S.tree,W-54,4);if(big)foot(S.tree,L(.07),4);
grassGround.draw(c,'#6CB85A','#8BCF72');grassTufts.draw(c,.42);flowers.draw(c);
if(wx==='clear'&&!isN){put(S.cloud,L(.42)+6*cyc(t),10,'m:cloud1');if(big)put(S.cloud,L(.72)-6*cyc(t),18,'m:cloud2');
if(!isE){(big?[[.05,10,'puff'],[.27,20,'puff'],[.58,8,'puff'],[.86,8,'cloud']]:W>230?[[.62,6,'puff']]:[]).forEach(([u,y,k],i)=>put(S[k],W*u+7*cyc(t,1,i*1.7+1),y,'m:cloudx'+i));butterfly.draw(c)}}
if(isN&&!wet)fireflies.draw(c);if(wet)puddles.draw(c)};
export const wear=c=>{if(c.wet)umbrella.draw(c);if(c.isN&&!c.wet)lampPost.draw(c)};
