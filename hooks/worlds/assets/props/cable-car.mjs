// Red cable car and its wire.
export const info={title:'Red cable car and its wire',where:'Crosses the whole width, 20 px from the top. Not at 200',size:'18 x 14'};
export const grids={gondola:{key:{"q": "#A33A4C", "r": "#E0566A", "n": "#BFE4F2", "k": "#4A4A5E"},rows:[
  '...kk....',
  '...kk....',
  '.rrrrrrr.',
  'rnnnrnnnr',
  'rnnnrnnnr',
  'rrrrrrrrr',
  '.qqqqqqq.']}};
export const draw=(c)=>{const{W,R,put,tone,S,t,T,md}=c;
R(0,20,W,1.5,tone('#6C7D94'));const gx=md(t/T,1)*(W+40)-20;R(gx+7,19,4,3,'#4A4A5E','m:lift');put(S.gondola,gx,21,'m:lift');};
