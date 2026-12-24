// Pale grey sky, so white snow shows on a white app.
export const info={title:'Pale grey sky, so white snow shows on a white app',where:'Full strip, by day and in the morning, snow and blizzard only',size:'full strip'};
export const draw=(c)=>{const{W,R,al,wx,isN,isE,storm}=c;
if(isN||isE||wx==='clear')return;const q=storm?[['#8096B4',.62],['#9BB0CB',.6],['#B9CADF',.6]]:[['#9FB4CF',.5],['#B7C8DD',.45],['#CFDBEA',.4]];q.forEach(([k,a],i)=>R(0,[0,26,50][i],W,[26,24,30][i],al(k,a)))};
