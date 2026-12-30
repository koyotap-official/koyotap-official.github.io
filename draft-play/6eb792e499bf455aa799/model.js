'use strict';
const Lacquer=(()=>{
 const W=288,H=516,aspect=H/W,N=W*H,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sq=x=>x*x;
 // Sheer jelly, velvety opaque, glitter and magnetic gel, each with a distinct palette.
 const palette=[
   '#fff6e8','#f9cabe','#f494a5','#de7189','#c64962','#ad4655','#875064','#a483ce',
   '#fbf2e4','#d1a89a','#a2746d','#b83343','#671733','#413452','#216559','#182640',
   '#fff5e9','#f1bd84','#d78484','#cf6da0','#8657bd','#45619c','#15878b','#42445c',
   '#ae766a','#92204e','#86164c','#5e1e65','#3a499f','#0b6a69','#58455c','#211432'
 ];
 const colors=palette.map(s=>s.slice(1).match(/../g).map(x=>parseInt(x,16)));
 const width=y=>Math.pow(Math.max(0,1-Math.pow(Math.abs(y),2.68)),.436)*(.963+.119*y-.055*sq(y));
 function inside(x,y){return Math.abs(y)<1&&Math.abs(x)<width(y)}
 function inset(x,y,size=1){
   const d=.155*size+.018;y=clamp(y,-.977+d*.59,.977-d*.59);
   const r=Math.max(.04,width(y)-d);
   return [clamp(x,-r,r),y]
 }
 const xs=Float32Array.from({length:W},(_,i)=>(2*i+1)/W-1),ys=Float32Array.from({length:H},(_,j)=>((2*j+1)/H-1)*aspect);
 const mask=new Uint8Array(N);let count=0;
 for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(inside(xs[i],ys[j]/aspect)){mask[j*W+i]=1;count++}
 const layer=()=>new Uint8Array(4*N);
 function create(){
   const s={paint:layer(),field:layer(),finish:layer(),order:layer(),cover:layer(),wet:new Uint8Array(N),mask,count,stones:[],tapes:[],revision:0,base:false,coated:false,top:false,lit:false,magnetic:0};
   for(let b=0;b<4*N;b+=4){
     s.paint[b]=242;s.paint[b+1]=180;s.paint[b+2]=187;
     s.field[b]=104;s.field[b+1]=128;s.field[b+2]=128
   }
   return s
 }
 function begin(s){s.wet.fill(0)}
 // The protected pixels never receive paint. Colour on the disposable tape has its own texture.
 function rebuild(s){
   const v=s.cover;v.fill(0);
   for(const tape of s.tapes){
     const {kind,x,y,size,angle}=tape,cs=Math.cos(angle),sn=Math.sin(angle),r=size*.38;
     for(let j=0;j<H;j++){
       const dy=ys[j]-y*aspect;
       for(let i=0;i<W;i++){
         const dx=xs[i]-x,b=(j*W+i)*4;
         const u=(cs*dx+sn*dy)/r,w=(-sn*dx+cs*dy)/r;
         let hit;
         if(kind===0)hit=Math.abs(w)<.46;
         if(kind===1)hit=w>=-.22*u*u;
         if(kind===2||kind===4){
           const a=Math.atan2(u,-w),c=Math.abs(a-Math.round(a*5/(2*Math.PI))*2*Math.PI/5);
           hit=Math.sqrt(u*u+w*w)*Math.cos(1.17-c)<.394;
           if(kind===4)hit=!hit
         }
         if(kind===3){const yy=-w+.13,h=u*u+yy*yy-1;hit=h*h*h<=u*u*yy*yy*yy}
         if(hit)v[b+3]=255
       }
     }
   }
   s.revision++
 }
 function tape(s,kind,x,y,size=1,angle=0){
   const z={kind,x,y,size,angle};s.tapes.push(z);rebuild(s);return z
 }
 function peel(s){s.tapes.length=0;rebuild(s)}
 const mix=(a,b,t)=>Math.round(a+(b-a)*t);
 // Integrate a swept oval brush, retaining the peak deposit within a single pass.
 // A fresh pass deposits another translucent layer. Pointer event density doesn't determine opacity.
 function brush(s,stage,opt,from,to,radius=.376){
   const [x,y]=from,Y=y*aspect,dx=to[0]-x,dy=(to[1]-y)*aspect,k=1.46,ds=dx*dx+dy*dy*k*k;
   const a=Math.max(0,Math.floor((1+x+Math.min(0,dx)-radius)*W/2)),b=Math.min(W,Math.ceil((1+x+Math.max(0,dx)+radius)*W/2));
   const c=Math.max(0,Math.floor((aspect+Y+Math.min(0,dy)-radius/k)*W/2)),d=Math.min(H,Math.ceil((aspect+Y+Math.max(0,dy)+radius/k)*W/2));
   const kind=opt>>3,col=colors[opt],density=stage===1?[.36,.999,.84,.955][kind]:1;
   const p=s.paint,f=s.field,z=s.finish,v=s.cover;
   let hit=false,touch=false;
   for(let j=c;j<d;j++){
     const w=ys[j]-Y;
     for(let i=a;i<b;i++){
       const u=xs[i]-x,t=ds?clamp((u*dx+w*dy*k*k)/ds):0,q=(sq(u-t*dx)+sq((w-t*dy)*k))/(radius*radius);
       if(q>=1)continue;
       const n=j*W+i,m=n*4;
       const m0=s.wet[n],m1=Math.round(255*density*clamp((1-q)*6.5)*(.987+.013*Math.cos(i*2.034)));
       if(m1<=m0)continue;
       s.wet[n]=m1;const amount=(m1-m0)/(255-m0);
       if(stage===0||stage===3){
         const slot=m+(stage===3?1:0);
         z[slot]=mix(z[slot],255,amount)
       }else{
         if(v[m+3]){
           for(let ch=0;ch<3;ch++)v[m+ch]=mix(v[m+ch],col[ch],amount);
           touch=true;continue
         }
         const opacity=p[m+3]/255,alpha=opacity+(1-opacity)*amount,frac=amount/alpha;
         for(let ch=0;ch<3;ch++)p[m+ch]=mix(p[m+ch],col[ch],frac);
         p[m+3]=Math.round(255*alpha);
         z[m+2]=mix(z[m+2],kind===2?255:0,frac);z[m+3]=mix(z[m+3],kind===1?255:0,frac);
         const old=f[m+3];f[m+3]=mix(old,kind===3?255:0,frac);
         if(mask[n])s.magnetic+=Number(f[m+3]>24)-Number(old>24);
         s.order[m]=mix(s.order[m],0,frac);
         if(kind===3){
           f[m]=mix(f[m],104,frac);f[m+1]=mix(f[m+1],128,frac);f[m+2]=mix(f[m+2],128,frac)
         }
       }
       if(mask[n]&&m1>15)hit=true
     }
   }
   if(hit||touch)s.revision++;
   if(hit)s[stage===0?'base':stage===3?'top':'coated']=true;
   return hit||touch
 }
 // Reduced thin-film model. A moving pole aligns flake normals across its path.
 // Transfer mobile pigment to adjacent texels toward the field maximum, conserving the
 // amount on the nail and respecting unpainted regions, tape and the boundary.
 function magnet(s,opt,from,to,height=.24,rotation=0){
   if(!s.magnetic)return false;
   const dx=to[0]-from[0],dy=(to[1]-from[1])*aspect,len=Math.hypot(dx,dy);
   const a=(len>.0001?Math.atan2(dy,dx):-.61)+rotation,tx=Math.cos(a),ty=Math.sin(a);
   const strength=1/(1+height*height*4.9),radius=(opt?.49:.91)*(.9+height*.72);
   const n=Math.max(1,Math.ceil(len/(radius*.102))),power=strength*(len?Math.min(1,len/(n*radius*.096)):1);
   let hit=false;
   const f=s.field,sp=radius*W*.5,sn=1/radius;
   for(let j0=1;j0<=n;j0++){
     const x=from[0]+dx*j0/n,y=from[1]*aspect+dy*j0/n;
     const u0=(x+1)*W/2,v0=(y+aspect)*W/2;
     const i0=Math.max(0,Math.floor(u0-sp)),i1=Math.min(W,Math.ceil(u0+sp)),j1=Math.min(H,Math.ceil(v0+sp));
     for(let j=Math.max(0,Math.floor(v0-sp));j<j1;j++){
       const v=(ys[j]-y)*sn;
       for(let i=i0;i<i1;i++){
         const u=(xs[i]-x)*sn,q=u*u+v*v,k=j*W+i,m=k*4;
         if(q>1||!mask[k]||f[m+3]<24||s.cover[m+3])continue;
         const side=v*tx-u*ty,axis=u*tx+v*ty;
         const fall=power*sq(1-q)*.52;
         if(fall<.003)continue;
         s.order[m]=mix(s.order[m],255,fall*.84);
         const polar=side/Math.sqrt(.13+.29*height*height+side*side);
         const vx=-ty*polar+tx*axis*.12,vy=tx*polar+ty*axis*.12;
         f[m+1]=mix(f[m+1],128+vx*121,fall);f[m+2]=mix(f[m+2],128+vy*121,fall);
         const step=side>0?-1:1;
         const nb=k+(Math.abs(tx)>Math.abs(ty)?step*Math.sign(tx)*W:-step*Math.sign(ty)),m2=nb*4;
         if(Math.abs(side)>.014&&mask[nb]&&f[m2+3]>24&&!s.cover[m2+3]){
           const transfer=Math.min(255-f[m2],Math.round(Math.max(0,f[m]-49)*fall*.36));
           f[m]-=transfer;f[m2]+=transfer
         }
         hit=true
       }
     }
   }
   if(hit){s.lit=true;s.revision++}return hit
 }
 function near(s,x,y){
   for(let i=s.stones.length-1;i>=0;i--){
     const a=s.stones[i];if(sq(x-a.x)+sq(aspect*(y-a.y))<sq(.126*a.size+.044))return i
   }return -1
 }
 function decorate(s,kind,x,y,size=1,angle=0){
   if(!inside(x,y))return null;
   const [u,v]=inset(x,y,size),o={kind,x:u,y:v,size,angle};s.stones.push(o);return o
 }
 return {W,H,aspect,palette,clamp,width,inside,inset,create,begin,brush,magnet,tape,peel,rebuild,near,decorate}
})();
if(typeof module!=='undefined')module.exports=Lacquer;
