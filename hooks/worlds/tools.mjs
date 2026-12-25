// Small helpers every piece shares.
export const T=Math.PI*6/2.8,H=80,LONG=T*6; // one loop is 6.73 seconds; slow stories, such as the northern lights, take LONG, 40.4 seconds
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
export const hx2=v=>Math.max(0,Math.min(255,Math.round(v*255))).toString(16).padStart(2,'0');
export const mix=(a,b,m)=>{const p=hx(a),q=hx(b);return'#'+p.map((v,i)=>Math.round(v+(q[i]-v)*m).toString(16).padStart(2,'0')).join('')+a.slice(7)};
export const mul=(c,m,a)=>'#'+hx(c).map((v,i)=>Math.min(255,Math.round(v*m[i]+a[i])).toString(16).padStart(2,'0')).join('');
export const al=(c,a)=>c.slice(0,7)+Math.round(a*255).toString(16).padStart(2,'0');
export const r2=v=>Math.round(v/2)*2;
// Letter grid to fewest rectangles. Colours in the key go back to front, and one may run under those in front of it.
const cut=(rows,key,w,h)=>{const ks=Object.keys(key),out=[];const rank=(x,y)=>ks.indexOf(rows[y][x]??'.');
ks.forEach((k,ki)=>{const need=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>rank(x,y)===ki));const ok=(x,y)=>rank(x,y)>=ki;let left=need.flat().filter(Boolean).length;
while(left){let best=null,bs=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!ok(x,y))continue;let lim=w;for(let y2=y;y2<h;y2++){let r=x;while(r<lim&&ok(r,y2))r++;lim=r;if(lim===x)break;let n=0;for(let b=y;b<=y2;b++)for(let a=x;a<lim;a++)if(need[b][a])n++;const s=n-(lim-x)*(y2-y+1)*.0001;if(s>bs){bs=s;best=[x,y,lim-x,y2-y+1]}}}
const[a,b,c,d]=best;for(let j=b;j<b+d;j++)for(let i=a;i<a+c;i++)if(need[j][i]){need[j][i]=false;left--}out.push([a,b,c,d,key[k]])}});
return out};
// The rectangles are worked out the first time a piece is drawn, so opening a window stays quick.
export const fit=(rows,key)=>{const h=rows.length,w=Math.max(...rows.map(r=>r.length));let rects;return{w,h,rows,key,get rects(){return rects??=cut(rows,key,w,h)}}};
// Warm light around a lamp or window.
export const glow=(c,x,y,w,h,s=1)=>{for(const[d,a]of[[10,'16'],[6,'26'],[2,'44']])c.R(x-d*s,y-d*s,w+d*2*s,h+d*2*s,'#FFD257'+a)};
// A visitor in warm light: drawn between its night colours and its own.
export const warmed=(c,s,x,y,tag,m=.55)=>{for(const[a,b,w,h,k]of s.rects)c.R(Math.round(x)+a*2,Math.round(y)+b*2,w*2,h*2,c.mix(c.tone(k),k,m),tag)};
const jag=[0,2,-2,0,4,-2,2];
// A stepped peak: lit side, shaded side, and an optional snow cap with drips.
export const peak=(c,cx,base,h,hw,p)=>{const n=Math.round(h/4),cap=p.cap??0;for(let i=0;i<n;i++){const y=base-(i+1)*4,f=1-(i+.3)/n,l=r2(cx-hw*f+jag[i%7]*(i<n-2)),r=r2(cx+hw*f*.92+jag[(i*3+2)%7]*(i<n-2)),m=r2(cx+jag[(i*2+1)%7]*1.5+(1-f)*0),on=i>=n*(1-cap);const a=on?p.s1:p.c1,b=on?p.s2:p.c2;c.R(l,y,r-l,4,c.tone(a));if(r>m)c.R(m,y,r-m,4,c.tone(b));
if(!on&&i+1>=n*(1-cap)&&cap){c.R(r2((l+m)/2)-2,y,6,2,c.tone(p.s1));if(r-m>8)c.R(r2((m+r)/2),y,4,2,c.tone(p.s2))}}};
