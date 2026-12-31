'use strict';
(function(root){
const text=[
 {title:'パチパチ！アヒルのおふろ',hint:'子アヒルの後ろで、泡を弾けさせよう',cta:'爆汗湯 塩の湯を公式サイトで見る',num:'羽',goal:'おかあさんのもとへ',tap:'うしろをタップして押そう',clear:'会えた！',oops:'ゆずにコツン！',direct:'後ろをねらおう',second:'秒',label:'羽 到着',rank:['おふろで寄り道','はじめてのお迎え','アヒルの案内役','伝説のおふろ番'],pts:'点'},
 {title:'Pop! Duck bath',hint:'Make bubbles behind the duckling',cta:'See Bakkanto bath salts',num:'',goal:'Get to Mom!',tap:'Tap behind the duckling',clear:'Together!',oops:'Yuzu bump!',direct:'Aim behind the duck',second:'s',label:' home',rank:['Long bath','First reunion','Duckling guide','Bath legend'],pts:'pts'},
 {title:'톡톡! 오리 목욕탕',hint:'아기 오리 뒤에 거품을 내요',cta:'폭한탕 소금 목욕제 보기',num:'마리',goal:'엄마에게로',tap:'뒤쪽을 톡톡 눌러 주세요',clear:'만났다!',oops:'유자에 콩!',direct:'뒤를 노려요',second:'초',label:'마리 도착',rank:['목욕 중','첫 만남','오리 길잡이','목욕의 전설'],pts:'점'}];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),tau=2*Math.PI,dt=1/120,sec=18;
const starts=[224,104,267,100,230,137],ends=[190,279,114,251,164,236];
function layout(s){
 const i=s.count%6;
 s.duck={x:starts[i],y:506,r:27,vx:0,vy:0,a:i%2?1.88:-2.08};
 s.mom={x:ends[i],y:217,r:45,vx:0,vy:0};
 let points=[[[84,375],[310,332]],[[130,308],[282,425]],[[186,358],[282,297],[93,433]],[[84,313],[228,332],[282,445]],[[117,348],[240,399],[276,274]],[[155,325],[303,378],[94,440]]][i];
 s.fruit=points.map(([x,y],n)=>({x,y,vx:0,vy:0,r:25+(n%2)*4,a:n*4+i*.7,x0:x,y0:y}));
 s.born=s.age;s.waves=[];s.hintUntil=0;s.bump=0;s.kiss=0;s.advanced=0;
}
function init(){let s={started:false,done:false,age:0,count:0,score:0,down:false,keyMode:false,px:230,py:565,lastPop:-40,lastWave:-70,waves:[],history:[]};layout(s);return s}
function move(s,x,y){s.px=clamp(x*390,32,358);s.py=clamp(y*694,117,619);s.keyMode=false}
function start(s,se){if(s.done)return;if(!s.down&&!s.kiss&&(s.emit==null||s.age-s.emit>=5)){s.ex=s.px;s.ey=s.py;push(s,se)}s.down=true;s.started=true}
function up(s){s.down=false}
function key(s,k,dt){s.keyMode=true;s.px=clamp(s.px+230*dt*(k.has('ArrowRight')-k.has('ArrowLeft')),32,358);s.py=clamp(s.py+300*dt*(k.has('ArrowDown')-k.has('ArrowUp')),117,619);s.down=k.has(' ')||k.has('Enter')}
function edge(o){
 for(let [k,v,lo,hi] of [['x','vx',29+o.r,361-o.r],['y','vy',119+o.r,621-o.r]]){
  if(o[k]>hi||o[k]<lo){o[k]=clamp(o[k],lo,hi);o[v]*=-.48}
 }
}
function couple(a,b){
 let x=a.x-b.x,y=a.y-b.y,d=Math.hypot(x,y)||.01,reach=a.r+b.r;
 if(d>=reach)return 0;x/=d;y/=d;let depth=reach-d;
 a.x+=x*depth*.55;a.y+=y*depth*.55;b.x-=x*depth*.45;b.y-=y*depth*.45;
 let v=Math.max(0,-x*(a.vx-b.vx)-y*(a.vy-b.vy));
 a.vx+=.88*v*x;a.vy+=.88*v*y;b.vx-=.74*v*x;b.vy-=.74*v*y;return v
}
function push(s,se){
 const d=s.duck;let x=s.px,y=s.py,dist=Math.hypot(d.x-x,d.y-y);
 if(dist<25){x=d.x+(x-d.x)*.3;y=d.y+34}
 s.waves.push({x,y,t:s.age,hit:0});
 if(s.age-s.lastPop>15){se('pop',.91+.036*(s.age%7));s.lastPop=s.age}
 if(s.age-s.lastWave>46){se('wave',.91+.025*(s.age%8));s.lastWave=s.age}
 s.emit=s.age;
}
function step(s,se=()=>{}){
 if(!s.started||s.done)return;
 ++s.age;
 if(s.kiss&&s.age-s.kiss>=115)layout(s);
 const d=s.duck,m=s.mom,t=s.age/120;
 let actors=[d,...s.fruit];
 if(!s.kiss&&s.down&&(s.emit==null||s.age-s.emit>=16||s.age-s.emit>=8&&Math.hypot(s.px-s.ex,s.py-s.ey)>19)){s.ex=s.px;s.ey=s.py;push(s,se)}
 while(s.waves.length&&s.age-s.waves[0].t>126)s.waves.shift();
 if(!s.kiss&&s.count>=2)m.x=ends[s.count%6]+Math.sin((s.age-s.born)*dt*1.56)*31;
 if(!s.kiss){
 for(let i=0;i<actors.length;i++){
   let b=actors[i];
   for(let w of s.waves){
    if((w.hit>>i)&1)continue;
    let x=b.x-w.x,y=b.y-w.y,r=Math.hypot(x,y)||.01,front=(s.age-w.t)*dt*590;
    if(front+b.r>r){w.hit|=1<<i;let impulse=Math.max(0,1-(r-23)/152)**1.5*(i?69:215);
     b.vx+=x/r*impulse;b.vy+=y/r*impulse
    }
   }
   if(i){b.vx+=(b.x0-b.x)*dt*4.2+Math.sin(t*3+i)*.37;b.vy+=(b.y0-b.y)*dt*4.2;b.a+=.0006*b.vx}
   let drag=i?.979:.976,v=Math.hypot(b.vx,b.vy);drag*=Math.min(1,312/(v||1));
   b.vx*=drag;b.vy*=drag;b.x+=b.vx*dt;b.y+=b.vy*dt;edge(b);
   for(let j=0;j<i;j++){let hit=couple(actors[j],b);if(!j&&hit>77&&s.age-s.bump>48){s.bump=s.age;se('wave',1.25)}}
 }
 let v=Math.hypot(d.vx,d.vy),a=v>20?Math.atan2(d.vx,d.vy):Math.atan2(m.x-d.x,m.y-d.y);
 let turn=a-d.a;d.a+=Math.atan2(Math.sin(turn),Math.cos(turn))*.105;
 if(d.y<447){s.advanced=1;s.hintUntil=0};
 if(!s.advanced&&s.age-s.born>210&&s.age-s.born<216)s.hintUntil=s.age+184;
 if(Math.hypot(d.x-m.x,d.y-m.y)<d.r+m.r+3){
   s.kiss=s.age;s.count++;s.score=100*s.count;s.history.push({at:s.age,x:d.x,y:d.y});se('wave',1.4);se('pop',1.33);
 }
 }else{
    d.vx=d.vy=0;d.a+=Math.atan2(Math.sin(.58-d.a),Math.cos(.58-d.a))*.087
 }
 if(s.age>=120*sec)s.done=true
}
function scoreName(s,l){return text[l].rank[s.count>=6?3:s.count>=2?2:s.count]}
function summary(s,l){return scoreName(s,l)+'　'+s.count+text[l].label+' · '+s.score+text[l].pts}
const api={init,move,start,key,step,up,sec,scoreName,summary,text,cue:'pop',sounds:{pop:.5,wave:.42},status:(s,l)=>s.done?summary(s,l):s.started?Math.ceil(sec-s.age/120)+text[l].second+' '+s.count+text[l].label+(s.kiss?' '+text[l].clear:''):text[l].hint};
if(typeof module!=='undefined')module.exports=api;else root.Sim=api;
})(this);
