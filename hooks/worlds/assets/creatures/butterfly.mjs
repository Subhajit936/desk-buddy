// Violet butterfly, two wing frames.
export const info={title:'Violet butterfly, two wing frames',where:'56% across, 38 px from the top',size:'10 x 6'};
export const grids={fly:{key:{"p": "#9B7BE0", "k": "#4A3A63"},rows:[
  'pp.pp',
  'ppkpp',
  '.pkp.']},
fly2:{key:{"p": "#9B7BE0", "k": "#4A3A63"},rows:[
  '.p.p.',
  '.pkp.',
  '.pkp.']}};
export const draw=(c)=>{const{W,put,S,t,cyc,sn}=c;
put(sn(t*9)>0?S.fly:S.fly2,W*.56+14*cyc(t),38+6*cyc(t,2),'m:butterfly');};
