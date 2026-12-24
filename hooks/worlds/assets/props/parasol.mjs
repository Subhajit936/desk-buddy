// Beach parasol, folded in a storm.
export const info={title:'Beach parasol, folded in a storm',where:'20% across, or 6% between 230 and 600 wide. Not at 200',size:'38 x 12'};
export const grids={para:{key:{"d": "#B83E63", "c": "#FFDFA8", "r": "#E5547C", "t": "#8A6248"},rows:[
  '.........t.........',
  '......rrccccrr.....',
  '...ccrrrccccrrrcc..',
  '..cccrrrccccrrrrccc',
  '.ccccrrrccccrrrrccc',
  '.dd.dd.dd.dd.dd.ddd']}};
export const draw=(c)=>{const{H,R,L,put,tone,S,storm,big}=c;
const u=L(big?.2:.06);if(!storm){R(u+18,H-36,2,32,tone('#8A6248'));put(S.para,u,H-48)}else{R(u+18,H-34,2,30,tone('#8A6248'));R(u+16,H-38,6,20,tone('#E5547C'));R(u+18,H-40,2,24,tone('#FFDFA8'))}};
