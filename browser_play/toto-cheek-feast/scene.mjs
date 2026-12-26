import * as T from '../../assets/toto-week-20261217/vendor/three.module.js';


export function counter(canvas,reduce=false){
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-5,5,5,-5,.1,40);
 const renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
 camera.position.z=16;
 const sun=new T.DirectionalLight(0xfff2dc,1.86),rim=new T.DirectionalLight(0xffecac,2.0);
 sun.position.set(-3,5,7);rim.position.set(4,5,-2);
 scene.add(sun,rim,new T.HemisphereLight(0xfff9ee,0xffc59c,1.38));
 const tau=2*Math.PI,sin=Math.sin,cos=Math.cos;
 const mats=new Map(),gloss=(color,shine=34,spec=0x342721)=>{
  if(color.isMaterial)return color;
  const id=color+'-'+shine+'-'+spec;
  if(!mats.has(id))mats.set(id,new T.MeshPhongMaterial({color,specular:spec,shininess:shine}));
  return mats.get(id);
 };
 const solid=color=>new T.MeshBasicMaterial({color});
 function add(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
 const group=(p,...v)=>add(p,new T.Group(),...v);
 function mesh(p,geo,c,...v){return add(p,new T.Mesh(geo,gloss(c)),...v)}
 const sphere=new T.SphereGeometry(1,34,23),bead=new T.SphereGeometry(1,14,10);
 function ball(p,c,x,y,z,w,h=w,d=w){const o=mesh(p,w>.22?sphere:bead,c,x,y,z);o.scale.set(w,h,d);return o}
 function tube(p,c,points,r,n=16){
   const curve=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)));
   const o=mesh(p,new T.TubeGeometry(curve,n,r,7),c);
   for(const a of [points[0],points.at(-1)])ball(p,c,...a,r);
   return o;
 }
 function ring(p,c,x,y,z,r,t){return mesh(p,new T.TorusGeometry(r,t,9,48),c,x,y,z)}
 function relief(path,deep=.07,bevel=.035){return new T.ExtrudeGeometry(path,{depth:deep,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3,curveSegments:9})}

 const ink=gloss(0x271420,45,0x392a24),cream=gloss(0xfff0da,24,0x150d09),white=solid(0xfffef2);
 const gold=gloss(0xffad09,48,0xffdf9c),pink=0xff9389,fur=gloss(0xffae39,36,0x291204);
 function pill(p,c,x,y,z,w,h,d=.12,b=.05){
  const path=new T.Shape(),r=Math.min(h*.43,w*.25),a=w/2-r,k=h/2-r;
  path.absarc(a,k,r,0,tau/4);path.absarc(-a,k,r,tau/4,tau/2);
  path.absarc(-a,-k,r,tau/2,tau*.75);path.absarc(a,-k,r,tau*.75,tau);
  return mesh(p,relief(path,d,b),c,x,y,z);
 }
 // Radial contact shadows. No textured billboards on the character.
 const shadeGeo=new T.RingGeometry(.001,1,25,7),colors=[];
 const pos=shadeGeo.attributes.position;
 for(let i=0;i<pos.count;i++)colors.push(.12,.045,.024,Math.pow(1-Math.hypot(pos.getX(i),pos.getY(i)),1.65));
 shadeGeo.setAttribute('color',new T.Float32BufferAttribute(colors,4));
 function shade(p,x,y,z,w,h,opacity=.55){
   const o=mesh(p,shadeGeo,new T.MeshBasicMaterial({transparent:true,depthWrite:false,vertexColors:true,opacity}),x,y,z);
   o.scale.set(w,h,1);return o;
 }
 const starPath=new T.Shape();
 for(let i=0;i<8;i++){
   const r=i%2 ? .34:1,theta=i*tau/8;
   starPath[i?'lineTo':'moveTo'](.8*r*cos(theta),r*sin(theta));
 }
 const glintGeo=relief(starPath,.025,.02);
 const glint=(p,c,x,y,z,size)=>{const o=mesh(p,glintGeo,c,x,y,z);o.scale.setScalar(size);return o};
 // Kitchen, shelf and countertop
 scene.background=new T.Color(0x75c8b6);
 const wall=new T.PlaneGeometry(1,1);
 function panel(x,y,z,w,h,c){const o=mesh(scene,wall,solid(c),x,y,z);o.scale.set(w,h,1);return o}
 for(let x=-5;x<=5;x+=.77)panel(x,0,-4,.066,10,0x98d7c1);
 const wood=gloss(0xe29a4d,30,0x50311b),lightWood=0xffc471;
 panel(0,-2,-3.8,10,3,0x47aa93);
 pill(scene,wood,0,-.67,-3.4,11,.3);
 for(const s of [-1,1]){
  pill(scene,0x61bd9d,s*4.2,-1.8,-3.5,1.64,1.72);
  ball(scene,lightWood,s*4.59,-1.45,-3,.15);
  pill(scene,cream,4.44*s,-.07,-3.4,.64,.76);
  ball(scene,lightWood,4.44*s,.37,-3.1,.37,.08,.12);
  ball(scene,lightWood,4.44*s,.48,-3.1,.105);
  pill(scene,wood,s*4.4,3.11,-3,.32,.56);
 }
 shade(scene,0,2.98,-3.3,9,1.14,.74);
 pill(scene,wood,0,3.53,-2.8,10.3,.45);
 pill(scene,lightWood,0,3.64,-2.5,10.25,.21,.1,.03);
 pill(scene,lightWood,0,-3.84,2.58,11,2.56);
 for(let i=0;i<11;i++)ball(scene,i%2?0xecaf60:0xffcd83,2*sin(i*23),-2.73-i*.215,2.79,4,.014,.01);
 const actor=group(scene),eyes=[],cheeks=[],paws=[],twinkles=[];
 shade(scene,.08,-.32,-3,5.8,4.2,.87);
 ball(actor,fur,0,-1.72,-1.1,3.42,2.0,1.1);
 ball(actor,cream,0,-2.15,.08,2.1,1.59,.51);
 ball(actor,fur,0,0,0,2.94,2.41,1.32);
 ball(actor,cream,0,-1.03,.56,2.62,1.49,.73);
 // Blush is baked into the curved surface of each cheek
 const cheekGeo=new T.SphereGeometry(1,48,32),points=cheekGeo.attributes.position,tint=[];
 for(let i=0;i<points.count;i++){
  const x=points.getX(i),y=points.getY(i);
  const blush=.93*Math.exp(-x*x*7-(y-.4)**2*15);
  const c=new T.Color(0xfff3e1).lerp(new T.Color(0xff827a),blush);
  tint.push(c.r,c.g,c.b);
 }
 cheekGeo.setAttribute('color',new T.Float32BufferAttribute(tint,3));
 const cheekMat=new T.MeshPhongMaterial({vertexColors:true,specular:0x181515});
 for(const s of [-1,1]){
  ball(actor,fur,2.18*s,1.75,-.45,1.13,1.16,.55);
  ball(actor,pink,2.18*s,1.75,-.15,.86,.87,.36);
  ball(actor,0xff736c,2.13*s,1.71,-.06,.69,.69,.3);
  const eye=group(actor,1.19*s,.74,1.29);
  ball(eye,0xb76833,0,-.05,-.13,.481,.511,.17);
  ball(eye,ink,0,0,0,.454,.49,.255);
  ball(eye,white,-.1,.176,.227,.122,.094,.035).rotation.z=.48;
  ball(eye,white,.16,.05,.25,.047);
  const shut=group(actor,1.18*s,.74,1.45);
  tube(shut,ink,[[-.38,-.054,0],[0,.18,0],[.38,-.054,0]],.069);
  const tear=group(actor,1.55*s,.36,2.79);
  ball(tear,0x56dcfa,0,0,0,.146,.285,.13);
  ball(tear,white,-.048,.086,.12,.04,.068,.025);
  eyes.push({eye,shut,tear});
  const cheek=group(actor,2*s,-.82,1.58);
  mesh(cheek,cheekGeo,cheekMat);
  for(let i=0;i<3;i++){
   const y=.15-i*.18;
   tube(cheek,0xffe3bb,[[.63*s,y,.76],[.87*s,y+.06,.75],[1.13*s,y+.04-i*.06,.71]],.031,8);
  }
  cheeks.push(cheek);
  const paw=group(scene,s*2.23,-2.53,3.02);
  shade(paw,0,-.2,-.125,1.05,.39,.84);
  ball(paw,0xffb59e,0,.15,0,.62,.31,.38);
  for(let i=-1;i<=1;i++)ball(paw,0xffaa94,i*.335,.083*i*i,.2,.242,.301,.23);
  paws.push(paw);
  for(let j=0;j<2;j++)twinkles.push(glint(scene,solid(0xfff4a2),(3.94+j*.54)*s,1.87-j*.53,1,.22));
 }
 for(let i=-1;i<=1;i++)ball(actor,0xf68a1a,i*.34,2.04,1,.213,.49,.17).rotation.z=.57;
 const mouth=group(actor,0,-.47,1.82);
 ball(mouth,0x731f26,0,0,0,.579,.5,.14);
 ball(mouth,0xf37580,0,-.26,.087,.39,.2,.068);
 for(const s of [-1,1]){
  pill(mouth,cream,.152*s,.115,.15,.224,.525,.09,.036);
  ball(actor,cream,.37*s,-.038,2.1,.52,.32,.235);
 }
 const nosePath=new T.Shape();
 nosePath.moveTo(-.23,.07);nosePath.quadraticCurveTo(0,.155,.23,.07);
 nosePath.lineTo(.016,-.124);nosePath.lineTo(-.016,-.124);
 mesh(actor,relief(nosePath,.08,.057),0xff6968,0,.102,2.38);
 ball(actor,white,-.072,.169,2.53,.062,.027,.02);
 const snacks={};
 function snack(f){
  const o=group(scene);
  if(f==='r'){
   ball(o,gloss(0xe51323,42,0x824145),0,0,0,.343,.325,.306);
   tube(o,0x648622,[[0,.264,.05],[.04,.454,.03],[.216,.6,0]],.034,8);
   ball(o,0x86ba26,.222,.49,.01,.137,.051,.041).rotation.z=-.43;
   ball(o,white,-.139,.16,.249,.064,.04,.02).rotation.z=.59;
  }else if(f==='b'){
   ball(o,0x374992,0,0,0,.358,.35,.32);
   ring(o,0x5664ad,0,.243,.224,.129,.033).rotation.x=-.53;
   ball(o,0x1d1941,0,.248,.22,.115,.093,.04);
   ball(o,0xd1eaff,-.16,.106,.269,.068,.049,.033);
  }else if(f==='y'){
   ball(o,gloss(0xffad00,31,0x966027),0,0,0,.285,.346,.226).rotation.z=-.6;
   ball(o,0xffdc56,-.1,-.13,.01,.186,.227,.217).rotation.z=-.55;
   ball(o,white,.02,.194,.183,.087,.025,.036).rotation.z=.4;
  }else{
   for(let i=0;i<5;i++)ball(o,i%2?0xfff5d7:0xffecae,.204*cos(tau*i/5),.204*sin(tau*i/5),0,.208);
   ball(o,0xffcb44,0,0,.12,.16);
  }
  return o;
 }
 for(const f of 'rybp')snacks[f]=snack(f);
 const crown=snacks.b.clone();actor.add(crown);crown.position.set(0,2.59,1.41);crown.scale.setScalar(1.21);

 const plates=[],bins=[],shower=[];
 const ceramic=gloss(0xfff3de,58,0x543828),apricot=gloss(0xc5770e);
 for(let j=0;j<5;j++){
  const plate=group(scene);
  shade(plate,0,-.245,0,1.36,.23,.78);
  const base=ball(plate,ceramic,0,-.05,.2,1,.245,.38);
  const lip=ball(plate,ceramic,0,.056,.27,1.014,.177,.36);
  const inner=ball(plate,cream,0,.087,.47,.858,.095,.11);
  plates.push({plate,base,inner,lip});
 }
 const indicator=new T.Shape();
 indicator.moveTo(-.155,.082);indicator.lineTo(.155,.082);indicator.lineTo(0,-.142);indicator.closePath();
 const pointer=mesh(scene,relief(indicator,.07,.045),gold,0,3.29,4);
 pointer.scale.setScalar(1.42);
 const foodPool={r:[],y:[],b:[],p:[]},used={};
 function put(f,x,y,z,size=1,angle=0){
  const pool=foodPool[f],i=used[f]++;
  if(!pool[i]){pool[i]=snacks[f].clone();scene.add(pool[i])}
  const o=pool[i];o.visible=true;o.position.set(x,y,z);o.rotation.z=angle;o.scale.setScalar(size);return o;
 }
 for(const o of Object.values(snacks))o.visible=false;
 for(const [i,s] of [-1,1].entries()){
  const bin=group(scene,s*2.39,-3.79,3.05);
  shade(bin,0,-.41,-.2,3.43,.93,.89);
  const rim=pill(bin,gold,0,0,.0,4.44,1.74,.04);
  pill(bin,i?0xb54232:0x087366,0,-.08,.15,4.2,1.42,.17,.104);
  pill(bin,i?0xff7066:0x1ac4ad,0,.036,.39,4.2,1.39,.15,.111);
  const holes=[];
  for(let j=0;j<6;j++){
    const hole=group(bin,0,.05,.61);
    ball(hole,i?0xffb18c:0x8af3cb,0,-.036,0,.531,.551,.05);
    ball(hole,i?0x942f21:0x07555d,0,.018,.041,.515,.52,.048);
    ball(hole,i?0xb04836:0x0e7573,0,-.012,.072,.475,.456,.05);
    holes.push(hole);
  }
  bins.push({bin,rim,holes});
 }
 for(let j=0;j<19;j++)shower.push(glint(scene,j%3===1?white:j%3===2?gold:solid(0xff6981),0,0,4,.13));
 const clamp=t=>Math.max(0,Math.min(1,t));
 function draw(a){
  const m=a.moves.at(-1),age=m?a.t-m.t:10,t=a.t;
  const chew=age-.21,impact=chew>=0&&chew<.41&&!reduce?Math.exp(-6*chew)*sin(23*chew):0;
  const fail=a.end&&!a.hit,win=a.hit,side=m?.side===0?-1:1;
  const pulse=reduce?0:sin(3.7*t),bump=reduce?0:Math.max(0,.13*impact);
  const shocked=fail?clamp(chew*7):0;
  actor.position.y=.035*pulse+bump+(win&&!reduce ? .18*Math.abs(sin(8*chew)):0);
  actor.position.x=fail&&!reduce ? .22*side*sin(chew*36)*Math.exp(-chew*5):0;
  actor.rotation.z=(a.food[0].length-a.food[1].length)/a.capacity*.064-(fail ? .102*side:0);
  crown.position.y=2.59+(fail&&!reduce ? .71*sin(clamp(chew/.6)*Math.PI):bump);
  crown.position.x=fail?-side*clamp(chew*2)*.56:0;
  const eating=a.phase==='bite';
  mouth.scale.set(fail ? .66:win?1.07:eating ? .77:1,fail?1.47:eating?1.54:win?1:.72,1);
  for(const f in snacks)used[f]=0;
  const n=a.plates.length,active=a.moves.length;
  const spacing=9.6/n;
  pointer.visible=active<n&&!a.end;
  pointer.position.x=spacing*(active-(n-1)/2);pointer.position.y=3.245+.036*pulse;
  for(let j=0;j<plates.length;j++){
    const {plate,base,inner,lip}=plates[j];
    plate.visible=j<n;if(!plate.visible)continue;
    const x=(j-(n-1)/2)*spacing,y=3.905+(j===active ? .038*pulse:0);
    plate.position.set(x,y,3.01);
    plate.scale.x=Math.min(1.27,spacing*.458);
    base.material=j===active?apricot:ceramic;
    lip.material=j===active?gold:ceramic;inner.material=j===active?apricot:cream;
    if(j<active&&!(eating&&j===active-1))continue;
    const items=a.plates[j],p=j<active?clamp(age/.21):0;
    const scale=Math.min(1.08,spacing/(items.length*.76+.16));
    for(let k=0;k<items.length;k++){
     const offset=(k-(items.length-1)/2)*.68*scale;
     const dx=x+offset,dy=y+.26+(k===1&&items.length===3 ? .085:0);
     put(items[k],dx*(1-p)+p*(.14*side+offset*.47),dy*(1-p)-.46*p+.46*sin(p*3.14),4.5+.03*k,scale*(1+.38*sin(3.14*p)-.58*p),offset*.19+sin(3*p));
    }
  }
  for(let i=0;i<2;i++){
    const f=a.food[i],s=i===0?-1:1,chosen=a.held===i,bit=m?.side===i;
    const {eye,tear,shut}=eyes[i];
    eye.visible=!win;shut.visible=!!win;tear.visible=!!fail;
    const blink=reduce||fail?1:clamp(Math.abs((t+.1)%3.9-3.72)*13);
    eye.scale.set(1+.32*shocked,(.97+.35*shocked)*(.15+.85*blink),1);
    eye.position.x=1.19*s+(a.held>=0?(a.held?1:-1)*.13:0);
    eye.position.y=.74+(eating ? .16:0)+.12*shocked;
    const fill=clamp(f.length/a.capacity),prev=bit?clamp(m.old.length/a.capacity):fill;
    const mix=bit&&!eating&&!reduce?clamp(chew/.08):1;
    const radius=1+(.72*fill*mix+.72*prev*(1-mix))+(bit ? .202*impact+.177*shocked:0)+(chosen ? .113:0);
    cheeks[i].scale.set(radius,.85*radius,.75+.175*fill);
    cheeks[i].position.x=s*(1.94+.215*fill+(bit ? .16*shocked:0));
    cheeks[i].position.y=-.87+.04*pulse+(chosen ? .095:0);
    const {bin,holes,rim}=bins[i];
    rim.visible=chosen||(eating&&bit);bin.position.y=-3.79-(chosen ? .087:0);
    paws[i].position.y=-2.53+(chosen ? .147:0)+bump;
    const step=Math.min(1.29,4.13/a.capacity);
    for(const [j,hole] of holes.entries()){
      hole.visible=j<a.capacity;
      if(!hole.visible)continue;
      hole.position.x=step*(j-(a.capacity-1)/2);
      hole.scale.setScalar(step*.811);
      if(f[j])put(f[j],bin.position.x+hole.position.x,bin.position.y+.04,4.22,step*(1+(bit&&j>=m.old.length ? .35*impact:0)),.09*s);
    }
  }
  for(const [i,o] of twinkles.entries()){
    o.visible=!fail;o.scale.setScalar((i%2===0 ? .22:.114)*(1+.22*pulse)*(win?1.51:1));
  }
  const burst=m?.pops&&chew>=0&&chew<.4;
  for(const [i,o] of shower.entries()){
    o.visible=false;
    if(!a.end&&!burst)continue;
    const p=clamp(chew/(a.end ? .66:.42)),theta=i*2.4,spd=.5+((i*7)%13)/13;
    const dx=cos(theta)*spd*2.5,dy=sin(theta)*spd*1.36;
    const x=fail?side*(2.65+dx*.52*p):burst&&!win?side*2+dx*p:dx*1.48;
    const y=fail?-.77+(dy+3.07)*p+1.13*sin(Math.PI*p):burst&&!win?-1+dy*p:3.25-(5.36*(i%5)/5+.56)*p;
    if((fail||burst&&!win)&&i%2===0){
      put(burst?'p':m.next[(i/2)%m.next.length],x,y,5+.03*i,(burst ? .72:1.09)*spd*(burst&&!fail?1-p:1),theta+5*p);
    }else{
      o.visible=true;o.position.x=x;o.position.y=y;o.rotation.z=i+4*p;
      o.scale.setScalar((win ? .17:.121)*spd*(a.end?1:1-p));
    }
  }
  for(const [f,pool] of Object.entries(foodPool))for(let i=used[f];i<pool.length;i++)pool[i].visible=false;
  renderer.render(scene,camera);
 }
 return {renderer,draw};
}
