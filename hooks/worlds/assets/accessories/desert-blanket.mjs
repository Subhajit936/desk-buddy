// Striped blanket for cold desert nights.
import{onHim}from'../../desert-tools.mjs';
export const info={title:"Striped blanket for cold desert nights",where:"Round his body",size:"36 x 11"};
export const draw=(c,po)=>{const{}=c;
const{P}=onHim(c,po);P(6,6,36,9,'#8E3F66');P(6,12,36,2,'#E0A24A');P(6,8,36,2,'#2E9C98');for(let i=0;i<6;i++)P(8+i*6,4,2,3,'#E0A24A');
};
