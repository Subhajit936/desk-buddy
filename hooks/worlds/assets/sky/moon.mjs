// The moon.
export const info={title:'The moon',where:'8 px from the top. Each place file says where. The North Pole has none',size:'24 x 24'};
export const grids={moon:{key:{"e": "#DCC98F", "m": "#FFF2C2"},rows:[
  '...mmmme....',
  '..mmmmmmme..',
  '.mmmmmmmmme.',
  'mmmmmmeemme.',
  'mmmmmmeemmee',
  'mmmmmmmmmmee',
  'mmmemmmmmmee',
  'emmmmmmmmmee',
  '.mmmmmmmmee.',
  '.emmmmmmeee.',
  '..eeeeeeee..',
  '....eeee....']}};
export const draw=(c,at)=>{const{L,put,S}=c;
put(S.moon,L(at),8,'s',true);};
