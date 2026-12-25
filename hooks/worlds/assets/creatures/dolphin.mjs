// Leaping dolphin.
export const info={title:'Leaping dolphin',where:'62% across, or 4% between 230 and 600 wide',size:'28 x 12'};
export const grids={dolphin:{key:{"l": "#DCEAF4", "s": "#6E93B8", "k": "#22304A"},rows:[
  '.....ss.......',
  '...sssssss....',
  '.sssssssssss..',
  'sssllllssskss.',
  's....lllllsss.',
  'ss.........s..']}};
export const draw=(c)=>{const{W,put,S,t,T,sn,big}=c;
const u=(t/T-.12)/.3;if(u>0&&u<1)put(S.dolphin,W*(big?.62:.04)+u*46,60-sn(u*Math.PI)*24,'m:dolphin');};
