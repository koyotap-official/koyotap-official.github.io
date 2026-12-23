// A circular centre joined to a capsule. Distances are in the camera plane.
export const rad = Math.PI/180;
export const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
export const aperture={centre:1.63,half:2.55,radius:.81};
export const branches=[[1.64,.35,.145],[2.23,.36,.14],[2.85,0,.184]];
export const tilt=fraction=>clamp(-fraction*144,-62,62) || 0;
export function angleAt(level,seconds) {
  if(level===0) return 28;
  if(level===1) return -27+16*Math.sin(2.55*seconds);
  return 35*Math.cos(2.85*seconds)+8*Math.sin(5.7*seconds);
}
// Test both ends of the antlers and every raised tine in the rotating door's local coordinates.
// The head, bow and ears always clear the centre. The shaft joins the two outermost tips.
export function clearance(delta) {
  const c=Math.cos(delta*rad),s=Math.sin(delta*rad);
  let worst=Infinity;
  for(const sign of [-1,1])for(const [x,y,r] of branches){
    const dx=Math.max(0,Math.abs(sign*x*c-y*s)-aperture.half);
    const dy=sign*x*s+y*c;
    worst=Math.min(worst,aperture.radius-r-Math.hypot(dx,dy));
  }
  return worst;
}
export function frame(level,t,angle=0,release=Infinity) {
  const locked=t>=release, age=locked?t-release:0;
  const gate=angleAt(level,Math.min(t,release));
  const offset=angle-gate, error=Math.abs(offset), gap=clearance(offset);
  const hit=gap>=0, impact=locked&&age>=.32;
  const score=hit?Math.round(100-1.95*Math.max(0,error-1.4)):Math.round(64*Math.exp(gap*1.4));
  const result=hit?(score===100?'perfect':'through'):(offset<0?'left':'right');
  return {level,angle,gate,offset,hit,score,result,locked,age,impact,done:age>=1.37,t};
}
