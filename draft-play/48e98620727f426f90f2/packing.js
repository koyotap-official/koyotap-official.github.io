'use strict';
const Packing=(()=>{
 const W=24,H=26;
 const names=['meal','beans','berries','peach','ice','fish'];
 // Width, length, starting x/y/rotation, one possible solution.
 // The bento's footprint is always 12:11. Other foods vary by round.
 const levels=[
  [[12,11,null,[13,14,1]],[13,10,[0,0,0],[0,0,0]],[11,8,[13,0,0],[13,0,0]],
   [11,6,[18,8,3],[13,8,0]],[13,7,[0,10,0],[0,10,0]],[13,9,[3,17,0],[0,17,0]]],
  [[12,11,null,[0,15,0]],[14,10,[0,0,0],[0,0,0]],[10,10,[14,0,0],[14,0,0]],
   [16,7,[0,19,0],[12,10,1]],[12,5,[0,12,0],[0,10,0]],[16,5,[19,10,1],[19,10,1]]],
  [[12,11,null,[0,0,1]],[13,10,[11,0,0],[11,0,0]],[11,8,[0,0,1],[0,12,0]],
   [11,6,[0,13,1],[0,20,0]],[13,6,[11,10,0],[11,10,0]],[13,10,[8,16,0],[11,16,0]]],
  [[12,11,null,[12,0,0]],[12,11,[0,0,0],[0,0,0]],[10,9,[14,2,0],[14,11,0]],
   [15,7,[7,19,0],[7,11,1]],[10,6,[14,11,0],[14,20,0]],[15,7,[0,11,1],[0,11,1]]]
 ];
 const clamp=(v,l=0,h=1)=>Math.max(l,Math.min(v,h));
 function rect(id,w,h,x,y,q=0,out=false){
   return {id,w,h,x,y,q,out,dx:q%2?h:w,dy:q%2?w:h}
 }
 const make=(p,x,y,q=p.q,out=false)=>rect(p.id,p.w,p.h,x,y,q,out);
 const mid=p=>({x:p.x+p.dx/2,y:p.y+p.dy/2});
 function fresh(round=0,solved=false){
   const index=round%levels.length;
   const items=levels[index].map(([w,h,start,end],id)=>{
     const a=solved?end:start;
     return a?rect(id,w,h,...a):rect(id,w,h,6,0,0,true)
   });
   return {items,round,moves:0,bumps:0,order:[1,2,3,4,5,0]}
 }
 function cross(p,q){
   if(p.id===q.id||p.out!==q.out)return null;
   const x=Math.max(p.x,q.x),y=Math.max(p.y,q.y),w=Math.min(p.x+p.dx,q.x+q.dx)-x,h=Math.min(p.y+p.dy,q.y+q.dy)-y;
   return w>0&&h>0?{x,y,w,h}:null
 }
 const inside=p=>!p.out&&p.x>=0&&p.y>=0&&p.x+p.dx<=W&&p.y+p.dy<=H;
 function blockers(state){
   const errors=[];
   for(const p of state.items){
     if(!inside(p))errors.push({p});
     else for(const q of state.items)if(p.id<q.id){const area=cross(p,q);if(area)errors.push({p,q,area})}
   }
   return errors
 }
 function clear(state,p){return state.items.every(q=>!cross(p,q))}
 // A very small snap radius absorbs touch imprecision without solving a row.
 function place(s,p,cx,cy,q=p.q,out=false){
   const base=make(p,0,0,q,out),w=base.dx,h=base.dy;
   if(out){
     const rest=s.items.filter(r=>r.id!==p.id&&r.out);
     if(rest.length===0)return make(p,(W-w)/2,0,q,true);
     const side=rest[0].x+rest[0].dx/2<W/2?1:-1;
     return make(p,side>0?W-w+1:-1,0,q,true)
   }
   const u=clamp(cx-w/2,0,W-w),v=clamp(cy-h/2,0,H-h);
   let result=make(p,Math.round(u),Math.round(v),q),best=2.24;
   for(let x=Math.ceil(u-2.25);x<=u+2.25;x++)for(let y=Math.ceil(v-2.25);y<=v+2.25;y++){
     const a=make(p,x,y,q),d=Math.hypot(x-u,y-v);
     if(d<=best&&inside(a)&&clear(s,a)){best=d;result=a}
   }
   return result
 }
 function turn(s,p){
   const c=mid(p);
   return place(s,p,c.x,c.y,p.q+1,p.out)
 }
 function commit(s,p){
   const old=s.items[p.id],rest=s.items.filter(q=>q.out&&q.id!==p.id);
   if(p.out&&rest.length>=2&&!old.out)return false;
   if(p.x!==old.x||p.y!==old.y||p.q!==old.q||p.out!==old.out)s.moves++;
   if(p.out&&rest.length===1)rest[0].x=p.x<0?W-rest[0].dx+1:-1;
   if(!p.out&&rest.length===1)rest[0].x=(W-rest[0].dx)/2;
   s.items[p.id]=p;
   s.order=s.order.filter(id=>id!==p.id).concat(p.id);
   return true
 }
 function depth(s){
   const z=[];
   for(const i of s.order){
     const p=s.items[i];z[i]=0;
     for(const j of s.order){
       if(j===i)break;
       if(cross(p,s.items[j]))z[i]=Math.max(z[i],z[j]+1)
     }
   }
   return z
 }
 function award(s){
   if(blockers(s).length)return null;
   const score=Math.max(55,100-3*Math.max(0,s.moves-[6,6,7,8][s.round%4])-4*s.bumps);
   return {score,kind:score===100?'legend':score>=90?'master':score>=73?'fresh':'rookie'}
 }
 return {fresh,mid,inside,cross,clear,blockers,place,turn,commit,depth,award,clamp,names,W,H}
})();
if(typeof module!=='undefined')module.exports=Packing;
