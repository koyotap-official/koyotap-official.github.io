'use strict';
(function(root){
const text=[
 {title:'ど真ん中、8球勝負！',hint:'左右に動かして返そう',cta:'田園テニス倶楽部のレッスンを見る',count:'球成功',types:['空振り','ネット','アウト','ナイス！','ど真ん中！'],tags:['次は当てる！','伸びしろエース','ボレーの名手','伝説のボレーヤー'],sweet:'芯で',hits:'返球',pts:'点',unit:'球'},
 {title:'Eight volleys',hint:'Slide to return the ball',cta:'See lessons at Den-en Tennis Club',count:'in',types:['Miss','Net','Out','Nice!','Perfect!'],tags:['Next time!','Rising ace','Volley ace','Volley legend'],sweet:'Sweet spot',hits:'In',pts:'pts',unit:''},
 {title:'8볼 발리 도전',hint:'좌우로 움직여 받아치기',cta:'덴엔 테니스 클럽 레슨 보기',count:'개 성공',types:['헛스윙','네트','아웃','나이스!','정중앙!'],tags:['다음엔 꼭!','미래의 에이스','발리 고수','전설의 발리왕'],sweet:'정중앙',hits:'성공',pts:'점',unit:'개'}];
const xs=[.43,.72,.23,.53,.81,.32,.67,.18],beats=[201,188,174,159,148,142,131,125];
const total=8,r=.192,clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
function init(){return {started:false,done:false,age:0,i:0,t:0,x:.5,target:.5,v:0,hits:[],success:0,score:0,sweet:0,phase:0,trial:0}}
function move(s,x){s.target=clamp(x,.13,.87)}
function start(s,se){if(s.started)return;s.started=true;s.t=-20;se('feed')}
function key(s,k,dt){move(s,s.target+dt*.87*(k.has('ArrowRight')-k.has('ArrowLeft')))}
function aim(i){return xs[i]}
function step(s,se=()=>{}){
 if(!s.started||s.done)return;
 ++s.age;s.t++;
 let old=s.x;s.x+=clamp((s.target-s.x)*.255,-.024,.024);
 s.v=s.v*.86+(s.x-old)*16.8;
 const n=beats[s.i],dist=s.t-n;
 if(dist===0){
   const delta=(xs[s.i]-s.x)/r,vertical=[.03,-.16,.09,.18,-.07,.12,-.05,.03][s.i],err=Math.hypot(delta,vertical);
   // Return angle follows the off-centre contact and the sideways motion before impact.
   const land=delta*.69+(s.x-.5)*.5+clamp(s.v,-2.4,2.4)*.16;
   const range=1.02-.49*err*err+vertical*.13;
   const kind=err>1.06?0:range<.68?1:Math.abs(land)>.52?2:err<=.28?4:3;
   s.shot={delta,vertical,kind,land,range,err,x:s.x};s.hits.push(s.shot);s.phase=1;
   se(kind===0?'miss':'hit',kind===4?1.08:kind===3?1:.85);
 }
 if(dist===57&&s.shot.kind){se('bounce',s.shot.kind===1?.74:1)}
 if(dist===0){let k=s.shot.kind;if(k>=3)s.success++;if(k===4)s.sweet++;s.score=Math.round((s.success+s.sweet)*100/16);s.phase=2}
 if(dist>=(s.i===7?147:116)){
   if(s.i===7){s.done=true;return}
   s.i++;s.phase=0;s.shot=null;s.t=0;se('feed',.96+.03*(s.i%4))
 }
}
function scoreName(s,l){return text[l].tags[s.score===100?3:s.score>=63?2:s.score>0?1:0]}
function summary(s,l){const v=text[l];return scoreName(s,l)+' '+s.score+v.pts+' · '+v.hits+' '+s.success+'/8 · '+v.sweet+' '+s.sweet+v.unit}
const sim={init,move,start,key,step,aim,beats,r,sounds:{hit:.85,feed:.75,miss:.75,bounce:.68},cue:'hit',text,up(){},scoreName,summary,status:(s,l)=>s.done?summary(s,l):s.started?s.success+' '+text[l].count+' '+(s.shot?text[l].types[s.shot.kind]:''):text[l].hint};
if(typeof module!=='undefined')module.exports=sim;else root.Sim=sim;
})(this);
