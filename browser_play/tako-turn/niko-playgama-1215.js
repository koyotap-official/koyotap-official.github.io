// Entry point for the Niko Tako Turn pilot only. Consent lasts for this page view.
(() => {
  'use strict';
  const game='tako-turn';
  const params=new URLSearchParams(location.search);
  const qa=['qa','test','debug','pg_devtools','preview','debug_mode'].some(k=>params.has(k));
  if(qa || window!==window.top || location.origin!=='https://koyotap.com' ||
     !['/browser_play/tako-turn/','/browser_play/tako-turn/index.html'].includes(location.pathname) ||
     !document.querySelector('script[type="module"][src="./assets/index-CFi1mo_1.js"]')) return;
  const root=document.getElementById('game');
  if(!root || !('inert' in root)) return;
  const lang=params.get('lang')||document.documentElement.lang;
  if(!['ja','ko','en'].includes(lang)) return;
  const copy=(ja,en,ko)=>lang==='ko'?ko:lang==='ja'?ja:en;
  const blocked=()=>{
    try {
      const c=JSON.parse(localStorage.getItem('koyotap-browser-game-analytics-v1'));
      return !!(c && c.value==='minor' && c.until>Date.now());
    } catch {return true;}
  };
  let allowed=false, changed=()=>{}, asked=false;
  const trigger=document.createElement('button');
  trigger.type='button';
  trigger.style.cssText='display:block;margin:6px auto 0;padding:5px 12px;min-height:30px;font:13px system-ui;border-radius:15px';
  const dialog=document.createElement('dialog');
  dialog.lang=trigger.lang=lang;
  dialog.setAttribute('aria-labelledby','kt-pg-title');
  dialog.style.cssText='max-width:min(390px,90vw);max-height:88dvh;margin:auto;border:0;border-radius:18px;background:#fff9ee;color:#36271c;padding:20px;font:15px/1.6 system-ui';
  dialog.innerHTML='<h2 id="kt-pg-title" style="font-size:19px;margin:0 0 10px"></h2><p></p><a href="https://playgama.com/confidential" target="_blank" rel="noopener noreferrer" style="color:#154a77"></a><div style="display:grid;gap:8px;margin-top:14px"><button type="button"></button><button type="button"></button></div>';
  const [yes,no]=dialog.querySelectorAll('button');
  for(const b of [yes,no]) b.style.cssText='border:1px solid #78573c;border-radius:10px;padding:10px;background:#fff;color:#3a2718;font:600 14px system-ui';
  function render(){
    trigger.textContent=allowed?copy('広告設定・同意を取り消す','Ad settings · withdraw consent','광고 설정 · 동의 철회'):copy('広告設定（任意）','Ad settings (optional)','광고 설정 (선택)');
    dialog.querySelector('h2').textContent=copy('広告の表示について','Optional ads','광고 표시 안내');
    dialog.querySelector('p').textContent=copy(
      '18歳以上で同意した場合のみ、2回目以降の再挑戦時に全画面広告を表示することがあります。広告の配信・計測のためPlaygamaと広告パートナーにIPアドレスや端末情報などが送られ、Cookieなどを使う場合があります。同意はこのページを閉じるまで有効で、結果画面の広告設定で撤回できます。同意しなくても遊べます。',
      'Only consenting adults may see an ad on the second or later retry. Playgama and ad partners may receive your IP and device details and use cookies for ad delivery and measurement. Consent lasts for this page only. Withdraw it in Ad settings on the results screen. You can play without ads.',
      '만 18세 이상으로 동의한 경우에만 두 번째 재도전부터 전체 화면 광고가 표시될 수 있습니다. 광고 제공 및 성과 측정을 위해 Playgama와 광고 파트너에게 IP 주소와 기기 정보 등이 전송되며 쿠키 등이 사용될 수 있습니다. 동의는 이 페이지를 닫을 때까지 유효하며 결과 화면의 광고 설정에서 철회할 수 있습니다. 동의하지 않아도 게임을 할 수 있습니다.');
    dialog.querySelector('a').textContent=copy('Playgamaのプライバシーポリシー','Playgama privacy policy','Playgama 개인정보 처리방침');
    yes.textContent=copy('18歳以上で広告に同意する','I am 18+ and agree to ads','만 18세 이상이며 광고에 동의합니다');
    no.textContent=allowed?copy('同意を取り消す','Withdraw consent','동의 철회'):copy('広告なしで遊ぶ','Play without ads','광고 없이 플레이');
  }
  const decide=value=>{allowed=value&&!blocked();dialog.close();render();changed();};
  yes.onclick=e=>{if(e.isTrusted)decide(true);};
  no.onclick=()=>decide(false);
  trigger.onclick=()=>{if(!blocked()&&!dialog.open)dialog.showModal();};
  document.body.append(dialog);
  render();
  const observer=new MutationObserver(()=>{
    if(root.dataset.phase!=='result')return;
    const result=root.querySelector('.result:not([hidden])');
    if(!result || blocked())return;
    if(!trigger.isConnected)result.append(trigger);
    if(!asked && !document.hidden && !document.querySelector('dialog[open],#kt-ga-panel:not([hidden])')){
      asked=true;
      dialog.showModal();
    }
  });
  observer.observe(root,{attributes:true,attributeFilter:['data-phase']});
  function refresh(){
    if(blocked()){allowed=false;trigger.remove();dialog.close();render();}
    changed();
  }
  window.addEventListener('storage',refresh);
  document.addEventListener('click',e=>{if(e.target.closest?.('#kt-ga-panel'))queueMicrotask(refresh);},true);
  window.addEventListener('pagehide',()=>decide(false));
  window.KoyoTapAdPermission={subscribe(fn){changed=fn;},isAdult:()=>allowed&&!blocked(),allows:p=>p==='playgama'&&allowed&&!blocked()};
  window.KoyoTapGameInventory={enabled:true,games:[game],experiment:'tako-pilot',treatmentPercent:100,cooldownSeconds:120,
    playgama:{enabled:true,clid:'p_ea9891ec-6c6a-4058-9c32-9f93b3d618f3',interstitial:true,rewarded:false},adGeneration:{enabled:false}};
function createAds(win) {
  'use strict';
  const doc = win.document;
  const config = win.KoyoTapGameInventory || {};
  const permission = () => win.KoyoTapAdPermission;
  let mounted = false, sdk, busy = false, current, banner, round = 0;
  let pendingCancel, denied = false, consentBridge, resultAt, enrolled = false;

  function eligible(provider) {
    try {
      const a = current.attribution;
      return !denied && config.enabled === true && win.top === win &&
        win.location.origin === 'https://koyotap.com' &&
        ['/browser_play/' + a.game + '/', '/browser_play/' + a.game + '/index.html'].includes(win.location.pathname) &&
        !a.qa && !current.ageBlocked() && config.games.includes(a.game) &&
        config[provider]?.enabled === true &&
        consentBridge && permission() === consentBridge &&
        consentBridge.isAdult() === true && consentBridge.allows(provider) === true;
    } catch { return false; }
  }

  // Randomize only after an independent ad permission signal. Never persist a user ID.
  function assignment() {
    if (!eligible('adGeneration') && !eligible('playgama')) return 'off';
    try {
      const store = win.sessionStorage;
      const key = 'kt-ads:' + config.experiment;
      const percent = config.treatmentPercent;
      if (!Number.isInteger(percent) || percent < 0 || percent > 100) return 'off';
      let arm = store.getItem(key);
      if (!arm) {
        const draw = win.crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
        arm = draw * 100 < percent ? 'treatment' : 'control';
        store.setItem(key, arm);
      }
      return ['control','treatment'].includes(arm) ? arm : 'off';
    } catch { return 'off'; }
  }

  function resultUnit() {
    const { result, sharedResult } = config.adGeneration;
    const game = current.attribution.game;
    return result && Object.hasOwn(result,game) ? result[game] : sharedResult;
  }
  function record(name, format = 'none', provider = 'none', outcome = 'none') {
    try {
      const unit = provider === 'adgeneration'
        ? String(resultUnit().id)
        : (provider === 'playgama' ? current.attribution.game : 'none');
      return current.onEvent(name, { ad_provider: provider, ad_format: format, ad_status: outcome, ad_unit: unit,
        experiment_id: config.experiment || 'off', test_arm: assignment() });
    } catch { /* measurement must never block the game */ }
  }
  function allowed(provider) {
    return eligible(provider) && assignment() === 'treatment' && !doc.hidden;
  }
  function removeBanner() {
    banner?.remove();
    banner = undefined;
  }
  function refresh() {
    if (!eligible('adGeneration')) removeBanner();
    if (!eligible('playgama')) pendingCancel?.();
    if (!enrolled && !doc.hidden && assignment() !== 'off') enrolled = record('kt_ad_eligible') === true;
  }
  function renderResult() {}
  function validClient() {
    const id = config.playgama?.clid;
    return typeof id === 'string' && /^[A-Za-z0-9_-]{1,96}$/.test(id);
  }
  function loadSDK() {
    if (!sdk) sdk = new Promise((resolve,reject) => {
      const init = async () => {
        if (!allowed('playgama')) return reject(Error('disabled'));
        try {
          await win.pgAds.init({ gameId: current.attribution.game });
          resolve(win.pgAds);
        } catch (e) { reject(e); }
      };
      if (win.pgAds) return void init();
      win.pgAdsCallbacks = win.pgAdsCallbacks || [];
      win.pgAdsCallbacks.push(init);
      const script = doc.createElement('script');
      script.src = 'https://playgama.com/ads/v0.3.js?clid=' + encodeURIComponent(config.playgama.clid);
      script.referrerPolicy = 'strict-origin';
      script.async = true;
      script.onerror = () => reject(Error('SDK unavailable'));
      doc.head.append(script);
    });
    return sdk;
  }
  function canShow(format) {
    if (busy || !allowed('playgama') || !validClient() ||
        config.playgama[format] !== true) return false;
    try {
      const last = Number(win.sessionStorage.getItem('kt-last-fullscreen') || '0');
      return Date.now() - last >= Math.max(120, Number(config.cooldownSeconds) || 120) * 1000;
    } catch { return false; }
  }
  // Shared fullscreen mutex. A late SDK must never open over resumed play.
  // The requesting game pauses input and sound and resumes only after settle.
  function fullscreen(format, hooks) {
    if (!canShow(format) || !['interstitial','rewarded'].includes(format) ||
        typeof hooks?.pause !== 'function' || typeof hooks.resume !== 'function' ||
        (format === 'rewarded' && (hooks.optedIn !== true || typeof hooks.grant !== 'function'))) {
      return Promise.resolve('skipped');
    }
    busy = true;
    return new Promise(resolve => {
      let settled = false, showing = false, earned = false, visible = false, cancelled = false;
      let timer, ad;
      const listeners = {};
      const report = (name,status) => record(name,format,'playgama',status);
      function finish(status) {
        if (settled) return;
        settled = true;
        win.clearTimeout(timer);
        pendingCancel = undefined;
        for (const [key,fn] of Object.entries(listeners)) ad?.removeEventListener?.(key,fn);
        report('kt_ad_end',status);
        try {
          if (earned && !cancelled && status === 'closed' && eligible('playgama')) {
            hooks.grant();
            report('kt_reward_granted','granted');
          }
        } catch { report('kt_reward_error','error'); }
        busy = false;
        try { hooks.resume(); } catch { /* isolate game hooks */ }
        resolve(status);
      }
      function ready() {
        if (settled || showing) return;
        if (!allowed('playgama')) return finish('cancelled');
        try {
          win.sessionStorage.setItem('kt-last-fullscreen',String(Date.now()));
          showing = true;
          const showingResult = ad.show();
          if (showingResult?.catch) showingResult.catch(() => finish('error'));
          if (!settled) {
            win.clearTimeout(timer);
            // Do not resume underneath an open ad. Recover a missed terminal event.
            let waiting = 0;
            const check = () => {
              if (settled) return;
              if (ad.state === 'closed' || ad.state === 'empty') return finish(ad.state);
              if (!visible && ad.state !== 'showing' && ++waiting >= 3) return finish('timeout');
              timer = win.setTimeout(check,1000);
            };
            timer = win.setTimeout(check,1000);
          }
        } catch { finish('error'); }
      }
      pendingCancel = () => { cancelled = true; if (!showing) finish('cancelled'); };
      try {
        hooks.pause();
        timer = win.setTimeout(() => finish('timeout'),3000);
        loadSDK().then(async api => {
          if (settled) return;
          if (!allowed('playgama')) return finish('cancelled');
          // Apply the retry interval to empty inventory as well as visible ads.
          win.sessionStorage.setItem('kt-last-fullscreen',String(Date.now()));
          report('kt_ad_request');
          ad = await api.requestOutOfPageAd(format);
          if (settled) return;
          if (!ad || ad.state === 'empty' || ad.state === 'closed') return finish('empty');
          Object.assign(listeners, {
            ready, empty: () => finish('empty'), closed: () => finish('closed'),
            error: () => finish('error'),
            viewable: () => {
              if (showing && !settled && !visible) {
                visible = true;
                report('kt_ad_visible','viewable');
              }
            },
            rewarded: () => { if (showing && !settled && format === 'rewarded') earned = true; }
          });
          for (const [key,fn] of Object.entries(listeners)) ad.addEventListener(key,fn);
          if (ad.state === 'ready') ready();
        }).catch(() => finish('error'));
      } catch { finish('error'); }
    });
  }

  function mount(options) {
    if (mounted || !options?.attribution) return;
    const root = doc.getElementById('game');
    if (!root) return;
    current = options;
    mounted = true;
    if (config.enabled) {
      try {
        const bridge = permission();
        bridge.subscribe(refresh);
        consentBridge = bridge;
      } catch { consentBridge = undefined; }
    }
    let lastResult = false, retried = false;
    function update() {
      const result = root.querySelector('.result:not([hidden])');
      const onResult = !!result && root.dataset.phase === 'result' &&
        root.dataset.game === current.attribution.game;
      if (lastResult === onResult) return;
      lastResult = onResult;
      if (!onResult) return removeBanner();
      round++;
      resultAt = win.performance.now();
      retried = false;
      record('game_result');
      renderResult(result);
    }
    const observer = new win.MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ['data-phase','data-game'] });
    refresh();
    update();
    root.addEventListener('click', e => {
      if (!e.isTrusted || !lastResult || e.defaultPrevented) return;
      if (e.target.closest('#share')) record('game_share_intent');
      const retry = e.target.closest('#retry');
      if (!retry || retry.disabled || retried) return;
      record('game_retry');
      retried = true;
      // Keep the first retry free. Intercept only game versions with an explicit
      // pause/resume bridge; legacy builds without one retain the original click.
      let hooks;
      // This pinned Tako Turn build stops simulation at result. Its final
      // oscillator ends within 200ms. Skip fast retries and all unaudited builds.
      if (!hooks && current.attribution.game === 'tako-turn' &&
          doc.querySelector('script[type="module"][src="./assets/index-CFi1mo_1.js"]') &&
          win.performance.now() - resultAt >= 1000 && 'inert' in root && !root.inert) {
        hooks = { pause() { root.inert = true; }, resume() { root.inert = false; } };
      }
      if (round < 2 || !canShow('interstitial') || typeof retry.onclick !== 'function' ||
          typeof hooks?.pause !== 'function' || typeof hooks.resume !== 'function') return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const restart = retry.onclick;
      retry.disabled = true;
      removeBanner();
      fullscreen('interstitial',hooks).finally(() => {
        retry.disabled = false;
        if (lastResult && retry.isConnected && retry.onclick === restart) restart.call(retry);
      });
    }, true);
    win.addEventListener('resize', () => {
      if (banner && !fits(banner, banner.parentElement)) removeBanner();
    });
    win.addEventListener('pagehide', () => {
      denied = true;
      removeBanner();
      pendingCancel?.();
    });
    win.addEventListener('pageshow', () => { denied = false; refresh(); });
  }
  return Object.freeze({ mount, refresh, rewarded: hooks => fullscreen('rewarded', hooks),
    interstitial: hooks => fullscreen('interstitial',hooks) });
}
  const api=createAds(window);
  api.mount({attribution:{game,qa},ageBlocked:blocked,onEvent:()=>true});
})();
