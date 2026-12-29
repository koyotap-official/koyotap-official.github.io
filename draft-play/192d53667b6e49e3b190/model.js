'use strict';
const PuffModel=(()=>{
 const cap=4800;
 const grams=ms=>Math.round(Math.max(0,Math.min(cap,ms))/6)/10;
 function measure(ms){
  const g=grams(ms), delta=Math.round(g*10)-500, error=Math.abs(delta);
  const kind=g===80?'max':g>=65?'tower':error===0?'exact':error<=10?'near':g<30?'empty':delta<0?'less':'more';
  return {g,delta,kind};
 }
 const clamp=v=>Math.min(1,Math.max(0,v));
 const fresh=()=>({size:.6,stretch:0,heat:.61,tops:[],dough:[],icing:[]});
 function clean(raw){
  const base=fresh();
  if(!raw||typeof raw!=='object')return base;
  for(const k of ['size','stretch','heat'])if(Number.isFinite(raw[k]))base[k]=clamp(raw[k]);
  if(Array.isArray(raw.tops))base.tops=raw.tops.filter(o=>o&&Number.isInteger(o.i)&&o.i>=0&&o.i<3&&Number.isFinite(o.u)&&Number.isFinite(o.v))
   .slice(0,6).map(o=>({i:o.i,u:clamp(o.u),v:clamp(o.v)}));
  for(const name of ['dough','icing']){
   if(!Array.isArray(raw[name]))continue;
   for(const path of raw[name].slice(0,128)){
    if(!Array.isArray(path)||path.length<2)continue;
    let stamp=0;
    const valid=path.length<=384&&path.every(p=>{
     if(!p||!Number.isFinite(p.t)||p.t<stamp||!Number.isFinite(p.x)||!Number.isFinite(p.z)
      ||Math.abs(p.x)>410||Math.abs(p.z)>400)return false;
     stamp=p.t;return true
    });
    if(valid)base[name].push(path.map(({x,z,t})=>({x,z,t})))
   }
  }
  return base;
 }
 // The drawing plane is shared with the orthographic camera. Keep the tip
 // inside the parchment or plate, including the depth axis on tall phones.
 const views={pipe:{angle:58,floor:539},cream:{angle:52,floor:574}};
 function project(phase,p,y=0){
  const {angle,floor}=views[phase],a=angle*Math.PI/180;
  return {x:p.x-500,z:(p.y-floor+y*Math.cos(a))/Math.sin(a)}
 }
 function bound(phase,x,z){
  if(phase==='pipe'){
   x=Math.max(-349,Math.min(349,x));z=Math.max(-259,Math.min(259,z));
   const k=Math.max(1,Math.hypot(x,z)/354);return {x:x/k,z:z/k}
  }
  const k=Math.max(1,Math.hypot(x,z)/368);
  return {x:x/k,z:z/k}
 }
 function anchor(recipe){
  const strokes=recipe.dough;
  if(!strokes.length)return {x:0,z:0};
  const last=strokes.at(-1).at(-1);
  return bound('cream',last.x,last.z)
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
 // Estimate the fraction of cream deposited on the shell. Equal portions of
 // the bag carry equal weight, regardless of pointer speed or frame count.
 // Each line is separate: lifting the nozzle leaves a gap between strokes.
 function onShell(r){
  if(!r.icing.length)return 1;
  const duration=r.icing.reduce((sum,path)=>sum+path.at(-1).t,0);
  if(!duration)return 0;
  const radius=54+104*Math.sqrt(r.size);
  const halfWidth=dish(r,0).w*.5;
  function support(x,z){
   if(!r.dough.length)return clamp((1.15-Math.hypot(x,z/.82)/halfWidth)/.35);
   let nearest=Infinity;
   for(const path of r.dough)for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i],dx=b.x-a.x,dz=b.z-a.z;
    const t=clamp(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz||1));
    nearest=Math.min(nearest,(x-a.x-t*dx)**2+(z-a.z-t*dz)**2);
   }
   return clamp((radius+38-Math.sqrt(nearest))/68)
  }
  const count=16;
  let base=0,filled=0,k=0;
  for(const path of r.icing){
   for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i];
    if(b.t<=a.t)continue;
    while(k<count&&(k+.5)*duration/count<base+b.t){
     const f=clamp(((k+.5)*duration/count-base-a.t)/(b.t-a.t));
     filled+=support(a.x+(b.x-a.x)*f,a.z+(b.z-a.z)*f);
     k++
    }
   }
   base+=path.at(-1).t
  }
  return filled/count
 }
 function judge(recipe,mix,g){
  const r=clean(recipe),heat=r.heat,size=r.size;
  const mixed=clamp(Number.isFinite(mix)?mix:0);
  const grams=Number.isFinite(g)?Math.max(0,Math.min(80,g)):0;
  // Reward a visible portion at any position. A small shell needs less cream.
  const amount=Math.sqrt(clamp(grams/(14+18*size)));
  const golden=clamp(Math.min(heat/.44,(1-heat)/.32));
  // A single accent is enough for a high score. A second, distinct placement
  // earns the remaining points; piling extras on one spot doesn't multiply them.
  let spread=0;
  for(const a of r.tops)for(const b of r.tops)
   spread=Math.max(spread,Math.hypot(a.u-b.u,a.v-b.v));
  const parts={
   mix:Math.round(15*Math.sqrt(clamp(mixed/.9))),
   pipe:Math.round(20*Math.sqrt(clamp(size/.53))),
   bake:Math.round(30*golden*(heat>.68?golden:1)),
   cream:Math.round(amount*(7+13*onShell(r))),
   decorate:r.tops.length?11+Math.round(4*clamp(spread/.24)):0
  };
  const score=Object.values(parts).reduce((sum,p)=>sum+p,0);
  const kind=heat>=.9?'charred':score>=90?'legend':score>=75?'master':score>=60?'golden':'rookie';
  return {score,kind,parts}
 }
 return {views,project,bound,anchor,grams,measure,cap,fresh,clean,pipe,heat,geometry,clamp,dish,judge};
})();
if(typeof module!=='undefined')module.exports=PuffModel;
