export const limit=1.76;
const gravity=12;
export const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
export function plate(level,t) {
  return [.51,.62+.57*Math.sin(t*3.22),.49+.68*Math.sin(t*4.8+1.1)][level];
}
export function cart(t) {
  return -3.06+.44*t+.58*t*t;
}
// Position and velocity at brake time determine the flight. y=0 is the counter.
export function release(held,level=0) {
  const h=clamp(held,0,limit),x=cart(h),v=.44+1.16*h;
  const vx=1.52*v,vy=2+1.51*v;
  const until=y=>(vy+Math.sqrt(Math.max(0,vy*vy+2*gravity*(.67-y))))/gravity;
  const plateTime=until(.105),spot=plate(level,h+plateTime),miss=x+vx*plateTime-spot;
  const hit=Math.abs(miss)<[.64,.58,.49][level];
  const hat=!hit && x+vx*plateTime>=1.92;
  const land=hit?plateTime:hat?Math.max(until(1.72),(2.36-x)/vx):until(0);
  // The spring under the tray kicks up on a hard stop.
  const launchY=hat?(1.72-.67)/land+gravity*land/2:vy;
  const px=x+vx*land;
  const target=hit?spot+miss*.60:hat?clamp(px,2.34,2.91):px;
  const score=hit?Math.round(100-52*Math.max(0,Math.abs(miss)-.055)):hat?5:Math.round(48*Math.exp(-1.4*Math.abs(miss)));
  return {h,x,vx,vy:launchY,land,px,spot,target,miss,hit,hat,score,level,
    result:hit?(score===100?'perfect':'serve'):hat?'hat':miss<0?'short':'long'};
}
export function frame(level,t,brake=Infinity) {
  const h=Math.min(limit,t,brake),f=release(h,level);
  const launched=t>=Math.min(limit,brake),dt=launched?t-h:0;
  const air=Math.min(f.land,dt),age=dt-f.land;
  const impact=age>=0;
  const progress=clamp(age/.24,0,1);
  const ease=1-(1-progress)**3;
  const bounce=Math.max(0,Math.sin(progress*Math.PI))*.17;
  const x=f.x+f.vx*air+(f.target-f.px)*ease;
  const y0=.67+f.vy*air-.5*gravity*air*air;
  const floor=f.hit?.105:f.hat?1.72:0;
  const y=impact?floor+bounce:y0;
  const z=1.38-(f.hat?1.83:1.33)*air/f.land;
  const plateX=plate(level,Math.min(t,h+f.land));
  return {...f,t,launched,age,impact,air,x,y,z,plateX,cartX:cart(h),done:age>=.56};
}
