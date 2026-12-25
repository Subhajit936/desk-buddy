// Prickly pear, flowers open by day and shut at night and in a sandstorm.
import{fits,foot}from'../../desert-tools.mjs';
export const info={title:"Prickly pear, flowers open by day and shut at night and in a sandstorm",where:"69% and 95% across, or the right edge under 600 wide",size:"30 x 30"};
export const grids={pear:{key:{"d": "#2C7A5B", "g": "#45A06C", "l": "#86CC83", "f": "#F0568C", "y": "#FFD257"},rows:[
  '....f.......f..',
  '...fyf.....fyf.',
  '...lgg.....lgd.',
  '..lgggd...lgggd',
  '..lgggd...lgggd',
  '..lgggd.f.lgggd',
  '...ggd.fyf.ggd.',
  '.f..gglggd.gd..',
  'fyf.lggggdgd...',
  'lggdlggggdd....',
  'lgggdggggd.....',
  '.gggggggd......',
  '...ddgggd......',
  '....lgggd......',
  '....lgggd......']},
pearShut:{key:{"d": "#2C7A5B", "g": "#45A06C", "l": "#86CC83", "f": "#C24A78"},rows:[
  '...............',
  '....f.......f..',
  '...lgg.....lgd.',
  '..lgggd...lgggd',
  '..lgggd...lgggd',
  '..lgggd...lgggd',
  '...ggd..f..ggd.',
  '....gglggd.gd..',
  '.f..lggggdgd...',
  'lggdlggggdd....',
  'lgggdggggd.....',
  '.gggggggd......',
  '...ddgggd......',
  '....lgggd......',
  '....lgggd......']}};
const D=fits(grids);
export const draw=(c)=>{const{W,L,isN,isE,storm,big}=c,narrow=W<=230;
const pr=isN||storm?D.pearShut:D.pear;if(big){foot(c,pr,L(.69),5);foot(c,D.pearShut,L(.95),4)}else if(!isE||!narrow)foot(c,pr,narrow?W-34:W-44,5);
};
