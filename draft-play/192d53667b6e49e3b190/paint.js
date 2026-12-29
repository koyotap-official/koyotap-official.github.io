'use strict';
function pastryArt(canvas,lowMotion){
 const T=THREE,V=T.Vector3,M=PuffModel;
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-500,500,500,-500,1,5800);
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'});
 renderer.setClearColor(0,0);
 // Camera and pointer events share a square 1000-unit coordinate system.
 // Its projected bounds may extend past the screen for the bowl close-up.
 let viewport,dirty=true,box,serving,finale;
 const dock=document.getElementById('dock'),award=document.getElementById('award');
 const resize=()=>{dirty=true};
 if(typeof ResizeObserver!=='undefined'){
  const ro=new ResizeObserver(resize);
  for(const el of [canvas,dock,award])if(el)ro.observe(el)
 }
 window.addEventListener('resize',resize);
 function fit(phase,custom){
  const view=canvas.getBoundingClientRect(),W=view.width,H=view.height;
  if(W<1||H<1)return;
  const ctrl=dock.getBoundingClientRect(),wide=W/H>=1.2,result=phase==='result';
  const top=result?award.getBoundingClientRect().bottom-view.top+6:0;
  const right=wide?ctrl.left-view.left-8:W;
  const base=wide?H:ctrl.top-view.top-8;
  const room=Math.max(90,base-top);
  let side,cy=top+room*.5,cx=right*.5;
  if(phase==='mix'){
   side=Math.min(W*1.65,room*1.28,right*(wide?1.15:1.65));
   cy=room*(wide?.505:.537);
  }else if(phase==='pipe'||phase==='cream'){
   side=Math.min(right*(phase==='pipe'?1.096:1.085),room*(phase==='pipe'?1.34:1.19));
   cy=room*.50
  }else if(phase==='bake'){
   side=Math.min(right*(custom?1.06:1.21),room*(custom?1.2:1.49));
   cy=Math.min(H*.69-side*.223,base-side*.353);
  }else if(result){
   box={W,H,top,room,right};
   side=right;
   const style=canvas.parentNode.parentNode.style;
   style.setProperty('--hero-x',cx+'px');
   style.setProperty('--hero-y',cy+'px');
  }else{
   side=Math.min(right*(custom?1.055:1.187),room*(custom?1:1.105));cy=room*.51+side*.04;
  }
  if(wide&&!result)cx=Math.max(right*.5,Math.min(W*.5,right-side*(phase==='bake'?.405:.444)));
  const s=1000/side;
  cam.left=-cx*s;cam.right=(W-cx)*s;cam.top=cy*s;cam.bottom=(cy-H)*s;cam.updateProjectionMatrix();
  const dpr=Math.min(Math.max(1,window.devicePixelRatio||1),2.65,Math.sqrt(1750000/(W*H)),2200/Math.max(W,H));
  const rw=Math.round(W*dpr),rh=Math.round(H*dpr);
  if(canvas.width!==rw||canvas.height!==rh)renderer.setSize(rw,rh,false);
  viewport={left:view.left+cx-side/2,top:view.top+cy-side/2,width:side,height:side};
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
 function aim(elev,floor,yaw=0){
  const r=elev*Math.PI/180,at=new V(0,(floor-500)/Math.cos(r),0);
  cam.position.set(-Math.sin(yaw)*Math.cos(r)*3000,Math.sin(r)*3000,Math.cos(yaw)*Math.cos(r)*3000).add(at);
  cam.lookAt(at);cam.updateMatrixWorld()
 }
 function orbit(v){
  const {W,H,top,room,right}=box,t=v.travel;
  // Drop to filling level, climb over the far side, return to a hero view.
  const pitch=17+10*(1-t)**3-8*Math.sin(t*2*Math.PI)*Math.sin(t*Math.PI);
  const a=pitch*Math.PI/180,sin=Math.sin(a),cos=Math.cos(a);
  let high=0;
  for(const [height,radius] of serving.bands)high=Math.max(high,height*cos+radius*sin);
  const low=24+454*sin;
  const scale=Math.min(right*.485/serving.extent,room*.966/(high+low));
  const px=scale*(1-.115*Math.sin(t*Math.PI)**2);
  const cx=right*.5,cy=top+room*.5;
  cam.left=-cx/px;cam.right=(W-cx)/px;cam.top=cy/px;cam.bottom=(cy-H)/px;cam.updateProjectionMatrix();
  aim(pitch,500+(high-low)*.5,v.yaw);
  if(v.animate){
   finale??=makePuffFinale(T,scene);
   finale.update(v.age,v.legend,px*canvas.width/W,high);
   const glow=Math.exp(-(((v.age-2.18)/.26)**2));
   rim.intensity+=glow*1.85;
   fire.intensity=.23+.55*glow
  }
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
  // The original single pastry is still used for button-only piping.
  // Allocate the drawing surfaces only when someone actually draws.
  let free=null,swirl=null,ground=()=>0,ceiling=()=>0,capPosition=null;
  let lastStrokes,lastStamp,lastTip,lastBase,revision=0,seat=-1,seatGap=0;
  function update(r,g,phase,age){
   const pipe=phase==='pipe',bake=phase==='bake',filling=phase==='cream',cut=!pipe&&!bake;
   const heat=pipe?0:r.heat,shaped=r.dough.length>0,drawn=cut&&r.icing.length>0;
   let {w,h,gap,tilt}=M.dish(r,g,pipe);
   plate.visible=cut;
   contact.visible=far.visible=!shaped&&r.size>0;
   contact.scale.set(w*.57,w*.477,1);far.scale.set(w*.68,w*.56,1);far.position.x=w*.09;
   const landing=phase==='decorate'&&!lowMotion.matches?120*Math.pow(1-M.clamp(age*3.2),2):0;
   const open=filling&&!lowMotion.matches&&g===0?M.clamp(age*2.5):1;
   if(shaped&&!free){free=makePipedShell(T,choux);root.add(free.root)}
   if(drawn&&!swirl){swirl=makeSwirl(T);root.add(swirl.root)}
   choux.root.visible=!shaped&&(!pipe||r.size>0);
   if(free)free.root.visible=shaped;
   if(swirl)swirl.root.visible=drawn;
   cream.root.visible=cut&&!drawn&&g>0;
   const shell=shaped?free.update(r.dough,heat,cut):null;
   const bowl=(xx,zz)=>{
    const a=Math.hypot(xx,zz/.82)/w;
    if(a>.48)return 0;
    return h*(.152+.319*M.clamp((a-.12)/.247)**2)
   };
   ground=shaped?free.ground:bowl;
   let tip;
   if(drawn){
    const last=r.icing.at(-1).at(-1),basis=shaped?shell.version:w+'/'+h;
    if(r.icing!==lastStrokes||last!==lastTip||last.t!==lastStamp||basis!==lastBase){
     revision++;lastBase=basis;lastStrokes=r.icing;lastTip=last;lastStamp=last.t
    }
    const f=swirl.update({strokes:r.icing,ground,scale:1,revision});
    tip=new V(f.x,f.y-7,f.z);
    tilt=0;gap=0;
    if(!shaped&&!filling&&seat!==revision){
     for(let z=-.36*w;z<.36*w;z+=9)for(let x=-.45*w;x<.45*w;x+=9){
      const t=Math.hypot(x,z/.82)/w;
      if(t<.45)gap=Math.max(gap,swirl.heightAt(x,z)-h*(.49+.12*M.clamp((.37-t)/.22)))
     }
     seat=revision;seatGap=gap
    }
    if(!shaped&&!filling)gap=seatGap;
   }else if(cut&&g>0){
    const amount=M.clamp(g/32);
    const depth=gap+Math.min(h*.16,43)*amount+g*.47;
    const base=h*.48-Math.min(h*.16,43)*amount;
    const f=cream.update({width:w*(.4+.585*Math.sqrt(amount)+Math.max(0,g-50)*.004),height:depth,amount:g});
    cream.root.position.y=base;
    tip=new V(f.x,f.y+base-8,f.z)
   }else if(cut){
    const a=M.anchor(r);tip=new V(a.x,ground(a.x,a.z)+48+480*(1-open),a.z)
   }
   if(shaped){
    if(cut)free.close(filling,drawn?swirl:null,revision+(filling?'open':'closed'),filling?open*735:landing);
    else tip=new V(shell.x,Math.max(0,shell.y-6),shell.z)
   }else{
    choux.update({width:w,height:h,heat,cut,deposit:r.size,gap:filling?(open<1?open*735:null):gap+landing,tilt:filling?open*.43:tilt});
    if(!cut)tip=r.size?new V(choux.nozzle.x*w,h-7,choux.nozzle.z*w*.82):new V(0,40,0);
   }
   ceiling=(xx,zz)=>pipe?(shaped?free.rawHeight(xx,zz):0):
    Math.max(ground(xx,zz),drawn?swirl.heightAt(xx,zz):0);
   decor.visible=cut&&!filling;
   if(decor.visible){
    const capY=h*.48+gap+landing;
    decor.position.set(shaped?0:tilt*w*.22,shaped?0:capY,0);decor.rotation.z=shaped?0:tilt;
    for(const item of toppings)item.group.visible=false;
    r.tops.forEach(({i,u,v},n)=>{
     const b=top(n,i);
     let xx=(u-.5)*.72*w,zz=(v-.5)*.46*w;
     const point=shaped?free.nearest((u-.5)*850,(v-.5)*760):null;
     const size=(shaped?.64+.46*M.clamp(point.thickness/135):.74+.39*w/650)*[1.05,1.18,1.37][i];
     b.scale.setScalar(size);
     if(shaped)b.position.set(point.x,point.y-13*size,point.z);
     else b.position.set(xx,choux.surfaceY(xx,zz)-h*.48-16*size,zz);
     b.rotation.set(.15+v*.12,(u-.5)*.75+.23,-(u-.5)*.6+.09);
    });
    capPosition=p=>{
     if(shaped){
      const spot=free.nearest(p.x-500,0,p.y);
      return {u:M.clamp(.5+spot.x/850),v:M.clamp(.5+spot.z/760)}
     }
     const a=20*Math.PI/180;
     const xx=p.x-500-tilt*w*.22,dy=746-p.y-capY*Math.cos(a);
     const u=M.clamp(.5+xx/(w*.72));
     const z=(h*(.5-.93*(u-.5)**2)+xx*tilt)*Math.cos(a)-dy;
     return {u,v:M.clamp(.50+z/(w*.46*Math.sin(a)))}
    }
   }
   return tip
  }
  function pickHeight(p,phase){
   // Intersect the visible food once on press. Keeping that plane throughout
   // the gesture prevents the nozzle from lurching when it crosses a rim.
   const {angle,floor}=M.views[phase],rad=angle*Math.PI/180;
   const x=p.x-500;
   for(let z=390;z>=-390;z-=4){
    const y=(floor+z*Math.sin(rad)-p.y)/Math.cos(rad);
    if(y<0)return 0;
    if(y<=ceiling(x,z))return y
   }
   return 0
  }
  // Pick the frontmost visible topping. The hidden pool contains previous
  // fruit as well, so only raycast meshes actually being drawn this frame.
  function hitTop(p){
   const rect=canvas.getBoundingClientRect();
   const x=viewport.left-rect.left+viewport.width*p.x/1000;
   const y=viewport.top-rect.top+viewport.height*p.y/1000;
   const ray=new T.Raycaster();
   ray.setFromCamera(new T.Vector2(2*x/rect.width-1,1-2*y/rect.height),cam);
   let distance=Infinity,match=-1;
   toppings.forEach(({group},index)=>group.traverseVisible(o=>{
    if(!o.isMesh||o.isInstancedMesh)return;
    const hit=ray.intersectObject(o,false)[0];
    if(hit&&hit.distance<distance){distance=hit.distance;match=index}
   }));
   return match
  }
  return {root,update,pickHeight,hitTop,locateTop:p=>capPosition(p)}
 }
 const now=dish();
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
 tray.scale.z=1.16;
 const parchment=new T.Mesh(paper,new T.MeshStandardMaterial({color:0xd3b283,roughness:.86,side:T.DoubleSide}));
 parchment.receiveShadow=true;parchment.rotation.x=-Math.PI/2;tray.add(parchment);shade(tray,21,-23,11,596,453,.45);
 for(const side of [-1,1]){
  for(const [w,d,x,z] of [[18,653,side*433,0],[872,17,0,side*320]]){
   const lip=new T.Mesh(new T.BoxGeometry(w,38,d),pan);lip.position.set(x,-2,z);tray.add(lip);lip.castShadow=true;lip.receiveShadow=true
  }
 }
 // The oven backdrop has no depth. Catch real contact shadows where the
 // separate pastries meet its rack, including the spaces between strokes.
 const rack=new T.Mesh(new T.PlaneGeometry(1470,960),new T.ShadowMaterial({color:0x3c1304,opacity:.34}));
 rack.rotation.x=-Math.PI/2;rack.position.y=-1;rack.receiveShadow=true;scene.add(rack);
 const up=new V(0,1,0);
 let previous='',lastRecipe='',asleep=false,settle=0;
 function paint(time,phase,v){
  const r=v.recipe,g=phase==='pipe'||phase==='bake'?0:v.g;
  const stirring=phase==='mix',pipe=phase==='pipe',oven=phase==='bake',filling=phase==='cream';
  // Avoid issuing draw calls for an untouched still-life.
  const key=[phase,r.size,r.stretch,r.heat,g,v.mix,v.rest,JSON.stringify(r.tops),v.yaw].join('/');
  const custom=r.dough.length||r.icing.length,first=previous!==phase;
  if(dirty||first){fit(phase,custom);asleep=false}
  if(lastRecipe===key&&previous===phase&&!v.running&&!v.stirring&&v.age>1.35&&asleep&&time>settle)return;
  if(v.running||v.stirring)settle=time+650;
  previous=phase;lastRecipe=key;asleep=!v.running&&!v.stirring&&!v.animate&&v.age>1.35;
  if(finale)finale.root.visible=false;
  mix.root.visible=stirring;now.root.visible=!stirring;
  bag.visible=pipe||filling;tray.visible=pipe;rack.visible=oven;
  fire.intensity=oven?1.2+r.heat*1.5:0;
  sun.intensity=oven?1.35:2.1;rim.intensity=oven?.5:1.3;
  if(stirring){aim(40,756);mix.update(v,time)}
  else if(phase==='result'){
   if(first){
    now.update(r,g,phase,v.age);
    serving=measureServing(T,now.root)
   }
   orbit(v)
  }else{
   if(pipe||filling)aim(M.views[phase].angle,M.views[phase].floor);
   else aim(oven?(custom?27:16):20,oven?(custom?655:723):746);
   const tip=now.update(r,g,phase,v.age);
   if(bag.visible){
    const sign=Math.tanh((122-tip.x)/168);
    const squeeze=pipe?r.size:Math.min(g/80,1);
    bag.position.copy(tip);
    if(squeeze>0&&!v.running){
     const lift=1-(1-v.rest)**3;
     bag.position.x+=sign*lift*111;bag.position.y+=lift*174;bag.position.z-=lift*69
    }
    bag.quaternion.setFromUnitVectors(up,new V(sign*.53,1,-.48).normalize());
    bag.scale.set(1.15-.21*squeeze,1.18-.15*squeeze,1.15-.21*squeeze)
   }
  }
  renderer.render(scene,cam)
 }
 canvas.addEventListener('webglcontextrestored',()=>{lastRecipe='';asleep=false});
 paint.bounds=()=>viewport;
 paint.pickHeight=p=>now.pickHeight(p,previous);
 paint.locateTop=now.locateTop;
 paint.hitTop=now.hitTop;
 return paint
}
