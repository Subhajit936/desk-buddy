// Deer that visits the campfire: standing and grazing.
import{warmed}from'../../tools.mjs';
export const info={title:'Deer that visits the campfire: standing and grazing',where:'Comes from the right edge to the fire, once per 40 seconds',size:'20 x 24 and 22 x 20'};
export const grids={deer:{key:{"d": "#B08560", "k": "#6B4E3E", "w": "#F1E4CF", "e": "#2B2A33"},rows:[
  'k.k.......',
  '.k.k......',
  '.kkk......',
  'eddd......',
  '.ddd......',
  '..ddd.....',
  '..dddddddw',
  '...dddddd.',
  '...ddwwdd.',
  '...d.d.d.d',
  '...d.d.d.d',
  '...k.k.k.k']},
deer2:{key:{"d": "#B08560", "k": "#6B4E3E", "w": "#F1E4CF", "e": "#2B2A33"},rows:[
  '...........',
  '...........',
  '...........',
  '...........',
  '...ddddddw.',
  '..ddddddd..',
  '.dddwwddd..',
  'kdd.d..d.d.',
  'edd.d..d.d.',
  '.d..k..k.k.']}};
export const draw=(c)=>{const{W,H,S,t,T,slow,X,big}=c;
const p=slow,far=W+4,near=Math.min(X+(big?128:92),W-24),u=p<.12?0:p<.3?(p-.12)/.18:p<.74?1:p<.92?1-(p-.74)/.18:0;if(u>0){const x=far+(near-far)*u,walk=u<1,eat=!walk&&(p*9%1)>.55;const s=eat?S.deer2:S.deer;warmed(c,s,x,H-3-s.h*2-(walk&&Math.floor(t/T*16)%2?1:0),'m:deer',.35+.3*u)}};
