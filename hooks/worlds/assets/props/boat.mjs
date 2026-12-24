// His boat: hull, sail, bare mast in bad weather.
export const info={title:'His boat: hull, sail, bare mast in bad weather',where:'Under him, always',size:'72 x 16 and 24 x 28'};
export const grids={hull:{key:{"d": "#7A4B36", "h": "#A5694A", "b": "#CB9468", "w": "#F6E7CC"},rows:[
  'b..................................b',
  'bb................................bb',
  'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  '.hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh.',
  '.wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.',
  '..hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh..',
  '...dddddddddddddddddddddddddddddd...',
  '....dddddddddddddddddddddddddddd....']},
sail:{key:{"m": "#8A6248", "c": "#FFF3DC", "r": "#E5547C"},rows:[
  'm...........',
  'mr..........',
  'mrr.........',
  'mcrr........',
  'mccrr.......',
  'mcccrr......',
  'mccccrr.....',
  'mcccccrr....',
  'mccccccrr...',
  'mcccccccrr..',
  'mccccccccrr.',
  'mrrrrrrrrrrr',
  'm...........',
  'm...........']}};
export const draw=(c,part)=>{const{R,put,tone,S,t,cyc,wet,storm,X,fy}=c;
if(part==='mast'){if(!wet){put(S.sail,X+54,fy-44,'b0');R(X+54,fy-16,2,8,tone('#8A6248'),'b0')}else{R(X+54,fy-34,2,28,tone('#8A6248'),'b0')}}
if(part==='hull'){const tip=storm?Math.round(3*cyc(t,4,2)):Math.round(cyc(t,2,2));[tip,0,-tip].forEach((dip,seg)=>S.hull.rects.forEach(([a,b,w,h,col])=>{const l=Math.max(a,seg*12),r=Math.min(a+w,seg*12+12);if(r>l)R(X-12+l*2,fy-12+b*2+dip,(r-l)*2,h*2,tone(col),'hull')}))}};
