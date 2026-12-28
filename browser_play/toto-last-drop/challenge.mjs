// Bind a game's own localized result button. No mock/unlock path is bundled.
export function bindChallenge({button, gameId, getResult, pause, resume, start, onStatus}) {
  if (!button.matches('button[data-kt-challenge]') || button.matches('#retry,[data-kt-retry]') ||
      ![getResult,pause,resume,start,onStatus].every(fn=>typeof fn==='function'))
    throw new TypeError('A dedicated result button and challenge hooks are required');
  let waiting=false, retired=false, timer;
  const win=button.ownerDocument.defaultView;
  const bridge=()=>win.KoyoTapTotoReward?.game===gameId ? win.KoyoTapTotoReward : null;
  function refresh() {
    win.clearTimeout(timer);
    if (retired) return;
    const round=getResult();
    const state=waiting?'busy':bridge()?.state();
    const show=!!round && (waiting || state==='ready' || state==='ask');
    button.hidden=!show;
    button.disabled=!show || waiting;
    // Only watch for a delayed loader, settings change or cooldown while on results.
    if (round && !waiting) timer=win.setTimeout(refresh,1000);
  }
  async function choose(event) {
    const round=getResult(),api=bridge();
    if (retired || waiting || !round || !api || button.hidden || !event.isTrusted) return;
    waiting=true;
    try {
      // Call synchronously while the trusted event still has a currentTarget.
      const outcome=api.watch(event,{
        round, current:token=>!retired && getResult()===token,
        pause, resume, start
      });
      button.disabled=true;
      const state=await outcome;
      if (!retired && getResult()===round && state!=='granted') onStatus(state);
    } finally {
      waiting=false;
      refresh();
    }
  }
  button.addEventListener('click',choose);
  refresh();
  return {refresh, dispose(){
    retired=true;
    win.clearTimeout(timer);
    button.removeEventListener('click',choose);
    button.hidden=true;
  }};
}
