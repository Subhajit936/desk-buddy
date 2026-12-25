// Cottage, window lit in the evening and at night.
export const info={title:'Cottage, window lit in the evening and at night',where:'27% across, or the left edge under 230 wide. On the hill',size:'26 x 20'};
export const grids={cottage:{key:{"q": "#8E3F56", "r": "#B5566B", "h": "#7A6A78", "v": "#D9C3A5", "w": "#F2DFC2", "o": "#7B5B46", "n": "#8FC3DE"},rows:[
  '..........h..',
  '...rrrrrr.h..',
  '..rrrrrrrrh..',
  '.rrrrrrrrrr..',
  '.qqqqqqqqqqq.',
  '..wwwwwwwww..',
  '..wwnnwwoow..',
  '..wwnnwwoow..',
  '..wwwwwwoov..',
  '..vvvvvvoov..']}};
export const draw=(c)=>{const{W,H,R,L,foot,S,isN,isE}=c;
const x=L(W<230?.02:.27);foot(S.cottage,x,12);
if(isE||isN){R(x+7,H-12-9,6,6,'#FFE27A66');R(x+8,H-12-8,4,4,'#FFE27A')}};
