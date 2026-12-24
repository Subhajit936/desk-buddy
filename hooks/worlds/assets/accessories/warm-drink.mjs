// Mug with steam, blue or red.
export const info={title:'Mug with steam, blue or red',where:'Held in front of him',size:'12 x 10'};
export const grids={mug:{key:{"q": "#B83E4E", "r": "#E0566A", "w": "#F6E7CC"},rows:[
  'wwwww.',
  'rrrrrr',
  'rrrr.r',
  'rrrrrr',
  'qqqq..']},
mug2:{key:{"q": "#2C3A5E", "r": "#4C94E8", "w": "#F6E7CC"},rows:[
  'wwwww.',
  'rrrrrr',
  'rrrr.r',
  'rrrrrr',
  'qqqq..']}};
export const draw=(c,which)=>{const{P,put,S,t,T,md,isN,X,fy}=c;
put(S[which],X+18,fy-13,'b0',true);for(let i=0;i<2;i++){const u=md(t/T*4+i/2,1);P(22+i*4+Math.sin(u*6)*2,14+u*12,2,3,(which==='mug2'&&isN?'#DCE6FF':'#FFFFFF')+Math.round((1-u)*180).toString(16).padStart(2,'0'))}};
