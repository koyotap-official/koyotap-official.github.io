// The same composition is shown at the end of play and saved as the X image.
// Each entry is [text, size in a 360px frame, ink, space before this run].
const brown='#402109',red='#c3250c'
const label=(value,gap=0)=>[value,26,brown,gap]
const num=(n,gap=4,accent=true)=>[String(n),47,accent?red:brown,gap]
const unit=(value,accent=true)=>[value,28,accent?red:brown,1]
export function resultStory(i,s,v,lang){
 const say=(ja,en,ko)=>({ja,en,ko})[lang]??ja
 let runs=[],caption='',subtitle='',voice=v.speech
  const n=s.score,e=s.eaten,a=s.beforeBlast,w=s.volleys
  if(s.ending==='sneeze'&&s.lost>0&&a>n){
   const count=say('個','','개')
   runs=[num(a,0,false),unit(count,false),['→',34,brown,13],num(n,13),unit(count)]
   caption=say(a+'個積んだのに、くしゃみで'+n+'個に！','One sneeze! From '+a+' stacked to '+n+'.',a+'개 쌓았는데 재채기 한 번에 '+n+'개!')
   if(w)subtitle=say('寝食いボレー '+w+'回', 'Sleepy volleys: '+w,'잠결에 발리슛 '+w+'회')
  }else if(s.ending==='volley'){
   runs=[label(say('寝食いボレー','Sleepy volleys','잠결에 발리슛')),num(w,8),unit(say('回','','회'))]
   subtitle=say(n+'個積んで、'+e+'個食べた',n+' stacked · '+e+' eaten',n+'개 쌓고 '+e+'개 꿀꺽')
   caption=subtitle+say('。寝食いボレー'+w+'回！',' · '+w+(w===1?' volley':' volleys'),' · 발리슛 '+w+'회!')
  }else if(!n&&e){
   runs=[label(say('寝ながら','Ate in sleep','잠결에')),num(e,8),unit(say('個','','개')),label(say('食べた','','꿀꺽'),6)]
   caption=say('寝たままみかんを'+e+'個食べた！','Ate '+e+' in my sleep!', '자다가 귤 '+e+'개를 먹었다!')
  }else{
   runs=[label(say('寝顔に','Stacked','얼굴에')),num(n,9),unit(say('個','','개'))]
   if(e)subtitle=say('寝ながら'+e+'個食べた',e+' eaten in his sleep','자면서 '+e+'개 꿀꺽')
   caption=say('寝顔にみかんを'+n+'個積んだ！','Stacked '+n+' on his face!', '얼굴에 귤 '+n+'개!')+(subtitle?' '+subtitle:'')
  }
 const readout=runs.map(([txt,,,space])=>(space>3?' ':'')+txt).join('').trim()
 const speechX=i===1?186:v.speaker
 const lines=[caption]
 if(voice&&(s.ending==='sneeze')){
  lines.push(lang==='ja'?'「'+voice+'」':'“'+voice+'”')
 }
 if((i===1&&s.ending==='sneeze'&&s.lost&&s.volleys))lines.push(subtitle)
 if(s.big)lines.unshift(v.bonus)
 return {runs,readout,subtitle,voice,speechX,lines}
}
const bounded=(x,a,b)=>Math.max(a,Math.min(x,b))
const font=size=>'1000 '+size+'px "Hiragino Maru Gothic ProN","Yu Gothic UI",Meiryo,system-ui,sans-serif'
function balloon(p,tale,i){
 const {voice,speechX}=tale
 if(!voice)return
 const left=speechX<180
 const top=i===2?30:35
 const height=i===2?41:52
 let size=i===2?26:30
 p.font=font(size)
 size=Math.max(14,Math.min(size,size*277/Math.max(1,p.measureText(voice).width)))
 p.font=font(size)
 const w=Math.min(324,Math.max(145,p.measureText(voice).width+40))
 const x=bounded(180+(speechX-180)*.49,w/2+12,348-w/2)
 const end=bounded(speechX-x,-w*.31,w*.31)
 const h=height/2,r=Math.min(w*.21,h),l=w/2
 p.save()
 p.translate(x,top);p.rotate(left?-.036:.032)
 p.beginPath()
 p.moveTo(-l+r,-h)
 p.bezierCurveTo(-l*.37,-h-3,l*.37,-h-3,l-r,-h)
 p.bezierCurveTo(l+r*.28,-h+1,l+r*.28,h-1,l-r,h)
 p.lineTo(end+10,h)
 p.lineTo(end+(left?-9:9),h+(i===2?9:16))
 p.lineTo(end-9,h)
 p.lineTo(-l+r,h)
 p.bezierCurveTo(-l-r*.34,h-1,-l-r*.34,-h+1,-l+r,-h)
 p.closePath()
 p.lineJoin='round';p.fillStyle='#fffdf4'
 p.shadowColor='#4a150d63';p.shadowBlur=6;p.shadowOffsetY=5
 p.fill();p.shadowColor='transparent'
 p.strokeStyle=brown;p.lineWidth=2.35;p.stroke()
 p.fillStyle=p.strokeStyle=left&&i===0?'#8f230d':brown
 p.lineWidth=.77
 p.strokeText(voice,0,0,277);p.fillText(voice,0,0,277)
 p.restore()
}
function score(p,tale){
 const {runs,subtitle}=tale
 let w=0
 const parts=runs.filter(([txt])=>txt!=='').map(([txt,size,color,gap])=>{
  p.font=font(size)
  const width=p.measureText(txt).width
  w+=width+gap
  return {txt,size,color,gap,width}
 })
 p.save()
 const scale=Math.min(237/w,subtitle ? .81 : 1)
 p.translate(180,subtitle?438:447)
 p.scale(scale,scale)
 let x=-w/2
 p.lineJoin='round'
 for(const {txt,size,color,gap,width} of parts){
  x+=gap
  const dy=size>40?-1.2:1.5
  p.fillStyle=p.strokeStyle=color;p.lineWidth=size*.023
  p.font=font(size)
  p.strokeText(txt,x+width/2,dy);p.fillText(txt,x+width/2,dy)
  x+=width
 }
 p.restore()
 if(subtitle){
  p.font=font(14);p.fillStyle=brown;p.fillText(subtitle,180,466,255)
 }
}
// Sheet below the three reference screens. Crop inside the dividers.
// Side branches are confined to the two margins, leaving the score clear.
export function paperBand(p,sheet,i){
 const sx=[2,377,751][i]
 p.save()
 p.beginPath()
 p.moveTo(0,414)
 for(let x=0;x<=360;x+=3)p.lineTo(x,414+Math.sin(x*.055)*1.5+Math.sin(x*.43)*.41+Math.cos(x*2.27)*.5)
 p.lineTo(360,480);p.lineTo(0,480);p.closePath();p.clip()
 p.drawImage(sheet,sx,812,368,66,0,411,360,69)
 p.drawImage(sheet,sx,708,105,98,0,412,60,59)
 p.drawImage(sheet,sx+263,708,105,98,300,412,60,59)
 p.restore()
}
export function postcard({rooms,sheet,source,i,tale}){
 const photo=document.createElement('canvas')
 photo.width=720;photo.height=960
 const p=photo.getContext('2d')
 p.scale(2,2);p.textAlign='center';p.textBaseline='middle'
 p.imageSmoothingQuality='high'
 p.drawImage(rooms,[2,357,712][i],703,[350,350,408][i],698,0,-54,360,640)
 const glow=p.createLinearGradient(0,0,0,300)
 glow.addColorStop(0,'#3f100745');glow.addColorStop(.65,'#40180000')
 p.fillStyle=glow;p.fillRect(0,0,360,300)
 const shrink=i===2 ? .945 : 1
 p.drawImage(source,180*(1-shrink),i===2?51:42,360*shrink,400*shrink)
 balloon(p,tale,i)
 paperBand(p,sheet,i)
 score(p,tale)
 return photo
}
