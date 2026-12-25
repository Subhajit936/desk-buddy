// Desert evening: hot violet, pink, orange and gold, with a big low sun.
import{disc,fill}from'../../desert-tools.mjs';
export const info={title:"Desert evening: hot violet, pink, orange and gold, with a big low sun",where:"Full strip. The sun is 27% across, or 30% under 230 wide",size:"full strip, sun 44 wide with haze rings to 68"};
export const draw=(c)=>{const{W,L}=c,narrow=W<=230;
fill(c,['#6A58AE','#D7668E','#FF985E','#FFCB66']);const x=L(narrow?.3:.27)+13;for(const[r,k]of[[34,'#FFD98A30'],[28,'#FFD98A48']])disc(c,x,42,r,k);disc(c,x,42,22,'#FF7F4E');disc(c,x,42,20,'#FFA652');disc(c,x-2,40,15,'#FFC765')
};
