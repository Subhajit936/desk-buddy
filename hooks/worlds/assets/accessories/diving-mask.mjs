// Diving mask and snorkel.
// The mask is drawn as blocks, the snorkel as a grid.
export const info={title:'Diving mask and snorkel',where:'Over his whole face, snorkel on his right',size:'50 x 24'};
export const grids={snorkel:{key:{"y": "#1E3A5C", "r": "#BFEFFF"},rows:[
  'rr',
  'yy',
  'yy',
  'yy',
  'yy',
  'yy',
  'yy',
  'yy']}};
export const draw=(c)=>{const{P,put,S,X,fy}=c;
P(8,20,32,14,'#CFF4FF66');for(const r of[[8,34,32,2],[8,18,32,2],[6,20,2,14],[40,20,2,14]])P(...r,'#1E3A5C');P(-2,26,8,3,'#1E3A5C');P(42,26,5,3,'#1E3A5C');P(12,30,6,2,'#FFFFFF');put(S.snorkel,X+44,fy-40,'b0',true);P(38,16,8,3,'#1E3A5C');};
