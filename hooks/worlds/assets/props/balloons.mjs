// Hot-air balloons, red and turquoise, with a flicker of flame.
import{fits,put}from'../../desert-tools.mjs';
export const info={title:"Hot-air balloons, red and turquoise, with a flicker of flame",where:"Four when wider than 600, two or one otherwise",size:"30 x 40, and 15 x 20 far away"};
export const grids={balloon1:{key:{"k": "#6B4A48", "w": "#A9743F", "n": "#D8A96F", "a": "#F0566E", "b": "#FFE2B0", "c": "#C8385A", "e": "#FFC24A"},rows:[
  '.....bbabb.....',
  '...abbaaabbc...',
  '..abbbaaabbbc..',
  '.aabbbaaabbbcc.',
  '.aabbaaaaabbcc.',
  'aabbbaaaaabbbcc',
  'eeeeeeeeeeeeeee',
  'eeeeeeeeeeeeeee',
  'aabbbaaaaabbbcc',
  '.aabbaaaaabbcc.',
  '.aabbbaaabbbcc.',
  '..aabbaaabbcc..',
  '...abbaaabbc...',
  '....abbabbc....',
  '.....k...k.....',
  '.....k...k.....',
  '.....nnnnn.....',
  '.....wwwww.....',
  '.....wwwww.....',
  '...............']},
balloon2:{key:{"k": "#6B4A48", "w": "#A9743F", "n": "#D8A96F", "a": "#27A7A0", "b": "#FFD257", "c": "#14766F", "e": "#F6F0DF"},rows:[
  '.....bbabb.....',
  '...abbaaabbc...',
  '..abbbaaabbbc..',
  '.aabbbaaabbbcc.',
  '.aabbaaaaabbcc.',
  'aabbbaaaaabbbcc',
  'eeeeeeeeeeeeeee',
  'eeeeeeeeeeeeeee',
  'aabbbaaaaabbbcc',
  '.aabbaaaaabbcc.',
  '.aabbbaaabbbcc.',
  '..aabbaaabbcc..',
  '...abbaaabbc...',
  '....abbabbc....',
  '.....k...k.....',
  '.....k...k.....',
  '.....nnnnn.....',
  '.....wwwww.....',
  '.....wwwww.....',
  '...............']}};
const D=fits(grids);
export const draw=(c)=>{const{W,H,R,L,t,cyc,big}=c,narrow=W<=230;
const bs=big?[[.1,5,D.balloon1,2],[.63,8,D.balloon2,2],[.8,6,D.balloon1,1],[.93,16,D.balloon2,1]]:narrow?[[.7,4,D.balloon1,2]]:[[.03,5,D.balloon1,2],[.74,5,D.balloon2,2]];bs.forEach(([u,y,s,z],i)=>{const x=W*u+10*cyc(t,1,i*2)*(z/2),yy=y+3*cyc(t,1,i*1.3+1);put(c,s,x,yy,'m:balloon'+i,{z,tone:q=>c.mix(q,'#FFD9B0',.1)});if(cyc(t,2,i*2)>.6){R(x+6.5*z,yy+13*z,2*z,2*z,'#FFE27A','m:balloon'+i);R(x+5.5*z,yy+9*z,4*z,3*z,'#FFF0A866','m:balloon'+i)}});
// long blue shadows
for(const[u,w]of big?[[.3,70],[.58,60]]:[[.5,50]])R(L(u),H-10,w,2,'#B08DB8A0')
};
