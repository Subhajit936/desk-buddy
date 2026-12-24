// Optional. Drops every block that later, solid blocks cover completely. What you see stays the same, with fewer blocks to draw.
// list: [[x, top, width, height, colour], ...] back to front, him included. W: strip width. Returns the shorter list.
export const skipHidden=(list,W,H=80)=>{const full=new Uint8Array(W*H),keep=[];
for(let i=list.length-1;i>=0;i--){const[x,y,w,h,c]=list[i],x0=Math.max(0,Math.floor(x)),x1=Math.min(W,Math.ceil(x+w)),y0=Math.max(0,Math.floor(y)),y1=Math.min(H,Math.ceil(y+h));let seen=false;
for(let j=y0;j<y1&&!seen;j++)for(let k=x0;k<x1;k++)if(!full[j*W+k]){seen=true;break}
if(!seen)continue;keep.push(list[i]);
if(c.length===7||c.slice(7).toUpperCase()==='FF')for(let j=Math.max(0,Math.ceil(y));j<Math.min(H,Math.floor(y+h));j++)for(let k=Math.max(0,Math.ceil(x));k<Math.min(W,Math.floor(x+w));k++)full[j*W+k]=1}
return keep.reverse()};
