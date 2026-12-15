// Only self-hosted short games use this module. No SDKs are imported at startup.
(function (root, create) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = create;
  else root.KoyoTapGameAds = create(root);
})(typeof window === 'object' ? window : this, function create(win) {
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
  function fits(box, result) {
    const bounds = box.getBoundingClientRect();
    const stage = doc.getElementById('game').querySelector('.stage');
    const controls = result.querySelectorAll('button,a');
    return bounds.left >= 0 && bounds.right <= win.innerWidth && bounds.bottom <= win.innerHeight &&
      bounds.top >= 0 && bounds.width >= 320 && bounds.height >= 50 &&
      (!stage || stage.getBoundingClientRect().height >= 180) &&
      Array.from(controls).every(el => el.hidden || el.getBoundingClientRect().bottom <= bounds.top - 24);
  }
  function renderResult(result) {
    if (!allowed('adGeneration') || banner || !result || result.hidden) return;
    const unit = resultUnit();
    if (!unit || !/^[1-9]\d{0,15}$/.test(String(unit.id)) ||
        typeof unit.target !== 'string' || !/^[A-Za-z0-9_-]{1,64}$/.test(unit.target)) return;
    const rect = result.getBoundingClientRect();
    // The panel is bottom anchored. Check the reflowed grid before requesting a tag.
    if (rect.width < 320) return;
    const box = doc.createElement('aside');
    box.setAttribute('aria-label','Advertisement');
    box.style.cssText = 'width:320px;height:50px;flex:none;margin:32px auto 8px;position:relative';
    box.id = 'adg_' + unit.target;
    result.append(box);
    if (!fits(box, result)) {
      box.remove();
      return;
    }
    banner = box;
    const script = doc.createElement('script');
    const url = new URL('https://i.socdm.com/sdk/js/adg-script-loader.js');
    url.search = new URLSearchParams({ id: unit.id, targetID: box.id, adType: 'SP',
      displayid: '1', async: 'true', flexibleOL: 'true', autoPadding: 'true', tagver: '2.0.0' });
    script.async = true;
    script.referrerPolicy = 'strict-origin';
    script.src = url.href;
    script.onerror = () => {
      if (box !== banner) return;
      record('kt_ad_end','banner','adgeneration','error');
      removeBanner();
    };
    record('kt_ad_request','banner','adgeneration');
    // Loading a tag is not proof of an impression. Use reconciled publisher reports.
    box.append(script);
  }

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
      let hooks = win.KoyoTapRoundHooks;
      // This pinned Apple Ribbon build stops simulation at result. Its final
      // oscillator ends within 200ms. Skip fast retries and all unaudited builds.
      if (!hooks && current.attribution.game === 'apple-ribbon' &&
          doc.querySelector('script[type="module"][src="./assets/index-W2f8vRbr.js"]') &&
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
});
