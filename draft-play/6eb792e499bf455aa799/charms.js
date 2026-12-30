'use strict';
/* Positions in each cut are in local radii. The nail bed is at z = 0. */
function salonCharms(T,jewels,zAt,M,lightAngle={value:0}){
 const A=M.aspect, TAU=2*Math.PI, cos=Math.cos, sin=Math.sin;
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const jewel=new T.ShaderMaterial({
   uniforms:{lightAngle},
   vertexShader:`
   attribute vec3 finish;
   varying vec3 N, cut, P;
   varying float phase;
   void main(){
     vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
     N=normalMatrix*(mat3(instanceMatrix)*normal);
     cut=finish;
     P=position;
     phase=dot(normalize(instanceMatrix[0].xyz),vec3(1.4,2.6,.8));
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,
   // Same warm key and cool kick as the lacquer stand. The strip lights
   // stay in camera space and travel over the pieces as the nail rotates.
   fragmentShader:`
   uniform float lightAngle;
   varying vec3 N, cut, P;
   varying float phase;
   vec3 spectrum(float t){
     return .5+.5*cos(vec3(0.,4.18879,2.0944)+t);
   }
   float strip(float x,float radius){
     return 1.-smoothstep(.42*radius,radius,abs(x));
   }
   void main(){
     vec3 n=normalize(N);
     vec3 r=reflect(vec3(0.,0.,-1.),n);
     float nz=clamp(n.z,0.,1.);
     float key=dot(n,normalize(vec3(-.47+lightAngle,.67,1.)));
     float kick=max(0.,dot(n,normalize(vec3(5.,-2.,2.))));
     float hot=pow(max(0.,dot(r,normalize(vec3(-.46+lightAngle,.71,.72)))),42.);
     r.x-=lightAngle*.86;
     float soft=strip(r.x+.31*r.y+.19,.29)*smoothstep(-.85,.23,r.y);
     float bar=strip(r.x-.16*r.y-.61,.136)*smoothstep(-.6,.32,r.z);
     float rim=pow(1.-nz,2.5);
     float id=cut.x,seed=cut.y,ao=cut.z;
     float flash=hot+.66*bar+.39*soft;
     float glint=dot(r,vec3(.82,.62,.32));
     vec3 col;
     if(id<.5 || (id>4.5 && id<5.5)){
       float window=.24+.43*smoothstep(-.45,.63,r.y+.24*r.x);
       window+=.24*smoothstep(.14,.23,r.z+.32*r.x);
       window-=.43*strip(r.y+.31*r.x+.42,.185);
       if(id>4.5) window+=.25*cos(glint*7.+seed*17.+phase);
       float f=clamp(window+.18*key+.15*rim,0.,1.);
       col=mix(vec3(.33,.097,.017),vec3(1.,.72,.23),f);
       col=mix(col,vec3(1.,.947,.69),smoothstep(.77,1.,f)*.83);
       col+=vec3(1.,.91,.74)*(flash+.18*rim);
     }else if(id<1.5){
       float edge=1.-nz;
       vec3 nacre=mix(vec3(.67,.49,.64),vec3(1.,.942,.87),smoothstep(-.56,.92,key+.32*nz));
       col=nacre+vec3(.12,.215,.27)*strip(nz-.24,.22)+.08*kick;
       col+=.074*spectrum(8.*edge+n.y*3.+phase*.36);
       col+=.39*hot+.17*soft+.14*bar+.07*rim;
       col+=.29*strip(r.y-.68,.24)*strip(r.x+.47,.17);
     }else if(id<3.5){
       float ray=glint*4.1+seed*19.+phase*.43;
       float fire=.5+.5*cos(ray+P.x*2.9+P.y*1.33);
       float glass=clamp(.19+.62*fire+.19*key+.24*kick+.08*rim,0.,1.);
       if(id<2.5){
         col=mix(vec3(.21,.19,.44),vec3(.83,.99,1.),glass);
         col+=spectrum(ray*.55)*(.15+.18*glass)+.31*smoothstep(.94,.99,fire);
         col+=vec3(.75,.88,1.)*flash;
       }else{
         col=mix(vec3(.41,.012,.135),vec3(1.,.16,.41),glass);
         col+=vec3(.24,.40,.42)*pow(fire,4.)+.09*rim;
         col+=vec3(1.,.86,.89)*(.71*flash+.04*kick);
       }
     }else if(id<4.5){
       float diffraction=phase*2.15+seed+dot(r,vec3(8.6,-5.8,4.1))+P.x*2.8+P.y*1.9;
       col=.31+.61*spectrum(diffraction)+.14*key+.34*flash;
       col+=.37*strip(sin(diffraction*1.19),.24);
     }else if(id<6.5){
       // Thin nacre layers follow each shard.
       float ripple=sin(6.*P.x+3.*P.y+phase);
       float vein=P.y*4.9+P.x*3.1+seed+phase+.35*ripple;
       vec3 hue=spectrum(vein+glint*6.2);
       col=vec3(.62,.65,.72)+.24*hue+.08*key+.14*flash;
       col+=.10*strip(sin(vein*4.5),.47)-.13*strip(sin(vein*2.),.17);
       col+=vec3(.09,.14,.13)*kick;
     }else if(id<7.5){
       float twinkle=.5+.5*sin(phase*3.7+seed*7.+glint*12.);
       col=mix(vec3(.68,.49,.61),vec3(1.,.95,.73),twinkle);
       col+=.23*spectrum(phase*3.+4.7*seed)+.47*flash+.84*pow(twinkle,7.);
     }else{
       float env=.16+.70*smoothstep(-.5,.59,r.y+.19*r.x);
       env+=.28*strip(r.y+.78,.23)-.43*strip(r.y-.16*r.x+.1,.13);
       col=mix(vec3(.18,.14,.27),vec3(.85,.90,.99),clamp(env,0.,1.));
       col+=vec3(.81,.93,1.)*(flash+.46*rim)+vec3(.18,.12,.11)*kick;
     }
     gl_FragColor=vec4(col*ao,1.);
   }`
 });

 // Interleaving different finishes in one buffer lets a bezel, prongs and
 // the stone share a draw call. Only the domes use interpolated normals.
 function makeCut(kind){
   const pos=[],nor=[],finish=[];
   const loop=(n,fn)=>Array.from({length:n},(_,i)=>fn(i*TAU/n,i));
   const v=(x,y,z,ao=1,n=null)=>({x,y,z,ao,n});
   const ring=(n,r,z,ao=1,offset=0)=>loop(n,t=>v(cos(t+offset)*r,sin(t+offset)*r,z,ao));
   function tri(a,b,c,m,seed=0){
     const x=b.x-a.x,y=b.y-a.y,z=b.z-a.z,X=c.x-a.x,Y=c.y-a.y,Z=c.z-a.z;
     const nx=y*Z-z*Y,ny=z*X-x*Z,nz=x*Y-y*X;
     const len=Math.hypot(nx,ny,nz);
     if(len<1e-8)return;
     const n=[nx/len,ny/len,nz/len];
     for(const p of [a,b,c]){
       pos.push(p.x,p.y,p.z);nor.push(...(p.n||n));finish.push(m,seed,p.ao);
     }
   }
   function strip(a,b,m,seed=0){
     for(let i=0;i<a.length;i++){
       const j=(i+1)%a.length,h=(.61*i+seed)%1;
       tri(a[i],a[j],b[j],m,h);tri(a[i],b[j],b[i],m,h);
     }
   }
   function cap(a,c,m,seed=0){
     a.forEach((p,i)=>tri(p,a[(i+1)%a.length],c,m,(.63*i+seed)%1));
   }
   function bezel(n,r,h,metal=0){
     const low=ring(n,r*.92,-.022,.31),edge=ring(n,r,h*.55,.7);
     const crown=ring(n,r*.966,h),inside=ring(n,r*.87,h*.93,.82);
     strip(low,edge,metal);strip(edge,crown,metal);strip(crown,inside,metal);
     cap(inside,v(0,0,.03,.4),metal);
     cap(low.slice().reverse(),v(0,0,-.022,.3),metal);
   }
   function dome(x,y,z,rx,rz,from,n,rows,m){
     let prev;
     for(let j=0;j<=rows;j++){
       const theta=from+(TAU/4-from)*j/rows,r=cos(theta),h=sin(theta);
       const layer=loop(n,t=>{
         const a=r*cos(t),b=r*sin(t);
         return v(x+rx*a,y+rx*b,z+rz*h,.56+.44*Math.min(1,3*j/rows),[a,b,h*rx/rz]);
       });
       if(prev)strip(prev,layer,m);prev=layer;
     }
   }
   if(kind===0){
     // A rib down every arm, with a raised rolled lip at the outline.
     function star(scale,z,ao=1,raise=0){
       return loop(10,(t,i)=>{
         const r=scale*(i%2?.49:1.09);
         return v(-sin(t)*r,cos(t)*r,z+(i%2?0:raise),ao);
       });
     }
     const a=star(.955,-.02,.35),b=star(1,.098,.73),c=star(.94,.18),d=star(.76,.18,.92,.052);
     strip(a,b,0);strip(b,c,0);strip(c,d,0);cap(d,v(0,0,.47),0);
     cap(a.slice().reverse(),v(0,0,-.02,.31),0);
   }else if(kind===1){
     bezel(24,.738,.154);
     dome(0,0,.406,.812,.825,-.455,24,10,1);
   }else if(kind===2){
     bezel(32,1.009,.22);
     const girdle=ring(16,.916,.207,.73),crown=ring(16,.76,.442,1,.072);
     const table=ring(8,.48,.578,1,.072);
     strip(girdle,crown,2,.2);
     for(let i=0;i<8;i++){
       const k=2*i,j=(i+1)%8;
       tri(crown[k],crown[k+1],table[i],2,.046*i);
       tri(crown[k+1],table[j],table[i],2,.7+.031*i);
       tri(crown[k+1],crown[(k+2)%16],table[j],2,.49+.047*i);
     }
     cap(table,v(0,0,.58),2,.37);
     for(let i=0;i<4;i++){
       const t=TAU*(i+.5)/4;
       dome(.913*cos(t),.913*sin(t),.169,.105,.19,-1.17,8,4,0);
     }
   }else if(kind===3){
     const heart=(s,z,ao=1)=>loop(28,t=>v(-s*sin(t)**3,
       s*(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t)+2)/16,z,ao));
     const a=heart(.947,-.02,.4),b=heart(1,.08,.8),c=heart(.958,.142);
     strip(a,b,0);strip(b,c,0);
     const d=heart(.882,.136,.72),e=heart(.70,.332),f=heart(.477,.411);
     strip(c,d,0);strip(d,e,3,.16);strip(e,f,3,.38);cap(f,v(0,0,.433),3,.77);
     cap(a.slice().reverse(),v(0,0,-.02,.34),0);
   }else if(kind===4){
     const small=ring(6,1,.02,.67),face=ring(6,.89,.116);
     strip(small,face,8);cap(face,v(0,0,.148),4,.22);
   }else if(kind===5){
     // Torn foil edges, crinkled independently of the placement angle.
     const outline=loop(15,(t,i)=>{
       const r=.83+.155*sin(57.2*i)+.105*sin(3.1*t+.4);
       return v(r*cos(t),.78*r*sin(t),.055+.044*sin(15.2*i),.77);
     });
     const inside=outline.map((p,i)=>v(.52*p.x+.084,.44*p.y,.142+.086*cos(i*23.8)));
     strip(outline,inside,5);cap(inside,v(.107,-.04,.16),5,.51);
   }else if(kind===6){
     const points=[[.99,.02],[.35,.61],[-.77,.72],[-.95,.31],[-.67,-.53],[-.15,-.86],[.68,-.41]];
     const chips=(r,z,ao=1)=>points.map(([x,y],i)=>v(x*r,y*r,z+.035*sin(i*7.8),ao));
     const a=chips(1,.03,.58),b=chips(.9,.173);
     strip(a,b,6);cap(b,v(.17,-.03,.251),6,.18);
   }else if(kind===7){
     cap(ring(6,1,.006),v(0,0,.3),7,.7);
   }else{
     bezel(18,.984,.187,0);
     dome(0,0,.139,.911,.57,0,18,6,8);
   }
   const g=new T.BufferGeometry();
   for(const [name,data] of [['position',pos],['normal',nor],['finish',finish]])
     g.setAttribute(name,new T.Float32BufferAttribute(data,3));
   return g;
 }

 // Per-composition placements [x,y,radius,angle]. Every small chip gets its
 // own tangent frame, even along the curved sides of the nail.
 const layouts=Array.from({length:9},()=>[[0,0,1,0]]);
 layouts[4]=[[0,0,.38,.25],[-.61,.32,.25,.62],[.26,.61,.27,.15],[.59,.14,.21,.9],
   [.48,-.48,.29,.61],[-.14,-.68,.236,.18],[-.56,-.26,.178,.52],[-.27,.83,.125,.6],[.92,.4,.121,.27]];
 layouts[5]=[[-.26,.24,.56,.48],[.45,.42,.353,-.46],[.32,-.286,.449,.23],[-.355,-.53,.29,1.08],
   [-.787,-.27,.172,1.4],[.831,.06,.138,.84],[-.38,.803,.18,-.07],[.11,-.792,.139,.51]];
 layouts[6]=[[-.31,.21,.589,.69],[.454,.42,.43,-1.12],[.24,-.402,.494,-.46],
   [-.461,-.532,.29,.82],[.013,.814,.2,-.21],[.86,-.104,.178,.45]];
 layouts[7]=Array.from({length:34},(_,i)=>{
   const r=Math.sqrt(i/33),u=i*2.39996323;
   return [r*cos(u),.96*r*sin(u),i%11===0?.145:.055+.048*(.5+.5*cos(i*1.74)),u];
 });
 layouts[8]=[[0,.236,.677,0],[-.492,-.624,.322,.84],[.424,-.596,.245,-.26]];
 const pool=new Array(9),needs=new Uint32Array(9),previous=[];
 const work=new T.Matrix4();
 function fit(k,count){
   if(!count)return;
   let old=pool[k];
   if(old&&old.instanceMatrix.count>=count)return;
   const capacity=Math.max(8,2**Math.ceil(Math.log2(count)));
   const next=new T.InstancedMesh(old?old.geometry:makeCut(k),jewel,capacity);
   next.instanceMatrix.setUsage(T.DynamicDrawUsage);
   next.frustumCulled=false;next.matrixAutoUpdate=false;
   if(old){
     next.instanceMatrix.array.set(old.instanceMatrix.array);
     jewels.remove(old);old.dispose();
   }
   pool[k]=next;jewels.add(next);
 }

 // A small mesh draped over zAt avoids flat billboards that stick through
 // the silhouette in the final orbit. All contact shadows share one draw.
 const shadowMat=new T.ShaderMaterial({
   transparent:true,depthWrite:false,depthTest:true,
   vertexShader:`
     attribute float density;
     varying float a;
     void main(){
       a=density;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     }`,
   fragmentShader:`
     varying float a;
     void main(){gl_FragColor=vec4(.118,.024,.115,a);}`
 });
 const sides=20, stride=1+2*sides, indicesPerItem=9*sides;
 const strength=[.56,.61,.55,.52,.17,.19,.21,.075,.285];
 const contour=Array.from({length:9},(_,k)=>Array.from({length:sides},(_,i)=>{
   const t=i*TAU/sides;
   if(k===3)return [-(sin(t)**3),(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t)+2)/16];
   const r=k===0?.812+.233*cos(5*t):k===1?.86:1;
   return [-sin(t)*r,cos(t)*r];
 }));
 let shadow,capacity=0;
 function fitShadow(count){
   if(count<=capacity)return;
   capacity=Math.max(8,2**Math.ceil(Math.log2(count)));
   const g=new T.BufferGeometry(),idx=[];
   for(let n=0;n<capacity;n++){
     const start=stride*n;
     for(let i=0;i<sides;i++){
       const a=start+i+1,b=start+1+(i+1)%sides;
       idx.push(start,a,b,a,a+sides,b+sides,b+sides,b,a);
     }
   }
   g.setIndex(idx);
   for(const [name,width] of [['position',3],['density',1]]){
     const attr=new T.BufferAttribute(new Float32Array(capacity*stride*width),width);
     if(shadow)attr.array.set(shadow.geometry.attributes[name].array);
     g.setAttribute(name,attr.setUsage(T.DynamicDrawUsage));
   }
   if(shadow){shadow.geometry.dispose();shadow.geometry=g}
   else{
     shadow=new T.Mesh(g,shadowMat);shadow.frustumCulled=false;shadow.matrixAutoUpdate=false;
     jewels.add(shadow);
   }
 }
 function ground(i,x,y,opacity){
   y=clamp(y,-.999,.999);
   const max=.997*M.width(y);
   x=clamp(x,-max,max);
   const attrs=shadow.geometry.attributes;
   attrs.position.setXYZ(i,x,-y*A,zAt(x,y)+.00195);
   attrs.density.setX(i,opacity);
 }
 function shade(item,k,x,y,r,frame){
   const i=item*stride,opacity=strength[k];
   const e=frame.elements;
   const ax=x+r*.09,ay=y+r*.112/A;
   ground(i,ax,ay,opacity);
   for(let j=0;j<sides;j++){
     const [dx,dy]=contour[k][j];
     const X=e[0]*dx+e[4]*dy,Y=-(e[1]*dx+e[5]*dy)/A;
     ground(i+1+j,ax+.828*X,ay+.828*Y,.71*opacity);
     ground(i+1+j+sides,ax+1.318*X,ay+1.318*Y,0);
   }
 }

 // Minimal rotation from +Z to the measured normal (Rodrigues). Applying
 // spin in that tangent plane keeps all three columns equally scaled.
 function align(out,x,y,r,angle){
   const h=.002;
   let nx=(zAt(x-h,y)-zAt(x+h,y))/(2*h);
   let ny=(zAt(x,y+h/A)-zAt(x,y-h/A))/(2*h);
   const nz=1/Math.hypot(nx,ny,1);
   nx*=nz;ny*=nz;
   const f=1/(1+nz),xx=1-nx*nx*f,xy=-nx*ny*f,yy=1-ny*ny*f;
   const c=r*cos(angle),s=r*sin(angle),lift=Math.min(.0022,.046*r);
   out.set(xx*c+xy*s,xy*c-xx*s,r*nx,x+lift*nx,
           xy*c+yy*s,yy*c-xy*s,r*ny,-y*A+lift*ny,
           -nx*c-ny*s,nx*s-ny*c,r*nz,zAt(x,y)+lift*nz,
           0,0,0,1);
 }
 const chip=new T.Matrix4();
 return function buildStones(s){
   const stones=s.stones;
   // Keep stable instance slots while dragging and only rebuild changed pieces.
   needs.fill(0);
   for(const stone of stones)needs[stone.kind]+=layouts[stone.kind].length;
   fitShadow(stones.length);
   for(let k=0;k<9;k++){
     fit(k,needs[k]);
     if(pool[k]){pool[k].count=0;pool[k].visible=needs[k]>0}
   }
   let dirty=0;
   for(let i=0;i<stones.length;i++){
     const {kind:k,x,y,size=1,angle=0}=stones[i],group=pool[k];
     const at=group.count,parts=layouts[k],prior=previous[i];
     group.count+=parts.length;
     if(prior&&prior.k===k&&prior.at===at&&prior.x===x&&prior.y===y&&prior.size===size&&prior.angle===angle)continue;
     previous[i]={k,at,x,y,size,angle};
     const r=.13*clamp(size,.45,1.8),spin=-angle; // Screen-space angles are clockwise.
     align(work,x,y,r,spin);
     shade(i,k,x,y,r,work);
     if(parts.length===1)group.setMatrixAt(at,work);
     else {
       const e=work.elements;
       for(let j=0;j<parts.length;j++){
         const [dx,dy,scale,turn]=parts[j];
         const py=clamp(y-(dx*e[1]+dy*e[5])/A,-.997,.997);
         const max=.987*M.width(py),px=clamp(x+dx*e[0]+dy*e[4],-max,max);
         align(chip,px,py,scale*r,spin+turn);
         group.setMatrixAt(at+j,chip);
       }
     }
     dirty|=1<<k;
   }
   previous.length=stones.length;
   if(!shadow)return;
   shadow.visible=stones.length!==0;
   shadow.geometry.setDrawRange(0,indicesPerItem*stones.length);
   if(!dirty)return;
   for(let k=0;k<9;k++)if(dirty&(1<<k))pool[k].instanceMatrix.needsUpdate=true;
   const a=shadow.geometry.attributes;
   a.position.needsUpdate=true;
   a.density.needsUpdate=true;
 }
}
