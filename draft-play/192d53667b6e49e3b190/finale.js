'use strict';
// Measure the finished meshes once. A cylinder per height band bounds all
// angles of the orbit, including a tall off-centre topping or split shells.
function measureServing(T,root){
 const p=new T.Vector3(),bands=new Map();
 let extent=0;
 root.updateMatrixWorld(true);
 root.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.material.transparent)return;
  const g=o.geometry,idx=g.index;
  const n=Math.min(g.drawRange.count,idx?idx.count:g.attributes.position.count);
  const seen=idx?new Uint8Array(g.attributes.position.count):null;
  for(let j=0;j<n;j++){
   const i=idx?idx.getX(j):j;
   if(seen){if(seen[i])continue;seen[i]=1}
   o.getVertexPosition(i,p).applyMatrix4(o.matrixWorld);
   const y=8*Math.ceil(p.y/8);
   const radius=Math.sqrt(p.x*p.x+p.z*p.z);
   if(radius>(bands.get(y)||0))bands.set(y,radius);
   extent=Math.max(extent,radius)
  }
 });
 return {extent,bands}
}

// Gold foil follows two ballistic showers. The second shower blooms just
// behind the rim as the counter lands. Both share a single instanced mesh.
function makePuffFinale(T,scene){
 const root=new T.Group();root.visible=false;scene.add(root);
 const foil=new T.PlaneGeometry(1,1,1,5);
 const pos=foil.attributes.position;
 for(let n=0;n<pos.count;n++){
  const y=pos.getY(n),x=pos.getX(n);
  pos.setXYZ(n,x*Math.cos(y*1.9),y,.13*Math.sin(y*5)+x*Math.sin(y*1.9)*.43)
 }
 foil.computeVertexNormals();
 const metal=new T.MeshPhongMaterial({color:0xffffff,side:T.DoubleSide,specular:0xfff5d7,shininess:15});
 const pieces=new T.InstancedMesh(foil,metal,106),dummy=new T.Object3D();
 pieces.frustumCulled=false;pieces.instanceMatrix.setUsage(T.DynamicDrawUsage);
 root.add(pieces);
 const tau=2*Math.PI,clamp=PuffModel.clamp;
 const rand=i=>{const v=Math.sin(i*73.6842+7.77)*41651.6;return v-Math.floor(v)};
 const colors=[0xffc231,0xffe17c,0xd1273b,0xffaf1f,0xfff6df,0xf57d52,0xe0991d];
 const seeds=Array.from({length:pieces.count},(_,i)=>{
  pieces.setColorAt(i,new T.Color(colors[i%colors.length]));
  const second=i>=44,angle=i*2.39996;
  return {x:Math.sin(angle),z:Math.cos(angle),s:rand(i+600),
   launch:(second?1.99:.04)+rand(i+150)*.22,
   vy:1050+rand(i+80)*500,r:260+rand(i)*90,
   vr:116+rand(i+900)*222,spin:5+rand(i+700)*6,a:angle}
 });
 // Camera-facing four-point sugar glints with a soft halo, depth-tested
 // against the pastry. Size in device pixels follows the ortho scale.
 const stars=new T.BufferGeometry(),xyz=[],seed=[];
 for(let i=0;i<94;i++){
  const a=i*2.39996,r=315+rand(50+i)*325;
  xyz.push(r*Math.cos(a),25+rand(300+i)*800,r*Math.sin(a));seed.push(rand(i))
 }
 stars.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 stars.setAttribute('seed',new T.Float32BufferAttribute(seed,1));
 const u={clock:{value:0},ratio:{value:1},fade:{value:1}};
 const sparkle=new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:u,
  vertexShader:`attribute float seed;
   uniform float clock,ratio,fade;varying float strength;
   void main(){
    float p=clock*(1.9+seed*1.5)+seed*43.;
    vec3 spot=position+vec3(19.*sin(p),65.*clock,11.*cos(p));
    spot.y=mod(spot.y,850.);
    vec4 view=modelViewMatrix*vec4(spot,1.);
    gl_Position=projectionMatrix*view;
    float blink=pow(max(0.,sin(p*1.8)),4.);
    strength=(.22+.78*blink)*fade;
    gl_PointSize=max(1.,ratio*(12.+(36.+60.*seed)*blink));
   }`,
  fragmentShader:`varying float strength;
   void main(){
    vec2 p=abs(gl_PointCoord*2.-1.);
    float d=length(p);
    float core=1.-smoothstep(.04,.18,d);
    float ray=pow(max(0.,1.-min(p.x,p.y)*10.-max(p.x,p.y)),2.);
    float glow=max(0.,1.-d);
    vec3 tint=mix(vec3(1.,.67,.09),vec3(1.,1.,.95),min(1.,core+ray*5.));
    gl_FragColor=vec4(tint,min(1.,core+ray*2.9+.77*glow*glow)*strength);
   }`
 });
 const starsMesh=new T.Points(stars,sparkle);starsMesh.frustumCulled=false;
 starsMesh.renderOrder=4;root.add(starsMesh);
 // Curved ballistic trails on two fans of gold sparks, behind the actual
 // dish. Each trail tapers to a point and falls as the sparks burn out.
 const lines=44,steps=7,verts=lines*(steps+1)*2;
 const trails=new T.BufferGeometry(),trace=new T.BufferAttribute(new Float32Array(verts*3),3);
 const tint=new T.BufferAttribute(new Float32Array(verts*4),4),indices=[];
 for(let i=0;i<lines;i++)for(let j=0;j<steps;j++){
  const k=2*(i*(steps+1)+j);
  indices.push(k,k+1,k+2,k+1,k+3,k+2)
 }
 trails.setIndex(indices);trails.setAttribute('position',trace);trails.setAttribute('color',tint);
 const burst=new T.Mesh(trails,new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,
  vertexColors:true,depthWrite:false}));
 burst.frustumCulled=false;burst.renderOrder=3;root.add(burst);
 function fireworks(age,legend,height){
  burst.visible=age>2.02&&age<3.58;
  if(!burst.visible)return;
  let k=0;
  for(let i=0;i<lines;i++){
   const side=i%2?1:-1,bearing=i*2.39996;
   const elapsed=age-2.04-rand(241+i)*.1-(side>0?.16:0);
   const opacity=clamp(elapsed*14)*clamp((1.04-elapsed)*2.25);
   const speed=(legend?540:405)*(1+.52*rand(i+212));
   const dx=Math.cos(bearing),dy=Math.sin(bearing);
   for(let j=0;j<=steps;j++){
    const u=j/steps,t=Math.max(0,elapsed-(1-u)*.24);
    const radius=speed*(1-Math.exp(-3*t))/3;
    const width=(1.25+u*3)*opacity;
    for(let face=-1;face<=1;face+=2){
     trace.setXYZ(k,side*296+dx*radius+face*dy*width,
      height*(side<0?.59:.46)+dy*radius-122*t*t-face*dx*width,-388+Math.sin(i)*radius*.5);
     tint.setXYZW(k++,1,.32+.55*u,.01+.42*u*u,opacity*u)
    }
   }
  }
  trace.needsUpdate=tint.needsUpdate=true
 }
 function update(age,legend,scale,height){
  root.visible=true;
  const fade=clamp((4.22-age)/.6);
  u.clock.value=age;u.ratio.value=scale*1.13;u.fade.value=fade*clamp(age*5);
  fireworks(age,legend,height);
  for(let i=0;i<seeds.length;i++){
   const b=seeds[i],t=age-b.launch;
   const k=t>0?fade*clamp(t*6)*clamp((1.93-t)*3):0;
   const h=74+b.vy*t-831*t*t;
   if(!k||h<0||(!legend&&i%3===0)){
    dummy.scale.setScalar(0);dummy.position.set(0,-10000,0)
   }else{
    const d=b.r+b.vr*t+19*Math.sin(t*5+b.a);
    dummy.position.set(d*b.x,h,d*b.z);
    dummy.rotation.set(t*b.spin+b.a,b.a+t*4,b.a+t*2.8);
    const w=(8+12*b.s)*k*clamp(h/65);
    dummy.scale.set(w,w*(i%5?1.56:2.8),w)
   }
   dummy.updateMatrix();pieces.setMatrixAt(i,dummy.matrix)
  }
  pieces.instanceMatrix.needsUpdate=true
 }
 return {root,update}
}
