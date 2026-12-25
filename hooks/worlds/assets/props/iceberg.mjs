// Drifting iceberg.
export const info={title:'Drifting iceberg',where:'14% and 40% across, or 2% under 600 wide',size:'34 x 12'};
export const grids={berg:{key:{"z": "#7FA5CC", "m": "#AFC6E0", "s": "#DEE9F6"},rows:[
  '......sss........',
  '...sssssssm......',
  '..ssssssssmmm....',
  '.sssssssssmmmmmm.',
  'sssssssssmmmmmmmm',
  'zzzzzzzzzzzzzzzzz']}};
export const draw=(c)=>{const{W,H,put,S,t,cyc,big}=c;
for(const[u,i]of big?[[.14,0],[.4,1]]:[[.02,0]])put(S.berg,W*u+4*cyc(t,1,i),H-33+cyc(t,2,i),'m:berg');};
