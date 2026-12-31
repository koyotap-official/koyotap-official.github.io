'use strict';
(function(root){
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)), HW=53,HH=21.2;
const text=[
 {title:'おそうじしたら、何が出る？',prep:'なでて毛束を起こそう',go:'そうじへ',hint:'指でなぞって、奥へ進もう',cta:'ウェーブ 36枚入を公式で見る'},
 {title:'Sweep & Discover',prep:'Swipe to fluff the fibers',go:'Sweep',hint:'Swipe to sweep ahead',cta:'Wave · 36 sheets (JP)'},
 {title:'청소하면 뭐가 나올까?',prep:'쓸어서 섬유를 세워요',go:'청소하기',hint:'쓸어서 앞으로 가세요',cta:'웨이브 36매 보기 (일본어)'}
];
const sleep=()=>{}, END=4410,base=551;
const band=h=>Math.min(93,h*.144),pad=h=>0;
const money=[10,250,100,500,2000,5000,10000,30000,50000,100000,200000,25000,500000,1000000,3000000,10000];
const size=[45,69,35,62,52,132,104,120,72,139,85,55,147,194,254,43];
const names=[
 ['ホコリ','片方のくつ下','コイン','金のカギ','ルビー','ブタの貯金箱','金庫','宝箱','王冠','ロケット','人工衛星','隕石','月','土星','地球','星','パンくず','髪の毛'],
 ['Lint','One lost sock','Coin','Golden key','Ruby','Piggy bank','Safe','Treasure','Crown','Rocket','Satellite','Meteor','Moon','Saturn','Earth','Star','Crumbs','Hair'],
 ['먼지','한쪽 양말','동전','황금 열쇠','루비','돼지 저금통','금고','보물 상자','왕관','로켓','인공위성','운석','달','토성','지구','별','빵 부스러기','머리카락']];
const main=[1,3,5,6,7,8,9,10,12,13,14];
function init(){
 const s={prep:false,prepTick:0,loft:Array(12).fill(0),finger:null,lastX:null,brushed:-100,noise:-100,puff:false,t:0,started:false,marks:[],swipe:-50,pop:-20,down:false,mode:'play',done:false,x:195,y:base,a:0,lean:0,tx:195,ty:base,speed:0,pos:0,pace:0,glide:0,score:0,display:0,book:[],all:[],points:[],path:[],freeze:0,hits:0,stars:0,socks:0,last:-999,show:null,final:0,stuck:null,key:false,unlocked:false};
 function add(k,x,z,w=size[k],bonus=0){
  let d={k,x,z,w,seed:s.all.length+1,crumb:k===16,hair:k===17,at:-1,bonus,major:main.includes(k)};
  s.all.push(d);return d
 }
 for(let [k,x,z,w] of [
  [0,190,60,55],[16,207,114,40],[17,167,172,59],[0,253,209,64],[16,186,259,47],
  [0,81,153,37],[16,53,212,38],[0,292,92,33],[17,326,295,54],[0,104,305,60],[0,235,355,34],
  [1,96,436],[2,211,494],[2,251,544],[2,270,593],[0,61,554,57],[16,156,614,44],
  [3,288,709],[2,217,750],[2,161,790],[2,126,835],[2,145,886],[17,69,748,53],[0,311,838,51],
  [5,205,1020],[16,77,1122,48],[0,327,1217,42],
  [4,80,1400],[4,298,1453],[6,223,1586],[2,165,1698],[2,115,1750],[7,85,1884],
  [4,212,1976],[4,284,2045],[8,306,2154],[0,85,2173,78],[15,243,2250],[15,183,2320],
  [9,157,2458],[15,221,2573],[15,287,2637],[15,257,2696],[11,68,2670],[10,290,2810],
  [15,215,2889],[15,158,2954],[15,98,3005],[11,319,3050],[12,125,3180],
  [15,186,3309],[15,253,3375],[11,60,3430],[13,245,3555],[15,170,3698],[15,114,3763],
  [11,303,3786],[15,104,3830],[15,144,3884],[15,209,3935],[14,195,4110],
  [1,195,END,104]
 ])add(k,x,z,w);
 // Coins, gems and the second sock are released by an actual earlier find.
 for(let i=0;i<7;i++)add(2,195+96*Math.sin(i*.88),1117+40*i,37,5);
 for(let i=0;i<3;i++)add(4,208+66*i,1800+i*36,45,6);
 s.all.find(d=>d.z===END).bonus=14;
 s.all.sort((a,b)=>a.z-b.z);return s
}
function stroke(s,x){
 const old=s.lastX??x;
 if(s.lastX===null||Math.abs(x-old)>.002){
  const lo=Math.min(old,x),hi=Math.max(old,x);
  s.strokeLength=(s.strokeLength||0)+hi-lo;
  if(s.strokeLength>.045)s.readyToSweep=true;
  for(let i=0;i<12;i++){
    const mid=(i+.5)/12,dist=Math.max(0,lo-mid,mid-hi);
    if(dist<.119)s.loft[i]=Math.max(s.loft[i],clamp((.119-dist)*14,0,1))
  }
  s.brushed=s.prepTick;s.puff=true;s.lastX=x
 }
}
function move(s,x,y,ratio=694/390){
 if(s.prep){
   const h=390*ratio;
   s.finger=Math.abs((y-.5)*h)<102?clamp((x*390-20)/350,0,1):null;
   if(s.down&&s.finger!==null)stroke(s,s.finger);
   if(s.finger===null)s.lastX=null;
   return
 }


 if(s.mode!=='play')return;
 const h=390*ratio;
 const v=clamp(y*h/(h-band(h)),.04,1);
 s.tx=clamp(x*390,54,336);s.ty=clamp(v*694-51,357,577);
 s.pace=clamp(379-v*281,93,345);s.aim=clamp(s.pos+s.y-v*694,0,END)
}
function start(s){
 if(s.mode!=='play')return;
 s.down=true;if(s.prep){if(s.finger!==null)stroke(s,s.finger);return}
 s.started=true;s.press=s.t;s.glide=0
}
function up(s){
 if(s.down&&!s.prep&&s.mode==='play'&&s.t-s.press<25)s.glide=Math.max(s.pos,s.aim||0);
 s.down=false;s.lastX=null;s.finger=null
}
function openSheet(s){if(!s.started&&s.mode==='play'){up(s);s.prep=true}}
function prepare(s,se=sleep){if(!s.prep)return;up(s);s.prep=false;se('wipe',.9)}
function key(s,k,dt){
 let dir=+k.has('ArrowRight')-k.has('ArrowLeft');
 if(s.prep){stroke(s,clamp((s.lastX??.5)+dt*dir*1.8,0,1));return}
 s.tx=clamp(s.tx+dt*380*dir,54,336);s.pace=k.has('ArrowUp')?340:k.has('ArrowDown')?70:184;
}
function active(s,d){return !d.bonus||(d.bonus===6?s.unlocked:s.book.includes(d.bonus))}
function label(s,d,L){
 const special=d.z===END?s.socks===2?['地球の裏にもう片方！','Found its match!','지구 반대편에 한 짝이!']:['宇宙にくつ下！？','A sock in space?!','우주에 양말이?!']:
 d.k===1?['片方、どこいった？','Where’s the other sock?','한 짝은 어디 갔지?']:
 d.k===3?['何のカギ？','What does it open?','무슨 열쇠지?']:
 d.k===5?['貯金箱から大金が！','Piggy bank jackpot!','저금통에서 금화가!']:
 d.k===6?s.unlocked?['あのカギで金庫が開いた！','The key opened the safe!','열쇠로 금고를 열었어!']:['金庫だ！ カギはどこ？','A safe! Missed the key?','금고다! 열쇠는 어디에?']:
 d.k===9?['ロケット、発射！','Blast off!','로켓 발사!']:
 d.k===14?['地球の裏に…？','Behind the Earth…','지구 반대편에…?']:null;
 return special?special[L]:names[L][d.k]
}
function collect(s,d,se,u,v,lift){
 const k=d.k;
 d.at=s.t;d.side=u;d.edge=v;d.from=s.y-v;
 d.pts=d.crumb?30:d.hair?20:d.z===END?(s.socks?5000000:250):k===6&&s.key?100000:money[k];
 if(k===3)s.key=true;
 if(k===6&&s.key)s.unlocked=true;
 if(k===1)s.socks++;
 s.score+=d.pts;s.hits++;s.last=s.t;
 if(!k||k>=16){
  const row=d.crumb?clamp(Math.round(v/11),-1,1):clamp(Math.round(v/11-.5)+.5,-1.5,1.5);
  s.marks.push({x:clamp(u/114,-.454,.454),y:row*.225,hair:d.hair,crumb:d.crumb,seed:d.seed,at:s.t});
  se('pickup',d.crumb?1.25:d.hair?1.07:.92);
 }else{
  if(!s.book.includes(k)&&d.z!==END)s.book.push(k);
  if(d.major){
    s.show=d;
    const delay=k===14?95:k===5||k===9?53:k===6||k===12||k===13?35:15;
    s.freeze=delay;
    se(k===5||k===6||k===7?'vault':k===9||k===14?'rush':'clear',k===13?.88:1);
    if(d.z===END){s.mode='ending';s.final=s.t;up(s)}
  }else se(k===11?'tilt':'coin',.98+(d.seed%5)*.08)
 }
 // Make near-simultaneous gains readable without merging individual pickups.
 if(!d.major){
  d.lane=0;
  const prev=s.points.filter(q=>!q.major&&s.t-q.at<61&&Math.abs(d.x-q.x)<98);
  for(let lane of [0,1,2,3]){
   if(!prev.some(q=>q.lane===lane)){d.lane=lane;break}
  }
 }
 s.points.push(d);s.points=s.points.filter(q=>s.t-q.at<145);
}
function step(s,se=sleep){
 if(s.done)return;
 if(s.prep){s.prepTick++;if(s.puff&&s.prepTick-s.noise>=24){se('wipe',1.16);s.noise=s.prepTick;s.puff=false}return}
 s.t++;
 if(!s.started)return;
 s.display=Math.min(s.score,Math.ceil(s.display+(s.score-s.display)*.104));
 if(s.mode==='ending'){
  if(s.t-s.final===40)se('clear',1.23);
  if(s.t-s.final>=181){s.done=true;s.mode='done';s.display=s.score}
  return
 }
 let prev=s.pos;
 const dx=clamp((s.tx-s.x)*.22,-6.65,6.65);
 s.x+=dx;s.a+=(-dx*.017-s.a)*.15;s.lean+=((195-s.x)*.00145-dx*.014-s.lean)*.17;
 const tap=!s.down&&s.glide>s.pos+.1;
 let target=s.down?s.pace:tap?390:0;
 if(s.freeze){s.freeze--;target*=.065}
 s.speed+=(target-s.speed)*(target<s.speed?.36:.15);
 if(s.speed<.2&&target===0)s.speed=0;
 s.pos+=Math.min(tap?s.glide-s.pos:20,s.speed/120);
 if(tap&&s.pos>=s.glide-.15)s.speed=0;
 // Let the player move sideways to claim the main reveals, even if riding along an edge.
 s.stuck=null;
 for(const d of s.all){
  if(d.at>=0||(![5,9,14].includes(d.k)&&d.z!==END))continue;
  if(s.pos>=d.z){s.pos=d.z;s.stuck=d;s.speed=0}break
 }
 s.y=clamp(s.y+clamp((s.ty-s.y)*.067,-1.2,Math.max(.12,(s.pos-prev)*.82)),357,577);
 if(Math.abs(dx)+s.pos-prev>.55&&s.t-s.swipe>31){se('wipe',.92+Math.min(.18,Math.abs(dx)*.02));s.swipe=s.t}
 let last=s.path.at(-1);if(!last||Math.hypot(last.x-s.x,last.z-s.pos)>4)s.path.push({x:s.x,z:s.pos});
 if(s.path.length>2500)s.path.splice(0,600);
 for(const d of s.all){
  if(d.at>=0||d.z<s.pos-115||!active(s,d))continue;
  if(d.z>s.pos+108)break;
  const u=d.x-s.x,v=d.z-s.pos,lift=s.loft[clamp(Math.floor((u/114+.5)*12),0,11)];
  if(!d.k||d.k>=16){
   if(d.crumb){
    const opening=clamp(Math.round(v/11),-1,1);
    if(Math.abs(u)>52||Math.abs(v-opening*11)>4.65)continue
   }else if(Math.abs(u)>48+lift*11||Math.abs(v)>24+8*lift)continue
  }else if(Math.hypot(Math.max(0,Math.abs(u)-57),Math.max(0,Math.abs(v)-21))>d.w*.411)continue;
  collect(s,d,se,u,v,lift)
 }
}
const format=n=>n.toLocaleString('en-US');
function stats(s,L=0){
 const a=main.filter(k=>s.book.includes(k)).length;
 const rank=(s.socks===2?['地球の裏で、そろった！','Reunited across space!','지구 반대편에서 만났다!']:['くつ下、片方行方不明','Still missing one sock','양말 한 짝은 어디에?'])[L];
 return {rank,n:s.hits,score:s.score,a,total:main.length}
}
function summary(s,L=0){let z=stats(s,L);return z.rank+'　'+format(z.score)+['点',' pts','점'][L]+'　'+z.a+'/'+z.total}
function status(s,L){return s.done?summary(s,L):s.prep?text[L].prep:!s.started?text[L].hint:format(s.score)+['点',' pts','점'][L]+'　'+(s.stuck?names[L][s.stuck.k]:s.show?label(s,s.show,L):'')}
const api={init,start,move,up,prepare,openSheet,step,key,stats,summary,status,band,pad,text,names,label,active,format,main,END,sounds:{wipe:.46,pickup:.75,tilt:.63,coin:.53,clear:.73,vault:.81,rush:.64},cue:'pickup'};
if(typeof module!=='undefined')module.exports=api;else root.Sim=api;
})(globalThis);
