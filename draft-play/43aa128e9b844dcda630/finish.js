'use strict';
// The same plate coordinates drive slow liquid flow, the food shaders and
// contact with the garnish. There is no transparent sheet across a drop-off.
function makeFinish(T,M,food,ceramic,meatArt){
 const {max,min,hypot,sin,cos,PI,abs,round,floor,sqrt,exp}=Math;
 const N=384,L=N+1,R=N/2,S=L*L;
 const field=new Float32Array(S),owner=new Uint8Array(S),liquid=new Float32Array(S);
 const pending=new Float32Array(S),active=new Uint32Array(S),queued=new Uint8Array(S);
 const pixels=new Uint8Array(S*4),pile=new Float32Array(S);
 const tex=new T.DataTexture(pixels,L,L,T.RGBAFormat);
 tex.minFilter=tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
 const uniforms={film:{value:tex},serving:{value:false},toPlate:{value:new T.Matrix4()},gridSize:{value:L}};
 const vertex=`
    uniform mat4 toPlate;
    uniform bool serving;
    uniform sampler2D film;
    uniform float gridSize;
    varying vec3 dishPoint;
    vec3 onDish(vec3 original){
      dishPoint=(toPlate*modelMatrix*vec4(original,1.)).xyz;
      return dishPoint;
    }
    `;
 // A raised meniscus and two softbox reflections. This is evaluated in the
 // actual opaque surface material so a nearer ring or seed always wins depth.
 const fragment=`
    uniform bool serving;
    uniform sampler2D film;
    uniform float gridSize;
    uniform mat4 toPlate;
    varying vec3 dishPoint;
    float scatterHash(vec2 p){
       vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
       q+=dot(q,q.yzx+33.33);
       return fract((q.x+q.y)*q.z);
    }
    vec3 finishDish(vec3 col,vec3 baseN,bool onBeef){
      if(!serving)return col;
      vec2 uv=.5+.5*dishPoint.xz*(1.-1./gridSize);
      vec4 s=texture2D(film,uv);
      // b = visible support height, a = low ambient shadow beneath beef.
      float below=s.b*1.25-dishPoint.y;
      vec3 up=mat3(viewMatrix)*vec3(0.,1.,0.);
      float facing=dot(up,baseN);
      float side=1.-smoothstep(.18,.70,facing);
      float ao=1.-s.g*.72*(1.-smoothstep(.02,.065,below));
      if(!onBeef)ao*=1.-.52*s.a;
      else ao*=1.-.42*smoothstep(.079,.152,below);
      if(s.r<.003)return col*ao;
      vec2 p=dishPoint.xz;
      float variation=.5+.28*sin(113.*p.x+67.*p.y)+.22*sin(79.*p.x-132.*p.y);
      float stick=onBeef?1.-smoothstep(.025,.052+side*(.067+.145*variation)*smoothstep(.04,.41,s.r),below):1.;
      float m=stick*s.r;
      float coverage=smoothstep(.011,.077,m);
      if(coverage<.001)return col*ao;
      vec2 a=vec2(1.35/gridSize,0.);
      float dx=texture2D(film,uv+a).r-texture2D(film,uv-a).r;
      float dz=texture2D(film,uv+a.yx).r-texture2D(film,uv-a.yx).r;
      vec3 grad=vec3(dx,0.,dz)*1.93;
      // Columns of the inverse plate rotation are the rows of the forward rotation.
      grad=mat3(viewMatrix)*(grad*mat3(toPlate));
      vec3 n=normalize(baseN-(grad-baseN*dot(baseN,grad)));
      vec3 refl=reflect(vec3(0.,0.,-1.),n);
      vec2 specCell=p*vec2(52.,61.);
      vec2 cell=floor(specCell);
      float k=scatterHash(cell);
      float seedDist=length(fract(specCell)-(.23+.54*vec2(fract(91.*k),fract(19.*k))));
      float fleck=(1.-smoothstep(.072,.18,seedDist))*smoothstep(.68,.86,k);
      float richness=m*(1.0+.092*variation);
      // A thin amber fringe transmits the grill marks. Pools absorb green
      // and blue faster than red and reach deep soy-brown at the centre.
      vec3 trans=exp(-richness*vec3(3.12,7.67,13.2));
      vec3 tint=mix(vec3(.437,.105,.016),vec3(.124,.017,.004),smoothstep(.05,.95,richness));
      vec3 caramel=col*trans+tint*(1.-trans)*(.60+.29*n.z+.16*variation);
      caramel+=vec3(.087,.031,.002)*exp(-9.*abs(m-.21));
      caramel+=fleck*(k>.93?vec3(.42,.22,.048):vec3(-.145,-.058,-.015));
      float key=max(0.,dot(refl,normalize(vec3(-.44,.69,.81))));
      float back=max(0.,dot(refl,normalize(vec3(.34,.78,-.27))));
      float fill=max(0.,dot(refl,normalize(vec3(.6,-.51,.5))));
      float strip=exp(-abs(refl.y-.73+.09*refl.x)*48.)*smoothstep(-.45,.45,refl.z);
      float light=.165*pow(key,14.)+.87*pow(key,132.)+.62*pow(back,65.)+.47*pow(fill,88.)+.16*strip;
      float fresnel=pow(1.-clamp(n.z,0.,1.),3.);
      caramel+=vec3(1.,.897,.714)*(light+.125*fresnel+.054*max(0.,refl.y));
      return mix(col,caramel,coverage)*ao;
    }
    `;
 const displace=`
       vec3 local=onDish(position);
       if(serving){
         vec4 s=texture2D(film,.5+.5*local.xz*(1.-1./gridSize));
         float w=s.r*(1.-smoothstep(.015,.055,s.b*1.25-local.y));
         v.xyz+=normalMatrix*normal*w*.020;
       }
    `;
 // Apply the same optical model to the ceramic itself including its curved lip.
 ceramic.material=ceramic.material.clone();
 ceramic.material.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,uniforms);
   shader.vertexShader=vertex+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n onDish(position);');
   shader.fragmentShader=fragment+shader.fragmentShader.replace('#include <dithering_fragment>',
     'if(dishPoint.y>=-.0001)gl_FragColor.rgb=finishDish(gl_FragColor.rgb,normal,false);')
 };
 let baked=false,dirty=false,count=0,until=0,tick=0;
 const keyAt=(x,z)=>round((1+z)*R)*L+round((1+x)*R);
 const offsets=[1,-1,L,-L];
 const dishY=(d)=>d<.815?0:d<.879?.1875*(d-.815):.012+.7794*(d-.879);
 function bakeSurface(list){
   owner.fill(0);
   for(let j=0;j<L;j++)for(let i=0;i<L;i++)field[j*L+i]=dishY(hypot(i-R,j-R)/R);
   const r=(L-1)*.5;
   const cushion=new Float32Array(S);
   for(const b of list.filter(b=>b.active).sort((a,b)=>a.layer-b.layer)){
     // An overhanging edge settles onto the plate, instead of the whole
     // slice floating at the height of the cut under just one of its corners.
     // A two-pass distance transform limits the local bending slope.
     const over=list.some(o=>o.active&&o.layer<b.layer&&hypot(b.x-o.x,b.z-o.z)<.64);
     if(over){
       cushion.set(field);
       const run=.83/R,diagonal=1.414*run;
       for(const sign of [1,-1]){
         for(let j=sign===1?1:N-1;j>0&&j<N;j+=sign){
           for(let i=sign===1?1:N-1;i>0&&i<N;i+=sign){
             const k=j*L+i,back=k-L*sign;
             cushion[k]=max(cushion[k],cushion[k-sign]-run,cushion[back]-run,
               cushion[back-1]-diagonal,cushion[back+1]-diagonal)
           }
         }
       }
     }
     const obj=meatArt[b.id],geo=obj.cut.geometry,pts=geo.attributes.position;
     const sign=b.face?-1:1,h=b.y+obj.update(b,0,0,0);
     const tx=cos(b.a),tz=sin(b.a),vertices=[];
     for(let i=0;i<pts.count;i++){
       const x=pts.getX(i),z=pts.getZ(i)*sign;
       const X=r*(1+b.x+x*tx-z*tz),Z=r*(1+b.z+x*tz+z*tx);
       if(over){
         // Corners of a barely seared cut may extend beyond the rim.
         const n=M.clamp(round(Z),3,N-3)*L+M.clamp(round(X),3,N-3);
         const shelf=(cushion[n]*2+cushion[n-L*3]+cushion[n+L*3]+cushion[n-3]+cushion[n+3])/6;
         pts.setY(i,pts.getY(i)+(max(0,shelf-.002)-b.y)*sign)
       }
       vertices.push({x:X,z:Z,y:h+pts.getY(i)*sign})
     }
     if(over){pts.needsUpdate=true;geo.computeVertexNormals()}
     const ids=geo.index.array;
     for(let i=0;i<ids.length;i+=3){
       const a=vertices[ids[i]],d=vertices[ids[i+1]],c=vertices[ids[i+2]];
       const ux=d.x-a.x,uz=d.z-a.z,vx=c.x-a.x,vz=c.z-a.z,det=ux*vz-vx*uz;
       if(det>=-1e-7)continue;
       const left=max(0,Math.ceil(min(a.x,d.x,c.x))),right=min(L-1,max(a.x,d.x,c.x));
       const top=max(0,Math.ceil(min(a.z,d.z,c.z))),bot=min(L-1,max(a.z,d.z,c.z));
       for(let j=top;j<=bot;j++)for(let k=left;k<=right;k++){
         const u=((k-a.x)*vz-(j-a.z)*vx)/det,v=(ux*(j-a.z)-uz*(k-a.x))/det;
         if(u<0||v<0||u+v>1)continue;
         const n=j*L+k;const y=a.y+(d.y-a.y)*u+(c.y-a.y)*v;
         if(y>field[n]){field[n]=y;owner[n]=b.id+1}
       }
     }
   }
   // Soft contact shadow on the plate from the actual footprint.
   for(let n=0;n<S;n++){
     pixels[n*4+2]=min(255,round(field[n]*204));
     if(!owner[n])continue;
     pixels[n*4+3]=247;
     if(owner[n-1]&&owner[n+1]&&owner[n+L]&&owner[n-L])continue;
     for(let z=-9;z<=9;z++)for(let x=-9;x<=9;x++){
       const k=n+x+z*L,weight=242*exp(-.036*(z*z+x*x));
       if(!owner[k])pixels[k*4+3]=max(pixels[k*4+3],weight)
     }
   }
   baked=true;dirty=true
 }
 function mark(list,p,type){
   const k=keyAt(p.x,p.z),id=owner[k];
   if(id)list[id-1][type]++;
   return k
 }
 function activate(k){
   if(!queued[k]){queued[k]=1;active[count++]=k}
 }
 function deposit(x,z,radius,amount){
   const a=R*(x+1),b=R*(z+1),r=R*radius;
   for(let j=Math.ceil(b-r);j<=b+r;j++)for(let i=Math.ceil(a-r);i<=a+r;i++){
     const k=j*L+i,q=1-((i-a)**2+(j-b)**2)/(r*r);
     if(q<=0||!valid(k))continue;
     liquid[k]+=amount*q*q;
     activate(k)
   }
 }
 const valid=k=>k>L&&k<S-L&&(k%L-R)**2+(floor(k/L)-R)**2<(.956*R)**2;
 const film=k=>1-exp(-liquid[k]*1.12);
 function drip(list,p,now,first=false,dose=1){
   if(!baked)bakeSurface(list);
   const k=mark(list,p,'sauce');
   const r=(first?.040:.031)*(.988+.066*sin(19*p.x+26*p.z)+.047*cos(p.z*47-p.x*4));
   deposit(p.x,p.z,r,first?.95:.284*dose);
   // A small satellite drop on initial impact, not a bead for every event.
   if(first){
     const a=9*sin(8*p.x+5*p.z)+3;
     deposit(p.x+.049*cos(a),p.z+.049*sin(a),.0104,.43)
   }
   if(!tick||now>until)tick=now;
   until=now+740;dirty=true;
   return field[k]+.020*film(k)
 }
 // Fixed time steps. Retain an adhesive film on hills and move only excess
 // liquid. Use pairwise fluxes so an overlap feeds a pool instead of clipping.
 function spread(){
   const limit=count;
   for(let i=0;i<limit;i++){
     const k=active[i],v=liquid[k],residue=owner[k]?.153:.068;
     if(v<=residue)continue;
     const excess=v-residue;
     for(const step of offsets){
       const j=k+step;
       const slope=M.clamp((field[k]-field[j])*33,-.33,.36);
       const dh=v-liquid[j]+slope;
       if(dh<=.036||!valid(j))continue;
       const flow=min(excess*.176,(dh-.036)*.104)*min(1,excess*3.8);
       if(flow<.00006)continue;
       pending[k]-=flow;pending[j]+=flow;activate(j)
     }
   }
   for(let i=0;i<count;i++){
     const k=active[i];liquid[k]+=pending[k];pending[k]=0
   }
   dirty=true
 }
 function sync(now,freeze){
   const target=freeze?until:min(now,until);
   while(tick+25<=target){spread();tick+=25}
   if(freeze)tick=until;
   if(dirty){
     for(let j=0;j<count;j++){
       const k=active[j];pixels[k*4]=round(255*film(k))
     }
     tex.needsUpdate=true;dirty=false
   }
 }
 // Hollow cut leaves. The exposed cross section is much lighter than the
 // green skin. Each ring has a slightly flattened seam and a bevel on both lips.
 function leaf(kind){
   const segments=18,pos=[],colors=[],indices=[],profile=[
     [1,-.72,.05],[1,.69,.11],[.95,1,.70],[.716,1,1],[.65,.75,.79],[.65,-.8,.36],[.72,-1,.7],[.945,-1,.23]
   ];
   const dark=new T.Color([0x22651a,0x5f981b,0xaaba4c][kind]);
   const light=new T.Color([0x93d64d,0xd2ec82,0xfff2b7][kind]);
   for(let i=0;i<segments;i++){
     const a=2*PI*i/segments,d=1+.073*cos(3*a+kind)-.079*sin(a*2+kind);
     const m=1+.19*cos(a*2+kind)+.08*sin(5*a);
     for(let j=0;j<profile.length;j++){
       const [r,y,u]=profile[j],seam=.16*max(0,cos(a*3+2*kind))**9;
       pos.push(r*d*cos(a),y*m+.223*sin(2*a+kind),r*d*sin(a));
       const tint=dark.clone().lerp(light,min(1,u+seam)).multiplyScalar(.91+.067*cos(i*3.5));
       colors.push(tint.r,tint.g,tint.b);
       const A=i*8+j,B=i*8+(j+1)%8,C=(A+8)%(segments*8),D=(B+8)%(segments*8);
       indices.push(A,B,C,B,D,C)
     }
   }
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
   g.setIndex(indices);g.computeVertexNormals();
   return g
 }
 const scallion=new T.MeshPhongMaterial({vertexColors:true,specular:0x434824,shininess:44,side:T.DoubleSide});
 const seedMat=new T.MeshPhongMaterial({color:0xffdc95,specular:0x422610,shininess:29});
 const sesame=new T.SphereGeometry(1,10,6),seedPos=sesame.attributes.position;
 for(let i=0;i<seedPos.count;i++){
   const z=seedPos.getZ(i);
   seedPos.setX(i,seedPos.getX(i)*(1-.35*z));seedPos.setY(i,seedPos.getY(i)*(1-.27*z))
 }
 sesame.computeVertexNormals();
 const dummy=new T.Object3D(),scatter=new Map(),falling=[];
 function batch(g,m){
   let count=0,size=128,o;
   function grow(){
     const b=new T.InstancedMesh(g,m,size);b.frustumCulled=false;b.count=count;
     if(o){b.instanceMatrix.array.set(o.instanceMatrix.array);food.remove(o);o.dispose()}
     food.add(b);o=b
   }
   grow();
   return {g,m,add(){if(count===size){size*=2;grow()}o.count=++count;return count-1},
    set(i){dummy.updateMatrix();o.setMatrixAt(i,dummy.matrix);o.instanceMatrix.needsUpdate=true},
    reset(){o.count=count=0}}
 }
 const rings=[0,1,2].map(i=>batch(leaf(i),scallion));rings.push(batch(sesame,seedMat));
 const up=new T.Vector3(0,1,0),v=new T.Vector3(),turn=new T.Quaternion();
 const support=k=>field[k]+(owner[k]?.020*film(k):0);
 const top=k=>max(support(k),pile[k]);
 function relief(x,z){return top(keyAt(x,z))}
 function orient(x,z,r,spin){
   const dx=(relief(x+r,z)-relief(x-r,z))/(2*r);
   const dz=(relief(x,z+r)-relief(x,z-r))/(2*r);
   const a=min(1,.67/max(.001,hypot(dx,dz)));
   const q=new T.Quaternion().setFromUnitVectors(up,v.set(-a*dx,1,-a*dz).normalize());
   return q.multiply(turn.setFromAxisAngle(up,spin))
 }
 // Test the full underside of the oriented ring against the damp surface and
 // previous garnishes. At a cliff, prefer a nearby broad patch on the same cut.
 function seat(o){
   const {x,z,batch,scale}=o,r=scale.z,points=batch.g.attributes.position;
   const centre=keyAt(x,z),id=owner[centre];
   let best=Infinity,winning;
   for(let j=0;j<12;j++){
     const d=j?sqrt(j)*r*.53:0;
     const X=x+cos(2.39996*j)*d,Z=z+sin(2.39996*j)*d;
     if(X*X+Z*Z>.937**2||owner[keyAt(X,Z)]!==id)continue;
     const q=orient(X,Z,r*.89,o.spin);
     let high=-Infinity,low=Infinity;
     for(let i=0;i<points.count;i+=o.type===3?2:4){
       v.fromBufferAttribute(points,i).multiply(scale).applyQuaternion(q);
       const h=relief(X+v.x,Z+v.z)-v.y;
       high=max(high,h);low=min(low,h)
     }
     const cost=(high-low)+d*.25;
     if(cost<best){best=cost;winning={x:X,z:Z,q}}
     if(cost<(o.type===3?.017:.031))break
   }
   Object.assign(o,winning);
   let h=0;
   for(let i=0;i<points.count;i++){
     v.fromBufferAttribute(points,i).multiply(scale).applyQuaternion(o.q);
     const k=keyAt(o.x+v.x,o.z+v.z);
     h=max(h,top(k)-v.y)
   }
   o.h=h+.0012;
   // Rasterize the contact band and a short soft shadow, in plate space.
   // Reserve it immediately, even if the next particle is still airborne.
   for(let i=0;i<points.count;i++){
     v.fromBufferAttribute(points,i).multiply(scale).applyQuaternion(o.q);
     const k=keyAt(o.x+v.x,o.z+v.z);
     for(const d of [0,-1,1,L,-L])pile[k+d]=max(pile[k+d],o.h+v.y);
   }
 }
 function shade(o){
   const {x,z,scale}=o,r=scale.z;
   const centre=keyAt(x+.003,z+.005),m=Math.ceil(r*1.7*R);
   for(let j=-m;j<=m;j++)for(let i=-m;i<=m;i++){
     const k=centre+i+j*L,dy=o.h-support(k);
     if(dy<-.005||dy>.065)continue;
     const d=hypot(i,j)/R/r;
     const alpha=(o.type===3?161*exp(-d*d*1.81):145*exp(-((d-.75)**2)*4)+45*exp(-d*d*2.2));
     pixels[k*4+1]=max(pixels[k*4+1],round(alpha*min(1,1.4-21*dy)))
   }
   dirty=true
 }
 function sprinkle(list,p,now){
   if(!baked)bakeSurface(list);
   if(tick<until)sync(now,true);
   for(let i=0;i<9;i++){
     const angle=Math.random()*2*PI,d=i?.162*sqrt(Math.random()):0;
     const q=M.circle(p.x+cos(angle)*d,p.z+sin(angle)*d,.91);
     const type=i%2?3:i===4&&Math.random()<.63?2:Math.random()<.55?0:1;
     const key=round(q.x*27)+round(q.z*27)*128+type*16384;
     let o=scatter.get(key);
     // Reuse a spot only after its two visible layers are filled. A repeat
     // lands at that same transform so it leaves no phantom collision or shadow.
     if(!o||o.layers<2){
       const seed=type===3,b=rings[type],size=.82+.29*Math.random();
       const scale=seed?new T.Vector3(.008,.0047,.0149):
         new T.Vector3(.020+.004*Math.random(),.006+.005*Math.random(),.024+.005*Math.random());
       o={x:q.x,z:q.z,spin:angle,type,batch:b,index:b.add(),scale:scale.multiplyScalar(size),layers:(o?.layers||0)+1};
       seat(o);scatter.set(key,o)
     }
     mark(list,o,'green');
     Object.assign(o,{from:p,when:now+i*9,lift:max(.39+field[keyAt(p.x,p.z)],o.h+.205)});
     if(!o.live){o.live=true;falling.push(o)}
   }
   return support(keyAt(p.x,p.z))
 }
 function rain(now){
   for(let i=falling.length-1;i>=0;i--){
     const o=falling[i],t=M.clamp((now-o.when)/315),s=1-t*t;
     const air=max(0,1-t*1.1);
     dummy.position.set(o.x+(o.from.x-o.x)*air,o.h+(o.lift-o.h)*s+.038*sin(PI*t),o.z+(o.from.z-o.z)*air);
     dummy.scale.copy(o.scale);
     dummy.quaternion.copy(o.q);dummy.rotateX((1-t)*4.76);dummy.rotateZ((1-t)*o.spin);
     o.batch.set(o.index);
     if(t===1){shade(o);o.live=false;falling.splice(i,1)}
   }
 }
 function frame(step,now,yaw,reduced,list){
   uniforms.serving.value=step>=3;
   if(step<3)return false;
   if(!baked)bakeSurface(list);
   uniforms.toPlate.value.makeRotationY(-yaw);
   rain(reduced||step===5?Infinity:now);
   if(dirty||tick<until)sync(now,reduced||step>=4);
   return falling.length>0||tick+25<=until
 }
 function reset(){
   baked=dirty=false;tick=until=count=0;
   liquid.fill(0);queued.fill(0);pile.fill(0);pixels.fill(0);tex.needsUpdate=true;
   scatter.clear();falling.length=0;for(const b of rings)b.reset()
 }
 // Resolve the orthographic finger ray against the foremost plated surface.
 function aimAt(list,p,pitch){
   if(!baked)bakeSurface(list);
   const slope=1/Math.tan(pitch);
   if(abs(p.x)>.965)return p;
   for(let y=1.24;y>=-.008;y-=.007){
     const z=p.z+(y-.085)*slope;
     if(abs(z)>.965)continue;
     const k=keyAt(p.x,z);
     if(y<=support(k))return {x:p.x,z}
   }
   return p
 }
 return {drip,sprinkle,reset,frame,rings,aimAt,vertex,fragment,uniforms,displace}
}
if(typeof module!=='undefined')module.exports=makeFinish;
