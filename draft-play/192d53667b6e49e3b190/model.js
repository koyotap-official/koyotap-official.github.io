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
 function dish(r,g,piping=false){
  const temp=piping?0:r.heat, rise=clamp(temp/.45),bread=rise*rise*(3-2*rise);
  const small=1-clamp(r.size*6+r.stretch*2);
  const w=(345+223*r.size+139*r.stretch-260*small)*(1+.13*bread);
  const h=(157+r.size*153-r.stretch*50-102*small)*(1+.47*bread-.19*clamp((temp-.81)/.19));
  // A fingertip release must still leave enough base for the filling.
  const spread=piping?1:Math.max(1,320/w);
  const width=w*spread,height=Math.max(piping?25:184,h);
  const extra=Math.max(0,(g-50)/30);
  return {w:width,h:height,gap:Math.min(596-height,Math.max(0,g-4)*3.46*Math.pow(510/width,.67)+extra*67),tilt:-extra*.22}
 }
 return {grams,measure,cap,fresh,clean,pipe,heat,geometry,clamp,dish};
})();
if(typeof module!=='undefined')module.exports=PuffModel;
