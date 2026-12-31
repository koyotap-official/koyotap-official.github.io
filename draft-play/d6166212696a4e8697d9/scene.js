'use strict';
(()=>{
 const TAU=2*Math.PI,clamp=(a,b=0,c=1)=>Math.min(c,Math.max(a,b)),{sin,cos}=Math;
 function oval(c,x,y,r,ratio,color,a=0){c.beginPath();c.ellipse(x,y,r,r*ratio,a,0,TAU);c.fillStyle=color;c.fill()}
 function ring(c,x,y,r,s,col,l=1.3,a=0,len=TAU){c.beginPath();c.ellipse(x,y,r,r*s,0,a,a+len);c.strokeStyle=col;c.lineWidth=l;c.stroke()}
 function label(c,s,x,y,size,color='white',limit=354){
  c.save();c.font='1000 '+size+'px "Arial","Yu Gothic UI",sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.shadowColor='#00373afd';c.shadowBlur=6;c.shadowOffsetY=2;c.strokeStyle='#07333289';c.lineWidth=3;c.lineJoin='round';c.strokeText(s,x,y,limit);c.fillStyle=color;c.fillText(s,x,y,limit);c.restore()
 }
 function bead(c,x,y,r){oval(c,x,y,r,1,'#fff6');ring(c,x,y,r,1,'#f5fffbbb',.75);oval(c,x-r*.27,y-r*.35,.33*r,1,'white');ring(c,x,y,r*.71,1,'#22787760',.76,.15,1.2)}
 function heart(c,x,y,r){c.save();c.translate(x,y);c.scale(r,r);c.beginPath();c.moveTo(0,.75);c.bezierCurveTo(-1.9,-.65,-.4,-1.22,0,-.55);c.bezierCurveTo(.42,-1.22,1.9,-.65,0,.75);c.fillStyle='#ff6d53';c.fill();c.strokeStyle='white';c.lineWidth=.13;c.stroke();c.restore()}
 let fruit;
 function citrus(c,x,y,r,a){
 if(!fruit){
   fruit=document.createElement('canvas');fruit.width=fruit.height=216;let d=fruit.getContext('2d');d.translate(108,108);
   let g=d.createRadialGradient(-24,-30,8,1,-3,67);
   ['#fff59a','#ffdf24','#efae00','#aa6005'].forEach((s,i)=>g.addColorStop(i/3,s));oval(d,0,0,66,.96,g);
   for(let k=0;k<1260;k++){let n=Math.sqrt(k/1260)*62,h=k*2.399963;
    oval(d,cos(h)*n,sin(h)*n,1.47,.72,'#9a540534');oval(d,cos(h)*n,sin(h)*n+1.1,1,.6,'#fffda856')}
   d.save();d.translate(0,-24);d.rotate(-.34);d.beginPath();d.moveTo(-4,0);d.quadraticCurveTo(13,-53,86,-25);d.quadraticCurveTo(50,20,-4,0);
   let z=d.createLinearGradient(0,-35,0,6);z.addColorStop(0,'#98ca3e');z.addColorStop(.54,'#477512');z.addColorStop(.56,'#30551a');z.addColorStop(1,'#769d1a');d.fillStyle=z;d.fill();d.strokeStyle='#d2ea5782';d.lineWidth=1.8;d.beginPath();d.moveTo(-4,0);d.quadraticCurveTo(36,-22,86,-25);d.stroke();d.restore();bead(d,-37,-16,5);bead(d,20,29,3)
 }
 c.save();c.translate(x,y);c.rotate(a);c.drawImage(fruit,-1.65*r,-1.65*r,3.3*r,3.3*r);c.restore()
 }
 function surface(c,x,y,r,t){
    oval(c,x+4,y+5,r*1.19,.73,'#0267644f');oval(c,x+2,y+2,r*1.04,.74,'#03515270');
    for(let j=0;j<2;j++){let b=(t*.7+.48*j)%1;ring(c,x,y,r*(1.07+b*.87),.72,'rgba(240,255,234,'+(.82*(1-b))+')',1.55,t+j*2,4);ring(c,x,y+2,r*(1.12+b*.87),.72,'rgba(0,114,115,'+(.4*(1-b))+')',1.26,t+j*2,4)}
 }
 const sprites=new Map();
 function duck(c,x,y,r,a,b,mom){
   let idx=Math.round(a*48/TAU)%48,tilt=mom?Math.round(b*2):0,k=[mom,idx,tilt].join();
   if(!sprites.has(k)){let layer=document.createElement('canvas'),w=mom?352:244;layer.width=layer.height=w;let g=layer.getContext('2d');paintDuck(g,w/2,w*.6325,w*.25,idx*TAU/48,tilt/2,mom);sprites.set(k,layer)}
   c.drawImage(sprites.get(k),x-2*r,y-2.53*r+2*b,4*r,4*r);
   ring(c,x,y+2*b,r*.974,.69,'#e2fff293',1.2,.52,2.33)
 }
 // Thin glossy rings and crossing wavelets use the same wavefront velocity as the input model.
 function fizz(c,x,y,d,t){
    let u=d/120,R=u*590,k=clamp(1-u*2.48);
    c.save();c.globalAlpha*=clamp(1-u*.97);
    if(k>0){
      ring(c,x,y,R+3,.99,'rgba(0,89,78,'+k*.26+')',5);
      ring(c,x,y,R,1,'rgba(255,255,241,'+k*.87+')',2.1);
      ring(c,x,y,R*.92,1,'rgba(192,255,214,'+k*.61+')',1.3);
    }
    let z=23+u*60,cloud=c.createRadialGradient(x,y,0,x,y,z);cloud.addColorStop(0,'#fffacfbb');cloud.addColorStop(.58,'#fff68c52');cloud.addColorStop(1,'#fffac600');oval(c,x,y,z,1,cloud);
    for(let j=0;j<42;j++){
      let a=j*19.45+t*13+j*u*.32,sz=(j%7)*.42+.55,r=(.19+(j*.317)%1)*(14+u*51),bx=x+cos(a)*r,by=y+sin(a)*r-7*u;
      if(j%5===0)bead(c,bx,by,sz*1.4);
      else oval(c,bx,by,sz,1,'#fffff7e3');
      if(j%8===0&&u<.31){let dx=x+Math.sin(a)*u*132,dy=y+Math.cos(a)*u*105-Math.sin(u*10.13)*19;bead(c,dx,dy,2.7)}
    }c.restore()
 }
 function sparkle(c,x,y,r){c.save();c.translate(x,y);c.beginPath();c.moveTo(0,-r);c.quadraticCurveTo(0,0,r*.7,0);c.quadraticCurveTo(0,0,0,r);c.quadraticCurveTo(0,0,-r*.7,0);c.quadraticCurveTo(0,0,0,-r);c.fillStyle='#fffde2';c.fill();c.restore()}
 function glow(c,x,y,rad,col){let g=c.createRadialGradient(x,y,0,x,y,rad);g.addColorStop(0,col);g.addColorStop(1,'#fffce000');oval(c,x,y,rad,1,g)}
 window.scene=(c,s,w,h,img,L,time,opt)=>{
   let T=Sim.text[L],t=opt.reduce?0:time,Y=h/694,unit=clamp(Y,.74,1.08),d=s.duck,m=s.mom;
   c.save();c.drawImage(img,0,0,w,h);c.save();c.beginPath();c.rect(28,114*Y,334,506*Y);c.clip();
   let g=c.createLinearGradient(0,112*Y,0,625*Y);g.addColorStop(0,'#00454559');g.addColorStop(.32,'#1c93d02a');g.addColorStop(.76,'#005f7842');g.addColorStop(1,'#00444c4d');c.fillStyle=g;c.fillRect(0,0,w,h);
   for(let i=0;i<52;i++){
     let x=26+i*69.47%342+6*cos(t+i),y=(104+(i*137.425)%511+7*sin(t*2.1+i*.87))*Y;
     if(i%3===1)bead(c,x,y,(1.6+i%4*.63)*unit);
     else{let k=sin(t*2.5+i*3.2);if(k>.1)sparkle(c,x,y,k*(3+i%6))}
   }
   if(!s.done){
     for(let q of s.waves)fizz(c,q.x,q.y*Y,s.age-q.t,q.t);
     if(!s.started||s.hintUntil>s.age){
       let a=1+(t*1.22)%1;c.save();c.globalAlpha=.73;
       fizz(c,d.x+3,(d.y+71)*Y,6+34*(a-1),6);ring(c,d.x+3,(d.y+71)*Y,17*a,.94,'white',2);c.restore()
     }
     if(s.kiss)glow(c,m.x,m.y*Y,123,'#fffba88e');
   }
   c.restore();
   if(s.done){
     let u=opt.room-opt.safe,top=opt.safe,base=top+u*.72,r=Math.min(56,u*.16);
     let cover=c.createLinearGradient(0,0,0,h);cover.addColorStop(0,'#002732a6');cover.addColorStop(.47,'#002c361a');cover.addColorStop(1,'#042430ee');c.fillStyle=cover;c.fillRect(0,0,w,h);
     let n=s.count,small=r*clamp(1.56/Math.max(1,n),.335,.64);
     surface(c,195,base-.28*r,r,t);duck(c,195,base-.28*r,r,.16,sin(t*2),true);
     for(let i=0;i<n;i++){
      let x=195+(i-(n-1)/2)*Math.min(2.45*small,280/Math.max(1,n-1)),y=base+r*.92+sin(t*2+i)*2;
      surface(c,x,y,small,t+i);duck(c,x,y,small,(195-x)*.0034,sin(t+i),false)
     }
     label(c,Sim.scoreName(s,L),195,top+u*.12,Math.min(27,u*.105),'#fffddd',250);
     label(c,s.score+' '+T.pts,195,top+u*.292,Math.min(59,u*.2),'#fff97a');label(c,n+T.label,195,top+u*.434,Math.min(23,u*.084));
     c.restore();return
   }
   let opacity=clamp((s.age-s.born)/26);
   for(let z of s.fruit){let x=z.x,y=z.y*Y,r=z.r*unit;
     surface(c,x,y,r,t+z.a*.1+1);citrus(c,x,y-4+sin(2*t+z.a),r,z.a+.12*sin(t+z.x));ring(c,x,y,r*.98,.77,'#fdfbc0a3',1,.4,2.2)}
   let a=m.x,b=m.y*Y,r=48*unit,tx=d.x,ty=d.y*Y,rd=27*unit;
   surface(c,a,b,r,t);surface(c,tx,ty,rd,t+.35);
   let mAngle=.25+clamp((tx-a)/260,-.61,.35);
   let mom=()=>duck(c,a,b,r,mAngle,sin(t*2),true);
   let kid=()=>{c.save();if(s.started&&s.born)c.globalAlpha=opacity;duck(c,tx,ty,rd,s.started?d.a:-1.06+.16*sin(t*1.6),sin(t*3.4),false);c.restore()};
   if(ty<b){kid();mom()}else{mom();kid()}
   if(!s.started){
     let x=d.x+4,y=(d.y+73)*Y-12*((t*1.15)%1);
     oval(c,x,y,11,1,'#fff9');ring(c,x,y,14,1,'white',2);
     label(c,T.goal,195,h*.615,23,'white',277);label(c,T.tap,195,h*.951,21,'white',334)
   }else if(s.kiss){
     for(let j=0;j<5;j++){let progress=(s.age-s.kiss)/115;heart(c,a+(j-2)*25,b-r*1.33-38*progress+sin(t*6+j)*6,(6+j%3*3)*Math.sin(progress*Math.PI))}
     label(c,T.clear,195,h*.59,33,'#fffca7')
   }else if(s.bump&&s.age-s.bump<60)label(c,T.oops,195,h*.946,22);
   else if(s.hintUntil>s.age)label(c,T.direct,195,h*.946,21);
   if(s.keyMode){ring(c,s.px,s.py*Y,13,1,'#034036',4);ring(c,s.px,s.py*Y,13,1,'#fff',2)}
   let top=opt.safe+Math.min(41,h*.083);
   label(c,s.count+T.label,195,top,Math.min(33,h*.072),'white',232);let remain=Sim.sec-Math.floor(s.age/120);
   label(c,remain+' '+T.second,195,top+Math.min(35,h*.07),Math.min(24,h*.053),remain<5?'#fff783':'#fffdeb');
   c.restore()
 };
})();
