// All coordinates are in the same isotropic board units as the chalk stroke.
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const TAU=Math.PI*2,clip=x=>Math.max(0,Math.min(1,x));
export function append(points,x,y,t){
 const prev=points.at(-1),p={x:Math.min(699,Math.max(21,x)),y:Math.min(882,Math.max(182,y)),t};
 const ds=prev?dist(prev,p):0;
 if(prev&&(ds<1.35||points.length>=4096))return false;
 points.push({...p,s:(prev?.s||0)+ds});return true;
}
// Subdivide by travelled distance so pauses or device sampling rate don't weight the fit.
function even(points,L){
 const n=256,out=[];let i=1;
 for(let j=0;j<=n;j++){
  const s=L*j/n;
  while(i<points.length-1&&points[i].s<s)i++;
  const a=points[i-1],b=points[i],u=(s-a.s)/(b.s-a.s);
  out.push({x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u})
 }
 return out
}
export function judge(path,gold=false){
 const L=path.at(-1)?.s||0;
 if(path.length<2||L<35)return null;
 const points=even(path,L),n=points.length;
 const avg=k=>points.reduce((a,p)=>a+p[k],0)/n;
 const cx=avg('x'),cy=avg('y');
 let xx=0,yy=0,xy=0,u=0,v=0;
 for(const p of points){
  const x=p.x-cx,y=p.y-cy,d=(x*x+y*y)/2;
  xx+=x*x;yy+=y*y;xy+=x*y;u+=x*d;v+=y*d
 }
 const det=xx*yy-xy*xy;
 const c=det>1e-6*(xx+yy)**2?{x:cx+(u*yy-v*xy)/det,y:cy+(v*xx-u*xy)/det}:{x:cx,y:cy};
 if(c.x<16||c.x>704||c.y<177||c.y>886||Math.hypot(cx-c.x,cy-c.y)>L*.28){c.x=cx;c.y=cy}
 const r=Math.max(1,points.reduce((s,p)=>s+dist(c,p),0)/n);
 let e2=0,worst=-1,mark=points[0],turn=0,total=0,a0;
 for(const p of points){
  const error=Math.abs(dist(c,p)/r-1);e2+=error*error;
  if(error>worst){worst=error;mark=p}
  const a=Math.atan2(p.y-c.y,p.x-c.x);
  if(a0!==undefined){let da=Math.atan2(Math.sin(a-a0),Math.cos(a-a0));turn+=da;total+=Math.abs(da)}
  a0=a
 }
 const gap=dist(path[0],path.at(-1))/r,rounds=Math.abs(turn)/TAU;
 const back=(total-Math.abs(turn))/TAU,excess=Math.max(0,L/(TAU*r)-1.045);
 const rms=Math.sqrt(e2/n),small=clip((105-r)/80);
 // Winding alone would award stars for retracing, an extra lap or a tiny dot.
 const miss=clip(1-rounds),over=Math.max(0,rounds-1);
 const loss=(rms*1.85+worst*.53+gap*.29+excess*.7+back*.47+miss*.87+over*.9+small*.55)*(gold?1.26:1);
 const score=Math.round(1000*clip(1-loss))/10;
 const outcome=r<73?'small':over>.042||excess>.1||back>.115?'hook':gap>.22||miss>.08?'open':score>=93?'perfect':score>=78?'near':'crooked';
 if(outcome==='hook'||outcome==='open')mark=path.at(-1);
 return {path,center:c,radius:r,mark,score,outcome,gold,turns:rounds,rms,gap,drawTime:Math.min(3.8,Math.max(1.4,path.at(-1).t)),duration:Math.min(3.8,Math.max(1.4,path.at(-1).t))+1.65}
}
export function opacity(p,tip,elapsed,gold){
 if(!gold)return 1;
 return clip(Math.min(1.1-(tip.s-p.s)/480,1.15-(elapsed-p.t)/1.12)*3)
}
