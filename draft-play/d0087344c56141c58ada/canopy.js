'use strict';
/*
 * Manual folding umbrella. Metres, apex at the origin. Each triangular gore
 * has its own tangent frame; hems and seams meet at the eight ferrules.
 */
function rainCanopy(T){
 const group=new T.Group(),V=T.Vector3,PI=Math.PI,oct=PI/4;
 group.name='Eight-panel rain canopy';
 const {sin,cos,hypot,atan2}=Math,clamp=x=>Math.min(1,Math.max(0,x));
 const axis=new V(0,1,0),circ=(a,r,y)=>new V(cos(a)*r,y,sin(a)*r);
 let spread=1,runner=.11;
 function rib(u){
   const r=.5*u,d=.19*u*(.145+.455*u+.4*u*u*u),angle=.04+spread*(atan2(.5,.19*(.145+.455*u+.4*u*u*u))-.04);
   const length=hypot(r,d);
   return [length*sin(angle)+.010*(1-spread)*(1-Math.exp(-u*18)), -length*cos(angle)]
 }
 const seam=(k,u,low=0)=>{let [r,y]=rib(u);return circ(k*oct,r,y-low)};
 // A straight chord across the open edge and a slightly hollow seam-to-seam
 // catenary. The loose cloth pleats to either side of a rib when closing.
 const cr=Array.from({length:9},(_,i)=>cos(i*oct)),sr=Array.from({length:9},(_,i)=>sin(i*oct));
 function surface(out,k,u,w){
   const [r,y]=rib(u),mid=sin(PI*w),wave=sin(PI*2*w);
   const edge=u**6,loose=(1-spread)**2;
   const bulge=(.007*sin(u*PI)-.004*edge)*mid*spread+
       (.018*wave*wave+.003*sin(11*u+2*k)*mid)*loose*Math.min(u*8,1);
   const pull=spread*mid*(.020*edge-.009*u-.004*sin(u*PI));
   const x=cr[k]+w*(cr[k+1]-cr[k]),z=sr[k]+w*(sr[k+1]-sr[k]);
   return out.set(x*(r+bulge),y+pull,z*(r+bulge))
 }
 const mesh=(geo,material,name)=>{
   const o=new T.Mesh(geo,material);o.name=name;group.add(o);return o
 };
 const attr=(geo,name,values,n)=>{const a=new T.Float32BufferAttribute(values,n);geo.setAttribute(name,a);return a};
 const cloth=new T.BufferGeometry(),steps=21,slices=16,tex=[],indices=[];
 for(let k=0;k<8;k++){
   for(let i=0;i<=steps;i++)for(let j=0;j<=slices;j++){
     let n=tex.length/2;tex.push(i/steps,k+j/slices);
     if(i<steps&&j<slices)indices.push(n,n+1,n+slices+1,n+1,n+slices+2,n+slices+1)
   }
 }
 attr(cloth,'uv',tex,2);cloth.setIndex(indices);
 const pos=attr(cloth,'position',new Float32Array(tex.length*1.5),3);
 const water={value:1};
 // Calibrated analytic reflections of an overcast alley, a cool softbox and
 // amber windows. The surrounding light follows the world as the fabric rolls.
 const reflectEnv=`
 vec3 sky(vec3 r){
   float y=smoothstep(-.4,.84,r.y);
   vec3 a=mix(vec3(.025,.034,.049),vec3(.32,.51,.74),y);
   float topLight=max(0.,dot(r,normalize(vec3(-.5,.77,-.5))));
   float edgeLight=max(0.,dot(r,normalize(vec3(.75,.18,-.69))));
   a+=vec3(.76,.89,1.)*pow(topLight,16.);
   a+=vec3(1.,.47,.20)*pow(edgeLight,11.);
   a+=vec3(.66,.29,.073)*smoothstep(.77,.91,r.x)*smoothstep(-.2,.1,r.y);
   return a;
 }
 `;
 const commonVS=`
 varying vec3 wN,wP;
 varying vec2 panel;
 void main(){
   panel=uv;
   wP=(modelMatrix*vec4(position,1.)).xyz;
   wN=normalize(mat3(modelMatrix)*normal);
   gl_Position=projectionMatrix*viewMatrix*vec4(wP,1.);
 }`;
 const clothM=new T.ShaderMaterial({
   side:T.DoubleSide,uniforms:{rain:water},extensions:{derivatives:true},
   vertexShader:commonVS,
   fragmentShader:`
    varying vec3 wN,wP;
    varying vec2 panel;
    uniform float rain;
    `+reflectEnv+`
    float lobe(float x,float width,float aa){return 1.-smoothstep(width-aa,width+aa,abs(x));}
    vec3 hash(vec2 p){
      vec3 v=fract(vec3(p.xyx)*vec3(.113,.0973,.123));
      v+=dot(v,v.yzx+25.21);return fract((v.xxy+v.yzz)*v.zyx);
    }
    void main(){
      vec3 V=normalize(cameraPosition-wP);
      if(isOrthographic)V=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);
      vec3 n=normalize(wN);
      if(!gl_FrontFacing)n=-n;
      float u=panel.x,q=fract(panel.y),h=min(q,1.-q)*u;
      vec2 pix=fwidth(panel);float aa=max(.0002,.43*(u*pix.y+pix.x*.13));
      float seam=lobe(h,.006,aa);
      float selvedge=lobe(1.-u,.016,max(.0002,pix.x*.52));
      float stitch=lobe(h-.009,.00115,aa)*(1.-.38*sin(u*441.));
      float tension=sin(q*3.141593);
      float eddy=sin(q*81.+u*9.)*.14+sin(q*28.+u*5.)*.62+sin(q*15.-u*9.)*.42;
      vec3 t=vec3(n.z,0.,-n.x);
      n=normalize(n+t*(.022+.036*pow(u,3.))*eddy);
      float rim=pow(clamp(1.-dot(n,V),0.,1.),3.);
      float nl=max(0.,dot(n,normalize(vec3(-.67,.85,.30))));
      vec3 r=reflect(-V,n);
      vec3 env=sky(r);
      vec3 base=vec3(.005,.009,.017)+vec3(.012,.019,.029)*nl;
      base+=env*(.032+.105*rim+.025*rain);
      base*=.67+.37*tension+.09*eddy;
      base+=vec3(.37,.166,.048)*pow(max(0.,dot(n,normalize(vec3(.68,.72,.28)))),24.)*(.32+.68*tension);
      base+=vec3(.096,.104,.19)*pow(max(0.,dot(n,normalize(vec3(-.46,.87,.22)))),44.);
      base+=rim*vec3(.032,.055,.085);
      base*=1.-.37*selvedge-.29*seam;
      base+=vec3(.043,.059,.079)*(stitch+.43*seam+.46*lobe(u-.982,.002,pix.x*.57));
      float grain=hash(floor(gl_FragCoord.xy)).x;
      base*=.92+.16*grain;
      if(!gl_FrontFacing)base=base*.49+vec3(.0015,.003,.005);
      // A film of tiny pinhead droplets, fixed to the panel. Larger beads
      // run down the gores as separate 3D caps.
      vec2 grid=vec2(panel.x*45.,panel.y*23.);
      vec3 seed=hash(floor(grid));
      vec2 f=fract(grid)-.25-seed.xy*.50;
      float d=length(f*vec2(1.,max(.36,u*1.58)));
      float dp=max(.012,.51*fwidth(d));
      float many=smoothstep(.37,.97,u)*rain*step(.59,seed.z);
      float spot=1.-smoothstep(.091-dp,.091+dp,d);
      vec2 p=f-vec2(-.046,.011);
      float glint=1.-smoothstep(.036-dp,.036+dp,length(p));
      if(gl_FrontFacing)base+=many*(spot*.043+glint*.31)*vec3(.58,.83,1.);
      gl_FragColor=vec4(base,1.);
      #include <colorspace_fragment>
    }`
 });
 mesh(cloth,clothM,'Water-repellent black twill');
 function tension(){
   const v=new V();let idx=0;
   for(let k=0;k<8;k++)for(let i=0;i<=steps;i++)for(let j=0;j<=slices;j++){
     surface(v,k,.002+.998*(i/steps),j/slices);pos.setXYZ(idx++,v.x,v.y,v.z)
   }
   pos.needsUpdate=true;cloth.computeVertexNormals();cloth.computeBoundingSphere()
 }
 // Pack each set of tubes into one draw. An open umbrella is static apart
 // from the wrist cord and drops, so its frame only updates when opened.
 const hard=new T.MeshPhongMaterial({vertexColors:true,shininess:57,specular:0x777d88,side:T.DoubleSide});
 function bundle(name){
   const geo=new T.BufferGeometry(),obj=mesh(geo,hard,name);obj.frustumCulled=false;
   const p=[],norm=[],rgb=[],idx=[];
   function line(A,B,ra,rb,col,N=7){
     const start=p.length/3,d=B.clone().sub(A),L=d.length();
     d.normalize();
     const i=new V().crossVectors(d,Math.abs(d.y)<.915?axis:new V(0,0,1)).normalize();
     const j=new V().crossVectors(d,i),c=new T.Color(col);
     for(let k=0;k<N;k++){
       let t=k*2*PI/N,v=i.clone().multiplyScalar(cos(t)).addScaledVector(j,sin(t));
       const n=v.clone().addScaledVector(d,(ra-rb)/Math.max(.00001,L)).normalize();
       p.push(A.x+ra*v.x,A.y+ra*v.y,A.z+ra*v.z,B.x+rb*v.x,B.y+rb*v.y,B.z+rb*v.z);
       norm.push(n.x,n.y,n.z,n.x,n.y,n.z);
       rgb.push(c.r,c.g,c.b,c.r,c.g,c.b);
       let a=start+2*k,b=start+2*((k+1)%N);
       idx.push(a,b,a+1,b,b+1,a+1)
     }
   }
   function rod(a,b,r,c,N){line(a,b,r,r,c,N)}
   function finish(){
     if(geo.index){
       geo.attributes.position.array.set(p);geo.attributes.normal.array.set(norm);
       geo.attributes.position.needsUpdate=geo.attributes.normal.needsUpdate=true
     }else{
       attr(geo,'position',p,3);attr(geo,'normal',norm,3);attr(geo,'color',rgb,3);geo.setIndex(idx)
     }
     p.length=norm.length=rgb.length=idx.length=0
   }
   return {obj,rod,line,finish}
 }
 const shaft=bundle('Hand grip · telescoping mast');
 const center=y=>new V(0,y,0),ink=0x0b0e14,rubber=0x171d23,edge=0x555962;
 function lathe(points,N=16){
   for(let i=1;i<points.length;i++){
     let [a,r,c]=points[i-1],[b,s]=points[i];shaft.line(center(a),center(b),r,s,c,N)
   }
 }
 lathe([[.018,0,ink],[.018,.006,edge],[.016,.009,rubber],[.007,.009,ink],[.005,.016,ink],[.001,.017,rubber],[-.003,.024,ink],[-.005,.026,ink],[-.007,0,ink]],20);
 lathe([[0,.009,rubber],[-.019,.017,ink],[-.032,.016,edge],[-.033,.0069,rubber],[-.22,.0069,edge],[-.225,.007,ink],[-.226,.0058,rubber],[-.387,.0058,edge],[-.389,.0062,ink],[-.391,.0053,ink],[-.551,.0053,ink]],12);
 lathe([[-.526,.0058,edge],[-.528,.013,rubber],[-.534,.0172,ink],[-.539,.0172,edge],[-.541,.0173,rubber],[-.546,.0186,rubber],[-.575,.018,ink],[-.588,.017,rubber],[-.609,.018,ink],[-.615,.018,edge],[-.617,.018,ink],[-.624,.017,rubber],[-.628,.013,ink],[-.63,0,ink]],24);
 shaft.finish();
 const wrist=bundle('Woven wrist loop');
 let prev=new V(0,-.622,0);
 for(let i=1;i<=24;i++){
   let a=i*PI/12,x=.020*sin(a)*(1-.54*cos(a)),q=new V(x,-.624-.034*(1-cos(a)),.01*sin(2*a));
   wrist.rod(prev,q,.0026,0x232534,5);prev=q
 }
 wrist.finish();wrist.obj.position.y=-.621;
 wrist.obj.geometry.translate(0,.621,0);
 const frame=bundle('Runner · stretchers · eight flexible ribs');
 function hinges(){
   // The principal stretcher has a fixed length of 182 mm. Solve for
   // the sliding collar instead of interpolating it in screen space.
   const [hingeR,hingeY]=rib(.37);
   runner=.006-hingeY+Math.sqrt(.182*.182-(hingeR-.014)**2);
   const at=center(-runner);
   frame.line(center(-runner+.013),at,.014,.020,ink,14);
   frame.line(at,center(-runner-.022),.020,.011,rubber,14);
   frame.rod(center(-runner-.022),center(-runner-.043),.011,0x242832,14);
   frame.rod(center(-runner-.043),center(-runner-.046),.0118,edge,14);
   for(let k=0;k<8;k++){
     const a=k*oct;
     for(let j=0;j<10;j++)frame.rod(seam(k,j/10,.0032),seam(k,(j+1)/10,.0032),j<4?.0031:.00225,0xef212b,6);
     for(let u of [.37,.69])frame.rod(seam(k,u-.016,.004),seam(k,u+.016,.004),.0045,edge,7);
     frame.rod(circ(a,.014,-runner),seam(k,.37,.006),.00262,0xff282e,6);
     frame.rod(circ(a,.013,-runner-.018),seam(k,.36,.010),.00153,0xc80915,5);
     const hinge=seam(k,.37,.004).lerp(circ(a,.014,-runner),.27);
     frame.rod(hinge,seam(k,.685,.005),.00165,0xf11f2a,6);
     frame.rod(seam(k,.987,.002),seam(k,1.013,.002),.00485,rubber,9);
     frame.line(seam(k,1.013,.002),seam(k,1.019,.002),.00485,.001,edge,9)
   }
   frame.finish()
 }
 // Beads of water sit partly inside the cloth. Cheap ellipsoids give
 // reflections that move around the curved canvas as the umbrella tilts.
 const waterM=new T.ShaderMaterial({
   vertexShader:`
    varying vec3 N,P;
    varying float sideY;
    void main(){
      vec4 world=modelMatrix*instanceMatrix*vec4(position,1.);
      sideY=position.y;
      P=world.xyz;
      mat3 m=mat3(instanceMatrix);
      vec3 n=normal / max(vec3(.0000000001),vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
      N=normalize(mat3(modelMatrix)*m*n);
      gl_Position=projectionMatrix*viewMatrix*world;
    }`,
   fragmentShader:`
    varying vec3 N,P;
    varying float sideY;
    `+reflectEnv+`
    void main(){
      if(sideY<-.18)discard;
      vec3 v=normalize(cameraPosition-P),n=normalize(N);
      if(isOrthographic)v=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);
      vec3 r=reflect(-v,n);
      float co=clamp(dot(n,v),0.,1.);
      float thickness=1.-co;
      vec3 reflected=sky(r);
      vec3 body=vec3(.011,.031,.055);
      body+=vec3(.14,.22,.28)*smoothstep(.45,.88,-r.y);
      body+=reflected*(.52+.32*pow(thickness,2.));
      body+=vec3(.57,.88,1.)*smoothstep(.87,.96,dot(r,normalize(vec3(-.35,.91,.32))));
      body+=vec3(.29,.48,.64)*pow(thickness,5.);
      gl_FragColor=vec4(body,1.);
      #include <colorspace_fragment>
    }`
 });
 const count=288;
 const drops=new T.InstancedMesh(new T.SphereGeometry(1,7,5),waterM,count*3);
 drops.name='Beading and run-off';drops.frustumCulled=false;
 drops.instanceMatrix.setUsage(T.DynamicDrawUsage);group.add(drops);
 const seed=i=>{const x=sin(324.7*i+11)*43758.54;return x-Math.floor(x)};
 const beads=Array.from({length:count},(_,i)=>{
    const a=i*8,g=seed(a+2);
    return {
      k:i%8,w:.05+.9*seed(a+1),u:.05+.80*seed(a+4),
      r:.00255+.0053*g*g,phase:seed(a+3),
      rate:.36+.68*seed(a+5),start:seed(a+6),wobble:seed(a+7)*8
    }
 });
 const mat=new T.Matrix4(),aX=new V(),aY=new V(),aZ=new V(),contact=new V(),scale=new V();
 function runoff(t,rain,tilt){
   let allocated=0;
   const wet=rain*clamp((spread-.08)*2);
   drops.visible=wet>.01;
   if(!drops.visible)return;
   function place(k,u,q,r,speed){
     surface(contact,k,u,q);
     surface(aX,k,u,q+.002).sub(contact);
     surface(aZ,k,u+.002,q).sub(contact).normalize();
     aY.crossVectors(aX,aZ).normalize();
     aX.crossVectors(aY,aZ).normalize();
     mat.makeBasis(aX,aY,aZ).scale(scale.set(r,r*.75,r*(1+speed)));
     mat.setPosition(contact.addScaledVector(aY,r*.14));
     drops.setMatrixAt(allocated++,mat)
   }
   for(const b of beads){
     if(b.start>Math.min(1,wet*1.21))continue;
     const n=b.phase+t*b.rate,age=n-Math.floor(n);
     const f=Math.max(0,(age-.52)/.48),swim=f*f;
     const u=b.u+(1.015-b.u)*swim;
     if(u>1.003)continue;
     const q=clamp(b.w+swim*(.019*sin(b.wobble+u*27)+.4*tilt*sin(oct*(b.k+b.w))));
     const r=b.r*Math.min(1,age*3.9)*(.86+.3*f);
     if(r<.00042)continue;
     place(b.k,u,q,r,f*.87);
     if(f>.34&&b.r>.0038){
       const tiny=r*.53;
       place(b.k,u-.049*f,q,tiny,1.06*f);
       if(f>.67)place(b.k,u-.075*f,q,tiny*.64,1.1)
     }
   }
   drops.count=allocated;drops.instanceMatrix.needsUpdate=true
 }
 let old=-1;
 function shape(open=1,t=0,rain=1,tilt=0){
    spread=clamp(open);water.value=clamp(rain);
    if(old!==spread){tension();hinges();old=spread}
    wrist.obj.rotation.z=-tilt+.068*sin(t*3.5);
    runoff(t,water.value,tilt)
 }
 shape();
 return {group,shape}
}
