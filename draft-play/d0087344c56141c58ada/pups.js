'use strict';
// Sculpted as a tiny articulated puppet. Coordinates inside the rig are mm.
// Root axes: +Y up, +Z forward. No texture files, timers or random draws.
function rainPup(T,kind=0){
 const dark=kind===1,hand=dark?-1:1;
 const {sin,cos,pow,abs,sqrt,exp,PI}=Math,twopi=2*PI;
 const sat=t=>Math.min(1,Math.max(0,t)),mix=(a,b,t)=>a+(b-a)*t;
 const smooth=(a,b,t)=>{t=sat((t-a)/(b-a));return t*t*(3-2*t)};
 const sq=x=>x*x,bell=(x,q)=>exp(-sq(x/q)),power=(x,q)=>Math.sign(x)*pow(abs(x),q);
 const group=new T.Group(),rig=new T.Group();
 group.name=dark?'Black and tan Shiba':'Red Shiba';
 group.add(rig);rig.scale.setScalar(.001);
 const C=c=>new T.Color(c),blend=(a,b,t)=>a.clone().lerp(b,sat(t));
 const blush=C(0xff997a),coat=C(dark?0x2d2d34:0xe68a36),flank=C(dark?0x454248:0xffb65c),
       ridge=C(dark?0x171923:0xb75220),tan=C(dark?0xe29b57:0xffce84),
       milk=C(0xfff0d5),cream=C(0xfff7e7),shadow=C(0xc7a380),earPink=C(0xe89781),
       inner=C(dark?0x774943:0xb85241),nose=C(0x241c20),ink=C(0x160f14),lip=C(0x38181d),
       gum=C(0x8d3643),pink=C(0xf07985),glint=C(0xffffff),brass=C(0xffbc38),
       collar=C(dark?0x08aaa8:0xdc2730),edge=C(dark?0x035260:0x8d1424);
 const wetness={value:0};
 const puppet=new T.MeshPhongMaterial({vertexColors:true,shininess:19,specular:0x141114});
 puppet.onBeforeCompile=g=>{
   g.uniforms.coatWet=wetness;
   const common='varying vec3 partInfo, fibrePos;\n';
   g.vertexShader=common+'attribute vec3 area;\n'+g.vertexShader.replace('#include <begin_vertex>',
     '#include <begin_vertex>\npartInfo=area;fibrePos=position;');
   g.fragmentShader=common+'uniform float coatWet;\n'+g.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     float role=partInfo.x;
     if(abs(role-1.)<.3){
       // Tufts taper from crown towards rump. Work in object space so they
       // travel with the dog, even during side-to-side shakes.
       vec3 p=fibrePos;
       float a=sin(.14*p.y+sin(.08*p.x)+.15*p.z);
       float b=sin(2.46*p.x+.69*p.z+.31*p.y+a*1.95);
       float c=sin(1.55*p.z+.37*p.y+2.4*a);
       float hair=.040*b+.034*c+.031*a;
       diffuseColor.rgb*=vec3(1.+hair)*(1.-coatWet*(.16+.09*a));
     }
   `).replace('#include <opaque_fragment>',`
     vec3 nn=normalize(normal);
     float velvet=1.-max(0.,dot(normalize(vViewPosition),nn));
     float glints=max(0.,dot(nn,normalize(vec3(-.29,.62,.77))));
     float bounce=max(0.,dot(nn,normalize(vec3(.75,.18,.63))));
     if(abs(role-1.)<.3){
       vec3 softness=vec3(.79,.73,.65)*(.12+.09*nn.y);
       outgoingLight+=diffuseColor.rgb*.081+softness*velvet*velvet;
       outgoingLight+=vec3(.28,.39,.49)*coatWet*(.43*pow(glints,24.)+.38*pow(bounce,52.));
     }else if(abs(role-2.)<.3){
       // Warm iris seen through a glassy, deep black cornea.
       vec2 q=partInfo.yz;
       float r=length(q);
       float iris=smoothstep(.49,.68,r)*(1.-smoothstep(.84,.96,r));
       float catchlight=smoothstep(.36,.74,q.y+.11*q.x);
       outgoingLight=vec3(.006,.004,.006);
       outgoingLight+=vec3(.15,.071,.023)*iris*(.48-.45*q.y);
       outgoingLight+=vec3(.058,.077,.091)*catchlight;
       outgoingLight+=vec3(.72,.88,1.)*(.44*pow(glints,58.)+.13*pow(bounce,41.));
     }else if(abs(role-3.)<.3){
       outgoingLight+=vec3(.30,.34,.38)*(.62*pow(glints,22.)+.26*pow(bounce,27.));
     }else if(abs(role-4.)<.3){
       outgoingLight+=vec3(1.,.79,.26)*(.23+.88*pow(glints,12.)+.52*pow(bounce,17.));
     }else if(role>4.5){
       outgoingLight=diffuseColor.rgb*1.22;
     }
     #include <opaque_fragment>
   `)
 };
 // Merge surfaces by bone, keeping the entire puppet on one material.
 function node(parent,x=0,y=0,z=0){
   const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g
 }
 function part(parent,name,X=0,Y=0,Z=0){
   const g=node(parent,X,Y,Z);g.name=name;
   const pos=[],col=[],area=[],ix=[];
   function vertex(x,y,z,c,id,u=0,v=0){
     pos.push(x,y,z);col.push(c.r,c.g,c.b);area.push(id,u,v)
   }
   // First parameter winds around +Y. Start on the front and go right.
   function skin(N,M,sample,id=1,wrap=true,reverse=false){
     const start=pos.length/3,n=wrap?N:N+1;
     for(let j=0;j<=M;j++)for(let i=0;i<n;i++){
       const [x,y,z,c,u,v]=sample(i/N,j/M);
       vertex(x,y,z,c,id,u,v);
       if(i<N&&j<M){
         const a=start+j*n+i,b=start+j*n+(i+1)%n,c0=a+n,d=b+n;
         if(reverse)ix.push(a,c0,b,b,c0,d);else ix.push(a,b,c0,b,d,c0);
       }
     }
   }
   function oval(x,y,z,w,h,d,color,id=1,N=14,M=10,warp=null){
     skin(N,M,(u,v)=>{
       const a=twopi*u,b=(v-.5)*PI,rx=sin(a)*cos(b),ry=sin(b),rz=cos(a)*cos(b);
       const c=typeof color==='function'?color(rx,ry,rz):color;
       const p=warp?warp(rx,ry,rz):[rx,ry,rz];
       return [x+w*p[0],y+h*p[1],z+d*p[2],c,rx,ry]
     },id)
   }
   // Circular sections normal to a curve, carrying a consistent binormal.
   function pipe(n,m,path,color,id=1,axis=[0,0,1]){
     let A=new T.Vector3(...axis);
     const curve=t=>path(sat(t)),pts=[];
     for(let j=0;j<=m;j++){
       let v=j/m,p=curve(v),b=curve(v+.001),a=curve(v-.001);
       let H=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();
       const B=new T.Vector3().crossVectors(H,A).normalize();
       A=new T.Vector3().crossVectors(B,H).normalize();pts.push([p,A,B])
     }
     skin(n,m,(u,v)=>{
       const [p,A,B]=pts[Math.round(v*m)],a=twopi*u;
       const x=cos(a)*p[3],y=sin(a)*(p[4]??p[3]);
       const c=typeof color==='function'?color(u,v,A,B):color;
       return [p[0]+x*A.x+y*B.x,p[1]+x*A.y+y*B.y,p[2]+x*A.z+y*B.z,c]
     },id)
   }
   function tuft(x,y,z,dx,dy,dz,w,c){
     const n=pos.length/3;
     vertex(x-w,y+.4,z+.3,c,1);vertex(x+w,y-.4,z+.3,c,1);
     vertex(x+dx,y+dy,z+dz,blend(c,cream,.027),1);
     vertex(x,y-.55,z-1.38*w,c,1);
     ix.push(n,n+2,n+1,n,n+3,n+2,n+2,n+3,n+1)
   }
   function done(){
     const b=new T.BufferGeometry();
     for(const [name,arr] of [['position',pos],['color',col],['area',area]])
       b.setAttribute(name,new T.Float32BufferAttribute(arr,3));
     b.setIndex(ix);b.computeVertexNormals();b.computeBoundingSphere();
     const m=new T.Mesh(b,puppet);m.name=name;m.castShadow=true;g.add(m);
     return g
   }
   return {skin,pipe,oval,tuft,done,g};
 }
 const spine=node(rig,0,142,0);
 const neck=node(spine,0,105,88);
 const face=part(neck,'Hand sculpted face');
 // Rounded forehead flowing into broad cheek pads and a short raised muzzle.
 function width(y){
   return 124*(1-.07*(y/99)+.069*bell(y+31,27))*sqrt(Math.max(0,1-sq(y/99)))
 }
 function faceZ(x,y){
   const h=sqrt(Math.max(0,1-sq(y/99))),w=width(y);
   const z=98*h*sqrt(Math.max(0,1-sq(x/(w+.0001))));
   const socket=bell(abs(x)-52,18)*bell(y-4,16);
   const muzzle=(35*bell(x,44)+7*bell(abs(x)-25,18))*bell(y+32,32);
   return z+(muzzle+5.8*bell(abs(x)-68,32)*bell(y+30,22)-socket*6.1+3*bell(y-25,31))*smooth(0,33,z)
 }
 function coatColor(x,y,z){
   const q=abs(x),front=smooth(-8,43,z),jitter=1.4*sin(x*.31+z*.53)+1.3*cos(x*.16-z*.26);
   const level=-31+21*bell(q-82,30)+20*bell(x,34)-9*bell(q-43,22)+jitter;
   const pale=level+(front-1)*67-y;
   let c=blend(coat,ridge,.31*bell(x,48)+.36*smooth(43,112,y));
   c=blend(c,flank,(.4*bell(q-90,46)+.19*bell(q-44,21))*front);
   if(dark)c=blend(c,tan,smooth(-20,4,pale)*.9*front);
   c=blend(c,milk,smooth(-6,6,pale));
   c=blend(c,cream,.64*bell(x,53)*bell(y+29,23)*front);
   c=blend(c,blush,.39*bell(q-79,17)*bell(y+23,10)*front);
   c=blend(c,shadow,.39*smooth(-52,-101,y));
   c.multiplyScalar(1-.56*bell(q-52,23)*bell(y-4,19)*front);
   return c
 }
 face.skin(70,36,(u,v)=>{
   const a=u*twopi-.245*sin(twopi*u),y=99*sin((v-.5)*PI),x=width(y)*sin(a),z=cos(a)>=0?faceZ(x,y):96*cos(a)*cos((v-.5)*PI);
   return [x,y,z,coatColor(x,y,z)]
 });
 for(const side of [-1,1]){
   for(let i=0;i<33;i++){
     const y=-59+i*2.45,x=side*width(y),z=6*cos(i*1.43);
     face.tuft(.977*x,y,z,side*(4.6+1.6*sin(i*4.1)),-6+cos(i*.82),.5,1.28,coatColor(x,y,z))
   }
 }

 // A shallow concave inner ear, surrounded by a raised guard of pale fur.
 const ears=[],eyes=[];
 for(const side of [-1,1]){
   const ear=part(neck,'Pricked ear',side*71,47,-14);
   ear.skin(24,16,(u,v)=>{
     const a=twopi*u,s=sin(a),c=cos(a),cap=pow(Math.max(0,1-v),.6),f=1-v*.43;
     const w=46*cap*f*(.39+.61*smooth(0,.27,v)),d=35*cap*(1-.26*v),t=side*(20*v+7*v*v);
     const hollow=smooth(.47,.86,c)*smooth(.09,.35,v)*(1-smooth(.79,.99,v));
     const x=t+s*w,y=101*v,z=d*c+16*v-15*hollow;
     let tone=blend(coat,ridge,.29+.47*v);
     tone=blend(tone,flank,.86*smooth(.25,.6,c)*smooth(.1,.37,v));
     tone=blend(tone,milk,.8*smooth(.51,.75,c)*smooth(.16,.36,v)*(1-smooth(.78,.95,v)));
     tone=blend(tone,blend(earPink,inner,.37+.46*v),smooth(.39,.83,hollow));
     return [x,y,z,tone]
   });
   for(let i=0;i<11;i++){
     const x=(i-5)*3.8;
     ear.tuft(x+side*8,31,18-sq(x/7),side*(1.8+sin(i)),5+3*cos(i*4.12),.7,2.3,blend(earPink,milk,.23))
   }
   ears.push(ear.done());
   // Tan eyebrow spots lie on the forehead and stay round at any angle.
   face.skin(22,4,(u,v)=>{
     const a=u*twopi,s=sin(a),q=cos(a),r=1-v;
     const x=side*47+15.6*s*r,y=32.8+8.5*q*r-2*side*s*r-1.7*sq(s*r);
     const b=blend(coat,tan,smooth(0,.43,v+.06*sin(7*a))*(dark?1:.89));
     return [x,y,faceZ(x,y)+.42+1.76*v,b]
   },1,true,true);
   const cx=side*52,cy=4,cz=faceZ(cx,cy);
   const eye=part(neck,'Amber glass eye',cx,cy,cz+1.65);
   eye.g.rotation.order='YXZ';
   eye.oval(0,0,-.5,17.3,17,8.4,ink,0,18,10,(x,y,z)=>[x*(1-.088*y),y+x*.078*side,z]);
   eye.oval(-side*1.3,.2,1.05,14.8,15.5,10.4,ink,2,21,13);
   eye.oval(-5.05-side*.98,6.15,10.19,3.76,3.83,1.8,glint,5,10,7);
   eye.oval(4.1-side*.98,-5.2,10.25,1.67,1.55,1.15,C(0xffe7bd),5,8,5);
   eye.pipe(6,13,t=>{
     const a=.01+t*PI*.96;
     return [side*16.91*cos(a),16.2*sin(a)+1.6*cos(a),2.36,1.35*sqrt(Math.max(0,sin(a)))]
   },ink,0);
   eyes.push(eye.done());
 }
 // A tapered nose pad with nostrils and a smooth light catching bridge.
 const bridge=faceZ(0,-24);
 face.oval(0,-25,bridge-.44,18.9,12.8,10.85,nose,3,24,15,
    (x,y,z)=>[x*(.85+.38*y),y-.05*x*x,z+.075*y]);
 face.oval(-4,-20.3,bridge+9.92,5.34,1.81,.66,C(0x6d5e5d),3,10,5);
 for(const side of [-1,1]){
   face.oval(side*8.9,-26.1,bridge+8.8,3.6,2.5,1.35,ink,0,10,6);
   for(const [x,y,r] of [[32,-32,1.68],[42,-36,1.24],[35,-41,1.06]])
     face.oval(side*x,y,faceZ(x,y)-.55,r,r*.8,r,shadow,0,7,4)
 }
 // Lips follow the curvature of the muzzle. The centre line forks into
 // a smile with separate cheek corners and lower lip.
 const top=x=>-43.3-6.5*sin(PI*abs(x)/35)+1.95*sq(x/35),
       bottom=x=>top(x)-19.2*pow(Math.max(0,1-sq(x/35)),2);
 const lipZ=(x,y)=>faceZ(x,y)+2.55;
 face.skin(28,6,(u,v)=>{
   const x=70*u-35,y=mix(bottom(x),top(x),v);
   return [x,y,lipZ(x,y),blend(lip,gum,.81*(1-v))]
 },0,false);
 face.pipe(7,6,t=>[0,-31-13.3*t,lipZ(0,-31-13*t),1.56],lip,0);
 for(const side of [-1,1]){
   face.pipe(7,16,t=>{
     const x=side*35.4*t,y=top(x);
     return [x,y,lipZ(x,y),1.9+.35*sin(PI*t)]
   },ink,0);
   face.oval(side*35,-41.7,lipZ(35,-41.7),2.68,3.47,1.93,lip,0,9,5)
 }
 const tongue=part(neck,'Tongue',0,-50.5,lipZ(0,-50.5)+.95);
 tongue.skin(20,10,(u,v)=>{
   const a=u*twopi,t=sin((v-.5)*PI),scale=sqrt(Math.max(0,1-t*t));
   const x=13.35*scale*sin(a),y=12.6*t-9.1,z=5.4*scale*cos(a)+.3*y;
   const dent=1.05*bell(x,1.3)*smooth(.1,.45,v);
   const c=blend(pink,gum,.17*dent+.47*pow(v,4));
   return [x,y,z-dent,c]
 },0);
 tongue.done();face.done();

 const torso=part(spine,'Back, chest and ruff');
 // Taper towards hindquarters with the pale underside wrapping both flanks.
 torso.skin(34,19,(u,v)=>{
   const a=twopi*u,t=-cos(v*PI),r=sin(v*PI),s=sin(a),c=cos(a);
   const x=100*s*r*(.93+.094*t),y=24+105*c*r+19*t,z=-23+157*t;
   const bib=smooth(-.02,.91,t)*.78+.11*sin(a*5.2)*sin(v*18.8);
   let fur=blend(coat,ridge,.26+.35*c);
   fur=blend(fur,flank,.39*(1-c*c));
   fur=blend(fur,tan,smooth(-.33,.1,bib-.4-c));
   fur=blend(fur,milk,smooth(-.06,.09,bib-.4-c));
   fur.multiplyScalar(1-.11*smooth(.08,.72,t));
   return [x,y,z,fur]
 },1,true,true);
 torso.oval(0,27,48,92,79,91,(x,y,z)=>blend(milk,coat,smooth(.2,.46,y)*smooth(.8,.11,z)),1,24,16);
 // Hand-stitched collar. Even when the muzzle projects forward the lower
 // band and bell remain visible between the two front paws.
 const strap=(u,y,r)=>[r*sin(u*twopi),y,61+r*.93*cos(u*twopi)];
 torso.skin(36,5,(u,v)=>{
   const y=-14+24*v,r=93+1.8*sin(v*PI);
   return [...strap(u,y,r),blend(collar,edge,.77*pow(abs(2*v-1),5))]
 },0);
 for(const h of [-11,7]){
   torso.pipe(4,32,u=>[...strap(u,h,94.75),1.03],blend(collar,milk,.26),0,[0,1,0])
 }
 torso.oval(0,-7,149,8,7.8,3.4,brass,4,10,7);
 torso.done();
 const bellBody=part(spine,'Brass bell',0,-7,150);
 bellBody.pipe(6,14,t=>[0,-5.1+5.8*cos(t*twopi),1.7+5.8*sin(t*twopi),1.56],brass,4,[1,0,0]);
 bellBody.oval(0,-19,3.6,14.8,14.65,14.2,brass,4,17,12);
 bellBody.pipe(6,21,u=>[14.1*sin(u*twopi),-22,3.6+14*cos(u*twopi),1.81],brass,4,[0,1,0]);
 bellBody.oval(0,-24,16.8,2.45,2.4,1.18,edge,0,9,6);
 bellBody.done();

 const tail=part(spine,'Rolled tail',-hand*38,35,-126);
 tail.pipe(17,34,t=>{
   const a=t*PI*2.15-1.69,z=-62*sin(t*PI*.73)-11*t;
   const x=-hand*(26+(68-36*t)*cos(a)+9*t),y=33+(47-19*t)*sin(a)-7*t;
   const taper=pow(Math.max(0,1-pow(t,4)),.54);
   return [x,y,z,(27+13*sin(t*PI))*taper]
 },(u,t)=>blend(blend(coat,ridge,.3),milk,smooth(.43,.90,t+.18*cos(u*twopi))),1,[1,0,0]);
 tail.done();

 const legs=[];
 for(const front of [true,false])for(const side of [-1,1]){
   const leg=part(rig,front?'Forepaw':'Hindpaw',side*(front?54:53),0,front?88:-100);
   leg.skin(14,11,(u,v)=>{
     const theta=u*twopi,a=cos(theta),b=sin(theta),q=sin(PI*v);
     const y=19+197*v;
     const girth=(22+v*18+(front?6:11)*bell(y-140,44))*smooth(216,170,y);
     const width=girth*(1-.11*bell(y-79,21));
     const yoke=front? 22-52*v-26*q : 10+12*q-26*bell(y-62,24);
     const x=width*b-side*6*v,z=yoke+girth*a*(front?.924:1.16);
     let c=blend(milk,tan,smooth(40,83,y+7*a+3*b));
     c=blend(c,coat,smooth(dark?93:70,139,y-13*a));
     c.multiplyScalar(.79+.05*a+.083*q);
     return [x,y,z,c]
   });
   const z0=front?30:11;
   leg.oval(0,21,z0,29.5,21,34.5,(x,y,z)=>blend(milk,cream,.52*z+.31*y),1,14,8);
   for(let k=-1;k<=1;k++){
     leg.oval(k*16.9,14.4,z0+22-k*k*3,12.6,13.32,17.6,
       (x,y)=>blend(shadow,cream,.88+.12*y),1,9,6);
     leg.oval(k*16,3.8,z0+23-k*k*3,6.2,3.8,8.4,C(0x563d3d),0,7,4)
   }
   leg.oval(0,4.6,z0-6,15,4.6,12.8,C(0x513636),0,9,5);
   const bone=leg.done(),mesh=bone.children[0],attr=mesh.geometry.attributes.position;
   attr.setUsage(T.DynamicDrawUsage);
   const bind=attr.array.slice(),weights=new Float32Array(bind.length);
   for(let i=0;i<bind.length;i+=3){
     const y=bind[i+1],knee=smooth(32,97,y)*(1-smooth(97,162,y));
     weights[i]=1-smooth(39,171,y);weights[i+1]=knee;weights[i+2]=1-smooth(32,73,y)
   }
   mesh.geometry.boundingSphere.radius+=85;
   legs.push({front,side,bind,weights,attr,z0})
 }
 const drop=part(neck,'Rain droplets');
 for(const side of [-1,1]){
   for(const [x,y,r] of [[82,3,3.4],[72,14,1.68],[27,56,2.44],[63,-25,2.2],[96,-24,1.56]]){
     let z=faceZ(x,y);
     drop.oval(side*x,y,z+.45,r,r*1.34,r*.9,C(0x62788d),3,8,5);
     drop.oval(side*x-r*.29,y+r*.49,z+r*.78,r*.38,r*.31,r*.31,C(0xe1f6ff),5,6,4)
   }
 }
 drop.done();

 function pose(time=0,pace=0,look=0,wet=0,shake=0,happy=0){
   const t=time+kind*.233,m=sat(pace),w=wetness.value=sat(wet),j=sat(happy);
   drop.g.visible=w>.39;
   const yaw=Math.max(-1,Math.min(1,look));
   const gait=t*twopi*(dark?1.92:1.81),scamper=sin(gait);
   const sh=sat(shake),rattle=t*twopi*5.84,blur=sh*sin(rattle);
   const wag=sin((dark?11.25:12.19)*t);
   const walkBounce=5.32*m*sq(sin(gait+.13)),breath=sin(3.28*t);
   const bob=walkBounce+1.48*breath+3.9*j*sq(sin(8.24*t))+.65*blur;
   const sway=m*5*scamper+9.6*blur;
   spine.position.set(sway,142+bob,-2*m*cos(2*gait));
   spine.rotation.set(-.012*m*sin(gait*2),yaw*.055+blur*.08,
                      -.026*scamper*m+.18*sh*sin(rattle-1.18),'YXZ');
   const glance=.096*hand*sin(1.88*t-.8)+.053*hand*sin(t*4.3);
   neck.position.y=105+2.1*m*sin(gait*2+.73)+1.26*breath-4.5*w;
   neck.rotation.set(-.172+breath*.017-.04*j+.071*w+.037*m*sin(2*gait-.5),
     yaw*.44+glance*.43+.44*sh*sin(rattle+.45),
     -.087*yaw+glance*.6+.045*m*scamper+.124*j*hand+.19*blur,'YXZ');
   const blink=smooth(.054+m*.037,.009,abs(t%(dark?3.77:3.26)-(dark?2.31:1.24)));
   for(let i=0;i<2;i++){
     const side=i*2-1;
     eyes[i].scale.set(1.09,1.08*Math.max(.06,1-.945*blink-.78*sh-.11*j),1);
     eyes[i].rotation.y=.321*side+yaw*.095;
     ears[i].rotation.set(.061+.079*m*sin(gait*2+.7*i)+.09*sh*cos(rattle-1.8*i),
       side*.125,-side*(.021+.16*w+.046*scamper*m-.065*j)+.19*sh*sin(rattle-.41),'YXZ')
   }
   tongue.g.scale.y=.72+.16*m+.34*j+.11*sin(9*t);
   tongue.g.rotation.z=.13*yaw+.26*blur+.095*scamper*m;
   tongue.g.rotation.x=.062*sin(11*t)-.11*j;
   tail.g.rotation.set(-.07+.092*wag,.16*wag+.22*blur,
         (j*.22+.17)*wag+.11*m*scamper+.16*sh*cos(rattle));
   bellBody.g.rotation.z=(.24*m+.05)*sin(gait-.65)+.36*sh*sin(rattle-1.3);
   bellBody.g.rotation.x=-.09+.16*m*sin(2*gait);
   // Two diagonal beats, with a slight lead from the hind paw. Grounded
   // toes slide only along the road; swing feet flex from wrist and hock.
   for(const l of legs){
     const {front,side,bind,attr,weights,z0}=l,out=attr.array;
     const angle=gait+(side===1?PI:0)+(front?0:PI+.29);
     const step=sin(angle),swing=Math.max(0,cos(angle));
     const stride=(front?44:39)*m*step,lift=(front?31:26)*m*pow(swing,1.5);
     const bend=(front?-1:1)*lift*.56;
     const flex=-.39*m*step*swing,sa=sin(flex),ca=cos(flex)-1;
     for(let i=0;i<out.length;i+=3){
       const f=weights[i],knee=weights[i+1],paw=weights[i+2],y=bind[i+1]-18,z=bind[i+2]-z0;
       out[i]=bind[i]+sway*(1-f)+side*lift*.09;
       out[i+1]=Math.max(0,bind[i+1]+f*lift+(1-f)*bob+paw*(y*ca-z*sa));
       out[i+2]=bind[i+2]+stride*f+bend*knee+paw*(z*ca+y*sa)
     }
     attr.needsUpdate=true
   }
 }
 pose(0);
 return {group,pose};
}
