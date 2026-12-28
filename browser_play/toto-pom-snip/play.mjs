export const N=320,tau=Math.PI*2;
export const angle=i=>tau*i/N;
export const dx=Array.from({length:N},(_,i)=>Math.cos(angle(i))),dy=dx.map((_,i)=>Math.sin(angle(i)));
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const knots=[
 [[-1.55,139,.276],[.07,101,.26],[2.98,89,.23]],
 [[-2.31,128,.24],[-.71,115,.29],[1.59,94,.28]],
 [[-.06,115,.24],[-1.1,105,.24],[-2.86,114,.21],[1.99,95,.25]]
];
export function pose(t,moving){
 return moving?{x:30*Math.sin(t*.0038),y:17*Math.sin(t*.006),a:.44*Math.sin(t*.0046)}:{x:0,y:0,a:0}
}
export function local(p,o){
 const c=Math.cos(o.a),s=Math.sin(o.a),x=p.x-o.x,y=p.y-o.y;
 return {x:x*c+y*s,y:y*c-x*s};
}
export class Trim{
 constructor(recipe=0){
  this.recipe=recipe;this.changed=0;
  this.r=Float64Array.from(dx,(_,i)=>{
   const a=angle(i);
   return 302+4*Math.sin(a*8+recipe)+6*Math.cos(a*5)+knots[recipe].reduce((v,[b,h,w])=>v+h*Math.exp((Math.cos(a-b)-1)/(w*w)),0)
  });
 }
 cut(A,B){
  let vx=B.x-A.x,vy=B.y-A.y,len=Math.hypot(vx,vy);
  // A tap is a short snip tangent to the spot, never an entire haircut.
  if(len<30){
   const l=Math.max(1,Math.hypot(A.x,A.y));vx=-A.y*158/l;vy=A.x*158/l;len=158;
   A={x:A.x-vx/2,y:A.y-vy/2};
  }
  const tx=vx/len,ty=vy/len;
  let nx=-ty,ny=tx,h=A.x*nx+A.y*ny;
  if(h<0){nx=-nx;ny=-ny;h=-h}
  if(h<181)return {safe:false,removed:[]};
  const s=A.x*tx+A.y*ty, removed=[];
  for(let i=0;i<N;i++){
   const dot=nx*dx[i]+ny*dy[i];
   if(dot<=0)continue;
   const r=h/dot,along=r*(dx[i]*tx+dy[i]*ty)-s;
   if(along<0||along>len||r>=this.r[i])continue;
   // Feather the last few hairs without straightening the rest.
   const k=clamp(Math.min(along,len-along)/22);
   const old=this.r[i],fresh=old-(old-r)*k;
   if(old-fresh<.2)continue;
   this.r[i]=fresh;removed.push({i,old,fresh});
  }
  if(removed.length)this.changed++;
  return {safe:true,removed};
 }
 rate(){
  const mean=this.r.reduce((a,b)=>a+b,0)/N;
  let sum=0,max=0,worst=0;
  this.r.forEach((v,i)=>{const e=Math.abs(v-mean);sum+=e*e;if(e>max){max=e;worst=i}});
  const rms=Math.sqrt(sum/N);
  return {mean,worst,max,rms,score:Math.round(1000*clamp(1-(1.6*rms+.41*max)/mean))/10,short:this.r[worst]<mean}
 }
}
