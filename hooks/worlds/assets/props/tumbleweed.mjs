// Tumbleweed, two turns.
import{fits,put,sn}from'../../desert-tools.mjs';
export const info={title:"Tumbleweed, two turns",where:"Bounces across every 8 seconds, behind him",size:"16 x 16"};
export const grids={tumble1:{key:{"b": "#A9743F", "d": "#7A4F2C"},rows:[
  '..bbbd..',
  '.b.d.bd.',
  'bdb.bd.b',
  'b.dbb.db',
  'bb.dbd.b',
  'd.bb.dbd',
  '.db.db..',
  '..bdd...']},
tumble2:{key:{"b": "#A9743F", "d": "#7A4F2C"},rows:[
  '..dbbb..',
  '.bd.d.b.',
  'b.bbd.bd',
  'db.dbb.b',
  'b.db.bdb',
  'bd.bdb.d',
  '.b.db.d.',
  '..ddb...']}};
const D=fits(grids);
export const draw=(c)=>{const{W,H,t,T,slow,md}=c;
const u=md(slow*5+.35,1),x=-30+u*(W+60),b=Math.abs(sn(u*W/52))*20;put(c,Math.floor(t/T*18)%2?D.tumble1:D.tumble2,x,H-20-b,'m:tumble')
};
