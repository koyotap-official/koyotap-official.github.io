import {clamp,edge,ease,mix,next} from './logic.js'

// A contact belongs to a material point of the quilt. Move both the limb
// and the hem with that point. Nothing here feeds back into the pull limits.
export function makeReach(){
 let last=null,clock=0,old=[]
 return (s,reduce=false)=>{
  if(s.duo){last=null;return null}
  const dt=s.time-clock
  const reset=s!==last||dt<0
  last=s;clock=s.time
  const h=s.held,free=h?h.row:next(s)[1]
  const fade=s.ending?1-ease(s.age/.32):1
  const phase=reduce?0:s.time*3.4
  const tug=reduce||h||s.ending?0:Math.pow((1-Math.cos(phase))/2,3)
  const points=[0,1].map(row=>{
   const held=h?.row===row,foot=row===1
   const baseY=foot?468:350
   const direct=held&&h.y>=265&&h.y<536
   const startY=direct?clamp(h.y,foot?437:342,foot?486:380):baseY
   const q=clamp((startY-334)/179,foot?.58:.05,foot?.88:.27)
   const hem=edge(s,0,q)
   const focus=row===free,reach=held?clamp(h.pull/(foot?85:50)):0
   const hook=focus?tug:0
   const rest=hem+(foot?13:11)
   // Keep remote touches (including the instruction panel) relative to the
   // grabbed corner. Within reach the fingertips and toes follow the pointer.
   const dx=direct?clamp(h.x-h.raw-rest,-16,25):0
   const x=clamp(rest+dx-9*hook,foot?58:50,foot?196:202)
   const y=clamp(startY+(held?h.shift*.86:0)-hook*5,foot?414:337,foot?495:394)
   const want={x,y,q,reach,lift:fade*(focus?8+6*hook:4)+(held?10+reach*5:0)}
   const prior=old[row]
   if(reset||reduce||!prior)return want
   const rate=1-Math.exp(-dt*(held?55:23))
   const p={}
   for(const k of Object.keys(want))p[k]=mix(prior[k],want[k],rate)
   return p
  })
  old=points
  return {points,free,fade,tug}
 }
}
