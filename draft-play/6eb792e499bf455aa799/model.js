'use strict';
const Lacquer=(()=>{
 const W=192,H=344,aspect=H/W,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sq=x=>x*x;
 const palette=['#962249','#394699','#8641ad','#147c80','#bf7d56','#4b2148'];
 const colors=palette.map(s=>s.slice(1).match(/../g).map(x=>parseInt(x,16)));
 const width=y=>Math.pow(Math.max(0,1-Math.pow(Math.abs(y),2.68)),.436)*(.963+.119*y-.055*sq(y));
 function inside(x,y){return Math.abs(y)<1&&Math.abs(x)<width(y)}
 function inset(x,y){y=clamp(y,-.83,.83);return [clamp(x,-width(y)+.174,width(y)-.174),y]}
 function create(){
   const paint=new Uint8Array(W*H*4),field=new Uint8Array(W*H*4),mask=new Uint8Array(W*H);
   let count=0;
   for(let j=0;j<H;j++)for(let i=0;i<W;i++){
     const k=j*W+i,b=4*k;
     if(inside(2*(i+.5)/W-1,2*(j+.5)/H-1)){mask[k]=1;count++}
     paint.set([234,170,179,0],b);field.set([91,128,128,255],b)
   }
   return {paint,field,mask,count,stones:[],coated:false,lit:false,revision:0}
 }
 // Stroke interpolation uses nail-space arc length, independent of display refresh.
 function stroke(s,mode,opt,from,to){
   let dx=to[0]-from[0],dy=(to[1]-from[1])*aspect;
   const dist=Math.hypot(dx,dy),n=Math.max(1,Math.ceil(dist/.041));
   let changed=false;
   for(let i=1;i<=n;i++)changed=stamp(s,mode,opt,from[0]+dx*i/n,from[1]+dy*i/n/aspect,dist?Math.min(1,dist/(n*.041)):1,dx/(dist||1),dy/(dist||1))||changed;
   if(changed){s.revision++;if(mode===0)s.coated=true;else s.lit=true}
   return changed
 }
 function stamp(s,mode,opt,x,y,flow,tx,ty){
   const r=mode?(opt?.40:.83):.356,ry=mode?r:.195,im=s.paint,f=s.field;
   const a=Math.max(0,Math.floor((x+1-r)*W/2)),b=Math.min(W,Math.ceil((x+1+r)*W/2)),
    c=Math.max(0,Math.floor((y+1-ry/aspect)*H/2)),d=Math.min(H,Math.ceil((y+1+ry/aspect)*H/2));
   let hit=false;
   for(let j=c;j<d;j++){
     const v=(2*(j+.5)/H-1-y)*aspect/ry,dy=v*v;
     for(let i=a;i<b;i++){
       const u=(2*(i+.5)/W-1-x)/r,q=dy+u*u,k=4*(j*W+i);
       if(q>=1)continue;
       if(mode===0){
         const col=colors[opt],sheen=.85+.15*Math.sin(2.9*i);
         const amount=clamp(5*(1-q))*.81*sheen*flow;
         if(s.mask[k/4]&&amount>.03)hit=true;
         for(let z=0;z<3;z++)im[k+z]=Math.round(im[k+z]*(1-amount)+col[z]*amount);
         im[k+3]=Math.round(im[k+3]+(255-im[k+3])*amount)
       }else{
         if(!im[k+3])continue;
         const influence=sq(1-q)*.67*flow;
         if(s.mask[k/4]&&influence>.002)hit=true;
         // Approximate flake orientation and packing in the pole's near field.
         // The middle brightens as adjacent flakes turn away; another pass can reverse it.
         // Align along the swipe, retaining a broad or fine ridge after the pole lifts.
         const side=u*ty-v*tx;
         const value=26+228*Math.exp(tx||ty?-side*side*16-q*.49:-q*8);
         f[k]=Math.round(f[k]+(value-f[k])*influence);
         f[k+1]=Math.round(f[k+1]+(128+113*(tx||ty?side*ty:u)-f[k+1])*influence);
         f[k+2]=Math.round(f[k+2]+(128+113*(tx||ty?-side*tx:v)-f[k+2])*influence)
       }
     }
   }return hit
 }
 function near(s,x,y){
   for(let i=s.stones.length-1;i>=0;i--){
     let a=s.stones[i];if(sq(x-a.x)+sq(aspect*(y-a.y))<.035)return i
   }return -1
 }
 function decorate(s,kind,x,y){if(!inside(x,y))return null;
   const [u,v]=inset(x,y),o={kind,x:u,y:v};s.stones.push(o);return o
 }
 function report(s){
   let painted=0,hi=0,lo=0,full=0,shine=0,distribution=0,light=0;
   for(let k=0;k<W*H;k++){
     if(!s.mask[k])continue;
     let a=s.paint[k*4+3]/255,f=s.field[k*4];
     painted+=a;hi+=a*clamp((f-120)/85);lo+=a*clamp((88-f)/42);
     if(f>130&&a>.45){let x=Math.floor(k%W*3/W),y=Math.floor(k/W*4/H);light|=1<<(y*3+x)}
   }
   distribution=light.toString(2).replaceAll('0','').length;
   full=Math.round(55*painted/s.count);
   shine=Math.round(25*clamp((hi+.52*lo)/(.30*s.count))+20*clamp(distribution/9));
   const score=Math.min(100,full+shine);
   return {score,full,shine,tier:score>=96?0:score>=80?1:score>=55?2:3}
 }
 return {W,H,aspect,palette,clamp,width,inside,inset,create,stroke,near,decorate,report}
})();
if(typeof module!=='undefined')module.exports=Lacquer;
