'use strict';
function makePrep({T,scene,bowl,dish,make,glaze,texture,material,leaves,settle,leafPose,topAt,invalidate}){
 const M=Salad,R=Recipe,{max,min,sin,cos,abs,hypot,PI,sqrt}=Math,V=T.Vector3;
 const group=(parent=scene)=>{const o=new T.Group();parent.add(o);return o};
 const prep=group(),greens=group(prep),knife=group(prep),tool=group(knife);
 const wood=new T.TextureLoader().load('board.webp',invalidate);
 wood.colorSpace=T.SRGBColorSpace;wood.anisotropy=4;
 const blockShape=new T.Shape();
 blockShape.moveTo(-.92,-.8);blockShape.lineTo(.92,-.8);blockShape.quadraticCurveTo(1.045,-.8,1.045,-.67);
 blockShape.lineTo(1.045,.67);blockShape.quadraticCurveTo(1.045,.8,.92,.8);
 blockShape.lineTo(-.92,.8);blockShape.quadraticCurveTo(-1.045,.8,-1.045,.67);
 blockShape.lineTo(-1.045,-.67);blockShape.quadraticCurveTo(-1.045,-.8,-.92,-.8);
 const plank=new T.ExtrudeGeometry(blockShape,{depth:.09,bevelThickness:.021,bevelSize:.018,bevelSegments:4});
 const uv=plank.attributes.uv;
 for(let i=0;i<uv.count;i++)uv.setXY(i,.5+uv.getX(i)/2.14,.5+uv.getY(i)/1.66);
 const board=make(plank,glaze(0xfff5db,20,0x171308,{map:wood}),prep);
 board.rotation.x=-PI/2;board.position.y=.022;
 // A tapered knife with different facets on the spine, steel and honed edge.
 const steel=glaze(0xb3bbc0,78,0xeeeeed,{side:T.DoubleSide,vertexColors:true});
 const rows=[[-.79,.012],[-.756,.08],[-.68,.151],[-.53,.191],[-.32,.216],[.21,.226],[.475,.223],[.495,.219]];
 const pos=[],color=[],idx=[];
 rows.forEach(([z,w],i)=>{
   for(const [part,x,c] of [[0,0,0xffffff],[.047,.004,0xfffdfa],[.06,.005,0x898e96],[.28,.013,0xdcdede],[.30,.014,0x919595],[.8,.018,0xc6c6be],[1,.019,0x777e83],[1,-.017,0x56555a],[0,0,0xb1b8bd]]){
     pos.push(x,w*part,z);let tint=new T.Color(c);tint.multiplyScalar(1+.18*sin(i*2));color.push(tint.r,tint.g,tint.b)
   }
   for(let j=0;j<8&&i;j++){const a=(i-1)*9+j;idx.push(a,a+1,a+9,a+1,a+10,a+9)}
 });
 const geo=new T.BufferGeometry();geo.setIndex(idx);geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(color,3));geo.computeVertexNormals();make(geo,steel,tool);
 const metal=glaze(0xb4aca0,64,0xeeeeee),ebony=glaze(0x542616,46,0x523327);
 function handle(a,b,r1,r2,m){
   const part=make(new T.CylinderGeometry(r2,r1,b-a,18),m,tool);part.rotation.x=PI/2;part.position.set(0,.164,(a+b)/2)
 }
 handle(.475,.59,.053,.063,metal);handle(.585,.615,.067,.067,ebony);handle(.615,.637,.068,.069,metal);
 handle(.637,1.222,.071,.077,ebony);handle(1.222,1.25,.077,.06,ebony);
 for(let z of [.72,.96,1.14]){
   const rivet=make(new T.CylinderGeometry(.016,.016,.15,12),metal,tool);rivet.rotation.z=PI/2;rivet.position.set(0,.163,z)
 }
 let panelStretch=1;
 function stretch(view){
   panelStretch=M.clamp((view.cy-.055*view.height)/view.r/.82,1,1.74);
   prep.scale.z=panelStretch;knife.scale.z=1/panelStretch
 }
 function boardPoint(view,x,y){
   return {x:(x-view.cx)/view.r,z:((y-view.cy)/view.r-.030)/panelStretch/Math.sin(1.33)}
 }
 function bladeAt(line,t=0,idle=false){
   const {x,z,angle}=line,depth=Math.sin(t*PI);
   const k=idle?.60:Math.atan2(sin(angle),cos(angle)*panelStretch);
   knife.rotation.y=k;
   knife.position.set(x,.48-.337*depth,z);
   tool.rotation.z=idle?-1.02:-.58+.53*depth;tool.rotation.x=idle?-.08:-.025;
   const reach=idle?1:M.clamp(hypot(1.43*sin(k),1.13*panelStretch*cos(k)),1.43,2.22);
   tool.scale.z=reach;
   if(!idle){
     const d=x*sin(k)+z*panelStretch*cos(k);
     knife.position.x-=sin(k)*(d-.132*reach);
     knife.position.z-=cos(k)*(d-.132*reach)/panelStretch
   }
 }
 // Sample a continuous surface over every clipped polygon. The same UVs and
 // cut boundaries carry from the stack on the board to the tossed pieces.
 function patch(poly,layer,serving,data,offsetX=0,offsetZ=0){
   const {c,r,a}=R.stats(poly),{verts,uvs,colors,faces}=data;
   const resolution=min(r,1.18*sqrt(a));
   const steps=serving?M.clamp(Math.ceil(resolution*18),1,11):M.clamp(Math.ceil(resolution*31),1,33);
   const press=poly.press||0,chop=press/(press+8),flutter=sin(press*2.27);
   const phase=layer*2.7,scale=serving?min(1.08,.836/r):1;
   function vertex(x,z){
     const p=x*31+z*6+phase,t=z*19-x*4+phase;
     const crinkle=sin(p)*cos(t)+.41*cos(27*z+44*x-phase);
     const rim=M.clamp((hypot(x/.86,z/.61)-.64)/.36);
     const ridge=Math.exp(-((x-.22*z-.05*sin(z*4))**2)*94);
     const y=.021*sin(x*9+phase)*cos(11*z)+.014*crinkle+.032*ridge+.041*rim*(.26+sin(z*15+phase)**2);
     let u=x-c.x,v=z-c.z;
     const gap=serving?1:.97;
     let X=(u*gap+.016*rim*sin(t))*scale,Z=(v*gap+.019*rim*cos(p))*scale;
     // Repeated contact ruffles even the smallest pieces at the blade.
     X+=offsetX+(poly.dx||0)+chop*.007*sin(69*z+press);
     Z+=offsetZ+(poly.dz||0)+chop*.008*cos(71*x+press);
     const lift=serving?.051*(u*u+v*v)/(r*r+.002)+.017*sin(u*14+v*13)+.068*(x*x+z*z):0;
     verts.push(X,y+lift+.015*flutter+.012*chop*sin(x*57+z*51),Z);
     const xoff=layer===1?0:.5, yoff=layer===2||layer===0?.5:0;
     uvs.push(xoff+.016+.468*(x+.92)/1.84,yoff+.016+.468*(.7-z)/1.4);
     const col=(.89+.043*crinkle+.04*cos(t))*(serving?1:.93+.03*layer);
     colors.push(col+ridge*.15,col,col+ridge*.28)
   }
   for(let e=0;e<poly.length;e++){
     const a=poly[e],b=poly[(e+1)%poly.length];
     let prev;
     for(let j=0;j<=steps;j++){
       let base=verts.length/3;
       for(let i=0;i<=j;i++){
         const u=(j-i)/steps,v=i/steps;
         vertex(c.x+(a.x-c.x)*u+(b.x-c.x)*v,c.z+(a.z-c.z)*u+(b.z-c.z)*v);
         if(i>0)faces.push(prev+i-1,base+i,base+i-1);
         if(i>0&&i<j)faces.push(prev+i-1,prev+i,base+i)
       }
       prev=base
     }
   }
 }
 const batch=()=>({verts:[],uvs:[],colors:[],faces:[]});
 function geometry({verts,uvs,colors,faces}){
   const g=new T.BufferGeometry();
   for(const [name,data,dim] of [['position',verts,3],['uv',uvs,2],['color',colors,3]])g.setAttribute(name,new T.Float32BufferAttribute(data,dim));
   g.setIndex(faces);g.computeVertexNormals();return g
 }
 function boardLeaves(pieces){
   for(const o of [...greens.children]){o.geometry.dispose();greens.remove(o)}
   // A single draw per layer even with hundreds of cut edges.
   for(let i=0;i<3;i++){
     const data=batch();
     for(const poly of pieces){
       const {c}=R.stats(poly),slip=pieces.length===1?1:1.083;
       patch(poly,i,false,data,c.x*slip,c.z*slip)
     }
     const leaf=make(geometry(data),material,greens);
     leaf.position.set(0,.182+i*.060,0);
     if(pieces.length===1){leaf.position.z+=(1-i)*.037;leaf.rotation.y=(i-1)*.062}
   }
 }
 function transfer(pieces){
   // Keep every cut edge. Tiny neighbours can travel as a loose clump.
   const groups=new Map();
   for(const poly of pieces){
     const {c,r,a}=R.stats(poly);
     const key=a<.036?Math.round(c.x*4)+32*Math.round(c.z*4):poly;
     let g=groups.get(key);
     if(!g){g={parts:[],x:0,z:0,mass:0};groups.set(key,g)}
     g.parts.push({poly,c,r});g.mass+=a;g.x+=a*c.x;g.z+=a*c.z
   }
   let i=0;
   for(let layer=0;layer<3;layer++)for(const g of groups.values()){
     const x=g.x/g.mass,z=g.z/g.mass,a=Math.atan2(z*1.23,x)+layer*2.24,data=batch();
     let r=0;
     for(const item of g.parts){
       const dx=item.c.x-x,dz=item.c.z-z;
       r=max(r,item.r+hypot(dx,dz));patch(item.poly,layer,true,data,dx,dz)
     }
     const radius=min(hypot(x,z*1.24)*.97,max(.328,.93-min(r,.82)*.84));
     const o=make(geometry(data),material,bowl);
     const h=.207+layer*.127+.058*(1-radius)+sin(i*1.62)*.020;
     leaves.push({o,a,r:radius,h,yaw:-layer*2.24+sin(i*4.12)*.31,pitch:.18*sin(i*2.31),roll:.20*cos(i*1.87),phase:i*2.17,layer});
     i++
   }
   leafPose();
   for(const l of leaves){
     const o=l.o,attr=o.geometry.attributes.position,point=new V();
     o.updateMatrix();
     const back=o.matrix.clone().invert();
     for(let j=0;j<attr.count;j++){
       point.fromBufferAttribute(attr,j).applyMatrix4(o.matrix);
       const d=hypot(point.x,point.z);
       if(d<.765)continue;
       const rad=.765+.128*(1-Math.exp(-7.3*(d-.765)));
       point.x*=rad/d;point.z*=rad/d;point.y+=min(.146,(d-rad)*.73);
       point.y=max(.26+(rad-.765)*.87,point.y);
       point.applyMatrix4(back);attr.setXYZ(j,point.x,point.y,point.z)
     }
     o.geometry.computeVertexNormals()
   }
   settle()
 }
 function reset(r){
   for(const l of leaves){l.o.geometry.dispose();bowl.remove(l.o)}
   leaves.length=0;dish.visible=false;prep.visible=true;
   boardLeaves(r.pieces);bladeAt({x:.11,z:0},0,true);
   coating=[];oil.count=seedMesh.count=0;trail.visible=false;seeds.visible=bottle.visible=stream.visible=false
 }
 // The amber glass bottle pours along +Y in local space, rotated toward the dish.
 const bottle=group(),gold=glaze(0xef980f,70,0xffdea0),syrup=glaze(0xa74004,62,0xffbb59),cream=glaze(0xffe5a4),ink=glaze(0x391b0a);
 const profile=(p,m)=>make(new T.LatheGeometry(p.map(v=>new T.Vector2(...v)),36),m,bottle);
 profile([[.032,.005],[.034,.119],[.058,.126],[.058,.218],[.069,.26],[.186,.36],[.198,.4],[.198,.777],[.183,.815],[0,.832]],syrup);
 profile([[.035,.0],[.042,.01],[.043,.045],[.039,.065]],gold);
 profile([[.061,.105],[.072,.11],[.072,.17],[.063,.18]],ink);
 profile([[.075,.121],[.075,.14]],gold);
 profile([[.2,.454],[.2,.71]],cream);
 for(const y of [.46,.69])profile([[.202,y],[.202,y+.012]],gold);
 for(let i=0;i<14;i++){
   const a=i*PI/7,mark=make(new T.SphereGeometry(.012,8,5),i%2?gold:ink,bottle);
   mark.scale.set(1,3,1);mark.position.set(.2*cos(a),.56+.023*cos(2*a),.2*sin(a));mark.rotation.z=.5*cos(a);
 }
 const up=new V(0,1,0),drop=make(new T.SphereGeometry(.035,12,9),gold,bottle);
 drop.scale.y=1.6;drop.position.y=-.032;
 const stream=make(new T.CylinderGeometry(.018,.012,1,10),gold,scene,false);
 const droplets=glaze(0xe99605,80,0x674416,{transparent:true,opacity:.50,depthWrite:false});
 // A continuous wet line follows the varying surface under each stroke.
 // A discrete dab stays separate from the preceding stroke.
 const wet=new T.BufferGeometry(),vertices=new T.Float32BufferAttribute(new Float32Array(2*R.trailBatch*3*3),3);
 wet.setAttribute('position',vertices);
 const connections=new T.BufferAttribute(new Uint16Array(2*R.trailBatch*12),1);
 wet.setIndex(connections);
 const trail=make(wet,glaze(0xf4a515,65,0xc49c50,{transparent:true,opacity:.68,depthWrite:false,side:T.DoubleSide}),bowl,false);
 trail.frustumCulled=false;trail.renderOrder=2;trail.visible=false;
 function reserve(mesh,count){
   if(count<=mesh.instanceMatrix.count)return mesh;
   let size=mesh.instanceMatrix.count;
   while(size<count)size*=2;
   const grown=new T.InstancedMesh(mesh.geometry,mesh.material,size);
   grown.count=0;grown.frustumCulled=false;grown.castShadow=mesh.castShadow;grown.renderOrder=mesh.renderOrder;
   bowl.remove(mesh);mesh.dispose();bowl.add(grown);return grown
 }
 let oil=new T.InstancedMesh(new T.SphereGeometry(1,10,7),droplets,128);
 const anim=new T.Object3D();
 oil.frustumCulled=false;oil.renderOrder=2;bowl.add(oil);
 function pour(p,active){
   bottle.visible=true;
   bottle.position.set(p.x,1.28,p.z);
   bottle.quaternion.setFromUnitVectors(up,new V(.72,active?.58:1.07,-.42).normalize());
   stream.visible=active;drop.visible=!active;
   let y=topAt(p.x,p.z);
   stream.position.set(p.x,(y+1.28)*.5,p.z);stream.scale.y=1.28-y
 }
 function outline(r){
   const points=r.oil,indices=connections.array;
   let n=0;
   for(let i=0;i<points.length;i++){
     const q=points[i],a=q.first?q:points[i-1],b=points[i+1]?.first?null:points[i+1];
     const tx=(b||q).x-a.x,tz=(b||q).z-a.z,len=hypot(tx,tz)||1;
     const width=(q.first||!b)?.019:.028+.003*sin(i*.8);
     const base=max(topAt(q.x,q.z),topAt(a.x,a.z)-.032, b?topAt(b.x,b.z)-.032:0);
     for(let j=-1;j<=1;j++){
       const x=q.x-j*width*tz/len,z=q.z+j*width*tx/len;
       vertices.setXYZ(i*3+1+j,x,max(base,topAt(x,z))+.007+(j===0?.011:0),z)
     }
     if(!q.first)for(let j=0;j<=1;j++){
       const t=3*i+j;indices.set([t-3,t,t+1,t+1,t-2,t-3],n);n+=6
     }
   }
   indices.fill(0,n);connections.needsUpdate=true;vertices.needsUpdate=true;
   wet.setDrawRange(0,n);wet.computeVertexNormals();trail.visible=n>0
 }
 // Thin wet trails settle into wider pools. Older oil keeps its location
 // and volume and still travels with the greens, including on late tosses.
 let coating=[];
 function oilTrace(r){
   coating=[...r.pools.values(),...r.oil];
   oil=reserve(oil,coating.length);
   for(let i=0;i<coating.length;i++){
     const o=coating[i],depth=o.count?Math.log2(o.count+1):0;
     anim.rotation.set(0,i*.9,0);
     const w=o.count?.031+.014*depth/(depth+2):o.first?.033:.022;
     anim.scale.set(w+.006*cos(i),.008+.024*depth/(depth+6),w+.004*sin(i*.5));
     anim.position.set(o.x,topAt(o.x,o.z)+.012,o.z);
     anim.updateMatrix();oil.setMatrixAt(i,anim.matrix)
   }
   oil.count=coating.length;oil.instanceMatrix.needsUpdate=true;outline(r)
 }
 const inverse=new T.Matrix4(),aMatrix=new T.Matrix4(),temp=new V();
 function bindOil(){
   for(const l of leaves)l.o.updateMatrix();
   for(let i=0;i<coating.length;i++){
     const o=coating[i];oil.getMatrixAt(i,aMatrix);temp.setFromMatrixPosition(aMatrix);
     let best=Infinity;
     for(const {o:mesh} of leaves){
       const d=mesh.position.distanceToSquared(temp)+.6*abs(mesh.position.y-temp.y);
       if(d<best){o.mesh=mesh;best=d}
     }
     o.relative=new T.Matrix4().multiplyMatrices(inverse.copy(o.mesh.matrix).invert(),aMatrix)
   }
 }
 function carryOil(r,t,turn){
   for(const l of leaves)l.o.updateMatrix();
   for(let i=0;i<coating.length;i++){
     const o=coating[i];aMatrix.multiplyMatrices(o.mesh.matrix,o.relative);
     if(t===1){
       temp.setFromMatrixPosition(aMatrix);
       const v=M.circle(temp.x,temp.z,.84);
       aMatrix.setPosition(v.x,topAt(v.x,v.z)+.006,v.z);
       o.relative.multiplyMatrices(inverse.copy(o.mesh.matrix).invert(),aMatrix)
     }
     oil.setMatrixAt(i,aMatrix)
   }
   trail.visible=false;droplets.opacity=.27+.24*Math.exp(-.28*(turn-1+t));oil.instanceMatrix.needsUpdate=true
 }
 const seeds=group(),head=group(seeds),bamboo=glaze(0xae632f,29,0x4d3021,{side:T.DoubleSide});
 const spoonGeo=new T.LatheGeometry([[0,-.05],[.08,-.039],[.119,-.009],[.137,.024],[.137,.037],[.125,.039],[.112,.011],[.083,-.01],[0,-.028]].map(v=>new T.Vector2(...v)),36);
 const spoon=make(spoonGeo,bamboo,head);spoon.scale.z=1.45;
 const stem=make(new T.CylinderGeometry(.057,.026,1.49,18),bamboo,head);
 stem.rotation.x=-PI/2+.148;stem.scale.z=.38;stem.position.set(0,.13,-.91);
 const seedShape=new T.SphereGeometry(1,10,6),seedGold=glaze(0xffcf7b,29,0x5c3b0b);
 let seedMesh=new T.InstancedMesh(seedShape,seedGold,128);
 const heap=new T.InstancedMesh(seedShape,seedGold,78);
 seedMesh.frustumCulled=heap.frustumCulled=false;seedMesh.castShadow=true;
 bowl.add(seedMesh);head.add(heap);head.rotation.y=-.85;
 const toasted=new T.Color(0xdcb071),pale=new T.Color(0xfff4db);
 for(let i=0;i<78;i++){
   const color=i%3?pale:toasted;
   const a=i*2.4,d=sqrt(i/78);
   anim.position.set(.104*d*cos(a),.073-.043*d*d+.005*sin(i),.146*d*sin(a));
   anim.scale.set(.011,.009,.022);anim.rotation.set(sin(i)*.48,i*.87,0);anim.updateMatrix();
   heap.setMatrixAt(i,anim.matrix);heap.setColorAt(i,color)
 }
 function spoonAt(p,tilt){
   seeds.visible=true;seeds.position.set(p.x-.109,1.24-.087*tilt,p.z-.135);
   head.rotation.x=.17+tilt*1.05
 }
 function rain(r,time){
   let moving=false,index=0;
   seedMesh=reserve(seedMesh,r.piles.size+r.seeds.length);
   function put(angle){
     anim.updateMatrix();seedMesh.setMatrixAt(index,anim.matrix);
     seedMesh.setColorAt(index,sin(angle)>.49?toasted:pale);index++
   }
   const height=n=>.22*(1-Math.exp(-.065*(n-1)));
   for(const s of r.piles.values()){
     const rise=height(s.count),fat=rise*.018;
     anim.position.set(s.x,topAt(s.x,s.z)+.012+rise*.5,s.z);
     anim.scale.set(.013+fat,.01+rise*.5,.024+fat);
     anim.rotation.set(.09*sin(s.angle),s.angle,.08*cos(s.angle));put(s.angle)
   }
   for(let i=0;i<r.seeds.length;i++){
     const s=r.seeds[i],t=M.clamp((time-s.start)/336);
     if(t<1)moving=true;
     if(!t)continue;
     const start=s.from,travel=Math.min(1,t*1.25);
     const pile=r.piles.get(R.seedKey(s));
     const floor=topAt(s.x,s.z)+.014+.003*cos(s.angle)+(pile?height(pile.count)+.014:0);
     s.y=floor;
     const y=t<.79?1.163+(s.y-1.163)*(t/.79)**2:s.y+sin((t-.79)/.21*PI)*.038;
     anim.position.set(start.x+(s.x-start.x)*travel,y,start.z+(s.z-start.z)*travel);
     anim.scale.set(.013,.009,.024);
     anim.rotation.set((1-t)*6.28+.2*sin(i*18),s.angle,.12*cos(i));
     put(s.angle)
   }
   seedMesh.count=index;seedMesh.instanceMatrix.needsUpdate=true;
   if(seedMesh.instanceColor)seedMesh.instanceColor.needsUpdate=true;
   return moving
 }
 function mode(phase,r){
   prep.visible=phase==='cut';dish.visible=!prep.visible;
   if(phase==='place'){transfer(r.pieces);droplets.opacity=.5}
   bottle.visible=phase==='oil';stream.visible=false;seeds.visible=phase==='seed';
   if(phase==='toss')bindOil()
 }
 return {stretch,boardPoint,bladeAt,boardLeaves,reset,pour,oilTrace,carryOil,spoonAt,rain,mode}
}
