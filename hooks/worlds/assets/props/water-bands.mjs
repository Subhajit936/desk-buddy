// The water he stands in, with a moving surface.
export const info={title:'The water he stands in, with a moving surface',where:'Full width. The surface sits 20 px lower in rain',size:'full width x 72'};
export const draw=(c)=>{const{W,R,al,t,cyc,wx,isN,isE,isM,wet,storm}=c;
const rn=wx==='rain',top=rn?28:8,q=isN?['#24459A','#1F3A8A','#1B2F78','#182868']:isE?['#FFB088','#B98BC4','#6C7CC0','#43609F']:isM&&!wet?['#FFE0A6','#B5DFC6','#7CC9CB','#55AEC2']:storm?['#5C9DB5','#458AA6','#357793','#2A6681']:rn?['#7FB3C6','#5F9DB6','#4888A5','#377492']:['#8ADCEB','#62C9DF','#45B3D0','#339DC0'];
const a=isN?.94:.82;const n=Math.max(3,Math.ceil(W/90));const s=cyc(t)*8;
for(let i=-1;i<=n;i++)R(i*W/n+s,top-4,W/n*.55,4,al(q[0],a),'m:surface');
if(rn){if(isN){R(0,0,W,24,'#1E2558F0');for(let i=-1;i<=n;i++)R((i+.55)*W/n+s,24,W/n*.45,4,'#1E2558F0')}R(0,28,W,6,al(q[0],a));R(0,34,W,6,al(q[1],a))}else{R(0,8,W,14,al(q[0],a));R(0,22,W,18,al(q[1],a))}R(0,40,W,18,al(q[2],a));R(0,58,W,22,al(q[3],a));};
