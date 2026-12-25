// Fox made of sparks, after the Finnish name for the lights.
import{hx2}from'../../tools.mjs';
export const info={title:'Fox made of sparks, after the Finnish name for the lights',where:'Runs along the far snow line once per 40 seconds, just before the lights wake',size:'16 x 10, two running frames'};
const FOX=[['.....#.#','.....###','.#######','#######.','.#.#.#..'],['.....#.#','.....###','.#######','#######.','#..#..#.']];
export const draw=(c)=>{const{W,H,R,t,T,slow}=c;
const p=slow,a=.06,b=.2,X=u=>-24+u*(W+48),hex=hx2;if(p<a||p>b+.08)return;
const n=22;for(let i=0;i<n;i++){const pi=a+(b-a)*(i+.5)/n,g=(p-pi)/.075;if(g<=0||g>=1)continue;const x=X((pi-a)/(b-a))-6+Math.sin(i*2.4)*7*g,y=H-26-g*(20+i*7%9),z=g<.35&&i%2?3:2;R(Math.round(x),Math.round(y),z,z,['#F4FFF6','#B4FFD2','#7DF2AC'][i%3]+hex((1-g)**.6*.95),'m:foxspark')}
if(p<b){const u=(p-a)/(b-a),x=Math.round(X(u)),k=Math.floor(t/T*20)%2,y=H-20-10-(k?1:0);FOX[k].forEach((row,j)=>{for(const m of row.matchAll(/#+/g))R(x+m.index*2,y+j*2,m[0].length*2,2,(j<2?'#F4FFF6':j<4?'#C9F7DC':'#8CE8B4')+'E6','m:sparkfox')});
for(let i=0;i<4;i++)R(x-3-i*4,y+3-Math.round(Math.sin(t/T*Math.PI*2*9-i)*1.5)-i,3,3-(i>1),'#DFFFE8'+hex(.85-i*.2),'m:sparkfox')}};
