// Coordinates of the sky/snow boundary, sampled every 4 px in fuji.png.
const ridge=[
 1088,1087,1087,1086,1085,1084,1083,1082,1081,1080,1079,1079,1078,1076,1075,1074,1072,1071,1070,1069,
 1068,1067,1066,1065,1064,1062,1061,1060,1059,1058,1056,1055,1054,1053,1052,1050,1049,1048,1046,1045,
 1044,1042,1041,1040,1038,1037,1035,1034,1032,1031,1029,1028,1026,1024,1023,1021,1019,1017,1015,1013,
 1011,1009,1007,1005,1003,1002,1000,999,997,996,994,993,991,989,988,986,984,982,981,979,
 977,975,973,971,969,967,965,963,961,959,957,955,953,951,949,947,944,942,940,938,
 936,934,932,930,929,928,928,929,929,929,930,930,929,929,929,929,930,930,929,928,
 927,928,929,930,931,932,932,934,936,938,941,943,945,946,949,950,952,954,956,959,
 961,963,965,967,969,972,974,976,978,980,982,984,986,988,990,992,994,996,998,1000,
 1002,1004,1006,1007,1009,1011,1013,1014,1016,1018,1019,1021,1022,1024,1026,1027,1028,1030,1031,1033,
 1034,1035,1037,1038,1039,1041,1042,1043,1044,1046,1047,1048,1049,1050,1051,1052,1054,1055,1056,1057,
 1059,1060,1061,1062,1063,1064,1065,1066,1067,1067,1068,1068,1069,1070,1071,1072,1073,1073,1072,1072,
 1072,1072,1073,1073,1075,1075,1077,1078,1079,1079
];
const mix=(a,b,t)=>a+(b-a)*t;
const unit=(t,a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
function ease(t,a,b){
 const u=unit(t,a,b);
 return u*u*(3-2*u)
}
function gradient(g,colors){
 colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
 return g
}
function glow(c,x,y,r,colors){
 c.fillStyle=gradient(c.createRadialGradient(x,y,0,x,y,r),colors);
 c.fillRect(x-r,y-r,2*r,2*r)
}
function frame(w,h){
 const iw=Math.max(w,h*916/1717),ih=Math.min(iw*1717/916,h*1.30);
 const left=(w-iw)/2,peak=.54*h,top=peak-928*ih/1717;
 const X=i=>left+4*i*iw/916,Y=y=>top+y*ih/1717;
 const line=new Path2D();
 ridge.forEach((y,i)=>i?line.lineTo(X(i),Y(y)):line.moveTo(X(i),Y(y)));
 const sky=new Path2D(line);
 sky.lineTo(left+iw,0);sky.lineTo(left,0);sky.closePath();
 function altitude(x){
  const p=(x-left)*916/(4*iw),i=Math.floor(p);
  return Y(mix(ridge[i],ridge[i+1],p-i))
 }
 return {w,h,iw,ih,left,top,peak,sky,line,altitude,lake:Y(1256)}
}

// Rasterize only the cutout once per attempt. The moving halo is separate,
// so its light can show before the first edge clears the snow.
function cutout(f,result,paper){
 const {w,h,altitude}=f,{outline,gold}=result;
 let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
 for(const p of outline){
  x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);
  y0=Math.min(y0,p.y);y1=Math.max(y1,p.y)
 }
 const scale=Math.min(.58*w/(x1-x0),.304*h/(y1-y0));
 const sw=(x1-x0)*scale,sh=(y1-y0)*scale,s=Math.max(sw,sh);
 const left=(w-sw)/2,finish=.37*h-sh/2;
 const pad=s*.058;
 const canvas=document.createElement('canvas');
 canvas.width=Math.ceil(sw+2*pad);canvas.height=Math.ceil(sh+2*pad);
 const c=canvas.getContext('2d'),path=new Path2D();
 c.translate(pad,pad);
 let start=0;
 outline.forEach(({x,y},i)=>{
  const u=(x-x0)*scale,v=(y-y0)*scale;
  if(i)path.lineTo(u,v);else path.moveTo(u,v);
  start=Math.max(start,altitude(left+u)-v)
 });
 path.closePath();
 c.save();
 c.shadowBlur=.027*s;c.shadowColor=gold?'#fff7ab':'#ff9249';
 c.fillStyle=gold?'#ffac12':'#ff531c';c.fill(path);
 c.restore();
 c.clip(path);
 c.fillStyle=gradient(c.createLinearGradient(0,0,sw*.13,sh),gold?
  ['#ffc434','#ff980c','#ffb50e','#ffda47','#fff59c']:
  ['#fc3425','#f12112','#ff3910','#ff651b','#ffb849']);
 c.fillRect(0,0,sw,sh);
 glow(c,sw*.25,sh*1.03,s*.78,gold?
  ['#ffffdded','#fff79082','#fff74b00']:['#fff9a7e6','#ffae413d','#ffa73800']);
 if(paper?.naturalWidth){
  c.save();c.globalCompositeOperation='luminosity';c.globalAlpha=gold ? .13 : .18;
  const k=Math.max(sw/paper.naturalWidth,sh/paper.naturalHeight);
  c.drawImage(paper,0,0,paper.naturalWidth*k,paper.naturalHeight*k);c.restore()
 }
 // Faint vertical fold left by the sheet, with a second fold on gold paper.
 for(const horizontal of gold?[false,true]:[false]){
  const g=horizontal?c.createLinearGradient(0,0,0,sh):c.createLinearGradient(0,0,sw,0);
  g.addColorStop(.22,'#ffdd8200');g.addColorStop(.499,'#ffef9c19');
  g.addColorStop(.501,'#9514000f');g.addColorStop(.76,'#95140000');
  c.fillStyle=g;c.fillRect(0,0,sw,sh)
 }
 c.lineJoin='round';
 c.strokeStyle='#fff3ab2b';c.lineWidth=.027*s;c.stroke(path);
 c.strokeStyle=gradient(c.createLinearGradient(0,0,sw*.5,sh),
  ['#ffffec','#fff7bdde','#fff1a88c','#ffefa3c9','#fffdea']);
 c.lineWidth=Math.max(2,s*.008);c.stroke(path);
 return {result,canvas,left,sh,start,finish,pad}
}

function rays(c,x,y,r,t){
 c.save();c.translate(x,y);c.rotate(.02*Math.sin(t*.8));
 for(const [angle,d,width] of [[-2.83,.78,.059],[-2.67,.84,.027],[-2.15,.7,.08],[-1.13,.61,.046],[-.6,.84,.079],[-.4,.97,.022],[-.21,.69,.044]]){
  c.save();c.rotate(angle);c.scale(r*d,r*width);
  glow(c,0,0,1,['#fff1ca55','#ffda9512','#ffc39100']);c.restore()
 }
 c.restore()
}

function flock(c,w,h,t){
 c.save();
 c.fillStyle='#392442';
 const drift=unit(t,0,5.2);
 c.translate((1.02-.217*drift)*w,(.486-.056*drift)*h);
 for(const [dx,dy,size,phase] of [[0,0,1,0],[.054,.014,.73,1.9],[.094,-.004,.56,2.6]]){
  c.save();c.translate(w*dx,h*dy);
  const a=Math.min(.028*w,.018*h)*size;
  c.scale(a,a);c.rotate(-.2);
  const wing=.34+.3*Math.sin(phase+5.3*t);
  c.beginPath();c.moveTo(-1,-wing);
  c.quadraticCurveTo(-.25,-wing-.08,0,-.08);
  c.quadraticCurveTo(.42,-wing-.22,1,-wing-.12);
  c.quadraticCurveTo(.3,-wing+.11,0,.13);
  c.quadraticCurveTo(-.36,-wing+.14,-1,-wing);c.fill();c.restore()
 }
 c.restore()
}

function water(c,w,h,lake,t){
 const depth=h-lake;
 c.save();c.translate(w*.5,lake);
 c.save();c.scale(.125*w,1.6*depth);
 glow(c,0,0,1,['#ff9a3e7d','#ff82262a','#ff7e2400']);c.restore();
 const opacity=c.globalAlpha;
 for(let i=0;i<62;i++){
  const p=((i*.618034+t*.02)%1)**1.3;
  const a=i*53.832;
  const x=w*(.018+.095*p)*Math.sin(a+.24*Math.sin(t*2+a));
  const width=w*(.005+.054*p)*(.9+.55*Math.sin(t*3.2+a));
  c.fillStyle=i%3?'#ffb959':'#fff4b5';
  c.globalAlpha=opacity*(1-p*p)*(.52+.40*Math.sin(a+t*3));
  c.fillRect(x-width/2,p*depth,width,Math.max(1,h*.0012))
 }
 c.restore()
}

const serif='Georgia, "Times New Roman", "Yu Mincho", "Hiragino Mincho ProN", "Songti SC", Batang, serif';
function tracked(c,text,y,size,spacing,maxWidth,weight){
 const chars=Array.from(text);
 c.font=weight+' '+size+'px '+serif;
 const widths=chars.map(ch=>c.measureText(ch).width);
 const width=widths.reduce((a,b)=>a+b,0)+spacing*(chars.length-1);
 const k=Math.min(1,maxWidth/width);
 c.save();c.translate(0,y);c.scale(k,k);
 c.textAlign='left';c.textBaseline='alphabetic';
 const m=c.measureText(text);
 const baseline=((m.actualBoundingBoxAscent||size*.75)-(m.actualBoundingBoxDescent||0))/2;
 let x=-width/2;
 chars.forEach((ch,i)=>{c.fillText(ch,x,baseline);x+=widths[i]+spacing});
 c.restore();
 return width*k
}
function greeting(c,w,h,text,t){
 if(t<=3.03)return;
 c.save();c.translate(w/2,0);
 const year=ease(t,3.03,3.78),welcome=ease(t,3.30,4.1),opacity=c.globalAlpha;
 const y=(.111+.009*(1-year))*h;
 c.globalAlpha=opacity*year;
 c.fillStyle='#ffe398';
 const size=Math.min(w*.067,h*.035);
 const edge=tracked(c,'2027',y,size,size*.24,w*.38,400)*.5+w*.025;
 for(const dir of [-1,1]){
  c.save();c.translate(dir*edge,y);c.scale(dir,1);
  const len=year*Math.min(w*.125,h*.074);
  c.fillStyle=gradient(c.createLinearGradient(0,0,len,0),['#ffdf93','#ffdf9300']);
  c.fillRect(0,-.00055*h,len,.0011*h);
  c.rotate(Math.PI/4);const side=size*.126;c.fillRect(-side/2,-side/2,side,side);
  c.restore()
 }
 if(welcome>0){
  const cjk=/[\u3400-\u9fff]/u.test(text);
  const titleSize=Math.min(w*(cjk ? .106 : .085),h*(cjk ? .052 : .046));
  c.globalAlpha=opacity*welcome;
  c.fillStyle=gradient(c.createLinearGradient(0,.145*h,0,.197*h),['#fffefa','#fff3cf','#ffdd99']);
  c.shadowColor='#47173978';c.shadowBlur=h*.005;c.shadowOffsetY=h*.002;
  tracked(c,text,(.172+.012*(1-welcome))*h,titleSize,titleSize*(cjk ? .19 : .036),w*.84,cjk?600:500)
 }
 c.restore()
}

export function makePainter(fuji,labels,paper){
 let f,sun;
 return function paint(c,w,h,result,t){
  if(!f||f.w!==w||f.h!==h){f=frame(w,h);sun=null}
  if(sun?.result!==result)sun=cutout(f,result,paper);
  const {peak,sky,line,lake,iw,ih,left,top}=f,mid=w/2;
  const {sh,pad,canvas}=sun;
  t=Math.max(0,Math.min(5.2,t));
  const u=unit(t,1.65,3.85),rise=u*(1+u-u*u);
  const y=mix(sun.start,sun.finish,rise),core=y+sh*.59;
  const light=ease(t,.18,2.7),flash=Math.exp(-(((t-1.92)/.43)**2));
  const alpha=c.globalAlpha,r=Math.min(w*.77,h*.39);
  c.save();
  c.drawImage(fuji,left,top,iw,ih);
  c.fillStyle='rgba(15,20,65,'+(.37*(1-light))+')';c.fillRect(0,0,w,h);
  c.save();c.clip(sky);
  c.globalAlpha=alpha*(.18+.72*light);
  glow(c,mid,core,r,['#ffffea','#ffed9db0','#ff964843','#ff944000']);
  rays(c,mid,Math.min(peak,core),r*1.42,t);
  if(u>0){
   c.globalAlpha=alpha;
   c.drawImage(canvas,sun.left-pad,y-pad)
  }
  c.globalAlpha=alpha*.82;
  flock(c,w,h,t);
  c.restore();
  // A low sun catches the crest first. The flare subsides as it climbs.
  c.globalAlpha=alpha*(.11+.28*light+.61*flash);
  c.strokeStyle=gradient(c.createLinearGradient(0,0,w,0),
   ['#ffb25500','#ffc77b85','#ffefb9','#ffc77b85','#ffb25500']);
  c.lineWidth=Math.max(1,.00155*h);c.stroke(line);
  c.save();c.translate(mid,peak);c.scale(1,.48);
  glow(c,0,0,r*.60,['#fffedb','#ffdf8894','#feb66035','#ff973600']);c.restore();
  c.globalAlpha=alpha*(.09+.65*light+.18*flash);
  water(c,w,h,lake,t);
  c.globalAlpha=alpha;
  greeting(c,w,h,labels().newYear,t);
  c.restore()
 }
}
