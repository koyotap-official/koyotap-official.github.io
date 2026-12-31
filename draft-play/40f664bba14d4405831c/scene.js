'use strict';
(function(M){
const {W,T,H}=M,stamp='#d53b23',navy='#172856',black='#201e23',blue='#1954ad',white='#fff9ed',cap=v=>Math.min(1,Math.max(0,v)),caches=new WeakMap();
function layout(h,s,safe=35,bottom=74){
 const tiny=h<560,extra=s.n===2?144:s.n===1?29:3;
 const min=tiny?74:safe+105, space=h-min-bottom-41;
 const size=Math.min(tiny?344:373,space*W/(W+extra));
 const scale=size/W,top=min+Math.max(0,space-scale*(W+extra))*.46;
 return {x:200-size/2,y:top+extra*scale,scale,top,extra,bubble:tiny?36:Math.min(top-44,safe+66+.44*(top-135)),size}
}
function layer(v){
 let f=caches.get(v.a);
 if(!f){const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;let ctx=canvas.getContext('2d'),img=ctx.createImageData(W,H);f={canvas,ctx,img,version:-1};caches.set(v.a,f);
 for(let i=0;i<W*H;i++){
 const gr=(Math.imul(i,3977)^i>>3)&15;
 img.data[4*i]=20+gr;img.data[4*i+1]=21+gr;img.data[4*i+2]=31+gr
 }}
 if(f.version!==v.version){
 const data=f.img.data;for(let i=0;i<v.a.length;i++)data[4*i+3]=v.a[i];f.ctx.putImageData(f.img,0,0);f.version=v.version
 }return f.canvas
}
function scene(c,s,h,faces,l=0,opt={}){
 const w=M.text[l],z=layout(h,s,opt.safe,opt.bottom),idle=opt.reduce?0:s.t,PI=Math.PI,sin=Math.sin,room=opt.room||h;
 const save=(x=0,y=0,r=0,k=1)=>{c.save();c.translate(x,y);if(r)c.rotate(r);if(k!==1)c.scale(k,k)},pop=()=>c.restore();
 function line(x,y,x2,y2,color,n){c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.strokeStyle=color;c.lineWidth=n;c.stroke()}
 function rect(x,y,b,q,r,col,stroke,n=1){c.beginPath();c.roundRect(x,y,b,q,r);if(col){c.fillStyle=col;c.fill()}if(stroke){c.lineWidth=n;c.strokeStyle=stroke;c.stroke()}}
 function path(str,col,stroke,n=1){let p=new Path2D(str);if(col){c.fillStyle=col;c.fill(p)}if(stroke){c.lineWidth=n;c.strokeStyle=stroke;c.stroke(p)}}
 function oval(x,y,r,q,col){c.beginPath();c.ellipse(x,y,r,q,0,0,2*PI);c.fillStyle=col;c.fill()}
 function shadow(r,dy){c.shadowColor='#361b1669';c.shadowOffsetY=dy*1.5;c.shadowBlur=r*1.5}
 function gradient(a,...cols){let g=c.createLinearGradient(0,-a,0,a);cols.forEach((q,i)=>g.addColorStop(i/(cols.length-1),q));return g}
 function label(t,x,y,size,col,max,edge='',n=1.5){c.textAlign='center';c.textBaseline='middle';c.font='1000 '+size+'px "Yu Gothic","Meiryo",system-ui,sans-serif';if(edge){c.strokeStyle=edge;c.lineWidth=n;c.strokeText(t,x,y,max)}c.fillStyle=col;c.fillText(t,x,y,max)}
 function sparkle(x,y,q,col){save(x,y,.15,q);path('M0 -10Q0 0 8 0Q0 0 0 10Q0 1 -8 0Q0 0 0 -10',col);pop()}
 function grid(){
 let bg=opt.cache?.grid;
 if(!bg||bg.h!==h){let page=document.createElement('canvas');page.width=780;page.height=h*2;
 let ref=c;c=page.getContext('2d');c.scale(2,2);
 c.fillStyle='#ffeed2';c.fillRect(0,0,390,h);
 c.globalAlpha=.59;for(let j=0;j<h;j+=373)c.drawImage(faces,631,631,618,618,0,j,390,373);
 c.globalAlpha=1;
 for(let x=10;x<390;x+=18)line(x,0,x,h,'#435d9929',.75);for(let y=7;y<h;y+=18)line(0,y,390,y,'#435d9929',.75);
 for(let y=16;y<h;y+=26){rect(5,y-4,8,9,2,'#735943');rect(6,y-3,7,8,2,'#151932');save(0,y);rect(-4,-3,14,6,2.6,gradient(3,'#171f51','#80b1e3','#172751','#192342'));pop()}
 c=ref;bg={page,h};if(opt.cache)opt.cache.grid=bg
 }
 c.drawImage(bg.page,0,0,390,h)
 }
 function portrait(v,x,y,k,ext){
  save(x,y,0,k);
  c.drawImage(faces,(v.n%2)*627+1,Math.floor(v.n/2)*627+1,625,625,0,0,627,627);
  if(ext)c.drawImage(faces,629,780,622,155,0,-ext,627,ext);
  c.drawImage(layer(v),0,T-ext,W,627+ext,0,-ext,W,627+ext);
  pop()
 }
 function pen(x,y,draw,flip,angle,scale=1,full=false){
  save(x,y);c.scale(flip?-scale:scale,scale);c.rotate(flip?-angle:angle);
  if(draw){c.translate(388,0);c.scale(-1,1)}
  let metal=gradient(15,'#4d4b56','#e2e5eb','#777c89','#24242b','#888b96','#141315');
  let body=gradient(14,'#09090e','#23232e','#4e505d','#1a1c25','#101017','#07080a','#202329');
  save();shadow(7,6);rect(17,-12,319,25,8,'#26262e');pop();
  rect(0,-8.7,29,17.4,8,gradient(9,'#bdc0c5','#f4f3ec','#f3f4f5','#c2c3c8','#98999c'),'#6f737c',.65);
  rect(17,-11,11,22,5,metal);
  rect(22,-13,34,26,5,gradient(14,'#35393e','#5f6270','#cbced3','#6d6d74','#464653','#1e1e23'),'#2a2b2d',.8);
  for(let i=26;i<52;i+=7)rect(i,-12,1,24,0,'#1c1c234f');
  rect(52,-14,200,28,2,body);
  rect(48,-14,4,28,.8,metal);rect(54,-10.5,201,1.6,.7,'#ffffff26');
  rect(61,-5,15,10,5,'#c2c14f');label('05',68,0,8,'#292927',12);
  rect(78,-1.6,84,2,.8,'#aaa9a8aa');
  for(let i=0;i<10;i++)rect(78+i*5,3,2.5,1,0,'#ccc9');
  path('M26 10L44 11L51 15Q87 17 146 15Q158 17 146 21Q98 22 61 22L41 24L33 20L27 20Z','#dfe7f688','#535865',1);
  path('M35 14L45 18L145 17L144 19L40 20Z','#ffffffe6');
  rect(217,-14.3,125,28.6,3,gradient(14,'#11121b','#2a2b36','#41404a','#181920','#0b0b11','#0a0a0e'));
  for(let i=244;i<336;i+=13)for(let j=-1;j<=1;j++){oval(i+3*(j?1:0),j*8,1.4,1.7,'#151419');oval(i+3*(j?1:0),j*8+1.3,1.35,.53,'#54555c')}
  rect(340,-13,3,26,0,metal);
  path('M343 -12Q371 -8 381 -4L381 4Q371 8 343 12Z',metal,'#151414',.5);
  for(let i=0;i<9;i++)rect(346+i*3,-10+i*.62,1.5,20-i*1.24,0,'#11132188');
  path('M381 -2L388 -1L388 1L381 2Z','#6c6e74');oval(388,0,1.4,1.4,'#101014');
  pop()
 }
 function bubble(v,text,top){
 const tiny=h<560;let b=tiny?234:Math.min(352,Math.max(245,text.length*(l===1?15:29)+45)),r=tiny?23:33;
 save(tiny?215:200,top,-.025);
 save();shadow(3,2);rect(-b/2,-r,b,r*2,r,white,black,2.5);pop();
 path('M-67 '+(r-3)+' l28 20 l-4 -20',white,black,2.6);
 rect(-66,r-6,25,7,0,white);
 label(text,0,1,tiny?21:31,black,b-25,black,.64);pop()
 }
 function book(){
  let safe=opt.safe||35;
  save(57,safe,-.11);shadow(3,2);rect(-29,-17,58,34,1,'#ffce3c');shadow(0,0);
  label((s.n+1)+'/3',0,1,22,black,49,black,.5);pop();
  if(!opt.ad)bubble(s,w.tasks[s.n],z.bubble);
  let inTime=s.n&&!opt.reduce?cap(s.f/.32):1;
  save((1-inTime)**3*415,0);
  save();shadow(6,4);rect(z.x,z.top,z.size,z.size+z.extra*z.scale,1,'#ffefcf');pop();
  portrait(s,z.x,z.y,z.scale,z.extra);
  pop();
  if(inTime<.89)return;
  const hint=!s.changed&&!s.hold&&s.toolAt<0;
  let p=hint?[[302+86*sin(idle*3.3),426+6*sin(idle*5)],[310,191+30*sin(idle*4)],[136+32*sin(idle*3),7]][s.n]:[s.x,s.y];
  let x=z.x+z.scale*p[0],y=z.y+z.scale*p[1];
  if(s.t-s.toolAt<.52&&!s.hold){x=161;y=z.y+z.size*(s.n===2?.16:.69)}
  let fade=hint||s.hold?1:Math.max(0,1-(s.t-Math.max(s.toolAt+.18,s.released))/.34);
  if(s.hold&&!s.pen){
   const q=z.scale*[66,47,47][s.n];oval(x,y,q,q,'#ffb65826');
   c.beginPath();c.arc(x,y,q,0,PI*2);const near=s.t-s.warning<.15;c.strokeStyle=near?'#dc351f':'#fffc';c.lineWidth=near?3:1.6;c.stroke();if(near){oval(x-q*.83,y-.8*q,11,11,stamp);label('!',x-q*.83,y-.8*q,17,'white',14)}
  }
  if(hint&&!opt.ad){let a=s.n===1?PI/2:0;save(x,y,a);for(let d of [-1,1]){save(42*d,0,d<0?PI:0);path('M-13 0H7 M0 -6L7 0L0 6',null,'#271f25',5);path('M-13 0H7 M0 -6L7 0L0 6',null,'#ffdc51',2.9);pop()}pop()}
  if(fade>0){
   save();c.globalAlpha=fade;
   let a=s.n===2&&!s.pen?.68:-.57;
   let lift=cap((s.t-s.toolAt)/.25);
   pen(x,y,s.pen,hint?false:s.side===-1,a+(s.hold?.017*sin(s.trail*.15):.05*sin(idle*3))+(1-lift)*PI,1.04);
   pop()
  }
  if(!s.pen&&!opt.reduce)for(let [i,f] of s.fx.entries()){
   let age=(s.t-f.b)/.24;if(i%3)continue;save(z.x+z.scale*f.x,z.y+z.scale*f.y);c.globalAlpha=cap(1-age);line(-12-8*age,-5,-17-12*age,3,'#fcdb63',2.8);pop()
  }
  if(!opt.ad){
  let q=M.tip(s,l),warn=[3,4,5,8].includes(w.tips.indexOf(q)),ty=Math.min(h-(opt.bottom||75)+4,z.y+z.size+23);
  let b=Math.max(109,Math.min(331,q.length*(l===1?9.5:16)+23));
  rect(200-b/2,ty-15,b,30,14,warn?stamp:white,warn?'#8d2110':'#ae9267',1);
  label(q,200,ty+.5,16,warn?'#fff':navy,b-11);
  if(s.t-s.stampAt<.8&&!opt.reduce)for(let i=0;i<9;i++)sparkle(160+10*i,ty-20-30*sin(i)*(s.t-s.stampAt),.7,'#ffad00')
  }
 }

 function ending(){
  const cy=room*.585,span=Math.max(110,Math.min(173,(room-100)*.67)),sz=Math.min(142,span),total=opt.reduce?1:cap(s.f/.58);
  const q=Math.round(s.score*(1-(1-total)**3));
  save(200,Math.min(52,room*.149),-.036);
  label(M.title(s,l),0,-6,Math.min(31,room*.105),black,320,white,6);
  label(q+w.pts,0,Math.min(35,room*.105),Math.min(38,room*.13),stamp,210,'white',6);pop();
  for(let i of [0,2,1]){
   let a=s.photos[i],left=i-1;
   let n=sz*(left?.83:.96),ext=i===2?142:30;
   let centre=200+left*116;
   let slide=opt.reduce?1:cap((s.f-i*.07)*4);
   save(centre,cy+Math.abs(left)*6+(1-slide)**3*165,left*.09);
   save();shadow(6,3);rect(-n/2-5,-n*.62-6,n+10,n*1.24+40,2,'#fffdf4');pop();
   rect(-n/2,-n*.62,n,n*1.24,0,'#ffe6bf');
   portrait(a,-n/2,-n*.38,n/W,ext);
   rect(-n*.22,-n*.62-10,n*.44,15,1,i===0?'#ffda4dd9':i===1?'#81d1d0df':'#ef9484d3');
   label(a.z.score+w.pts,0,n*.62+16,20,stamp,n);
   pop()
  }
  if(!opt.reduce&&s.f<1.55)for(let i=0;i<27;i++){
   let a=i*2.399;let v=cap(s.f/1.5);save(200+Math.cos(a)*(70+v*190),cy+sin(a)*145-93*v+182*v*v,a+8*v);rect(-2,-5,4,10,1,['#f8ae18','#2773c7','#d63b26'][i%3]);pop()
  }
 }
 save();c.lineJoin=c.lineCap='round';grid();if(opt.product){
 save(195,h*.5,-.51,.89);shadow(6,5);pen(-194,0,false,false,0,1);pop()
 }else if(s.done)ending();else book();pop()
}
Object.assign(M,{layout,scene,layer});
})(window.Sim);
