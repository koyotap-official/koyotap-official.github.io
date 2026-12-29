'use strict';
function pastryArt(canvas,atlas,lowMotion,kitchen){
 const c=canvas.getContext('2d');
 const boxes=[[24,41,467,430],[537,143,466,218],[1070,233,436,203],[26,702,459,170],[528,544,482,435],[1189,517,182,493]];
 function piece(i,x,base,w,h=w*boxes[i][3]/boxes[i][2]){
  if(w>0&&h>0)c.drawImage(atlas,...boxes[i],x-w/2,base-h,w,h);
 }
 function oval(x,y,w,h,color){
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill();
 }
 function shadow(x,w){
  c.save();c.translate(x,844);c.scale(w*.6,w*.12);
  const shade=c.createRadialGradient(0,0,0,0,0,1);
  shade.addColorStop(0,'#411700a0');shade.addColorStop(.62,'#58200b66');shade.addColorStop(1,'#58200b00');oval(0,0,1,1,shade);c.restore()
 }
 function star(x,y,r,angle=0,color='#fffde5'){
  c.save();c.translate(x,y);c.rotate(angle);c.fillStyle=color;c.beginPath();c.moveTo(0,-r);
  for(let i=0;i<4;i++){c.quadraticCurveTo(0,0,r*.78,0);c.rotate(Math.PI/2)}
  c.fill();c.restore();
 }
 function face(x,y,w,mood){
  c.save();c.translate(x,y);c.scale(w/600,w/600);c.strokeStyle='#5c2109';c.lineWidth=11;c.lineCap='round';
  for(let i of [-1,1]){
   oval(123*i,30,35,19,'#ff656694');
   if(mood==='happy'){
    c.beginPath();c.arc(i*84,7,17,Math.PI,2*Math.PI);c.stroke();
   }else{
    oval(84*i,0,18,20,'#4a1606');oval(84*i-5,-6,5,5,'#fff9de');
   }
  }
  if(mood==='shock')oval(0,26,20,26,'#511d0a');
  else {c.beginPath();c.moveTo(-34,20);c.quadraticCurveTo(0,mood==='sad'?-3:62,34,20);c.stroke()}
  c.restore()
 }
 const tint=document.createElement('canvas');tint.width=tint.height=512;
 const tools=[[3,31,506,462],[678,2,177,509],[1049,32,467,459],[65,526,383,487],[509,577,487,415],[1029,590,498,360]];
 function tool(i,x,y,w,h=w*tools[i][3]/tools[i][2]){
  if(kitchen.naturalWidth)c.drawImage(kitchen,...tools[i],x-w/2,y-h,w,h)
 }
 function mixing(v,t){
  shadow(500,755);
  tool(0,500,868,808,690);
  const a=v.angle??v.mix*4*Math.PI,dx=171*Math.cos(a),dy=72*Math.sin(a);
  face(500,720,560,v.mix>.73?'happy':'smile');
  c.save();c.translate(500,471);c.scale(1,.57);
  for(let i=0;i<2;i++){
   c.save();c.rotate(a+i*Math.PI+.42);
   c.beginPath();c.arc(0,0,230,.12,1.21);
   c.strokeStyle='#aa4d112f';c.lineWidth=32;c.lineCap='round';c.stroke();
   c.strokeStyle='#fff9cf';c.lineWidth=14;c.stroke();
   c.translate(Math.cos(1.21)*230,Math.sin(1.21)*230);c.rotate(1.21);
   c.fillStyle='#fff';c.beginPath();c.moveTo(-28,-7);c.lineTo(0,44);c.lineTo(28,-7);c.fill();c.restore();
  }
  c.restore();
  const wx=500+dx,wy=500+dy;
  c.save();c.translate(wx,wy);c.rotate(.72-dx*.001+.06*Math.sin(t*2));tool(1,0,15,202,604);c.restore();
  oval(wx,wy,71,17,'#d8841766');oval(wx,wy+7,60,10,'#ffc653');
  if(v.stirring&&!lowMotion.matches)for(let i=0;i<10;i++){
   const k=(i*.237+t*2.35)%1;
   oval(wx+Math.sin(i*5)*110*k,wy-325*k*(1-k),11*(1-k),18*(1-k),'#fff4c6')
  }
 }
 function bag(x,y,angle,w){
  c.save();c.translate(x,y);c.rotate(angle);piece(5,0,5,w,840);c.restore()
 }
 function piping(v){
  let {size,stretch}=v.recipe;
  const w=160+size*377+stretch*157,h=119+size*284-stretch*37;
  shadow(500,w);tool(2,500,836,w,h);
  const x=500+v.dx*.42,y=836-h*.90+Math.abs(v.dx)*.17;
  bag(x,y,.51,322-44*size)
 }
 function toast(i,x,b,w,h,heat){
  const darkness=Math.max(0,(heat-.63)*1.75);
  c.save();
  if('filter' in c){
   c.filter='brightness('+(1.04+.29*Math.max(0,1-heat/.50)-darkness)+') saturate('+(heat<.48?.45+heat:1.06-darkness*.5)+')';
  }
  if(!('filter' in c)&&heat>.63){
   const [sx,sy,sw,sh]=boxes[i];
   const buf=tint.getContext('2d');buf.clearRect(0,0,512,512);
   buf.drawImage(atlas,sx,sy,sw,sh,0,0,sw,sh);
   buf.globalCompositeOperation='source-atop';buf.fillStyle='rgba(41,12,4,'+darkness+')';
   buf.fillRect(0,0,sw,sh);buf.globalCompositeOperation='source-over';
   c.drawImage(tint,0,0,sw,sh,x-w/2,b-h,w,h)
  }else piece(i,x,b,w,h);
  c.restore()
 }
 function bake(v,t){
  const r=v.recipe,g=PuffModel.geometry(r),raw=Math.max(0,1-r.heat*3.85);
  const hot=lowMotion.matches?0:Math.sin(t*9)*r.heat*4;
  const w=542*g.width*(1-.19*raw),h=(435+hot)*g.rise*(.88+.16*r.size);
  const y=784;
  oval(500,y-5,w*.55,52,'#752c0c44');
  if(raw>0){c.globalAlpha=raw;tool(2,500,y,w,h*.95);c.globalAlpha=1}
  if(raw<1){
   c.globalAlpha=1-raw;
   toast(0,500,y,w,h,r.heat);face(500,y-h*.42,w*.93,r.heat>.85?'shock':r.heat>.42?'happy':'smile');
   c.globalAlpha=1
  }
  if(v.running&&!lowMotion.matches){
   for(let i=0;i<5;i++){
    const k=(t*.8+.211*i)%1,x=327+93*i;
    c.strokeStyle=r.heat>.88?'#512b2aba':'#fff3cf99';c.lineWidth=9;c.globalAlpha=Math.sin(k*Math.PI)*.65;
    c.beginPath();c.moveTo(x,y-h*.7-175*k);c.bezierCurveTo(x-55,y-h*.7-176*k-40,x+52,y-h*.7-176*k-70,x,y-h*.7-176*k-110);c.stroke()
   }
   c.globalAlpha=1;
  }
 }
 function whole(g,t,holding,r){
  const geo=PuffModel.geometry(r);
  const wobble=holding&&!lowMotion.matches?Math.sin(t*32)*g/80:0;
  const x=496+6*wobble,w=504*geo.width+g*1.68,h=422*geo.rise*(.87+.18*r.size)+g*1.3+6*wobble,top=850-h;
  shadow(x,w);toast(0,x,852,w,h,r.heat);
  face(x,top+h*.57,Math.min(w,h*1.42),g>=57?'shock':g>=46?'happy':'smile');
  const nozzle=top+81;
  oval(x+55,nozzle-1,55,16,'#80371083');
  if(g>0)piece(4,x+55,nozzle+15,Math.min(190,51+g*1.9),Math.min(125,30+g));
  bag(x+55,nozzle-7-Math.min(65,g*.95),.68,320-g*.64);
  for(let i=0;i<5;i++){
   const fill=Math.min(1,Math.max(0,g/10-i)),px=228+i*136;
   const lift=lowMotion.matches?0:Math.max(0,1-Math.abs(g-10*i-10)/2)*22;
   oval(px,937,53,54,fill===1?'#fff9d9':'#243d6955');
   c.lineWidth=5;c.strokeStyle=fill===1?'#e8a01a':'#fff';c.beginPath();c.arc(px,937,52,0,2*Math.PI);c.stroke();
   c.save();c.globalAlpha=.47;piece(4,px,973,88);c.restore();
   if(fill>0){
    c.save();c.beginPath();c.rect(px-70,978-103*fill-lift,140,130);c.clip();piece(4,px,977-lift,106);c.restore()
   }
   if(fill===1)star(px+35,900-lift,22,0,'#ffb200');
  }
 }
 function opened(r,g,x,baseW,pop){
  const {w,over,baseH,join,creamH,tilt,topY,capH}=PuffModel.lid(r,g,baseW);
  const b=855,burst=g>=65,perfect=Math.abs(g-50)<=1;
  shadow(x,w);
  toast(2,x,b,w,baseH,r.heat);
  if(g>0){
   const width=w*(.67+.315*Math.min(g/45,1)+over*.115);
   const base=join+baseW*.052,depth=creamH+baseW*.056;
   const layers=Math.ceil(depth/(.42*width)),step=depth/(1+.68*(layers-1));
   for(let i=0;i<layers;i++)piece(3,x,base-step*.68*i,width-i*w*.017,step)
  }
  face(x,b-baseH*.47,Math.min(baseW*.83,w*.86),g<25?'sad':burst?'shock':perfect?'happy':'smile');
  c.save();c.translate(x+tilt*w*.27,topY-pop*baseW*.071);c.rotate(tilt-pop*.085);
  toast(1,0,0,w*1.015,capH,r.heat);
  for(const o of r.tops){
   const offset=(o.u-.5)*.77;
   const lift=capH*(.9-1.72*offset*offset-.43*o.v);
   c.save();c.translate(offset*w,-lift);c.rotate(offset*.72+o.v*.36-.14);
   oval(0,1,baseW*.073,baseW*.022,'#551e1944');
   tool(o.i+3,0,baseW*.02,baseW*[.192,.195,.239][o.i]);
   c.restore()
  }
  c.restore();
  if(burst)for(let i of [-1,1])piece(4,x+i*w*.48,b+8,baseW*(.16+.09*over));
  if(perfect){star(x-w*.45,topY-capH*.52,40,.15);star(x+w*.41,topY-capH*.71,30,-.1)}
 }
 function shower(g,age){
  if(lowMotion.matches||age>1.2)return;
  const burst=g>=65,success=Math.abs(g-50)<=1;
  for(let n=0;n<(burst?26:success?36:9);n++){
   const angle=(n*2.39996),dx=Math.cos(angle),dy=Math.sin(angle);
   let t=age*.97;
   const x=500+dx*(130+(300+(n%5)*121)*t), y=551+dy*114-(432+Math.abs(dy)*510)*t+1320*t*t;
   c.globalAlpha=Math.min(1,Math.max(0,2.6-age*2.4));
   if(burst)piece(4,x,y,32+13*(n%5));
   else star(x,y,12+n%6*4,t*n*.7,['#ffbf19','#ff5255','#fff','#ffa019'][n%4]);
  }
  c.globalAlpha=1;
 }
 return function paint(time,phase,v){
  c.clearRect(0,0,1000,1000);
  const t=lowMotion.matches?0:time*.001;
  if(phase==='bake'){bake(v,t);return}
  for(const [x,y,r] of [[181,420,37],[769,295,21],[879,478,44],[122,530,18],[808,566,20],[344,282,25]]){
   star(x,y,r*(.9+.25*Math.sin(t*3+x)),.07)
  }
  if(phase==='mix')return mixing(v,t);
  if(phase==='pipe')return piping(v);
  if(phase==='cream')return whole(v.g,t,v.running,v.recipe);
  const prior=phase==='result'&&v.result.last!=null;
  const scale=prior?350:PuffModel.plateWidth(v.g);
  const pop=lowMotion.matches?0:Math.sin(Math.min(1,v.age*2.1)*Math.PI);
  if(prior)opened(v.previous,v.result.last,254,350,0);
  opened(v.recipe,v.g,prior?742:500,scale,pop);
  shower(v.g,v.age)
 }
}
