// Geometry units in the orthographic view, y up. Sampling the clean 1024 x 1536 coat atlas.
import * as T from '../../assets/toto-week-20261217/vendor/three.module.js';
import {clamp,dx,dy,angle,tau,N} from './play.mjs?v=20261229-3d';
export const pi=Math.PI, {cos,sin,pow,abs,sqrt,max,min,exp}=Math;
export const mix=(a,b,t)=>a+(b-a)*t;
export function ease(a,b,x){const k=clamp((x-a)/(b-a));return k*k*(3-2*k)}
export function random(seed){
 return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
}
export function grid(cols,rows){
 const g=new T.BufferGeometry(),n=(cols+1)*(rows+1),indices=[];
 for(const [name,size] of [['position',3],['color',3],['uv',2]])g.setAttribute(name,new T.BufferAttribute(new Float32Array(n*size),size));
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
  const i=y*(cols+1)+x,b=i+cols+1;indices.push(i,i+1,b,b,i+1,b+1)
 }
 g.setIndex(indices);
 g.fill=(sample,changed=null,first=0)=>{
  const {position:p,color:c,uv}=g.attributes;
  for(let j=first,k=first*(cols+1);j<=rows;j++)for(let i=0;i<=cols;i++,k++){
   if(changed&&!changed[i%cols])continue;
   const [x,y,z,u=x+512,v=710-y,lum=1]=sample(i/cols,j/rows,i,j);
   p.setXYZ(k,x,y,z);uv.setXY(k,u/1024,1-v/1536);c.setXYZ(k,lum,lum,lum)
  }
  p.needsUpdate=c.needsUpdate=uv.needsUpdate=true;g.computeVertexNormals();g.boundingSphere=null;return g
 };
 return g;
}
export function piece(parent,geometry,material){
 const m=new T.Mesh(geometry,material);parent.add(m);return m
}
// Tangent ribbons with per-strand curl, tip taper and varied highlight.
// Entire sections move with their roots, including the tufts cut off the coat.
export function fibres(parent,mat,count,seed,root,segments=4,bands=1){
 const g=new T.BufferGeometry(),idx=[];
 const n=count*(segments+1)*2,p=new T.BufferAttribute(new Float32Array(n*3),3),
 uv=new T.BufferAttribute(new Float32Array(n*2),2),c=new T.BufferAttribute(new Float32Array(n*3),3);
 g.setAttribute('position',p);g.setAttribute('color',c);g.setAttribute('uv',uv);
 for(let i=0,k=0;i<count;i++,k+=2)for(let j=0;j<segments;j++,k+=2)idx.push(k,k+1,k+2,k+2,k+1,k+3);
 g.setIndex(idx);const m=piece(parent,g,mat);
 // Group the editable fringe by radial lock. Each group has a stable
 // generator, so restoring a lock also restores its individual flyaways.
 const stride=(segments+1)*2;
 function build(changed=null){
  for(let band=0;band<bands;band++){
   if(changed&&!changed[band])continue;
   const start=Math.floor(band*count/bands),end=Math.floor((band+1)*count/bands);
   const rnd=random(seed+Math.imul(band,0x9e3779b1));
   if(changed)for(const attr of [p,uv,c]){
    attr.addUpdateRange(start*stride*attr.itemSize,(end-start)*stride*attr.itemSize)
   }
   for(let i=start,k=start*stride;i<end;i++){
   const [x,y,z,a,length,bend,width,u,v,light=1,dz=0]=root(rnd,i,band);
   const l=light*(.72+rnd()*.58),s=sin(a),d=cos(a),lean=(rnd()-.5)*.48,bow=length*(.04+rnd()*.14);
   for(let j=0;j<=segments;j++){
    const t=j/segments,r=t*length,h=t*(bend*(1-t)+lean*r);
    const ox=x+r*d-s*h,oy=y+r*s+d*h,oz=z+sin(t*pi)*bow+t*dz,w=width*(1.02-t*t)*.5;
    const shade=l*(.85+.34*t);
    for(const side of [-1,1]){
     p.setXYZ(k,ox-side*s*w,oy+side*d*w,oz);
     uv.setXY(k,u/1024,1-v/1536);c.setXYZ(k,shade,shade,shade);k++;
    }
   }
  }
  }
  p.needsUpdate=uv.needsUpdate=c.needsUpdate=true;g.boundingSphere=null
 };
 build();m.rebuild=build;return m;
}
const bump=(x,y,w,h)=>exp(-(x*x/(w*w)+y*y/(h*h)));
// Keeping the muzzle, eyelids and nose independent of the trim samples
// prevents a short cut on one cheek from moving the animal's face.
export function muzzle(x,y){
 const eyes=bump(x+138,y-55,42,42)+bump(x-121,y-72,42,42);
 const lips=bump(x,y+86,91,27),bridge=bump(x+2,y-7,48,44);
 return 249*sqrt(max(0,1-(x*x+y*y)/115600))
   +eyes*26+bridge*56+47*bump(x,y+3,86,87)
   +38*bump(abs(x)-57,y+35,64,44)-lips*11+53*bump(x-3,y+121,59,57)
}
const base=217;
function coatPoint(i,r,limit,rear=false) {
 const vx=dx[i],vy=-dy[i],x=vx*r,y=vy*r;
 if(r<=base&&!rear)return [x,y,muzzle(x,y),512+x,710-y,1];
 const t=clamp((r-base)/(limit-base));
 // Longer hair changes the silhouette and the depth of the actual cut plane.
 const z=rear?-183*sqrt(max(0,1-(r/limit)**2)):
   muzzle(base*vx,base*vy)*sqrt(max(0,1-t*(.42+.58*t)))+(limit-332)*.22*sin(pi*t);
 const lock=sin(angle(i)*29+1.8*t)*sin(angle(i)*12-t);
 const maxTex=vy<0?min(429,321/max(.01,-vy)):min(418,380/max(.1,vy),365+52*abs(vy));
 const d=rear?max(222,min(r,maxTex)):r-max(0,r-maxTex)*.94;
 const u=512+vx*d,v=710-vy*d;
 return [x,y,z+5*lock*t*(1-t),u,v,(rear?.66:1)-.20*t*t+.07*lock*t]
}
export function makeCoat(group,mat,strand,coat){
 let radii=coat.r,remember=coat,rev=coat.revision;
 const rendered=coat.r.slice(),changed=new Uint8Array(N);
 const inner=49,outer=24,rear=14;
 const g=grid(N,inner+outer+rear);
 function shape(mask=null){
  g.fill((a,b,i,j)=>{
   i=i%N;const r=radii[i];
   if(j<=inner)return coatPoint(i,base*(j/inner),r);
   if(j<=inner+outer)return coatPoint(i,mix(base,r,sin((j-inner)*pi/(outer*2))),r);
   return coatPoint(i,r*cos((j-inner-outer)*pi/(2*rear)),r,true);
  },mask,mask?inner+1:0)
 }
 shape();piece(group,g,mat);
 const fringe=fibres(group,strand,8400,31313,(rand,index,i)=>{
  const a=-angle(i),limit=radii[i],f=rand(),l=rand();
  const height=limit-base,wild=ease(342,417,limit);
  const r=limit-height*.76*f*f;const point=coatPoint(i,r,limit);
  const wave=sin(15*a+f)*.34+sin(a*28)*.1;
  const len=min(32+l*78,limit-r+3+l*(9+wild*37));
  const vx=dx[i],vy=-dy[i],jitter=(rand()-.5)*6;
  return [point[0]-vy*jitter,point[1]+vx*jitter,point[2]+rand()*5,a+wave-.22*vx+(rand()-.5)*.37,
   len,-wave*len*.8+(rand()-.5)*28,1.05+rand()*1.05,point[3],point[4],.99+.15*vy,-min(point[2]*.8,len*.76)]
 },4,N);
 return next=>{
  if(next===remember&&next.revision===rev)return;
  radii=next.r;remember=next;rev=next.revision;
  for(let i=0;i<N;i++)changed[i]=radii[i]!==rendered[i]?1:0;
  if(changed.includes(1)){shape(changed);fringe.rebuild(changed);rendered.set(radii)}
 };
}
// Cut sections follow their source cross section, tumble, then settle on the table.
export function clippings(scene,mat){
 const parts=[];
 function clear(){
  for(const {body} of parts){body.removeFromParent();body.geometry.dispose()}parts.length=0
 }
 function snip(hit){
  const {removed,o,when}=hit,rnd=random(Math.floor(when));
  const sorted=removed.slice().sort((a,b)=>a.i-b.i);
  for(let i=0;i<sorted.length;){
   let n=i+1;
   while(n<sorted.length&&sorted[n].i===sorted[n-1].i+1&&n<i+4)n++;
   const group=sorted.slice(i,n),m=group[group.length>>1],a=angle(m.i)+o.a,r=(m.fresh+m.old)*.5;
   i=n;if(m.old-m.fresh<2)continue;
   const cx=r*dx[m.i],cy=-r*dy[m.i];
   const g=grid(8,7).fill((u,v)=>{
    const k=group[min(group.length-1,Math.floor(u*group.length))];
    const d=mix(k.fresh,k.old,v),pt=coatPoint(k.i,d,k.old);
    const b=angle(group[0].i)+(group.length*u-.5)*tau/N;
    const q=(.08+.92*sin(pi*v)**.57);
    const da=(b-angle(m.i))*q+.036*sin(v*pi)*sin(m.i)+.006*sin(30*u+v);
    return [d*cos(angle(m.i)+da)-cx,-d*sin(angle(m.i)+da)-cy,sin(pi*u)*9+3*sin(v*7),pt[3],pt[4],1.12]
   });
   const body=piece(scene,g,mat);
   parts.push({body,when,x:o.x+r*cos(a),y:-o.y-r*sin(a),vx:cos(a)*(76+rnd()*116)+(rnd()-.5)*215,
    vy:105+rnd()*190-sin(a)*55,z:395+rnd()*38,w:(rnd()-.5)*9,a:o.a,floor:-573-rnd()*30});
  }
  while(parts.length>64){const {body}=parts.shift();body.removeFromParent();body.geometry.dispose()}
 }
 function update(time){
  for(const k of parts){
   const t=max(0,(time-k.when)/1000);
   const dt=min(t,(k.vy+sqrt(k.vy**2+2*2080*max(0,k.y-k.floor)))/2080);
   k.body.position.set(k.x+k.vx*dt,k.y+k.vy*dt-1040*dt*dt,k.z+dt*21);
   k.body.rotation.set(k.w*dt*.43,dt*1.9,-k.a+k.w*dt);
   const f=(1-.75*ease(.08,.84,dt))*(1-ease(.1,.45,t-dt));
   k.body.scale.setScalar(f)
  }
  if(parts.length&&time-parts.at(-1).when>1900)clear();
 }
 return {clear,snip,update}
}
