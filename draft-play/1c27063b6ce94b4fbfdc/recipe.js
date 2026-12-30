'use strict';
// The board, salad and score share convex pieces, drizzles and landed seed positions.
const Recipe=(()=>{
 const M=typeof Salad==='undefined'?require('./salad.js'):Salad;
 const {sin,cos,sqrt,abs,hypot,max,min,PI,exp}=Math;
 const clamp=M.clamp;
 const leaf=()=>[[-.84,-.36],[-.71,-.555],[-.28,-.63],[.42,-.62],[.76,-.5],[.865,-.26],[.85,.265],[.67,.55],[.27,.612],[-.42,.58],[-.69,.47],[-.85,.23]].map(([x,z])=>({x,z}));
 function area(p){
   let a=0;
   for(let i=0;i<p.length;i++){
     const q=p[(i+1)%p.length]; a+=p[i].x*q.z-p[i].z*q.x
   }return abs(a)*.5
 }
 const total=area(leaf());
 function center(poly){
   return poly.reduce((v,p)=>({x:v.x+p.x/poly.length,z:v.z+p.z/poly.length}),{x:0,z:0})
 }
 function stats(poly){
   const a=area(poly),c=center(poly);let edge=0,r=0;
   for(let i=0;i<poly.length;i++){
     const p=poly[i],q=poly[(i+1)%poly.length];
     edge+=hypot(p.x-q.x,p.z-q.z);r=max(r,hypot(p.x-c.x,p.z-c.z))
   }
   return {c,r,a,compact:clamp(a*16/(edge*edge))}
 }
 function blade(a,b){
   let dx=b.x-a.x,dz=b.z-a.z,d=hypot(dx,dz);
   if(d<.1){dx=0;dz=1;d=1}
   if(dz<0){dx=-dx;dz=-dz}
   const angle=Math.atan2(dx,dz),x=(a.x+b.x)/2,z=(a.z+b.z)/2;
   return {angle,x,z,nx:dz/d,nz:-dx/d}
 }
 function slice(pieces,cut){
   const signed=p=>(p.x-cut.x)*cut.nx+(p.z-cut.z)*cut.nz;
   const next=[];let touched=false;
   for(const p of pieces){
     let lo=Infinity,hi=-Infinity;
     for(const v of p){const d=signed(v);lo=min(lo,d);hi=max(hi,d)}
     if(lo>.008||hi<-.008){next.push(p);continue}
     touched=true;
     const l=[],r=[];
     for(let i=0;i<p.length;i++){
       let a=p[i],b=p[(i+1)%p.length],da=signed(a),db=signed(b);
       if(da<=1e-6)l.push(a);
       if(da>=-1e-6)r.push(a);
       if(da*db<0&&abs(da)>1e-6&&abs(db)>1e-6){
         const t=da/(da-db),v={x:a.x+t*(b.x-a.x),z:a.z+t*(b.z-a.z)};
         l.push(v);r.push(v)
       }
     }
     // Once a fleck is only a few pixels across, mince and displace it
     // locally instead of producing degenerate GPU triangles.
     if(min(area(l),area(r))>.00053&&min(-lo,hi)>.0026){
       for(const part of [l,r]){part.press=p.press||0;next.push(part)}
     }else{
       const part=p.slice(),beat=(p.press||0)+1;
       const side=lo+hi<0?-1:1,k=side*(.014+.009*sin(beat*2.4+lo));
       part.press=beat;part.dx=k*cut.nx+.008*cos(beat);part.dz=k*cut.nz+.008*sin(beat);
       next.push(part)
     }
   }
   return touched?next:pieces
 }
 function cutQuality(pieces){
   let q=0;
   for(const poly of pieces){
     const {a,compact}=stats(poly);
     const size=min(1,.192/a,a/.085);
     q+=a*size*clamp((compact-.34)/.52)
   }
   return clamp(q/total*1.10)
 }
 // Keep precise coverage at the tasting points, even after consolidating
 // old marks. Recent marks remain individual for gestures and animation.
 const samples=Array.from({length:43},(_,i)=>{
   const a=i*2.39996,r=.77*sqrt(i/42);return {x:cos(a)*r,z:sin(a)*r}
 });
 const fresh=()=>({pieces:[leaf()],oil:[],seeds:[],cuts:0,burst:0,drops:0,
   pools:new Map(),piles:new Map(),coating:new Float64Array(samples.length),garnish:new Float64Array(samples.length)});
 function addDose(total,p,width){
   for(let i=0;i<samples.length;i++){
     const q=samples[i],d=(p.x-q.x)**2+(p.z-q.z)**2;
     if(width!==.026||d<.14)total[i]+=exp(-d/width)
   }
 }
 const cell=(p,spacing)=>Math.round(p.x/spacing)+128*Math.round(p.z/spacing);
 const seedKey=p=>cell(p,.034),oilKey=p=>cell(p,.049);
 function consolidate(marks,bins,keyFor,n){
   for(const point of marks.splice(0,n)){
     const key=keyFor(point);
     const old=bins.get(key);
     if(!old){bins.set(key,{x:point.x,z:point.z,count:1,angle:point.angle});continue}
     old.count++;
     old.x+=(point.x-old.x)/old.count;
     old.z+=(point.z-old.z)/old.count
   }
 }
 const trailBatch=240;
 function drizzle(r,a,b){
   if(!b)return;
   const prev=a||b,d=hypot(prev.x-b.x,prev.z-b.z);
   if(a&&d<.042)return;
   const n=max(1,Math.ceil(d/.056));
   for(let j=1;j<=n;j++){
     const p={first:!a&&j===1,x:prev.x+(b.x-prev.x)*j/n,z:prev.z+(b.z-prev.z)*j/n};
     r.oil.push(p);r.drops++;addDose(r.coating,p,.026);
     if(r.oil.length>2*trailBatch){
       consolidate(r.oil,r.pools,oilKey,trailBatch);
       r.oil[0].first=true
     }
   }
   return b
 }
 function oilAt(r,x,z){
   let sum=0;
   function add(o){
     const d=(x-o.x)**2+(z-o.z)**2;
     if(d<.14)sum+=(o.count||1)*exp(-d/.026)
   }
   for(const o of r.pools.values())add(o);
   for(const o of r.oil)add(o);
   return sum
 }
 function quality(dose,full,weight,excess){
   let hits=0;
   for(const value of dose)hits+=min(1,value/full);
   return clamp(hits/dose.length*weight)/(1+excess+excess*excess)
 }
 function oilQuality(r){
   return quality(r.coating,1.9,1.32,max(0,r.drops-112)/135)
 }
 function sweep(t,reduced=false){
   return {x:reduced?0:.65*sin(t*2.36),z:0}
 }
 function sprinkle(r,p,time){
   const count=13,batch=r.burst++;
   for(let i=0;i<count;i++){
     const a=(i+batch*2.3)*2.39996,rad=.216*sqrt(i/count);
     const dest=M.circle(p.x+rad*cos(a),p.z+rad*sin(a),.83);
     r.seeds.push({...dest,start:time+i*7,from:p,angle:a});
     addDose(r.garnish,dest,.024)
   }
   if(r.seeds.length>40*count)consolidate(r.seeds,r.piles,seedKey,20*count)
 }
 function seedQuality(r){
   return quality(r.garnish,2.34,1.45,max(0,r.burst*13-105)/122)
 }
 function toss(r,strips,move,turn){
   const cut=cutQuality(r.pieces),coat=oilQuality(r);
   const free=M.toss(strips,move,turn);
   return strips.map((p,i)=>{
     const local=oilAt(r,p.x,p.z);
     const grip=clamp(.38+.36*cut+.18*coat+.14*min(1,local/2)-.028*max(0,local-9),.26,1);
     return {x:p.x+(free[i].x-p.x)*grip,z:p.z+(free[i].z-p.z)*grip,angle:p.angle+(free[i].angle-p.angle)*grip}
   })
 }
 function judge(r,strips){
   const even=M.judge(strips).score;
   const parts={cut:Math.round(23*cutQuality(r.pieces)),oil:Math.round(20*oilQuality(r)),
     kombu:Math.round(40*clamp((even-19)/75)),sesame:Math.round(17*seedQuality(r))};
   const score=Object.values(parts).reduce((a,b)=>a+b,0);
   const kind=score>=92?'legend':score>=77?'master':even<39?'pile':score>=53?'fresh':'rookie';
   return {score,kind,parts}
 }
 return {fresh,trailBatch,seedKey,blade,slice,area,stats,cutQuality,drizzle,oilQuality,sweep,sprinkle,seedQuality,toss,judge}
})();
if(typeof module!=='undefined')module.exports=Recipe;
