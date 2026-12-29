'use strict';
const PuffModel=(()=>{
 const cap=4800;
 const grams=ms=>Math.round(Math.max(0,Math.min(cap,ms))/6)/10;
 function measure(ms,last,best){
  const g=grams(ms), delta=Math.round(g*10)-500, error=Math.abs(delta);
  const kind=g===80?'max':g>=65?'tower':error===0?'exact':error<=10?'near':g<30?'empty':delta<0?'less':'more';
  return {g,delta,kind,last,best:best==null||error<Math.abs(Math.round(best*10)-500)?g:best};
 }
 const clamp=v=>Math.min(1,Math.max(0,v));
 const fresh=()=>({size:.6,stretch:0,heat:.61,tops:[]});
 function clean(raw){
  const base=fresh();
  if(!raw||typeof raw!=='object')return base;
  for(const k of ['size','stretch','heat'])if(Number.isFinite(raw[k]))base[k]=clamp(raw[k]);
  if(Array.isArray(raw.tops))base.tops=raw.tops.filter(o=>o&&Number.isInteger(o.i)&&o.i>=0&&o.i<3&&Number.isFinite(o.u)&&Number.isFinite(o.v))
   .slice(0,6).map(o=>({i:o.i,u:clamp(o.u),v:clamp(o.v)}));
  return base;
 }
 const pipe=(ms,dx)=>({size:clamp(ms/1850),stretch:clamp(Math.abs(dx)/350)});
 const heat=ms=>clamp(ms/3300);
 function geometry(recipe){
  const {size,stretch,heat}=recipe;
  const width=.72+size*.31+stretch*.18;
  const rise=.72+Math.min(1,heat/.54)*.33-.28*stretch-.19*Math.max(0,(heat-.77)/.23);
  return {width,rise,volume:(.61+size*.64+stretch*.22)*rise,shade:heat<.41?0:heat<.73?1:heat<.90?2:3};
 }
 const plateWidth=g=>Math.min(606,636/(1.04+.52*Math.max(0,g-50)/30));
 function lid(r,g,baseW){
  const geo=geometry(r),w=baseW*geo.width,over=Math.max(0,(g-50)/30);
  const baseH=baseW*.336*(.86+r.size*.16),join=855-baseH*.83;
  const creamH=baseW*(.024+.322*Math.min(1,g/50)+.397*over)/Math.pow(geo.volume,.51);
  const tilt=(g>=65?.2:0)+(g===80?.13:0);
  const topY=join-creamH+baseW*.048;
  const capH=baseW*.38*geo.rise*(.86+r.size*.2);
  return {w,over,baseH,join,creamH,tilt,topY,capH}
 }
 return {grams,measure,cap,fresh,clean,pipe,heat,geometry,clamp,plateWidth,lid};
})();
if(typeof module!=='undefined')module.exports=PuffModel;
