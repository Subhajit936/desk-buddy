// Lighthouse on its islet, with a swinging beam.
export const info={title:'Lighthouse on its islet, with a swinging beam',where:'86% across, or 80% between 230 and 600 wide. Not at 200',size:'18 x 30 and 34 x 8'};
export const grids={light:{key:{"q": "#B83E4E", "r": "#E05A5F", "v": "#D6D0C8", "w": "#F6F1E6", "g": "#4A4A5E", "n": "#4A4A5E", "y": "#FFE9A8"},rows:[
  '...rrr...',
  '..rrrrr..',
  '..nyyyn..',
  '..nyyyn..',
  '.ggggggg.',
  '..wwwvv..',
  '..rrrqq..',
  '..rrrqq..',
  '..wwwvv..',
  '..wwwvv..',
  '..rrrqq..',
  '.rrrrqqq.',
  '.wwwwvvv.',
  '.wwnwvvv.',
  '.rrrrqqq.']},
isle:{key:{"b": "#5C6B7A", "a": "#8494A1"},rows:[
  '.....aaaaaa......',
  '..aaaaaaaabbb....',
  '.aaaaaaabbbbbbb..',
  'aaaaaabbbbbbbbbbb']}};
export const draw=(c)=>{const{R,L,put,S,t,cyc,isN,isE,wet,big}=c;
const lx=L(big?.86:.8);put(S.isle,lx-10,52);put(S.light,lx,24);
if(isE||isN||wet){const k=cyc(t,1);R(lx+6,28,6,4,'#FFF2B0');for(const d of[-1,1]){const len=Math.max(0,d*k)*(big?90:40);for(let i=0;i<4;i++)if(len>6)R(d>0?lx+14+i*len/4:lx+4-(i+1)*len/4,27-i*1.5,len/4,6+i*3,'#FFF2B0'+(isN?['88','66','44','22']:['66','4C','33','1A'])[i],'m:beam')}}};
