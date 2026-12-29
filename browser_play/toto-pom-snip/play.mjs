export const N=320,tau=Math.PI*2;
export const angle=i=>tau*i/N;
export const dx=Array.from({length:N},(_,i)=>Math.cos(angle(i))),dy=dx.map((_,i)=>Math.sin(angle(i)));
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const ideal=332,guard=236;
const knots=[
 [[-1.48,88,.31],[.19,116,.39],[3.10,113,.36],[-.19,36,.22],[2.53,44,.24]],
 [[-1.95,86,.25],[-.60,108,.33],[.52,74,.30],[2.78,103,.29]],
 [[-.09,111,.28],[-1.21,96,.24],[-2.99,111,.29],[2.31,81,.22]]
];
export function pose(t,moving){
 return moving?{x:23*Math.sin(t*.0038),y:17*Math.sin(t*.006),a:.31*Math.sin(t*.0046)}:{x:0,y:0,a:0}
}
export function local(p,o){
 const c=Math.cos(o.a),s=Math.sin(o.a),x=p.x-o.x,y=p.y-o.y;
 return {x:x*c+y*s,y:y*c-x*s};
}
export class Trim{
 constructor(recipe=0){
  this.recipe=recipe;this.changed=0;this.revision=0;
  this.r=Float64Array.from(dx,(_,i)=>{
   const a=angle(i);
   return ideal+8+7*Math.sin(a*8+recipe)+5*Math.cos(a*5)+5*Math.sin(17*a+recipe)+knots[recipe].reduce((v,[b,h,w])=>v+h*Math.exp((Math.cos(a-b)-1)/(w*w)),0)
  });
 }
 undo(snapshot){
  this.r.set(snapshot);this.changed--;this.revision++;
 }
 rate(){
  const mean=this.r.reduce((a,b)=>a+b,0)/N;
  let sum=0,max=0,worst=0;
  this.r.forEach((v,i)=>{const e=Math.abs(v-mean);sum+=e*e;if(e>max){max=e;worst=i}});
  const rms=Math.sqrt(sum/N);
  return {mean,worst,max,rms,score:Math.round(1000*clamp(1-(1.6*rms+.41*max)/mean))/10,short:this.r[worst]<mean}
 }
}

// Each pass is one undo entry, even if the browser sends hundreds of positions.
// Coordinates live in the dog's frame. The scissors intersect a short band of
// adjacent radial locks. Reapplying the same footprint never erodes the coat.
const halfBlade=54,spacing=6;
export class Stroke{
 constructor(coat){
  this.coat=coat;this.before=coat.r.slice();this.last=null;
  this.changed=false;this.blocked=false;this.pending=new Map();
 }
 move(point){
  const a=this.last||point;
  this.last=point;
  const vx=point.x-a.x,vy=point.y-a.y;
  // Fill between consecutive samples (including coalesced touch events).
  // Never draw a chord between the beginning and the end of a gesture.
  const count=clamp(Math.ceil(Math.hypot(vx,vy)/spacing),1,320);
  let touched=false;
  for(let k=1;k<=count;k++){
   const x=a.x+vx*(k/count),y=a.y+vy*(k/count);
   const r=Math.hypot(x,y);
   if(r<guard){this.blocked=true;continue}
   if(r>512)continue;
   const center=Math.round(Math.atan2(y,x)*N/tau),span=Math.ceil(Math.asin(halfBlade/r)*N/tau);
   for(let j=center-span;j<=center+span;j++){
    const i=(j+N)%N,old=this.coat.r[i];
    if(old<=r)continue;
    const u=(x*dy[i]-y*dx[i])/halfBlade;
    if(Math.abs(u)>=1)continue;
    // Softly round the corners of a snip, with the blade centre exactly
    // on the pointer. Never cut deeper because of repeated pointer events.
    const fresh=r+20*u*u/(1-u*u);
    if(old-fresh<.15)continue;
    this.coat.r[i]=fresh;touched=true;
    const part=this.pending.get(i);
    if(part)part.fresh=fresh;
    else this.pending.set(i,{i,old,fresh});
   }
  }
  if(touched){
   if(!this.changed){this.changed=true;this.coat.changed++}
   this.coat.revision++;
  }
  return touched
 }
 take(){
  const removed=Array.from(this.pending.values());this.pending.clear();return removed
 }
}
