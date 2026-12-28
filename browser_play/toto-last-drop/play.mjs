// Pan space: clockwise from the right, one radius for each sampled edge vertex.
export const N=240, TAU=2*Math.PI, CAP=290, LAST=20;
export const angle=i=>TAU*i/N;
export const gauss=(d,w)=>Math.exp((Math.cos(d)-1)/(w*w));
export const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(n,b));
export const recipes=[
 [[-.72,101,.27],[2.88,65,.32],[1.27,38,.24]],
 [[1.95,83,.29],[-2.4,60,.22],[-1.6,42,.26],[.19,70,.28]],
 [[-.12,92,.36],[-1.96,83,.34],[2.08,55,.22],[.73,37,.18]]
];
export class Batter{
 constructor(recipe=0){
  this.recipe=recipe;this.left=CAP;this.changed=0;this.heat=[];
  this.r=Float64Array.from({length:N},(_,i)=>{
   const a=angle(i);
   return 298+Math.sin(5*a+recipe)*3+Math.sin(8*a)*2-recipes[recipe].reduce((s,[b,h,w])=>s+h*gauss(a-b,w),0)
  });
 }
 pour(x,y,amount,drop=false){
  amount=clamp(amount,0,this.left);if(!amount)return 0;
  this.expand(x,y,amount,drop);
  this.left-=amount;return amount;
 }
 expand(x,y,amount,drop){
  const a=Math.atan2(y,x),d=Math.hypot(x,y),aim=clamp((d-34)/145);
  const w=(drop?.182:.261)+.24*(1-aim);
  // Center pressure spreads around the existing contour without correcting dents.
  for(let i=0;i<N;i++){
   const gain=aim*gauss(angle(i)-a,w)*(.61+.39*aim)+(1-aim)*.105;
   const r=this.r[i];
   this.r[i]=Math.min(409,r+gain*amount*clamp((410-r)/75,.08,1));
  }
  this.changed++;
 }
 // Warm batter keeps flowing at the release edge. Account for heat separately
 // from the ladle so it can't drain a later pour or be cut short by Flip.
 coast(x,y,dose,start){
  if(dose<=0)return;
  this.heat.push({x,y,a:Math.atan2(y,x),start,amount:Math.min(67,dose*.82),progress:0});
 }
 settle(now){
  for(const h of this.heat){
   const u=clamp((now-h.start)/610),progress=1-(1-u)**2;
   if(progress>h.progress)this.expand(h.x,h.y,h.amount*(progress-h.progress),false);
   h.progress=progress;
  }
  if(this.heat.length)this.heat=this.heat.filter(h=>h.progress<1);
 }
 rate(){
  // Least-squares geometric circle. Refit the center so a round off-center pour also scores 100.
  let cx=0,cy=0,mean=0,rms=0,worst=0,index=0;
  for(let k=0;k<6;k++){
   let u=0,v=0,s=0;
   for(let i=0;i<N;i++){
    const a=angle(i),x=this.r[i]*Math.cos(a)-cx,y=this.r[i]*Math.sin(a)-cy;
    const rad=Math.hypot(x,y);
    u+=rad*Math.cos(a);v+=rad*Math.sin(a);s+=rad;
   }
   mean=s/N;if(k<5){cx+=2*u/N;cy+=2*v/N}
  }
  for(let i=0;i<N;i++){
   const a=angle(i),err=Math.abs(Math.hypot(this.r[i]*Math.cos(a)-cx,this.r[i]*Math.sin(a)-cy)-mean);
   rms+=err*err;
   if(err>worst){worst=err;index=i}
  }
  rms=Math.sqrt(rms/N);
  return {cx,cy,mean,rms,worst,index,score:Math.round(1000*clamp(1-(1.85*rms+.41*worst)/mean))/10};
 }
}
