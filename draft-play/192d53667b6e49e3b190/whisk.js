'use strict';
// One continuous recording of batter being whisked. The sound follows the
// hand, including pauses between strokes, independently of the mixing score.
function makeWhiskSound(){
 const AudioCtx=window.AudioContext||window.webkitAudioContext;
 const empty=()=>{};
 const silent={unlock:empty,move:empty,stop:empty};
 if(!AudioCtx)return silent;
 const sample='batter-loop.wav';
 let context,buffer,loading,voice,gain,tone,tail,speed=0,offset=0,lastTime=0;
 const bytes=fetch(sample).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null);
 function unlock(){
  try{
   context??=new AudioCtx();
   if(context.state!=='running')context.resume().catch(empty);
   if(!loading)loading=bytes.then(b=>b&&context.decodeAudioData(b)).then(b=>{buffer=b}).catch(empty)
  }catch{/* A disabled audio device must never block the first step. */}
 }
 function stop(){
  clearTimeout(tail);
  if(!voice)return;
  const now=context.currentTime;
  offset=(offset+(now-lastTime)*voice.playbackRate.value)%buffer.duration;
  gain.gain.cancelScheduledValues(now);
  gain.gain.setTargetAtTime(0,now,.012);
  voice.stop(now+.065);
  voice=null;speed=0
 }
 function move(velocity){
  if(!buffer||!context||context.state!=='running'||document.hidden)return;
  const now=context.currentTime;
  const v=Math.min(1,Math.max(0,velocity/2.3));
  if(!voice){
   voice=context.createBufferSource();voice.buffer=buffer;voice.loop=true;
   tone=context.createBiquadFilter();tone.type='lowpass';tone.Q.value=.08;
   gain=context.createGain();gain.gain.value=0;
   voice.connect(tone).connect(gain).connect(context.destination);
   const current=voice,filter=tone,amp=gain;
   current.onended=()=>{current.disconnect();filter.disconnect();amp.disconnect()};
   voice.playbackRate.value=.8+.24*v;
   voice.start(now,offset);speed=v
  }else{
   offset=(offset+(now-lastTime)*voice.playbackRate.value)%buffer.duration;
   speed+=(v-speed)*(1-Math.exp(-(now-lastTime)/.065))
  }
  lastTime=now;
  voice.playbackRate.setTargetAtTime(.8+.24*speed,now,.078);
  tone.frequency.setTargetAtTime(3650+5600*speed,now,.054);
  gain.gain.setTargetAtTime(.31+.55*Math.sqrt(speed),now,.019);
  clearTimeout(tail);tail=setTimeout(stop,94)
 }
 return {unlock,move,stop}
}
