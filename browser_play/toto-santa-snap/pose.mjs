// Order and timing matter. A photo freezes all three faces at the shutter instant.
const awakeFor = [[1.7, Infinity, 5.5], [4, 6, 2], [1.9, 4, 6]];
export function setup(level=0) {
  return {level, until:[0,level===0?Infinity:0,0], woke:[-10,-10,-10], shot:Infinity, source:-1, surprised:[]};
}
export function wake(state,i,time){
  if(state.shot!==Infinity)return;
  const {level,until,woke}=state;
  state.source=i;
  woke[i]=time;
  until[i]=time+awakeFor[level][i];
  // A sneeze shuts both neighbours' eyes. In the last scene the scarf protects the bear.
  const neighbours=level===1&&i===1?[0,2]:level===2&&i===2?[1]:level===2&&i===1?[0]:[];
  state.surprised=neighbours.filter(j=>until[j]>time);
  for(const j of state.surprised)until[j]=time;
}
export function snap(state,time){
  if(!Number.isFinite(state.shot))state.shot=time;
}
export function frame(state,now){
  const {level,until,woke,shot,source,surprised}=state;
  const locked=Number.isFinite(shot),t=locked?shot:now,age=locked?Math.max(0,Math.min(.65,now-shot)):0;
  const people=until.map((end,i)=>({
    open:end>t,
    lid:Math.max(0,Math.min(1,(end-t)/.65)),
    sleep:Math.min(1,Math.max(0,(t-end)/.24)),
    since:t-woke[i],
    bumped:surprised.includes(i)
  }));
  const score=people.filter(p=>p.open).length;
  return {level,t,people,locked,age,score,source,hit:score===3,done:locked&&age>=.65};
}
