// Loose end of the head wrap, swaying.
import{TAU,onHim,sn}from'../../desert-tools.mjs';
export const info={title:"Loose end of the head wrap, swaying",where:"Behind his right side, drawn before him. On the left when the camel turns",size:"9 x 28"};
export const draw=(c,po,left=false)=>{const{H,isN,t,T,X}=c;
const{y0,le}=onHim(c,po),s=Math.round(sn(t/T*TAU*2)*1.5)*(left?-1:1),k=q=>isN?c.mix(q,'#141B4D',.14):q,P=(x,y,w,h,q)=>c.R(X+(left?48-x-w:x)+le*y*.2,H-y0-y-h,w,h,k(q),'b0');P(39,26,8,8,'#1FA39A');P(40,18,8,10,'#14766F');P(40+s*.5,10,8,9,'#1FA39A');P(40+s,6,8,4,'#FFC24A');P(41,20,2,12,'#62D3C4');
};
