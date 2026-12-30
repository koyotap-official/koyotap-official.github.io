'use strict';
function arcade(canvas,request){
 const T=THREE,{PI,sin,cos,min,max,abs,sqrt}=Math;
 const scene=new T.Scene(),camera=new T.OrthographicCamera(0,1,0,-1,.01,5000);
 camera.position.z=2200;
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
 const place=(p,o,x=0,y=0,z=0)=>{p.add(o);o.position.set(x,y,z);return o};
 const group=(p,...xyz)=>place(p,new T.Group(),...xyz);
 const mesh=(p,g,m,...xyz)=>place(p,new T.Mesh(g,m),...xyz);
 const flat=color=>new T.MeshBasicMaterial({color});
 const gloss=(color,shininess=40,specular=0x414141)=>new T.MeshPhongMaterial({color,shininess,specular});
 const pole=(p,r,h,m,x,y,z,t=r)=>mesh(p,new T.CylinderGeometry(t,r,h,64),m,x,y,z);
 const globe=new T.SphereGeometry(1,40,28);
 function ball(p,r,m,x,y,z){let o=mesh(p,globe,m,x,y,z);o.scale.setScalar(r);return o}
 function rim(p,r,t,m,y){
   const o=mesh(p,new T.TorusGeometry(r,t,12,72),m,0,y,0);o.rotation.x=PI/2;return o
 }
 // Flat printable faces, plus four round-over segments on every edge.
 function box(p,w,h,d,b,m,...v){
   const g=new T.BoxGeometry(w,h,d,9,9,9),xyz=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv;
   const len=[w,h,d],pt=new T.Vector3(),a=new T.Vector3(),diff=new T.Vector3();
   for(let i=0;i<xyz.count;i++){
     pt.fromBufferAttribute(xyz,i);
     for(let k=0;k<3;k++){
       const half=len[k]/2,u=pt.getComponent(k),step=Math.round((1-abs(u)/half)*4.5);
       pt.setComponent(k,Math.sign(u)*(half-b*step/4));
       a.setComponent(k,Math.sign(u)*(half-b))
     }
     diff.subVectors(pt,a).normalize();a.addScaledVector(diff,b);
     xyz.setXYZ(i,a.x,a.y,a.z);n.setXYZ(i,diff.x,diff.y,diff.z);
     const face=Math.floor(i/100);
     if(face>=4)uv.setXY(i,.5+(face===4?1:-1)*a.x/w,.5+a.y/h)
   }
   return mesh(p,g,m,...v)
 }
 // Strip lights reflected in the chrome and the lacquer of the control ball.
 function enamel(metal){
   return new T.ShaderMaterial({
     vertexShader:`varying vec3 N;void main(){N=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
     fragmentShader:`varying vec3 N;
      void main(){
       vec3 n=normalize(N),r=reflect(vec3(0.,0.,-1.),n);
       float key=dot(r,normalize(vec3(-.52,.76,.38)));
       float right=dot(r,normalize(vec3(.84,.38,.26)));
       float b=.55*r.y+.09*r.x;
       float tube=exp(-55.*abs(b-.28))+.72*exp(-78.*abs(b+.38));
       float window=(1.-smoothstep(.15,.20,abs(r.x+.28)))*(1.-smoothstep(.075,.12,abs(r.y-.69)))*smoothstep(.25,.6,r.z);
       vec3 mirror=mix(vec3(.125,.17,.185),vec3(.81,.85,.83),smoothstep(-.4,.3,b));
       mirror=mix(mirror,vec3(.63,.45,.31),smoothstep(.03,.52,-b));
       mirror*=.61+.20*sin(b*21.)+.13*cos(17.*r.x+r.y);
       mirror+=vec3(.45,.48,.44)*tube+vec3(.65)*exp(-54.*abs(r.x-.78));
       float f=pow(1.-max(0.,n.z),3.);
       vec3 red=mix(vec3(.31,.004,.018),vec3(1.,.044,.083),smoothstep(-.54,.84,n.y-.24*n.x));
       red+=vec3(.55,.27,.26)*f+vec3(.24,.083,.071)*tube;
       vec3 col=${metal?'mirror':'red'};
       col+=vec3(1.,.99,.91)*(.84*window+.79*pow(max(0.,key),105.)+.67*pow(max(0.,right),55.));
       col+=vec3(.59,.94,1.)*f*.24;
       gl_FragColor=vec4(col,1.);
      }`
   })
 }
 const chrome=enamel(true),red=enamel(false),ivory=gloss(0xffebbd),rimRed=gloss(0xec2637,52,0x906743);
 const dark=gloss(0x2e2022),stripe=gloss(0xff6870),white=flat(0xffffec),green=gloss(0x62dec5,21);
 place(scene,new T.HemisphereLight(0xfffafa,0xffe5c6,1.36));
 place(scene,new T.DirectionalLight(0xfff5e2,1.39),-4,6,5);
 place(scene,new T.DirectionalLight(0xe2ffff,.63),5,2,3);
 function blob(p,w,h,opacity,...v){
   const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{alpha:{value:opacity}},
    vertexShader:`varying vec2 st;void main(){st=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform float alpha;varying vec2 st;void main(){gl_FragColor=vec4(.032,.037,.029,alpha*(1.-smoothstep(.12,1.,dot(st,st))));}`});
   return mesh(p,new T.PlaneGeometry(w,h),m,...v)
 }
 const game=group(scene),shelf=group(game);
 // The pivot sits at (0,0,0) in game space.
 shelf.rotation.x=.087;
 box(shelf,2.4,.299,1.16,.052,rimRed,-1.20,-.15,0);
 box(shelf,2.39,.133,1.161,.027,ivory,-1.203,-.069,0);
 box(shelf,2.35,.047,.013,.005,stripe,-1.20,-.056,.581);
 box(shelf,2.34,.018,.011,.004,white,-1.218,-.011,.58);
 box(shelf,2.35,.017,.011,.004,chrome,-1.199,-.265,.58);
 for(const y of [-.20,-.062]){
   let k=ball(shelf,.031,chrome,-.075,y,.588);k.scale.z=.017;
   box(shelf,.034,.005,.002,.0009,dark,-.075,y,.605).rotation.z=.62
 }
 const shadow=blob(shelf,1.48,.93,.58,-.22,.004,.055);shadow.rotation.x=-PI/2;
 const stop=box(shelf,.027,.024,.9,.009,chrome,-.014,.009,0);
 const tex=new T.TextureLoader().load('print.webp',request);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 const print=new T.MeshPhongMaterial({map:tex,shininess:32,specular:0x383838});
 const pivot=group(game),carton=group(pivot);
 const flank=gloss(0x50c9b7),lid=gloss(0xa3eee1);
 box(carton,1,1,.73,.016,[flank,flank,lid,flank,print,print]);
 // Print the second panel independently so the illustration keeps its aspect.
 for(const dir of [-1,1]){
   const side=mesh(carton,new T.PlaneGeometry(.684,.682),print,.501*dir,.017,0);
   side.rotation.y=dir*PI/2;
   for(const y of [.445,-.445])box(carton,.006,.017,.699,.001,ivory,.502*dir,y,0);
   for(let i=0;i<4;i++)ball(carton,.023,ivory,.493*dir,-.383,-.111+.077*i)
 }
 box(carton,.943,.005,.041,.001,ivory,0,.502,-.261);
 box(carton,.38,.006,.148,.002,rimRed,.059,.502,.01);
 box(carton,.26,.006,.066,.002,ivory,-.02,.503,.034);
 // Only carton surfaces pass behind the collection chute. The stick
 // and push button remain visible at the front of the machine.
 renderer.localClippingEnabled=true;
 const lip=new T.Plane(new T.Vector3(0,1,0),0);
 const clipCarton=m=>{const c=m.clone();c.clippingPlanes=[lip];return c};
 carton.traverse(o=>{
   if(o.isMesh)o.material=Array.isArray(o.material)?o.material.map(clipCarton):clipCarton(o.material)
 });
 const bar=group(game);
 function tube(x,r,w,m){let o=pole(bar,r,w,m,x,0,0);o.rotation.z=-PI/2;return o}
 tube(-1.10,.103,2.04,chrome);
 tube(-.161,.151,.13,chrome);
 tube(-.181,.154,.014,dark);
 tube(-.13,.161,.023,chrome);
 const head=group(bar);head.rotation.z=-PI/2;
 pole(head,.19,.118,rimRed,0,-.067,0);
 rim(head,.173,.025,rimRed,-.018);rim(head,.174,.024,rimRed,-.11);
 pole(head,.175,.018,gloss(0xc81a27,14),0,-.009,0);
 const casing=group(game);
 function sleeve(x,r,w,m){let o=pole(casing,r,w,m,x,0,0);o.rotation.z=-PI/2}
 sleeve(-.32,.168,.65,chrome);sleeve(0,.191,.092,chrome);sleeve(.047,.166,.026,dark);
 for(const y of [-1,1])ball(casing,.022,ivory,0,.076*y,.17);
 const dots=Array.from({length:18},()=>ball(game,.012,flat(0xfff3b0),0,0,.01));
 const consoleGroup=group(scene);
 const control=(x)=>{
   const base=group(consoleGroup,x);
   base.rotation.x=.86;
   pole(base,.99,.18,chrome,0,0,0);
   rim(base,.919,.079,chrome,.075);
   pole(base,.86,.085,dark,0,.12,0);
   rim(base,.85,.026,ivory,.16);
   return base
 };
 const knob=control(0),key=control(0);
 for(const r of [.29,.36,.48,.64,.75])rim(knob,r,.034,chrome,.166);
 pole(knob,.42,.12,dark,0,.197,0,.32);
 const stick=group(knob,0,.15,0);
 pole(stick,.117,1.43,chrome,0,.84,0);
 pole(stick,.205,.18,dark,0,1.52,0);
 ball(stick,.58,red,0,1.91,0);
 const plunger=group(key);
 pole(plunger,.793,.228,red,0,.265,0);
 rim(plunger,.72,.079,red,.353);
 const cap=ball(plunger,1,red,0,.375,0);cap.scale.set(.74,.097,.74);
 const shadeLeft=blob(consoleGroup,1,1,.48),shadeRight=blob(consoleGroup,1,1,.49);
 let W,H,unit,edge,floor;
 function resize(w,h){
   W=w;H=h;unit=min(.305*w,.198*h);edge=.554*w;floor=.514*h;
   lip.constant=.766*h;
   camera.right=w;camera.bottom=-h;camera.updateProjectionMatrix();
   renderer.setPixelRatio(min(2,devicePixelRatio||1,1920/max(w,h)));renderer.setSize(w,h,false);
   game.scale.setScalar(unit);game.position.set(edge,-floor,0);
   const size=min(.142*W,.089*H);
   knob.scale.setScalar(size*.88);key.scale.setScalar(size);
   knob.position.set(.269*W,-.898*H,1.14*size);
   key.position.set(.69*W,-.895*H,1.14*size);
   for(const [o,b] of [[shadeLeft,knob],[shadeRight,key]]){
     o.position.set(b.position.x+.04*size,b.position.y-.14*size,0);
     o.scale.set(2.53*size,1.95*size,1)
   }
   return {unit,edge,floor}
 }
 function draw(s,now,joy,button,done,yaw,reduce){
   const win=s.outcome?.won;
   const a=s.a;
   shelf.visible=bar.visible=casing.visible=consoleGroup.visible=!done;
   let {x,y}=Prize.pose(s);
   if(s.phase==='drop'){
     const t=s.delay;
     // Detach from the lip and settle under gravity into the chute. The
     // chute's front wall occludes the falling carton below the glass.
     x+=min(.085,.38*t);
     y-=1.16*t+4.4*t*t
   }
   const bob=reduce?0:sin(now*2.55);
   pivot.position.set(x,y,0);pivot.rotation.set(.087,0,-a,'XYZ');pivot.scale.setScalar(1);
   carton.rotation.y=-.119;carton.scale.set(1,s.H,1);
   if(done){
     pivot.position.set((W*.5-edge)/unit,(floor-H*.372)/unit,0);
     pivot.rotation.set(.13,0,win?.105+.044*bob:-min(.42,s.maxA));
     carton.rotation.y=yaw;
     pivot.scale.setScalar(min(.372*W,.184*H)/unit)
   }else if(s.phase==='drop'){
     pivot.rotation.z=-a-.24*sin(min(.67,s.delay)*4.62);
     carton.rotation.y=-.119+.13*sin(s.delay*6)
   }
   shadow.scale.x=max(.15,1-1.6*a);shadow.material.uniforms.alpha.value=.64*max(0,1-1.35*a);
   shadow.position.x=-.32*shadow.scale.x;
   bar.position.set(s.arm,s.h,0);
   head.scale.y=1-.27*(s.squeeze||0);
   // The puck yields at the contact patch while its metal collar stays behind.
   head.rotation.z=-PI/2-min(a,.44)*min(1,max(0,(s.squeeze||0)*2));
   casing.position.set(-edge/unit+.046*W/unit,s.h,0);
   const end=-s.d-.52;
   for(let i=0;i<dots.length;i++){
      const o=dots[i];o.visible=!done&&s.phase==='aim';
      const t=(i+(reduce?.5:now*2.4%1))*.058;
      o.position.set(s.arm+.031+t,s.h,.065);
      if(o.position.x>end)o.visible=false;
      o.scale.setScalar(.012+.004*sin(t*11))
   }
   stick.rotation.x=-.312+.52*joy;plunger.position.y=-button*.144;
   renderer.render(scene,camera)
 }
 return {draw,resize}
}
