'use strict';
function makeBowl(canvas,invalidate){
 const T=THREE,V=T.Vector3,M=Salad;
 const {sin,cos,sqrt,min,max,abs,hypot,PI,pow}=Math,TAU=2*PI;
 let seed=9782;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const range=(a,b)=>a+rnd()*(b-a),lerp=(a,b,u)=>a+(b-a)*u;
 const ren=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
 ren.setClearColor(0,0);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.05,25);
 const bowl=new T.Group(),utensils=new T.Group(),dish=new T.Group();
 scene.add(dish);dish.add(bowl,utensils);
 const make=(geo,material,parent=bowl,cast=true)=>{
   const o=new T.Mesh(geo,material);o.castShadow=cast;o.receiveShadow=true;parent.add(o);return o
 };
 const glaze=(color,shine=54,reflect=0x24221c,more={})=>new T.MeshPhongMaterial({color,shininess:shine,specular:reflect,...more});
 const lamp=(color,intens,x,y,z)=>{let l=new T.DirectionalLight(color,intens);l.position.set(x,y,z);scene.add(l);return l};
 scene.add(new T.HemisphereLight(0xfffcf2,0xffdeba,1.78));
 const sun=lamp(0xfff7ed,2.06,-2.4,5,-1.9);
 lamp(0xfffbf9,1.08,2,3.8,3.2);
 sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
 Object.assign(sun.shadow.camera,{top:1.95,bottom:-1.95,left:-1.95,right:1.95,near:1,far:10});
 sun.shadow.bias=-.00023;sun.shadow.normalBias=.005;
 const ground=make(new T.PlaneGeometry(10,10),new T.ShadowMaterial({opacity:.29,color:0x5a2605}),scene,false);
 ground.rotation.x=-PI/2;ground.position.y=-.008;
 const contact=make(new T.CircleGeometry(1,80),new T.ShaderMaterial({
  transparent:true,depthWrite:false,vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 v;void main(){float r=length(v-.5)*2.;gl_FragColor=vec4(.24,.07,.01,(1.-smoothstep(.36,1.,r))*.53);}'
 }),scene,false);contact.rotation.x=-PI/2;contact.position.y=-.004;contact.scale.setScalar(1.12);
 // Thrown porcelain profile. The blue bands are inlaid in the inner wall.
 const white=glaze(0xfff9ea,76,0x4d4943,{side:T.DoubleSide}),blue=glaze(0x244578,60,0x242a33);
 const curve=(points,material)=>make(new T.LatheGeometry(points.map(([r,y])=>new T.Vector2(r,y)),128),material);
 curve([[0,.05],[.407,.05],[.409,.011],[.42,0],[.476,0],[.49,.012],[.49,.049],[.57,.078],[.67,.118],[.75,.166],[.835,.224],[.9,.282],[.963,.354],[1.012,.43],[1.042,.507],[1.046,.525],[1.041,.537],[1.032,.544],[1.019,.544],[1.01,.536],[1.002,.514],[.978,.458],[.941,.396],[.892,.331],[.815,.254],[.721,.193],[.62,.151],[.477,.123],[.27,.115],[0,.115]],white);
 const ring=(r,y,w)=>{let o=make(new T.TorusGeometry(r,w,8,144),blue,bowl,false);o.rotation.x=PI/2;o.position.y=y};
 ring(1.003,.52,.0063);ring(.995,.50,.0046);ring(.949,.414,.005);ring(1.032,.478,.005);
 const specks=new T.InstancedMesh(new T.SphereGeometry(.0105,8,7),blue,66);
 const dummy=new T.Object3D();
 for(let i=0;i<66;i++){
   const a=TAU*i/66;dummy.position.set(sin(a)*.978,.458,cos(a)*.978);dummy.updateMatrix();specks.setMatrixAt(i,dummy.matrix)
 }bowl.add(specks);
 // Each torn cabbage square has its own veins, ridges, rolled edges and footprint.
 const texture=new T.TextureLoader().load('leaves.webp',invalidate);
 texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
 const material=glaze(0xfffef7,46,0x242719,{map:texture,side:T.DoubleSide,vertexColors:true});
 material.shadowSide=T.DoubleSide;
 const leaves=[];
 function cabbage(index,radius,angle,h,layer){
   const n=12,g=new T.PlaneGeometry(1,1,n,n),pos=g.attributes.position,uv=g.attributes.uv;
   const width=range(.33,.436),length=range(.32,.45);
   const patch=[0,1,2,3,2,3,0,2,3,1,0][index%11],phase=rnd()*TAU;
   const curl=range(.012,.072),wave=range(.017,.034),bend=range(-.045,.066);
   const col=[],shade=(layer===0?.76:layer===1?.90:1)*range(.91,1.02);
   for(let v=0;v<pos.count;v++){
     const u=pos.getX(v)*2,w=-pos.getY(v)*2;
     const edge=pow(abs(u),4)+pow(abs(w),4);
     const crinkle=sin(13*u+2*w+phase)*cos(11*w-u*3)+.35*sin(24*w+13*u+phase);
     let x=u*width*.5*(.96+.083*sin(4*w+phase)+.049*sin(11*w+phase)-.077*w*w)+range(-.007,.007);
     let z=w*length*.5*(.96+.097*cos(6*u+phase)-.05*u*u)+range(-.009,.009);
     let y=curl*u*u+bend*w*w+.028*sin(4*u+phase+w)*cos(3.5*w)+wave*crinkle*(.24+.53*edge)+.025*u*w;
     pos.setXYZ(v,x,y,z);
     const val=(.92+.085*sin(4*u+w+phase)*cos(3.5*w)+.026*crinkle)*shade;
     col.push(val,val,val);
     uv.setXY(v,(patch%2)*.5+.016+uv.getX(v)*.468,(patch<2?.5:0)+.016+uv.getY(v)*.468)
   }
   g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();
   let o=make(g,material);
   leaves.push({o,r:radius,a:angle,h,yaw:rnd()*TAU,pitch:range(-.44,.44),roll:range(-.38,.38),phase,layer})
 }
 for(const [n,rad,h,layer,offset] of [[1,0,.32,0,0],[8,.35,.28,0,.2],[15,.607,.294,0,0],[14,.641,.367,1,.4],[8,.40,.386,1,.7],[4,.16,.43,1,.12],[15,.677,.438,2,.08],[10,.48,.475,2,.24],[5,.247,.528,2,.4],[1,0,.575,2,.1]]){
   for(let i=0;i<n;i++)cabbage(leaves.length,rad+range(-.026,.026),offset+TAU*i/n+range(-.065,.065),h+range(-.018,.018),layer)
 }
 // A small height field is rebuilt only at rest from actual leaf vertices.
 const side=111,bed=new Float32Array(side*side),tmp=new V();
 const coord=v=>Math.max(0,Math.min(side-1,Math.round((v+1)*55)));
 function settle(){
   bed.fill(.28);
   for(const leaf of leaves){
     const o=leaf.o;o.updateMatrix();const p=o.geometry.attributes.position;
     for(let i=0;i<p.count;i++){
       tmp.fromBufferAttribute(p,i).applyMatrix4(o.matrix);
       const j=coord(tmp.x)+coord(tmp.z)*side;
       bed[j]=max(bed[j],tmp.y)
     }
   }
 }
 function topAt(x,z){
   const p=coord(x)+coord(z)*side;
   let y=.32;
   for(let k=-2;k<=2;k++)for(let j=-2;j<=2;j++)y=max(y,bed[p+k+side*j]-.006*(k*k+j*j));
   return y
 }
 function leafPose(turn=0,t=0,move=null){
   for(const [i,l] of leaves.entries()){
     const amp=(move?move.power:0)*(.21+.4*(.5+.5*cos(l.phase)))*(.4+.3*l.layer);
     const flight=4*t*(1-t)*amp;
     const a=l.a+turn*(l.layer===1?-.19:.12)+sin(l.phase+turn*.7)*.07;
     const dx=move?.x||0,dz=move?.z||0,r=l.r*(1-flight*.29);
     l.o.position.set(r*cos(a)+flight*dx*.19,l.h+flight,r*sin(a)+flight*dz*.19);
     l.o.rotation.set(l.pitch+flight*(dz*2.1+sin(i)*2),l.yaw+turn*(.13+.27*sin(i))+flight*sin(i*3),l.roll+flight*(cos(i*12)-dx*2.8),'YXZ')
   }
 }
 // Vermilion lacquer chopsticks. Tips separate as the bundle leaves them.
 const lacquer=glaze(0xa80c05,90,0x836357),sticks=[];
 for(const s of [-1,1]){
   const root=new T.Group();utensils.add(root);
   const rod=make(new T.CylinderGeometry(.043,.014,3.68,14),lacquer,root);rod.position.y=1.84;
   make(new T.SphereGeometry(.013,9,7),lacquer,root);
   for(const h of [1.93,1.966,2.05]) {
     const gold=make(new T.CylinderGeometry(.027,.027,.018,16),glaze(0xffcc67),root);gold.position.y=h
   }
   sticks.push({root,s})
 }
 const up=new V(0,1,0);
 function pinch(point,open){
   utensils.visible=open<1;
   if(!utensils.visible)return;
   for(const {root,s} of sticks){
     const sep=s*(.037+.12*min(1,open*2));
     root.position.set(point.x+sep+open*open*1.68,1.052+open*.86,point.z+sep+.035-open*open);
     root.quaternion.setFromUnitVectors(up,new V(.79+.075*s,.42,-.52+.085*s).normalize())
   }
 }
 const sections=20,bands=8,grain=new T.Color();
 const stripMat=glaze(0xffffff,47,0x29231e,{side:T.DoubleSide,vertexColors:true});
 function strip(i){
   const g=new T.BufferGeometry(),index=[],colors=[];
   const geo=new T.Float32BufferAttribute(new Float32Array((sections+1)*bands*3),3);
   geo.setUsage(T.DynamicDrawUsage);
   const phase=i*2.39,width=range(.013,.022),length=range(.165,.311);
   const darkness=range(.73,1.34);
   for(let j=0;j<=sections;j++)for(let k=0;k<bands;k++){
     grain.setHex(k===0||k===4?0x603e22:0x362116).multiplyScalar(darkness*range(.68,1.3));
     if(rnd()<.083)grain.lerp(new T.Color(0xe5dab7),.27);
     colors.push(grain.r,grain.g,grain.b);
     const a=j*bands+k,b=j*bands+(k+1)%bands;
     if(j<sections)index.push(a,b,a+bands,b,b+bands,a+bands)
   }
   g.setAttribute('position',geo);g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
   g.setIndex(index);const body=make(g,stripMat);body.frustumCulled=false;
   const points=()=>Array.from({length:sections+1},()=>new V());
   return {body,i,phase,length,width,geo,from:points(),to:points(),now:points()}
 }
 const all=Array.from({length:M.N},(_,i)=>strip(i));
 function held(strip,p){
   let {i,phase,length,now}=strip;
   for(let j=0;j<=sections;j++){
     const u=j/sections-.5,b=u*length;
     now[j].set(p.x+.063*cos(phase)+b*cos(i*1.3)+.013*sin(u*16+phase),
       1.067+.053*sin(phase*3.45)-u*u*length*2.05+sin(i*8)*b*.6+.012*cos(12*u+phase),
       p.z+.062*sin(phase)+b*sin(i*1.3)+.022*sin(u*8+i))
   }
 }
 function drape(strip,p){
   const {to,i,phase,length}=strip,cosA=cos(p.angle),sinA=sin(p.angle);
   for(let j=0;j<=sections;j++){
     const u=j/sections-.5;
     const r=u*length,k=.021*sin(u*7+phase)+.008*cos(17*u+phase)+.065*(u*u-.125);
     let x=p.x+cosA*r+sinA*k,z=p.z+sinA*r-cosA*k;
     const c=M.circle(x,z,.889);x=c.x;z=c.z;
     to[j].set(x,topAt(x,z)+.014+.0035*sin(j+i),z);
   }
   // Bridge creases rather than having a strand plunge through the leaves.
   for(let j=1;j<=sections;j++)to[j].y=max(to[j].y,to[j-1].y-.014);
   for(let j=sections-1;j>=0;j--)to[j].y=max(to[j].y,to[j+1].y-.014);
   for(let j=1;j<sections;j++)to[j].y=(to[j-1].y+3*to[j].y+to[j+1].y)*.2;
   for(const p of to){
     const idx=coord(p.x)+coord(p.z)*side;
     for(const k of [0,-1,1,-side,side])bed[idx+k]=max(bed[idx+k],p.y-.002);
   }
 }
 const d=new V(),n=new V(),b=new V();
 function skin(s){
   const {now,geo,width,phase}=s;
   for(let j=0;j<=sections;j++){
     const p=now[j],frac=j/sections;
     d.subVectors(now[min(j+1,sections)],now[max(j-1,0)]).normalize();
     n.crossVectors(d,up).normalize();b.crossVectors(n,d);
     const w=width*(.88+.15*sin(frac*15+phase))*(j===0||j===sections?.69:1);
     for(let k=0;k<bands;k++){
       let a=TAU*k/bands,across=cos(a)*w,h=sin(a)*.0068+across*.26*sin(frac*11+phase);
       geo.setXYZ(j*bands+k,p.x+n.x*across+b.x*h,p.y+n.y*across+b.y*h,p.z+n.z*across+b.z*h)
     }
   }
   geo.needsUpdate=true;s.body.geometry.computeVertexNormals()
 }
 function rest(strips,turn){
   leafPose(turn);settle();
   for(const s of all){drape(s,strips[s.i]);s.to.forEach((v,j)=>s.now[j].copy(v));skin(s)}
 }
 function aim(p){
   pinch(p,0);
   for(const s of all){held(s,p);skin(s)}
 }
 function prepare(strips,turn){
   for(const s of all)s.now.forEach((v,j)=>s.from[j].copy(v));
   leafPose(turn);settle();
   for(const s of all)drape(s,strips[s.i])
 }
 function move(t,turn,force,origin){
   let f=force?4*t*(1-t):0;
   if(force){
     leafPose(turn-1+t,t,force);
     const w=force.power*f,tilt=w*(t-.5)*.92;
     bowl.position.set(force.x*w*(.33-.43*t),w*.14,force.z*w*(.33-.43*t));
     bowl.rotation.set(-tilt*force.z,0,tilt*force.x);
     contact.scale.setScalar(1.12+.05*f)
   }else pinch(origin,min(1,t*1.5));
   for(const s of all){
     const u=M.clamp((t-.09*(s.i%5)/5)/(.81+.105*cos(s.i)));
     const v=force?u:u*u;
     for(let j=0;j<=sections;j++){
       const p=s.now[j].lerpVectors(s.from[j],s.to[j],v);
       let wave=(j/sections-.5)*.26*sin(s.phase+u*4);
       if(force){
         p.y+=u*(1-u)*4*force.power*(.59+.18*cos(s.i*3.1)+wave);
         p.x+=.055*sin(s.phase)*4*u*(1-u);
         p.z+=.067*cos(s.phase)*4*u*(1-u)
       }else p.y+=.034*4*u*(1-u)*sin(s.i)
     }
     skin(s)
   }
 }
 let box=null;
 function resize(width,height){
   ren.setPixelRatio(min(window.devicePixelRatio||1,2,sqrt(2100000/(width*height))));
   ren.setSize(width,height,false)
 }
 function draw(view,yaw,pitch){
   box=view;
   const {width:w,height:h,cx,cy,r}=view;
   // Offset the camera frustum, keeping camera orbit centered on the food.
   cam.left=-cx/r;cam.right=(w-cx)/r;cam.top=cy/r;cam.bottom=(cy-h)/r;
   cam.position.set(sin(yaw)*cos(pitch)*7,.398+sin(pitch)*7,cos(yaw)*cos(pitch)*7);
   cam.lookAt(0,.398,0);cam.updateProjectionMatrix();ren.render(scene,cam)
 }
 function point(x,y){return M.circle((x-box.cx)/box.r,((y-box.cy)/box.r+.08)/sin(1.095),.678)}
 function reset(){
   bowl.rotation.set(0,0,0);bowl.position.set(0,0,0);leafPose();
   aim({x:0,z:.095})
 }
 reset();
 return {resize,aim,reset,rest,prepare,move,point,draw}
}
