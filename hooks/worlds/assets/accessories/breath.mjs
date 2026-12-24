// Puffs of breath in the cold.
export const info={title:'Puffs of breath in the cold',where:'From his face to the right',size:'3 to 6 px each'};
export const draw=(c)=>{if(c.isStiff)return; // left out of clips
const{P,t,T,md,isN}=c;
for(let i=0;i<3;i++){const u=md(t/T*3+i*.12,1);if(u<.45)P(40+u*26+i*3,18+u*14+i*2,3+u*6,3+u*6,(isN?'#CFDBFF':'#9FB6D3')+Math.round((.45-u)*400).toString(16).padStart(2,'0'))}};
