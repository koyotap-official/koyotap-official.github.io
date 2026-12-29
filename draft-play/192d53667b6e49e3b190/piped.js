'use strict';
// An implicit footprint unites touching strokes while keeping gaps and holes.
// Its two outer surfaces meet exactly on the contour, even as the pastry rises.
function makePipedShell(T,original){
 const step=5,W=181,H=153,N=W*H,X=(W-1)/2,Z=(H-1)/2;
 const clamp=t=>Math.min(1,Math.max(0,t)),ease=t=>(t=clamp(t),t*t*(3-2*t));
 const field=()=>new Float32Array(N),dist=field(),radius=field(),load=field(),blur=field();
 const covered=new Uint8Array(N),crack=field(),tone=field(),grain=field(),pieces=new Int32Array(N),queue=new Int32Array(N);
 const top=field(),bed=field(),rim=field(),heights=field();
 const index=(x,z)=>Math.round(x/step+X)+Math.round(z/step+Z)*W;
 const root=new T.Group();root.scale.setScalar(520);
 function sheet(){
  const geo=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array(N*3),3);
  const data=new T.BufferAttribute(new Float32Array(N*4),4);
  const idx=new T.BufferAttribute(new Uint16Array(N*6),1);
  geo.setAttribute('position',pos);geo.setAttribute('breadState',data);geo.setIndex(idx);
  for(const b of [pos,data,idx])b.setUsage(T.DynamicDrawUsage);
  const mesh=new T.Mesh(geo,original.skin);
  mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false;
  root.add(mesh);return {mesh,geo,pos,data,idx}
 }
 const crown=sheet(),foot=sheet(),crumb=sheet();
 function pores(){
  const rand=k=>{k=Math.imul(k^k>>>16,0x45d9f3b);k=Math.imul(k^k>>>16,0x45d9f3b);return ((k^k>>>16)>>>0)/4294967296};
  for(let i=0;i<N;i++){
   const x=i%W-X,z=(i/W|0)-Z;
   const u=x/10+.12*Math.sin(z*.8)+.05*Math.cos(x*2+z),v=z/9+.11*Math.sin(x*.59)+.045*Math.cos(z*1.8);
   let first=8,second=8,patch=0;
   for(let r=Math.floor(v)-1;r<=Math.floor(v)+1;r++)for(let c=Math.floor(u)-1;c<=Math.floor(u)+1;c++){
    const key=c*157+r*31+8,d=(u-c-rand(key))**2+(v-r-rand(key+1))**2;
    if(d<first){second=first;first=d;patch=rand(key+5)}else if(d<second)second=d
   }
   const fissure=1-ease((Math.sqrt(second)-Math.sqrt(first))/.26);
   const fleck=rand(i*1777+10)-.5;
   crack[i]=7*(patch-.5)-11*fissure+fleck*6+3*Math.cos(u*2.7-v*1.4);
   tone[i]=clamp(.61+.38*(patch-.5)-.53*fissure+.29*fleck);
   grain[i]=fleck
  }
 }
 pores();
 function particles(paths){
  const list=[];
  for(const line of paths){
   let prev=line[0];if(!prev)continue;
   const add=(x,z,dt)=>{
    const last=list.at(-1);
    if(last&&Math.abs(last.x-x)+Math.abs(last.z-z)<2)last.mass+=dt;
    else list.push({x,z,mass:dt})
   };
   add(prev.x,prev.z,15);
   for(let j=1;j<line.length;j++){
    const p=line[j],dx=p.x-prev.x,dz=p.z-prev.z,len=Math.hypot(dx,dz);
    const count=Math.max(1,Math.ceil(len/12)),mass=Math.max(len*.85,p.t-prev.t)/count;
    for(let k=1;k<=count;k++)add(prev.x+dx*k/count,prev.z+dz*k/count,mass);
    prev=p
   }
  }
  return list
 }
 function stamp(x,z,r,fn){
  const a=Math.max(1,Math.floor(X+(x-r)/step)),b=Math.min(W-2,Math.ceil(X+(x+r)/step));
  const start=Math.max(1,Math.floor(Z+(z-r)/step)),stop=Math.min(H-2,Math.ceil(Z+(z+r)/step));
  for(let k=start;k<=stop;k++){
   const zz=(k-Z)*step-z;
   for(let j=a;j<=b;j++){
    const xx=(j-X)*step-x,rr=xx*xx+zz*zz;
    if(rr<=r*r)fn(j+k*W,rr)
   }
  }
 }
 function footprint(paths){
  load.fill(0);dist.fill(-32);radius.fill(0);
  const stamps=particles(paths);
  for(const {x,z,mass} of stamps)stamp(x,z,115,(i,d)=>load[i]+=mass*(1-d/13225)**2);
  for(const {x,z} of stamps){
   const weight=load[index(x,z)];
   const r=Math.min(417-Math.hypot(x,z),347-Math.abs(z),44+151*(1-Math.exp(-weight/1220))**.72+27*clamp((weight-1750)/3200));
   stamp(x,z,r+26,(i,d)=>{
    const s=r-Math.sqrt(d);
    if(s>dist[i]){dist[i]=s;radius[i]=r}
   })
  }
  // Smooth the join between the swept circles without drawing a bridge
  // between lifted strokes. The same local dose controls thickness and rise.
  for(let j=0;j<2;j++){
   for(let i=W;i<N-W;i++)blur[i]=.25*(dist[i-1]+2*dist[i]+dist[i+1]);
   for(let i=W;i<N-W;i++)dist[i]=.25*(blur[i-W]+2*blur[i]+blur[i+W])
  }
  // Blur the local thickness separately. Keep the full volume under the
  // shoulders of a large mound instead of tapering to a thin cone.
  for(let j=0;j<4;j++){
   for(let i=W;i<N-W;i++)blur[i]=.25*(radius[i-1]+2*radius[i]+radius[i+1]);
   for(let i=W;i<N-W;i++)radius[i]=.25*(blur[i-W]+2*blur[i]+blur[i+W])
  }
 }
 let number=0;
 function components(){
  pieces.fill(0);number=0;
  for(let i=W;i<N-W;i++){
   if(blur[i]<=0||pieces[i])continue;
   let end=1;queue[0]=i;pieces[i]=++number;
   for(let j=0;j<end;j++){
    const a=queue[j];
    for(const b of [a-1,a+1,a-W,a+W])if(blur[b]>0&&!pieces[b]){
     pieces[b]=number;queue[end++]=b
    }
   }
  }
 }
 let count=0;
 function vertices(heat,cut){
  const rise=ease((heat-.025)/.42),bake=1+.59*rise-.22*ease((heat-.78)/.22);
  original.setHeat(heat);
  count=0;bed.fill(0);top.fill(0);heights.fill(0);
  for(let i=W;i<N-W;i++)blur[i]=dist[i]+rise*(Math.min(16,6+.049*radius[i])+.3*crack[i]);
  if(cut)components();
  covered.fill(0);
  for(let i=W+1;i<N-W-1;i++)if(blur[i]>0){
   for(let row=i-W;row<=i+W;row+=W){
    covered[row-1]=covered[row]=covered[row+1]=1;
    if(cut)for(let j=row-1;j<=row+1;j++)if(!pieces[j])pieces[j]=pieces[i]
   }
  }
  for(let i=W+1;i<N-W-1;i++){
   if(!covered[i])continue;
   let x=(i%W-X)*step,z=((i/W|0)-Z)*step;
   const d=Math.max(0,blur[i]),gx=blur[i+1]-blur[i-1],gz=blur[i+W]-blur[i-W];
   if(blur[i]<0){
    const q=Math.min(7,-blur[i])/Math.max(1,Math.hypot(gx,gz));x+=gx*q;z+=gz*q
   }
   const r=Math.max(30,radius[i])+rise*10;
   const t=clamp(d/r),swell=Math.sqrt(Math.max(0,t*(2-t)));
   const lip=ease(d/13),height=(18+r*.934)*bake;
   const cutY=rise*height*.405+(1-rise)*9;
   const line=t*18.85+Math.atan2(gz,gx);
   const trough=(.5+.5*Math.cos(line))**3;
   const wave=lip*(1-ease((t-.78)/.22))*(3.5*Math.sin(line)-trough*7.5)*Math.min(1,r/118);
   const raw=9+(height-9)*(.32*Math.sqrt(t)+.68*t)+wave;
   const crust=cutY+(height-cutY)*swell+lip*(crack[i]*1.10+wave*.28+3.6*Math.sin(x*.06+z*.023));
   const y=raw+(crust-raw)*rise;
   const base=cutY*(1-ease(swell*1.17));
   // The cut face has a toasted rim and a depression that actually supports the filling.
   const well=cutY*(1-.36*ease((d-10)/(.33*r)))+grain[i]*lip*3;
   const shadow=.69+.29*ease(t*6);
   const wetShade=.96+.022*wave-.12*(1-lip);
   const u=x/520,v=z/520;
   crown.pos.setXYZ(i,u,y/520,v);
   crown.data.setXYZW(i,tone[i],shadow+.024*crack[i],wetShade,0);
   foot.pos.setXYZ(i,u,base/520,v);
   foot.data.setXYZW(i,tone[i],.58+.36*(1-swell),.78,0);
   if(cut){
    crumb.pos.setXYZ(i,u,well/520,v);
    crumb.data.setXYZW(i,.28,.47+.49*ease((well/cutY-.42)*2)+grain[i]*.15,.75,.98);
   }
   top[i]=y;
   if(d>0){
    bed[i]=well;rim[i]=cutY;heights[i]=y
   }
   if(blur[i]<=0&&blur[i+1]<=0&&blur[i+W]<=0&&blur[i+W+1]<=0)continue;
   const b=i+1,c=i+W,e=c+1,ids=crown.idx.array;
   ids[count++]=i;ids[count++]=c;ids[count++]=b;ids[count++]=b;ids[count++]=c;ids[count++]=e
  }
  for(const item of [crown,foot,crumb]){
   if(item===crumb&&!cut)continue;
   if(item!==crown)item.idx.array.set(crown.idx.array.subarray(0,count));
   item.idx.count=count;item.geo.setDrawRange(0,count);
   item.pos.needsUpdate=item.idx.needsUpdate=item.data.needsUpdate=true;
   item.geo.computeVertexNormals()
  }
  crumb.mesh.visible=cut
 }
 let prevPaths,prevTip,prevT,prevHeat,prevCut,version=0;
 function update(paths,heat,cut){
  const at=paths.at(-1).at(-1),changed=prevPaths!==paths||prevTip!==at||prevT!==at.t;
  if(changed){
   footprint(paths);prevPaths=paths;prevTip=at;prevT=at.t
  }
  if(!cut)crown.mesh.visible=true;
  if(changed||prevHeat!==heat||prevCut!==cut){
   vertices(heat,cut);prevHeat=heat;prevCut=cut;version++
  }
  return {x:at.x,y:sample(top,at.x,at.z),z:at.z,version}
 }
 function sample(grid,x,z){
  const u=X+x/step,v=Z+z/step;
  if(u<0||u>=W-1||v<0||v>=H-1)return 0;
  const i=Math.floor(u),j=Math.floor(v),p=j*W+i,a=u-i,b=v-j;
  return (grid[p]*(1-a)+grid[p+1]*a)*(1-b)+(grid[p+W]*(1-a)+grid[p+W+1]*a)*b
 }
 const ground=(x,z)=>sample(bed,x,z);
 let previousKey='',lifts=[],prevAir=-1;
 function close(filling,swirl,revision,air){
  crown.mesh.visible=!filling||air<730;
  if(!crown.mesh.visible)return;
  const key=version+'/'+revision;
  if(key===previousKey&&air===prevAir)return;
  if(previousKey!==key){
   lifts=Array(number+1).fill(0);
   if(!filling&&swirl)for(let i=W;i<N-W;i++)if(bed[i]>0){
    const support=swirl.heightAt((i%W-X)*step,((i/W|0)-Z)*step);
    const raised=support-rim[i]-Math.max(8,Math.min(35,(support-bed[i])*.14));
    lifts[pieces[i]]=Math.max(lifts[pieces[i]],raised)
   }
   previousKey=key
  }
  prevAir=air;
  for(let i=W;i<N-W;i++)if(covered[i]){
   let id=pieces[i];
   if(!id)continue;
   const y=top[i]+lifts[id]+air;
   if(bed[i]>0)heights[i]=y;
   crown.pos.setY(i,y/520)
  }
  crown.pos.needsUpdate=true
 }
 // Find the nearest point on the crown, also when a hollow drawing or
 // several disconnected pieces leave the requested spot over bare plate.
 function nearest(x,z,screenY=null){
  let best=Infinity,where=0;
  const a=20*Math.PI/180;
  for(let j=1;j<H-1;j++)for(let k=1;k<W-1;k++){
   const i=j*W+k;if(bed[i]<=0)continue;
   const xx=(k-X)*step,zz=(j-Z)*step;
   const dy=screenY==null?zz-z:746+Math.sin(a)*zz-Math.cos(a)*heights[i]-screenY;
   const score=(xx-x)**2+dy*dy+Math.max(0,29-blur[i])**2*3-(screenY==null?0:zz*.13);
   if(score<best){best=score;where=i}
  }
  return {x:(where%W-X)*step,z:((where/W|0)-Z)*step,y:heights[where],thickness:blur[where]}
 }
 return {root,update,close,ground,nearest,rawHeight:(x,z)=>sample(heights,x,z)}
}
