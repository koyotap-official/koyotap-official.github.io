// tools.mjs draws one open/close cycle per 2π/.038 ms, with the blades
// touching halfway through. Each recording includes a short lead-in.
export const cycle = 2 * Math.PI / .038;
export const samples = ['snip1','snip2','snip3','snip4','snip5','snip6','snip7'];
const order=[0,4,1,5,2,6,3,1,6,0,2,5,4,3,0,6,5,1,4,2,3];
export function makeSnips(play){
 let last=-Infinity,index=0,run=0;
 return (at,started,locks,first)=>{
  // Never emit a backlog from coalesced pointer samples or a background tab.
  if(at-last<cycle*.73)return;
  const phase=(at-started)%cycle;
  if(!first && phase>cycle*.44 && at-last<cycle*1.65)return;
  let depth=0;
  for(const lock of locks)depth=Math.max(depth,lock.old-lock.fresh);
  // Leave air between clusters. Wisps do not need a full metallic accent.
  if(first||at-last>cycle*1.62)run=0;
  if(!depth||(!first&&run>0&&(depth<44||run>=4)))return;
  run++;
  const strength=.34+.65*Math.min(1,Math.sqrt(depth/110));
  play(samples[order[index++%order.length]],strength);
  last=at
 }
}
