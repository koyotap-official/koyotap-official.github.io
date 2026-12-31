'use strict';
// Millimetre-scale portraits. Each moving part is one indexed draw with a shared material.
function rainFace(T,kind=0){
 const boy=kind===1,side=boy?-1:1,{sin,cos,PI,exp,sqrt,abs,max,min}=Math;
 const sat=x=>min(1,max(0,x)),bell=(x,w)=>exp(-(x*x)/(w*w)),V=(...v)=>new T.Vector3(...v),C=x=>new T.Color(x);
 const group=new T.Group(),root=new T.Group();group.add(root);root.scale.set(boy?.00103:.000965,.001,.001);
 const flesh=C(boy?0xedab82:0xffbd96),lip=C(0x672b32),pink=C(boy?0xd36448:0xf36564),ear=C(boy?0xc77155:0xea8567);
 const hair=C(boy?0x242335:0x682f25),low=C(boy?0x100e1c:0x351727),high=C(boy?0x464360:0xa84e2e);
 const lash=C(0x240f1a),white=C(0xfff5de),iris=C(boy?0x56342a:0x75391d),shine=C(0xfffefe);
 const wetness={value:0};
 const material=new T.MeshPhongMaterial({vertexColors:true,shininess:20,specular:0x0b080a});
 material.onBeforeCompile=s=>{
   s.uniforms.drenched=wetness;
   s.vertexShader='attribute float surface;varying float region;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nregion=surface;');
   s.fragmentShader='varying float region;uniform float drenched;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 nn=normalize(normal);
    float key=max(0.,dot(nn,normalize(vec3(-.38,.65,.8))));
    float side=max(0.,dot(nn,normalize(vec3(.68,.14,.77))));
    if(region<.5){
      outgoingLight+=diffuseColor.rgb*.1;
      outgoingLight+=vec3(.17,.23,.32)*drenched*(.42*pow(key,50.)+.25*pow(side,40.));
    }else if(region<1.5){
      outgoingLight*=1.-drenched*.36;
      outgoingLight+=vec3(.17,.19,.24)*(.3+drenched)*(.59*pow(key,26.)+.47*pow(side,42.));
    }else if(region>2.5){
      outgoingLight=diffuseColor.rgb*1.36;
    }
    #include <opaque_fragment>`);
 };
 function bone(name,x=0,y=0,z=0){
   const p=[],c=[],ix=[],m=[],g=new T.Group();root.add(g);g.position.set(x,y,z);g.name=name;
   function surface(N,M,f,id){
     let base=p.length/3;
     for(let j=0;j<=M;j++)for(let i=0;i<N;i++){
       const [x,y,z,color]=f(i*2*PI/N,j/M);p.push(x,y,z);c.push(color.r,color.g,color.b);m.push(id);
       if(j<M){const a=base+j*N+i,b=base+j*N+(i+1)%N;ix.push(a,b,a+N,b,b+N,a+N)}
     }
   }
   function ball(x,y,z,w,h,d,col,id=0,n=12,r=8){
     surface(n,r,(a,t)=>{
       let b=PI*(t-.5),v=sin(b);
       return [x+w*sin(a)*cos(b),y+h*v,z+d*cos(a)*cos(b),typeof col==='function'?col(v):col]
     },id)
   }
   function flow(points,size,col,id=0,n=9,r=10){
     const spline=new T.CatmullRomCurve3(points.map(q=>V(...q)));
     let front=V(0,0,1);
     const base=Array.from({length:r+1},(_,i)=>{
       const t=i/r,p=spline.getPoint(t),tangent=spline.getTangent(t);
       const across=V().crossVectors(tangent,front).normalize();
       front=V().crossVectors(across,tangent).normalize();
       return {p,front,across}
     });
     surface(n,r,(a,t)=>{
       let {p,front,across}=base[Math.round(t*r)],s=size(t);
       let q=p.clone().addScaledVector(front,s[0]*cos(a)).addScaledVector(across,s[1]*sin(a));
       return [q.x,q.y,q.z,typeof col==='function'?col(a,t):col]
     },id)
   }
   function done(){
     const geo=new T.BufferGeometry();
     for(const [key,arr,n] of [['position',p,3],['color',c,3],['surface',m,1]])geo.setAttribute(key,new T.Float32BufferAttribute(arr,n));
     geo.setIndex(ix);geo.computeVertexNormals();
     const mesh=new T.Mesh(geo,material);mesh.name=name;g.add(mesh);
     return g
   }
   return {surface,ball,flow,done}
 }
 const head=bone('Cheeks and chin'),width=y=>Math.sqrt(max(0,1-((y+7)/116)**2));
 function skinZ(x,y){
   let k=width(y),w=k*(102+5*bell(y+47,29)-7*bell(y+107,19));
   return 5+97*k*sqrt(max(0,1-(x/(w+.001))**2))
      +4*bell(y+48,24)*bell(abs(x)-55,24)+5*bell(y+73,22)*bell(x,30)
      +6*bell(y+26,23)*bell(x,11)-2*bell(y+14,16)*bell(abs(x)-40,22)
 }
 head.surface(52,38,(a,t)=>{
   let y=-7+116*sin((t-.5)*PI),x=sin(a)*width(y)*(102+5*bell(y+47,29)-7*bell(y+107,19));
   let f=cos(a),z=f>0?skinZ(x,y):5+96*width(y)*f;
   let color=flesh.clone().lerp(pink,sat(f*1.8)*(.72*bell(abs(x)-58,25)*bell(y+46,14)+.52*bell(x,10)*bell(y+41,12)));
   color.lerp(ear,.58*bell(y-49,24)+.33*bell(y+115,15)+.34*bell(y+1,14)*bell(abs(x)-42,23));
   return [x,y,z,color]
 },0);
 head.ball(0,-39,104,boy?10:8,7,7,t=>flesh.clone().lerp(ear,.48-.38*t));
 for(let i of [-1,1]){
   head.ball(101*i,-31,6,15,21,14,ear);
   head.ball(101*i,-30,11,14,21,12,flesh);
   head.ball(104*i,-30,21,7,13,4,ear);
   if(!boy)head.ball(105*i,-49,21,5,5,5,C(0xffca53),3);
 }
 head.done();
 const hairCap=bone('Sculpted hair');
 hairCap.surface(56,22,(a,t)=>{
   let f=cos(a),base=boy?-79:-102,edge=base+(boy?135:161)*sat((f+.04)/.63);
   let b=Math.asin((edge-8)/125)*(1-t)+PI*.5*t;
   let x=sin(a)*113*cos(b),y=8+125*sin(b),z=-6+108*cos(a)*cos(b);
   return [x,y,z,hair.clone().lerp(low,.45*(1-t)).lerp(high,.15*bell(y-99,18))]
 },1);
 function lock(pts,w,d,strength=.3){
   hairCap.flow(pts,t=>{
     const r=.02+sin(PI*t)**.53*(1.16-.44*t);
     return [r*d,r*w]
   },(a,t)=>hair.clone().lerp(low,sat(.72-.7*cos(a)+.38*t)).lerp(high,strength*(.21+.79*bell(t-.38,.21))*(.72+.27*cos(6*a))),1,12,14)
 }
 if(!boy){
   for(let i of [-1,1]){
     lock([[57*i,91,-26],[81*i,52,-54],[85*i,-42,-52],[75*i,-95,-32],[57*i,-119,3]],40,57,.17);
     lock([[52*i,90,37],[93*i,50,29],[102*i,-11,42],[98*i,-72,45],[77*i,-109,62]],19,27,.27);
     lock([[59*i,71,59],[80*i,36,65],[90*i,-15,61],[83*i,-61,70]],11,14,.42)
   }
   lock([[-48,106,15],[-19,105,61],[29,86,85],[72,54,73],[98,15,47]],29,19,.48);
   lock([[-42,89,52],[-22,76,87],[17,55,97],[52,41,86],[82,20,57]],22,14,.35);
   lock([[-45,71,65],[-18,48,89],[9,34,102],[42,29,93]],10,8,.49);
   lock([[-20,110,24],[-55,88,53],[-74,61,68],[-87,19,54],[-95,-6,54]],22,18,.36);
   lock([[-35,85,55],[-50,56,84],[-69,29,82],[-84,6,72]],14,10,.48);
   for(let j=0;j<2;j++)hairCap.flow([[-91,31+j*10,68],[-82,25+j*10,82],[-67,21+j*10,92]],taper(4,4),C(j?0xff5760:0xffb744),3);
 }else{
   for(let i of [-1,1])lock([[48*i,84,31],[91*i,58,35],[97*i,18,36],[93*i,-26,40]],18,24);
   lock([[53,75,30],[20,105,48],[-29,108,61],[-77,85,45],[-108,92,28]],29,22,.35);
   lock([[31,102,51],[-19,85,83],[-57,59,86],[-95,47,59],[-111,55,34]],25,17,.32);
   lock([[54,80,54],[19,61,93],[-22,44,101],[-61,41,87],[-83,15,69]],20,16,.34);
   lock([[39,83,57],[24,66,91],[12,43,100],[-12,17,102]],16,10,.26);
   lock([[20,109,21],[53,95,55],[81,64,67],[97,26,44]],27,17,.41);
   lock([[28,82,57],[45,58,84],[71,31,82],[91,12,56]],16,12,.27);
   lock([[-20,115,8],[10,128,29],[38,122,12],[61,127,-2]],11,13,.29)
 }
 hairCap.done();
 const eyes=[],brows=[],squint=[];
 function taper(d,w){return t=>{const r=.03+sin(t*PI)**.39;return [d*r,w*r]}}
 for(let i of [-1,1]){
   const x=40*i,y=-18,z=skinZ(x,y),h=boy?14:16;
   const e=bone('Brown eyes',x,y,z);
   e.ball(0,.9,1,18,h+2,4,lash,2);
   e.ball(0,-1.4,2,17,h,4,white,2);
   e.ball(-i,-.2,4,12.8,h,4,v=>iris.clone().lerp(lash,sat(v+.66)),2,16);
   e.ball(-i,.9,6.8,8.5,h*.72,2.7,C(0x160e19),2);
   e.ball(-5,6,9,4,4,1.8,shine,3,10,6);
   e.ball(4,-4,9.3,1.8,1.8,1.2,shine,3,8,5);
   if(!boy)e.flow([[8*i,10,4],[15*i,10,2],[23*i,13,-.5]],t=>[2*(1-t),4*(1-t)],lash,2,7,7);
   const eye=e.done();eye.rotation.order='YXZ';eye.rotation.y=i*.39;eye.rotation.x=.09;eyes.push(eye);
   const b=bone('Brow',x,11,skinZ(x,11)+1);
   b.flow([[-16*i,-1,-1],[-5*i,3,0],[6*i,4,0],[21*i,-1,-2]],t=>{
     const r=sin(PI*t)**.3;
     return [3*r,(boy?5:3.8)*r*(1.28-.61*t)]
   },boy?low:hair,2);
   const brow=b.done();brow.rotation.y=i*.4;brows.push(brow);
   const l=bone('Squint',x,y,z+3);
   l.flow([[-16*i,0,-1],[-4*i,2,0],[16*i,10,-.8]],taper(3,3.6),lash,2);
   l.flow([[-16*i,0,-1],[-2*i,-1,0],[16*i,-5,-.8]],taper(3,3.1),lash,2);
   const closed=l.done();closed.rotation.y=i*.4;squint.push(closed)
 }
 const yM=-69,zM=skinZ(0,yM);
 const sm=bone('Smile',0,yM,zM+1);
 sm.flow([[-19,5,-2],[-11,.1,0],[0,-2,.2],[11,.1,0],[19,5,-2]],taper(2.6,2.2),lip,2,8,16);
 const smile=sm.done();smile.rotation.x=.54;
 const lips=bone('Laugh',0,yM,zM+1);
 lips.surface(24,10,(a,t)=>{
   const x=sin(a)*cos(PI*(t-.5)),y=sin(PI*(t-.5)),z=cos(a)*cos(PI*(t-.5));
   return [23*x,11*y+7*x*x-3,4*z-2*x*x,t<.38?pink:lip]
 },2);
 const laugh=lips.done();laugh.rotation.x=.54;
 const gasp=bone('Gasp',0,yM,zM+1);
 gasp.ball(0,0,0,8.6,12,4,lip,2);
 gasp.ball(0,-6,3,5.5,3,1.1,pink,2);
 const ooh=gasp.done();ooh.rotation.x=.54;
 const raindrops=[-1,1].map(i=>{
   const d=bone('Runoff');
   d.ball(0,0,0,3.8,7,3,C(0x94c6e5),2,8,6);
   d.ball(-1.5,2.7,2.7,1.65,2.3,1.3,shine,3,8,6);
   return d.done()
 });
 function pose(t,look=0,wet=0,hit=0,happy=0,bob=0){
   wetness.value=sat(wet);
   const phase=boy?1.42:0,tilt=sin(2*t+phase),flinch=sin(30*t+phase)*hit;
   root.rotation.order='YXZ';
   root.rotation.y=.42*look+.045*tilt+.12*flinch;
   root.rotation.x=-.08+.022*cos(t*4+phase)+.17*hit+.06*flinch-.09*happy+.05*wet;
   root.rotation.z=-.075*look+.026*tilt+.15*side*hit-.06*side*happy;
   const blink=bell(((t+phase+.81)%3.21)-1.59,.063);
   const wince=hit>.33;
   for(let k=0;k<2;k++){
     let i=k*2-1;
     const brow=brows[k],eye=eyes[k];
     eye.visible=!wince;
     eye.scale.y=max(.09,1-blink-.21*happy-.17*wet-.86*hit);
     eye.position.y=-18+1.6*happy+blink;
     squint[k].visible=wince;
     brow.rotation.z=i*(-.17*wet-.27*hit+.05*happy+.036*tilt);
     brow.position.y=11+2*tilt+2*happy+hit*(k?7:2);
     const drop=raindrops[k],a=(t*1.17+phase+.34*k)%1;
     drop.visible=wet>.09;
     if(drop.visible){
       const x=(67-7*a)*i,y=-24-66*a*a;
       drop.position.set(x,y,skinZ(x,y)+2);
       drop.scale.setScalar(sin(PI*a)**.43*sat(wet*3));
       drop.rotation.x=.18+.62*a*a;
       drop.rotation.z=(.15+.71*a*a)*-i
     }
   }
   const shocked=hit>.15;
   ooh.visible=shocked;
   ooh.scale.setScalar(.51+.56*hit);
   laugh.visible=!shocked&&happy>.66;
   laugh.scale.y=max(.1,.57+2.1*(happy-.66));
   smile.visible=!shocked&&!laugh.visible;
   smile.scale.y=.45+happy*1.14-.31*wet;
 }
 pose(0);
 return {group,pose}
}
