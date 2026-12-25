// Fennec fox: sitting with him at night, asleep against the camel in a sandstorm.
import{fits,foot,shade,ss,starFall}from'../../desert-tools.mjs';
export const info={title:"Fennec fox: sitting with him at night, asleep against the camel in a sandstorm",where:"Left of him. Its ears go up when a star falls",size:"22 x 26, asleep 26 x 10"};
export const grids={fennec:{key:{"e": "#E9BE84", "p": "#C77E6B", "w": "#FFF1DA", "k": "#2B2226", "d": "#B98350"},rows:[
  'e.........e',
  'ee.......ee',
  'epe.....epe',
  'eppe...eppe',
  '.eeeeeeeee.',
  '.eekeeekee.',
  '..ewwkwwe..',
  '...wwwww...',
  '...eeeee...',
  '..eewwwee..',
  '..eewwweedd',
  '..eewwweedd',
  '..ww.ww.dk.']},
fennecNap:{key:{"e": "#E9BE84", "w": "#FFF1DA", "k": "#2B2226", "d": "#B98350"},rows:[
  '.ee.ee.......',
  '.eeeee.eeee..',
  '.eeeeeeeeeee.',
  'kwkkeeeeeeeee',
  '.wwweeedddddk']}};
const D=fits(grids);
export const draw=(c)=>{const{H,R,t,T,slow,X}=c,st=shade(c);
const p=slow,near=X-30,off=-34,go=ss(p,.02,.1)*(1-ss(p,.92,.99)),x=off+(near-off)*go,moving=go>.01&&go<.99,q=starFall(c),up=q>-.3&&q<1.1;const h=moving&&Math.floor(t/T*16)%2?2:0;foot(c,D.fennec,x,4+h+(up?1:0),'m:fennec',{tone:k=>c.mix(st(k),k,.5)});if(up){R(x,H-4-26-3,2,3,c.mix(st('#E9BE84'),'#E9BE84',.5),'m:fennec');R(x+20,H-4-26-3,2,3,c.mix(st('#E9BE84'),'#E9BE84',.5),'m:fennec')}
};
export const nap=(c)=>{const{W}=c,narrow=W<=230;
foot(c,D.fennecNap,c.X0-70+(narrow?0:-2)+44,8,'s');
};
