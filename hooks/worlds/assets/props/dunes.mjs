// Sand dunes: a long slope, a sharp bright crest, a short shaded side.
import{pal,r2,sn}from'../../desert-tools.mjs';
export const info={title:"Sand dunes: a long slope, a sharp bright crest, a short shaded side",where:"Two rows behind everything. Far ones keep two tones, near ones add the crest line",size:"far 18 to 26 tall, near 16 to 34 tall, up to 320 wide"};
export const dune=(c,cx,base,h,wl,wr,k1,k2,rim,wig=.34)=>{const n=Math.round(h/2);let pl=null;for(let i=0;i<n;i++){const f=(i+.6)/n,y=base-h+i*2,l=r2(cx-wl*f**1.75-3),r=r2(cx+wr*(f**1.5*.72+f*.28)+3),m=Math.max(l,Math.min(r,r2(cx-wl*wig*sn(f*Math.PI*.95)*f+wr*.12*sn(f*Math.PI*2.2)+(i?0:3))));if(m>l)c.R(l,y,m-l,2,k1);if(r>m)c.R(m,y,r-m,2,k2);if(rim&&i<n*.8){const e=pl===null?m:Math.min(m,pl+2);if(e>l)c.R(l,y,e-l,2,rim)}pl=l}};
// where the near dunes stand: place across, height, left slope, right slope
export const spots=c=>{const{W,big}=c,narrow=W<=230;return big?[[.2,30,190,90],[.52,16,190,110],[.83,34,220,96]]:narrow?[[.16,16,100,60],[1,30,120,50]]:[[.14,22,130,70],[.92,32,150,60]];};
export const far=(c)=>{const{W,big,H}=c,narrow=W<=230,k=pal(c),B=H-8;
const far=big?[[.1,22,170,90],[.4,18,170,100],[.66,24,190,90],[.96,22,170,90]]:narrow?[[.3,20,80,50],[.86,24,80,50]]:[[.16,22,90,60],[.62,24,110,70],[1,20,80,60]];
for(const[u,h,l,r]of far)dune(c,W*u,B,h,l,r,k[0],k[1],null);
};
export const near=(c)=>{const{W,H}=c,k=pal(c),B=H-8;
spots(c).forEach(([u,h,l,r])=>dune(c,W*u,B,h,l,r,k[2],k[3],k[4],.4));
};
