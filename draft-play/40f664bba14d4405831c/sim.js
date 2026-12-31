'use strict';
(function(M){
const W=627,T=154,H=W+T,N=W*H,idx=(x,y)=>x+(y+T)*W;
const text=[
 {title:'ヒゲだけ消して！',cta:'フリクションボールノック05を通販で見る',tasks:['ヒゲだけ消して！','まゆ毛を左右に分けて！','髪は真ん中の１本だけ！'],tools:['消す','描く','次へ','完成'],tips:['こすって消す','消しすぎたら描き直せる','指で描き足す','まゆ毛まで消えた！','最後の１本が…！','そこは残して！','すっきり！','描いて戻そう','ヒゲ、増えてる！'],grade:['伝説の落書き職人','きわどい名人芸','大胆なイメチェン','消しすぎ注意報','落書き大増量','ほぼ手つかず'],pts:'点'},
 {title:'Just the beard!',cta:'Shop Pilot FriXion Ball Knock 05',tasks:['Just erase the beard!','Separate my eyebrows!','Keep only the middle hair!'],tools:['Erase','Draw','Next','Finish'],tips:['Rub to erase','Erased too much? Draw it back!','Draw with your finger','My eyebrows!','My last hair…','Keep that bit!','Looking good!','Draw it back','More beard?!'],grade:['Doodle legend','A close shave','Bold makeover','Too clean!','Ink overload','Barely a trim'],pts:' pts'},
 {title:'수염만 지워 줘!',cta:'프릭션 볼 노크 05 보러 가기',tasks:['수염만 지워 줘!','눈썹을 둘로 나눠 줘!','가운데 한 올만 남겨 줘!'],tools:['지우기','그리기','다음','완성'],tips:['문질러서 지워요','많이 지웠다면 다시 그려요','손으로 그려요','내 눈썹!','마지막 한 올이…','거긴 남겨 줘!','깔끔해!','다시 그려 줘','수염이 늘었어!'],grade:['전설의 낙서 장인','아슬아슬한 달인','과감한 변신','너무 지웠어!','낙서 대폭발','그대로인데?'],pts:'점'}
];
const cap=x=>Math.max(0,Math.min(x,1)),snap=v=>Math.round(v*100)/100;
const sounds={rub:.57,draw:.47,click:.62,paper:.58,stamp:.62};
function dab(a,x,y,r,b){
 for(let j=Math.max(-T,Math.floor(y-r));j<=Math.min(W-1,y+r);j++){
 const l=Math.max(0,r*r-(j-y)**2)**.5;
 for(let i=Math.max(0,Math.ceil(x-l)),k=idx(i,j),right=Math.min(W-1,x+l);i<=right;i++,k++){
 const w=cap(r-Math.hypot(i-x,j-y));a[k]=a[k]+(248-a[k])*b*w
 }
 }
}
// Draw the initial ink as individual, reproducible ballpoint strokes.
function template(n){
 const a=new Uint8ClampedArray(N);let seed=4334+n;
 const random=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296},fuzz=r=>r*(random()*2-1);
 function curve(p,r,opacity=.69){
 let prev=null;
 for(let j=0;j<=39;j++){
 let t=j/39,h=1-t,x=h*h*h*p[0]+3*h*h*t*p[2]+3*h*t*t*p[4]+t*t*t*p[6]+fuzz(.74),y=h*h*h*p[1]+3*h*h*t*p[3]+3*h*t*t*p[5]+t*t*t*p[7]+fuzz(.77);
 if(prev){let [u,v]=prev,m=Math.ceil(Math.hypot(x-u,y-v)/1.24);
 for(let i=1;i<=m;i++)dab(a,u+(x-u)*i/m,v+(y-v)*i/m,1.08+r*(.45+.55*Math.sin(Math.PI*t)),opacity)}
 prev=[x,y]
 }
 }
 function stroke(p,num,r,jitter,mirror=true){
 for(let d of (mirror?[false,true]:[false]))for(let i=0;i<num;i++)curve(p.map((v,k)=>(d&&k%2===0?620-v:v)+fuzz(jitter)),r*(1+fuzz(.35)),.38+random()*.33)
 }
 if(n===0){
 // Rumpled fringe, brows, imperial moustache and the huge spiral beard.
 stroke([92,226,5,65,184,157,173,77],21,1.33,24);
 stroke([131,219,117,91,40,137,47,203],15,1.16,25);
 stroke([100,209,173,173,88,115,191,95],19,1.2,21);
 stroke([129,225,85,196,68,133,27,161],14,1.46,14);
 stroke([227,76,224,28,269,20,271,10],2,1.32,9);
 stroke([176,208,199,179,252,156,279,202],21,1.64,12);
 for(let i=0;i<205;i++){
 let ang=i*2.392,scale=Math.sqrt(random()),cx=311+Math.cos(ang)*217*scale,cy=456+Math.sin(ang)*98*scale;
 let rx=36+random()*35,ry=32+random()*26;
 curve([cx-rx,cy, cx-rx*1.5,cy-ry*1.6,cx+rx*1.9,cy-ry*1.3,cx+rx*.74,cy+ry*.25],1.4+random()*1.3);
 curve([cx+rx*.74,cy+ry*.25,cx-rx*.03,cy+ry*1.3,cx-rx*1.6,cy+ry*1.7,cx-rx,cy],1.3+random()*1.12)
 }
 stroke([304,370,229,326,128,458,88,332],40,1.52,18);
 stroke([310,369,231,424,129,403,129,343],13,1.35,17);
 stroke([178,463,288,596,383,562,414,482],15,1.55,30,false)
 }else if(n===1){
 // Side part, one impossibly long connected eyebrow.
 stroke([138,248,71,97,195,-31,369,4],39,1.18,27,false);
 stroke([132,208,176,55,330,150,393,13],38,1.43,26,false);
 stroke([90,164,212,193,364,75,383,9],29,1.18,19,false);
 stroke([408,23,485,32,528,139,463,208],29,1.33,16,false);
 stroke([390,10,386,92,435,105,468,136],23,1.52,19,false);
 stroke([310,229,263,237,243,163,168,213],35,1.68,18);
 stroke([316,224,255,254,184,167,130,217],27,1.46,12);
 stroke([291,231,211,230,219,167,137,231],14,1.53,16)
 }else{
 stroke([174,180,183,157,221,155,262,186],10,1.4,9);
 for(let i of [-4,-3,-2,-1,1,2,3,4]){
 let x=312+i*36,y=53+i*i*4.49;
 stroke([x,y,x+i*26,y-49,x+i*6,-109+Math.abs(i)*16,x+i*26,-108+Math.abs(i)*10],4,2.2,3,false)
 }
 stroke([312,49,282,-39,366,-58,308,-119],3,2.5,2,false)
 }
 return a
}
const pages=[];
function mask(n,x,y){
 if(n===0)return y>=305?0:(y<238&&x>159&&x<458&&y>129?1:2);
 if(n===1)return y>=177&&y<272&&Math.abs(x-310)<39?0:(y>169&&y<267?1:2);
 return y>144?2:Math.abs(x-313)<27?1:0
}
function original(n){
 if(pages[n])return pages[n];
 let a=template(n),base=[0,0,0],areas=new Uint8Array(N);
 for(let i=0;i<N;i++){let k=mask(n,i%W,Math.floor(i/W)-T);areas[i]=k;base[k]+=a[i]}
 return pages[n]={a,base,areas}
}
function fresh(n){
 const source=original(n);
 return {n,a:source.a.slice(),source,version:1,pen:false,hold:false,changed:false,distance:0,seen:0,
 touched:0,x:0,y:0,fx:[],dirty:true,res:null,toolAt:-3,released:-3,stampAt:-3}
}
function init(){return {t:0,born:-2,f:0,done:false,score:0,photos:[],...fresh(0)}}

// Score only the ink still on the page. Re-drawing a lost hair counts.
function assess(s){
 if(!s.dirty)return s.res;
 let {base,a:before,areas}=s.source,tot=[0,0,0],extra=0,center=0,start=0,ends=0;
 for(let k=0;k<N;k++){
  let b=s.a[k];if(!b)continue;
  const q=areas[k];tot[q]+=b;
  if(!before[k]&&q!==0)extra+=b;
  if(s.n===2&&q===1){let y=Math.floor(k/W)-T;if(y< -36)ends+=b;if(y>8&&y<75)start+=b;if(y>=-36&&y<=8)center+=b}
 }
 let removed=cap(1-tot[0]/base[0]),keep=cap(tot[1]/base[1]),other=cap(tot[2]/base[2]);
 if(s.n===1){
   let side=[0,0];
   for(let y=177;y<268;y++)for(let x=122;x<=498;x++)if(Math.abs(x-310)>40)side[+(x>310)]+=s.a[idx(x,y)];
   keep=Math.min(1,keep*1.35,Math.min(...side)/320000)
  }
 if(s.n===2)keep=Math.min(keep,cap(start/47000),cap(ends/53000),cap(center/38000));
 // A strand must connect the root and the tip, not just three separate dots.
 if(s.n===2&&keep>0){
  let prev=new Uint8Array(57),curr=new Uint8Array(57),depth=0;
  for(let y=56;y>=-120;y--){
    let hit=false;
    for(let j=2;j<55;j++){
     let live=s.a[idx(j+285,y)]>=65;
     curr[j]=live&&(y>=28||prev[j-2]||prev[j-1]||prev[j]||prev[j+1]||prev[j+2])?1:0;
     if(curr[j])hit=true
    }
    if(hit)depth=56-y;
    let tmp=curr;curr=prev;prev=tmp
  }
  keep=Math.min(keep,cap(depth/118))
 }
 let pass=cap((removed-.015)/.98);
 let original=cap(keep*1.13),sides=cap(other*1.14);
 const detail=cap((extra/255-1400)/16000);
 let score=Math.round(100*pass*(.19+.56*original+.25*sides)*(1-.67*detail));
 const reaction=extra>2300000||tot[0]>base[0]*1.03?4:keep<.44||other<.57?3:score>=94?0:score>=70?1:removed<.13?5:2;
 s.dirty=false;
 return s.res={score,keep:snap(keep),other:snap(other),removed:snap(removed),extra:Math.round(extra/255),reaction}
}
function tool(s,pen,se){
 if(s.done||s.pen===pen)return;
 up(s);s.pen=pen;s.toolAt=s.t;se('click',pen?1.04:.91)
}
function down(s,x,y,se){
 if(s.done||s.hold||x< -40||x>W+40||y< (s.n===2?-150:-18)||y>W+10)return;
 s.hold=true;s.x=x;s.y=y;s.trail=0;s.tone=-1;s.side=x>410?-1:1;
 if(s.pen){dab(s.a,x,y,5.2,.93);s.changed=s.dirty=true;s.version++;se('draw',1.02);s.tone=s.t}
}
function rub(s,x,y,amount){
 let r=[66,47,47][s.n];
 for(let j=Math.max(-T,Math.floor(y-r));j<=Math.min(W-1,y+r);j++){
  let dy=j-y,max=(Math.max(0,r*r-dy*dy))**.5;
  for(let i=Math.max(0,Math.ceil(x-max)),k=idx(i,j),end=Math.min(W-1,x+max);i<=end;i++,k++){
   let v=s.a[k];if(!v)continue;
   const q=((i-x)**2+dy*dy)/(r*r),h=Math.min(1,(1-q)*2);
   s.a[k]=Math.max(0,v-amount*h*h*(.9+.2*((k*17)%19)/19))
  }
 }
}
function move(s,x,y,se){
 if(!s.hold)return;
 const dx=x-s.x,dy=y-s.y,len=Math.hypot(dx,dy);
 if(len<.45)return;
 const m=Math.ceil(len/(s.pen?2.1:8));
 for(let j=1;j<=m;j++){
 let px=s.x+dx*j/m,py=s.y+dy*j/m;
 if(s.pen)dab(s.a,px,py,5.25+.37*Math.sin((s.trail+len*j/m)*.082),.85);
 else rub(s,px,py,6.8*len/m)
 }
 s.x=x;s.y=y;s.trail+=len;s.distance+=len;s.touched=s.t;
 if(s.trail>4||s.pen)s.changed=true;
 s.version++;s.dirty=true;
 if(!s.pen){
  let near=false,r=[66,47,47][s.n];
  for(let j=0;j<20;j++){let a=Math.PI*j/10,u=Math.round(x+Math.cos(a)*r*1.13),v=Math.round(y+Math.sin(a)*r*1.13);
    let k=idx(u,v);if(u>=0&&u<W&&s.source.areas[k]>0&&s.a[k]>100){near=true;break}}
  if(near)s.warning=s.t
 }
 if(s.t-s.tone>(s.pen?.097:.112)){s.tone=s.t;se(s.pen?'draw':'rub',.95+Math.sin(s.trail*.032)*.089+Math.min(.15,len/110))}
 if(s.fx.length<15)s.fx.push({x,y,b:s.t})
}
function up(s){if(!s.hold)return;s.hold=false;s.released=s.t;let r=assess(s);if(r.score>92&&!s.seen){s.stampAt=s.t;s.seen=1}}
function advance(s,se){
 if(s.done||!s.changed)return;
 up(s);let z=assess(s);
 s.photos.push({n:s.n,a:s.a,version:s.version,z});s.born=s.t;s.f=0;
 if(s.n===2){
 s.score=Math.round(s.photos.reduce((a,v)=>a+v.z.score,0)/3);s.done=true;se('stamp',1)
 }else{Object.assign(s,fresh(s.n+1));se('paper',s.n===1?1:1.12)}
}
function step(s){s.t+=1/120;s.f=s.t-s.born;while(s.fx[0]&&s.t-s.fx[0].b>.23)s.fx.shift()}
function tip(s,l){
 const v=text[l].tips;if(!s.changed&&!s.pen)return v[0];
 let r=s.res;if(s.pen)return v[2];if(!r)return v[0];
 if(r.reaction===4)return v[s.n?7:8];
 if(r.keep<.44)return v[s.n===2?4:3];if(r.other<.57)return v[5];
 if(r.score>=94)return v[6];
 return v[1]
}
function title(s,l){
 let list=s.photos.map(r=>r.z.reaction),z=s.score>=94?0:list.includes(4)?4:list.includes(3)?3:list.filter(r=>r===5).length>=2?5:s.score>=70?1:2;
 return text[l].grade[z]
}
function summary(s,l){return title(s,l)+'　'+s.score+text[l].pts}
function hint(s,l){return s.done?summary(s,l):[s.n+1+'/3',text[l].tasks[s.n],tip(s,l)].join(' ')}
Object.assign(M,{text,init,W,T,H,step,tool,down,move,up,advance,hint,tip,assess,summary,title,sounds,cue:'click'})
})(typeof module==='object'?module.exports:window.Sim={});
