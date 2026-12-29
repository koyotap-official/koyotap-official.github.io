'use strict';
// Freehand star-tip piping. Coordinates stay on the pastry, including when
// the plate turns for comparison. Each separate press has two closed ends.
function makeSwirl(T){
 const root=new T.Group(),tau=2*Math.PI;
 const {sin,cos,sqrt,hypot,min,max}=Math;
 const sat=t=>min(1,max(0,t));
 const smooth=t=>(t=sat(t),t*t*(3-2*t));
 const icing=new T.MeshStandardMaterial({
  vertexColors:true,side:T.DoubleSide,roughness:.38,emissive:0x2a1c09
 });
 const mesh=new T.Mesh(new T.BufferGeometry(),icing);
 mesh.name='Crème • hand-piped folds';
 mesh.receiveShadow=mesh.castShadow=true;mesh.frustumCulled=false;
 root.add(mesh);root.visible=false;

 // The support map contains cream only. This lets the lid land on actual
 // ridges and lets subsequent passes rise over a previous strand.
 const cells=161,step=7,mid=(cells-1)/2;
 const heights=new Float32Array(cells*cells);
 function heightAt(x,z){
  const u=x/step+mid,v=z/step+mid,i=Math.floor(u),j=Math.floor(v);
  if(i<0||j<0||i>=cells-1||j>=cells-1)return 0;
  const k=j*cells+i,s=u-i,t=v-j;
  return (1-t)*((1-s)*heights[k]+s*heights[k+1])+t*((1-s)*heights[k+cells]+s*heights[k+cells+1])
 }
 function stamp(x,z,r,base,h,flower){
  const u=x/step+mid,v=z/step+mid,R=r/step;
  const lo=max(0,Math.ceil(u-R)),hi=min(cells-1,Math.floor(u+R));
  for(let j=max(0,Math.ceil(v-R));j<=min(cells-1,v+R);j++){
   const d=(j-v)**2;
   for(let i=lo;i<=hi;i++){
    const r2=((i-u)**2+d)/(R*R);
    if(r2>=1)continue;
    const k=j*cells+i;
    const w=flower?1-.83*Math.pow(r2,.40):.47+.53*sqrt(1-r2);
    heights[k]=max(heights[k],base+h*w)
   }
  }
 }
 const ring=n=>Array.from({length:n},(_,i)=>{
  const a=tau*i/n;
  return {x:cos(a),z:sin(a),c:cos(a*8),s:sin(a*8)}
 });
 const petals=ring(64),flutes=ring(32);
 // Expand buffers only when needed. A single draw covers all the curls,
 // with no indices across a lifted nozzle.
 let capacity=0,position,color,normal,index,cursor,tri,peak;
 function reserve(size){
  if(size<=capacity)return;
  capacity=2**Math.ceil(Math.log2(max(2048,size)));
  mesh.geometry.dispose();
  const geometry=mesh.geometry=new T.BufferGeometry();
  const attr=()=>new T.BufferAttribute(new Float32Array(3*capacity),3).setUsage(T.DynamicDrawUsage);
  position=attr();color=attr();normal=attr();
  index=new T.BufferAttribute(capacity>65536?new Uint32Array(6*capacity):new Uint16Array(6*capacity),1).setUsage(T.DynamicDrawUsage);
  geometry.setIndex(index);geometry.setAttribute('position',position);geometry.setAttribute('normal',normal);geometry.setAttribute('color',color)
 }
 function vertex(x,y,z,light){
  peak=max(peak,y);
  position.setXYZ(cursor,x,max(-1,y),z);
  color.setXYZ(cursor++,1.09*light,.818*light,.482*light)
 }
 function connect(n){
  const start=cursor-2*n,idx=index.array;
  for(let a=start;a<start+n;a++){
   const b=a===start+n-1?start:a+1;
   idx[tri++]=a;idx[tri++]=a+n;idx[tri++]=b;
   idx[tri++]=b;idx[tri++]=a+n;idx[tri++]=b+n
  }
 }
 function publish(){
  position.count=normal.count=color.count=cursor;index.count=tri;
  mesh.geometry.setDrawRange(0,tri);
  mesh.geometry.computeVertexNormals();
  for(const attr of [position,color,normal,index]){
   attr.clearUpdateRanges();attr.addUpdateRange(0,attr.count*attr.itemSize);attr.needsUpdate=true
  }
 }
 // The soft stamps above approximate contact while the strand is moving.
 // For later lid placement, sample the actual fluted surface from above.
 function mapSurface(){
  heights.fill(0);
  const v=position.array,f=index.array;
  for(let t=0;t<tri;t+=3){
   const a=f[t]*3,b=f[t+1]*3,c=f[t+2]*3;
   const x=v[a]/step+mid,z=v[a+2]/step+mid;
   const bx=(v[b]-v[a])/step,bz=(v[b+2]-v[a+2])/step;
   const cx=(v[c]-v[a])/step,cz=(v[c+2]-v[a+2])/step;
   const area=bx*cz-bz*cx;
   if(Math.abs(area)<1e-7)continue;
   const left=max(0,Math.ceil(x+min(0,bx,cx))),right=min(cells-1,Math.floor(x+max(0,bx,cx)));
   const front=max(0,Math.ceil(z+min(0,bz,cz))),back=min(cells-1,Math.floor(z+max(0,bz,cz)));
   for(let j=front;j<=back;j++)for(let i=left;i<=right;i++){
    const u=((i-x)*cz-(j-z)*cx)/area,w=(bx*(j-z)-bz*(i-x))/area;
    if(u<0||w<0||u+w>1)continue;
    const h=v[a+1]*(1-u-w)+v[b+1]*u+v[c+1]*w,k=j*cells+i;
    heights[k]=max(heights[k],h)
   }
  }
 }
 // A pause in a stream of pointer events is not a new rosette. Use the
 // whole press to distinguish a held spot from a continuous ribbon.
 function split(strokes,scale){
  const pieces=[];let length=0;
  for(const points of strokes){
   if(points.length<2)continue;
   const first=points[0],last=points.at(-1),path=[first];
   let span=0;
   for(const b of points){
    const a=path.at(-1),d=hypot(b.x-a.x,b.z-a.z);
    if(d<7*scale)continue;
    path.push(b);span+=d
   }
   if(span<14*scale){
    const ms=last.t-first.t;
    if(ms>0)pieces.push({x:first.x,z:first.z,ms,rows:ms<175?16:ms<850?26:42})
   }else{
    const end=path.at(-1),d=hypot(last.x-end.x,last.z-end.z);
    if(d>.5){path.push(last);span+=d}
    else path[path.length-1]={...end,t:last.t};
    length+=span;pieces.push({path})
   }
  }
  // Arc length drives the tessellation independently of event frequency.
  const spacing=max(10*scale,length/960);
  let size=0;
  for(const piece of pieces){
   if(piece.path){
    piece.samples=resample(piece.path,spacing,scale);
    size+=(piece.samples.length+5)*flutes.length
   }else size+=(piece.rows+1)*petals.length
  }
  reserve(size);
  return pieces
 }
 function resample(path,spacing,scale){
  const distances=[0];
  for(let j=1;j<path.length;j++){
   const a=path[j-1],b=path[j];
   distances.push(distances[j-1]+hypot(b.x-a.x,b.z-a.z))
  }
  const span=distances.at(-1),count=max(3,Math.ceil(span/spacing)),samples=[];
  let k=1;
  for(let j=0;j<=count;j++){
   const d=span*j/count;
   while(k<path.length-1&&distances[k]<d)k++;
   const a=path[k-1],b=path[k],t=(d-distances[k-1])/(distances[k]-distances[k-1]);
   samples.push({x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t,t:a.t+(b.t-a.t)*t,d})
  }
  for(let i=0;i<=count;i++){
   const a=samples[max(i-2,0)],b=samples[min(i+2,count)],p=samples[i];
   const speedInv=max(0,(b.t-a.t)/(b.d-a.d));
   p.r=scale*min(84,21+14.5*sqrt(speedInv))*min(1,.48+span/(115*scale));
   const m=samples[max(i-1,0)],n=samples[min(i+1,count)];
   p.cx=(m.x+2*p.x+n.x)*.25;p.cz=(m.z+2*p.z+n.z)*.25
  }
  samples[0].cx=samples[0].x;samples[0].cz=samples[0].z;
  samples[count].cx=samples[count].x;samples[count].cz=samples[count].z;
  return samples
 }
 // Layers compress on contact, especially after multiple passes over a
 // single spot. The contact is local so two separate mounds remain distinct.
 function support(x,z,ground,scale){
  const floor=ground(x,z),old=heightAt(x,z);
  return max(floor,min(floor+287*scale,old-9*scale))
 }
 function flower({x,z,ms,rows},ground,scale){
  const base=support(x,z,ground,scale);
  const q=min(1.6,ms/3000),w=scale*(13+128*Math.pow(q,.39)),h=scale*(13+201*Math.pow(q,.74));
  const turns=1.34+1.15*min(q,1.6);
  const foot=petals.map(s=>min(0,max(-h*.55,ground(x+s.x*w*.85,z+s.z*w*.85)-base)));
  for(let j=0;j<=rows;j++){
   const t=j/rows;
   const a=tau*turns*t,b=8*(1.02*t+.15*sin(t*3.5));
   const ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b);
   const radius=w*sqrt(max(0,1-(1-min(1,t/.183))**2))*(1-t**1.65)**1.26;
   const drop=1-smooth(t/.34);
   for(let i=0;i<petals.length;i++){
    const s=petals[i],star=.5+.5*(cb*s.c+sb*s.s);
    const spiral=.5+.5*(ca*s.x+sa*s.z);
    const lap=spiral**4;
    const r=radius*(.873+.253*star**.56)*(1-.158*lap);
    const y=base+h*t+foot[i]*drop*.75-.013*h*(1-t);
    vertex(x+s.x*r,y,z+s.z*r,(.76+.24*star)*(1-.15*lap)*(.79+.21*smooth(t/.3)))
   }
   if(j)connect(petals.length)
  }
  stamp(x,z,w*.97,base,h,true);
  return {x,y:base+h,z}
 }
 function ribbon(samples,ground,scale){
  const last=samples.length-1,end=samples[last];
  let next=0;
  function add(p){stamp(p.cx,p.cz,p.r*.9,p.base,p.r*1.51,false)}
  // A neighbouring section of the very same extrusion should not support
  // itself. Deposit it only after the nozzle has cleared its footprint.
  for(const p of samples){
   while(p.d-samples[next].d>samples[next].r*1.24)add(samples[next++]);
   p.base=support(p.cx,p.cz,ground,scale)
  }
  while(next<=last)add(samples[next++]);
  let ux=1,uz=0;
  for(let i=-5;i<=last;i++){
   const j=max(0,i),p=samples[j],a=samples[max(j-1,0)],b=samples[min(last,j+1)];
   const dx=b.cx-a.cx,dz=b.cz-a.cz,dist=hypot(dx,dz);
   if(dist>.001){ux=dx/dist;uz=dz/dist}
   const r=p.r,round=min(0,i/5)*Math.PI*.5;
   const tail=1-smooth((end.d-p.d)/min(.64*end.d,r*1.03));
   const radius=r*cos(round)*(1-tail);
   const x=p.cx+r*ux*sin(round)*.72,z=p.cz+r*uz*sin(round)*.72;
   const floor=(a.base+2*p.base+b.base)*.25;
   const y=floor+r*(.68+.91*tail);
   const twist=p.d*.038,ca=cos(twist),sa=sin(twist);
   for(const s of flutes){
    const star=.5+.5*(s.c*ca+s.s*sa);
    const radial=radius*(.77+.263*star**.66);
    const side=radial*s.x;
    vertex(x-uz*side,y+.87*radial*s.z,z+ux*side,(.73+.27*star)*(.89+.11*s.z))
   }
   if(i>-5)connect(flutes.length)
   if(j===last)return {x,y,z}
  }
 }
 let previous,prevScale,tip;
 function update({strokes=[],ground=()=>0,scale=1,revision}){
  if(!(scale>0&&Number.isFinite(scale)))scale=1;
  if(revision!=null&&revision===previous&&scale===prevScale)return tip;
  previous=revision;prevScale=scale;
  heights.fill(0);cursor=tri=peak=0;
  let end={x:0,y:ground(0,0),z:0};
  for(const piece of split(strokes,scale)){
   end=piece.path?ribbon(piece.samples,ground,scale):flower(piece,ground,scale)
  }
  root.visible=cursor>0;
  if(root.visible){publish();mapSurface()}
  const latest=strokes.at(-1);
  if(latest?.length===1||!root.visible&&latest?.length){
   const {x,z}=latest.at(-1);end={x,y:max(ground(x,z),heightAt(x,z)),z}
  }
  tip={...end,peak};return tip
 }
 return {root,update,heightAt}
}
