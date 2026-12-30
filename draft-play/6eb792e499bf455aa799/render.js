'use strict';
function jewelBox(canvas,film=false){
 const T=THREE,M=Lacquer,A=M.aspect,D=Math.PI;
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:film,powerPreference:'high-performance'});
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-2,2,3,-3,.01,25);
 camera.position.z=9;
 let w,h,unit,origin,last=null,rev=-1;
 const add=(p,o,x=0,y=0,z=0)=>{o.position.set(x,y,z);p.add(o);return o};
 const nail=add(scene,new T.Group()),jewels=add(nail,new T.Group()),stand=add(scene,new T.Group());
 const mesh=(p,g,m,...v)=>add(p,new T.Mesh(g,m),...v);
 const basic=c=>new T.MeshBasicMaterial({color:c});
 const vertex=`varying vec3 N;varying vec2 U;
 void main(){U=uv;N=normalMatrix*normal; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
 const metal=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:`
 varying vec3 N;varying vec2 U;
 void main(){
  vec3 n=normalize(N),r=reflect(vec3(0.,0.,-1.),n);
  float x=atan(r.x,r.z)*.96+.4*r.y;
  float j=.53+.31*sin(4.*x)+.18*sin(11.*x+.55)+.12*cos(x*25.);
  j=mix(j,.96,smoothstep(.84,.872,cos(6.*x-.33)));
  j*=.58+.42*smoothstep(-.69,.31,n.y);
  vec3 col=mix(vec3(.086,.048,.135),vec3(1.,.94,1.),j)+.38*pow(1.-max(0.,n.z),3.);
  col+=.48*exp(-120.*abs(U.y-.136))+.44*smoothstep(.85,.91,r.y);
  gl_FragColor=vec4(col,1.);
 }`});
 function tex(){const t=new T.DataTexture(null,M.W,M.H,T.RGBAFormat);t.minFilter=t.magFilter=T.LinearFilter;return t}
 const pigment=tex(),iron=tex();
 const uniforms={gel:{value:pigment},flux:{value:iron},clock:{value:0},tilt:{value:0}};
 const varnish=new T.ShaderMaterial({uniforms,vertexShader:vertex,fragmentShader:`
 varying vec3 N;varying vec2 U;
 uniform sampler2D gel,flux;
 uniform float clock,tilt;
 float hash(vec2 v){
   vec3 p=fract(vec3(v.xyx)*vec3(.1031,.103,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
 }
 float particle(vec2 p,float t){
   vec2 i=floor(p),z=fract(p)-.5;float h=hash(i);
   z-=.44*(vec2(hash(i+7.),hash(i-13.))-.5);
   float a=smoothstep(.04,.22,cos(6.28*h+t+sin(i.x)*.35));
   return pow(max(0.,1.-length(z)*2.55),1.45)*a*step(.27,h);
 }
 void main(){
  vec3 n=normalize(N);
  vec4 coat=texture2D(gel,U),m=texture2D(flux,U);
  vec2 u=U*2.-1.,p=vec2(u.x,u.y*1.792);
  float edge=1.-max(0.,n.z);
  float l=dot(n,normalize(vec3(-.32,.66,.69)));
  float spin=.11*sin(clock*.95)+tilt;
  float ridge=m.r+dot(m.gb-.5,vec2(.50+spin,.1))*1.45;
  float beam=smoothstep(.21,.97,ridge);
  float ambient=.18+.61*exp(-6.*pow(abs(n.x+spin*.51+.22*n.y-.13),2.));
  float t=clock*1.94+n.x*29.+n.y*13.+tilt*16.;
  float dust=hash(floor(p*211.));
  float flakes=particle(p*74.,t)+1.23*particle(p*46.,t*1.31)+2.8*particle(p*23.,t*.84)*smoothstep(.67,.94,hash(floor(p*23.)+31.));
  vec3 base=coat.rgb;
  vec3 light=mix(vec3(1.,.75,.9),vec3(.65,.88,1.),smoothstep(.15,.52,base.b-base.r+.16));
  vec3 bare=mix(vec3(.81,.505,.565),vec3(1.,.885,.891),.35+.63*l);
  bare+=.049*vec3(.96,.84,.95)*sin(p.y*2.2+2.5)+.023*dust;
  vec3 hue=base*(.61+.22*l+.27*ambient-.29*edge);
  hue+=light*((.08+.23*ambient)*m.r+(.33+.32*dust)*beam+.13*(dust-.51)*m.r);
  hue+=mix(light,vec3(1.),dust)*flakes*(.13+.63*beam+.30*ambient+.33*m.r);
  hue+=.12*(.5+.5*sin(vec3(1.,2.5,4.)+6.2*dust))*beam;
  vec3 col=mix(bare,hue,coat.a);
  vec3 r=reflect(vec3(0.,0.,-1.),n);
  float sx=n.x+.075*n.y+.027*u.y;
  float bar=exp(-520.*pow(abs(sx-.35),2.))*smoothstep(-.3,.5,n.y+.12);
  float neon=smoothstep(.95,1.,1.-abs(sx-.386))*smoothstep(.15,.28,n.y)*(1.-smoothstep(.35,.6,n.y));
  float strip=exp(-980.*pow(abs(sx+.534),2.))*.33*(.5+.5*sin(4.*p.y));
  float glint=pow(max(0.,dot(r,normalize(vec3(-.46,.71,.72)))),67.);
  col+=vec3(1.,.94,1.)*(.47*bar+.72*neon+strip+glint*.48);
  col+=mix(vec3(.95,.78,.95),vec3(1.),dust)*(.59*pow(edge,2.15)+.16*smoothstep(.32,.78,edge));
  gl_FragColor=vec4(col,1.);
 }`});
 const geo=new T.BufferGeometry(),pos=[],uv=[],idx=[];
 function zAt(x,y){let k=x/Math.max(.00001,M.width(y));return .48*Math.sqrt(Math.max(0,1-.9998*k*k))*Math.pow(Math.max(0,1-Math.pow(Math.abs(y),2.68)),.46)}
 const nx=84,ny=124;
 for(let j=0;j<=ny;j++){
   const y=-Math.cos((.0002+.9996*j/ny)*D),r=M.width(y);
   for(let i=0;i<=nx;i++){
     const x=-r*Math.cos(i/nx*D);
     pos.push(x,-y*A,zAt(x,y));uv.push(.5+.5*x,.5+.5*y);
     let k=j*(nx+1)+i;
     if(j&&i)idx.push(k-nx-2,k-1,k,k,k-nx-1,k-nx-2)
   }
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
 mesh(nail,geo,varnish);
 const back=mesh(nail,geo,new T.MeshPhongMaterial({color:0xf5d8ef,shininess:90}));back.scale.z=-.42;
 const shape=[[0,-.14],[.746,-.14],[.795,-.114],[.801,-.063],[.791,-.031],[.721,-.018],[.72,.008],[.68,.044],[.553,.067],[.464,.10],[.34,.158],[.255,.242],[.19,.38],[.184,.46],[.194,.479],[.222,.488],[.239,.52],[.23,.555],[.215,.563],[.193,.567],[.147,.616],[.12,.929],[0,.94]];
 mesh(stand,new T.LatheGeometry(shape.map(([x,y])=>new T.Vector2(x,y)),88),metal,0,-2.25,-.45).rotation.x=.335;
 add(scene,new T.HemisphereLight(0xffffff,0xffbef8,1.43));
 add(scene,new T.DirectionalLight(0xfff5ed,1.9),-4,5,4);
 add(scene,new T.DirectionalLight(0xb4efff,.91),5,-2,2);
 const charm=[];
 const pearl=new T.MeshPhongMaterial({color:0xffecd9,shininess:72,specular:0xffffff});
 const pink=new T.MeshPhongMaterial({color:0xfa4490,shininess:54,specular:0xfffafa,flatShading:true});
 const silver=new T.MeshPhongMaterial({color:0xc8d9ff,specular:0xffffff,shininess:10,flatShading:true});
 const gold=new T.MeshPhongMaterial({color:0xffbd48,shininess:67,specular:0xfff4b0});
 const glint=basic(0xffffff);
 const orb=new T.SphereGeometry(1,20,16);
 const star=new T.Shape();
 for(let i=0;i<10;i++){
   const a=D*.5+i*D/5,r=i%2?.057:.129;star[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)
 }
 star.closePath();
 const heart=new T.Shape();heart.moveTo(0,-.12);heart.bezierCurveTo(.285,.06,.064,.155,0,.059);heart.bezierCurveTo(-.064,.155,-.285,.06,0,-.12);
 const cut=g=>new T.ExtrudeGeometry(g,{depth:.034,bevelThickness:.031,bevelSize:.017,bevelSegments:3,curveSegments:12});
 const starG=cut(star),heartG=cut(heart),gem=new T.IcosahedronGeometry(.135,0),rim=new T.TorusGeometry(.125,.013,6,24);
 function buildStones(s){
   // One batch per material, including long sessions.
   const bucket=new Map();
   const addStone=(kind,id,x,y)=>{
     const u=M.width(y),a=zAt(x,y),ro=new T.Object3D();
     ro.position.set(x,-y*A,a+.015);
     ro.rotation.set(y*.29,x/u*.52,kind===0?-.12:0);ro.updateMatrix();
     const put=(g,m,v,x=0,y=0,z=0)=>{
       let a=bucket.get(g);if(!a){a={m,items:[]};bucket.set(g,a)}
       let q=new T.Matrix4().makeScale(v,v,v);q.setPosition(x,y,z);a.items.push(q.premultiply(ro.matrix))
     };
     if(kind===0)put(starG,gold,1);
     if(kind===1)put(orb,pearl,.099,0,0,.055);
     if(kind===2){put(gem,silver,1,0,0,.048);put(rim,gold,1,0,0,.027)}
     if(kind===3)put(heartG,pink,1);
   };
   s.stones.forEach(({kind,x,y},i)=>addStone(kind,i,x,y));
   for(const m of charm)m.count=0;
   for(const [g,{m,items}] of bucket){
     let group=charm.find(q=>q.geometry===g);
     if(!group||group.instanceMatrix.count<items.length){
       if(group){group.removeFromParent();group.dispose();charm.splice(charm.indexOf(group),1)}
       group=new T.InstancedMesh(g,m,Math.max(8,items.length*2));group.frustumCulled=false;jewels.add(group);charm.push(group)
     }
     group.count=items.length;items.forEach((mat,i)=>group.setMatrixAt(i,mat));group.instanceMatrix.needsUpdate=true
   }
 }
 function resize(x,y,ratio=1.5,hero=false){
    w=x;h=y;renderer.setPixelRatio(ratio);renderer.setSize(w,h,false);
    unit=Math.min(w*(hero?.412:.345),h/(hero?4.12:4.7));
    origin=h*(hero?.50:.447);
    camera.left=-w*.5/unit;camera.right=-camera.left;camera.top=origin/unit;camera.bottom=(origin-h)/unit;camera.updateProjectionMatrix();
    stand.visible=!hero;
    return {unit,cx:w/2,cy:origin}
 }
 function draw(s,clock,yaw=0,pitch=0,scale=1){
   if(last!==s||rev!==s.revision){
     pigment.image.data=s.paint;iron.image.data=s.field;
     pigment.needsUpdate=iron.needsUpdate=true;last=s;rev=s.revision
   }
   uniforms.clock.value=clock;uniforms.tilt.value=yaw;
   nail.rotation.set(pitch,yaw,0);nail.scale.setScalar(scale);
   renderer.render(scene,camera)
 }
 return {resize,draw,buildStones}
}
