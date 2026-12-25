// Parka in a blizzard: he leans into the wind, fur and cords flying, snow stuck to one side.
import{wind}from'../weather/wind.mjs';
export const info={title:'Parka in a blizzard: he leans into the wind, fur and cords flying, snow stuck to one side',where:'All over him',size:'52 x 41'};
export const lean=c=>-.55-.6*wind.gust(c);
export const draw=c=>{const{isN,t,T,H}=c,g=wind.gust(c),le=lean(c),drop=(.5+.6*g)*4,sn=Math.sin,b='#3F72B5',d='#2E5794',f='#F1E7D3',e='#CFC2AA',sx=y=>le*Math.max(0,y-6)/4/8*6.4,P=(x,y,w,h,k)=>c.P(x+sx(y+h/2),Math.max(0,y-drop),w,h,k);
P(8,7,32,9,b);P(8,7,32,2,d);P(23,7,2,9,f);P(4,22,6,14,b);P(38,22,6,14,b);P(6,32,36,6,b);P(12,38,24,3,d);P(8,31,32,4,f);P(8,31,32,1.5,e);P(7,18,4,14,f);P(37,18,4,14,f);P(11,15,26,3,f);
// the fur and the cords fly out behind him
for(let i=0;i<5;i++){const q=Math.round(sn(t/T*Math.PI*2*10-i*1.1)*(.6+i*.5));P(43+i*4,33+q-i*.6,5,i>3?2:3,i%2?e:f)}
// snow has stuck to his windy side
for(const[x,y,w,h]of[[2,24,3,10],[4,34,4,4],[8,38,8,3],[6,8,3,7],[14,41,12,2]])P(x,y,w,h,isN?'#E4ECFF':'#FFFFFF');
if(isN)P(8,16,3,3,f)};
