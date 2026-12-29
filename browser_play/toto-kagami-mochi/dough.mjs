// x and z span the tray. A sector stores squared radius, proportional to area.
export const N=144, TAU=Math.PI*2, VIEW=4.18, HOLD=.92, idle=.56;
export const cap=(x,lo=0,hi=1)=>Math.max(lo,Math.min(x,hi));
export const lerp=(a,b,t)=>a+(b-a)*t;
export const smooth=x=>(x=cap(x),x*x*(3-2*x));
export const field=fn=>Float64Array.from({length:N},(_,i)=>fn(i*TAU/N,i));
export const cx=field(Math.cos),cz=field(Math.sin);
export const bell=(angle,width)=>Math.exp((Math.cos(angle)-1)/(width*width));
const sum=a=>a.reduce((x,y)=>x+y,0);
export function normalize(a){
 const k=N/sum(a);
 for(let i=0;i<N;i++)a[i]*=k;
 return a
}
function soften(a,amount){
 const copy=a.slice();
 for(let i=0;i<N;i++)a[i]+=(copy[(i+1)%N]+copy[(i+N-1)%N]-2*copy[i])*amount
}
export function rawShape(seed){
 return normalize(field(a=>{
  const b=a-seed*2.305;
  return (1+.316*bell(b+.04,.34)-.146*bell(b-1.09,.47)+.155*bell(b-2.19,.45)
   -.173*bell(b+2.92,.37)+.107*bell(b+1.67,.47)+.022*Math.cos(4*b+seed*.7))**2
 }))
}
export function radius(a,theta){const x=(theta/TAU+4)%1*N,i=Math.floor(x);return Math.sqrt(lerp(a[i%N],a[(i+1)%N],x-i))}
export function position(x,y,mode=0){
 const tilt=mode?1.015:1.155;
 const u=(x-.5)*VIEW,v=((y-.5)*VIEW+(HOLD-idle)*Math.cos(tilt))/Math.sin(tilt);
 return {angle:Math.atan2(v,u),r:Math.hypot(u,v)}
}
export function animal(mode,time,quiet=false){
 const t=quiet?.7:time;
 const none={x:0,z:0,hop:0,roll:0,turn:0,load:0};
 if(mode===1)return {x:.37*Math.sin(2.1*t),z:.105*Math.sin(4.2*t),hop:.045*Math.abs(Math.sin(t*8)),roll:.135*Math.sin(8*t),turn:.59*Math.cos(t*2.1),load:.065};
 if(mode===2)return {x:.49*Math.sin(t*2.75),z:.08*Math.cos(3*t),hop:.024*Math.abs(Math.sin(5*t)),roll:-.26*Math.sin(2.75*t),turn:.47*Math.cos(t*2.75),load:.114};
 if(mode===3){
  const k=t*1.17%1,j=cap((k-.18)/.65);
  return {x:.41*Math.cos(Math.PI*t*1.17),z:.09*Math.sin(t*4),hop:quiet?0:.43*4*j*(1-j),roll:.14*Math.sin(t*3.68),turn:-.56*Math.sin(t*3.68),load:k<.18||k>.83?.173:.013}
 }
 return none
}
export class Dough{
 constructor(seed=0,mode=0){
  this.seed=seed;this.mode=mode;this.a=rawShape(seed);this.folds=field(()=>0);
  this.history=[];this.active=null;this.score=null;this.impact=null;this.pressCount=0;
 }
 begin(p){
  if(this.active||this.score)return false;
  if(p.r<.43||p.r>1.72)return false;
  this.active={start:{a:this.a.slice(),folds:this.folds.slice()},angle:p.angle,r:p.r,changed:false};
  this.move(p,true);return true
 }
 move(p,first=false){
  const finger=this.active;if(!finger||p.r<.39||p.r>1.74)return false;
  const delta=Math.atan2(Math.sin(p.angle-finger.angle),Math.cos(p.angle-finger.angle));
  const n=Math.min(18,Math.max(1,Math.ceil(Math.abs(delta)/.072)));
  let did=false;
  for(let j=1;j<=n;j++){
   const a=finger.angle+delta*j/n;
   const edge=radius(this.a,a),dist=lerp(finger.r,p.r,j/n);
   if(dist>edge+.112)continue;
   // Even a light tap nudges the rim. Dragging past the centre is capped.
   const desired=first?Math.min(edge-.064,Math.max(edge-.117,dist-.036)):dist-.048;
   const amount=cap(edge-Math.max(.69,desired),0,.18);
   if(amount>.003)did=this.push(a,amount)||did
  }
  if(did)finger.changed=true;
  finger.angle=p.angle;finger.r=p.r;
  return did
 }
 push(angle,amount){
  const a=this.a,pressure=this.folds;
  const take=field((t,i)=>Math.min(Math.max(0,a[i]-.45),amount*(2*Math.sqrt(a[i])-amount)*bell(t-angle,.326)));
  let rest=sum(take);
  if(rest<.003)return false;
  // Redistribute lost area along the two shoulders, with space to fill low spots.
  const weights=field((t,i)=>{
   const b=t-angle,flank=bell(b-.86,.37)+bell(b+.86,.37);
   return (.014+flank)*(1+Math.max(0,1-a[i])*4)*Math.max(0,2.04-a[i])
  });
  for(let i=0;i<N;i++){
   a[i]-=take[i];
   pressure[i]=cap(pressure[i]*.993+take[i]*.84,0,1.4)
  }
  for(let pass=0;pass<5&&rest>1e-7;pass++){
   const scale=rest/sum(weights);
   for(let i=0;i<N;i++){
    const add=Math.min(2.04-a[i],weights[i]*scale);
    a[i]+=add;rest-=add;if(a[i]>2.0399)weights[i]=0
   }
  }
  soften(a,.35);normalize(a);return true
 }
 end(){
  const finger=this.active;this.active=null;
  if(!finger?.changed)return false;
  this.history.push(finger.start);if(this.history.length>90)this.history.shift();
  this.pressCount++;return true
 }
 undo(){
  if(this.score||!this.history.length)return false;
  this.active=null;const {a,folds}=this.history.pop();
  this.a=a;this.folds=folds;this.pressCount--;return true
 }
 settle(weight=animal(0,0)){
  if(this.score)return this.score;
  this.end();
  // A ridge squeezed too far makes a soft fold. The impact spreads both
  // high spots and overworked folds, leaving a bigger lobe on that side.
  const amount=this.mode?weight.load:.085;
  const warped=field((t,i)=>{
   const r=Math.sqrt(this.a[i]),over=Math.max(0,this.folds[i]-.52);
   const side=weight.x*cx[i]+weight.z*cz[i];
   return cap(r+(r-1)*.31+.20*over+.44*over*Math.max(0,1-r)+side*amount*2.7,.64,1.54)**2
  });
  normalize(warped);soften(warped,.38);
  const after=warped.map(Math.sqrt);
  let total=0,max=0,worst=0,x=0,z=0;
  after.forEach((v,i)=>{
   const diff=v-1;
   total+=diff**2;x+=cx[i]*diff;z+=cz[i]*diff;
   if(Math.abs(diff)>max){worst=i;max=Math.abs(diff)}
  });
  const rms=Math.sqrt(total/N);
  this.impact={after,weight,x:cap(x*3.4/N,-.28,.28),z:cap(z*3.4/N,-.25,.25)};
  this.score={value:Math.round(1000*cap(1-1.42*rms-.37*max))/10,worst,short:after[worst]<1,max,rms};
  return this.score
 }
}
