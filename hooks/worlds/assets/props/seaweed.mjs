// Swaying seaweed.
export const info={title:'Swaying seaweed',where:'24% across and right edge, one more at 27% when wider than 230',size:'4 wide, 22 to 36 tall'};
export const draw=(c,x,n,col,i)=>{const{H,R,tone,mix,t,cyc,storm}=c;
for(let j=0;j<n;j++){const d=storm?j*3+Math.round(cyc(t,3,i))*j*.6:Math.round(cyc(t,1,i-j*.7)*j*.7)*2;R(x+d,H-6-(j+1)*7,4,8,tone(j%2?col:mix(col,'#0B4A46',.25)),'m:weed'+i)}};
