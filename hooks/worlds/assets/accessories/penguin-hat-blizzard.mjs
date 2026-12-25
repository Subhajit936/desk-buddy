// Penguin hat held on in a blizzard, ear flaps flying.
import{wind}from'../weather/wind.mjs';
export const info={title:'Penguin hat held on in a blizzard, ear flaps flying',where:'On his head. He holds it with one arm',size:'56 x 18'};
export const draw=c=>{const{X,fy,isN,t,T}=c,g=wind.gust(c),le=.35+.5*g,drop=(.6+.6*g)*4,sx=Math.round(le*5.6),white=isN?'#E4ECFF':'#FFFFFF',j=Math.round(Math.sin(t/T*Math.PI*2*11)*.6);c.put(c.S.penhat,X+6+sx,fy-42+Math.round(drop)+j,'b0',true);
// ear flaps blown out behind
for(let i=0;i<3;i++)c.P(3-i*4+sx,31-drop+Math.round(Math.sin(t/T*Math.PI*2*10-i)*(.5+i*.6)),5,3,i%2?'#4B5470':'#2C3347');
c.P(20+sx,41-drop,18,2,white);c.P(37+sx,33-drop,4,8,white);c.P(39,14-drop/2,3,8,white);};
