// Red scarf, flying out in a blizzard.
export const info={title:'Red scarf, flying out in a blizzard',where:'Round his neck. The end hangs on his right side',size:'32 x 17, 62 long in a blizzard'};
export const draw=(c,k1='#E0566A',k2='#B83E4E')=>{const{P,t,T,cyc,storm}=c;
P(8,11,32,6,k1);P(8,11,32,2,k2);if(storm)for(let i=0;i<6;i++)P(38+i*5,12+Math.round(Math.sin(t/T*Math.PI*2*8-i*.9)*(1+i*.5)),6,i>4?4:6,i%2?k2:k1);else{const s=Math.round(cyc(t,2));P(32+s,0,7,12,k1);P(32+s,0,7,2,k2);P(32+s,5,7,2,k2)}};
