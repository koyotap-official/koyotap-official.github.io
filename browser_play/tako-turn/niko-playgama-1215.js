// Self-hosted Niko Tako Turn only. Consent is local to this page view.
(() => {
  'use strict';
  const game = 'tako-turn';
  const clid = 'p_ea9891ec-6c6a-4058-9c32-9f93b3d618f3';
  const params = new URLSearchParams(location.search);
  const qa = ['qa','test','debug','pg_devtools','preview','debug_mode'].some(k => params.has(k));
  const root = document.getElementById('game');
  const lang = params.get('lang') || document.documentElement.lang;
  if (qa || window !== window.top || location.origin !== 'https://koyotap.com' ||
      !['/browser_play/tako-turn/','/browser_play/tako-turn/index.html'].includes(location.pathname) ||
      !document.querySelector('script[type="module"][src="./assets/index-CFi1mo_1.js"]') ||
      !root || !('inert' in root) || !['ja','ko','en'].includes(lang)) return;

  const copy = (ja,en,ko) => lang === 'ko' ? ko : lang === 'ja' ? ja : en;
  const log = (placement,status) => console.debug('[Tako ads]',placement,status);
  const blocked = () => {
    try {
      const c = JSON.parse(localStorage.getItem('koyotap-browser-game-analytics-v1'));
      return !!(c && c.value === 'minor' && c.until > Date.now());
    } catch { return true; }
  };
  let consent = false, asked = false, away = false, busy = false;
  let sdk, slot, triedBanner = false, cancelPending;
  const eligible = () => consent && !away && !document.hidden && !blocked();
  const onResult = () => root.dataset.game === game && root.dataset.phase === 'result' &&
    !!root.querySelector('.result:not([hidden])');

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.id = 'kt-pg-settings';
  trigger.setAttribute('aria-haspopup','dialog');
  const dialog = document.createElement('dialog');
  dialog.lang = trigger.lang = lang;
  dialog.setAttribute('aria-labelledby','kt-pg-title');
  dialog.setAttribute('aria-describedby','kt-pg-copy');
  dialog.style.cssText = 'max-width:min(390px,92vw);max-height:88dvh;margin:auto;border:0;border-radius:18px;background:#fff9ee;color:#36271c;padding:20px;font:15px/1.6 system-ui';
  dialog.innerHTML = '<h2 id="kt-pg-title" style="font-size:19px;margin:0 0 10px"></h2><p id="kt-pg-copy"></p><a href="https://playgama.com/confidential" target="_blank" rel="noopener noreferrer" style="color:#154a77"></a><div style="display:grid;gap:8px;margin-top:14px"><button type="button"></button><button type="button"></button></div>';
  const [yes,no] = dialog.querySelectorAll('button');
  for (const b of [yes,no]) b.style.cssText = 'border:1px solid #78573c;border-radius:10px;padding:10px;background:#fff;color:#3a2718;font:600 14px system-ui';
  dialog.querySelector('h2').textContent = copy('広告の表示について','Optional ads','광고 표시 안내');
  dialog.querySelector('p').textContent = copy(
    '18歳以上で同意した方には、画面下部にバナー広告が表示されることがあります。「もう一度」を押すと、初回から全画面広告が出る場合があります。配信・計測のため、Playgamaと広告パートナーがIPアドレスや端末情報を受け取り、Cookieなどを使う場合があります。同意はこのページ限りで、広告設定から撤回できます。同意しなくても遊べます。',
    'If you are 18+ and agree, you may see a bottom banner and a full-screen ad when you tap Retry, starting with the first retry. Playgama and its ad partners may receive your IP and device details and use cookies for delivery and measurement. Consent lasts for this page only. You can withdraw in Ad settings or play without ads.',
    '만 18세 이상이며 동의하면 화면 하단에 배너 광고가 표시될 수 있습니다. 첫 번째 다시 하기부터 전면 광고가 표시될 수 있습니다. 광고 전송 및 측정을 위해 Playgama와 광고 파트너가 IP 주소와 기기 정보를 받고 쿠키 등을 사용할 수 있습니다. 동의는 이 페이지에서만 유효하며 광고 설정에서 철회할 수 있습니다. 동의하지 않아도 게임을 할 수 있습니다.');
  dialog.querySelector('a').textContent = copy('Playgamaのプライバシーポリシー','Playgama privacy policy','Playgama 개인정보 처리방침');
  yes.textContent = copy('18歳以上で広告に同意する','I am 18+ and agree to ads','만 18세 이상이며 광고에 동의합니다');
  document.body.append(dialog, trigger);
  const style = document.createElement('style');
  style.textContent = [
    '#kt-pg-settings{position:fixed;z-index:18;right:calc(max(.65rem,env(safe-area-inset-right)) + var(--pg-offset,0px));top:max(4.65rem,calc(env(safe-area-inset-top) + 3.35rem));min-height:34px;background:#fbfcff;color:#182034;border:1px solid #aab4c3;border-radius:10px;padding:4px 8px;font:600 12px system-ui;cursor:pointer}',
    '#game .result #kt-pg-settings{position:static;justify-self:center;margin-top:3px;background:transparent;color:inherit;border-color:#bcb09f}',
    '#game[data-pg-footer]{height:calc(100dvh - var(--pg-height) - 20px - env(safe-area-inset-bottom,0px))}',
    '#kt-pg-footer{background:#f4efe6;color:#59534d;display:grid;justify-items:center;align-content:start;border-top:1px solid #d8cfc1;padding-bottom:env(safe-area-inset-bottom,0px);font:11px/19px system-ui}',
    '#kt-pg-footer>div{display:grid;place-items:center}'
  ].join('\n');
  document.head.append(style);

  // Place the optional control beside the existing settings, outside the board controls.
  function alignSettings() {
    const toggle = document.querySelector('.kt-ga-toggle');
    const width = toggle ? Math.ceil(toggle.getBoundingClientRect().width) + 6 : 0;
    trigger.style.setProperty('--pg-offset',width + 'px');
  }
  alignSettings();
  function updateUI() {
    trigger.hidden = away || blocked() || busy;
    trigger.textContent = copy('広告設定','Ad settings','광고 설정');
    no.textContent = consent ? copy('同意を撤回する','Withdraw consent','동의 철회')
      : copy('広告なしで遊ぶ','Play without ads','광고 없이 플레이');
    const parent = onResult() ? root.querySelector('.result:not([hidden])') : document.body;
    if (trigger.parentNode !== parent) parent.append(trigger);
  }
  function openSettings() {
    if (away || busy || blocked() || document.hidden || dialog.open) return;
    asked = true;
    dialog.showModal();
  }
  function decide(value) {
    const before = consent;
    consent = value && !blocked() && !away;
    dialog.close();
    if (!consent) {
      cancelPending?.();
      releaseBanner();
      triedBanner = false;
    }
    updateUI();
    if (consent && !before) startBanner();
  }
  yes.onclick = e => { if (e.isTrusted) decide(true); };
  no.onclick = () => decide(false);
  trigger.onclick = openSettings;

  // Load once, only after an affirmative choice. Both placements share init.
  function loadSDK() {
    if (!eligible()) return Promise.reject(Error('disabled'));
    if (!sdk) {
      sdk = new Promise((resolve,reject) => {
        const init = async () => {
          if (!eligible()) return reject(Error('disabled'));
          try {
            await window.pgAds.init({ gameId: game });
            resolve(window.pgAds);
          } catch (err) { reject(err); }
        };
        if (window.pgAds) return void init();
        window.pgAdsCallbacks = window.pgAdsCallbacks || [];
        window.pgAdsCallbacks.push(init);
        const script = document.createElement('script');
        script.async = true;
        script.referrerPolicy = 'strict-origin';
        script.src = 'https://playgama.com/ads/v0.3.js?clid=' + encodeURIComponent(clid);
        script.onerror = () => {
          const list = window.pgAdsCallbacks;
          if (Array.isArray(list) && list.includes(init)) list.splice(list.indexOf(init),1);
          script.remove();
          reject(Error('SDK unavailable'));
        };
        document.head.append(script);
      }).catch(err => { sdk = undefined; throw err; });
    }
    return sdk;
  }

  // A separate page placement below the game. The board resizes with its parent.
  function dimensions() {
    const w = document.documentElement.clientWidth;
    const h = window.innerHeight;
    if (w < 300 || h < 460) return null;
    const choices = [[728,90],[468,60],[320,50],[300,50]];
    return choices.filter(([width,height]) => width <= w && (height === 50 || h >= 600));
  }
  function releaseBanner() {
    const old = slot;
    if (!old) return;
    slot = undefined;
    clearTimeout(old.timer);
    for (const [key,fn] of Object.entries(old.listeners)) old.ad?.removeEventListener?.(key,fn);
    old.footer.remove();
    root.removeAttribute('data-pg-footer');
    root.style.removeProperty('--pg-height');
  }
  async function startBanner() {
    if (triedBanner || !eligible() || busy) return;
    const sizes = dimensions();
    if (!sizes) return;
    triedBanner = true;
    const [w,h] = sizes[0];
    const footer = document.createElement('aside');
    footer.id = 'kt-pg-footer';
    footer.lang = lang;
    const label = copy('広告','Advertisement','광고');
    footer.setAttribute('aria-label',label);
    const el = document.createElement('div');
    el.id = 'kt-pg-banner';
    el.style.cssText = 'width:' + w + 'px;height:' + h + 'px';
    footer.append(label,el);
    root.style.setProperty('--pg-height',h + 'px');
    root.setAttribute('data-pg-footer','');
    root.after(footer);
    const unit = slot = {footer,w,h,listeners:{}};
    function done(reason) {
      if (slot !== unit) return;
      log('banner_1',reason);
      releaseBanner();
    }
    function rendered() {
      if (slot !== unit) return;
      clearTimeout(unit.timer);
      log('banner_1','rendered');
    }
    unit.timer = setTimeout(() => done('timeout'),9000);
    try {
      const api = await loadSDK();
      if (slot !== unit || !eligible()) return done('cancelled');
      if (busy) { triedBanner = false; return done('deferred'); }
      log('banner_1','request');
      const ad = await api.requestPageAd({el:el.id, type:'banner_1', sizes});
      if (slot !== unit) return;
      if (!ad || ['empty','closed'].includes(ad.state)) return done('empty');
      unit.ad = ad;
      Object.assign(unit.listeners,{rendered,viewable:rendered,empty:()=>done('empty'),
        closed:()=>done('closed'),error:()=>done('error')});
      for (const [key,fn] of Object.entries(unit.listeners)) ad.addEventListener(key,fn);
      if (['rendered','showing','viewable'].includes(ad.state)) rendered();
    } catch { done('error'); }
  }

  const lastKey = 'kt-last-fullscreen';
  function available() {
    if (busy || !eligible() || !onResult() || root.inert || dialog.open) return false;
    try { return Date.now() - Number(sessionStorage.getItem(lastKey) || 0) >= 120000; }
    catch { return false; }
  }
  function interstitial(retry) {
    // The pinned game build stops simulation at result. Delay a fast click
    // through the short result chime instead of silently skipping the ad.
    const restart = retry.onclick;
    busy = true;
    retry.disabled = true;
    root.inert = true;
    updateUI();
    let settled = false, showing = false, ad, timer, startTimer;
    const listeners = {};
    function finish(reason) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      clearTimeout(startTimer);
      cancelPending = undefined;
      for (const [key,fn] of Object.entries(listeners)) ad?.removeEventListener?.(key,fn);
      log('interstitial',reason);
      root.inert = false;
      retry.disabled = false;
      busy = false;
      if (onResult() && retry.isConnected && retry.onclick === restart) restart.call(retry);
      updateUI();
      startBanner();
    }
    function ready() {
      if (settled || showing) return;
      if (!eligible() || !onResult()) return finish('cancelled');
      try {
        showing = true;
        sessionStorage.setItem(lastKey,String(Date.now()));
        const result = ad.show();
        result?.catch?.(() => finish('error'));
        if (settled) return;
        clearTimeout(timer);
        let polls = 0;
        function check() {
          if (settled) return;
          if (['closed','empty'].includes(ad.state)) return finish(ad.state);
          if (ad.state !== 'showing' && ++polls >= 4) return finish('timeout');
          timer = setTimeout(check,1000);
        }
        timer = setTimeout(check,1000);
      } catch { finish('error'); }
    }
    cancelPending = () => { if (!showing) finish('cancelled'); };
    timer = setTimeout(() => finish('timeout'),4500);
    startTimer = setTimeout(async () => {
      try {
        const api = await loadSDK();
        if (settled) return;
        if (!eligible() || !onResult()) return finish('cancelled');
        // Limit consecutive requests even when the provider has no inventory.
        sessionStorage.setItem(lastKey,String(Date.now()));
        log('interstitial','request');
        ad = await api.requestOutOfPageAd('interstitial');
        if (settled) return;
        if (!ad || ['empty','closed'].includes(ad.state)) return finish('empty');
        Object.assign(listeners,{ready,empty:()=>finish('empty'),closed:()=>finish('closed'),
          error:()=>finish('error'),viewable:()=>log('interstitial','viewable')});
        for (const [key,fn] of Object.entries(listeners)) ad.addEventListener(key,fn);
        if (ad.state === 'ready') ready();
      } catch { finish('error'); }
    },Math.max(0,300 - (performance.now() - resultAt)));
  }
  let resultAt = 0;
  function phase() {
    updateUI();
    if (!onResult()) { startBanner(); return; }
    resultAt = performance.now();
    if (!asked && !document.querySelector('dialog[open],#kt-ga-panel:not([hidden])')) openSettings();
  }
  new MutationObserver(phase).observe(root,{attributes:true,attributeFilter:['data-phase','data-game']});
  root.addEventListener('click',e => {
    const retry = e.target.closest?.('#retry');
    if (!retry || !e.isTrusted || e.defaultPrevented || retry.disabled ||
        typeof retry.onclick !== 'function' || !available()) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    interstitial(retry);
  },true);
  function refresh() {
    if (blocked() || away) return decide(false);
    updateUI();
    if (document.hidden) { cancelPending?.(); return; }
    startBanner();
  }
  window.addEventListener('resize',() => {
    alignSettings();
    if (slot && !dimensions()?.some(([w,h]) => w === slot.w && h === slot.h)) {
      releaseBanner();
      // A new size may be requested at the next round, never for each resize event.
      triedBanner = false;
    }
  });
  window.addEventListener('storage',refresh);
  document.addEventListener('visibilitychange',refresh);
  document.addEventListener('click',e => {
    if (e.target.closest?.('#kt-ga-panel')) queueMicrotask(refresh);
  },true);
  window.addEventListener('pagehide',() => { away = true; decide(false); });
  window.addEventListener('pageshow',() => { away = false; refresh(); });
  phase();
})();
