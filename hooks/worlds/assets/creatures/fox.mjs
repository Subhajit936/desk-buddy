// Fox: running right, running left, asleep.
import{warmed}from'../../tools.mjs';
export const info={title:'Fox: running right, running left, asleep',where:'Mornings at 61%. At night it walks in and sleeps right beside him, once per 40 seconds',size:'28 x 12 and 24 x 10'};
export const grids={fox:{key:{"d": "#6E3B2C", "r": "#C9573A", "w": "#F1ECE2", "e": "#2B2A33", "k": "#2B2A33"},rows:[
  '.........r.r..',
  'ww.......rrrr.',
  '.rrr.rrrrrerr.',
  '..rrrrrrrrwwwk',
  '...rrrrrrr....',
  '...d.d..d.d...']},
foxL:{key:{"d": "#6E3B2C", "r": "#C9573A", "w": "#F1ECE2", "e": "#2B2A33", "k": "#2B2A33"},rows:[
  '..r.r.........',
  '.rrrr.......ww',
  '.rerrrrr.rrr..',
  'kwwrrrrrrrr...',
  '...rrrrrrr....',
  '..d.d..d.d....']},
foxNap:{key:{"r": "#C9573A", "w": "#F1ECE2", "k": "#6E3B2C"},rows:[
  '.....rrrr...',
  'r.rrrrrrrrr.',
  'rrrrrrrrrrrr',
  'rkkrrrrrwwrr',
  '.wwwrrrwwwr.']}};
export const draw=(c)=>{const{W,H,put,S,t,cyc,isN,isM,slow,X,big}=c;
if(isN){const p=slow,near=X+50,far=W+6;const hop=-Math.abs(cyc(t,8))*2;if(p>.06&&p<.24)warmed(c,S.foxL,far+(near-far)*(p-.06)/.18,H-17+hop,'m:fox');else if(p>=.24&&p<.82)warmed(c,S.foxNap,near,H-14+(cyc(t,2)>0?0:1),'m:fox');else if(p>=.82&&p<.98)warmed(c,S.fox,near+(far-near)*(p-.82)/.16,H-17+hop,'m:fox')}
if(isM)put(S.fox,W*(big?.61:.67)+(big?24:8)*cyc(t,1),H-17-Math.abs(cyc(t,8))*2,'m:fox');};
