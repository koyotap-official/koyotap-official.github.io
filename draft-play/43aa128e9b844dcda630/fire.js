'use strict';
function makeGrill(canvas,wake){
 const T=THREE, M=Grill,{PI,sin,cos,max,min,hypot}=Math;
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.01,32);
 const gl=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
 const add=(p,o,x=0,y=0,z=0)=>{p.add(o);o.position.set(x,y,z);return o};
 const group=(p,...v)=>add(p,new T.Group(),...v);
 const ph=(color,shine=32,specular=0x444444)=>new T.MeshPhongMaterial({color,shininess:shine,specular});
 const flat=color=>new T.MeshBasicMaterial({color});
 const mesh=(p,g,m,...v)=>add(p,new T.Mesh(g,m),...v);
 const ball=(p,m,x,y,z,s,t,u)=>{let o=mesh(p,new T.SphereGeometry(1,16,10),m,x,y,z);o.scale.set(s,t,u);return o};
 const pole=(p,m,x,y,z,r,len,n=16,top=r)=>mesh(p,new T.CylinderGeometry(top,r,len,n),m,x,y,z);
 const ring=(p,m,r,y,t)=>{let o=mesh(p,new T.TorusGeometry(r,t,12,112),m,0,y,0);o.rotation.x=PI/2;return o};
 const disk=(p,m,r,y)=>{let o=mesh(p,new T.CircleGeometry(r,112),m,0,y,0);o.rotation.x=-PI/2;return o};
 const load=name=>new T.TextureLoader().load(name+'.webp',wake);
 const atlas=load('beef'),fire=load('coal');atlas.anisotropy=4;fire.colorSpace=T.SRGBColorSpace;
 add(scene,new T.HemisphereLight(0xfff5e9,0xc7785a,1.08));
 add(scene,new T.DirectionalLight(0xfff3de,2.14),-3,6,-4);
 add(scene,new T.DirectionalLight(0xffd4ac,.78),5,2,3);
 const steel=new T.ShaderMaterial({
   vertexShader:`varying vec3 N; void main(){N=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec3 N;void main(){vec3 n=normalize(N);vec3 r=reflect(vec3(0.,0.,-1.),n);
     float a=dot(r,normalize(vec3(.8,.2,.35)));
     float b=dot(r,normalize(vec3(-.48,-.6,.41)));
     vec3 tint=mix(vec3(.51,.31,.22),vec3(.96,.83,.69),smoothstep(-.6,.6,r.y));
     vec3 c=tint*(.22+.48*abs(a)+.25*smoothstep(-.1,.25,b)+.18*sin(16.*a));
     c+=vec3(1.,.93,.82)*(.95*pow(abs(b),18.)+.62*pow(abs(a),42.)+.5*exp(-abs(r.y-.54)*22.));
     gl_FragColor=vec4(c,1.);}`
 });
 const dark=ph(0x291f1b),black=ph(0x191617,18,0x323232),gold=ph(0xbb803b);
 const board=group(scene),grate=group(board),dish=group(board);
 function shadow(parent,r,depth,alpha,y){
   const material=new T.ShaderMaterial({transparent:true,depthWrite:false,
     uniforms:{alpha:{value:alpha}},
     vertexShader:`varying vec2 U;void main(){U=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
     fragmentShader:`varying vec2 U;uniform float alpha;void main(){vec2 p=abs(2.*U-1.);float d=pow(p.x,4.)+pow(p.y,4.);gl_FragColor=vec4(.045,.01,0.,alpha*(1.-smoothstep(.22,1.,d)));}`});
   const o=mesh(parent,new T.PlaneGeometry(r*2,depth*2),material,.012,y,.022);o.rotation.x=-PI/2;return o
 }
 const coalMat=new T.MeshBasicMaterial({map:fire});
 disk(grate,flat(0x120802),1.012,-.23);disk(grate,coalMat,.91,-.128);
 const wall=pole(grate,dark,0,-.098,0,.93,.21,112);wall.material=new T.MeshPhongMaterial({side:T.BackSide,color:0x392319});
 ring(grate,steel,.969,-.037,.066);ring(grate,black,.907,-.018,.018);
 ring(grate,steel,.884,-.008,.013);ring(grate,steel,1.022,-.054,.015);
 mesh(grate,new T.CylinderGeometry(1.002,1.002,.17,112,1,true),black,0,-.145,0);
 ring(grate,steel,1.003,-.156,.013);ring(grate,dark,1.009,-.101,.016);
 const wire=ph(0x594540,52,0xd8c6af);
 const stamp=new T.Object3D();
 function arrayMesh(parent,geometry,material,count,place){
   const batch=add(parent,new T.InstancedMesh(geometry,material,count));
   for(let i=0;i<count;i++){
     stamp.rotation.set(0,0,0);stamp.scale.set(1,1,1);
     place(stamp,i);stamp.updateMatrix();batch.setMatrixAt(i,stamp.matrix)
   }
 }
 arrayMesh(grate,new T.CylinderGeometry(.008,.008,1,8),wire,46,(o,i)=>{
   const q=(i%23-11)*M.grid;
   o.scale.y=2*Math.sqrt(.88**2-q*q);
   if(i<23){o.position.set(q,-.025,0);o.rotation.x=PI/2}
   else{o.position.set(0,-.009,q);o.rotation.z=PI/2}
 });
 arrayMesh(grate,new T.BoxGeometry(.043,.091,.009),black,64,(o,i)=>{
   const a=i*PI/32;o.position.set(.897*sin(a),-.066,.897*cos(a));o.rotation.y=a
 });
 function slab(p,w,d,r,y,h,m){
   const s=new T.Shape(),a=w/2,b=d/2;
   s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);
   s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);
   s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);
   const o=mesh(p,new T.ExtrudeGeometry(s,{depth:h,bevelSegments:4,bevelThickness:.012,bevelSize:.012}),m,0,y,0);
   o.rotation.x=-PI/2;return o
 }
 const china=ph(0xfff6de,74,0x88847a),indigo=ph(0x162b43,35);
 // Ingredient slate and porcelain serving ware are separate groups. The split
 // layout is introduced on the first flip, after the player releases the cut.
 function makeTray(cooked,split){
   const t=group(scene),w=split?.925:1.982,h=split?1.162:1.016;
   const mat=cooked?china:black,lip=cooked?indigo:ph(0x754832,24),edge=cooked?.136:.062;
   shadow(t,w*.61,h*.647,.87,-.123);
   slab(t,w,h,edge,-.121,.076,mat);
   slab(t,w-.014,h-.014,edge,-.07,.045,lip);
   slab(t,w-.041,h-.041,edge*.87,-.032,.02,mat);
   slab(t,w-.068,h-.068,edge*.76,-.02,.009,cooked?ph(0xece4cf,36):ph(0x1e1917,23,0x222222));
   if(cooked){
     const blue=ph(0x234f7d,39),s=split?.78:1;
     for(const dir of [-1,1]){
       for(let n=-2;n<=2;n++){
         const x=dir*(w*.5-.105)+.014*n,z=dir*(h*.5-.114)-.012*n;
         const leaf=ball(t,blue,x,.008,z,.011*s,.003,.069*s);
         leaf.rotation.y=dir*1.1+.26*n
       }
     }
   }
   t.visible=false;return t
 }
 const slates=[makeTray(false,false),makeTray(false,true)],porcelain=[makeTray(true,false),makeTray(true,true)];
 function trays(step,view){
   const split=!!view.split;
   for(let i=0;i<2;i++){
     slates[i].visible=(step===0||step===1&&view.rawOnly)&&i===0||step===1&&split&&i===1;
     porcelain[i].visible=(step===1&&!view.rawOnly||step===2)&&i===Number(split);
     slates[i].position.set(view.tx-i*.521,0,view.tz);
     porcelain[i].position.set(view.tx+i*.521,0,view.tz)
   }
 }
 const profile=[[0,-.13],[.65,-.13],[.95,-.035],[1,.038],[1.003,.067],[.989,.077],[.947,.065],[.879,.012],[.815,0],[0,0]].map(([x,y])=>new T.Vector2(x,y));
 const ceramic=mesh(dish,new T.LatheGeometry(profile,128),china);ceramic.material.side=T.DoubleSide;
 ring(dish,indigo,.992,.076,.01);ring(dish,gold,.975,.075,.004);
 ring(dish,indigo,.861,.012,.006);ring(dish,indigo,.845,.008,.0035);
 arrayMesh(dish,new T.SphereGeometry(1,8,5),indigo,100,(o,i)=>{
   const a=i*PI/50;
   o.position.set(sin(a)*.923,.046,cos(a)*.923);o.scale.set(.006,.004,.052);
   o.rotation.set(-.66,a,0,'YXZ')
 });
 const food=group(board);
 function meat(id){
   const root=group(food),pivot=group(root);
   const shade=shadow(root,.304,.188,.46,.005);
   shade.position.z=.005;
   const body=makeBeef(T,M,atlas,id);
   pivot.add(body.cut);
   return {root,pivot,shade,...body}
 }
 const meatArt=Array.from({length:6},(_,i)=>meat(i));
 const ray=new T.Raycaster(),cuts=meatArt.map(o=>o.cut);
 function pick(x,y,v){
   ray.setFromCamera(new T.Vector2(2*x/v.width-1,1-2*y/v.height),cam);
   for(const hit of ray.intersectObjects(cuts,false)){
     const id=cuts.indexOf(hit.object);
     if(meatArt[id].root.visible&&hit.uv)return {id,g:{x:hit.uv.x,z:hit.uv.y}}
   }
   return null
 }
 const tongs=group(scene),arms=[];
 for(let sign of [-1,1]){
   const arm=group(tongs,0,sign*.024,0);arms.push({arm,sign});
   mesh(arm,new T.BoxGeometry(1.24,.023,.066),steel,.73,.01,0);
   ball(arm,steel,.092,0,0,.166,.023,.061);
   for(let j=0;j<4;j++)ball(arm,steel,-.042,.001,(j-1.5)*.021,.03,.021,.017);
 }
 tongs.rotation.order='YXZ';tongs.rotation.y=.52;tongs.rotation.z=.31;
 const bottle=group(scene),tare=ph(0x732302,41,0x723005);
 const pour=group(bottle);pour.rotation.z=-.87;
 pole(pour,indigo,0,.072,0,.024,.132,24,.05);
 pole(pour,gold,0,.023,0,.034,.013,24);
 ball(pour,indigo,0,.297,0,.153,.234,.153);
 pole(pour,gold,0,.474,0,.109,.03,32);
 pole(pour,indigo,0,.528,0,.075,.101,32,.092);
 const stream=pole(scene,tare,0,0,0,.014,1,10,.011);
 const spoon=group(scene),handle=mesh(spoon,new T.BoxGeometry(.75,.034,.056),gold,.446,.089,0);
 handle.rotation.z=.176;
 ball(spoon,steel,0,0,0,.162,.057,.124);
 spoon.rotation.order='YXZ';spoon.rotation.y=.59;spoon.rotation.x=.69;
 const onion=ph(0x509611,22,0x161f0a),lime=ph(0x8ec832),seed=ph(0xf2ce85);
 const tubular=new T.TorusGeometry(.024,.0075,6,11),ellipse=new T.SphereGeometry(1,10,6);
 for(let i=0;i<29;i++){
   const d=.115*Math.sqrt(i/29);
   mesh(spoon,tubular,i%2?onion:lime,d*cos(2.4*i),.09-d*.53,d*.82*sin(2.4*i)).rotation.x=1.38+i*.59
 }
 // Keep settled toppings in expandable instance buffers. Further pours over the same
 // spot deepen its glaze, while chives spring out and settle on the existing pile.
 const dummy=new T.Object3D(),scatter=new Map(),falling=[];
 function batch(g,m){
   let count=0,size=128,o;
   function grow(){
     const b=new T.InstancedMesh(g,m,size);b.frustumCulled=false;b.count=count;
     if(o){b.instanceMatrix.array.set(o.instanceMatrix.array);food.remove(o);o.dispose()}
     food.add(b);o=b
   }
   grow();
   return {add(){if(count===size){size*=2;grow()}o.count=++count;return count-1},
    set(i,x,y,z,a,b,w,h,d){
      dummy.position.set(x,y,z);dummy.rotation.set(a,b,0,'YXZ');dummy.scale.set(w,h,d);dummy.updateMatrix();
      o.setMatrixAt(i,dummy.matrix);o.instanceMatrix.needsUpdate=true
    },reset(){o.count=count=0}}
 }
 // A continuous film follows the ceramic and the ridges of the meat.
 // Each sample spreads radially, merging with previous strokes. Only touched
 // vertices and triangles are uploaded. No history of pointer paths is retained.
 const N=192,L=N+1,level=new Float32Array(L*L),wet=new Uint8Array(L*L);
 const positions=new Float32Array(L*L*3),idx=new Uint16Array(N*N*6);
 for(let j=0;j<L;j++)for(let i=0;i<L;i++){
   const k=j*L+i;positions[3*k]=2*i/N-1;positions[3*k+2]=2*j/N-1
 }
 const glaze=new T.BufferGeometry();
 const pos=new T.BufferAttribute(positions,3),tri=new T.BufferAttribute(idx,1);
 glaze.setAttribute('position',pos);glaze.setIndex(tri);glaze.setDrawRange(0,0);
 const sauce=mesh(food,glaze,new T.ShaderMaterial({
   side:T.DoubleSide,vertexShader:`varying vec3 vPos;
    void main(){vPos=(modelViewMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*vec4(vPos,1.);}`,
   fragmentShader:`varying vec3 vPos;
    void main(){vec3 n=normalize(cross(dFdx(vPos),dFdy(vPos)));n=n.z<0.?-n:n;
    float e=pow(max(dot(n,normalize(vec3(-.26,.46,1.))),0.),36.);
    vec3 col=mix(vec3(.25,.037,.008),vec3(.56,.17,.023),abs(n.z))+.026*sin(28.*vPos.x+21.*vPos.y);
    col+=vec3(.43,.32,.17)*e;gl_FragColor=vec4(col,.91);}`,
   transparent:true
 }));
 sauce.frustumCulled=false;sauce.renderOrder=2;
 const rings=[batch(tubular,onion),batch(tubular,lime),batch(ellipse,seed)];
 // A one-time height raster from the actual, plated triangles supports both
 // the liquid film and the garnish, including stacks and curled edges.
 const fieldSize=448,field=new Float32Array(fieldSize*fieldSize);
 let baked=false;
 function bakeSurface(list){
   field.fill(0);
   const r=(fieldSize-1)*.5;
   for(const b of list)if(b.active){
     const obj=meatArt[b.id],geo=obj.cut.geometry,pts=geo.attributes.position;
     const sign=b.face?-1:1,h=b.y+obj.update(b,0,0,0);
     const tx=cos(b.a),tz=sin(b.a),vertices=[];
     for(let i=0;i<pts.count;i++){
       const x=pts.getX(i),z=pts.getZ(i)*sign;
       vertices.push({x:r*(1+b.x+x*tx-z*tz),z:r*(1+b.z+x*tz+z*tx),y:h+pts.getY(i)*sign})
     }
     const ids=geo.index.array;
     for(let i=0;i<ids.length;i+=3){
       const a=vertices[ids[i]],d=vertices[ids[i+1]],c=vertices[ids[i+2]];
       const ux=d.x-a.x,uz=d.z-a.z,vx=c.x-a.x,vz=c.z-a.z,det=ux*vz-vx*uz;
       if(det>=-1e-7)continue;
       const left=max(0,Math.ceil(min(a.x,d.x,c.x))),right=min(fieldSize-1,max(a.x,d.x,c.x));
       const top=max(0,Math.ceil(min(a.z,d.z,c.z))),bot=min(fieldSize-1,max(a.z,d.z,c.z));
       for(let j=top;j<=bot;j++)for(let k=left;k<=right;k++){
         const u=((k-a.x)*vz-(j-a.z)*vx)/det,v=(ux*(j-a.z)-uz*(k-a.x))/det;
         if(u<0||v<0||u+v>1)continue;
         const n=j*fieldSize+k;field[n]=max(field[n],a.y+(d.y-a.y)*u+(c.y-a.y)*v)
       }
     }
   }
   baked=true
 }
 function surface(list,p,key){
   if(!baked)bakeSurface(list);
   const a=(fieldSize-1)*.5,i=Math.round((1+p.x)*a),j=Math.round((1+p.z)*a);
   const h=field[i+j*fieldSize]||0;
   if(h>0&&key)M.garnish(list,p,key);
   return max(.004+h,(hypot(p.x,p.z)-.84)*.59)
 }
 function drip(list,p){
   const y=surface(list,p,'sauce'),x=(1+p.x)*N/2,z=(1+p.z)*N/2;
   const radius=3.24+.42*sin(19*p.x+13*p.z);
   for(let j=Math.floor(z)-4;j<=z+4;j++)for(let i=Math.floor(x)-4;i<=x+4;i++){
     let d=1-((x-i)**2+(z-j)**2)/radius**2;
     if(d<=0)continue;
     let k=j*L+i;
     if(!wet[k]){
       wet[k]=1;
       const a=glaze.drawRange.count;
       idx.set([k,k+L,k+1,k+1,k+L,k+L+1],a);glaze.drawRange.count=a+6
     }
     level[k]=min(6,level[k]+d*.76);
     for(const v of [k,k+1,k+L,k+1+L]){
       let q={x:positions[3*v],z:positions[3*v+2]};
       positions[3*v+1]=surface(list,q)+.017*(1-Math.exp(-level[v]));
     }
   }
   pos.needsUpdate=true;tri.needsUpdate=true;
   return y
 }
 function sprinkle(list,p,now){
   for(let i=0;i<9;i++){
     const angle=Math.random()*2*PI,d=i?Math.random()*.165:0;
     const q=M.circle(p.x+cos(angle)*d,p.z+sin(angle)*d,.91);
     const type=i%3,key=Math.round(q.x*31)+Math.round(q.z*31)*128+type*16384;
     const h=surface(list,q,'green');
     let o=scatter.get(key);
     if(!o){o={batch:rings[type],index:rings[type].add(),doses:0};scatter.set(key,o)}
     o.doses++;
     Object.assign(o,{from:p,x:q.x,z:q.z,h:h+.017+.066*(1-Math.exp(-o.doses*.18)),
       a:angle,b:1.2+Math.random()*.65,type,when:now+i*8});
     if(!o.live){o.live=true;falling.push(o)}
   }
 }
 function rain(now){
   for(let i=falling.length-1;i>=0;i--){
     const o=falling[i],t=M.clamp((now-o.when)/320),s=t**2;
     const h=o.h+(1-s)*.39+.036*Math.sin(PI*t);
     const w=o.type===2?[.011,.006,.019]:[.92,1.08,1.37];
     o.batch.set(o.index,o.from.x+(o.x-o.from.x)*t,h,o.from.z+(o.z-o.from.z)*t,o.b+(1-t)*4,o.a,...w);
     if(t===1){o.live=false;falling.splice(i,1)}
   }
 }
 const under=shadow(board,1.15,1.13,.84,-.199);
 function resize(w,h){
    gl.setPixelRatio(min(2,devicePixelRatio||1,1920/max(w,h)));gl.setSize(w,h,false)
 }
 function draw(view,list,step,held,aim,now,pitch,yaw,reduced){
   const {width,height,cx,cy,r}=view;
   cam.left=-cx/r;cam.right=(width-cx)/r;cam.top=cy/r;cam.bottom=(cy-height)/r;
   cam.position.set(0,7*sin(pitch),7*cos(pitch));cam.lookAt(0,0,0);cam.updateProjectionMatrix();
   board.rotation.y=yaw;
   trays(step,view);
   grate.visible=step<2;dish.visible=!grate.visible;
   const glow=reduced?0:sin(.006*now)*.045+.017*sin(.0023*now);
   coalMat.color.setRGB(.96+glow,.86+glow,.83+glow);
   let tongAt=null,anim=step===1&&list.some(b=>b.active);
   for(const b of list){
     const {root,pivot,shade,update}=meatArt[b.id];
     root.visible=b.active||step<3&&(step!==2||b.used);
     if(!root.visible)continue;
     const p=M.at(b,view);
     let x=p.x,z=p.z,y=b.active?b.y:0,a=p.a,lift=0,angle=b.turns*PI;
     let size=p.scale||1,bend=0,sx=0,sz=0,settle=0,g={x:0,z:0};
     const inHand=held?.b===b;
     if(inHand){
       const pose=M.holdPose(b,p,held.hand,held.p,now,reduced);
       ({x,z,y,a,size,lift,bend,sx,sz,g}=pose);
       anim=true
     }else if(b.flight&&!reduced){
       const f=b.flight,u=M.clamp((now-f.t)/f.duration),t=u*u*(3-2*u);
       x+=(f.x-x)*(1-t);z+=(f.z-z)*(1-t);y+=(f.y-y)*(1-t);
       a+=(f.a-a)*(1-t);size+=(f.size-size)*(1-t);
       angle-=f.flip?(1-t)*PI:0;
       g=f.g;
       const arc=sin(PI*u);
       if(f.drop){
         const weight=1-u*u;
         lift=f.lift*weight;
         bend=f.bend*weight*(1-.18*u);
         sx=f.sx*weight;sz=f.sz*weight
       }else{
         bend=arc*(f.flip?.46:1);
         lift=arc*(f.flip?.394:.44)
       }
       if(u===1)b.flight=null;else anim=true
     }
     const age=now-b.touchdown;
     if(!inHand&&!reduced&&age>=0&&age<350){
       settle=Math.exp(-age*.012)*sin(age*.041);anim=true
     }
     const hot=step===1&&M.landing(b,now)&&!inHand;
     const base=update(b,bend,hot?1:0,now,g,sx,sz,settle);
     root.position.set(x,y+lift,z);root.rotation.y=-a;root.scale.setScalar(size);
     pivot.position.y=base;pivot.rotation.x=angle;
     // Keep a soft shadow on the grate even when the slice is high above it.
     shade.position.y=(.006-lift)/size;
     shade.position.x=.012+lift*.066;shade.position.z=.005+lift*.12;
     const spread=M.shrink(b)*(1+lift*.34);
     shade.scale.set(spread,spread,1);
     shade.material.uniforms.alpha.value=.36/(1+lift*5);
     if(inHand||(!held?.b&&lift>.004)){
       const gx=g.x*size*M.shrink(b),gz=g.z*size*M.shrink(b);
       tongAt={x:x+gx*cos(a)-gz*cos(angle)*sin(a),z:z+gx*sin(a)+gz*cos(angle)*cos(a),
         y:y+lift+base*size-sin(angle)*gz,gap:M.radius(b)*size*(1-.18*bend),lean:sx}
     }
   }
   if(!tongAt&&step===0&&!list.some(b=>b.active)){
     const a=M.tray(list[2],view);
     tongAt={x:a.x+.065,z:a.z+.015,y:.169+(reduced?0:.026*sin(now*.004)),gap:.077,lean:0}
   }
   tongs.visible=!!tongAt&&step<3;
   if(tongs.visible){
     const {x,y,z,gap,lean}=tongAt;
     tongs.rotation.y=.52+lean*.28;tongs.rotation.z=.26+lean*.12;
     tongs.position.set(x,y,z);
     for(const {arm,sign} of arms){
       arm.position.y=sign*(gap+.011);
       arm.rotation.z=-sign*(gap+.005)*.78
     }
   }
   const p=aim.p,live=now-aim.when;
   const hint=step>=3&&step<=4&&aim.when===-Infinity;
   bottle.visible=step===3&&(hint||live<234);
   stream.visible=step===3&&live<112;
   spoon.visible=step===4&&(hint||live<475);
   if(bottle.visible){
     bottle.position.set(p.x,.42+aim.height,p.z);stream.position.set(p.x,.21+aim.height,p.z);stream.scale.y=.43;
     pour.rotation.z=stream.visible?-.84:-1.17
   }
   if(spoon.visible)spoon.position.set(p.x,.39+.064*sin(PI*M.clamp(live/244)),p.z);
   if(!hint&&step>=3&&live<490)anim=true;
   rain(reduced||step===5?Infinity:now);
   gl.render(scene,cam);return anim||falling.length>0
 }
 function reset(){baked=false;glaze.drawRange.count=0;level.fill(0);wet.fill(0);scatter.clear();falling.length=0;for(const b of rings)b.reset()}
 return {resize,draw,drip,sprinkle,reset,pick}
}
