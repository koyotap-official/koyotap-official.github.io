'use strict';
// A shared boundary connects the two slices to six curved bands around the cut.
// "grain" is in undeformed meat space. Only the geometry stretches and contracts.
function makeBeef(T,M,atlas,id,finish){
 const {sin,cos,abs,min,max,PI}=Math;
 const nx=38,nz=22,line=nx+1,count=line*(nz+1),order=[],index=[],grain=[],base=[],detail=[];
 const k=id*1.716+1.13;
 function vertex(u,v,t){
   const corner=1-(.132+.056*sin(k+u*2+v))*(u*v)**4;
   const x=(.271+.008*sin(k))*(u*corner*(1+.103*v*cos(k))+.06*v*sin(k)+.028*sin(4*v+k)+.014*cos(8*v+u));
   const z=(.168+.005*cos(k))*(v*corner*(1+.14*u*sin(k))+.055*sin(3*u+k)+.03*sin(7*u+v+k)+.012*cos(17*u+k));
   const crest=.013*sin(5*x+3*z+k)+.011*cos(13*x+6*z+k);
   const ripple=.0036*cos(34*x+59*z+k)+.0021*sin(87*x-33*z+k)+.0017*sin(159*x+17*z+k);
   const curl=.024*u*u*(.7+.30*sin(k+5*v))+.011*v*v+.007*sin(8*u+k+v*3);
   const compliance=1+.085*sin(k+3*u-2*v);
   const edge=max(abs(u),abs(v));
   const lip=1-.055*t*t*edge**6;
   const heft=1+.065*cos(k+u*3+v)-.205*edge**6;
   const m=base.length/4;
   base.push(x*lip,z*lip,t,heft);
   detail.push(crest+ripple,curl,compliance,ripple);
   grain.push(x*lip,z*lip,t);
   return m
 }
 for(const face of [1,-1]){
   const start=base.length/4;
   for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
     const n=vertex(2*i/nx-1,2*j/nz-1,face);
     if(i===nx||j===nz)continue;
     if(start===0)index.push(n,n+line,n+1,n+1,n+line,n+line+1);
     else index.push(n,n+1,n+line,n+1,n+line+1,n+line)
   }
 }
 for(let i=0;i<nx;i++)order.push(i);
 for(let j=0;j<nz;j++)order.push(j*line+nx);
 for(let i=nx;i>0;i--)order.push(nz*line+i);
 for(let j=nz;j>0;j--)order.push(j*line);
 let last=order;
 for(let j=1;j<=6;j++){
   const ring=j===6?order.map(i=>i+count):order.map(i=>vertex(2*(i%line)/nx-1,2*Math.floor(i/line)/nz-1,cos(j*PI/6)));
   for(let i=0;i<ring.length;i++){
     const r=(i+1)%ring.length;index.push(last[i],last[r],ring[i],ring[i],last[r],ring[r])
   }
   last=ring
 }
 const geom=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array(grain.length),3);
 pos.setUsage(T.DynamicDrawUsage);geom.setAttribute('position',pos);
 geom.setAttribute('grain',new T.Float32BufferAttribute(grain,3));geom.setIndex(index);
 // Ray hits interpolate these undeformed coordinates on top, side and underside.
 const uv=new Float32Array(pos.count*2);
 for(let n=0;n<pos.count;n++){uv[n*2]=grain[n*3];uv[n*2+1]=grain[n*3+1]}
 geom.setAttribute('uv',new T.BufferAttribute(uv,2));
 const data=new T.DataTexture(new Uint8Array(M.cols*M.rows*4),M.cols,M.rows,T.RGBAFormat);
 data.minFilter=data.magFilter=T.LinearFilter;data.needsUpdate=true;
 const u={map:{value:atlas},marks:{value:data},heat:{value:new T.Vector2()},seed:{value:k},
    hot:{value:0},clock:{value:0}};
 const mat=new T.ShaderMaterial({uniforms:Object.assign(u,finish?.uniforms),vertexShader:(finish?.vertex||'')+`
    attribute vec3 grain;
    varying vec3 P,N,eye;
    void main(){
       P=grain;
       vec4 v=modelViewMatrix*vec4(position,1.);
       N=normalMatrix*normal;eye=v.xyz;
       ${finish?.displace||''}
       gl_Position=projectionMatrix*v;
    }`,
   fragmentShader:(finish?.fragment||'')+`
    varying vec3 P,N,eye;
    uniform sampler2D map,marks;uniform vec2 heat;uniform float seed,hot,clock;
    // The original marbling is used as a fat and fibre mask only. Cooking
    // never swaps images. Heat changes the local material on the solid itself.
    void main(){
       vec2 uv=P.xy/vec2(.64,.384)+.5;
       vec2 imprint=texture2D(marks,uv).rg;
       float top=smoothstep(-.85,.85,P.z);
       float wire=mix(imprint.g,imprint.r,top);
       vec2 p=P.xy*vec2(1.29,1.57)+vec2(.021,-.027)*P.z;
       float th=.51*sin(seed*2.);
       vec2 c=mat2(cos(th),sin(th),-sin(th),cos(th))*p;
       c.x*=cos(seed)>0.?1.:-1.;
       c*=.974;
       c+=.5+vec2(.062*sin(seed),.128*cos(3.72*seed));
       c.y+=.024*sin(c.x*13.+seed)+.015*P.z*sin(c.x*24.);
       vec2 cell=clamp(c,.01,.99)*.5+vec2(0.,.5);
       vec3 seam=texture2D(map,cell).rgb;
       vec3 fibre=texture2D(map,vec2(.50-cell.x,clamp(.5+.47*(.5+.39*sin(seed))+.092*P.z+P.y*.20,.508,.99))).rgb;
       float speck=fibre.g;
       float wall=1.-smoothstep(.73,1.,abs(P.z));
       float fat=smoothstep(.24,.90,seam.g+.087*speck)*(.805+.195*cos(seed+P.x*2.));
       float grain=.62*seam.r+.38*speck;
       float edge=smoothstep(.105,.18,abs(P.y))+.7*smoothstep(.20,.28,abs(P.x));
       float side=mix(heat.y,heat.x,top),other=mix(heat.x,heat.y,top);
       float h=side+(.089+.23*edge)*min(1.2,other)+wall*.11*min(1.6,side+other);
       h*=.86+.27*grain+.083*sin(23.*P.y+seed)-.073*fat;
       float stripe=smoothstep(.06,.76,wire*(1.27+.39*speck))*(1.-wall);
       h+=stripe*.265;
       float set=smoothstep(.025,.46,h);
       float roast=smoothstep(.32,.92,h);
       float coal=smoothstep(1.25,1.98,h+.17*stripe);
       vec3 lean=mix(vec3(.46,.022,.028),vec3(1.,.235,.213),smoothstep(.12,.78,grain));
       lean=mix(lean,vec3(.91,.435,.30)*(.71+.45*grain),set);
       lean=mix(lean,mix(vec3(.245,.055,.015),vec3(.965,.489,.165),grain*grain),roast);
       vec3 adipose=mix(vec3(1.,.862,.733),vec3(1.,.584,.212),smoothstep(.11,.84,h));
       adipose*=1.-.36*smoothstep(.85,1.45,h);
       vec3 col=mix(lean,adipose,fat*(1.-.35*roast));
       col*=1.-.56*stripe;
       col=mix(col,vec3(.058,.027,.018)+vec3(.23,.09,.03)*grain*grain,coal);
       col*=.88+.17*speck+.035*cos(154.*P.y-26.*P.x);
       vec3 n=normalize(N);
       // Slope of fat veins and pores in the same frame as the deforming cut.
       float relief=.0038*fat+.0024*speck+.0016*grain-.0024*stripe;
       vec3 dx=dFdx(eye),dy=dFdy(eye);
       vec3 r1=cross(dy,n),r2=cross(n,dx);
       float det=dot(dx,r1);
       n=normalize(n-sign(det)*(dFdx(relief)*r1+dFdy(relief)*r2)/max(.000001,abs(det))*.44);
       vec3 key=normalize(vec3(-.55,.71,.72));
       vec3 fill=normalize(vec3(.6,-.34,.55));
       float diffuse=.53+.51*max(0.,dot(n,key))+.16*max(0.,dot(n,fill));
       float rim=pow(1.-max(0.,n.z),3.);
       float gloss=pow(max(0.,dot(n,normalize(key+vec3(0.,0.,1.)))),48.);
       float glint=pow(max(0.,dot(n,normalize(fill+vec3(0.,0.,1.)))),94.);
       float oil=(.112+.193*fat+.32*roast+.225*speck*speck)*(1.-.87*coal);
       float flicker=.92+.08*sin(5.*clock+P.x*52.+P.y*51.);
       col*=diffuse;
       col*=1.-.14*wall*max(0.,-n.y);
       col+=vec3(1.,.72,.43)*(.16*roast+.073)*smoothstep(.71,.95,speck)*(1.-coal);
       col+=vec3(1.,.92,.80)*(gloss+.54*glint+.26*rim)*oil;
       col+=vec3(.235,.048,.005)*wall*hot*flicker*max(.1,1.-n.y);
       // Specks of rendered fat bead up and pop on the warm surface.
       vec2 local=P.xy*vec2(32.,38.);
       vec2 cellId=floor(local);
       float rand=fract(sin(dot(cellId,vec2(17.18,74.25))+seed)*2138.72);
       float life=fract(clock*(.61+.81*rand)+5.*rand);
       float glossy=smoothstep(.16,.72,side+other)*hot*(1.-coal)*(1.-wall);
       vec2 q=fract(local)-vec2(.27+.46*rand,.31+.38*fract(7.8*rand));
       float bead=smoothstep(.78,.92,rand)*sin(life*3.14159)*glossy;
       float rr=.08+.21*life;
       col+=bead*vec3(.96,.82,.56)*(.18*(1.-smoothstep(.0,.067,abs(length(q)-rr)))+
         .66*(1.-smoothstep(.02,.145,length(q+vec2(.38,-.47)*rr))));
       gl_FragColor=vec4(${finish?'finishDish(col,normalize(N),true)':'col'},1.);
    }`});
 const cut=new T.Mesh(geom,mat);cut.frustumCulled=false;
 const basePos=new Float32Array(base),ridges=new Float32Array(detail);
 let revision=-1,state=null,liftOld=-1,cookOld=-1,fOld=-1,floor=0;
 function update(b,bend,hot,ms,grip={x:0,z:0},swayX=0,swayZ=0,settle=0){
   u.heat.value.set(...b.heat);u.hot.value=hot;u.clock.value=ms*.001;
   if(state!==b)cookOld=-1;
   if(state!==b||revision!==b.print.rev){
     data.image.data=b.print.rgba;data.needsUpdate=true;revision=b.print.rev;state=b
   }
   const cooked=Math.round(M.sear(b)*100)*.01;
   if(!bend&&!settle&&cookOld===cooked&&liftOld===0&&fOld===b.face)return floor;
   liftOld=bend||settle;cookOld=cooked;fOld=b.face;
   const scale=M.shrink(b),h=M.radius(b),sign=b.face?-1:1;
   // Let the underside settle on the plate instead of balancing on its lowest ridge.
   floor=h*.89;
   const gx=grip.x*scale,gz=grip.z*scale;
   // Integrate a circular arc from the clamped point with a straight tail.
   // The centreline keeps its length. Fibres and browned edges resist flexion.
   const k=bend*(5.72-2.82*cooked)/(b.thick*b.thick);
   const leanX=(swayX*cos(b.a)+swayZ*sin(b.a));
   const leanZ=(swayZ*cos(b.a)-swayX*sin(b.a))*sign;
   const ca=cos(leanX),sa=sin(leanX),cb=cos(leanZ),sb=sin(leanZ);
   for(let n=0,i=0;i<basePos.length;n++,i+=4){
     const t=basePos[i+2],x=basePos[i],z=basePos[i+1];
     const shape=sign*(h*t*basePos[i+3]+ridges[i]*(1-.21*cooked)+ridges[i+3]*t*.41)+cooked*ridges[i+1];
     const support=max(-floor+max(0,-sign*t-.88)*.009,shape-.012*(1-bend)*M.clamp(-shape/h*2));
     let height=support+settle*(.009*cos(x*15+z*21)-.012*support/h);
     let X=x*scale,Z=z*scale;
     if(bend>.0001){
       const dx=X-gx,dz=Z-gz;
       const kx=k*ridges[i+2],kz=kx*.69;
       const ax=M.clamp(kx*dx,-1.34,1.34),az=M.clamp(kz*dz,-.94,.94);
       const fx=dx-ax/kx,fz=dz-az/kz;
       const sx=sin(ax),cx=cos(ax),sz=sin(az),cz=cos(az);
       const squeeze=Math.exp(-720*(dx*dx+dz*dz));
       height*=1-.255*bend*squeeze;
       const short=sz/kz+cz*fz+height*sz;
       const cross=height*cz-(1-cz)/kz-fz*sz;
       const long=sx/kx+cx*fx+cross*sx;
       const down=cross*cx-(1-cx)/kx-fx*sx;
       // Rotate about the jaw itself, never about the centre of the slice.
       const y=sa*long+ca*down;
       X=gx+ca*long-sa*down;
       Z=gz+cb*short-sb*y;
       height=sb*short+cb*y
     }
     pos.setXYZ(n,X,sign*height,Z)
   }
   pos.needsUpdate=true;geom.computeVertexNormals();return floor
 }
 return {cut,update}
}
if(typeof module!=='undefined')module.exports=makeBeef;
