'use strict';
// Suspended drop net, metres. The hoop is fixed at y=0. The three bridle
// legs end at the same eye so the hoist can be animated independently.
function dropNet(T,diameter=.6){
 const D=diameter,R=D*.5,depth=D>.7?.90:.70,joinY=.90*D;
 const group=new T.Group(),V=T.Vector3,{sin,cos,PI}=Math,tau=2*PI;
 const v=(x,y,z)=>new V(x,y,z);
 const clamp=t=>Math.max(0,Math.min(1,t));
 const mix=(a,b,t)=>a+(b-a)*t;
 const ringPoint=(a,r,y=0)=>v(r*cos(a),y,r*sin(a));
 const attr=(g,name,data,size)=>g.setAttribute(name,new T.Float32BufferAttribute(data,size));
 const wetness={value:0};
 group.name='Landing net '+Math.round(D*100)+' cm';
 // Static hardware is combined into one indexed surface, including the
 // turns of whipcord, luminous sleeves, their knots and the upper eye.
 const frame=new T.BufferGeometry(),fp=[],fn=[],fc=[],ft=[],fi=[];
 const color=h=>new T.Color(h);
 const nylon=color(0x263039),line=color(0x181f28),sleeve=color(0x53f857);
 const seam=color(0x38434c),gunmetal=color(0x8a999e);
 const halfWidth=.0048,halfHeight=.0083,hoopR=R-halfWidth;
 const brace=2.16,stitches=Math.round(tau*hoopR/.018);
 function run(count,sides,center,across,rx,ry,shade,cloth=1){
  const base=fp.length/3;
  let length=0,prev;
  for(let k=0;k<=count;k++){
   const t=k/count,p=center(t);
   if(prev)length+=prev.distanceTo(p);
   prev=p;
   const dir=center(Math.min(1,t+.0001)).sub(center(Math.max(0,t-.0001))).normalize();
   const x=across(t),y=v(0,0,0).crossVectors(dir,x).normalize();
   x.crossVectors(y,dir).normalize();
   const r=typeof rx==='number'?rx:rx(t),s=typeof ry==='number'?ry:ry(t);
   const c=typeof shade==='function'?shade(t):shade;
   for(let j=0;j<=sides;j++){
    const a=tau*j/sides,ca=cos(a),sa=sin(a);
    const point=p.clone().addScaledVector(x,r*ca).addScaledVector(y,s*sa);
    const normal=x.clone().multiplyScalar(ca/r).addScaledVector(y,sa/s).normalize();
    fp.push(point.x,point.y,point.z);fn.push(normal.x,normal.y,normal.z);
    fc.push(c.r,c.g,c.b);ft.push(length/.0035,j/sides*8,cloth);
    if(k===0||j===0)continue;
    const b=base+k*(sides+1)+j,lo=b-sides-1;
    fi.push(lo-1,lo,b-1,lo,b,b-1)
   }
  }
 }
 const hoopT=(t)=>ringPoint(t*tau,1);
 run(132,12,t=>ringPoint(t*tau,hoopR),hoopT,halfWidth,halfHeight,nylon);
 // Raised piping on the inner lip catches the sky when looking down.
 run(128,5,t=>ringPoint(t*tau,hoopR-.0028,.0064),hoopT,.0011,.0011,seam,.25);
 // The net wraps over the frame in small diagonally staggered stitches.
 for(let k=0;k<stitches;k++){
  const theta=t=>(k+t*.69)*tau/stitches;
  run(8,4,t=>ringPoint(theta(t),hoopR+.00515*cos(PI*(2*t+.65)),.00852*sin(PI*(2*t+.65))),
   t=>ringPoint(theta(t)+PI/2,1),.00082,.00082,line,.15)
 }
 function tube(a,b,r0,r1,c,cloth=1,steps=1,around=9){
  const dir=b.clone().sub(a).normalize();
  const cross=Math.abs(dir.x)<.87?v(1,0,0):v(0,0,1);
  run(steps,around,t=>a.clone().lerp(b,t),()=>cross.clone(),t=>mix(r0,r1,t),t=>mix(r0,r1,t),c,cloth)
 }
 function segment(origin,dir,a,b,r,s,c,cloth=1){
  tube(origin.clone().addScaledVector(dir,a),origin.clone().addScaledVector(dir,b),r,s,c,cloth)
 }
 function loop(mid,x,y,ra,rb,r,color,cloth){
  const cross=x.clone().cross(y).normalize();
  run(18,7,t=>mid.clone().addScaledVector(x,ra*cos(t*tau)).addScaledVector(y,rb*sin(t*tau)),()=>cross.clone(),r,r,color,cloth)
 }
 // Convergence hardware is an approximation. The vertical haul line
 // starts at joinY, in contact with the top of this eye.
 const linkY=joinY-.018;
 const axisX=v(.93,0,-.368).normalize(),axisY=v(0,1,0);
 const link=v(0,linkY,0);
 loop(link,axisX,axisY,.012,.017,.0029,gunmetal,0);
 for(let leg=0;leg<3;leg++){
  const angle=brace+leg*tau/3,radial=ringPoint(angle,1),tangent=ringPoint(angle+PI/2,1);
  const foot=ringPoint(angle,hoopR,.0004);
  const knot=link.clone().addScaledVector(axisX,(leg-1)*.006).addScaledVector(axisY,-.014);
  const offset=foot.clone().lerp(knot,.022);
  const axis=knot.clone().sub(offset).normalize(),span=knot.distanceTo(offset);
  loop(foot.clone().addScaledVector(axisY,.0025),radial,axisY,.008,.014,.0035,line,.8);
  // The two tails of the frame loop emerge from the same heat-shrink tube.
  for(const side of [-1,1]){
   const p=foot.clone().addScaledVector(radial,side*.007).addScaledVector(axisY,.004);
   tube(p,offset.clone().addScaledVector(axis,.012),.0028,.00265,line)
  }
  tube(offset,knot,.0031,.0031,nylon,1,6);
  const a=.008,b=a+.108*D;
  segment(offset,axis,a-.002,a,.00365,.0051,sleeve,-1);
  segment(offset,axis,a,b,.0051,.00465,sleeve,-1);
  for(let j=0;j<3;j++){
   const p=a+(b-a)*(.28+.091*j);
   segment(offset,axis,p,p+.0028,.00595,.0053,sleeve,-.75)
  }
  segment(offset,axis,b,b+.0012,.00465,.0032,sleeve,-.9);
  // Soft flared collars where the straps feed into the eye.
  segment(offset,axis,span-.031,span-.010,.0044,.0068,line,.7);
  loop(knot,radial,axisY,.0046,.007,.0028,nylon,1);
  const cross=axis.clone().cross(tangent);
  run(21,5,t=>knot.clone().addScaledVector(axis,-.028+.016*t)
   .addScaledVector(tangent,.005*cos(tau*t*3)).addScaledVector(cross,.005*sin(tau*t*3)),
   ()=>axis.clone(),.00168,.00168,seam,.8)
 }
 const shell=new T.MeshPhongMaterial({vertexColors:true,specular:0x657780,shininess:44});
 shell.extensions={derivatives:true};
 shell.onBeforeCompile=shader=>{
  shader.uniforms.netWet=wetness;
  shader.vertexShader='attribute vec3 netTwist; varying vec3 twill;\n'+shader.vertexShader
   .replace('#include <begin_vertex>','#include <begin_vertex>\ntwill=netTwist;');
  shader.fragmentShader='varying vec3 twill; uniform float netWet;\n'+shader.fragmentShader
   .replace('#include <color_fragment>',`
    #include <color_fragment>
    float weft=twill.x+twill.y;
    float warp=twill.x-twill.y;
    float tAA=1.-smoothstep(.12,.68,max(fwidth(weft),fwidth(warp)));
    float cloth=max(0.,twill.z);
    float stripes=cos(weft*6.283185)*.55+sin(warp*6.283185)*.45;
    diffuseColor.rgb*=(1.+.5*tAA*stripes*cloth)*(1.-.26*netWet*cloth);
   `).replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    totalEmissiveRadiance+=max(0.,-twill.z)*vec3(.039,.485,.045);
    totalEmissiveRadiance+=cloth*vec3(.007,.014,.019)*pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),2.);
   `)
 };
 attr(frame,'position',fp,3);attr(frame,'normal',fn,3);attr(frame,'color',fc,3);attr(frame,'netTwist',ft,3);
 frame.setIndex(fi);
 const rig=new T.Mesh(frame,shell);
 rig.name='Hoop, whipcord and three-point bridle';
 group.add(rig);
 // Real draped sleeve and bottom panel. A separate set of UVs on the base
 // prevents a pinwheel singularity where all of its radial edges meet.
 const N=84,rows=26,radials=10,turn=stitches;
 const empty=[],strain=[],motion=[],maps=[],bagIndex=[];
 function addRow(i,t,r,bottom,j){
  const a=tau*i/N,s=sin(a),c=cos(a),t2=t*t;
  // Broad folds from the draw of the three tie points, finer creases toward
  // the sewn bottom. A heavier fish straightens them and pushes out the sides.
  const hem=cos(3*(a-brace));
  const fold=.036*cos(5*a+3*t)+.028*cos(8*a-1.8*t)+.018*cos(15*a+4*t);
  const wrinkle=.012*sin(17*a+t)+.010*cos(8*a-t);
  const width=(1-.15*Math.sqrt(t)-.17*t+t*fold+.05*hem*t2);
  const xfree=hoopR*c*r*width,zfree=hoopR*s*r*width;
  const brim=.006;
  const baseCurve=1-r*r;
  const yfree=(1-t)*brim+depth*(.856*t+.104*baseCurve+t2*r*wrinkle);
  const xfull=hoopR*c*r*(1-.12*Math.sqrt(t)+.145*t2+.39*fold*t);
  const zfull=hoopR*s*r*(1-.198*Math.sqrt(t)-.211*t2+.38*fold*t);
  // Tension along the fish's body flattens the centre of the panel in X.
  const seat=1-(Math.pow(r,16)*c*c+r*r*s*s);
  const yfull=(1-t)*brim+depth*(.895*t+.105*seat+t2*r*r*wrinkle*.28);
  empty.push(xfree,-yfree,zfree);
  strain.push(xfull-xfree,yfree-yfull,zfull-zfree);
  motion.push(t2,t*r*fold,t2*sin(a*2+3*t)*r);
  const arc=i/N*turn;
  const grain=sin(t*4+a*5)*.056*t+sin(a*9-t*3)*.044*t;
  // Pitch at the hoop is about 18 mm. The same cells compress in the folds.
  if(!bottom)maps.push(arc+grain,t*depth*.891/.018+t*hem*.29,t,0);
  else maps.push(xfree/.018,zfree/.018,r,1);
  if(!i||!j)return;
  const hi=empty.length/3-1,lo=hi-(N+1);
  bagIndex.push(lo-1,lo,hi-1);
  if(!bottom||j!==radials)bagIndex.push(lo,hi,hi-1)
 }
 for(let j=0;j<=rows;j++)for(let i=0;i<=N;i++)addRow(i,j/rows,1,false,j);
 for(let j=0;j<=radials;j++)for(let i=0;i<=N;i++)addRow(i,1,1-(j/radials)**1.44,true,j);
 const bag=new T.BufferGeometry();
 const positions=new T.Float32BufferAttribute(empty,3).setUsage(T.DynamicDrawUsage);
 bag.setAttribute('position',positions);attr(bag,'weaveCoords',maps,4);bag.setIndex(bagIndex);
 bag.boundingSphere=new T.Sphere(v(0,-depth*.5,0),Math.hypot(R*1.11,depth*.54));
 const thread=new T.ShaderMaterial({
  transparent:true,side:T.DoubleSide,depthWrite:false,depthTest:true,
  extensions:{derivatives:true},uniforms:{wet:wetness,turns:{value:turn},legAt:{value:brace/tau}},
  vertexShader:`
   attribute vec4 weaveCoords;
   varying vec4 stitch;
   varying vec3 eyePos;
   void main(){
    stitch=weaveCoords;
    vec4 p=modelViewMatrix*vec4(position,1.);
    eyePos=p.xyz;
    gl_Position=projectionMatrix*p;
   }
  `,
  fragmentShader:`
   varying vec4 stitch;
   varying vec3 eyePos;
   uniform float wet,turns,legAt;
   float stripe(float d,float width,float aa){
    return smoothstep(-aa,aa,d+width)-smoothstep(-aa,aa,d-width);
   }
   void main(){
    // Distance to the boundary of the nearest cell of a hexagonal lattice.
    // A filtered pulse retains the area of a strand below one pixel. When a
    // whole cell becomes too small, use its mean coverage to avoid moiré.
    vec2 st=stitch.xy;
    vec2 cell=vec2(1.,1.7320508);
    vec2 p=mod(st+.5*cell,cell)-.5*cell;
    vec2 q=mod(st,cell)-.5*cell;
    vec2 m=abs(dot(p,p)<dot(q,q)?p:q);
    float dist=.5-max(m.x,dot(m,vec2(.5,.8660254)));
    vec2 dx=dFdx(st),dy=dFdy(st);
    float footprint=max(.0001,sqrt(.5*(dot(dx,dx)+dot(dy,dy))));
    float threadWidth=.064;
    float coverage=stripe(dist,threadWidth,.59*footprint);
    float area=4.*threadWidth*(1.-threadWidth);
    coverage=mix(coverage,area,smoothstep(.18,.59,footprint));
    // The warp seam on the side and the two heavier bound hems are continuous
    // through the flexible basket. End the split UVs inside the bottom hem.
    float u=st.x/turns;
    float arc=fract(u-legAt+.5)-.5;
    float t=stitch.z;
    float trimmer=.063+.020*(1.-cos(18.84956*arc));
    float sideDist=abs(arc*turns+.32*sin(9.*t));
    float sideBand=stripe(sideDist,.26,max(.003,.53*fwidth(sideDist)));
    float skirt=stitch.w;
    float upperDist=t-trimmer;
    float upper=stripe(upperDist,.009,max(.0001,.56*fwidth(upperDist)));
    float base=stripe(1.-t,mix(.0075,.019,skirt),max(.0001,.58*fwidth(t)));
    float patchDist=max(abs(st.x),abs(st.y));
    float patchAA=max(.05,.5*fwidth(patchDist));
    float padCover=1.-smoothstep(1.27-patchAA,1.27+patchAA,patchDist);
    float seamCover=max(base,mix(max(upper,sideBand),padCover,skirt));
    vec3 n=normalize(cross(dFdx(eyePos),dFdy(eyePos)));
    vec3 view=normalize(-eyePos);
    float angle=clamp(abs(dot(view,n)),0.,1.);
    float grazing=pow(1.-angle,3.);
    float shine=pow(max(0.,dot(n,normalize(vec3(-.44,.65,.618)+view))),18.);
    float gleam=.5+.5*sin(st.x*1.71+st.y*1.45);
    float fiberLight=(.13+.87*gleam)*(1.-smoothstep(.15,.61,footprint));
    float sharp=(.24+.76*fiberLight)*shine;
    vec3 nylon=mix(vec3(.009,.016,.022),vec3(.004,.012,.018),wet);
    nylon+=vec3(.012,.019,.027)*fiberLight;
    nylon+=vec3(.052,.080,.10)*grazing*(.28+.38*wet);
    nylon+=vec3(.25,.31,.37)*sharp*(.27+wet*.73);
    nylon=mix(nylon,vec3(.008,.013,.018)+.032*shine,seamCover*.74);
    float density=coverage*(.95+.26*grazing-.16*wet);
    float alpha=clamp(mix(density,.96,seamCover),0.,1.);
    if(alpha<.003)discard;
    gl_FragColor=vec4(nylon,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }
  `
 });
 // Two passes put the back wall behind the front, leaving the holes open.
 thread.forceSinglePass=false;
 const net=new T.Mesh(bag,thread);
 net.name='Rubber-coated hex mesh and stitched bottom panel';
 group.add(net);
 const dry=new Float32Array(empty),delta=new Float32Array(strain),flow=new Float32Array(motion);
 function shape(load=0,time=0,wet=0){
  const stress=clamp(load),water=clamp(wet);
  wetness.value=water;
  shell.shininess=40+water*49;
  const sway=D*(.010+.022*water)*(1-.73*stress);
  const x=sway*sin(time*2.19),z=.61*sway*cos(time*1.74);
  const billow=sway*.15*sin(3.9*time);
  const pulse=.018*D*(.35+water)*cos(time*3.1)*(1-.36*stress);
  const a=positions.array;
  for(let k=0;k<a.length;k+=3){
   a[k]=dry[k]+stress*delta[k]+x*flow[k]+pulse*flow[k+1];
   a[k+1]=dry[k+1]+stress*delta[k+1]+billow*flow[k+2];
   a[k+2]=dry[k+2]+stress*delta[k+2]+z*flow[k]-pulse*flow[k+1]
  }
  positions.needsUpdate=true
 }
 shape();
 return {group,shape,joinY,depth}
}
