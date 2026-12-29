'use strict';
const PuffModel=(()=>{
 const cap=4800;
 const grams=ms=>Math.round(Math.max(0,Math.min(cap,ms))/6)/10;
 function measure(ms,last,best){
  const g=grams(ms), delta=Math.round(g*10)-500, error=Math.abs(delta);
  const kind=g===80?'max':g>=65?'tower':error===0?'exact':error<=10?'near':g<30?'empty':delta<0?'less':'more';
  return {g,delta,kind,last,best:best==null||error<Math.abs(Math.round(best*10)-500)?g:best};
 }
 return {grams,measure,cap};
})();
if(typeof module!=='undefined')module.exports=PuffModel;
