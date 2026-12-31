'use strict';
window.scene=function(c,s,H,paper,cats,l,opt={}){
const M=Sim,w=M.text[l],t=s.t,F=s.f,mode=s.mode,ad=opt.ad,rest=opt.reduce,pi=Math.PI,sin=Math.sin,cos=Math.cos,
clamp=v=>Math.max(0,Math.min(1,v)),smooth=z=>clamp(z)**2*(3-2*clamp(z)),navy='#142440',gold='#ffbf40',ink='#663619',idle=rest?0:t;
const gradient=(x,y,u,v,...colors)=>{let g=c.createLinearGradient(x,y,u,v);colors.forEach((a,i)=>g.addColorStop(i/(colors.length-1),a));return g};
const save=(x=0,y=0,rot=0,scale=1)=>{c.save();c.translate(x,y);if(rot)c.rotate(rot);if(scale!==1)c.scale(scale,scale)},pop=()=>c.restore();
const shadow=(r=0,dy=0,a=.34)=>{c.shadowColor='rgba(41,21,9,'+a+')';c.shadowBlur=r*1.6;c.shadowOffsetY=dy*1.6};
function rect(x,y,b,h,r,fill,line,n=1){c.beginPath();c.roundRect(x,y,b,h,r);if(fill){c.fillStyle=fill;c.fill()}if(line){c.lineWidth=n;c.strokeStyle=line;c.stroke()}}
function path(str,col,edge,sw=1){let p=new Path2D(str);if(col){c.fillStyle=col;c.fill(p,'evenodd')}if(edge){c.strokeStyle=edge;c.lineWidth=sw;c.stroke(p)}}
function oval(x,y,u,v,col,rot=0){c.fillStyle=col;c.beginPath();c.ellipse(x,y,u,v,rot,0,pi*2);c.fill()}
function label(str,x,y,z,color='#fff',max=351,outline='',stroke=3){
 c.textAlign='center';c.textBaseline='middle';c.font='1000 '+z+'px "Yu Gothic","Meiryo",system-ui,sans-serif';c.lineJoin='round';
 if(outline){c.lineWidth=stroke;c.strokeStyle=outline;c.strokeText(str,x,y,max)}
 c.fillStyle=color;c.fillText(str,x,y,max)
}
function paw(x,y,a,col){save(x,y,-.13,a);for(let i=0;i<4;i++)oval((i-1.5)*6,-4+(i%3?0:3),2.4,3.8,col,(i-1.5)*.3);
path('M-7 8 Q-11 6 -5 1 Q0 -5 5 1 Q12 7 6 9 Q4 10 0 8 Q-3 8 -7 8',col);pop()}
function pic(id,x,y,n,tilt=0){let d=cats.width/4;save(x,y,tilt);c.drawImage(cats,id%4*d+1.5,Math.floor(id/4)*d+2,d-3,d-4,-n/2,-n/2,n,n);pop()}
function tex(id,x,y,b,h,half=-1){let d=paper.width/2;c.drawImage(paper,id%2*d+2,Math.floor(id/2)*d+2+(half===1?d/2:0),d-4,(half<0?d:d/2)-4,x,y,b,h)}
function badge(x,y,b,h,fill=navy){save();shadow(5,2,.22);rect(x-b/2,y-h/2,b,h,h/2,fill,'#ffd576',1.3);pop()}
function sparkle(x,y,q,col){save(x,y,.14,q);path('M0 -12Q1 -1 9 0Q1 1 0 12Q-1 1 -9 0Q-1 -1 0 -12',col);pop()}
function scissors(x,y,angle,isPaper,hold,forward,z=1,wide){
 save(x,y);c.scale(forward?z:-z,z);c.rotate(angle);c.lineJoin='round';
 const open=isPaper?(wide??(.15+.133*cos((s.mile||0)*.162))):0;
 const metal=gradient(0,-12,1,14,'#60564e','#f5eee8','#a49c95','#fffdfa','#817e7b');
 const white=gradient(0,-40,3,36,'#fffaf4','#d0c9c5','#fffaf9','#e5dfd8','#b6aea8');
 save(0,3);shadow(6,4,.48);
 path('M2 0 L82 -10 Q105 -15 133 -19 L133 17 L84 11 Z','#36251745');pop();
 if(!isPaper&&hold){path('M8 -2L-4 0L0 4L10 7Z',metal,'#5d5148',.8)}
 for(let j of [-1,1]){
  save(78,0,-open*j);c.scale(1,j);
  path('M-76 0 Q-79 -1 -74 -3 L-6 -11 Q8 -12 25 1 L17 7 L0 9 Z',metal,'#726760',1);
  path('M-74 0 L-2 -8 L-8 -5 Z','#ffffffbd');
  path('M9 0 C27 2 26 9 44 7 C91 -1 120 -2 106 28 C98 45 53 39 42 28 C31 18 28 14 6 12Z M48 18 C48 9 95 5 96 16 C99 32 61 33 48 18','rgba(87,79,75,.75)','#776d66',1.4);
  save(0,-2);
  let ring=new Path2D('M4 0 C24 -2 34 9 44 5 C91 -3 120 0 106 27 C98 44 58 41 42 27 C32 18 29 13 5 11Z M46 17 C48 8 95 4 96 15 C99 32 61 32 46 17Z');
  c.fillStyle=white;c.fill(ring,'evenodd');c.strokeStyle='#fffaf3';c.lineWidth=1;c.stroke(ring);
  let rubber=new Path2D('M39 15C42 0 105 -7 103 16 C102 43 39 34 39 15Z M47 16 C47 8 96 3 95 16 C93 31 47 26 47 16Z');
  c.fillStyle=gradient(36,0,58,31,'#79736d','#393635','#211f20','#55514f');c.fill(rubber,'evenodd');c.strokeStyle='#342e2c';c.stroke(rubber);pop();pop()
 }
 save(78,0,-open);
 path('M-70 -4 L-6 -12 Q5 -12 19 -2 L10 9 L-4 10 L-21 6 L-66 1Z',white,'#8d837e',1);
 path('M-65 -4 L-5 -11 L3 -9 L-40 -4 Z','#fffaf8');
 oval(0,0,7.4,7.4,'#685e59');oval(0,-.7,6.8,6.8,metal);oval(0,-.7,3.2,3.2,'#91847e');
 rect(11,-7,19,11,4,'#928b86','#aca6a0');rect(12+(hold&&!isPaper?0:6),-8,12,11,3,'#423d3a','#141312',.6);
 for(let i=0;i<3;i++)rect(15+(hold&&!isPaper?0:6)+i*3,-6,.8,6,.4,'#aaa59f');pop();
 if(hold&&!isPaper){oval(0,1,9,8,'#ffcb4b49');sparkle(-2,0,.8,'#fff4bf')}
 pop()
}
function layer(id,key,fn){
 if(!opt.layers)return fn();
 let src=opt.layers[id],d=Math.max(.75,Math.min(2,c.canvas.width/390));
 if(!src||src.key!==key||src.h!==H||src.d!==d){
  const out=document.createElement('canvas');out.width=Math.ceil(390*d);out.height=Math.ceil(H*d);
  let orig=c;c=out.getContext('2d');c.scale(d,d);c.lineJoin='round';c.lineCap='round';
  if(id==='box')c.translate(0,H/2);fn();c=orig;
  src=opt.layers[id]={key,h:H,d,img:out}
 }
 c.drawImage(src.img,0,id==='box'?-H/2:0,src.img.width/d,src.img.height/d)
}
function desk(){
 tex(1,0,0,390,H);
 c.fillStyle=gradient(0,0,380,H,'#002b3144','#ffffda30','#fff8e333','#144f5140');c.fillRect(0,0,390,H);
 save();shadow(10,9,.36);
 for(let i=0;i<26;i++){
 let a=i*2.389,rad=9+Math.sqrt(i)*16;
 let x=12+rad*cos(a),y=4+rad*sin(a)*1.44;if(x< -23||y< -24)continue;
 save(x,y,a+.05*sin(idle*1.6+i));
 oval(0,0,11,19,gradient(-11,2,13,-5,'#426020','#96b93b','#588418'));path('M0 17L-1 -14L1 6Z','#dfee818c');pop()
 }pop();
 if(!ad){
 save(298,-6);shadow(10,7);rect(28,-10,38,56,16,'#d2ba97');oval(0,0,49,49,'#fdf1d8');shadow();oval(0,0,42,42,'#aa7852');oval(0,0,39,39,gradient(0,-12,0,42,'#2a150d','#794023'));oval(-12,25,19,2,'#ffffff4a',.25);pop();
 }
}
function sticker(){
 save(103,-84,-.14);shadow(3,2,.4);rect(-62,-41,124,82,4,gradient(0,-38,2,37,'#fffef0','#eadfce','#fff8ec'));
 shadow();rect(-57,-36,114,72,2,null,'#875b43aa',.6);
 oval(-29,-8,23,23,'#753d25');oval(-29,-8,21,21,'#f2e7d8');paw(-29,-7,1.42,'#794630');
 for(let i=0;i<29;i++)rect(-44+i*3,19,(i*31%7)/4+.6,11,0,ink);
 label('0'+(s.n+1),26,-9,29,'#74391e');pop();
 save(322,-104,.06);rect(-21,-20,42,40,3,null,'#98361bbe',2);path('M-12 12 V-10 M-18 -3L-12 -11L-6 -3 M12 12 V-10M6 -3L12 -11L18 -3M-15 13H15',null,'#98361bbe',3.1);pop()
}
function strips(a,y,b,color,layer=0){
 for(let i=0;i<100;){let e=i+1;while(e<100&&s.cuts[e]===s.cuts[i])e++;
 if(s.cuts[i]){
 let x=a+b*i/100,u=(e-i)*b/100;
 let d=3+1.5*sin(i);rect(x,y-d*.4,u,d+1,.6,color);
 rect(x,y+d*.6,u,1.4,.45,'#fff4dbca');
 if(!layer){save(x+u,y);c.scale(s.dir>0?1:-1,1);if(s.dir<0)c.translate(u,0);
 let sz=Math.min(u,41);save(0,0,0,sz/42);
 path('M-42 -1Q-30 -1 -16 -14Q-9 -19 0 0Q-13 -6 -42 -1',gradient(0,-18,0,2,'#ba6b24aa','#fffbeaeb','#d67d4088'),'#fff1d3',.9);pop();pop()}
 }i=e}
}
function arrow(x,y,b){
 save(x,y);let v=rest?.5:.5+.5*sin(3.5*t-1);
 rect(-b/2,-2,b,4,2,'#fff8');rect(-b/2,-1.5,b*v,3,2,gold);
 save(-b/2+b*v,0);path('M-7 -9L3 0L-7 9',null,navy,5);path('M-7 -9L3 0L-7 9',null,'#ffe183',2.5);pop();pop()
}
function flap(j,z){
 const height=151,co=cos(pi*z*.92),sn=sin(pi*z*.92);
 save(195,j*height);c.scale(1+sn*.085,co||.001);c.translate(-195,j<0?height:-height);
 save();rect(16,j<0?-height:0,358,height,4,'#dbad77');c.clip();tex(0,16,j<0?-height:0,358,height,j<0?0:1);
 if(co>0){
 if(j<0)sticker();
 else {save(294,76,.05);paw(24,-13,1.05,'#91512c99');paw(2,16,1.05,'#91512c99');paw(-26,42,.96,'#91512c99');pop()}
 let y=j<0?-26:0;
 rect(15,y,360,26,0,gradient(11,0,369,0,'#fff7cf70','#d5792148','#fff1cd99','#c8773645','#fff6d995'),'#fffaddbb',.7);
 for(let i=0;i<16;i++){
  let x=16+(i*57)%349;save(x,y);path('M0 0L4 0L13 26L8 26Z',i%4?'#fffbe322':'#fffde68b');pop()
 }
 }else rect(16,-height,358,302,0,'#72380a3b');
 rect(16,j<0?-height:0,358,height,5,gradient(15,0,373,0,'#81471d7f','#ffffff00','#ffffff00','#ffffff00','#5a290e45'));
 c.fillStyle='rgba(69,26,7,'+(sn*.29)+')';c.fillRect(16,-height,358,302);pop();
 rect(16,j<0?-height:0,358,height,4,null,'#fff1be9e',1);
 rect(17,j<0?-1:0,356,1,0,'#804514');pop()
}
function bag(i){
 let z=mode==='reveal'?smooth(F/.55):0,k=i===s.choice,x=113+i*164,top=-57,clipped=s.choice===i;
 save(x+(i?1:-1)*z*302,z*(k?316:142),z*(i?.42:-.42));shadow(7,6,.55);rect(-74,-96,148,204,3,'#ddd3b3');shadow();
 save();rect(-74,-97,148,203,2,'#f2d3aa');c.clip();tex(i+2,-74,-97,148,203);
 rect(-74,-97,148,203,0,gradient(-74,0,74,1,'#6a391980','#fff4','transparent','#fff2','#67321c52'));
 rect(-74,-97,148,17,0,'#ffffff78');rect(-74,93,148,13,0,'#fff6dc5e');
 for(let j=0;j<35;j++)rect(-72+j*4.2,-94,1.1,10,0,'#ffffff8a');
 oval(0,24,52,52,'#fff1dce6');oval(0,24,47,47,'#fffaf4');
 pic([[12,13],[14,13],[12,14],[15,15]][s.n][i],0,24,77,i?.1:-.12);
 if(s.n===3){save(0,67);rect(-28,-14,56,24,9,navy);if(!i){for(let j=-1;j<2;j++){save(12*j,-1,.3);rect(-3,-8,6,15,3,gold);pop()}}else paw(0,-3,.88,gold);pop()}
 rect(-74,top-8,148,16,1,'#fffceddb');
 for(let a=-73;a<74;a+=13)rect(a,top,7,1.7,1,navy);
 if(clipped)strips(-74,top,148,navy,1);
 pop();
 if(z>0&&k){save(0,-60-133*z,-z);tex(i+2,-74,-35,148,36);pop()}
 pop()
}
function cardboard(z){
 save();shadow(14,14);rect(14,-151,362,310,8,'#7c4120');shadow();
 rect(15,-151,360,305,6,gradient(12,-148,15,148,'#723612','#d28c49','#9b5527'));tex(0,19,-146,352,293);
 rect(19,-146,352,293,0,'#51260d52');
 path('M19 -146L371 -146L343 -120L47 -120Z','#4c220ca5');path('M19 -146L47 -120V118L19 147Z','#51250b55');path('M371 -146L343 -120V118L371 147Z','#4c220c77');
 path('M19 147L47 118H343L371 147Z','#ffbf734d');rect(47,-120,296,238,1,gradient(0,-120,1,128,'#3312006b','transparent','transparent','#ffdda031'));
 if(s.n>0&&(mode==='paper'||mode==='open'||mode==='reveal'&&F<.57)){bag(0);bag(1)}
 flap(-1,z);flap(1,z);
 if(mode==='open'&&F<.09)strips(16,0,358,'#331a0e');
 if(z>.5){rect(16,146,358,7,2,'#c58950','#ffe0a5');for(let i=0;i<88;i++)rect(19+i*4,147,2.6,4,1,'#6c3a1f')}
 pop()
}
function burst(x,y,age,large){
 if(rest||age<0||age>1)return;
 save(x,y);c.globalAlpha*=1-age*age;
 for(let a=0;a<(large?52:15);a++){
 let i=a*2.4,v=(large?220:106)*(1-(a%5)*.1)*(1-(1-age)**3),u=sin(i)*v,h=cos(i)*v+145*age**2;
 if(a%3) {save(u,h,i+age*9);rect(-2,-5,4,10,1,['#fff5c3','#ffa124','#ea542b','#fffffe','#62f2e9'][a%5]);pop()}
 else sparkle(u,h,.45+.46*sin(6*age)**2,'#fff4a6')
 }pop()
}
function arrivals(sec){
 let toy=s.toy;
 if(sec<1.1){
 let a=smooth((sec-.18)/.71),b=smooth(sec/.23);
 let x=195+((s.choice<0?0:s.choice?83:-83)*(1-a))+a*49;
 let y=16-356*a;
 save(x,y,(a-.5)*.7);shadow(8,6);pic(toy,0,0,127*b);pop();burst(x,y,sec*.99,false)
 }
 for(let i=0;i<s.party.length;i++){
 let dt=sec-M.land(s,i),id=s.party[i],big=id>=8,[x,y,n]=M.pos(s,i);
 if(dt<-(big?.56:.39))continue;
 let a=smooth(1+dt/(big?.56:.39)),bounce=dt>0&&!rest?sin(22*dt)*Math.exp(-7*dt):0,side=(i+s.n)%2?1:-1;
 let X=195+x+(big?0:side*(428-side*x)*(1-a)),Y=y-71*sin(pi*a)-(big?(1-a)*500:0);
 if(big&&a<1){c.fillStyle='#37221245';c.fillRect(-20,-H/2,430,H)}
 save(X,Y,side*(1-a)*.52+sin(idle*3.1+i)*.03);
 oval(0,n*.31,n*.41*a,n*.16*a,'#300b0159');c.scale(1+.1*bounce,1-.15*bounce+.008*sin(idle*4+i));
 shadow(5,4);pic(id,0,0,n*(1+.18*sin(pi*a)));shadow();
 if(big){pic(15,0,-n*.4,106,.08);sparkle(34,-n*.51,.93+.2*sin(idle*5),'#fffbdf')}
 pop();burst(X,Y,dt,big)
 }
}
function play(){
 let z=mode==='tape'?0:mode==='open'?smooth((F-.08)/.46):1;
 let leave=mode==='next'?smooth(F/.41):0,enter=s.n&&mode==='tape'?1-smooth(F/.32):0;
 let dt=s.n===3&&mode==='reveal'?F-M.land(s,6):-1;
 let impact=dt>0&&!rest?9*sin(dt*36)*Math.exp(-dt*6):0;
 save(leave*-476,(ad?0:enter)*-H*.8+impact,-leave*.09);
 if((mode==='tape'&&!enter)||mode==='reveal'&&F>.58||mode==='paper'&&!s.progress){
  layer('box',mode+s.n,()=>cardboard(z));
 }else cardboard(z);
 if(mode==='tape')strips(16,0,358,'#331a0e');
 if(['reveal','next'].includes(mode))arrivals(mode==='next'?5:F);
 let pp=mode==='paper';
 if(pp||mode==='tape'){
 let [a,b,y]=M.band(s),chosen=s.choice;
 let x=s.x;
 if(!s.hold){
  let ix=s.cuts.indexOf(0);
  x=a+(ix+1)*b/100;
  if(pp&&chosen===-1)x=42;
  if(!ad){
   if(pp&&chosen===-1){arrow(113,y,94);arrow(277,y,94)}
   else if(!s.progress)arrow(194,y,191);
   else{let gap=s.cuts.indexOf(1,ix);if(gap===-1)gap=100;arrow(a+b*(gap+ix)/200,y,Math.max(8,(gap-ix)*b/100))}
  }
 }
 const held=s.hold,face=held?!s.flip:x<230;
 if(pp&&!held&&chosen<0){scissors(116,130,.19,true,false,true,.79,.16+.09*sin(6*idle))}
 else scissors(x,held?y:y+3*sin(idle*4),.46+(held?.02*sin(s.mile)+.32*smooth(((face?x:390-x)-158)/166):.12),pp,held,face,pp?.86:1.03);
 if(held&&s.progress)sparkle(x,y,.7+.3*sin(s.mile/3),'#fff8c4')
 }else if(mode==='open'&&F<.19){let k=smooth(F/.19);scissors(s.x+(s.flip?-1:1)*k*115,75*k,.78-k*.22,false,false,!s.flip,1-k*.55)}
 pop()
}
function hud(){
 let score=s.score.toLocaleString('en-US'),safe=Math.max(31,opt.safe||33);
 let bw=Math.max(101,score.length*17+53),recent=s.points.at(-1),hit=!rest&&recent?1+.06*sin(clamp((t-recent.time)*3.6)*pi):1;
 save(12+bw/2,safe,0,hit);badge(0,0,bw,43);paw(24-bw/2,0,1.03,gold);label(score,17,0,25,'#fff',bw-51);pop();
 let y=safe+48;let num=(s.n+1)+' / 4';badge(45,y,64,30);label(num,45,y,16);
 if(s.count){badge(125,y,84,30);label(s.count+w.units,125,y,16,'#fff1bd')}
 const hint=M.hint(s,l);
 if(hint){
 let y=Math.min(H-34,H*.5+Math.min(242,177+H*.066));
 let size=Math.min(346,Math.max(203,Array.from(hint).length*(l===1?11:20)+54));
 badge(195,y,size,46);
 label(hint,195,y,20,mode==='reveal'?'#ffcf61':'white',size-24)
 }
 if(s.count&&!ad&&H>585){
  let shown=s.seen.slice(-8),n=Math.min((H/2-175)*.37,54);
  let b=Math.min(n,303/shown.length);
  for(let i=0;i<shown.length;i++){let x=195+(i-(shown.length-1)/2)*b;pic(shown[i],x,H/2-169-n*.5,n,.03*sin(idle*3+i))}
 }
 for(let p of s.points){
 let d=t-p.time;save(p.x,H/2+p.y-56*d,0,rest?1:1+.23*sin(clamp(d*4)*pi));c.globalAlpha=1-clamp((d-.68)*3);
 label((p.type==='combo'?w.combo+' ':'')+'+'+p.value.toLocaleString('en-US'),0,0,p.type==='combo'?21:p.value>10000?40:29,'#ffe061',288,navy,5);pop()
 }
}
function ending(){
 const room=opt.room||H,top=opt.safe||0,base=room*.52+12,sm=room<322;
 const a=Math.min(247,Math.max(65,room-165)),g=s.seen.at(-1);
 let y=room*.55+7;
 save(195,y);
 for(let i=0;i<19;i++){save(0,0,2*pi*i/19+idle*.072);path('M0 0L-23 -308H23Z','#fff4c349');pop()}
 shadow(8,6);pic(g,0,0,a,.025*sin(idle*3));shadow();pic(15,0,-a*.38,a*.4,.1);
 for(let i=0;i<8;i++){let r=i%4,x=(i<4?-1:1)*(a*.41+32+(r%2)*12);pic(i,x,(r-1.5)*a*.242,a*.34,.12*sin(i+idle*2))}
 if(!rest)burst(0,0,F,true);pop();
 let score=s.score.toLocaleString('en-US')+w.points;
 label(M.winner(s,l),195,Math.max(22,y-a*.58-42),sm?21:26,'#fff',opt.guide?345:218,navy,4);
 label(score,195,Math.max(53,y-a*.58-10),sm?30:39,'#ffcb3c',264,navy,6);
 const note=s.count+w.units+'　'+w.try;
 badge(195,room-21,320,34);label(note,195,room-21,17,'#fff',299)
}
c.save();c.lineJoin='round';c.lineCap='round';layer('table','a',desk);
if(opt.hero){save();shadow(9,10);scissors(55,H/2-76,.47,false,false,true,1.76);pop();}else if(s.done)ending();else{
 save(0,H/2);play();pop();if(!ad)hud()
}c.restore()
};
