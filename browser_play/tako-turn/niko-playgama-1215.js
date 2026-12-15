// Self-hosted Niko Tako Turn only. Japan auto mode is separate from explicit opt-in.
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
  // A Japan-only delivery rule is not a signal of user consent.
  const offKey = 'kt-tako-ads-off-v1';
  const optedOut = () => {
    try { return localStorage.getItem(offKey) === '1'; } catch { return true; }
  };
  const restricted = () => blocked() || navigator.globalPrivacyControl === true ||
    navigator.doNotTrack === '1' || window.doNotTrack === '1';
  let mode = 'pending', asked = false, away = false, busy = false;
  let sdk, slot, triedBanner = false, cancelPending, lookup;
  let stopped = false;
  const stoppedHere = () => stopped || optedOut() || restricted();
  const active = () => mode === 'jp' || mode === 'opt-in';
  const eligible = () => active() && !away && !document.hidden && !stoppedHere();
  const agePanelOpen = () => !!document.querySelector('#kt-ga-panel:not([hidden])');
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
  dialog.querySelector('h2').textContent = copy('広告設定と外部送信','Ad settings and data sharing','광고 설정 및 외부 전송');
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = copy('送信先・送信する情報・利用目的','Recipients, data and purposes','전송 대상, 정보 및 목적');
  summary.style.cssText = 'cursor:pointer;text-decoration:underline;padding:6px 0';
  const geoText = document.createElement('p');
  geoText.textContent = copy(
    '端末の時間帯が日本の場合、接続国の判定のためにCountry.is（Line of Flight）に接続します。IPアドレスやブラウザ情報、接続元ドメインが伝わります。Cookieや閲覧ページのURLは送らず、当ゲームでは国コードだけを参照します。',
    'For Japan time zones, Country.is (Line of Flight) receives your IP, browser details and site origin to determine the connection country. We omit cookies and the page URL and use only the country code.',
    '일본 시간대인 경우 접속 국가 판별을 위해 Country.is(Line of Flight)에 IP 주소, 브라우저 정보와 사이트 도메인이 전송됩니다. 쿠키와 페이지 URL은 전송하지 않으며 게임은 국가 코드만 사용합니다.');
  const adText = document.createElement('p');
  adText.textContent = copy(
    '広告配信時は、Playgama（LeadToChanges L.L.C-FZ、アラブ首長国連邦）と広告の入札・配信事業者が、IPアドレス、端末・ブラウザ情報、ページURL、Cookie等の識別子、広告の表示・操作情報を取得する場合があります。広告選定・配信、効果測定、不正防止やサービス改善に使われ、広告のパーソナライズや海外での処理を伴うことがあります。合同会社KoyoTapはゲーム運営費のために広告を掲載します。',
    'For ad selection, delivery, measurement, fraud prevention and service improvement, Playgama (LeadToChanges L.L.C-FZ, UAE) and ad bidders and providers may receive your IP, device and browser details, page URL, cookie identifiers and ad interactions. Processing may include personalization and overseas transfers. Ads support KoyoTap games.',
    'Playgama(LeadToChanges L.L.C-FZ, 아랍에미리트)와 광고 입찰·배포 업체는 광고 선정·배포, 측정, 부정 방지 및 서비스 개선을 위해 IP, 기기 및 브라우저 정보, 페이지 URL, 쿠키 식별자, 광고 상호작용 정보를 받을 수 있습니다. 개인화와 국외 처리가 포함될 수 있습니다. KoyoTap은 게임 운영을 위해 광고를 게재합니다.');
  const policyLink = dialog.querySelector('a');
  policyLink.textContent = copy('Playgamaのプライバシーポリシー','Playgama privacy policy','Playgama 개인정보 처리방침');
  const countryLink = policyLink.cloneNode(false);
  countryLink.href = 'https://country.is/';
  countryLink.textContent = 'Country.is';
  policyLink.before(details);
  details.append(summary, geoText, countryLink, adText, policyLink);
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
    trigger.hidden = away || busy;
    trigger.textContent = copy('広告設定・外部送信','Ad privacy','광고 설정');
    const limited = restricted();
    const isOn = active() && !limited && !optedOut();
    const message = limited
      ? copy('年齢またはプライバシー設定により、広告はオフです。','Ads are off due to age or privacy settings.','연령 또는 개인정보 설정에 따라 광고가 꺼져 있습니다.')
      : isOn
        ? (mode === 'jp'
          ? copy('日本からのアクセスと判定したため、広告を自動表示します。','Ads are shown automatically for connections detected in Japan.','일본 접속으로 판별되어 광고가 자동으로 표시됩니다.')
          : copy('このページでは広告に同意しています。','You agreed to ads for this page.','이 페이지에서 광고에 동의했습니다.'))
        : copy('広告はオフです。18歳以上の方は、このページで広告を許可できます。','Ads are off. Adults may enable them for this page.','광고가 꺼져 있습니다. 만 18세 이상은 이 페이지에서 광고를 허용할 수 있습니다.');
    dialog.querySelector('#kt-pg-copy').textContent = message + (limited ? '' : copy(
      ' 画面下部や「もう一度」を押したときに広告が出ることがあります。Playgamaと広告事業者は配信・計測にIPアドレスやCookie等を使う場合があります。広告をオフにしても遊べます。オフの設定はこのブラウザに保存します。',
      ' Playgama and its partners may use IP addresses and cookies to deliver and measure a bottom banner and full-screen ads on retry. Turning off ads is saved in this browser and does not affect play.',
      ' Playgama와 광고 업체는 하단 배너와 다시 하기 전면 광고의 배포 및 측정에 IP 주소와 쿠키 등을 사용할 수 있습니다. 광고를 꺼도 게임은 계속되며 이 브라우저에 설정이 저장됩니다.'));
    yes.textContent = isOn || limited ? copy('閉じる','Close','닫기')
      : copy('18歳以上で広告に同意する','I am 18+ and agree to ads','만 18세 이상이며 광고에 동의합니다');
    no.hidden = limited;
    no.textContent = isOn ? copy('広告をオフにする','Turn off ads','광고 끄기')
      : copy('広告なしで遊ぶ','Play without ads','광고 없이 플레이');
    const parent = onResult() ? root.querySelector('.result:not([hidden])') : document.body;
    if (trigger.parentNode !== parent) parent.append(trigger);
  }

  function cancelLookup() {
    lookup?.abort();
    lookup = undefined;
  }
  function stopAds() {
    cancelLookup();
    mode = 'off';
    cancelPending?.();
    releaseBanner();
    triedBanner = false;
    updateUI();
  }
  function openSettings() {
    if (away || busy || document.hidden || dialog.open) return;
    // Opening the controls before the lookup finishes cancels automatic delivery.
    if (mode === 'pending') { cancelLookup(); mode = 'ask'; }
    asked = true;
    details.open = false;
    updateUI();
    dialog.showModal();
  }
  yes.onclick = e => {
    if (!e.isTrusted) return;
    dialog.close();
    if (active() || restricted() || away) return;
    try { localStorage.removeItem(offKey); } catch { return; }
    stopped = false;
    mode = 'opt-in';
    updateUI();
    startBanner();
  };
  no.onclick = () => {
    stopped = true;
    try { localStorage.setItem(offKey,'1'); } catch { /* still off in this view */ }
    dialog.close();
    stopAds();
  };
  trigger.onclick = openSettings;

  // Do not infer jurisdiction from the URL, site language, or the time zone alone.
  // Never store the response, send an ID, or contact the ad SDK for this check.
  async function chooseRegion() {
    if (mode !== 'pending' || lookup || away || document.hidden || agePanelOpen()) return;
    if (stoppedHere()) return stopAds();
    const controller = lookup = new AbortController();
    const timer = setTimeout(() => controller.abort(),2500);
    let japan = false;
    try {
      if (Intl.DateTimeFormat().resolvedOptions().timeZone === 'Asia/Tokyo') {
        const response = await fetch('https://api.country.is/', {
          mode:'cors', credentials:'omit', referrerPolicy:'no-referrer',
          cache:'no-store', redirect:'error', signal:controller.signal
        });
        japan = response.ok && (await response.json()).country === 'JP';
      }
    } catch { /* on errors the only path to ads is explicit opt-in */ }
    finally { clearTimeout(timer); }
    if (lookup !== controller || mode !== 'pending') return;
    lookup = undefined;
    if (away || stoppedHere()) return stopAds();
    mode = japan && !controller.signal.aborted ? 'jp' : 'ask';
    updateUI();
    if (mode === 'jp') startBanner();
    else promptOnResult();
  }

  // No fabricated consent, age, country or targeting flags are passed to the SDK.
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
  function promptOnResult() {
    if (mode === 'ask' && !asked && onResult() && !stoppedHere() &&
        !agePanelOpen() && !document.querySelector('dialog[open]')) openSettings();
  }
  function phase() {
    if (onResult()) resultAt = performance.now();
    refresh();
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
    if (away || stoppedHere()) return stopAds();
    updateUI();
    if (document.hidden) { cancelPending?.(); return; }
    if (mode === 'pending') chooseRegion();
    else if (mode === 'ask') promptOnResult();
    else if (active() && !agePanelOpen()) startBanner();
  }
  window.addEventListener('resize',() => {
    alignSettings();
    if (slot && !dimensions()?.some(([w,h]) => w === slot.w && h === slot.h)) {
      releaseBanner();
      triedBanner = false;
    }
  });
  // The existing analytics settings can indicate a minor. They never grant ad consent.
  const agePanel = document.getElementById('kt-ga-panel');
  if (agePanel) new MutationObserver(refresh).observe(agePanel,{attributes:true,attributeFilter:['hidden']});
  window.addEventListener('storage',refresh);
  document.addEventListener('visibilitychange',refresh);
  window.addEventListener('pagehide',() => {
    away = true;
    dialog.close();
    stopAds();
  });
  window.addEventListener('pageshow',e => {
    away = false;
    if (e.persisted) { mode = 'pending'; asked = false; }
    refresh();
  });
  phase();
})();
