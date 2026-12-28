// Sets up one moment of one place, in parts: the sky, the land, what stands right
// behind the little Claude, what he wears, and the weather in front of him.
// Without a live `him` it is, block for block, the scene as it was approved.
import{T,H,LONG,mix,al,mul}from'./tools.mjs';import S from'./assets/grids.mjs';
import*as meadow from'./assets/places/meadow.mjs';import*as beach from'./assets/places/beach.mjs';import*as sea from'./assets/places/under-the-sea.mjs';import*as open from'./assets/places/open-sea.mjs';
import*as mountains from'./assets/places/mountains.mjs';import*as snowy from'./assets/places/snowy-mountains.mjs';import*as north from'./assets/places/north-pole.mjs';import*as south from'./assets/places/south-pole.mjs';import*as desert from'./assets/places/desert.mjs';
import*as morningLight from'./assets/sky/morning-light.mjs';import*as eveningSky from'./assets/sky/evening-sky.mjs';import*as nightSky from'./assets/sky/night-sky.mjs';
import*as sun from'./assets/sky/sun.mjs';import*as moon from'./assets/sky/moon.mjs';import*as stars from'./assets/sky/stars.mjs';import*as northernLights from'./assets/sky/northern-lights.mjs';
import*as stormGrey from'./assets/weather/storm-grey.mjs';import*as lightning from'./assets/weather/lightning.mjs';import*as rainClouds from'./assets/weather/rain-clouds.mjs';import*as rain from'./assets/weather/rain.mjs';import{wind}from'./assets/weather/wind.mjs';
import*as camel from'./assets/creatures/camel.mjs';
import*as backpack from'./assets/accessories/backpack.mjs';import*as bobbleHat from'./assets/accessories/bobble-hat.mjs';import*as breath from'./assets/accessories/breath.mjs';import*as captainCap from'./assets/accessories/captain-cap.mjs';
import*as headWrap from'./assets/accessories/head-wrap.mjs';import*as headWrapStorm from'./assets/accessories/head-wrap-storm.mjs';import*as headWrapTail from'./assets/accessories/head-wrap-tail.mjs';
import*as parka from'./assets/accessories/parka.mjs';import*as parkaBlizzard from'./assets/accessories/parka-blizzard.mjs';import*as penguinHat from'./assets/accessories/penguin-hat.mjs';import*as penguinHatBlizzard from'./assets/accessories/penguin-hat-blizzard.mjs';
import*as rangerHat from'./assets/accessories/ranger-hat.mjs';import*as scarf from'./assets/accessories/scarf.mjs';import*as skiGoggles from'./assets/accessories/ski-goggles.mjs';import*as snowOnTop from'./assets/accessories/snow-on-top.mjs';import*as sunglasses from'./assets/accessories/sunglasses.mjs';
import*as umbrella from'./assets/accessories/umbrella.mjs';import*as umbrellaInsideOut from'./assets/accessories/umbrella-inside-out.mjs';import*as walkingStick from'./assets/accessories/walking-stick.mjs';import*as yellowRainHat from'./assets/accessories/yellow-rain-hat.mjs';import*as divingMask from'./assets/accessories/diving-mask.mjs';
import*as boat from'./assets/props/boat.mjs';import*as boatLantern from'./assets/props/boat-lantern.mjs';import*as boatSpray from'./assets/props/boat-spray.mjs';import*as lampPost from'./assets/props/lamp-post.mjs';import*as waves from'./assets/props/waves.mjs';
export{T,H,LONG};export const PLACES={meadow,beach,sea,open,mountains,snowy,north,south,desert};
export const NIGHT='#141B4D';
const sn=Math.sin,TAU=Math.PI*2,cyc=(t,n=1,p=0)=>sn(t/T*TAU*n+p),md=(a,b)=>((a%b)+b)%b;

// px(x, top, width, height, colour, tag). look: {place, time, wx}. t in seconds.
export const stage=(px,W,look,t,x0)=>{
const tl=md(t,LONG);t=md(t,T);const{time='day',wx='clear'}=look,name=look.place,place=PLACES[name];
const R=(x,y,w,h,k,tag='s')=>px(x,y,w,h,k,tag);
const isN=time==='night',isE=time==='evening',isM=time==='morning',storm=wx==='storm',wet=wx==='rain'||storm,cold=!!place.cold,isSea=name==='sea',isOpen=name==='open';
const tone=c=>{const a=c.slice(7);let k=c.slice(0,7);if(isN)k=mul(k,[.52,.60,.82],[6,10,30]);else if(isE)k=mul(k,[.92,.76,.80],[16,2,14]);else if(isM)k=mix(k,'#FFD9A8',.16);if(storm)k=mix(k,'#33435E',name==='south'&&!isN?.06:.3);else if(wx==='rain')k=mix(k,'#54708C',.16);return k+a};
const put=(s,x,y,tag='s',raw=false,z=2)=>{x=Math.round(x);for(const[a,b,w,h,k]of s.rects)R(x+a*z,y+b*z,w*z,h*z,raw?k:tone(k),tag)};
const foot=(s,x,up=0,tag='s',raw)=>put(s,x,H-up-s.h*2,tag,raw);
const L=f=>Math.round(W*f/2)*2;
const c={W,H,R,L,put,foot,tone,mix,al,S,t,T,md,cyc,sn,TAU,time,wx,isN,isE,isM,wet,storm,cold,big:W>600,slow:tl/LONG,X:0,fy:H};
c.X=c.X0=Math.round(x0??W/2-24);c.X+=place.dx?.(c)??0;place.prep?.(c);
// Where he is and what he does while he waits here, exactly as drawn.
const X=c.X+(place.shiver?.(c)??0),bob=isOpen?(storm?6*cyc(t,4,.5):2*cyc(t,2,.5)):0,hu=(t/T-(storm?.3:isSea?.1:.62))/(isSea?.5:.09);
const hop=hu>0&&hu<1?sn(hu*Math.PI)*(isSea?10:12)*(isOpen||cold&&wx!=='rain'?0:1):0,raise=isSea?2+1.5*cyc(t,2):isOpen?17+bob:0,y=isSea&&wx==='rain'?hop*.5:hop,both=isOpen&&storm;
const mood=()=>({x:X,y,look:'open',gaze:.8*Math.sign(cyc(t,1,.6)),vx:0,stride:0,crouch:0,armL:both?-1.6:storm&&hop?-1.8:isSea?-.6+.6*cyc(t,3):0,armR:both?-1.6:wet&&!isSea?-1:storm&&hop?-1.8:isSea?-.6-.6*cyc(t,3):(t/T>.75&&!isN?-1.5+.6*sn(t/T*TAU*12):0),lean:isSea&&storm?.5:0,...place.pose?.(c)});
const sky=()=>{if(isSea)return;if(isN)nightSky.draw(c);if(isE)eveningSky.draw(c);if(isM)morningLight.draw(c);if(storm&&!isN&&!cold)stormGrey.draw(c);
place.sky?.(c);if(isN&&!wet){stars.draw(c,place.stars??16);if(place.moon!==null)moon.draw(c,place.moon)}
if(!isN&&!wet)sun.draw(c,place.sun(c));if(storm&&!cold)lightning.draw(c)};
// How strong the northern lights are right now, for whatever they shine on.
const light=()=>{if(name!=='north'||c.glow!==undefined)return;const k={...c,R:()=>{},put:()=>{}};place.sky(k);c.glow=k.glow??0};
// `away`: he is busy, so nothing here may act as if he sat in his spot.
const land=(away,isClip)=>{c.alone=!isClip;light();const lamp=c.lamp;if(away&&lamp)c.lamp=[-999,-999];(place.scenery??place.back)(c);c.lamp=lamp};
const approved={x:c.X,fy:0,lamp:c.lamp};

// ---- everything that goes with him. h: {x, lift, raise, lean, drop, sx, sy, fit, isIdle, isAir, isSurf}
// fit runs from 0, anywhere and busy, to 1, in his spot and exactly as drawn.
// In a clip his clothes move as one stiff piece each, which is far less to describe.
const ids=new Map,idOf=s=>ids.get(s)??(ids.set(s,ids.size),ids.get(s));
const wearing=(h,built={lean:0,drop:0})=>{const m=1-h.fit,le=(h.lean-built.lean)*m,dr=(h.drop-built.drop)*m,sx=1+(h.sx-1)*m,sy=1+(h.sy-1)*m,X=h.x,fy=H-h.lift,cx=X+24;
const stiff=h.isStiff,sway=le*6;
const fix=(x,y,w,q,k,tag='b0')=>{if(m===0)return px(x,y,w,q,k,tag);if(stiff)return px(x+sway,y+dr,w,q,k,tag);const up=fy-y-q/2,b=Math.min(0,dr+(y+q-fy)*sy);px(cx+(x-cx)*sx+le*Math.max(0,up)*.2,fy+b-q*sy,w*sx,q*sy,k,tag)};
const hold=(s,x,y,tag='b0',raw=false,z=2)=>{if(stiff)tag='b0-'+idOf(s);else x=Math.round(x);if(m===0){for(const[a,b,w,q,k]of s.rects)px(x+a*z,y+b*z,w*z,q*z,raw?k:tone(k),tag);return}
const up=fy-y-s.h*z,dx=stiff?sway:Math.round(le*Math.max(0,up)*.2),dy=stiff?dr:dr-up*(sy-1);for(const[a,b,w,q,k]of s.rects)px(x+a*z+dx,y+b*z+dy,w*z,q*z,raw?k:tone(k),tag)};
return{...c,X,fy,isStiff:stiff,R:fix,put:hold,P:(x,y,a,b,k)=>fix(X+x,fy-y-b,a,b,k)}};
// His own pose for the desert pieces, which already know how to follow one.
const live=(h,k)=>h.isStiff?{...k,R:(x,y,w,q,q2,tag)=>{if(tag!=='b0'||q2.length===7)R(x+h.lean*6,y,w,q,q2,tag)},put,po:{lean:0,crouch:h.drop/4,y:h.lift}}:{...k,R,put,po:{lean:h.lean,crouch:h.drop/4,y:h.lift}};
const behind=h=>{if(name!=='desert')return;
if(desert.rides(c)&&!h.isStiff)camel.walk(c);
const d=live(h,wearing(h));if(isThere(h))desert.behindHim(d);else if(!storm)headWrapTail.draw(d,d.po)};
// Close enough to his spot to take up what he does there: the kite, the mug, the ride.
// The nearest water, which laps over the boat.
const near=()=>{waves.draw(c,3);if((isE||isN)&&!wet){const x=L(.24)+(isE?13:12);for(let i=0;i<5;i++){const w=20-i*2+4*cyc(t,2,i);R(x-w/2+2*cyc(t,1,i*1.5),59+i*4,w,1.5,(isE?'#FFD98A':'#FFF2C2')+['E0','C0','A0','80','60'][i],'m:glitter')}}waves.draw(c,'foam')};
const isThere=h=>h.fit>.6;
const wear=h=>{const k=wearing(h),here=isThere(h);
if(name==='meadow'){if(wet)umbrella.draw(k);if(isN&&!wet)lampPost.draw({...c,P:(x,y,a,b,q)=>px(approved.x+x,H-y-b,a,b,q,'s')});return}
if(name==='beach'){if(!wet&&time==='day')sunglasses.draw(k);if(wet)umbrella.draw(k);return}
if(name==='sea'){divingMask.draw(k);return}
if(name==='open'){const b={...c,X:h.x,fy:H-h.raise,R,put};
if(storm)yellowRainHat.draw(k);else if(!wet)captainCap.draw(k);
if(!h.isSurf){boat.draw(b,'mast');if(isN&&!wet)boatLantern.draw(b);boat.draw(b,'hull');if(storm)boatSpray.draw(b)}if(!h.isStiff)near();if(wet&&!storm)umbrella.draw(k);return}
if(name==='mountains'){if(here)return mountains.wear(k);backpack.draw(k);if(storm)umbrellaInsideOut.draw(k);else if(wet)umbrella.draw(k);else{rangerHat.draw(k);if(h.isIdle&&!h.isAir)walkingStick.draw(k)}return}
if(name==='snowy'){if(here)return snowy.wear(k);scarf.draw(k);bobbleHat.draw(k);if(time==='day'&&!wet)skiGoggles.draw(k);if(wet)snowOnTop.draw(k,[[18,43,10,3],[11,37,9,3],[28,37,8,3]]);breath.draw(k);return}
if(name==='north'){light();
const g=wind.gust(c),kb=storm?wearing(h,{lean:parkaBlizzard.lean(c),drop:(.5+.6*g)*4}):isN&&!wet&&here?wearing(h,{lean:0,drop:6.8}):k;kb.glow=h.isStiff?.45:c.glow;kb.lamp=lampAt(h);
if(here)return north.wear(kb);if(storm)parkaBlizzard.draw(kb);else{parka.draw({...kb,isN:false});breath.draw(k);if(wet)snowOnTop.draw(k,[[14,41,20,2],[18,43,12,2]])}return}
if(name==='south'){const g=wind.gust(c),slide=time==='day'&&!wet;
if(here)return south.wear(storm?wearing(h,{lean:.35+.5*g,drop:(.6+.6*g)*4}):wearing(h,{lean:0,drop:slide?6.6:0}));
if(storm){penguinHatBlizzard.draw(wearing(h,{lean:.35+.5*g,drop:(.6+.6*g)*4}));return}
penguinHat.draw(k,0);breath.draw(k);if(wet)snowOnTop.draw(k,[[14,41,20,2],[18,43,12,2]]);return}
const d=live(h,k);if(here){desert.wear(d);return}headWrap.draw(d,d.po);if(storm)headWrapStorm.draw(d,d.po)};
const lampAt=h=>storm&&isN&&isThere(h)?[h.x-7+4*sn(t/T*TAU*5),H-15]:null;
const weather=h=>{const k={...c,X:h.x,fy:H-h.lift,lamp:name==='north'?lampAt(h):c.lamp};
if(wx!=='clear'&&!isSea&&!place.ownClouds?.(c))rainClouds.draw(k);if(wet)place.over?.(k);if(wet&&!isSea&&!cold)rain.draw(k);place.front?.(k)};
// The boat alone, for passengers who come in their own clothes.
const carry=(h,part)=>{if(!isOpen)return;const b={...c,X:h.x,fy:H-h.raise,R,put};if(part==='mast'){boat.draw(b,'mast');return}if(isN&&!wet)boatLantern.draw(b);boat.draw(b,'hull');if(storm)boatSpray.draw(b)};
return{carry,sky,land,near:()=>{if(isOpen)near()},mood,behind,wear,weather,raise,isNight:isN,floor:isOpen?12:isSea?4:0,isRiding:name==='desert'&&desert.rides(c),mark:c.X0}};
