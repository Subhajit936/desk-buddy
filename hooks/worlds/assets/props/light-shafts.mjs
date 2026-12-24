// Light falling through the water.
export const info={title:'Light falling through the water',where:'Up to 3 by day, 1 moonlit shaft at night. Dry weather only',size:'14 to 20 wide, 56 tall, stepped'};
export const draw=(c)=>{const{W,R,isN,isE,isM,wet}=c;
if(!wet&&!isN)for(let i=0;i<Math.min(3,Math.round(W/90));i++)for(let j=0;j<7;j++)R(W*(.2+i*.32)-j*6,8+j*8,14+i%2*6,8,`${isM?'#FFE08A':isE?'#FFC59A':'#FFFFFF'}${(isM||isE?['70','66','58','48','38','28','18']:['40','3A','32','2A','20','18','10'])[j]}`);
if(isN&&!wet){for(let j=0;j<7;j++)R(W*.24-j*6,8+j*8,20,8,`#C9D4FF${['3C','36','2E','24','1A','12','0A'][j]}`)}};
