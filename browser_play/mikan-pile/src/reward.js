export function rewardControl({eligible,request,pause,resume,grant}){
 let pending=false,epoch=0
 return {
  get pending(){return pending},
  cancel(){++epoch;if(pending){pending=false;resume('unavailable')}},
  async start(event){
   if(pending||!eligible()||!event.isTrusted)return
   pending=true
   const id=++epoch
   pause()
   let outcome
   try{outcome=await request(event)}catch{outcome='unavailable'}
   if(id!==epoch)return
   pending=false
   const success=outcome==='earned'&&eligible()
   resume(success?'':outcome==='skipped'||outcome==='later'?outcome:'unavailable')
   if(success)grant()
  }
 }
}
