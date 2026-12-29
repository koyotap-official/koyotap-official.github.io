'use strict';
// Pâte à choux. Two closed shells share one ring at knife height. Each vertex
// follows the same bit of pastry from the wet coil through oven spring.
function makeChoux(T){
 const N=160,above=66,below=38,split=.48,TAU=2*Math.PI;
 const clamp=x=>Math.max(0,Math.min(1,x));
 const mix=(a,b,t)=>a+(b-a)*t;
 function ease(a,b,x){const t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
 function build(){
  // Stable three-dimensional fields: no texture seams, time noise or crawling
  // cracks as dough expands. The nearest two gas cells define a torn valley.
  const table=new Float32Array(65536);
  let seed=113387;
  for(let i=0;i<table.length;i++){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;table[i]=seed/4294967296
  }
  const rand=n=>table[n&65535];
  function noise(x,y,z){
   const ix=Math.floor(x),iy=Math.floor(y),iz=Math.floor(z),k=ix+iy*137+iz*2069;
   x-=ix;y-=iy;z-=iz;x*=x*(3-2*x);y*=y*(3-2*y);z*=z*(3-2*z);
   const plane=h=>mix(mix(rand(h),rand(h+1),x),mix(rand(h+137),rand(h+138),x),y);
   return mix(plane(k),plane(k+2069),z)-.5
  }
  function cells(x,y,z){
   let a=10,b=10,id=0;
   const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z);
   for(let i=X-1;i<=X+1;i++)for(let j=Y-1;j<=Y+1;j++)for(let k=Z-1;k<=Z+1;k++){
    const key=i*31+j*223+k*3137;
    const u=x-i-.08-.84*rand(key),v=y-j-.08-.84*rand(key+1),w=z-k-.08-.84*rand(key+2);
    const d=u*u+v*v+w*w;
    if(d<a){b=a;a=d;id=key}else if(d<b)b=d;
   }
   return [Math.sqrt(b)-Math.sqrt(a),rand(id+3)-.5]
  }
  const rings=Array.from({length:N},(_,i)=>[Math.cos(i*TAU/N),Math.sin(i*TAU/N)]);
  const wet=[],crust=[],states=[];
  // t is the height along the original pastry, positive radii point outward.
  function outside(t,i){
   const [u,v]=rings[i],a=TAU*i/N,dy=t-split,top=t>split;
   const smoothR=top ? .478*Math.sqrt(Math.max(0,1-(dy/.52)**2)) : .478-.109*(1-t/split)**3;
   const x=u*smoothR,z=v*smoothR;
   const sample=(f,offset)=>noise(x*f+offset,t*f,z*f);
   const swell=sample(3.8,9), fold=sample(9.1,20), chip=sample(25,61), flake=sample(53,86);
   const spin=a-TAU*(t*3.07+.025*Math.sin(t*9));
   const rawMask=ease(0,.06,t)*(1-ease(.78,.97,t));
   const trough=Math.pow(.5+.5*Math.cos(spin),3);
   const ridge=Math.sqrt(Math.max(0,.5-.5*Math.cos(spin)));
   // One round nozzle, touching laps, and a final taper under the tip.
   const wetR=(.415+.017*Math.sin(a*3+t*2))*(1-Math.pow(t,1.55))**.88
       +rawMask*(.059*ridge-.029*trough+.005*Math.sin(4*spin+.35*Math.cos(a*3)))
       +.033*Math.sin(Math.PI*ease(0,.66,t))+.006*rawMask*fold;
   const wetY=t+Math.sin(spin)*.022*rawMask*ease(0,.1,Math.abs(dy));
   wet.push(u*wetR,wetY-split,v*wetR);
   const twist=.36*fold+.195*chip+.115*flake;
   const px=x*3.75+.7*swell+twist,py=t*4.6+.55*sample(4.3,101)-twist,pz=z*3.75+.7*sample(4,146)+twist;
   const [d,spot]=cells(px,py,pz),[d2,small]=cells(px*2.38+4,py*2.31,pz*2.38+2);
   const main=ease(.008,.25,d),fine=ease(.015,.145,d2);
   const rim=ease(.005,.105,d)*(1-ease(.105,.32,d));
   const secondary=(.36+.57*main+.19*spot)*(1-fine);
   const yGate=ease(.015,.24,t);
   const lap=.5+.5*Math.cos(spin+1.1*fold+.62*swell);
   const furrow=lap**5;
   const rough=.068*swell+.029*fold+.015*chip+.011*flake
    +(.064*(main-.52)+.014*rim+.037*spot*main-.024*secondary+.014*small)*yGate
    +.007*(1-2*furrow)+.006*Math.sin(5*a+.65+10*t);
   // Carry the same relief over the crown by turning radial displacement
   // upward. Fade only normal components that could cross the knife or tray.
   const ratio=dy/.52,up=top?ratio:dy*1.15;
   const radius=smoothR+rough*Math.sqrt(1-up*up)*ease(.0,.105,t)+.009*fold*(1-t);
   const endMask=Math.min(1,14*t,16*(1-t),15*Math.abs(dy));
   const alt=t+endMask*up*rough*.82;
   crust.push(u*radius,alt-split,v*radius);
   const bed=ease(0,.08,t);
   const browning=clamp(.64+.43*swell+.24*fold+.21*chip+.16*flake+.26*spot
      +.19*rim-.57*(1-main)*yGate-.17*secondary-.13*furrow+.16*(1-bed));
   const ao=clamp((.55+.45*bed)*(1-.53*(1-ease(.0,.075,d))*yGate-.18*secondary-.17*furrow+.12*chip));
   states.push(browning,ao,clamp(.86+.14*ridge-.34*trough*rawMask+.044*fold),0)
  }
  for(let j=-below;j<=above;j++){
   const t=j<0?split*(1-Math.sin(-j/below*Math.PI/2)):split+.52*Math.sin(j/above*Math.PI/2);
   for(let i=0;i<N;i++)outside(t,i)
  }
  // Fit the actual outer silhouette rather than just the nominal radius.
  for(const array of [wet,crust]){
   let rx=0,rz=0,highest=-1;
   for(let n=0;n<array.length;n+=3){
    rx=Math.max(rx,Math.abs(array[n]));rz=Math.max(rz,Math.abs(array[n+2]));highest=Math.max(highest,array[n+1])
   }
   for(let n=0;n<array.length;n+=3){
    array[n]*=.5/rx;array[n+2]*=.5/rz;
    if(array[n+1]>0)array[n+1]*=.52/highest
   }
  }
  function shell(top){
   const count=top?above:below,outer=[],baked=[],grain=[],indices=[];
   // Rings run from the centre of each exterior extremity to the cut edge.
   function vertex(r,c,k){
    outer.push(...r);baked.push(...c);grain.push(...k)
   }
   if(!top){
    for(let i=0;i<N;i++)vertex([0,-split,0],[0,-split,0],[.74,.36,.6,0])
   }
   for(let j=0;j<=count;j++)for(let i=0;i<N;i++){
    const n=((top?above+below-j:j)*N+i);
    vertex(wet.slice(n*3,n*3+3),crust.slice(n*3,n*3+3),states.slice(n*4,n*4+4))
   }
   const edge=outer.length/3-N;
   const dir=top?1:-1;
   // A crisp rim, porous crumb and a scooped-out pocket under the filling.
   for(const [r,inset,light] of [[.985,.008,.85],[.965,.012,1],[.92,.011,1],[.86,.01,.95],[.807,.013,.87],[.76,.021,.79],[.742,.04,.67],[.717,.076,.62],[.67,.16,.52],[.56,.25,.48],[.37,.318,.4],[0,.334,.3]]){
    for(let i=0;i<N;i++){
     const p=(edge+i)*3,[u,v]=rings[i],v1=noise(u*8,r*15,v*8),v2=noise(u*37,r*28,v*37);
     const factor=r*(1+(.08*v1+.04*v2)*ease(0,.2,1-r));
     const inner=s=>[s[p]*factor,dir*(inset+r*(.011*v2+.012*v1)),s[p+2]*factor];
     vertex(inner(outer),inner(baked),[clamp(.23+.18*v1+.15*v2),light*(.91+.18*v2),light,.94])
    }
   }
   for(let j=0;j<outer.length/(N*3)-1;j++)for(let i=0;i<N;i++){
    const a=j*N+i,b=j*N+(i+1)%N;
    if(top)indices.push(a,b,a+N,b,b+N,a+N);
    else indices.push(a,a+N,b,b,a+N,b+N)
   }
   const geo=new T.BufferGeometry(),attr=(v,size=3)=>new T.Float32BufferAttribute(v,size);
   geo.setIndex(indices);
   geo.setAttribute('position',attr(baked));geo.computeVertexNormals();
   geo.morphAttributes.normal=[geo.attributes.normal];geo.morphAttributes.position=[geo.attributes.position];
   geo.deleteAttribute('normal');geo.setAttribute('position',attr(outer));geo.computeVertexNormals();
   geo.setAttribute('breadState',attr(grain,4));
   return {geo,edge}
  }
  const bottom=shell(false),cap=shell(true);
  // The seam disappears when both halves touch; it does not split the light.
  for(const baked of [false,true]){
   const normals=half=>(baked?half.geo.morphAttributes.normal[0]:half.geo.attributes.normal);
   const a=normals(bottom),b=normals(cap),axis=new T.Vector3(),other=new T.Vector3();
   for(let i=0;i<N;i++){
    const lo=bottom.edge+i,hi=cap.edge+i;
    axis.fromBufferAttribute(a,lo).add(other.fromBufferAttribute(b,hi)).normalize();
    a.setXYZ(lo,axis.x,axis.y,axis.z);b.setXYZ(hi,axis.x,axis.y,axis.z)
   }
  }
  return {base:bottom.geo,lid:cap.geo}
 }
 // Dough and crust have different microgeometry. Their colour and
 // roughness change gradually, with faster browning at the exposed ridges.
 const shared=makeChoux.cache??=new WeakMap();
 if(!shared.has(T))shared.set(T,build());
 // Wet coils are local to a plate. The dry shape and its noise field never change.
 const canonical=shared.get(T);
 const base=canonical.base.clone(),lid=canonical.lid.clone();
 const wetParts=[base,lid].map((geo,i)=>{
  const wet=geo.attributes.position;
  wet.setUsage(T.DynamicDrawUsage);
  const count=i?above:below, param=[];
  for(let row=0;row<=count;row++){
   const t=i?split+.52*Math.sin((above-row)/above*Math.PI/2):split*(1-Math.cos(row/below*Math.PI/2));
   param.push({t,off:(row+(i?0:1))*N});
  }
  const directions=ringsLocal();
  function ringsLocal(){return Array.from({length:N},(_,j)=>[Math.cos(j*TAU/N),Math.sin(j*TAU/N),TAU*j/N])}
  return {geo,wet,param,directions,edge:(count+(i?0:1))*N}
 });
 let previousDeposit=-1;
 const nozzle=new T.Vector3();
 function extrude(q){
  if(previousDeposit===q)return;
  previousDeposit=q;
  const turns=.62+q*2.43,rot=TAU*turns+.51;
  const tipX=.054*Math.cos(rot),tipZ=.054*Math.sin(rot);
  nozzle.set(tipX,1,tipZ);
  for(const {geo,wet,param,directions} of wetParts){
   for(const {t,off} of param){
    const radius=.427*(1-t**(1.52+q*.28))**.86;
    const outer=ease(0,.12,t)*(1-ease(.75,1,t));
    const cap=ease(.59,1,t),feed=TAU*t*turns;
    for(let j=0;j<N;j++){
     const [x,z,a]=directions[j],angle=a-feed;
     const crest=.5-.5*Math.cos(angle);
     const R=radius+outer*(.053*Math.sqrt(crest)-.028*(1-crest)**3+.006*Math.sin(6*angle+a))+.009*Math.sin(a*3+t*5)*(1-t);
     const y=t-split+.018*outer*Math.sin(angle)*ease(0,.08,Math.abs(t-split));
     wet.setXYZ(off+j,x*R+cap*tipX,y,z*R+cap*tipZ);
    }
   }
   // Follow the cut edge even if a pale shell is opened very early.
   const first=param[param.length-1].off;
   for(let k=first+N;k<wet.count;k++){
    let rim=first+(k%N);
    const original=(geo===lid?canonical.lid:canonical.base).attributes.position;
    const ratio=Math.hypot(original.getX(k),original.getZ(k))/Math.max(.0001,Math.hypot(original.getX(rim),original.getZ(rim)));
    wet.setXYZ(k,wet.getX(rim)*ratio,wet.getY(k),wet.getZ(rim)*ratio);
   }
   wet.needsUpdate=true;geo.computeVertexNormals();
  }
 }
 const root=new T.Group(),oven={value:new T.Vector2(0,0)};
 const skin=new T.MeshStandardMaterial({roughness:.36,metalness:0,side:T.DoubleSide});
 skin.onBeforeCompile=shader=>{
  shader.uniforms.chouxOven=oven;
  const vary='varying vec3 pastryPoint; varying vec4 pastryData;\n';
  shader.vertexShader=vary+'attribute vec4 breadState;\n'+shader.vertexShader
    .replace('#include <project_vertex>','pastryPoint=transformed; pastryData=breadState;\n#include <project_vertex>');
  shader.fragmentShader=vary+`
   uniform vec2 chouxOven;
   // Smooth object-space speckling locked to the pastry, including the rim.
   float pastryHash(vec3 p){
    p=fract(p*vec3(.1031,.11369,.13787));
    p+=dot(p,p.yzx+19.19);
    return fract((p.x+p.z)*p.y);
   }
   float pastryNoise(vec3 p){
    vec3 q=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    const vec3 a=vec3(1.,0.,0.),b=vec3(0.,1.,0.),c=vec3(0.,0.,1.);
    return mix(
     mix(mix(pastryHash(q),pastryHash(q+a),f.x),mix(pastryHash(q+b),pastryHash(q+a+b),f.x),f.y),
     mix(mix(pastryHash(q+c),pastryHash(q+a+c),f.x),mix(pastryHash(q+b+c),pastryHash(q+a+b+c),f.x),f.y),f.z);
   }
  `+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    float heat=chouxOven.x;
    float sprung=chouxOven.y;
    float n1=pastryNoise(pastryPoint*64.);
    float n2=pastryNoise(pastryPoint*173.+27.);
    float flour=n1*.68+n2*.32-.5;
    float interior=pastryData.w;
    float pore=smoothstep(.67,.91,n1*.78+n2*.22);
    float toast=clamp(pastryData.x+.39*flour,0.,1.);
    // The pale yellow inside is exposed only after cutting. The breaks
    // in the skin stay light until the outer scales are well browned.
    float bakeTint=smoothstep(.185,.735,heat+toast*.255-.083);
    float sear=smoothstep(.665,.994,heat+.14*(toast-.5));
    vec3 dough=vec3(.98,.573,.116)*pastryData.z;
    vec3 blonde=mix(vec3(1.,.74,.316),vec3(.99,.494,.074),toast);
    vec3 golden=mix(vec3(.98,.466,.085),vec3(.47,.090,.009),smoothstep(.185,.96,toast));
    vec3 toasted=mix(blonde,golden,bakeTint);
    toasted=mix(toasted,mix(vec3(.245,.052,.012),vec3(.018,.006,.003),toast),sear);
    vec3 cutColor=mix(vec3(1.,.725,.333),vec3(.39,.137,.035),sear);
    vec3 crustColor=mix(toasted,cutColor,interior)*pastryData.y;
    crustColor*=1.+.4*flour-(.18+interior*.52)*pore;
    float topDust=smoothstep(.29,.49,pastryPoint.y)*smoothstep(.41,.72,heat+.09)*(1.-sear)*.75;
    float powder=smoothstep(.52,.92,n1*.44+n2*.65+.07);
    crustColor=mix(crustColor,vec3(1.,.925,.72),powder*topDust);
    diffuseColor.rgb*=mix(dough,crustColor,sprung);
  `).replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    // Surface-gradient bump in view space; keep tiny details subordinate
    // to the larger cracked plates of the actual displaced mesh.
    vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
    vec3 su=cross(sy,normal),sv=cross(normal,sx);
    float detS=dot(sx,su);
    float dh=flour-.19*pore;
    vec3 bumpDir=(dFdx(dh)*su+dFdy(dh)*sv)*sign(detS)/max(abs(detS),.0001);
    normal=normalize(normal-bumpDir*(.03+1.35*sprung));
  `);
 };
 const lower=new T.Mesh(base,skin),upper=new T.Mesh(lid,skin);
 lower.name='Choux • foot and crumb';upper.name='Choux • crown';
 for(const half of [lower,upper])half.castShadow=half.receiveShadow=true;
 root.add(lower,upper);
 let w=1,h=1,blend=0;
 function update({width,height,heat=0,cut=false,gap=null,tilt=0,deposit=1}){
  if(heat<.435)extrude(deposit);
  // Keep the cut faces inside the cavity until the shell actually opens.
  for(const {geo,edge} of wetParts)geo.setDrawRange(0,cut?Infinity:edge*6);
  w=Math.max(.001,width);h=Math.max(.001,height);
  blend=ease(.04,.435,heat);
  const lift=cut&&gap!=null?gap:0,angle=cut&&gap!=null?tilt:0;
  upper.visible=!cut||gap!=null;
  for(const shell of [lower,upper]){
   shell.morphTargetInfluences[0]=blend;
   shell.scale.set(w,h,w*.82)
  }
  lower.position.y=h*split;
  upper.position.set(angle*w*.22,h*split+lift,0);
  upper.rotation.z=angle;
  setHeat(heat)
 }
 // Highest intersection with a vertical line above the unrotated, unsliced
 // pastry. Crown-local coordinates follow by subtracting height*.48.
 function surfaceY(x,z){
  const px=x/w,pz=z/(w*.82),distance=Math.hypot(px,pz);
  const angle=(Math.atan2(pz,px)/TAU+1)*N,ia=Math.floor(angle)%N,ib=(ia+1)%N,t=angle%1;
  const A=lid.attributes.position.array,B=lid.morphAttributes.position[0].array;
  const at=(j,k)=>mix(A[j+k],B[j+k],blend);
  let r=0,y=1;
  for(let ring=0;ring<=above;ring++){
   const a=(ring*N+ia)*3,b=(ring*N+ib)*3;
   const rr=Math.hypot(mix(at(a,0),at(b,0),t),mix(at(a,2),at(b,2),t));
   const yy=split+mix(at(a,1),at(b,1),t);
   if(distance<=rr+.000001)return h*mix(y,yy,clamp((distance-r)/Math.max(.000001,rr-r)));
   r=rr;y=yy
  }
  return split*h
 }
 function setHeat(heat){
  const blend=ease(.04,.435,heat);
  skin.roughness=.31+.42*blend+.18*ease(.72,1,heat);
  oven.value.set(heat,blend)
 }
 return {root,update,surfaceY,nozzle,skin,setHeat}
}
