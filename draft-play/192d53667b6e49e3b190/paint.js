'use strict';
function pastryArt(canvas,lowMotion){
 const T=THREE,V=T.Vector3,M=PuffModel;
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-500,500,500,-500,1,5800);
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'});
 renderer.setClearColor(0,0);
 // Camera and pointer events share a square 1000-unit coordinate system.
 // Its projected bounds may extend past the screen for the bowl close-up.
 let viewport,dirty=true;
 const dock=document.getElementById('dock'),head=document.getElementById('head');
 const resize=()=>{dirty=true};
 if(typeof ResizeObserver!=='undefined'){
  const ro=new ResizeObserver(resize);
  for(const el of [canvas,dock,head])if(el)ro.observe(el)
 }
 window.addEventListener('resize',resize);
 function fit(phase,prior){
  const view=canvas.getBoundingClientRect(),W=view.width,H=view.height;
  if(W<1||H<1)return;
  const ctrl=dock.getBoundingClientRect(),wide=W/H>=1.2,result=phase==='result';
  const top=result?head.getBoundingClientRect().bottom-view.top+4:0;
  const right=wide?ctrl.left-view.left-8:W;
  const base=wide?H:ctrl.top-view.top-8;
  const room=Math.max(120,base-top);
  let side,cy=top+room*.5,cx=right*.5;
  if(phase==='mix'){
   side=Math.min(W*1.65,room*1.28,right*(wide?1.15:1.65));
   cy=room*(wide?.505:.537);
  }else if(phase==='bake'){
   side=Math.min(right*1.21,room*1.49);
   cy=Math.min(H*.69-side*.223,base-side*.353);
  }else if(result){
   side=prior?Math.min(right*1.02,room*1.83):Math.min(right*1.16,room*1.12);
   cy=top+room*.5+(prior?-.06:.048)*side;
  }else if(phase==='decorate'){
   side=Math.min(right*1.187,room*1.105);cy=room*.51+side*.04;
  }else{
   side=Math.min(right*(phase==='pipe'?1.335:1.19),room*(phase==='pipe'?1.21:1.1));
   cy=room*.53;
  }
  if(wide)cx=Math.max(right*.5,Math.min(W*.5,right-side*(prior?.478:phase==='bake'?.405:.444)));
  const s=1000/side;
  cam.left=-cx*s;cam.right=(W-cx)*s;cam.top=cy*s;cam.bottom=(cy-H)*s;cam.updateProjectionMatrix();
  const dpr=Math.min(Math.max(1,window.devicePixelRatio||1),2.65,Math.sqrt(1750000/(W*H)),2200/Math.max(W,H));
  const rw=Math.round(W*dpr),rh=Math.round(H*dpr);
  if(canvas.width!==rw||canvas.height!==rh)renderer.setSize(rw,rh,false);
  viewport={left:view.left+cx-side/2,top:view.top+cy-side/2,width:side,height:side,prior};
  dirty=false
 }
 renderer.outputColorSpace=T.SRGBColorSpace;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 function light(color,x,y,z,power){
  const lamp=new T.DirectionalLight(color,power);lamp.position.set(x*160,y*160,z*160);scene.add(lamp);return lamp;
 }
 scene.add(new T.HemisphereLight(0xfff6e9,0xefbb93,1.7));
 const sun=light(0xfffcfa,-4,8,5,2.1),rim=light(0xfff9f3,3,4,-6,1.3);
 sun.castShadow=true;
 Object.assign(sun.shadow.camera,{left:-605,right:605,top:730,bottom:-500,near:100,far:2750});
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(768,768);
 sun.shadow.bias=-.0007;sun.shadow.normalBias=2.5;
 const fire=light(0xff792f,-2,6,-1,0);
 function aim(elev,floor){
  const r=elev*Math.PI/180,at=new V(0,(floor-500)/Math.cos(r),0);
  cam.position.set(0,Math.sin(r)*3000,Math.cos(r)*3000).add(at);
  cam.lookAt(at);cam.updateMatrixWorld()
 }
 function turn(parent,profile,mat){
  const mesh=new T.Mesh(new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),128),mat);
  mesh.receiveShadow=true;parent.add(mesh);return mesh
 }
 function shade(parent,x,y,z,w,d,alpha){
  const material=new T.ShaderMaterial({
   transparent:true,depthWrite:false,
   uniforms:{density:{value:alpha}},
   vertexShader:`varying vec2 p; void main(){p=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 p;uniform float density;
    void main(){float d=dot(p,p);gl_FragColor=vec4(.197,.073,.022,density*pow(max(0.,1.-d),2.));}`});
  const plane=new T.Mesh(new T.PlaneGeometry(2,2),material);
  plane.rotation.x=-Math.PI/2;plane.position.set(x,y,z);plane.scale.set(w,d,1);parent.add(plane);
  return plane
 }
 const mix=makeMix(T,turn,shade),kit=makeGarnish(T),bag=kit.bag();
 scene.add(mix.root,bag);
 const shadowed=obj=>obj.traverse(o=>{if(o.isMesh&&!o.material.transparent){o.receiveShadow=true;o.castShadow=true}});
 shadowed(bag);
 const milk=new T.MeshPhongMaterial({color:0xfff7e8,shininess:110,specular:0x777069});
 const cobalt=new T.MeshPhongMaterial({color:0x163d80,shininess:76});
 function dish(){
  const root=new T.Group(),choux=makeChoux(T),cream=kit.cream(),plate=new T.Group(),decor=new T.Group();
  scene.add(root);root.add(choux.root,cream.root,plate,decor);
  shadowed(cream.root);
  turn(plate,[[0,-23],[309,-23],[380,-14],[430,0],[450,10],[452,16],[449,19],[435,18],[362,3],[322,-1],[0,-1]],milk);
  turn(plate,[[449,11],[454,15],[452,19],[449,21],[440,20],[439,18]],cobalt);
  turn(plate,[[430,17],[425,17],[421,16],[417,14]],cobalt);
  shade(plate,18,-25,12,523,496,.59);
  const contact=shade(root,0,1,1,270,223,.85),far=shade(root,49,0,12,353,296,.39);
  const toppings=[];
  function top(index,i){
   if(!toppings[index]){
    const group=new T.Group();decor.add(group);toppings.push({group,items:[]})
   }
   const {group,items}=toppings[index];
   if(!items[i]){items[i]=kit.topping(i);shadowed(items[i]);group.add(items[i])}
   for(const item of items)if(item)item.visible=item===items[i];
   group.visible=true;return group
  }
  function update(r,g,phase,age,x=0,scale=1){
   const pipe=phase==='pipe',bake=phase==='bake',filling=phase==='cream',cut=!pipe&&!bake;
   const heat=pipe?0:r.heat;
   const {w,h,gap,tilt}=M.dish(r,g,pipe);
   root.position.x=x;root.scale.setScalar(scale);plate.visible=cut;
   contact.scale.set(w*.57,w*.477,1);far.scale.set(w*.68,w*.56,1);far.position.x=w*.09;
   const landing=phase==='decorate'&&!lowMotion.matches?120*Math.pow(1-M.clamp(age*3.2),2):0;
   const capY=h*.48+gap+landing;
   const open=filling&&!lowMotion.matches&&g===0?M.clamp(age*2.5):1;
   choux.update({width:w,height:h,heat,cut,deposit:r.size,gap:filling?(open<1?open*735:null):gap+landing,tilt:filling?open*.43:tilt});
   let tip;
   if(cut){
    const amount=M.clamp(g/32);
    const depth=gap+Math.min(h*.16,43)*amount+g*.47;
    const base=h*.48-Math.min(h*.16,43)*amount;
    const f=cream.update({width:w*(.4+.585*Math.sqrt(amount)+Math.max(0,g-50)*.004),height:depth,amount:g});
    cream.root.visible=g>0;
    cream.root.position.y=base;
    tip=new V(f.x,f.y+base-8+760*(1-open),f.z);
   }else{
    cream.root.visible=false;
    tip=new V(choux.nozzle.x*w,h-7,choux.nozzle.z*w*.82);
   }
   decor.visible=cut&&!filling;
   if(decor.visible){
    decor.position.set(tilt*w*.22,capY,0);decor.rotation.z=tilt;
    for(const item of toppings)item.group.visible=false;
    r.tops.forEach(({i,u,v},n)=>{
     const b=top(n,i),xx=(u-.5)*.72*w,zz=(v-.5)*.46*w;
     const size=(.74+.39*w/650)*[1.05,1.18,1.37][i];
     b.scale.setScalar(size);
     b.position.set(xx,choux.surfaceY(xx,zz)-h*.48-16*size,zz);
     b.rotation.set(.15+v*.12,(u-.5)*.75+.23,-(u-.5)*.6+.09);
    })
   }
   return tip.multiplyScalar(scale).add(root.position)
  }
  return {root,update,choux}
 }
 const now=dish(),before=dish();
 const tray=new T.Group();scene.add(tray);
 const pan=new T.MeshStandardMaterial({color:0x514c48,roughness:.48,metalness:.38});
 const trayBase=new T.Mesh(new T.BoxGeometry(872,19,635),pan);
 trayBase.position.y=-12;tray.add(trayBase);
 const paper=new T.PlaneGeometry(837,609,50,40),attr=paper.attributes.position;
 for(let i=0;i<attr.count;i++){
  const x=attr.getX(i),y=attr.getY(i);
  const edge=Math.pow(Math.max(Math.abs(x)/419,Math.abs(y)/305),12);
  attr.setZ(i,edge*(7+4*Math.sin(x*.04+y*.012)+2*Math.sin(y*.11)))
 }
 paper.computeVertexNormals();
 const parchment=new T.Mesh(paper,new T.MeshStandardMaterial({color:0xd3b283,roughness:.86,side:T.DoubleSide}));
 parchment.receiveShadow=true;parchment.rotation.x=-Math.PI/2;tray.add(parchment);shade(tray,21,-23,11,596,453,.45);
 for(const side of [-1,1]){
  for(const [w,d,x,z] of [[18,653,side*433,0],[872,17,0,side*320]]){
   const lip=new T.Mesh(new T.BoxGeometry(w,38,d),pan);lip.position.set(x,-2,z);tray.add(lip);lip.castShadow=true;lip.receiveShadow=true
  }
 }
 const up=new V(0,1,0);
 let previous='',lastRecipe='',asleep=false,settle=0;
 function paint(time,phase,v){
  const r=v.recipe,g=phase==='pipe'||phase==='bake'?0:v.g,prior=phase==='result'&&v.result.last!=null&&v.focus==null;
  const stirring=phase==='mix',pipe=phase==='pipe',oven=phase==='bake',filling=phase==='cream';
  // Avoid issuing draw calls for an untouched still-life.
  const key=[phase,r.size,r.stretch,r.heat,g,v.mix,v.dx,v.rest,JSON.stringify(r.tops),prior,v.result?.last,v.focus,v.yaw].join('/');
  if(dirty||previous!==phase||viewport?.prior!==prior){fit(phase,prior);asleep=false}
  if(lastRecipe===key&&previous===phase&&!v.running&&!v.stirring&&v.age>1.35&&asleep&&time>settle)return;
  if(v.running||v.stirring)settle=time+650;
  previous=phase;lastRecipe=key;asleep=!v.running&&!v.stirring&&v.age>1.35;
  mix.root.visible=stirring;now.root.visible=!stirring;before.root.visible=prior;
  bag.visible=pipe||filling;tray.visible=pipe;
  fire.intensity=oven?1.2+r.heat*1.5:0;
  sun.intensity=oven?1.35:2.1;rim.intensity=oven?.5:1.3;
  if(stirring){aim(40,756);mix.update(v,time)}
  else{
   aim(pipe?31:oven?16:filling?29:20,pipe?702:oven?723:filling?708:prior?676:746);
   const isolatePrevious=phase==='result'&&v.focus==='before';
   const k=prior?.51:1;
   now.root.rotation.y=before.root.rotation.y=phase==='result'?(v.yaw||0):0;
   const tip=now.update(isolatePrevious?v.previous:r,isolatePrevious?v.result.last:g,phase,v.age,prior?246:0,k);
   if(prior)before.update(v.previous,v.result.last,phase,v.age,-246,.51);
   if(bag.visible){
    const sign=pipe?1-v.dx*.001:1;
    const squeeze=pipe?r.size:Math.min(g/80,1);
    bag.position.copy(tip);
    if(squeeze>0&&!v.running){
     const lift=1-(1-v.rest)**3;
     bag.position.x+=lift*74;bag.position.y+=lift*110
    }
    bag.quaternion.setFromUnitVectors(up,new V(sign*.5-tip.x*.0012,1,-.3).normalize());
    bag.scale.set(1.15-.21*squeeze,1.18-.15*squeeze,1.15-.21*squeeze)
   }
  }
  renderer.render(scene,cam)
 }
 canvas.addEventListener('webglcontextrestored',()=>{lastRecipe='';asleep=false});
 paint.bounds=()=>viewport;
 return paint
}
