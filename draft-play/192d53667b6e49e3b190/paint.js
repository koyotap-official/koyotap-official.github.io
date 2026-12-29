'use strict';
function pastryArt(canvas,atlas,lowMotion){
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
 function whole(g,t,holding){
  const wobble=holding&&!lowMotion.matches?Math.sin(t*32)*g/80:0;
  const x=496+6*wobble,w=564+g*1.8,h=477+g*1.31+6*wobble,top=850-h;
  shadow(x,w);piece(0,x,852,w,h);
  face(x,top+h*.56,w,g>=57?'shock':g>=46?'happy':'smile');
  const nozzle=top+92;
  oval(x+74,nozzle-1,55,16,'#80371083');
  if(g>0)piece(4,x+74,nozzle+15,Math.min(190,51+g*1.9),Math.min(125,30+g));
  c.save();c.translate(x+74,nozzle-7-Math.min(65,g*.95));c.rotate(.68);piece(5,0,0,320-g*.64,820);c.restore();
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
 function opened(g,x,w,pop){
  const over=Math.max(0,(g-50)/30),burst=g>=65,perfect=Math.abs(g-50)<=1;
  const b=855,baseH=w*.37,join=b-baseH*.83;
  const creamH=w*(.024+.33*Math.min(1,g/50)+.43*over);
  const tilt=(burst?.23:0)+(g===80?.15:0);
  const topY=join-creamH+w*.064-pop*w*.1;
  shadow(x,w);
  piece(2,x,b,w,baseH);
  if(g>0){
   const width=w*(.62+.365*Math.min(g/45,1)+over*.11);
   // Lay the bottom coil just inside the cut edge. Stack coils at their natural proportions.
   const base=join+w*.052, depth=creamH+w*.056;
   const layers=Math.ceil(depth/(.42*width));
   const step=depth/(1+.68*(layers-1));
   for(let i=0;i<layers;i++)piece(3,x,base-step*.68*i,width-i*w*.022,step);
  }
  face(x,b-baseH*.49,w*.86,g<25?'sad':burst?'shock':perfect?'happy':'smile');
  c.save();c.translate(x+tilt*w*.32,topY);c.rotate(tilt-pop*.085);
  piece(1,0,0,w*1.015,w*.422);c.restore();
  if(burst)for(let i of [-1,1])piece(4,x+i*w*.51,b+8,w*(.18+.12*over));
  if(perfect){star(x-w*.45,topY-w*.21,42,.15);star(x+w*.41,topY-w*.32,32,-.1)}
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
 return function paint(time,phase,amount,result,elapsed){
  c.clearRect(0,0,1000,1000);
  if(!atlas.naturalWidth)return;
  const t=lowMotion.matches?0:time*.001;
  for(const [x,y,r] of [[181,420,37],[769,295,21],[879,478,44],[122,530,18],[808,566,20],[344,282,25]]){
   star(x,y,r*(.9+.25*Math.sin(t*3+x)),.07)
  }
  if(phase!=='result'){whole(amount,t,phase==='hold');return}
  const {g,last}=result,pop=lowMotion.matches?0:Math.sin(Math.min(1,elapsed*2.1)*Math.PI);
  if(last!=null)opened(last,258,388,0);
  opened(g,last==null?500:736,last==null?Math.min(665,735/(.8+.35*Math.min(1,g/50)+.52*Math.max(0,g-50)/30)):388,pop);
  shower(g,elapsed);
 }
}
