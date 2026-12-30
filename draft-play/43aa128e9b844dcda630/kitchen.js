'use strict';
const Grill=(()=>{
 const {min,max,hypot,abs,sin,cos,PI}=Math;
 const clamp=(n,lo=0,hi=1)=>max(lo,min(hi,n));
 const circle=(x,z,r=.71)=>{const d=r/max(r,hypot(x,z));return {x:x*d,z:z*d}};
 const grid=.075,cols=80,rows=48;
 // Local coordinates stay attached to the two original cut faces after every flip.
 // R and G store accumulated wire contact. Pixels correspond to 0.008 world units.
 function contact(){
   return {rgba:new Uint8Array(cols*rows*4),value:new Float32Array(cols*rows*2),rev:0}
 }
 const fresh=()=>Array.from({length:6},(_,id)=>({id,heat:[0,0],face:0,turns:0,
   thick:[.96,1.09,.92,1.13,1.04,.98][id],active:false,x:0,z:0,y:0,a:0,
   used:false,sauce:0,green:0,layer:id,print:contact()}));
 const sear=b=>clamp((b.heat[0]+b.heat[1])*.47);
 const shrink=b=>1-.132*sear(b);
 const radius=b=>.067*b.thick*(1+.125*sear(b));
 const ready=b=>b.turns>0&&min(...b.heat)>=.22;
 function tray(b,v,cooked=b.used){
   const split=v.split;
   const x=split?(cooked?.521:-.521)+(b.id%2-.5)*.417:(b.id%3-1)*.61;
   const z=split?(Math.floor(b.id/2)-1)*.35:(b.id<3?-.223:.223);
   return {x:v.tx+x,z:v.tz+z,a:.064*cos(2.84*b.id+1),scale:split?.72:1}
 }
 function at(b,v){return b.active?b:tray(b,v)}
 function insideTray(p,v,cooked){
   const x=p.x-v.tx,z=abs(p.z-v.tz);
   if(!v.split)return abs(x)<1.12&&z<.644;
   return abs(x-(cooked?.521:-.521))<.50&&z<.68
 }
 // The grip is stored in the original cut's coordinates. It survives changes
 // in thickness, orientation, contraction and tray scale.
 function gripAt(b,v,p,pitch){
   const q=at(b,v),scale=(q.scale||1)*shrink(b);
   const dx=p.x-q.x,dz=p.z-q.z+(b.y||0)/Math.tan(pitch);
   return {x:clamp((cos(q.a)*dx+sin(q.a)*dz)/scale,-.26,.26),
     z:clamp((cos(q.a)*dz-sin(q.a)*dx)/scale*(b.face?-1:1),-.152,.152)}
 }
 function pin(b,q,g){
   const size=shrink(b)*(q.scale||1),x=g.x*size,z=(b.face?-1:1)*g.z*size;
   return {x:x*cos(q.a)-z*sin(q.a),z:z*cos(q.a)+x*sin(q.a)}
 }
 function startHold(b,q,g,p,now){
   const offset=pin(b,q,g);
   return {g,dx:q.x+offset.x-p.x,dz:q.z+offset.z-p.z,t:now,last:now,
     prev:p,leanX:0,leanZ:0,speedX:0,speedZ:0,pressure:0,lift:0}
 }
 // Inertia is integrated independently of the input event rate. The free
 // ends lag a fast stroke and swing back through the resting pose.
 function holdPose(b,q,hand,p,now,reduced){
   const dt=clamp((now-hand.last)*.001,0,.12),age=max(0,(now-hand.t)*.001);
   const weight=1-.42*sear(b);
   const gain=weight*17;
   hand.speedX=clamp(hand.speedX-(p.x-hand.prev.x)*gain,-6,6);
   hand.speedZ=clamp(hand.speedZ-(p.z-hand.prev.z)*gain,-6,6);
   hand.last=now;hand.prev=p;
   const steps=max(1,Math.ceil(dt*120)),h=dt/steps;
   for(let i=0;i<steps;i++){
     hand.speedX+=(-152*hand.leanX-10*hand.speedX)*h;
     hand.speedZ+=(-152*hand.leanZ-10*hand.speedZ)*h;
     hand.leanX=clamp(hand.leanX+hand.speedX*h,-.46,.46);
     hand.leanZ=clamp(hand.leanZ+hand.speedZ*h,-.46,.46)
   }
   const t=reduced?1:clamp(age/.181);
   const lift=t*t*(3-2*t),motion=reduced?0:lift;
   const spring=motion*Math.exp(-4.2*age)*sin(20*age);
   const size=(q.scale||1)*(1-lift)+lift;
   const offset=pin(b,{a:q.a,scale:size},hand.g);
   return {x:p.x+hand.dx-offset.x,z:p.z+hand.dz-offset.z,a:q.a,size,
     y:(b.active?b.y:0)*(1-lift),lift:(.424+.087*abs(hand.g.x)/.26)*lift+.055*spring,
     bend:lift-.19*spring,g:hand.g,sx:motion*hand.leanX,sz:motion*hand.leanZ}
 }
 function landing(b,now){
   return b.active&&(!b.touchdown||now>=b.touchdown)
 }
 function service(list){
   const raw=list.some(b=>!b.used);
   return {split:raw&&list.some(b=>b.turns>0),rawOnly:raw&&!list.some(b=>b.turns>0)}
 }
 function takeOff(list,b,step){
   if(!b.active||step<2&&!ready(b))return false;
   move(list,b,null,step===2);
   return true
 }
 function startPlating(list){
   for(const b of list){b.used=b.used&&ready(b);b.active=false;b.y=0}
 }
 function spot(list,b,plate){
   let best,dist=-1;
   for(let i=0;i<6;i++){
     let j=(i+b.id)%6,a=j*PI/3;
     let p=plate?{x:.505*sin(a),z:-.505*cos(a),a}:
       {x:j%2?.31:-.31,z:(Math.floor(j/2)-1)*.447,a:.135*sin(j*2.5)};
     const d=min(.375,...list.filter(o=>o!==b&&o.active).map(o=>hypot(o.x-p.x,o.z-p.z)));
     if(d>dist){dist=d;best=p}
   }return best
 }
 function move(list,b,p,plate){
   b.active=!!p;
   if(p){Object.assign(b,circle(p.x,p.z));b.a=p.a??b.a;
     b.layer=1+max(...list.map(o=>o.layer));b.used=true}
   if(!p)b.y=0;
   if(plate)stack(list);
 }
 function stack(list){
   const placed=list.filter(b=>b.active).sort((a,b)=>a.layer-b.layer);
   for(const b of placed){
     b.y=max(0,...placed.filter(o=>o.layer<b.layer&&hypot(b.x-o.x,b.z-o.z)<.36).map(o=>o.y+radius(o)*2+.007));
   }
 }
 function contains(b,p,k=1){
   k*=b.heat?shrink(b):b.scale||1;
   const x=p.x-b.x,z=p.z-b.z;
   return (abs(x*cos(b.a)+z*sin(b.a))/(.267*k))**5+(abs(z*cos(b.a)-x*sin(b.a))/(.155*k))**5<1
 }
 function turn(b){b.face=1-b.face;b.turns++}
 function mark(b,dh){
   const f=1-b.face,px=b.print,turn=b.face?-1:1;
   const scale=shrink(b),c=cos(b.a)*scale,s=sin(b.a)*scale;
   const pitch=grid;
   for(let j=0;j<rows;j++){
     const z=((j+.5)*.008-.192)*turn,x0=b.x-z*s,z0=b.z+z*c;
     for(let i=0;i<cols;i++){
       const x=(i+.5)*.008-.32,wx=x0+x*c,wz=z0+x*s;
       const dz=wz-pitch*Math.round(wz/pitch),dx=wx-pitch*Math.round(wx/pitch);
       // Only the higher wires make full contact. The lower weave leaves broken lines.
       const bar=max(0,1-dz*dz/.000165),weave=max(0,1-dx*dx/.00009);
       if(!bar&&!weave)continue;
       const k=j*cols+i;
       const pressure=clamp(1.32-5.7*(x*x+z*z)-.33*sear(b)*abs(x)*3);
       px.value[2*k+f]+=dh*pressure*(bar*bar+.43*weave*weave);
       px.rgba[4*k+f]=min(255,Math.round(246*px.value[2*k+f]))
     }
   }
   px.rev++
 }
 function cook(list,dt,held,now=Infinity){
   if(!dt)return;
   for(const b of list)if(b!==held&&landing(b,now)){
     const seconds=min(dt,max(0,(now-(b.touchdown||0))*.001));
     if(!seconds)continue;
     const flux=(1.23-.44*(b.x*b.x+b.z*b.z)+.15*sin(6*b.x+2*b.z))/b.thick;
     const dh=flux*seconds/8.9;
     // Sample the surface as the cut contracts, even on slower displays.
     const n=min(64,Math.ceil(dh/.04));
     for(let i=0;i<n;i++){
       if(b.heat[1-b.face]<2.5)mark(b,dh/n);
       b.heat[1-b.face]+=dh/n
     }
   }
 }
 function garnish(list,p,key){
   let b=null;
   for(const o of list)if(o.active&&(!b||o.layer>b.layer)&&contains(o,p))b=o;
   if(b)b[key]++;
   return b
 }
 function judge(list){
   const plates=list.filter(b=>b.active);
   const side=h=>clamp(min((h-.12)/.69,(2.15-h)/.91));
   let score=0;
   for(const b of plates){
     const sear=side(b.heat[0])+side(b.heat[1]);
     const space=min(1,...plates.filter(o=>o!==b).map(o=>hypot(o.x-b.x,o.z-b.z)/.38));
     score+=6*sear+2*space+1.5*min(1,b.sauce/3)+7/6*min(1,b.green/2)
   }
   score=Math.round(score);
   const burnt=plates.filter(b=>max(...b.heat)>1.84).length;
   return {score,kind:score>=90?'legend':score>=70?'master':burnt>plates.length/2?'coal':score>=45?'fresh':'rookie'}
 }
 return {gripAt,pin,startHold,holdPose,landing,service,grid,cols,rows,radius,sear,shrink,ready,insideTray,takeOff,startPlating,fresh,circle,clamp,tray,at,move,spot,contains,turn,cook,garnish,judge}
})();
if(typeof module!=='undefined')module.exports=Grill;
