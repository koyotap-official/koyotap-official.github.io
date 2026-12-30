'use strict';
function arcade(canvas,request=()=>{},film=false){
 const T=THREE,{PI,sin,cos,min,max,abs,sqrt}=Math,TAU=PI*2,V=T.Vector3;
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:film});
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.1,115);
 const boxGeo=new T.BoxGeometry(),world=new T.Group(),bay=new T.Group();scene.add(world);world.add(bay);
 const place=(p,o,x=0,y=0,z=0)=>{p.add(o);o.position.set(x,y,z);return o};
 const group=(p,...xyz)=>place(p,new T.Group(),...xyz);
 const mesh=(p,g,m,...xyz)=>place(p,new T.Mesh(g,m),...xyz);
 const flat=color=>new T.MeshBasicMaterial({color});
 const gloss=(color,shininess=40,specular=0x414141)=>new T.MeshPhongMaterial({color,shininess,specular});
 const pole=(p,r,h,m,x,y,z,t=r)=>mesh(p,new T.CylinderGeometry(t,r,h,32),m,x,y,z);
 const globe=new T.SphereGeometry(1,36,26);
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

 const steel=enamel(true),white=gloss(0xf8f8ff,58),milky=flat(0xfffcff),dark=gloss(0x474654),hot=gloss(0xff3687),light=flat(0xff7ab2);
 const acrylic=new T.MeshPhongMaterial({color:0xc5e8fc,transparent:true,opacity:.40,shininess:84,specular:0xffffff,depthWrite:false,side:T.DoubleSide});
 const crystal=acrylic.clone();crystal.opacity=.21;
 place(scene,new T.HemisphereLight(0xfffafa,0xffeddf,1.72));
 place(scene,new T.DirectionalLight(0xfff1de,1.37),-4,6,5);
 place(scene,new T.DirectionalLight(0xe0ffff,.58),5,2,3);
 place(scene,new T.DirectionalLight(0xfffaff,1.1),2,4,-5);
 const cube=(p,m,x,y,z,w,h,d)=>{const o=mesh(p,boxGeo,m,x,y,z);o.scale.set(w,h,d);return o};
 const oval=(p,m,x,y,z,w,h,d)=>{const o=mesh(p,globe,m,x,y,z);o.scale.set(w,h,d);return o};
 function cord(p,m,pts,r,n=12){
   return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new V(...a))),n,r,8,false),m)
 }
 function rod(p,m,a,b,r){
   const u=new V(...a),v=new V(...b),mid=u.clone().lerp(v,.5);
   const o=pole(p,r,u.distanceTo(v),m,mid.x,mid.y,mid.z);
   o.quaternion.setFromUnitVectors(new V(0,1,0),v.sub(u).normalize());return o
 }
 function lathe(p,m,pts,sy=1){
   const o=mesh(p,new T.LatheGeometry(pts.map(([r,y])=>new T.Vector2(r,y)),64),m);o.scale.z=sy;return o
 }
 let seed=11927;
 function rnd(){seed=Math.imul(16807,seed)>>>0;return seed/4294967296}
 // Original woolly zodiac lamb. The nine-piece prize rigid body is unchanged.
 const wool=new T.ShaderMaterial({vertexShader:`
   varying vec3 vN,P;
   void main(){
     #ifdef USE_INSTANCING
      vec4 pos=instanceMatrix*vec4(position,1.);
      P=pos.xyz*1.25;
      vN=normalMatrix*normalize(.64*normalize(pos.xyz-vec3(0.,1.,0.))+.36*normal);
      gl_Position=projectionMatrix*modelViewMatrix*pos;
     #else
      P=position;vN=normalMatrix*normal; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     #endif
   }`,
   fragmentShader:`varying vec3 vN,P;
   float hash(vec3 x){x=fract(x*.1031);x+=dot(x,x.yzx+33.33);return fract((x.x+x.y)*x.z);}
   float tuft(vec3 p){
     vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
     vec3 v=vec3(0,1,0);
     return mix(mix(mix(hash(i),hash(i+v.yxx),f.x),mix(hash(i+v),hash(i+v.yyx),f.x),f.y),
         mix(mix(hash(i+v.xxy),hash(i+v.yxy),f.x),mix(hash(i+v.xyy),hash(i+1.),f.x),f.y),f.z);
   }
   void main(){
     vec3 n=normalize(vN);
     float c=tuft(P*17.);
     float h=tuft(P*46.+3.*c);
     float b=hash(floor(P*vec3(186.,119.,164.)+c*8.));
     float d=.49+.41*dot(n,normalize(vec3(-.48,.74,.55)))+.11*n.z;
     d+=(c-.43)*.28+(h-.5)*.23+(b-.5)*.115;
     vec3 clr=mix(vec3(.67,.48,.37),vec3(1.007,.978,.945),smoothstep(-.25,1.,d));
     clr+=vec3(.115,.125,.145)*pow(1.-max(0.,n.z),3.)+.075*(b-.48);
     gl_FragColor=vec4(clr,1.);
   }`});
 const coffee=gloss(0x251510,61,0x444044),ink=gloss(0x723521,3,0x161519);
 const red=gloss(0xd70819,9,0x130409),edge=gloss(0xab0214,9,0x101010);
 const gold=gloss(0xffc249,27,0x734e1b),cream=gloss(0xffdfb8,6,0x0a0907);
 const fleece=gloss(0xfff7ed,6,0x090706);
 const plush=group(world);
 const face=new T.ShaderMaterial({vertexShader:`varying vec3 vN,P;
   void main(){P=position;vN=normalMatrix*normal; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec3 vN,P;
   void main(){
     vec3 n=normalize(vN),p=fract(floor(P*vec3(170.,74.,103.))*.1031);
     p+=dot(p,p.yzx+33.33);float b=fract((p.x+p.y)*p.z);
     float cheek=1.-smoothstep(.06,.38,length(vec2((abs(P.x)-.635)*1.27,P.y+.196)));
     float d=dot(n,normalize(vec3(-.35,.57,.69)));
     vec3 col=mix(vec3(.8,.577,.433),vec3(1.038,.906,.75),smoothstep(-.81,.89,d));
     col+=vec3(.12,-.16,-.11)*cheek-.079*smoothstep(.53,.94,P.y)+.073*(b-.5);
     gl_FragColor=vec4(col,1.);
   }`});
 const fur=[];
 const puff=(x,y,z,w,h,d,N=0)=>{
   const o=oval(plush,wool,x,y,z,w,h,d);
   for(let i=0;i<N;i++){
     const a=rnd()*TAU,s=rnd()*2-1,r=sqrt(1-s*s),nx=sin(a)*r,nz=cos(a)*r;
     let px=x+nx*w,py=y+s*h,pz=z+nz*d;
     const l=.01+rnd()*.036;
     fur.push(px,py,pz,px+nx*l+.014*sin(39*py),py+s*l-.012,pz+nz*l+.01*cos(46*px))
   }return o
 };
 puff(0,1.003,-.032,1.038,.944,.933,11200);
 puff(0,1.43,.042,.957,.664,.848,4300);
 puff(0,1.874,.025,.611,.365,.577,2300);
 puff(.194,2.128,.149,.246,.211,.239,530);
 // Rear feet, round tail and a tufted white hood around the face.
 puff(0,.455,-.896,.338,.341,.316,550);
 const tuftGeo=new T.SphereGeometry(1,10,8),curls=new T.InstancedMesh(tuftGeo,wool,435);
 const tuftM=new T.Object3D();
 for(let j=0;j<435;j++){
    const a=j*2.39996,y=2*(j+.5)/435-1,r=sqrt(1-y*y);
    let k=.09+rnd()*.046;
    tuftM.position.set(sin(a)*r*.957,1.014+y*.89,-.04+cos(a)*r*.883);
    tuftM.scale.set(k,k*1.15,k*.93);tuftM.updateMatrix();curls.setMatrixAt(j,tuftM.matrix)
 }
 plush.add(curls);
 for(const i of [-1,1]){
   oval(plush,cream,i*.677,.217,.553,.225,.263,.261).rotation.z=i*.34;
   oval(plush,cream,i*.452,.161,-.735,.207,.212,.251).rotation.z=i*.21;
   const ear=group(plush,i*.886,1.469,.33);ear.rotation.z=-i*.666;ear.rotation.y=i*.33;
   oval(ear,wool,0,0,0,.351,.19,.205);
   oval(ear,red,i*.039,-.059,.078,.288,.134,.141);
   oval(ear,wool,0,.06,.101,.34,.115,.112);
 }
 // Soft curved bib with stitched piping; five embroidered strokes form 未.
 const bib=group(plush,0,.688,.911);
 const bibZ=(x,y)=>.09-.53*x*x-.51*y*y+.25*y;
 const drape=oval(bib,red,0,.024,-.105,.474,.422,.20);
 drape.rotation.x=.265;
 const stitch=(pts,ink,size)=>cord(bib,ink,pts.map(([x,y])=>[x,y,bibZ(x,y)+.011]),size,18);
 const piping=[];
 for(let j=0;j<=36;j++){
    const a=PI*(.86+j*1.28/36);
    const x=.448*cos(a),y=.015+.39*sin(a);
    piping.push([x,y,-.105+.25*y+.067])
 }
 cord(bib,edge,piping,.012,42);
 stitch([[-.135,.118],[-.015,.119],[.133,.127]],gold,.024);
 stitch([[-.19,.018],[0,.018],[.19,.028]],gold,.024);
 stitch([[-.005,.204],[0,0],[0,-.211]],gold,.028);
 for(const i of [-1,1])stitch([[0,.014],[i*.078,-.071],[i*.202,-.157]],gold,.024);
 // Inset face, embroidered smile, oval glass eyes and fuzzy bangs.
 puff(0,1.396,.455,.774,.574,.472,1450);
 oval(plush,face,0,1.386,.756,.628,.447,.308);
 for(let j=-3;j<=3;j++){
   let x=j*.162,edge=abs(j)/3;
   puff(x,1.819-.093*edge+.029*cos(j*5),.759-.164*edge,.192,.155+.025*cos(j),.165,163)
 }
 for(let j=-2;j<=2;j++)puff(j*.182,1.983-.071*abs(j),.505,.23,.203,.222,118);
 for(let i of [-1,1]){
   oval(plush,coffee,i*.283,1.409,1.029,.054,.082,.038).rotation.y=i*.21;
   oval(plush,milky,i*.283-.012,1.445,1.061,.011,.012,.007);
   cord(plush,ink,[[0,1.336,1.074],[i*.041,1.36,1.075],[i*.075,1.389,1.065]],.012);
   cord(plush,ink,[[0,1.264,1.058],[i*.052,1.238,1.051],[i*.094,1.249,1.049],[i*.121,1.276,1.052]],.009)
 }
 cord(plush,ink,[[0,1.337,1.073],[0,1.301,1.069],[0,1.261,1.058]],.011);
 const fg=new T.BufferGeometry();fg.setAttribute('position',new T.Float32BufferAttribute(fur,3));
 plush.add(new T.LineSegments(fg,new T.LineBasicMaterial({color:0xfff8eb,transparent:true,opacity:.39,depthWrite:false})));
 // Cabinet lining, shelf of display mascots and under-bed ball pit.
 const tex=new T.TextureLoader().load('ume.webp',request);tex.colorSpace=T.SRGBColorSpace;
 const pop=new T.MeshBasicMaterial({map:tex});
 cube(bay,pop,0,4.03,-3.06,7.05,9.9,.035);
 const sideAd=cube(bay,flat(0xffd5ca),-3.51,4,0,.035,10,6.25);
 // Diffused lights at the edge of the next bay, visible from the side.
 for(let i=-3;i<4;i++){
   cube(bay,i%2===0?milky:flat(0xffefe3),-3.46,4.61,i*.81,i===0?.013:.021,8.18,i===0?.046:.149);
   cube(bay,white,-3.436,1.341,i*.823,.042,.17,.79)
 }
 const arrows=flat(0xffc2d4),trim=gloss(0xb5bfcb),tint=flat(0xe8fdfc);
 for(const side of [-1,1]){
    const x=3.49*side;
    cube(bay,trim,x,3.65,-2.96,.161,11,.16);
    cube(bay,milky,x*.98,3.65,-2.82,.07,11,.07);
    cube(bay,white,x,8.33,0,.19,.28,6.05);
    cube(bay,white,x,8.68,0,.4,.24,6.05);
    cube(bay,milky,x*.914,8.62,0,.16,.05,5.98);
    rod(bay,steel,[x*.94,8.13,-2.95],[x*.94,8.13,2.87],.072);
    for(const z of [-2.81,2.82])rod(bay,steel,[x,-1.15,z],[x,.095,z],.056);
 }
 cube(bay,white,0,8.94,0,7.28,.32,6.4);
 cube(bay,milky,0,8.75,-2.1,6.76,.04,.3);
 cube(bay,white,0,-1.12,0,7.18,.37,6.2);
 cube(bay,trim,0,-.93,2.96,7.16,.2,.21);
 cube(bay,milky,0,-.831,2.981,7.14,.047,.12);
 // Merchandising shelf is at the back, outside of the playable area.
 cube(bay,crystal,0,3.29,-2.655,6.83,.064,.77);
 cube(bay,white,0,3.27,-2.29,6.81,.052,.049);
 const small=new T.SphereGeometry(1,16,10);
 const little=(p,m,x,y,z,w,h,d)=>{let o=mesh(p,small,m,x,y,z);o.scale.set(w,h,d);return o};
 for(let i=-2;i<=2;i++){
   let q=group(bay,i*1.31,3.288,-2.604);q.rotation.y=-i*.12;
   little(q,fleece,0,.419,0,.434,.376,.376);
   little(q,fleece,0,.586,.095,.38,.305,.315);
   little(q,red,0,.293,.375,.194,.166,.041);
   little(q,cream,0,.548,.323,.258,.194,.138);
   little(q,fleece,0,.763,.229,.254,.111,.175);
   for(let k of [-1,1]){
     little(q,coffee,k*.109,.55,.45,.025,.034,.026);
     little(q,fleece,k*.35,.591,.206,.136,.081,.088).rotation.z=-k*.5;
     little(q,red,k*.359,.563,.245,.105,.056,.08).rotation.z=-k*.5;
     little(q,cream,k*.266,.086,.22,.101,.104,.113)
   }
   little(q,ink,0,.52,.46,.027,.018,.014)
 }
 const palette=[0xf5968f,0xfffbdb,0xffd6ae,0xffe9c4,0xffbfcb,0xffc7d8,0xffdb92].map(c=>new T.Color(c));
 const balls=new T.InstancedMesh(small,gloss(0xffffff,58,0xc7c7c7),240);
 let count=0;
 for(let i=0;i<15;i++)for(let j=0;j<13;j++){
   let x=-3.27+i*.459+(j%2)*.116,z=-2.74+j*.454;
   if(x<-.119&&z>-.15)continue;
   const c=new T.Object3D();c.position.set(x,-.266-rnd()*.119,z);
   c.scale.setScalar(.231+rnd()*.043);c.updateMatrix();balls.setMatrixAt(count,c.matrix);
   balls.setColorAt(count++,palette[Math.floor(rnd()*palette.length)])
 }
 balls.count=count;bay.add(balls);
 cube(bay,crystal,0,-.05,-1.46,6.98,.084,3.08);
 cube(bay,crystal,1.585,-.05,1.54,3.83,.084,2.92);
 for(const i of [-1,1])cube(bay,white,i*3.417,.01,0,.079,.07,5.93);
 cube(bay,crystal,0,-.51,2.969,6.93,.98,.05);
 const pit=group(bay,Prize.home[0],0,Prize.home[1]);
 // A real open chute: the four small walls frame an empty shaft.
 for(const i of [-1,1]){
   for(const n of [0,1]){
     const w=n?.1:3.02,d=n?2.96:.1,x=n?i*Prize.lip[0]:0,z=n?0:i*Prize.lip[1];
     cube(pit,i<0&&n===0?gloss(0x273550):gloss(0x5e657b),x,-1.89,z,w,3.96,d);
     cube(pit,steel,x,-.126,z,w+.015,.033,d+.017);
     box(pit,w+.045,.135,d+.045,.038,hot,x,.022,z);
     cube(pit,arrows,x,.091,z,w*.99,.011,d*.99);
   }
 }
 cube(pit,dark,0,-3.73,0,2.90,.103,2.836);
 for(let i=-1;i<2;i++){
   const v=group(pit,0,-.33-i*.192,-1.345);
   for(let j of [-1,1])cube(v,milky,j*.135,0,0,.32,.067,.054).rotation.z=j*.465
 }
 // Contact shadows and the soft moving shadow of the crane.
 function shadow(w,h,y){
   const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,
    uniforms:{alpha:{value:.48}},vertexShader:'varying vec2 uv0; void main(){uv0=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 uv0;uniform float alpha;void main(){float a=length(uv0-.5)*2.;gl_FragColor=vec4(.21,.102,.145,alpha*pow(max(0.,1.-a*a),2.3));}'});
   const o=mesh(bay,new T.PlaneGeometry(w,h),mat,0,y,0);o.rotation.x=-PI/2;o.renderOrder=1;return o
 }
 const under=shadow(2.95,2.62,.012),underHead=shadow(2.51,1.54,.017);
 // Moving bridge: bearings ride the two side rails. Hoist slides along bridge.
 for(let i of [-1,1]){
   cube(bay,steel,i*3.24,8.115,0,.131,.321,6.035);
   cube(bay,milky,i*3.21,8.25,0,.142,.058,6.036);
   cube(bay,milky,i*2.92,8.75,0,.212,.09,4.438);
 }
 const bridge=group(bay),truck=group(bridge),head=group(truck);
 for(const s of [-1,1]){
   cube(bridge,white,s*3.178,8.11,0,.387,.46,1.142);
   cube(bridge,dark,s*3.15,8.08,0,.428,.245,.665);
   rod(bridge,steel,[-3.26,8.05,.42*s],[3.26,8.05,.42*s],.082);
 }
 box(truck,1.1,.47,1.15,.068,white,0,8.073,0);
 cube(truck,dark,0,8.007,.588,.93,.15,.026);
 const mast=pole(truck,.139,1,steel,0,0,0),pipe=pole(truck,.19,1,steel,0,0,0);
 const coil=[];
 for(let i=0;i<205;i++){
   let u=i/204,a=u*TAU*19;coil.push([.33+.105*cos(a)+.144*sin(PI*u),u,.109*sin(a)-.107])
 }
 const wire=cord(truck,white,coil,.043,264);
 pole(head,.235,.133,steel,0,.598,0);pole(head,.27,.11,white,0,.508,0);
 lathe(head,white,[[0,-.57],[.36,-.565],[.57,-.498],[.724,-.361],[.814,-.15],[.823,.074],[.751,.26],[.617,.378],[.401,.49],[.25,.51],[0,.51]],.897);
 rim(head,.812,.052,hot,-.042).scale.y=.9;
 rim(head,.86,.019,light,-.042).scale.y=.9;
 rim(head,.826,.014,milky,.023).scale.y=.9;
 pole(head,.335,.046,trim,0,-.565,0);pole(head,.16,.04,dark,0,-.592,0);
 // Front sight at the exact center of the head.
 oval(head,hot,0,-.226,.704,.104,.108,.032);
 oval(head,milky,0,-.222,.739,.06,.06,.019);
 const arms=[];
 for(const side of [-1,1]){
   const arm=group(bay);arms.push(arm);
   const [a,b,c,d]=Prize.armShape.map(([x,y])=>[x*side,y]);
   function band(u,v,w,m,depth){
     let dx=v[0]-u[0],dy=v[1]-u[1],len=Math.hypot(dx,dy);
     let part=group(arm,(u[0]+v[0])/2,(u[1]+v[1])/2);
     part.rotation.z=Math.atan2(-dx,dy);
     box(part,w,len+.042,depth,.024,m,0,0,0);
     if(m===acrylic)for(const k of [-1,1]){
       cube(part,trim,k*w*.426,0,.5*depth,.026,len,.021);
       cube(part,milky,k*w*.41,0,.55*depth,.012,len,.017);
     }
   }
   band(a,b,.189,acrylic,.233);band(b,c,.171,acrylic,.224);
   band(c,d,.089,steel,.264);band([c[0]+.041*side,c[1]+.16],c,.096,steel,.209);
   for(const [x,y] of [a,b,c]){
     const r=y===0?.145:y>-1?.111:.071;
     pole(arm,r,.252,trim,x,y,0).rotation.x=PI/2;
     pole(arm,r*.677,.273,steel,x,y,0).rotation.x=PI/2;
     cube(arm,dark,x,y,.142,r,.017,.017).rotation.z=.818
   }
 }
 // Collapse fixed display parts of identical geometry and material into a single draw.
 function batch(root,children){
   root.updateMatrixWorld(true);
   const inv=root.matrixWorld.clone().invert(),sets=new Map();
   for(const parent of children)parent.traverse(node=>{
     if(!node.isMesh||node.isInstancedMesh||node.material.transparent||node.material.isShaderMaterial)return;
     const key=node.geometry.uuid+node.material.uuid;
     if(!sets.has(key))sets.set(key,[]);
     sets.get(key).push(node)
   });
   for(const nodes of sets.values())if(nodes.length>2){
     const group=new T.InstancedMesh(nodes[0].geometry,nodes[0].material,nodes.length);
     nodes.forEach((child,i)=>{
       group.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inv,child.matrixWorld));
       child.removeFromParent()
     });
     root.add(group)
   }
 }
 batch(bay,bay.children.filter(o=>o!==bridge&&!arms.includes(o)&&o!==sideAd));
 batch(plush,[plush]);
 let w=0,h=0;
 function resize(width,height,pixelRatio){
   w=width;h=height;renderer.setPixelRatio(pixelRatio||min(2,devicePixelRatio||1));renderer.setSize(w,h,false);
   camera.aspect=w/h;camera.updateProjectionMatrix()
 }
 function lens(az,elev,tx,ty,tz,span,dist){
   camera.position.set(tx+dist*sin(az)*cos(elev),ty+dist*sin(elev),tz+dist*cos(az)*cos(elev));
   camera.fov=360/PI*Math.atan(span/(2*dist));camera.updateProjectionMatrix();camera.lookAt(tx,ty,tz)
 }
 function draw(s,time,done=false,yaw=0,mode=''){
   const p=Prize.pose(s),{x,y,z,px,py,pz,q,side,zoom}=p;
   bay.visible=!done;
   if(!done){
     bridge.position.z=z;truck.position.x=x;head.position.y=y;
     const ht=7.86-y-.59;
     wire.scale.y=ht;wire.position.y=y+.59;
     mast.scale.y=ht;mast.position.y=y+.58+ht/2;
     pipe.scale.y=ht*.56;pipe.position.y=7.86-.28*ht;
     for(const [i,arm] of arms.entries()){
       const body=s.arms[i].arm;
       arm.position.copy(body.translation());arm.quaternion.copy(body.rotation())
     }
     plush.position.set(px,py,pz);plush.quaternion.copy(q);
     const center=s.toy.worldCom();
     under.position.x=center.x;under.position.z=center.z;under.material.uniforms.alpha.value=.58/(1+max(0,center.y-.93)*3);
     underHead.position.x=x;underHead.position.z=z;underHead.material.uniforms.alpha.value=.205;
     for(const o of [under,underHead])o.visible=o.position.z<.082||o.position.x>-.327;
     sideAd.visible=side>.05;
     // From the right-hand side the back of the cabinet is screen right.
     const angle=side*PI*.5;
     const span=max(10.18,(7.28-side*.72)/(w/h));
     lens(angle,.195+side*.046,(1-side)*zoom*.52*(s.ax??0),3.64-1.18*zoom,zoom*(s.az??0)*.55,span*(1-.226*zoom),28);
     if(mode==='shot')lens(angle,.245,0,3.38,0,10.85,22);
     if(mode==='close')lens(-.135,.21,.18*x+.6*center.x,center.y*.75+1.48,.58*center.z,5.24,16);
     if(mode==='drop')lens(.17,.33,-.85,max(1.51,center.y*.6+1.36),.88,7.19,18)
   }else{
     plush.scale.set(1,1,1);plush.position.set(0,0,0);plush.rotation.set(0,yaw,0);
     lens(0,.105,0,1.14,0,max(2.72,2.79/(w/h)),8.3);
     if(film&&mode.span) lens(0,mode.elev,0,mode.y,0,mode.span,8.3)
   }
   renderer.render(scene,camera)
 }
 return {resize,draw,ready:()=>!!tex.image}
}
