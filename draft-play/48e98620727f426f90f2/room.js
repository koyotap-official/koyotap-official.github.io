'use strict';
function makeFreezer(canvas,wake,failed){
 const T=THREE,P=Packing,{min,max,abs,cos,sin,PI,sqrt,pow,sign}=Math;
 const ren=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'});
 ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
 const world=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,250);
 const group=parent=>{const g=new T.Group();parent.add(g);return g};
 const cabinet=group(world),drawer=group(world),collection=group(world);
 const load=url=>{const t=new T.TextureLoader().load(url,wake,undefined,failed);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
 const packs=load('packs.webp'),meal=load('meal.webp');
 const coat=(color,shininess=35,specular=0x222222,extra={})=>new T.MeshPhongMaterial({color,shininess,specular,...extra});
 const ice=coat(0xd1ebf8,55),white=coat(0xcce3ef,81,0x354752),teal=coat(0x17837f,140,0x548a83),aqua=coat(0x36a79f,96,0x48706d);
 // Reflection bands on the polished trim follow the actual surface normals.
 const chrome=new T.ShaderMaterial({
 vertexShader:'varying vec3 v;void main(){v=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 v;
 void main(){
   vec3 n=normalize(v);
   float f=n.y*.84+n.x*.18+.07;
   vec3 c=mix(vec3(.18,.25,.31),vec3(.87,.96,1.),smoothstep(-.2,.32,f));
   c=mix(c,vec3(.98,.71,.4),1.-smoothstep(-.7,-.37,f));
   c+=.54*exp(-pow(abs(f+.28)*24.,2.))+.65*exp(-pow(abs(f-.53)*10.,2.));
   c+=.34*pow(1.-abs(n.z),2.);
   gl_FragColor=vec4(c,1.);
 }`});
 const ambient=new T.HemisphereLight(0xfffbf6,0xd0edf7,1.49);world.add(ambient);
 const sun=new T.DirectionalLight(0xfff1db,2.04);sun.position.set(-23,64,-11);sun.target.position.set(12,0,14);
 sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);
 Object.assign(sun.shadow.camera,{left:-38,right:38,bottom:-42,top:42,near:1,far:150});
 sun.shadow.bias=-.00021;sun.shadow.normalBias=.038;
 world.add(sun,sun.target);
 const fill=new T.DirectionalLight(0xe1f7ff,.44);fill.position.set(3,6,1);world.add(fill);
 const make=(parent,geo,mat,x,y,z,cast=true)=>{
   const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;parent.add(o);return o
 };
 const shadows=new T.ShadowMaterial({color:0x472101,opacity:.39});
 make(world,new T.PlaneGeometry(200,180),shadows,12,-3.15,22,false).rotation.x=-PI/2;
 const geoCache=new Map();
 function rounded(w,h,d,r){
   r=min(w*.49,h*.49,d*.49,r);
   const key=[w,h,d,r].join(',');
   if(geoCache.has(key))return geoCache.get(key);
   // Reparameterize the sides to spend nearly all vertices on the curved edges.
   const g=new T.BoxGeometry(2,2,2,9,9,9),pos=g.attributes.position,norm=g.attributes.normal,uv=g.attributes.uv;
   const dir=new T.Vector3();
   for(let i=0;i<pos.count;i++){
     const a=pos.getX(i),b=pos.getY(i),c=pos.getZ(i);
     const t=v=>sign(v)*max(0,(abs(v)*9-1)/8);
     dir.set(t(a),t(b),t(c)).normalize();
     const x=sign(a)*(w/2-r)+r*dir.x,y=sign(b)*(h/2-r)+r*dir.y,z=sign(c)*(d/2-r)+r*dir.z;
     if(norm.getY(i)>.8)uv.setXY(i,.5+x/w,.5-z/d);
     pos.setXYZ(i,x,y,z);norm.setXYZ(i,dir.x,dir.y,dir.z)
   }
   geoCache.set(key,g);return g
 }
 const box=(parent,x,y,z,w,h,d,r,m,cast=true)=>make(parent,rounded(w,h,d,r),m,x,y,z,cast);
 const strip=(parent,x,y,z,w,h,d,m)=>make(parent,new T.BoxGeometry(w,h,d),m,x,y,z,false);
 function handle(parent,x,y,z,width,r){
   const pts=[],L=width/2;
   for(const s of [-1,1]){
     box(parent,x+s*L,y-.29,z,r*2.52,.8,r*2.66,r*.75,chrome)
   }
   for(const [u,v] of [[-L,-.32],[-L,.31],[-L+.38,.68],[-L+1.44,.79],[0,.85],[L-1.44,.79],[L-.38,.68],[L,.31],[L,-.32]])pts.push(new T.Vector3(x+u,y+v,z));
   make(parent,new T.TubeGeometry(new T.CatmullRomCurve3(pts),64,r,20,false),chrome,0,0,0);
 }
 // Coordinates are in drawer units. Moving the bin under the solid housing
 // occludes it in depth and leaves the front handle accessible.
 box(cabinet,12,2.27,-14.5,27.48,9.4,25.5,1.5,chrome);
 box(cabinet,12,2.52,-14.88,27.32,9.74,25.6,1.53,teal);
 handle(cabinet,4.77,7.4,-4.26,7.1,.56);
 cabinet.position.z=.84;
 box(cabinet,12,-2.4,-7,27,1.28,16.7,.62,coat(0x28515d),false);
 box(cabinet,12,6.13,-1.97,25.9,.26,.33,.12,chrome,false);
 box(cabinet,12,6.65,-2.22,25.42,.23,.14,.064,coat(0xcbe4dc),false);
 for(const x of [-1.08,25.08]){
   box(drawer,x,-.18,12.7,.81,3.64,28.3,.27,ice);
   box(drawer,x,1.64,12.7,.48,.27,28.05,.12,chrome);
 }
 const bed=coat(0x88b8d8,24),ridge=coat(0xaacde2),shade=coat(0x6892ae);
 box(drawer,12,-1.22,13,25.66,2.26,27.85,.83,bed);
 for(let i=0;i<33;i++)box(drawer,.48+i*.72,-.08,13,.24,.22,25.55,.103,ridge,false);
 for(const x of [-.41,24.41]){
   box(drawer,x,.87,13,.91,4.85,27.67,.36,ice);
   box(drawer,x,3.22,13,.96,.38,27.8,.17,white);
   strip(drawer,x<0?.13:23.87,.06,13,.12,.18,26,shade)
 }
 for(const z of [-.47,26.47]){
   box(drawer,12,.78,z,24.5,5.02,.96,.34,ice);
   box(drawer,12,3.22,z,25.13,.39,1.05,.18,white)
 }
 box(drawer,12,.36,29.88,27.33,6.4,5.92,1.17,teal);
 box(drawer,12,2.86,27.88,27.3,1.7,2.17,.72,aqua);
 box(drawer,12,3.54,27.28,26.7,.26,.32,.126,chrome);
 handle(drawer,12,3.72,30.84,16.1,.5);
 const arrows=group(drawer),enamel=coat(0xffedba);
 for(let j=0;j<2;j++)for(let s of [-1,1]){
   const a=box(arrows,12+.36*s,3.91,28.16+j*.59,1.07,.23,.25,.11,enamel,false);
   a.rotation.y=-s*.59
 }
 const frostGeo=new T.IcosahedronGeometry(1,0),frostMat=coat(0xe9faff,31,0xeeeeee,{transparent:true,opacity:.66,depthWrite:false});
 let seed=71118;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 function frost(parent,count,point){
   const mesh=new T.InstancedMesh(frostGeo,frostMat,count),o=new T.Object3D();
   for(let i=0;i<count;i++){
     const [x,y,z,r]=point(i);
     o.position.set(x,y,z);o.rotation.set(rand(),rand(),rand()*3);o.scale.set(r,r*.86,r*1.3);o.updateMatrix();mesh.setMatrixAt(i,o.matrix)
   }parent.add(mesh)
 }
 frost(drawer,620,i=>{
   const m=rand()**3;
   return [i%2===0?-.15+.52*rand():24.15-.52*rand(),3.44+rand()*.055,i%4>=2?26-26*m:26*m,.018+rand()*.073]
 });
 // Each bag is sealed around a crimped perimeter. Broad wrinkles follow
 // the direction of the seal. The image atlas is sampled only on the top.
 const print=coat(0xe6e8e5,74,0x49494a,{map:packs,side:T.DoubleSide});
 const food=coat(0xf7eee1,42,0x252222,{map:meal,side:T.DoubleSide});
 const packetColors=[0xd39759,0x347425,0x492d76,0xff9164,0x4dbfe8,0x20345b].map(c=>coat(c));
 const kraft=coat(0xe5b279),paper=coat(0xffe1ad),tray=coat(0xf7edcf),navy=coat(0x172942);
 const cold=coat(0x39b5ed,88,0x86c8ec),pale=coat(0x8edff9,72,0x85bbe8),blue=coat(0x1293d6,55),cream=coat(0xb4e8f5);
 const used=[];
 const edgeShadow=new T.ShaderMaterial({
   transparent:true,depthWrite:false,
   vertexShader:'varying vec2 st;void main(){st=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec2 st;void main(){vec2 d=max(abs(st)-vec2(.86),vec2(0.));gl_FragColor=vec4(.04,.12,.17,.30*(1.-smoothstep(.045,.14,length(d))));}'
 });
 const patchShadow=new T.PlaneGeometry(1,1);
 function contact(g,w,d){
   const sh=make(g,patchShadow,edgeShadow,.11,.025,.14,false);
   sh.rotation.x=-PI/2;sh.scale.set(w*1.14,d*1.15,1)
 }
 function picture(g,id,w,d,y,puff=false){
   const cols=puff?52:24,rows=puff?46:24;
   const plane=new T.PlaneGeometry(w,d,cols,rows),pos=plane.attributes.position,uv=plane.attributes.uv;
   const u0=id===2||id===5?.5:0,v0=id===1||id===2?.5:0;
   const inset=id===5?.014:.009;
   for(let i=0;i<pos.count;i++){
     const u=uv.getX(i),v=uv.getY(i),a=u*2-1,b=v*2-1;
     let x=a*w/2,z=-b*d/2,h=0;
     if(puff){
       const t=min(1-abs(a),1-abs(b)),rim=1-min(1,t*5),wave=sin(33*u+7*b)+cos(64*v+8*u);
       const round=pow(max(0,(1-pow(a,4))*(1-pow(b,4))),.43);
       h=1.78*round+.086*wave+.158*rim*sin(55*u+9*abs(b))+.047*cos(31*v+17*u);
       if(abs(b)>.935){h=.073*sin(u*137);z+=.067*cos(u*PI*cols)}
       x+=.071*rim*sin(43*v+a*13);z+=.061*rim*cos(12*u+5*v)
     }else{
       const r=.45,dx=max(0,abs(x)-w/2+r),dz=max(0,abs(z)-d/2+r),k=r/Math.max(r,Math.hypot(dx,dz));
       x-=sign(x)*dx*(1-k);z-=sign(z)*dz*(1-k);
       h=id===5?.08*sin(21*v+u)+.045*cos(11*u+v):.024*(1-a*a)*(1-b*b);
     }
     if(id!==0)uv.setXY(i,u0+inset+u*(.50-2*inset),v0+inset+v*(.50-2*inset));
     pos.setXYZ(i,x,h,z)
   }
   plane.computeVertexNormals();used.push(plane);
   make(g,plane,id===0?food:print,0,y,0);
 }
 function item(p){
   const g=group(collection),w=p.w-.17,d=p.h-.17,id=p.id;
   if(id===1||id===2){
     box(g,0,.65,0,w-.45,1.22,d-.38,.6,packetColors[id]);
     picture(g,id,w,d,1.06,true);
     for(const s of [-1,1])box(g,0,1.04,(d/2-.12)*s,w-.065,.11,.22,.051,packetColors[id],false)
   }else if(id===4){
     const sw=w-.72;
     box(g,.27,1.16,0,sw,2.15,d-.21,.72,blue);
     box(g,.27,1.84,0,sw-.16,1.15,d-.35,.55,cold);
     for(const s of [-1,0,1]){
       box(g,.28,2.42,d*s*.244,sw*.739,.27,d*.166,.13,pale,false);
       box(g,.28,2.52,d*s*.244,sw*.707,.22,d*.118,.107,blue,false);
       box(g,.28,2.62,d*s*.244,sw*.68,.106,d*.088,.051,cold,false)
     }
     box(g,-w/2+.51,1.34,0,.92,1.47,1.65,.24,cream);
     for(let i=0;i<5;i++)strip(g,-w/2+.14+.15*i,2.065,0,.06,.114,1.39,pale);
     frost(g,290,()=>[(rand()-.5)*(sw-.82)+.26,2.42+rand()*.25,(rand()-.5)*(d-.95),.014+.041*rand()])
   }else if(id===0){
     box(g,0,1.36,0,w-.3,2.68,d-.3,.73,kraft);
     box(g,0,2.56,0,w,.6,d,.28,paper);
     box(g,0,2.86,0,w-.07,.22,d-.07,.10,kraft);
     box(g,0,2.965,0,w-.78,.147,d-.78,.069,tray);
     picture(g,0,w-1.04,d-1.04,3.055);
     for(let i=0;i<2;i++)for(const s of [-1,1])strip(g,s*(w/2-.36),2.99,(i?1:-1)*(d*.36),.23,.05,1.38,kraft);
     frost(g,85,()=>[(rand()-.5)*(w-1.2),3.087,(rand()-.5)*(d-1.25),.01+.032*rand()])
   }else if(id===3){
     box(g,0,1.31,0,w,2.49,d,.38,packetColors[id]);picture(g,id,w-.18,d-.18,2.576)
   }else{
     box(g,0,1.06,0,w-.33,2.05,d-.35,.7,navy);
     box(g,0,2.01,0,w,.51,d,.24,packetColors[id]);
     picture(g,id,w-.33,d-.38,2.39);
     frost(g,280,()=>[(rand()-.5)*(w-.5),2.48,(rand()-.5)*(d-.52),.018+.042*rand()])
   }
   contact(g,w,d);
   return g
 }
 const parts=[];
 function rebuild(state){
   for(const p of parts)p.traverse(o=>{if(o.isInstancedMesh)o.dispose()});
   collection.clear();parts.length=0;used.splice(0).forEach(g=>g.dispose());
   for(const p of state.items)parts.push(item(p))
 }
 function resize(width,height){
   ren.setPixelRatio(min(window.devicePixelRatio||1,2,sqrt(2100000/width/height)));
   ren.setSize(width,height,false)
 }
 function draw(view,pose,closed,shift,age,angle,result,tilt,ready){
   const {cx,cy,k,width,height}=view;
   drawer.position.set(shift,0,-closed*28.6);
   arrows.position.z=-.15*(ready?2:1)*sin(age*(ready?6:3));
   arrows.scale.y=1+(ready?.032*(1+sin(6*age)):0);
   cabinet.visible=!result;arrows.visible=!result;
   parts.forEach((o,i)=>{
     const p=pose[i];
     o.position.set(p.x+(p.out?0:shift),p.y,p.z-(p.out?0:closed*28.6));
     o.rotation.set(p.tilt||0,-p.angle,p.bank||0,'YXZ');
     o.scale.setScalar(p.scale||1)
   });
   camera.left=-cx/k;camera.right=(width-cx)/k;camera.top=cy/k;camera.bottom=(cy-height)/k;
   const target=new T.Vector3(12,0,result?15:13),dist=110;
   camera.up.set(sin(angle),0,-cos(angle));
   camera.position.set(target.x-sin(angle)*sin(tilt)*dist,cos(tilt)*dist,target.z+cos(angle)*sin(tilt)*dist);
   camera.lookAt(target);camera.updateProjectionMatrix();ren.render(world,camera)
 }
 return {draw,resize,rebuild}
}
