// Sea turtle, two swimming frames.
export const info={title:'Sea turtle, two swimming frames',where:'56% across, only wider than 600',size:'26 x 14 and 26 x 12'};
export const grids={turtle:{key:{"f": "#8CC98A", "s": "#4E9A6B", "d": "#2F6F55", "l": "#A9DDA0", "k": "#20303A"},rows:[
  '....ssss.....',
  '..sslldssff..',
  '.sldsslsdffk.',
  'sssssssssfff.',
  '.f.ddddd.....',
  'ff....ff.....',
  'f......ff....']},
turtle2:{key:{"f": "#8CC98A", "s": "#4E9A6B", "d": "#2F6F55", "l": "#A9DDA0", "k": "#20303A"},rows:[
  'f.....ff.....',
  'ff.sssff.....',
  '.fsslldssff..',
  '.sldsslsdffk.',
  'sssssssssfff.',
  '...ddddd.....']}};
export const draw=(c)=>{const{W,put,S,t,cyc}=c;
const x=W*.56+18*cyc(t,1,2.4),y=14+4*cyc(t,1,.8);put(cyc(t,3)>0?S.turtle:S.turtle2,x,y,'m:turtle');};
