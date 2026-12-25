// Small white clouds, two sizes.
export const info={title:'Small white clouds, two sizes',where:'Drifting near the top. Each place file has their spots',size:'28 x 10 and 18 x 8'};
export const grids={cloud:{key:{"s": "#A9C3D8", "w": "#D3E4F0"},rows:[
  '.....www......',
  '...wwwwwww....',
  '.wwwwwwwwwwww.',
  'wwwwwwwwwwwwww',
  '.ssssssssssss.']},
puff:{key:{"s": "#A9C3D8", "w": "#D3E4F0"},rows:[
  '...www...',
  '.wwwwwww.',
  'wwwwwwwww',
  '.sssssss.']}};
export const draw=(c,list)=>{const{W,put,S,t,cyc}=c;
list.forEach(([u,y,k],i)=>put(S[k],W*u+7*cyc(t,1,i*1.7),y,'m:cloud'+i));};
