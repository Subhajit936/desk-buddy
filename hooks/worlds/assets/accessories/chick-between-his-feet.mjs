// The smallest penguin, kept warm between his feet.
export const info={title:'The smallest penguin, kept warm between his feet',where:'Between his feet',size:'10 x 14'};
export const draw=(c)=>{const{H,put,S,t,cyc,X}=c;
const y=H-14-(cyc(t,3)>.4?1:0);put(S.chickW,X+19,y,'b0');};
