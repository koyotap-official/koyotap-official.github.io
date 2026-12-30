'use strict';
// Bowl coordinates use the inside radius as one unit. All score inputs are the
// centers of the same strips drawn in the dish. No frame or random state.
const Salad=(()=>{
 const {sin,cos,hypot,PI,abs,min,max,sqrt}=Math,TAU=2*PI,N=36;
 const clamp=(v,l=0,h=1)=>min(h,max(l,v));
 function circle(x,z,limit){
   const scale=min(1,limit/(hypot(x,z)||1));return {x:x*scale,z:z*scale};
 }
 function place(x,z){
   const p=circle(x,z,.678);
   return Array.from({length:N},(_,i)=>{
     const r=.169*sqrt((i+.5)/N),a=2.39996*i;
     return {...circle(p.x+cos(a)*r,p.z+sin(a)*r,.79),angle:a+sin(i)*.7}
   })
 }
 // A short gesture mostly slides the pile. A bigger snap fans strips out,
 // but sending everything to the wall causes it to bunch up there.
 function toss(strips,move,turn){
   const {x,z,power}=move;
   return strips.map((s,i)=>{
     const a=i*2.399963+turn*2.09+sin(i*31+turn*7)*.89;
     const drag=.62+.32*sin(i*4.43+turn*71);
     const fan=(.28+.72*sqrt(((i*13+turn*7)%N+.5)/N))*power;
     const along=power*drag*.54+fan*.85*sin(a)+max(0,power-.81)*1.4;
     const across=fan*.54*cos(a);
     let u=s.x*.86+x*along-z*across,v=s.z*.86+z*along+x*across;
     const r=hypot(u,v),limit=.78+.025*cos(i*3.4);
     if(r>limit){
       const friction=limit-min(.22,(r-limit)*.4)*(.55+.45*cos(i*17));
       u*=friction/r;v*=friction/r;
     }
     return {x:u,z:v,angle:s.angle+2.3*power*sin(i*5.16+turn)}
   });
 }
 function gesture(dx,dz,radius){
   const d=hypot(dx,dz);
   if(!Number.isFinite(d)||radius<=0||d<radius*.125)return null;
   return {x:dx/d,z:dz/d,power:clamp(d/(radius*1.05),.1,1.14)}
 }
 // Soft occupancy at 19 tasting points. Extra kelp at one spot can't pay
 // for a bare side. Also account for center bias and radial distribution.
 function judge(points){
   const samples=[{x:0,z:0}];
   for(let k=1;k<=2;k++)for(let j=0;j<6*k;j++){
     let a=(j+.5)*TAU/(6*k);
     samples.push({x:.332*k*cos(a),z:.332*k*sin(a)})
   }
   let even=0,x=0,z=0,outer=0;
   for(const t of samples){
     let dose=0;
     for(const p of points)dose+=Math.exp(-((p.x-t.x)**2+(p.z-t.z)**2)/.062);
     even+=min(1,dose/2.32)
   }
   for(const p of points){x+=p.x;z+=p.z;outer+=hypot(p.x,p.z)}
   const balance=clamp(1-hypot(x,z)/N/.57);
   const coverage=clamp(even/samples.length);
   const width=clamp(1-abs(.535-outer/N)/.35);
   const score=Math.round(clamp((.72*coverage+.18*balance+.10*width)*1.095)*100);
   return {score,kind:score>=90?'legend':score>=75?'master':score>=55?'fresh':score>=37?'rookie':'pile'}
 }
 return {place,gesture,toss,judge,clamp,circle,N}
})();
if(typeof module!=='undefined')module.exports=Salad;
