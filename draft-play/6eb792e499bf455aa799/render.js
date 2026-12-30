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
 const pigment=tex(),iron=tex(),coatMap=tex(),resist=tex(),alignment=tex();
 const uniforms={gel:{value:pigment},flux:{value:iron},orientation:{value:alignment},coats:{value:coatMap},tape:{value:resist},clock:{value:0},tilt:{value:0},vertical:{value:0},lightAngle:{value:0},lift:{value:0}};
 const varnish=new T.ShaderMaterial({uniforms,vertexShader:vertex,fragmentShader:`
 varying vec3 N;varying vec2 U;
 uniform sampler2D gel,flux,coats,tape,orientation;
 uniform float clock,tilt,vertical,lightAngle,lift;
 float hash(vec2 v){
   vec3 p=fract(vec3(v.xyx)*vec3(.1031,.103,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
 }
 float fleck(vec2 p,float phase){
   vec2 i=floor(p),z=fract(p)-.5;
   float h=hash(i);z-=.66*(vec2(hash(i+3.6),hash(i-2.4))-.5);
   float a=pow(max(.0,cos(6.28*h+phase)),3.);
   return max(0.,1.-dot(z,z)*6.4)*a*smoothstep(.2,.65,h);
 }
 float bell(float d,float k){return exp(-d*d*k);}
 // A spread of aligned normal vectors below the clear surface. Both the depth
 // sample and the reflected key move with the camera relative to the gel.
 float caustic(vec4 m,vec3 n,vec3 h,float spread,float noise,float placed){
   vec2 align=(m.gb*255.-128.)/121.;
   float order=smoothstep(.003,.64,dot(align,align));
   vec3 flake=normalize(vec3(n.xy*.42+vec2(align.x,-align.y)*.93,n.z*.29+.71));
   float facing=clamp(dot(flake,h),0.,1.);
   float lobe=exp((facing-1.)*spread);
      return mix(.12+.10*lobe,lobe*(.75+.47*m.r)+.08*(1.-order)+.29*max(0.,m.r-.44),smoothstep(.08,.84,placed))*(.64+.65*noise);
 }
 void main(){
   vec3 n=normalize(N);
   vec4 coat=texture2D(gel,U),z=texture2D(coats,U),v=texture2D(tape,U);
   vec2 viewSlope=vec2(sin(tilt),sin(vertical));
   vec2 uv=clamp(U+.019*viewSlope,vec2(.001),vec2(.999));
   vec4 m=texture2D(flux,U),deep=texture2D(flux,uv);
   vec2 u=U*2.-1.,p=vec2(u.x,u.y*1.792);
   float edge=1.-max(0.,n.z),t=clock*.84;
   float sun=.085*sin(t)+lightAngle;
   vec3 key=normalize(vec3(-.47+sun,.67,1.));
   float l=max(0.,dot(n,key));
   float amt=coat.a,glitter=z.b*amt,mag=m.a*amt,matte=z.a*amt;
   float gloss=mix(mix(.145,.7,z.r),.43-.39*matte,amt);
   gloss=mix(gloss,1.,z.g);
   float dust=hash(floor(p*163.));
   vec3 base=mix(vec3(.815,.574,.62),vec3(1.,.9,.892),.48+.48*l);
   base=mix(base,vec3(1.,.743,.785)*(.74+.24*l),.53*z.r);
   base+=.017*dust+.028*sin(p.y*1.6+.55);
   vec3 light=mix(vec3(1.,.76,.91),vec3(.62,.885,1.),smoothstep(.1,.52,coat.b-coat.r+.18));
   float ambient=.15+.66*bell(n.x+.18*n.y-.15-sun,5.);
   vec3 hue=coat.rgb*(.69+.235*l+.17*ambient-.31*edge-.098*z.g);
   hue+=.043*matte*vec3(1.,.93,.96);
   vec3 col=mix(base,hue,amt);
   if(glitter+mag>.002){
     float phase=n.x*24.+n.y*15.+t*1.5+tilt*11.+sun*7.;
     float large=fleck(p*27.,phase)*1.44;
     float small=fleck(p*60.,phase*.63)+.88*fleck(p*41.,phase*1.36);
     float beam=0.;
     if(mag>.002){
       vec3 h=normalize(vec3(.045+sun-.36*sin(tilt),.039-.31*sin(vertical),1.));
       float halo=caustic(deep,n,h,9.,dust,texture2D(orientation,uv).r);
       float peak=caustic(m,n,h,39.,dust,texture2D(orientation,U).r);
       beam=.4*halo+.6*peak;
       col+=mag*light*(.073*dust+beam*(.41+.28*dust)+.045*ambient);
       col+=mag*vec3(.19,.12,.16)*pow(peak,3.);
     }
     col+=mix(light,vec3(1.),dust)*(small+large)*((.09+.88*beam)*mag+glitter*(.64+.51*ambient));
     col+=glitter*mix(light,vec3(1.,.81,.49),dust)*(.35*dust*dust+.025);
   }
   // Soft box, rim and elongated salon lights on the clear coat.
   vec3 reflection=reflect(vec3(0.,0.,-1.),n);
   float sx=n.x+.091*n.y+.021*u.y;
   float bar=bell(sx-.358-sun*.51,480.+790.*gloss)*smoothstep(-.5,.23,n.y+.155);
   float neon=bell(sx-.405-sun*.51,3120.)*smoothstep(-.13,.2,n.y)*(1.-smoothstep(.41,.61,n.y));
   float strip=bell(sx+.502-sun*.38,960.)*.6*(.52+.47*sin(3.4*p.y+.18));
   float glint=pow(max(0.,dot(reflection,normalize(vec3(-.46+sun,.71,.72)))),66.);
   col+=vec3(1.,.94,1.)*gloss*(.75*bar+.94*neon+strip+glint*.89);
   col+=mix(vec3(.95,.78,.95),vec3(1.),dust)*(.17+.75*gloss)*(.79*edge*edge+.16*smoothstep(.32,.78,edge));
   col+=vec3(.15,.10,.12)*gloss*bell(sx+.18,18.)*(.52+.48*l);
   col+=vec3(.085,.071,.077)*z.r*(1.-amt)*(.7+.3*l);
   if(v.a>.001){
     float stripe=smoothstep(.78,.83,fract((U.x+U.y*1.79)*24.));
     vec3 paper=mix(vec3(.95,.82,.62),vec3(1.,.955,.82),stripe)*(.78+.22*l);
     float edgeOfLift=smoothstep(lift-.025,lift+.003,U.x);
     col=mix(col,mix(paper,v.rgb,smoothstep(.015,.25,length(v.rgb))*.77),.88*v.a*edgeOfLift);
     col+=vec3(.38)*bell(U.x-lift,1470.)*v.a*edgeOfLift;
   }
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
 const buildStones=salonCharms(T,jewels,zAt,M,uniforms.lightAngle);
 function resize(x,y,ratio=1.5,hero=false){
    w=x;h=y;renderer.setPixelRatio(ratio);renderer.setSize(w,h,false);
    unit=Math.min(w*(hero?.412:.345),h/(hero?4.12:4.7));
    origin=h*(hero?.50:.447);
    camera.left=-w*.5/unit;camera.right=-camera.left;camera.top=origin/unit;camera.bottom=(origin-h)/unit;camera.updateProjectionMatrix();
    stand.visible=!hero;
    return {unit,cx:w/2,cy:origin}
 }
 function draw(s,clock,yaw=0,pitch=0,scale=1,light=0,lift=0){
   if(last!==s||rev!==s.revision){
     pigment.image.data=s.paint;iron.image.data=s.field;
     coatMap.image.data=s.finish;resist.image.data=s.cover;
     alignment.image.data=s.order;alignment.needsUpdate=pigment.needsUpdate=iron.needsUpdate=coatMap.needsUpdate=resist.needsUpdate=true;last=s;rev=s.revision
   }
   uniforms.clock.value=clock;uniforms.tilt.value=yaw;uniforms.vertical.value=pitch;uniforms.lightAngle.value=light;uniforms.lift.value=lift;
   nail.rotation.set(pitch,yaw,0);nail.scale.setScalar(scale);
   renderer.render(scene,camera)
 }
 return {resize,draw,buildStones}
}
