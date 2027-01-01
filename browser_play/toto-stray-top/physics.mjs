// Radii are samples of the actual wooden rim, in the XZ plane. The shaft and
// spin axis are fixed at (0,0). Positive sample angles turn from +X toward +Z.
const {sin,cos,hypot,sqrt,PI}=Math;
const TAU=2*PI, COUNT=192, CORE=.58;
// Painted stripe on the actual model. The core keeps the shaft attached.
export const BAND=.778, BAND_WIDTH=.105;
const RIM=BAND+BAND_WIDTH/2;
const CORE_MOMENT=CORE**4, RIM_MOMENT=RIM**4-CORE_MOMENT;
const STALL=.70;
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
function smooth(a,b,t){
 const p=clamp((t-a)/(b-a),0,1);
 return p*p*(3-2*p)
}
const directions=Array.from({length:COUNT},(_,i)=>[cos(TAU*i/COUNT),sin(TAU*i/COUNT)]);
// An irregular hewn billet with a few prominent shoulders. Interpolate the
// ends of the hand-cut facets over a short bevel, without hiding the corners.
export function makeBlank(index=0){
 const knots=[1.03,1.13,1.025,.989,.957,.87,.926,1.087,.974,.91,.963,.989,
  .913,.94,.876,.923,1.071,1.032,.976,1.062,1.123,1.026,1.002,.955];
 // A successful spin unlocks another outline. Recutting a failed one keeps
 // exactly the same blank, so the player can change just the last stroke.
 const pattern=index%3;
 if(pattern===1)knots.splice(0,24,.96,.94,.90,.97,1.08,1.12,1,.94,.88,.99,1.10,1.01,
  .95,1.04,1.11,1,.91,.88,.99,1.01,.96,.90,1.05,1.10);
 if(pattern===2)knots.splice(0,24,.89,1,1.105,1.04,.96,.89,.93,.95,1.02,1.11,1.03,.91,
  .88,.99,1.04,.94,.99,1.105,1.03,.99,.94,1.04,.995,.92);
 const step=COUNT/knots.length;
 return directions.map((_,i)=>{
  const j=Math.floor(i/step),t=i/step-j;
  const a=knots[(j+knots.length-1)%knots.length],b=knots[j],c=knots[(j+1)%knots.length];
  const d=knots[(j+2)%knots.length],k=.19;
  return b+(c-b)*t+(a+c-2*b)*Math.max(0,k-t)**2/(4*k)
   +(b+d-2*c)*Math.max(0,t-1+k)**2/(4*k)
 })
}

// Integrate contact along the gesture, never by wall-clock time or by number
// of touch events. The curved pad takes more off peaks than off low spots.
// Rubbing the same place repeatedly can still cut a deep, irreversible flat.
export function shave(radii,a,b,contact){
 const dx=b.x-a.x,dz=b.z-a.z,length=hypot(dx,dz);
 if(!(length>0)||!Number.isFinite(length))return 0;
 const steps=Math.ceil(length/.018),ds=length/steps;
 let removed=0;
 for(let j=0;j<steps;j++){
  const t=(j+.5)/steps,x=a.x+t*dx,z=a.z+t*dz,r=hypot(x,z);
  if(r<.12||r>1.45)continue;
  const p=Math.atan2(z,x)*COUNT/TAU;
  // The angular footprint widens as the wood gets smaller.
  const reach=COUNT/TAU*.36/clamp(r,.68,1.03);
  for(let q=Math.ceil(p-reach);q<=p+reach;q++){
   const i=(q+COUNT)%COUNT,old=radii[i],gap=old-r;
   if(gap<=-.23||gap>=.57||old<=CORE)continue;
   const u=(p-q)/reach,pressure=(1-u*u)**2;
   const grip=smooth(-.23,-.016,gap)*(1-smooth(.32,.57,gap));
   const advance=ds*pressure*grip;
   // The block can only remove a thin layer per unit of travel. A circle
   // cannot automatically plane the tall corners flush in a single lap.
   const bite=.107*advance+Math.max(0,gap)*(1-Math.exp(-4.9*advance));
   const next=Math.max(CORE,old-Math.min(bite,.32*advance));
   if(contact&&next<RIM&&old>BAND-BAND_WIDTH/2)contact.paint=true;
   removed+=old-next;radii[i]=next
  }
 }
 return removed
}

// Integrate uniform wedges. Mass and polar inertia are relative to a disc of
// radius 1. Measure the polar moment left between the hub and the paint
// separately in each wedge. Extra wood on one side cannot replace a gouge.
export function analyze(radii){
 let sum=0,sum2=0,sum4=0,cx=0,cz=0,min=Infinity,max=0,protectedMoment=0;
 const n=radii.length;
 for(let i=0;i<n;i++){
  const r=radii[i],r2=r*r;
  const [x,z]=n===COUNT?directions[i]:[cos(TAU*i/n),sin(TAU*i/n)];
  sum+=r;sum2+=r2;sum4+=r2*r2;cx+=x*r*r2;cz+=z*r*r2;
  protectedMoment+=clamp((r2*r2-CORE_MOMENT)/RIM_MOMENT,0,1);
  min=Math.min(min,r);max=Math.max(max,r)
 }
 const mean=sum/n,mass=sum2/n,inertia=sum4/n;
 cx*=2/(3*sum2);cz*=2/(3*sum2);
 const bias=hypot(cx,cz),spread=sqrt(Math.max(0,mass-mean*mean))/mean;
 const phase=bias>1e-8?Math.atan2(cz,cx):0;
 const reserve=protectedMoment/n;
 const balance=clamp(1-4.75*spread-.85*bias/mean,0,1);
 const score=Math.round(1000*balance*reserve)/10;
 const thin=reserve<STALL;
 return {mean,min,max,score,mass,inertia,cx,cz,bias,phase,spread,balance,reserve,thin,nicked:min<RIM-.012}
}

// Euler order ZXY: self-spin about +Y first, then tilt in world space. The
// tip at local (0,0,0) remains planted until a bat or a knockout. All samples
// are functions of absolute time so replays and video captures stay identical.
function pose(t,x,z,stat,sign=1,impact=0){
 const ease=smooth(0,.68,t),speed=sign*(34*t-1.52*t*t);
 const precession=sign*(6.8*t+.41*t*t)+stat.phase;
 const lean=ease*(.017+clamp(2.6*stat.spread+1.26*stat.bias+.55*(1-(stat.reserve??1)),0,.42))*(.89+.11*sin(9*t));
 const shudder=ease*clamp(stat.bias*.65,0,.062);
 return {x,y:0,z,spin:speed,
  tiltX:lean*sin(precession)+shudder*sin(stat.phase-speed)+impact,
  tiltZ:lean*cos(precession)-shudder*cos(stat.phase-speed)+.53*impact}
}

// A light top spins down, rocks onto its rim and stays there. Compute the
// resting angle from the actual rim facing the floor at the final spin.
function stall(stat,radii){
 const duration=3.8,fallTime=1.74+1.14*stat.reserve/STALL;
 const stop=fallTime-.29,restSpin=stop*15;
 let edge=0;
 for(let i=0;i<radii.length;i++)edge=Math.max(edge,radii[i]*cos(TAU*i/radii.length-restSpin));
 const restAngle=Math.atan2(.79,edge);
 function at(time){
  const t=clamp(time,0,duration),u=Math.min(1,t/stop),dt=t-fallTime;
  const fall=clamp(1+dt/.68,0,1),drift=1-(1-u)**2;
  const wobble=smooth(0,.77,t)*(1-smooth(stop-.36,stop,t))*(.055+.25*u*u);
  const bounce=dt>0?.105*Math.abs(sin(13*dt))*Math.exp(-8*dt):0;
  return {self:{x:-.18*drift+.10*wobble*sin(6*t),z:.24*drift,y:0,
   spin:restSpin*drift,tiltX:wobble*sin(6*t),tiltZ:wobble*cos(6*t)-restAngle*fall**2+bounce},rival:null}
 }
 return {duration,score:stat.score,gold:false,hitTime:null,exitTime:null,fallTime,
  outcome:'stall',collisions:[],at}
}

function solo(stat){
 const imbalance=stat.spread*11+stat.bias*4.6;
 const drive=clamp(Math.max(imbalance,.68*smooth(.96,.70,stat.reserve)),.025,1.55);
 const swat=drive>=.764;
 const end=swat?clamp(3.11-(drive-.764)*1.01,2.34,3.11):3.7;
 const duration=swat?Math.max(3.8,end+1.08):4.14;
 function planted(t){
  const u=clamp((t-.34)/(end-.34),0,1);
  const approach=swat?u*u*(1.86-.86*u):smooth(0,1,u)*drive**1.4;
  const wiggle=drive*smooth(0,.83,t)*(swat?1-u**6:1);
  const phase=stat.phase+t*5.7;
  const side=wiggle*(.14*sin(phase)+.22*sin(2.87*t));
  const along=approach+wiggle*.079*cos(phase);
  return pose(t,along+side,side*.77-1.30*along,stat)
 }
 const contact=planted(end);
 function at(time){
  const t=clamp(time,0,duration),dt=t-end;
  if(!swat||dt<=0)return {self:planted(t),rival:null};
  // The paw gives the hub a lateral impulse, a lift and an off-axis torque.
  const self={x:contact.x-11.6*dt,y:Math.max(0,dt*(8.5-9.5*dt)),z:contact.z+4.3*dt,
   spin:contact.spin+19*dt,tiltX:contact.tiltX+4.3*dt,tiltZ:contact.tiltZ+12*dt};
  return {self,rival:null}
 }
 return {duration,score:stat.score,gold:false,hitTime:swat?end:null,exitTime:null,
  outcome:swat?'cat':drive<.38&&stat.reserve>=.90?'steady':'wobble',collisions:[],at}
}

// Head-on motion in a shallow rotating bowl. Each impact transfers equal and
// opposite radial momentum. Effective resistance depends on surviving mass
// and the fraction of rotational energy not lost to off-axis wobble.
function battle(stat){
 const ring=3.35,foe={mean:.9,spread:.021,bias:.009,phase:.41};
 const collisions=[1.22,2.66],duration=4.72;
 const resistance=stat.mass*(.25+.75*(stat.balance*stat.reserve)**3.4);
 const opponent=.516;
 const ratio=sqrt(opponent/resistance);
 const contact=(stat.mean+foe.mean)*.5+.026;
 const amp=ring-contact-.035,limit=amp*Math.max(ratio,1/ratio);
 const knocked=contact+limit>ring;
 const outcome=!knocked?'draw':ratio>1?'lose':'win';
 const omega=PI/2;
 const exitTime=knocked?collisions[1]+Math.asin((ring-contact)/limit)/omega:null;
 function body(t,sign){
  const self=sign===1,s=self?stat:foe,scale=self?ratio:1/ratio;
  const angle=2.57-.24*t+.20*sin(t*2.66),u=t-collisions[0],v=t-collisions[1];
  const angle0=exitTime===null?0:2.57-.24*exitTime+.20*sin(exitTime*2.66);
  const loser=knocked&&(self===(outcome==='lose'));
  const flight=loser?Math.max(0,t-exitTime):0;
  let r;
  if(u<0){
   r=contact+.9*(1-(t/1.22)**3)+.31*sin(PI*t/1.22)
  }else if(v<0){
   r=contact+.91*scale*sin(PI*u/(collisions[1]-collisions[0]))
  }else if(flight){
   const speed=amp*scale*omega*cos(omega*(exitTime-collisions[1]));
   r=ring+speed*flight+3.1*flight*flight
  }else{
   // Absorb the return stroke before either top can overlap at the center.
   r=contact+amp*scale*(v<1?sin(omega*v):.61+.39*cos(PI*clamp(v-1,0,1)))
  }
  const a=flight?angle0-.6*flight:angle;
  const delta=v>=0?v:u;
  const kick=delta<0?0:sign*.29*sin(18*delta)*Math.exp(-4.7*delta);
  const top=pose(t,sign*r*cos(a),sign*r*sin(a),s,sign,kick);
  if(flight){
   top.y=Math.max(-3.5,flight*(3.2-9.6*flight));
   top.tiltX+=7*flight;top.tiltZ+=sign*5*flight
  }
  return top
 }
 function at(time){
  const t=clamp(time,0,duration);
  return {self:body(t,1),rival:body(t,-1)}
 }
 return {duration,score:stat.score,gold:true,hitTime:null,exitTime,outcome,collisions,at}
}

export function buildRun(radii,gold=false){
 const stat=analyze(radii);
 return gold?battle(stat):stat.thin?stall(stat,radii):solo(stat)
}
