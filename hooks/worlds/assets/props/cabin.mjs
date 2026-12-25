// Log cabin with a smoking chimney and string lights.
import{glow}from'../../tools.mjs';
export const info={title:'Log cabin with a smoking chimney and string lights',where:'72% across, or the left edge under 600 wide',size:'40 x 24'};
export const grids={cabin:{key:{"d": "#7A5240", "l": "#9C6C50", "o": "#4E3730", "c": "#8B7F88", "n": "#8FC3DE", "z": "#A9C0DC", "s": "#E3EDF8"},rows:[
  '...............cc...',
  '....ssssssssss.cc...',
  '...ssssssssssssss...',
  '..ssssssssssssssss..',
  '.zzzzzzzzzzzzzzzzzz.',
  '..llllllllllllllll..',
  '..lnnnnlllllloooll..',
  '..dnnnndddddddoodd..',
  '..lnnnnlllllloooll..',
  '..dnnnnddddddooodd..',
  '..llllllllllloooll..',
  '..dddddddddddoood...']}};
export const draw=(c)=>{const{W,H,R,L,foot,S,t,T,md,isN,isE,wet,storm,big}=c;
const cx=big?L(.72):W>230?4:0;foot(S.cabin,cx,7);const lit=isE||isN||wet;
if(!storm)for(let i=0;i<4;i++){const u=md(t/T*2+i/4,1),z=3+u*5;R(cx+32+Math.sin(u*5+i)*3+u*8-z/2,H-7-24-u*22-z/2,z,z,(isN?'#8E9BD0':'#A3B1C6')+Math.round((1-u)*150+16).toString(16).padStart(2,'0'),'m:smoke')}
if(lit){glow(c,cx+6,H-7-12,8,8,1);R(cx+6,H-19,8,8,'#FFE27A');R(cx+9,H-19,2,8,'#C98B3C')}
if((isE||isN)&&!wet){for(let i=0;i<9;i++)R(cx+2+i*4,H-7-15+(i%3===1?2:0),2,2,(Math.floor(t/T*8)+i)%3?['#FF7A8A','#FFE27A','#7FE0A8'][i%3]:'#FFFFFF')}};
