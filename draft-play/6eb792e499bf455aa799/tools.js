'use strict';
function flare(c,x,y,d,intensity=1){
 c.save();c.translate(x,y);c.globalCompositeOperation='lighter';c.globalAlpha=intensity;
 const g=c.createRadialGradient(0,0,0,0,0,d);
 g.addColorStop(0,'#fff');g.addColorStop(.21,'#ffc3eea1');g.addColorStop(1,'#ffcef000');
 c.fillStyle=g;c.fillRect(-d,-d,2*d,2*d);
 c.fillStyle='white';c.beginPath();
 for(let i=0;i<8;i++){let a=i*Math.PI/4,r=i%2?.073*d:d*(i%4?1:.76);c.lineTo(r*Math.cos(a),r*Math.sin(a))}
 c.closePath();c.fill();c.restore()
}
function showTool(c,x,y,r,mode,opt,bend=0,direction=1,height=0,rotation=0){
 c.save();c.translate(x,y);c.scale(r*direction,r);
 if(mode===1)c.translate(.24*height,-.22*height);
 c.rotate((mode===0?-.89:-.56+rotation*direction)+bend*.16);
 function tube(x,w,h,col,curve=.02){
   let g=c.createLinearGradient(0,-h,0,h);
   for(const [s,v] of col)g.addColorStop(s,v);
   c.fillStyle=g;c.beginPath();c.roundRect(x,-h,w,h*2,curve);c.fill()
 }
 const pink=[[0,'#8f505e'],[.10,'#d38a8b'],[.27,'#ffe0d6'],[.35,'#fff9f7'],[.42,'#eeb6ac'],[.68,'#8d4e51'],[.82,'#e6aa9c'],[.94,'#603339'],[1,'#e4a196']];
 const steel=[[0,'#543e56'],[.21,'#ebe6ef'],[.33,'#fff'],[.53,'#766773'],[.68,'#453643'],[.91,'#f4dbcc'],[1,'#706471']];
 c.shadowColor='#2b0c2b65';c.shadowBlur=8+height*18;c.shadowOffsetY=Math.max(4,r*(.069+height*.15));
 if(mode===1){
   const h=opt?.071:.123;
   tube(.162,3.52,.128,pink,.023);tube(0,.205,h,steel,.012);
   c.shadowColor='transparent';
   c.beginPath();c.ellipse(0,0,.74*h,h,0,0,Math.PI*2);
   const g=c.createLinearGradient(-h,-h,h,h);g.addColorStop(0,'#fff');g.addColorStop(.29,'#fff3ec');g.addColorStop(.67,'#b99e9a');g.addColorStop(1,'#e1cebd');c.fillStyle=g;c.fill();c.strokeStyle='#654452';c.lineWidth=.008;c.stroke()
 }else{
   const col=opt===-1?'#f7d5dd9c':opt===-2?'#f9f7ff93':Lacquer.palette[opt];
   tube(.52,1.32,.079,[[0,'#675171'],[.26,'#fff'],[.41,'#debdcc'],[.78,'#704154'],[1,'#e8d9e9']]);
   tube(1.28,2.92,.258,pink,.08);tube(1.34,.036,.259,steel);
   c.fillStyle=col;c.beginPath();c.moveTo(.65,-.076);c.bezierCurveTo(.37,-.086,.22,-.274,.023,-.272);c.quadraticCurveTo(-.078,0,.014,.267);c.bezierCurveTo(.22,.275,.39,.073,.65,.079);c.closePath();c.fill();
   c.shadowColor='transparent';
   for(let k=-22;k<=22;k++){
     let u=k/22;c.lineWidth=.009;c.strokeStyle=k%3?'#16031e56':'#fff3';
     c.beginPath();c.moveTo(.652,u*.073);c.bezierCurveTo(.41,u*.076,.246,u*.258,.005+.032*u*u+.009*Math.sin(k*34),u*.262);c.stroke()
   }
   c.fillStyle='#fff9';c.beginPath();c.ellipse(.218,-.126,.121,.013,.185,0,Math.PI*2);c.fill()
 }
 c.restore()
}
