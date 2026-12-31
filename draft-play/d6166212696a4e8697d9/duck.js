'use strict';
// The position is the centre of the waterline. Local +Z points down the screen.
(() => {
  const {sin,cos,PI,pow,abs,max,min}=Math;
  const signedPow=(x,n)=>Math.sign(x)*pow(abs(x),n);
  let studio;
  function makeModel(T,mother){
    const position=[],normal=[],surface=[],index=[];
    // Each closed surface is welded to the same opaque draw call. Differentiate
    // the actual curved profiles so that reflections follow the vinyl.
    function part(rgb,finish,shape,shade,cols=20,rows=12){
      const origin=position.length/3;
      function point(u,v){
        const l=sin(v);
        return shape(l*cos(u),cos(v),l*sin(u));
      }
      for(let y=0;y<=rows;y++)for(let x=0;x<cols;x++){
        const u=x*2*PI/cols,v=y*PI/rows,d=.00025;
        const p=point(u,v), uv=max(.001,min(PI-.001,v));
        const a=point(u+d,uv),b=point(u-d,uv),c=point(u,uv+d),e=point(u,uv-d);
        const dir=new T.Vector3().fromArray(a).sub(new T.Vector3().fromArray(b));
        dir.cross(new T.Vector3().fromArray(c).sub(new T.Vector3().fromArray(e))).normalize();
        const tint=shade?shade(...p):1;
        position.push(...p); normal.push(dir.x,dir.y,dir.z);
        surface.push((rgb>>16)*tint/255,(rgb>>8&255)*tint/255,(rgb&255)*tint/255,finish);
        if(y<rows){
          const i=origin+x+y*cols,j=origin+(x+1)%cols+y*cols;
          if(y>0)index.push(i,j,i+cols);
          if(y<rows-1)index.push(j,j+cols,i+cols);
        }
      }
    }
    function oval(col,f,x,y,z,w,h,l,cols=16,rows=10){
      part(col,f,(a,b,c)=>[x+w*a,y+h*b,z+l*c],null,cols,rows);
    }
    const yellow=0xffcf18;
    // A low, broad float. Slightly pinched towards the raised tail.
    part(0xffbf09,.75,(x,y,z)=>[
      .928*x*(1+.1*z),.39+y*.64+.14*max(0,-z)**3,z*1.23-.04
    ],(x,y,z)=>1-.26*max(0,1-1.8*(x*x+(z-.47)**2))*max(0,y)
      -.15*max(0,1-2*((y-.51)**2+(z+.14)**2))*abs(x),32,22);
    part(yellow,.76,(x,y,z)=>[x*.48*(1+.32*z),.67+.32*y-.38*z+.15*z*z,-.91+.57*z],null,22,14);
    for(const s of [-1,1]){
      // Curled wing tips and embossed feathers.
      part(0xffda24,.72,(x,y,z)=>[
        s*(.775-.09*z*z)+.235*x*(1+.18*z),.54+.323*y*(1+.26*z)-.055*z+.17*z*z,-.125+.813*z
      ],null,24,14);
      for(let i=0;i<2;i++)part(0xffca15,.66,(x,y,z)=>[
        s*(.88-.112*z*z-.028*i)+.112*x,.51+.091*y+.141*i-.08*z+.085*z*z,-.37+.451*z
      ]);
    }
    // Cheeks, bill and eyes all rotate with the face. Upward gaze keeps the
    // smile visible from the player's elevated viewpoint.
    const pitch=.44,cp=cos(pitch),sp=sin(pitch);
    const face=(x,y,z)=>[x,1.307+cp*y+sp*z,.487+cp*z-sp*y];
    part(0xffd41b,.86,(x,y,z)=>face(.75*x*(1-.052*y),.728*y,.718*z),
      (x,y,z)=>1-.135*max(0,1-2*(y-.63))-(mother?.095*max(0,1-3*abs(y-2)):0),40,26);
    for(const s of [-1,1]){
      part(0xffa239,.48,(x,y,z)=>face(.512*s+.113*x+.035*s*z,-.14+.059*y,.487+.04*z-.103*s*x));
      part(0x28170f,1.26,(x,y,z)=>face(s*.4+.107*x,.09+.121*y,.594+.101*z),null,22,14);
      const glint=face(s*.4-.022,.14,.673);
      oval(0xffffff,-1,...glint,.033,.033,.033,12,8);
    }
    const bill=(c,f,h,sy,sz,depth,width)=>part(c,f,(x,y,z)=>face(
      width*x*(1+.24*z),h+sy*y+.061*x*x+.017*z*z,.874+depth+sz*z
    ),null,30,14);
    bill(0xee5811,.84,-.236,.093,.331,-.014,.324);
    bill(0x812809,.1,-.177,.038,.338,0,.358);
    bill(0xff7c0b,.85,-.108,.102,.358,0,.378);
    for(const s of [-1,1]){
      const nostril=face(s*.107,-.014,1.004);
      oval(0xb24b08,.25,...nostril,.021,.013,.028,10,6);
    }
    if(mother){
      // A folded cotton oshibori with a tucked end and narrow aqua selvedge.
      const fold=(col,cy,w,h,l,ox,oz)=>part(col,.045,(x,y,z)=>{
        const u=w*signedPow(x,.48)+ox,v=l*signedPow(z,.48)+oz;
        return [u-.125*v,cy+h*signedPow(y,.54)-.46*u*u-.32*v*v+.041*u,.42+v+.125*u];
      },null,28,16);
      fold(0xd4e7e4,2.066,.495,.082,.361,0,0);
      fold(0xfffbef,2.162,.494,.072,.35,.008,.002);
      for(let i=0;i<2;i++)fold(0x51bcbc,2.168,.015,.077,.351,.292+.06*i,.002);
    }
    // Beads on the crown and on each wing catch the same key light.
    if(!mother){
      oval(0xffed92,1.15,-.218,1.99,.566,.061,.052,.064);
      oval(0xffed92,1.15,-.112,2.015,.416,.034,.029,.038);
    }
    for(let s of [-1,1])oval(0xffed92,1.15,s*.804,.839,-.307,.055,.056,.07);
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(position,3));
    geo.setAttribute('normal',new T.Float32BufferAttribute(normal,3));
    geo.setAttribute('surface',new T.Float32BufferAttribute(surface,4));
    geo.setIndex(index);
    return geo;
  }
  function createStudio(){
    const T=window.THREE;
    const canvas=document.createElement('canvas');
    // Two independent viewports retain their last pose. No intermediate
    // image data transfers or additional GL contexts for parent and child.
    const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true});
    const scene=new T.Scene(),cam=new T.OrthographicCamera(-2,2,2.53,-1.47,.1,24);
    cam.position.set(0,7.31,6.82);
    cam.lookAt(0,0,0);
    const mat=new T.ShaderMaterial({
      vertexShader:`
        attribute vec4 surface;
        varying vec4 finish;
        varying vec3 n;
        varying float height;
        void main(){
          n=normalMatrix*normal;
          finish=surface;
          height=(modelMatrix*vec4(position,1.)).y;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader:`
        varying vec4 finish;
        varying vec3 n;
        varying float height;
        void main(){
          if(height<0.) discard;
          vec3 N=normalize(n);
          vec3 light=normalize(vec3(-.62,.69,.62));
          float d=.5+.5*dot(N,light);
          float rim=pow(max(0.,1.-N.z),2.);
          vec3 fill=mix(vec3(.91,.53,.26),vec3(1.09,1.12,1.42),d);
          if(finish.a<.1)fill=mix(vec3(.64,.71,.79),vec3(1.12),d);
          vec3 c=finish.rgb*fill;
          c+=vec3(.12,.17,.13)*rim;
          c=mix(c,vec3(.69,.93,.85),.36*(1.-smoothstep(.0,.29,height)));
          vec3 R=reflect(vec3(0.,0.,-1.),N);
          float box=pow(max(0.,dot(R,light)),39.);
          float right=pow(max(0.,dot(R,normalize(vec3(.86,.29,-.25)))),20.);
          c+=finish.a*vec3(1.,.99,.95)*(.75*box+.43*right+.12*pow(d,10.));
          if(finish.a<0.)c=vec3(1.);
          gl_FragColor=vec4(c,1.);
        }`
    });
    const ducks=[false,true].map(m=>new T.Mesh(makeModel(T,m),mat));
    scene.add(...ducks);
    renderer.setClearColor(0,0);
    let side=0;
    const last=[];
    canvas.addEventListener('webglcontextrestored',()=>{last.length=0});
    return (ctx,x,y,r,a,b,m)=>{
      if(renderer.getContext().isContextLost())return fallback(ctx,x,y,r,a,b,m);
      const size=r>91?592:r>51?384:256;
      if(size>side){
        side=size; renderer.setSize(2*side,side,false);
        renderer.setScissorTest(true);last.length=0;
      }
      const i=m?1:0,offset=side*i,prev=last[i];
      if(!prev||abs(a-prev.a)*side>1.35||abs(b-prev.b)*side>17){
        const duck=ducks[i];
        duck.visible=true;ducks[1-i].visible=false;
        duck.rotation.set(.062*b,a,.047*b,'YXZ');
        duck.position.y=.041*b;
        renderer.setViewport(offset,0,side,side);
        renderer.setScissor(offset,0,side,side);
        renderer.render(scene,cam);
        last[i]={a,b};
      }
      ctx.drawImage(canvas,offset,0,side,side,x-2*r,y-2.53*r,4*r,4*r);
    };
  }

  function fallback(ctx,x,y,r,a,b,m){
    ctx.save();ctx.translate(x,y-.06*r*b);ctx.scale(r,r);
    const blob=(x,y,w,h,color,angle=0)=>{
      ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,w,h,angle,0,2*PI);ctx.fill();
    };
    const gold=ctx.createRadialGradient(-.38,-.71,0,0,-.3,1.26);
    gold.addColorStop(0,'#fffc94');gold.addColorStop(.56,'#ffdb18');gold.addColorStop(1,'#eb8506');
    const dx=sin(a),dy=cos(a);
    blob(-.88*dx,-.52-.68*dy,.43,.6,'#ffbd16',-a);
    blob(0,-.3,1,1.08,gold,-a);
    ctx.translate(.49*dx,-.89+.38*dy);
    if(dy<0)blob(.94*dx,.19+.67*dy,.38,.24,'#f6780e',-a);
    const top=ctx.createRadialGradient(-.29,-.37,0,0,0,.77);
    top.addColorStop(0,'#fff79e');top.addColorStop(.45,'#ffdb16');top.addColorStop(1,'#f9ab08');
    blob(0,0,.75,.73,top);
    for(const s of [-1,1])if(.57*dy-.4*s*dx>-.19){
      const u=.54*dx+.395*s*dy,v=.29*dy-.26*s*dx;
      blob(u,v,.098,.11,'#291c16');blob(u-.03,v-.037,.033,.033,'#fff');
    }
    if(dy>=0)blob(.87*dx,.09+.58*dy,.39,.24,'#ff7c0c',-a);
    if(m){blob(0,-.56,.5,.245,'#c4e7e4');blob(.02,-.64,.48,.238,'#fffdf6')}
    ctx.restore();
  }
  window.paintDuck=(ctx,x,y,r,angle=0,bob=0,mom=false)=>{
    if(!(r>0))return;
    if(!studio){
      try{studio=window.THREE?createStudio():fallback}
      catch(e){console.warn('Duck fallback',e.message);studio=fallback}
    }
    studio(ctx,x,y,r,angle,max(-1,min(1,bob)),mom);
  };
})();
