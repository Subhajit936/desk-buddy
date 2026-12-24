// Blue backpack with a rolled mat and a strap.
export const info={title:'Blue backpack with a rolled mat and a strap',where:'On his left side. It sits 3 px lower in rain and storm',size:'12 x 16'};
export const grids={pack:{key:{"b": "#3E6FB5", "c": "#6FA0E0", "y": "#FFD257", "o": "#D99A1E"},rows:[
  'yyyyyy',
  'oooooo',
  '.bbbbb',
  'bbbbbb',
  'bbccbb',
  'bbccbb',
  'bbbbbb',
  '.bbbbb']}};
export const draw=(c)=>{const{P,put,S,wet,X,fy}=c;
put(S.pack,wet?X-3:X-5,wet?fy-27:fy-30,'b0',true);P(8,14,3,14,'#2E5794');};
