'use strict';
(function (M) {
const text=[
 {title:'箱をあけたら、猫が来た。',cta:'ハコアケをコクヨ公式通販で見る',tape:'テープを横になぞる',pick:'どっちかの袋を横に切ろう',more:'切り残しをなぞろう',wait:'空き箱を見つけたのは…',rub:'もう少し！',units:'匹',points:'点',combo:'ひと息で開封！',stamp:['お届けもの','ふたつの包み','特大便','王さま便'],who:['トラ','ライオン','ユキヒョウ','巨大な茶トラ'],ending:'も来た！',try:'別の袋で、別の大物に。',names:['お魚','エビフライ','毛糸玉','王冠'],again:'次の箱が届いた！'},
 {title:'Who ordered a box?',cta:'See Hakoake on Kokuyo Japan',tape:'Swipe across the tape',pick:'Cut one paper bag across',more:'Swipe over the gap',wait:'Who wants the box?',rub:'Keep going!',units:' cats',points:' pts',combo:'One swipe!',stamp:['Delivery','Two bags','Jumbo','Royal mail'],who:['Tiger','Lion','Snow leopard','Giant tabby'],ending:' arrived!',try:'Try the other bags!',names:['Fish','Shrimp','Yarn','Crown'],again:'Next delivery!'},
 {title:'상자를 열면 고양이가 온다',cta:'고쿠요 공식몰에서 보기',tape:'테이프를 가로로 긋기',pick:'한 봉지를 가로로 잘라요',more:'남은 부분을 그어요',wait:'빈 상자를 노리는 건…',rub:'조금만 더!',units:'마리',points:'점',combo:'한 번에 개봉!',stamp:['택배','종이봉투','특대형','왕실 택배'],who:['호랑이','사자','눈표범','거대 치즈냥'],ending:' 등장!',try:'다른 봉지도 열어 보세요',names:['물고기','새우','실타래','왕관'],again:'다음 상자 도착!'}
];
const sounds={tape:.62,snip:.53,open:.63,jump:.66,cat:.36,prize:.56,click:.45};
const limit=(v,a,b)=>Math.max(a,Math.min(b,v));
function init(){return {n:0,t:0,f:0,enter:0,mode:'tape',count:0,streak:0,score:0,choices:[],seen:[],party:[],points:[],done:false,...blank()}}
function blank(){return {hold:false,choice:-1,progress:0,cuts:new Uint8Array(100),strokes:0,x:24,mile:0,since:-100,lastSound:-100,dir:1}}
const band=(s)=>s.mode==='paper'||(s.choice>=0&&s.mode==='reveal')?[39+164*Math.max(0,s.choice),148,-57]:[16,358,0];
function phase(s,m){s.mode=m;s.enter=s.t;s.f=0;s.hold=false}
function down(s,x,y,se){
 if(s.hold||!['tape','paper'].includes(s.mode))return;
 if(s.mode==='paper'){if(y< -172||y>146)return;if(!s.progress)s.choice=+(x>=195)}
 else if(Math.abs(y)>113)return;
 let [a,w]=band(s);
 if(x<a-52||x>a+w+52)return;
 s.x=limit(x,a,a+w);s.dir=s.x>a+w/2?-1:1;s.flip=s.x>195;s.hold=true;s.mile=0;s.since=s.t;
 se('click',s.mode==='tape'?1:1.23)
}
function up(s){s.hold=false;if(s.mode==='paper'&&!s.progress)s.choice=-1}
function add(s,value,x,y,type){s.score+=value;s.points.push({time:s.t,value,x,y,type})}
function move(s,x,y,se){
 if(!s.hold)return;
 let [a,w]=band(s),z=limit(x,a,a+w),dx=z-s.x,paper=s.mode==='paper';
 if(Math.abs(dx)<.15)return;
 s.dir=Math.sign(dx);s.mile+=Math.abs(dx);
 const l=Math.min(z,s.x),r=Math.max(z,s.x);
 s.x=z;
 if(!s.active&&s.mile<=2){s.x-=dx;s.mile-=Math.abs(dx);return}
 if(!s.active){s.active=true;s.strokes++}
 let lo=Math.floor((l-a)*100/w),hi=Math.ceil((r-a)*100/w);
 if(lo<=(paper?28:19))lo=0;
 if(hi>=(paper?72:81))hi=100;
 let was=s.progress;
 for(let i=lo;i<hi;i++)if(!s.cuts[i]){s.cuts[i]=1;s.progress++}
 if(was!==s.progress&&s.t-s.lastSound>(paper?.119:.139)){se(paper?'snip':'tape',.92+s.progress*.002);s.lastSound=s.t}
 if(s.progress>=96&&s.cuts[0]&&s.cuts[99]){s.progress=100;s.cuts.fill(1)}if(s.progress<100)return;
 if(s.strokes===1){s.streak++;add(s,222,195,-123,'combo')}
 if(paper){s.choices.push(s.choice);reward(s,se)}else{phase(s,'open');se('open',.88+.05*s.n)}
}
function reward(s,se){
 let [a,b,c]=s.choices;
 s.toy=[12,a?13:14,b?14:12,15][s.n];
 s.party=[[0],a?[1,4,6]:[2,3,5],b?[2,4,3,0,7]:[5,1,6,7,4],[0,2,1,3,5,7,8+((a^b)*2+c)]][s.n];
 s.arrived=0;phase(s,'reveal');se('prize',1+.06*s.n)
}
function pos(s,i){
 if(s.n===0)return [0,0,239];
 if(s.n===1)return [[-71,-43,157],[72,-46,158],[0,54,179]][i];
 if(s.n===2)return [[-83,-66,134],[9,-73,133],[92,-62,124],[-62,54,162],[61,58,148]][i];
 return [[-106,-94,121],[106,-97,125],[-124,-9,108],[110,-2,129],[-106,95,127],[112,85,129],[0,2,278]][i]
}
const land=(s,i)=>.95+i*.203+(i===6?.38:0);
function step(s,se){
 s.t+=1/120;s.f=s.t-s.enter;s.points=s.points.filter(k=>s.t-k.time<1.03);
 if(s.done)return;
 if(s.mode==='open'&&s.f>=.56){
  if(!s.n)reward(s,se);else{Object.assign(s,blank());s.active=false;phase(s,'paper')}
 }else if(s.mode==='reveal'){
  let i=s.arrived;
  if(i<s.party.length&&s.f>=land(s,i)){
    const id=s.party[i],[x,y]=pos(s,i),pt=id>=8?[22222,33333,44444,55555][id-8]:[222,555,1111,2222][s.n]+22*id;
    add(s,pt,x+195,id>=8?116:s.n===0?86:y+45,'cat');s.seen.push(id);s.count++;s.arrived++;
    se('jump',id>=8?.59:.94+i*.033);
    if(!i||i===6)se('cat',i===6?.68:1.15-.07*s.n);if(i===6)se('prize',.91)
  }
  if(s.f>=land(s,s.party.length-1)+(s.n===3?1.45:1.06)){
    if(s.n===3){s.done=true;se('prize',1.1);phase(s,'finish')}
    else{phase(s,'next');se('open',.8)}
  }
 }else if(s.mode==='next'&&s.f>.42){
   s.n++;Object.assign(s,blank());s.active=false;s.party=[];phase(s,'tape');se('jump',.77)
 }
}
const winner=(s,l)=>text[l].who[s.seen.at(-1)-8]+text[l].ending;
const summary=(s,l)=>[s.done?winner(s,l):'',s.count+text[l].units,s.score.toLocaleString('en-US')+text[l].points].join(' ').trim();
function hint(s,l){let w=text[l];return s.mode==='paper'||s.mode==='tape'?s.progress&&!s.hold?w.more:s.mode==='tape'?w.tape:w.pick:s.done?summary(s,l):s.mode==='next'?w.again:s.mode==='reveal'?s.arrived===s.party.length?(s.n===3?winner(s,l):s.count+w.units+'！'):w.wait:''}
Object.assign(M,{init,text,sounds,step,down,move,up(s){up(s);s.active=false},band,land,pos,hint,summary,winner,cue:'click'})
})(typeof module==='object'?module.exports:window.Sim={});
