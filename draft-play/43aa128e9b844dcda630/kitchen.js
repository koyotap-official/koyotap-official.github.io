'use strict';
const Grill=(()=>{
 const {min,max,hypot,abs,sin,cos,PI}=Math;
 const clamp=(n,lo=0,hi=1)=>max(lo,min(hi,n));
 const circle=(x,z,r=.71)=>{const d=r/max(r,hypot(x,z));return {x:x*d,z:z*d}};
 const fresh=()=>Array.from({length:6},(_,id)=>({id,heat:[0,0],face:0,turns:0,
   thick:[.9,1.08,1.05,.93,1.14,.96][id],active:false,x:0,z:0,y:0,a:0,
   used:false,sauce:0,green:0,layer:id}));
 const tray=(b,v)=>({x:v.tx+((b.id%3)-1)*.613,z:v.tz+(b.id<3?-.195:.195),a:.047*cos(6.8*b.id+1)});
 function at(b,v){return b.active?b:tray(b,v)}
 function spot(list,b,plate){
   let best,dist=-1;
   for(let i=0;i<6;i++){
     let j=(i+b.id)%6,a=j*PI/3;
     let p=plate?{x:.505*sin(a),z:-.505*cos(a),a}:
       {x:j%2?.31:-.31,z:(Math.floor(j/2)-1)*.435,a:.08*sin(j*2.5)};
     const d=min(.375,...list.filter(o=>o!==b&&o.active).map(o=>hypot(o.x-p.x,o.z-p.z)));
     if(d>dist){dist=d;best=p}
   }return best
 }
 function move(list,b,p,plate){
   b.active=!!p;
   if(p){Object.assign(b,circle(p.x,p.z));b.a=p.a??b.a;
     b.layer=1+max(...list.map(o=>o.layer));b.used=true}
   if(plate)stack(list);
 }
 function stack(list){
   const placed=list.filter(b=>b.active).sort((a,b)=>a.layer-b.layer);
   for(const b of placed){
     b.y=max(0,...placed.filter(o=>o.layer<b.layer&&hypot(b.x-o.x,b.z-o.z)<.36).map(o=>o.y+.07));
   }
 }
 function contains(b,p,k=1){
   const x=p.x-b.x,z=p.z-b.z;
   return (abs(x*cos(b.a)+z*sin(b.a))/(.267*k))**5+(abs(z*cos(b.a)-x*sin(b.a))/(.155*k))**5<1
 }
 function turn(b){b.face=1-b.face;b.turns++}
 function cook(list,dt,held){
   for(const b of list)if(b.active&&b!==held){
     const flux=(1.23-.44*(b.x*b.x+b.z*b.z)+.15*sin(6*b.x+2*b.z))/b.thick;
     b.heat[1-b.face]+=flux*dt/8.9;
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
 return {fresh,circle,clamp,tray,at,move,spot,contains,turn,cook,garnish,judge}
})();
if(typeof module!=='undefined')module.exports=Grill;
