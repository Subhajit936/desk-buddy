// Campfire with sparks.
import{glow}from'../../tools.mjs';
export const info={title:'Campfire with sparks',where:'70 px right of his left edge',size:'14 x 12 and 18 x 6'};
export const grids={fire1:{key:{"r": "#F2663C", "y": "#FFB52E", "f": "#FFF0A8"},rows:[
  '...y...',
  '..yy.r.',
  '.ryyrr.',
  '.ryyyr.',
  'rryfyrr',
  '.ryffr.']},
fire2:{key:{"r": "#F2663C", "y": "#FFB52E", "f": "#FFF0A8"},rows:[
  '....y..',
  '.r.yy..',
  '.rryyr.',
  '.ryyyr.',
  'rryfyyr',
  '.rfffr.']},
logs:{key:{"k": "#5B4034", "l": "#8A6248"},rows:[
  'll....ll.',
  '.lkllkl..',
  'kll..lllk']}};
export const draw=(c)=>{const{H,R,put,foot,S,t,T,md,isN,X}=c;
const x=X+70;glow(c,x+2,H-18,10,10,isN?1.2:.8);foot(S.logs,x-2,1);put(Math.sin(t/T*Math.PI*2*9)>0?S.fire1:S.fire2,x,H-18,'m:fire',true);for(let i=0;i<3;i++){const u=md(t/T*3+i/3,1);R(x+6+Math.sin(u*7+i*2)*5,H-20-u*22,2,2,'#FFB52E'+Math.round((1-u)*220).toString(16).padStart(2,'0'),'m:spark')}};
