'use strict';
// Japanese sea bass. All modelling coordinates are fractions of total length.
// The caller owns the pose of group, with +X forward, +Y dorsal, +Z port.
function seaBass(T,length,variant=0){
 const PI=Math.PI,tau=2*PI,cos=Math.cos,sin=Math.sin;
 const mix=(a,b,t)=>a+(b-a)*t, clamp=t=>Math.max(0,Math.min(1,t));
 const ease=t=>(t=clamp(t),t*t*(3-2*t));
 const group=new T.Group(),rig=new T.Group();
 group.add(rig);rig.scale.setScalar(length);
 const gene=variant*2.39996323;
 const uniforms={
   bone:{value:Array.from({length:17},()=>new T.Vector4())},
   motion:{value:new T.Vector4()},
   tint:{value:new T.Vector3(cos(gene+1.3),sin(gene+.35),cos(gene-.1))}
 };

 // Indexed patches share vertices within each surface. Hard seams at the
 // lips and fins are deliberate. The trunk and jaw share normals aft.
 function batch(){
   const pos=[],part=[],flex=[],index=[],seams=[];
   function patch(rows,cols,point){
     const start=pos.length/3;
     for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
       const v=point(i/rows,j/cols,i,j),k=pos.length/3;
       pos.push(v[0],v[1],v[2]);
       part.push(v[3],v[4],v[5],v[6]);
       flex.push(v[7]||0,v[8]||0,v[9]||0);
       if(i&&j)index.push(k-cols-2,k-cols-1,k,k,k-1,k-cols-2);
     }
     return start;
   }
   function compile(){
     const g=new T.BufferGeometry();
     for(const [key,data,size] of [['position',pos,3],['part',part,4],['flex',flex,3]])
       g.setAttribute(key,new T.Float32BufferAttribute(data,size));
     g.setIndex(index);g.computeVertexNormals();
     const n=g.attributes.normal;
     for(const [a,b] of seams){
       const x=n.getX(a)+n.getX(b),y=n.getY(a)+n.getY(b),z=n.getZ(a)+n.getZ(b);
       const d=Math.hypot(x,y,z)||1;
       n.setXYZ(a,x/d,y/d,z/d);n.setXYZ(b,x/d,y/d,z/d);
     }
     return g;
   }
   return {patch,seams,compile};
 }
 const fish=batch(),fins=batch();
 // X station, spine-side edge, belly edge, half breadth. More samples at
 // the peduncle, forehead, and projecting lower lip preserve the silhouette.
 const hull=[
   [-.363,.005,-.002,.002],[-.343,.024,-.021,.011],[-.313,.032,-.028,.016],
   [-.269,.034,-.031,.019],[-.220,.043,-.039,.023],[-.166,.059,-.052,.030],
   [-.090,.080,-.071,.041],[-.016,.096,-.089,.052],[.067,.107,-.102,.059],
   [.139,.109,-.105,.062],[.200,.106,-.100,.0625],[.258,.098,-.088,.060],
   [.307,.082,-.078,.057],[.355,.064,-.063,.052],[.396,.054,-.051,.047],
   [.433,.041,-.038,.038],[.460,.027,-.027,.028],[.478,.015,-.018,.017],
   [.485,.009,-.010,.009],[.488,.0038,.0001,.001]
 ];
 function section(x){
   let i=0;
   while(i<hull.length-2&&hull[i+1][0]<x)i++;
   const a=hull[Math.max(0,i-1)],b=hull[i],c=hull[i+1],d=hull[Math.min(i+2,hull.length-1)];
   const dx=c[0]-b[0],t=clamp((x-b[0])/dx);
   function cubic(j){
     const lo=(c[j]-a[j])*dx/(c[0]-a[0]),hi=(d[j]-b[j])*dx/(d[0]-b[0]);
     return mix(b[j],c[j],t*t*(3-2*t))+t*(1-t)*((1-t)*lo-t*hi);
   }
   const top=cubic(1),base=cubic(2),radius=(top-base)*.5,mid=(top+base)*.5;
   const w=cubic(3)*(1+.037*sin(gene)*ease((.43-x)/.2));
   const jaw=ease((x-.345)/.143);
   const mouth=mix(mid,-.038+.040*Math.pow(clamp((x-.338)/.15),1.65),ease((x-.263)/.084));
   const split=Math.acos(Math.max(-.95,Math.min(.95,(mouth-mid)/radius)));
   function width(h){
     return w*Math.sqrt(Math.max(0,1-h*h))*(1+.063*h-.047*h*h);
   }
   return {top,base,mid,radius,jaw,split,mouth,width};
 }
 const sideAt=(x,y)=>{const s=section(x);return s.width((y-s.mid)/s.radius)};
 const stations=[];
 for(let i=1;i<hull.length;i++){
   const a=hull[i-1][0],b=hull[i][0],n=Math.max(3,Math.ceil((b-a)/.012));
   for(let j=0;j<n;j++)stations.push(mix(a,b,j/n));
 }
 stations.push(.488);
 const slices=stations.map(section),nx=stations.length-1,ny=20;
 function half(lower){
   return fish.patch(nx,ny,(u,v,i)=>{
     const x=stations[i],s=slices[i];
     const angle=lower?mix(s.split,tau-s.split,v):mix(-s.split,s.split,v);
     const h=cos(angle),z=Math.sign(sin(angle))*s.width(h);
     const jaw=lower?s.jaw:0,breath=ease((x-.207)/.066)*(1-ease((x-.269)/.037));
     const arc=Math.asin(Math.max(-1,Math.min(1,h)))*s.radius;
     return [x+.012*jaw,s.mid+s.radius*h-.0065*jaw,z,0,h,s.mid,arc,jaw,breath];
   });
 }
 const upper=half(false),lower=half(true);
 for(let i=0;i<=nx&&stations[i]<.348;i++){
   const a=upper+i*(ny+1),b=lower+i*(ny+1);
   fish.seams.push([a,b+ny],[a+ny,b]);
 }

 // The operculum is a separate curved plate. The leading dark crescent
 // stays under the lip of the plate as the fish ventilates its gills.
 for(const sign of [-1,1]){
   fish.patch(30,10,(u,v)=>{
     const y=mix(.053,-.055,u);
     const back=.266+.037*(2*u-1)**2+.005*sin(u*tau+.48);
     const span=.061+.014*sin(PI*u);
     const x=back+v*span;
     const strength=Math.pow(sin(PI*u),.72);
     const bevel=Math.exp(-((v-.22)**2)*41);
     const depth=.0003+(.0071*bevel+.0035*sin(PI*v))*strength;
     return [x,y,sign*(sideAt(x,y)+depth),1,v,u,bevel,0,(1.05+.42*bevel)*strength];
   });
   fish.patch(22,4,(u,v)=>{
     const x=.368-.036*sin(PI*u)-.002*u+.006*(v-.5),y=.029-.084*u;
     return [x,y,sign*(sideAt(x,y)+.0019+.0033*sin(v*PI)),2,u,v,0];
   });
   // The moving jaw and the inner fold have distinct geometry, including
   // dark oral lining and a narrow wet silver edge on both lips.
   const lips=(x)=>{
     const s=section(x);
     return [s,s.width(cos(s.split))];
   };
   fish.patch(30,4,(u,v)=>{
     const x=.344+.144*u,[s,w]=lips(x);
     return [x+.012*s.jaw*v,s.mouth-s.jaw*.0065*v,sign*(w*(.985-.07*sin(v*PI))),3,u,v,0,s.jaw*v];
   });
   for(let j=0;j<=1;j++)fish.patch(32,7,(u,v)=>{
     const x=.343+.145*u,[s,w]=lips(x),jaw=j*s.jaw;
     const radius=(.0007+.0028*Math.sin(PI*u*.85))*(j?1.14:1);
     return [x+.012*jaw,s.mouth+(j?-1:1)*radius*.81-.0065*jaw+radius*cos(v*tau),
       sign*(w+.85*radius*sin(v*tau)),4,u,v,j,jaw];
   });
   // Raised cornea, iris, pupil and orbital rim. Each eye is turned a
   // little forwards and upwards, so it also catches light from overhead.
   const ex=.398,ey=.022,ez=sideAt(ex,ey)+.0005;
   const normal=new T.Vector3(.31,.448,sign).normalize();
   const right=new T.Vector3(1,0,-.31*sign).normalize();
   const up=new T.Vector3().crossVectors(normal,right).multiplyScalar(sign);
   fish.patch(8,28,(u,v)=>{
     const a=v*tau,rad=.0237*u,dx=rad*cos(a),dy=rad*sin(a);
     const bulge=.0102*(1-u*u)+.0018*Math.exp(-((u-.84)**2)*150)-.0012*u;
     const px=ex+dx*right.x+dy*up.x+normal.x*bulge,py=ey+dy*up.y+normal.y*bulge;
     const outer=sideAt(px,py)+.0003;
     const pz=sign*ez+dx*right.z+dy*up.z+normal.z*bulge;
     return [px,py,mix(pz,sign*outer,ease((u-.819)/.181)),5,u*cos(a),u*sin(a),sign];
   });
   // Olfactory pores ahead of the eye.
   for(let i=0;i<2;i++)fish.patch(2,10,(u,v)=>{
     const x=.433+.012*i+(.0037-.001*i)*u*cos(v*tau);
     const y=.016-.004*i+.0024*u*sin(v*tau);
     return [x,y,sign*(sideAt(x,y)+.00065),6,u,v,0];
   });
 }

 // Close the palate and floor of the mouth, including the portion that
 // is exposed only when the jaw moves against the upper lip.
 for(let j=0;j<2;j++)fish.patch(23,5,(u,v)=>{
   const x=.344+.144*u,s=section(x),jaw=s.jaw*j;
   const z=(2*v-1)*s.width(cos(s.split));
   return [x+.012*jaw,s.mouth-.0065*jaw+(j?-.00032:.00032),z,3,u,j,0,jaw];
 });
 // Membranes are curved and pleated between actual fin rays. Each patch
 // has one vertex row per ray and two rows between consecutive rays.
 function web(rays,id,edge,weight){
   fins.patch(rays*3,7,(u,v)=>{
     const bay=.5-.5*cos(u*tau*rays),t=v*(1-weight*bay*v*v);
     const p=edge(u,t,bay);
     return [p[0],p[1],p[2],id,u*rays,v,bay,0,0,p[3]??t];
   });
 }
 // Forked, flexible caudal fan. The upper lobe is slightly longer.
 web(18,10,(u,v,bay)=>{
   const d=2*u-1,q=Math.abs(d);
   const x0=-.301-.044*(1-q*q),y0=.024*d;
   const x1=-.458-.042*q*q+.004*(1-u);
   return [mix(x0,x1,v)-.005*sin(v*PI),mix(y0,d*(.107+.003*d),v)+.006*d*sin(PI*v),
     .0042*(.36-bay)*v+.002*sin(PI*v)*d,v*v];
 },.032);
 // Separate spinous and soft dorsal fins, then the shorter anal fin.
 web(11,11,(u,v,bay)=>{
   const root=.212-.237*u;
   const h=.013+.074*Math.pow(sin(PI*u),.72)*(1.42-u);
   return [root-(.021+.035*sin(PI*u))*v,section(root).top-.006+v*h,
     (.0035*bay-.0008)*v+.0027*sin(u*PI)*sin(v*PI),v*h/.09];
 },.155);
 web(13,12,(u,v,bay)=>{
   const root=-.036-.159*u;
   const h=.026+.046*(1-u)*Math.pow(sin(PI*u),.47);
   return [root-v*(.029+.026*u),section(root).top-.006+h*v,
     .0033*(bay-.56)*v-.003*sin(PI*v),v*h/.07];
 },.043);
 web(10,13,(u,v,bay)=>{
   const root=-.079-.112*u;
   return [root-v*(.042+.018*u),section(root).base+.004-v*(.019+.043*(1-u)),
     .0024*(.5-bay)*v+.002*sin(v*PI),v];
 },.046);
 for(const sign of [-1,1]){
   web(14,14,(u,v,bay)=>{
     const bx=.246-.016*u,by=-.006-.036*u;
     const xx=.118+.052*u*u-.009*sin(PI*u),yy=-.021-.062*u;
     const z=sideAt(bx,by)-.003;
     return [mix(bx,xx,v),mix(by,yy,v)-.009*sin(v*PI),
       sign*(z+v*(.074-.026*u)+.012*sin(v*PI)-.0024*bay*v),v];
   },.031);
   web(7,15,(u,v,bay)=>{
     const bx=.142-.032*u,by=section(bx).base+.005;
     return [bx-(.112-.038*u)*v,by-v*(.036-.018*u),
       sign*(.014+v*(.052-.022*u)+.008*sin(PI*v)-.0016*bay*v),v];
   },.048);
 }

 // The spine is sampled by arc length in swim(). Orient every cross
 // section by the interpolated tangent, including the normals.
 const vertexShader=`
 attribute vec4 part;
 attribute vec3 flex;
 uniform vec4 bone[17];
 uniform vec4 motion;
 varying vec3 localP,eyeDir,viewN;
 varying vec4 info;
 void main(){
   localP=position;
   info=part;
   vec3 p=position;
   p.y-=.017*motion.x*flex.x;
   p.x-=.002*motion.x*flex.x;
   p.z+=sign(p.z)*.004*motion.y*flex.y;
   vec3 n=normal;
   #ifdef FIN
     float w=flex.z;
     if(part.x<10.5){
       p.z+=.026*w*motion.z;
       n.x+=.34*w*motion.z*n.z;
     }else if(part.x<13.5){
       float fold=.22*motion.w+.09*motion.z;
       p.y-=sign(p.y)*fold*.082*w;
       p.x-=.019*w*fold;
       p.z+=.014*motion.z*w;
       n.y-=.18*motion.z*w*n.z;
     }else{
       float s=sign(p.z),beat=motion.z*s;
       float f=.16+.32*motion.w-.22*beat;
       p.z-=.061*s*f*w;
       p.x-=.025*w*f;
       p.y+=w*.023*beat;
       n.y+=.4*beat*n.z;
     }
   #endif
   float t=clamp((p.x+.5)*16.,0.,16.);
   int j=int(min(15.,floor(t)));
   vec4 axis=mix(bone[j],bone[j+1],t-float(j));
   vec2 tangent=normalize(axis.zw);
   p.xz=axis.xy+vec2(-tangent.y,tangent.x)*p.z;
   n.xz=mat2(tangent.x,tangent.y,-tangent.y,tangent.x)*n.xz;
   vec4 mv=modelViewMatrix*vec4(p,1.);
   viewN=normalMatrix*n;
   eyeDir=isOrthographic?vec3(0.,0.,1.):-mv.xyz;
   gl_Position=projectionMatrix*mv;
 }`;
 const fragmentShader=`
 uniform vec3 tint;
 uniform vec4 motion;
 varying vec3 localP,eyeDir,viewN;
 varying vec4 info;
 float noise2d(vec2 v){
   vec3 p=fract(vec3(v.xyx)*vec3(.1031,.103,.0973));
   p+=dot(p,p.yzx+33.33);
   return fract((p.x+p.y)*p.z);
 }
 float band(float x,float halfWidth){
   float aa=max(.00001,fwidth(x)*.58);
   return 1.-smoothstep(halfWidth-aa,halfWidth+aa,abs(x));
 }
 // Authored in sRGB. Convert once to scene-linear before Three's
 // output transform so the same model also works in a render target.
 vec3 linearLight(vec3 c){
   c=max(c,vec3(0.));
   return mix(pow((c+.055)/1.055,vec3(2.4)),c/12.92,step(c,vec3(.04045)));
 }
 void main(){
   vec3 n=normalize(viewN);
   if(!gl_FrontFacing)n=-n;
   vec3 v=normalize(eyeDir);
   vec3 light=mat3(viewMatrix)*normalize(vec3(-3.,6.,2.));
   vec3 fill=mat3(viewMatrix)*normalize(vec3(3.,2.,-4.));
   vec3 up=mat3(viewMatrix)*vec3(0.,1.,0.);
   vec3 refl=reflect(-v,n);
   float nl=max(0.,dot(n,light)),nf=max(0.,dot(n,fill));
   float fres=pow(1.-clamp(dot(v,n),0.,1.),2.8);
   float shine=max(0.,dot(refl,light)),edge=max(0.,dot(refl,fill));
   float sky=max(0.,dot(refl,up));
   float broad=pow(shine,8.)+.69*pow(edge,13.);
   float pin=pow(shine,74.)+.46*pow(edge,62.);
   float a=info.y,b=info.z,c=info.w,id=info.x;
   float x=localP.x,y=localP.y;
   float alpha=1.;
   vec3 col;
   #ifdef FIN
     // The thick ribs and the outer margin transmit much less light than
     // the web between them. Secondary branches emerge towards the edge.
     float pitch=fwidth(a);
     float ray=band(fract(a+.5)-.5,mix(.108,.035,b));
     float fork=band(fract(2.*a+.5)-.5,.064)*smoothstep(.35,.85,b);
     float spine=1.-smoothstep(.06,.19,a);
     float margin=smoothstep(.91,.993,b);
     float aa=1.-smoothstep(.37,1.26,pitch);
     ray=mix(.17,ray,aa);fork*=aa;
     float detail=clamp(ray+.38*fork+spine+.58*margin,0.,1.);
     float isLow=step(12.5,id),isTail=1.-step(10.5,id);
     vec3 web=mix(vec3(.205,.32,.348),vec3(.627,.659,.548),isLow);
     web=mix(web,vec3(.246,.383,.406),isTail);
     col=web*(.82+.21*nl+.29*(1.-b)-.12*c);
     col=mix(col,vec3(.771,.818,.718),detail*.77);
     col+=.13*sky+.22*pin+.17*fres;
     col*=1.-.35*margin;
     alpha=clamp(.40+.24*isTail+.13*(1.-isLow)+.29*(1.-b)+.46*detail+.12*sky,.37,.995);
   #else

     vec3 silver=vec3(.772,.823,.823)+vec3(.026,.015,-.021)*tint.x;
     vec3 back=vec3(.144,.251,.279)+vec3(.035,.041,-.021)*tint.y;
     vec3 belly=vec3(.924,.917,.842);
     float metallic=1.;
     float specular=1.;
     if(id<.5){
       float trunk=1.-smoothstep(.221,.29,x);
       float dorsal=smoothstep(-.165,.847,a);
       float cheek=smoothstep(.249,.35,x);
       float shade=.5+.5*sin(12.*x-5.*a+tint.x*.57);
       col=mix(silver,back,dorsal);
       col=mix(col,belly,1.-smoothstep(-.917,-.248,a));
       col+=vec3(.05,.041,.007)*shade*dorsal;
       col=mix(col,col*vec3(.831,.897,.912),cheek*smoothstep(-.38,.38,a));
       // Staggered cycloid scales. The free crescent catches white and
       // blue reflections. Filter detail as a scale becomes subpixel.
       vec2 uv=vec2(81.*x+1.37*c,c*112.+.25*sin(12.*x));
       vec2 rate=fwidth(uv);
       float visible=1.-smoothstep(.26,1.21,max(rate.x,rate.y));
       float pixel=clamp(.7*max(rate.x,rate.y),.06,.79);
       uv.x+=.5*mod(floor(uv.y),2.);
       vec2 cell=floor(uv);
       vec2 f=fract(uv)-.5;
       float grain=noise2d(cell+21.7*tint.x);
       float ridge=f.x+.236-1.52*f.y*f.y;
       float arc=1.-smoothstep(.01,pixel+.071,abs(ridge));
       float shineArc=1.-smoothstep(.01,pixel+.057,abs(ridge-.123));
       float scales=visible*trunk*(.55+.45*(1.-abs(a)));
       float angle=dot(refl,vec3(.67,.29,.22))+grain*1.21;
       float glitz=pow(.5+.5*cos(14.*angle),11.);
       col+=scales*(.077*(grain-.5)-.146*arc+.124*shineArc);
       col+=vec3(.36,.397,.481)*glitz*scales*(.19+.81*shineArc);
       col+=vec3(.041,.019,.029)*cos(vec3(1.,3.,5.)+grain*5.1+4.*angle)*scales;
       // Sparse dorsal speckles, a fine sensory line and tail striations.
       vec2 dots=vec2(x*43.,c*48.+.3*sin(17.*x));
       vec2 tile=floor(dots);
       float p=noise2d(tile+tint.z*3.1);
       float q=noise2d(tile+3.62);
       vec2 d=fract(dots)-.5+.42*(vec2(q,noise2d(tile-7.1))-.5);
       float spot=(1.-smoothstep(.061,.187+.097*q,length(d)))*step(.781+.067*tint.y,p);
       col*=1.-.52*spot*trunk*smoothstep(.014,.54,a)*(.51+.49*visible);
       float lineY=y-b-.004-.0045*sin(8.*x+.62);
       float lateral=trunk*smoothstep(-.336,-.237,x);
       col+=lateral*(.153*band(lineY-.0022,.00121)-.19*band(lineY,.00136));
       col*=1.-.072*lateral*band(lineY+.002,.0018);
       col+=.018*(1.-smoothstep(-.316,-.085,x))*cos(y*400.+3.*x);
       col-=vec3(.077,.052,.036)*smoothstep(.39,.49,x);
       col+=.038*trunk*cos(119.*x+43.*c)*smoothstep(.42,.96,a)*visible;
       metallic=.81+.26*dorsal;
     }else if(id<1.5){
       vec3 plate=mix(back,silver,smoothstep(.012,.573,b));
       plate=mix(plate,belly,.76*smoothstep(.52,1.,b));
       plate+=vec3(.13,.071,.027)*c;
       plate+=.041*sin(35.*a+2.*sin(7.*b));
       float slit=1.-smoothstep(.026,.145+.051*motion.y,a);
       vec3 crease=mix(vec3(.087,.135,.164),vec3(.49,.167,.151),motion.y*.79);
       col=mix(plate,crease,slit);
       metallic=1.-.96*slit;specular=1.-slit;
     }else if(id<2.5){
       col=mix(vec3(.284,.39,.422),silver,smoothstep(.02,.42,b));
       col+=vec3(.136,.122,.082)*sin(3.14159265*b);
       col=mix(col,belly,a*.43);
     }else if(id<3.5){
       col=mix(vec3(.071,.026,.034),vec3(.243,.11,.107),b);
       metallic=.013;specular=.03;
     }else if(id<4.5){
       col=mix(vec3(.459,.529,.494),vec3(.789,.82,.742),c);
       col+=.043*sin(12.*a);
     }else if(id<5.5){
       vec2 uv=vec2(a,b);
       float radial=length(uv);
       float rays=cos(29.*atan(b,a+.000001)+sin(radial*17.));
       float pupil=length(uv-vec2(.064,.013));
       vec3 iris=mix(vec3(.972,.781,.37),vec3(.441,.493,.354),smoothstep(.48,.87,radial));
       iris+=.093*rays+.079*b;
       iris+=.148*band(pupil-.514,.035);
       col=mix(vec3(.011,.035,.059),iris,smoothstep(.437,.489,pupil));
       col=mix(col,vec3(.068,.129,.143),smoothstep(.742,.829,radial));
       col=mix(col,vec3(.481,.593,.582),smoothstep(.899,.994,radial));
       // A broad reflected sky and two small corneal highlights.
       float gleam=1.-smoothstep(.074,.161,length(uv-vec2(-.21*c,.213)));
       gleam+=.79*(1.-smoothstep(.04,.081,length(uv-vec2(.196*c,.388))));
       col+=vec3(.098,.175,.217)*smoothstep(-.05,.58,b)+gleam;
       metallic=.09;specular=1.56;
     }else{
       col=mix(vec3(.023,.051,.057),vec3(.361,.49,.461),smoothstep(.52,.937,a));
       metallic=.046;specular=.055;
     }
     float zenith=.5+.5*dot(up,n);
     vec3 shade=mix(vec3(.53,.648,.704),vec3(.82,.921,.97),zenith);
     shade+=vec3(.242,.212,.158)*nl+vec3(.08,.113,.14)*nf;
     vec3 reflection=vec3(.807,.933,1.)*(.128*broad+.143*sky+.271*fres);
     reflection+=vec3(1.,.945,.852)*(.58*pin+.056*pow(sky,7.));
     float window=dot(refl,up)+.057*sin(23.*x+1.7*sin(31.*y));
     float ribbon=1.-smoothstep(.013,.119,abs(window-.626));
     reflection+=vec3(.12,.183,.215)*ribbon;
     col=col*shade+reflection*.76*metallic+.37*specular*pin;
   #endif
   gl_FragColor=vec4(linearLight(col),alpha);
   #include <colorspace_fragment>
 }`;
 function attach(b,membrane){
   const material=new T.ShaderMaterial({
     uniforms,vertexShader,fragmentShader,
     defines:membrane?{FIN:1}:{},
     extensions:{derivatives:true},side:T.DoubleSide,
     transparent:membrane,depthWrite:!membrane
   });
   material.forceSinglePass=true;
   const m=new T.Mesh(b.compile(),material);
   m.name=membrane?'Fin rays':'Sea bass';
   rig.add(m);
 }
 attach(fish,false);attach(fins,true);

 // Integrate both halves from the centre. The head makes a small steering
 // motion, the peduncle has the largest stroke, and the fan lags behind.
 function swim(phase=0,effort=0,roll=0){
   const e=clamp(effort),bone=uniforms.bone.value;
   rig.rotation.x=roll;
   for(let i=0;i<=16;i++){
     const x=i/16-.5,tail=.5-x;
     const amplitude=(.161+e*.578)*(.146+.956*tail*tail);
     const yaw=amplitude*sin(phase+5.39*x)+(.018+.054*e)*sin(phase-1.2);
     bone[i].set(0,0,cos(yaw),sin(yaw));
   }
   for(let step=-1;step<=1;step+=2){
     for(let i=8+step;i>=0&&i<=16;i+=step){
       const a=bone[i-step],b=bone[i],x=a.z+b.z,z=a.w+b.w;
       const ds=step/(16*Math.hypot(x,z));
       b.x=a.x+ds*x;b.y=a.y+ds*z;
     }
   }
   const beat=phase+.22*sin(phase+.73)+gene;
   uniforms.motion.value.set((.51+.46*sin(beat))*(.58+.42*e),
     .5+.5*sin(beat-.94),sin(phase-2.33)*(.38+.62*e),e);
 }
 swim();
 return {group,swim};
}
