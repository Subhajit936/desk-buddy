// Dusty sky with a pale sun, or a copper moon at night.
import{disc,fill}from'../../desert-tools.mjs';
export const info={title:"Dusty sky with a pale sun, or a copper moon at night",where:"Full strip. The sun or moon is 73% across, or 80% under 230 wide",size:"full strip"};
export const draw=(c)=>{const{W,L,isN,isE}=c,narrow=W<=230;
fill(c,isN?['#251C36','#33263F','#443047','#5A404C']:isE?['#8E4A5C','#B9685C','#D98F66','#EDBC86']:['#C48A50','#D8A869','#E8C68C','#F3DEB2'],'F8');
const x=L(narrow?.8:.73),y=22;if(isN){disc(c,x,y,16,'#C9764E2E');disc(c,x,y,10,'#D98A5E');disc(c,x-2,y-2,6,'#EDAA78')}else{disc(c,x,y,18,'#FFF6DC40');disc(c,x,y,11,'#FFF6DCE0')}
};
