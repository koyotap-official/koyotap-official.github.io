'use strict';
// Raincoat figures. All rig points in metres relative to the moving ground contact.
function rainWalker(T,kind){
 const tall=!!kind,inside=tall?-1:1,{sin,cos,sqrt,PI,max,min}=Math;
 const V=(...p)=>new T.Vector3(...p),group=new T.Group(),face=rainFace(T,kind);
 const skin=tall?0xedab82:0xffbd96,coat=tall?0x157690:0xec4d40,
  shade=tall?0x09445e:0xb72833,edge=tall?0x42afbf:0xff8a65,
  lining=tall?0x093147:0x922839,pants=tall?0x303957:0x413047,
  cuff=tall?0x3b5970:0x77536a,boot=tall?0x303244:0xffad32,sole=0x262638,
  cream=0xffedd3,brass=0xfac066;
 const hip=tall?.394:.329,shoulder=tall?.666:.545,head=tall?.86:.72;
 const width=tall?.100:.089,arm=tall?.181:.153,spread=tall?.053:.046;
 const paint=new T.MeshPhongMaterial({vertexColors:true,shininess:28,specular:0x161621});
 const wetCoat=paint.clone();
 // One indexed buffer per independently moving bone.
 function sculpt(name,fn,mat=paint){
   const p=[],c=[],idx=[];
   function piece(g,color,x=0,y=0,z=0,sx=1,sy=1,sz=1,rz=0){
     const o=p.length/3,h=new T.Color(color),v=g.attributes.position,a=cos(rz),b=sin(rz);
     for(let i=0;i<v.count;i++){
       const X=v.getX(i)*sx,Y=v.getY(i)*sy;
       p.push(x+a*X-b*Y,y+b*X+a*Y,z+v.getZ(i)*sz);c.push(h.r,h.g,h.b)
     }
     for(const i of g.index.array)idx.push(i+o);
     g.dispose()
   }
   function oval(color,...args){piece(new T.SphereGeometry(1,14,10),color,...args)}
   function seam(color,r,...pts){
     const path=new T.CatmullRomCurve3(pts.map(q=>V(...q)));
     piece(new T.TubeGeometry(path,max(3,pts.length*2),r,6,false),color)
   }
   // [y, half width, depth, centre z, pleat depth, colour override]
   function cut(color,rows,n=20){
     const o=p.length/3;
     rows.forEach(([y,rx,rz,cz=0,ruffle=0,col=color],j)=>{
       const h=new T.Color(col);
       for(let i=0;i<n;i++){
         const a=i*2*PI/n,f=ruffle*(.72*sin(7*a)+.28*sin(11*a+.63));
         p.push((rx+f)*sin(a),y+f*.3,cz+(rz+f)*cos(a));
         const k=.99+.058*cos(a*3)-.075*Math.abs(sin(a));
         c.push(h.r*k,h.g*k,h.b*k);
         if(j){
           const l=o+(j-1)*n+i,r=o+(j-1)*n+(i+1)%n;
           idx.push(l,r,l+n,l+n,r,r+n)
         }
       }
     })
   }
   fn(cut,oval,seam);
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(p,3));
   g.setAttribute('color',new T.Float32BufferAttribute(c,3));
   g.setIndex(idx);g.computeVertexNormals();
   const mesh=new T.Mesh(g,mat);group.add(mesh);mesh.name=name;return mesh
 }
 const top=shoulder-hip,hem=tall?-.041:-.078;
 const body=sculpt('Storm flap and folded hood',(cut,oval,seam)=>{
   const chest=width+.004,flare=tall?.104:.112;
   cut(coat,[
    [hem,.001,.001,0,0,lining],[hem,flare-.004,.087,0,.004,lining],
    [hem+.004,flare,.091,0,.005,shade],[hem+.009,flare,.092,0,.005],
    [hem+.022,flare-.001,.091,0,.004],[.004,.098,.076,0,.003],
    [.047,chest-.009,.067,0,.002],[top*.54,chest-.011,.065,0,.002],
    [top*.75,chest-.005,.071,0,.001],[top*.89,chest,.07],
    [top,chest-.006,.061],[top+.022,.067,.047],[top+.03,.033,.036,0,0,shade],
    [top+.03,0,0]],32);
   // Turned-down hood, a knitted scarf inside, raised edge and zipper placket.
   oval(shade,0,top-.006,-.045,.117,.061,.053);
   oval(skin,0,top+.038,0,.041,.051,.037);
   oval(lining,0,top+.022,-.023,.104,.042,.063);
   const scarf=tall?0x9dcede:0xffe2be;
   oval(scarf,0,top+.029,.008,.074,.03,.059);
   for(let j=0;j<3;j++)seam(scarf,.008,[-.056,top+.032+.005*j,.02],[-.038,top+.018+.008*j,.052],[.008,top+.013+.009*j,.066],[.055,top+.029+.007*j,.039]);
   seam(shade,.008,[0,hem+.01,.091],[0,.012,.076],[0,.076,.064],[0,top-.048,.072],[0,top-.009,.063]);
   seam(edge,.0025,[-.005,hem+.01,.098],[-.005,.012,.081],[-.005,.076,.069],[-.005,top-.048,.078],[-.005,top-.009,.070]);
   for(const s of [-1,1]){
     seam(coat,.019,[s*.076,top+.026,-.046],[s*.093,top+.01,.018],[s*.062,top-.004,.052],[s*.012,top-.019,.066]);
     seam(edge,.0035,[s*.094,top+.022,.016],[s*.068,top+.011,.058],[s*.026,top-.006,.077]);
     seam(cream,.003,[s*.051,top-.003,.073],[s*.047,top-.029,.072],[s*.053,top-.067,.067]);
     oval(brass,s*.053,top-.068,.068,.005,.009,.005);
     seam(shade,.007,[s*.038,.015,.071],[s*.057,.033,.056],[s*.078,.06,.035]);
     seam(edge,.003,[s*.038,.018,.077],[s*.057,.036,.061],[s*.078,.063,.039]);
     if(!tall)oval(shade,s*.069,.091,.039,.017,.010,.012)
   }
   if(tall){
     oval(brass,0,top-.043,.083,.006,.016,.005);
     seam(edge,.003,[-.07,top-.08,.049],[-.052,top-.08,.063],[-.027,top-.08,.069])
   }else{
     for(const [y,z] of [[-.03,.09],[.015,.075],[.063,.066],[.111,.066],[.157,.072]]){
       oval(lining,.014,y,z,.01,.01,.006);
       oval(brass,.014,y+.002,z+.004,.007,.007,.005)
     }
   }
 },wetCoat);
 group.add(face.group);
 const limbs=[-1,1].map(s=>{
   const upper=sculpt('Set-in sleeve',(cut,oval)=>{
     const r=tall?.04:.036;
     cut(coat,[[-arm-.027,.001,.001],[-arm-.014,.029,.029],[-arm+.004,.034,.034],
       [-arm+.016,.037,.036],[-arm+.025,.034,.034],[-arm*.39,r,r+.002],[-.012,r+.002,r+.005],
       [.009,r,r],[.026,r*.67,r*.69],[.033,0,0]],14);
     oval(edge,0,-.044,0,r+.001,.004,r+.003)
   },wetCoat);
   const lower=sculpt('Rain cuff',cut=>{
     cut(coat,[[-arm+.018,0,0],[-arm+.019,.029,.029,0,0,lining],
       [-arm+.028,.032,.032,0,0,shade],[-arm+.039,.032,.032,0,0,shade],
       [-arm+.043,.034,.034,0,0,edge],[-arm+.048,.035,.035],[-arm+.062,.036,.036],
       [-arm+.076,.033,.033],[-arm*.28,.037,.037],[-.002,.033,.034],[.022,.021,.021],[.029,0,0]],14)
   },wetCoat);
   const palm=sculpt('Curled fingers',(cut,oval)=>{
     oval(skin,0,0,0,.024,.034,.025);
     oval(skin,-s*.015,.005,.013,.014,.019,.015,-s*.35);
     for(let j=0;j<3;j++)oval(skin,s*.005-.003*j,.01-.011*j,.012,.019,.01,.015)
   });
   const thigh=sculpt('Trousers',cut=>{
     cut(pants,[[-.2,.013,.013],[-.178,.033,.034],[-.128,.037,.037],[-.101,.039,.039],[-.087,.040,.040],[-.075,.041,.042],[-.064,.043,.044],[-.049,.043,.044],[-.034,.043,.044],[0,.045,.046],[.025,0,0]],14)
   });
   const calf=sculpt('Bent knee',cut=>{
     cut(pants,[[-.18,.029,.029],[-.11,.034,.031],[-.047,.035,.037],[0,.034,.034],[.026,.024,.024],[.032,0,0]],14)
   });
   const shoe=sculpt('Rubber boot',(cut,oval,seam)=>{
     const h=tall?.059:.092,r=tall?.043:.04;
     cut(boot,[[-.046,.031,.054,.023],[-.034,r-.001,.078,.025],[-.02,r,.079,.026],
       [-.007,r-.001,.074,.023],[.004,r-.002,.052,.01],[.019,r-.004,.046,.002],
       [h-.016,r-.001,.043],[h-.01,r,.044,0,0,sole],[h-.003,r+.002,.046],
       [h,r,.044],[h,.023,.027,0,0,cuff]],18);
     cut(sole,[[-.05,0,0,.026],[-.05,r-.003,.074,.026],[-.046,r+.002,.081,.026],
       [-.037,r+.002,.081,.026],[-.033,r+.002,.081,.026,0,tall?cream:0xee8544],
       [-.031,r-.001,.076,.026]],18);
     oval(cuff,0,h+.003,0,.038,.011,.04);
     if(!tall)oval(cream,0,h-.026,.044,.014,.008,.003);
     else for(const z of [.043,.055,.067])seam(cream,.0022,[-.021,.009-(z-.04)*.47,z],[0,.011-(z-.04)*.47,z+.003],[.021,.009-(z-.04)*.47,z])
   });
   return {s,upper,lower,palm,thigh,calf,shoe,bootForm:shoe.geometry.attributes.position.array.slice(),flat:thigh.geometry.attributes.position.array.slice()}
 });
 const down=V(0,-1,0),dir=V(),bend=V(),mid=V(),a=V(),b=V(),along=V();
 function link(mesh,p,q,l){
   along.subVectors(q,p);
   mesh.position.copy(p);mesh.scale.y=along.length()/l;
   mesh.quaternion.setFromUnitVectors(down,along.normalize())
 }
 function chain(A,B,length,rest,stretch){
   dir.subVectors(b,a);
   const dist=max(.001,dir.length());dir.divideScalar(dist);
   if(dist>2*length*stretch)b.copy(a).addScaledVector(dir,2*length*stretch);
   const half=min(dist*.5,length*stretch);
   bend.addScaledVector(dir,-bend.dot(dir)).normalize();
   mid.copy(a).addScaledVector(dir,half).addScaledVector(bend,sqrt(max(0,length*length-half*half)));
   link(A,a,mid,rest);link(B,mid,b,rest)
 }
 // Bind the trouser tops to the inside of the swinging coat. Only the
 // part below the hem follows the full stride of the thigh.
 const inverse=new T.Matrix4(),into=new T.Matrix4(),out=new T.Matrix4(),v=V();
 function tuck(thigh,src){
   thigh.updateMatrix();into.multiplyMatrices(inverse,thigh.matrix);out.copy(into).invert();
   const attr=thigh.geometry.attributes.position;
   for(let i=0;i<attr.count;i++){
     v.fromArray(src,3*i).applyMatrix4(into);
     const t=max(0,min(1,(v.y-hem+.051)/.044));
     const f=1-t+t/min(3,max(1,Math.hypot(v.x/.085,v.z/.064)));
     v.x*=f;v.z*=f;v.applyMatrix4(out);attr.setXYZ(i,v.x,v.y,v.z)
   }
   attr.needsUpdate=true
 }
 // Flex the waterproof gaiter along the shin as the heel lifts. Keep the
 // outsole on the foot and rotate the top opening with the bent knee.
 const bootRot=new T.Quaternion(),swingRot=new T.Quaternion();
 function gaiter(shoe,calf,form){
   const attr=shoe.geometry.attributes.position,h=tall?.059:.092;
   bootRot.copy(shoe.quaternion).invert().multiply(calf.quaternion);
   for(let j=0;j<attr.count;j++){
     v.fromArray(form,j*3);
     if(v.y<.006)continue;
     const mix=min(1,(v.y-.006)/(h-.022));
     v.applyQuaternion(swingRot.identity().slerp(bootRot,mix));
     attr.setXYZ(j,v.x,v.y,v.z)
   }
   attr.needsUpdate=true
 }
 function pose(d,t,grip){
   const brace=d.brake||0,veer=d.veer||0,peek=d.glance||0,jump=d.jump||0,side=d.side||0,hit=d.hit||0,pace=min(d.pace,1.18)*(1-jump);
   const phase=d.walk*PI*(tall?1.79:2.06)+(tall?2.12:.35);
   const bob=pace*(.008*cos(2*phase)-.004)+.0026*sin(3.3*t+kind)-.022*hit-.047*brace;
   const tilt=-.136*side-.072*inside*veer+.085*inside*jump+.044*inside*hit+.034*sin(phase)*pace;
   body.position.set(.012*pace*cos(phase),hip+bob,-.002);
   body.rotation.set( .074*pace+.16*hit-.03*jump+.19*brace+.082*peek,-.13*sin(phase)*pace+.18*d.look,tilt);
   body.updateMatrix();inverse.copy(body.matrix).invert();
   face.group.position.set(0,head-hip,0).applyMatrix4(body.matrix);
   face.group.rotation.x=.24*peek+.18*brace-.14*jump;
   face.group.rotation.z=-side*.11;
   face.pose(t,d.look,d.wet,hit,d.happy,bob);
   wetCoat.color.setScalar(1-.32*d.wet);
   wetCoat.shininess=27+25*d.wet;wetCoat.specular.setScalar(.009+.055*d.wet);
   for(const {s,upper,lower,palm,thigh,calf,shoe,bootForm,flat} of limbs){
     const swing=s*sin(phase),lift=max(0,s*cos(phase)),outer=s!==inside;
     a.set(s*spread,0,0).applyMatrix4(body.matrix);
     b.set(s*spread+side*.028*swing*pace+s*jump*.009,
        .050+pace*.046*lift*lift+jump*(outer?.092:.012),
        pace*swing*(tall?.098:.086)+jump*(outer?-.13:.102));
     bend.set(.12*s+.17*side,0,1);chain(thigh,calf,(hip-.05)*.505,.18,1.14);
     tuck(thigh,flat);shoe.position.copy(b);shoe.rotation.set(.20*pace*lift*lift*(1-swing)+jump*.26,s*.078+.14*side,0);gaiter(shoe,calf,bootForm);
     a.set(s*width,top,.002).applyMatrix4(body.matrix);
     const hold=!outer&&grip;
     if(hold)b.copy(grip);
     else{
       const guard=outer?hit:0,f=2.53*guard-.37*swing*pace+(outer?-.73:.72)*jump-.68*brace+.18*veer;
       b.set(a.x+s*((outer?.043:.034)-.004*guard+(.126*jump+.055*veer)*(outer?1:.18)*(1-guard)),
         a.y-arm*(1.91-.46*guard)*cos(f),a.z+arm*(1.91-.46*guard)*sin(f)+.02);
     }
     bend.set(s*(hold?-.2:outer?.52:.16),-1,hold?-.05:-.81);
     chain(upper,lower,arm,arm,hold?1.09:1.05);
     palm.position.copy(b);palm.rotation.z=hold?1.57*s:s*(.14+.92*hit)
   }
 }
 return {group,pose}
}
