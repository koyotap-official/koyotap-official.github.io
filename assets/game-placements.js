// KoyoTap self-hosted releases. This code never grants analytics consent.
(() => {
  'use strict';
  const enabled = true;
  const params = new URLSearchParams(location.search);
  const entry = /^\/(browser_play|play)\/([a-z0-9]+(?:-[a-z0-9]+)*)(?:\/(?:index\.html)?|\.html)$/.exec(location.pathname);
  const qa = ['qa','test','debug','pg_devtools','preview','debug_mode','h5ads','video','record','capture','noads']
    .some(k => params.has(k)) || params.getAll('utm_content').some(v => /_qa$/i.test(v));
  if (!enabled || qa || !entry || window !== window.top || location.origin !== 'https://koyotap.com' ||
      document.getElementById('kt-pg-settings') || !('inert' in HTMLElement.prototype) ||
      typeof HTMLDialogElement === 'undefined' || window.KoyoTapGameInventory?.enabled ||
      document.querySelector('script[src*="niko-playgama-1215.js"]')) return;
  const game = entry[2];
  const wrap = document.querySelector('[data-game-frame-wrap]');
  const shell = document.querySelector('[data-game-frame-shell]');
  const isFrame = !!(wrap && shell && document.querySelector('iframe[data-game-frame]'));
  if (entry[1] === 'play' && !isFrame) return;
  const snow = game === 'yukidaruma';
  const inbox = game === 'inbox-judge';
  const root = isFrame ? shell : snow ? document.getElementById('cv') :
    document.querySelector('main#game,main#app,body>main,[data-kt-stage]');
  if (!root || (!isFrame && !snow && root.dataset.game && root.dataset.game !== game)) return;
  const requestedLang = params.get('lang') || document.documentElement.lang || navigator.language || 'en';
  const lang = /^(?:ja|ko)(?:-|$)/.test(requestedLang) ? requestedLang.slice(0,2) : 'en';
  const clid = 'p_ea9891ec-6c6a-4058-9c32-9f93b3d618f3';
  const playDoc = () => {
    if (!isFrame) return document;
    try {
      const frame = shell.querySelector('iframe[data-game-frame]');
      const doc = frame?.contentDocument;
      if (doc?.location.origin === location.origin && doc.location.pathname === '/' + entry[1] + '/' + game + '/game/') return doc;
    } catch { /* cross-origin frames cannot opt into this bridge */ }
    return null;
  };
  // Only real result controls. Never match the wrapper's network retry or in-round resets.
  const replayButtons = {
    'inbox-judge':'#end:not(.hide) #retry',
    yukidaruma:'#result.on #again',
    'case-deco':'#result:not([hidden]) [data-action="newDesign"]',
    'honest-talk':'.result:not([hidden]) #again',
    'last-crisp':'.result:not([hidden]) button',
    'sleepy-cat':'.result:not([hidden]) button',
    'screen-workshop':'.result:not([hidden]) .again',
    'yakisoba-drain':'.result:not([hidden]) .retry',
    'gift-wrap':'.result:not([hidden]) .again',
    'wild-dumpling':'.result:not([hidden]) .again',
    'cotton-candy':'.result:not([hidden]) .again',
    'quirky-stamp':'.result:not([hidden]) .again',
    'tall-tales':'#result-controls #replay',
    'idiom-lab':'#retry',
    'craft-studio':'#finish-new',
    'cake-lettering':'#cake-replay',
    'little-fish-trios':'#result-primary',
    'color-sculptures':'.modal-layer [data-action="confirm-restart"]',
    'glowline-pipes':'.result-card [data-action="next"]'
  };
  const retrySelector = replayButtons[game] || '.result:not([hidden]) #retry,[data-kt-result]:not([hidden]) [data-kt-retry]';
  function replayButton() {
    const doc = playDoc();
    if (!doc) return null;
    const btn = doc.querySelector(retrySelector);
    if (!btn || btn.disabled || btn.closest('[hidden], [aria-hidden="true"], .hide') ||
        !btn.getClientRects().length || doc.defaultView.getComputedStyle(btn).visibility === 'hidden') return null;
    if (game === 'idiom-lab' && !doc.querySelector('#result:not([hidden])')) return null;
    if (game === 'color-sculptures' && !doc.querySelector('.modal-layer .result-stars.loss')) return null;
    if (game === 'little-fish-trios' && !doc.querySelector('#result-undo,#result-shuffle')) return null;
    if (game === 'glowline-pipes' && !/REPLAY|もう一度/i.test(btn.textContent)) return null;
    return btn;
  }
  const copy = (ja,en,ko) => lang === 'ko' ? ko : lang === 'ja' ? ja : en;
  const log = (placement,status) => console.debug('[KoyoTap ads]',game,placement,status);
  const blocked = () => {
    try {
      const c = JSON.parse(localStorage.getItem('koyotap-browser-game-analytics-v1'));
      return !!(c && c.value === 'minor' && c.until > Date.now());
    } catch { return true; }
  };
  // A Japan-only delivery rule is not a signal of user consent.
  const offKey = 'kt-browser-ads-off-v1';
  const legacyOff = 'kt-tako-ads-off-v1';
  const optedOut = () => {
    try { return localStorage.getItem(offKey) === '1' || localStorage.getItem(legacyOff) === '1'; } catch { return true; }
  };
  const restricted = () => blocked() || navigator.globalPrivacyControl === true ||
    navigator.doNotTrack === '1' || window.doNotTrack === '1';
  let mode = 'pending', asked = false, away = false, busy = false;
  let sdk, slot, triedBanner = false, cancelPending, lookup;
  let stopped = false;
  const stoppedHere = () => stopped || optedOut() || restricted();
  const active = () => mode === 'jp' || mode === 'opt-in';
  const eligible = () => active() && !away && !document.hidden && !stoppedHere() && !window.KoyoTapGameInventory?.enabled;
  const agePanelOpen = () => !!document.querySelector('#kt-ga-panel:not([hidden])');

  // Never turn on the site's paused page analytics. Games with a consent panel use
  // its live Google tag. Other entries have a separate opt-in for ad diagnostics.
  const gaId = 'G-KT8SK6QRFJ';
  const disableGa = 'ga-disable-' + gaId;
  const gameChoice = 'koyotap-browser-game-analytics-v1';
  const metricsChoice = 'kt-ad-metrics-v1';
  const gameAnalytics = snow || !!document.querySelector('#kt-ga-panel,script[src*="browser-game-measurement.js"]');
  const lifetime = 180 * 86400;
  let metricsLoaded = false, metricsDisabled = false, pausedByUs = false, expiry;
  function permission(key) {
    const data = JSON.parse(localStorage.getItem(key));
    return data && Number.isFinite(data.until) && data.until > Date.now() ? data : null;
  }
  function optInStamp() {
    try {
      if (metricsDisabled || restricted()) return 0;
      const pref = permission(gameChoice);
      if (gameAnalytics) {
        return pref?.value === 'allow' && window[disableGa] === false && typeof window.gtag === 'function'
          ? pref.until : 0;
      }
      const consent = permission(metricsChoice);
      return consent?.value === 'allow' && !['minor','revoked'].includes(pref?.value) ? consent.until : 0;
    } catch { return 0; }
  }
  function stopMetrics() {
    if (gameAnalytics) return;
    clearTimeout(expiry);
    if (metricsLoaded && window[disableGa] !== true) {
      pausedByUs = true;
      window[disableGa] = true;
    }
    for (const path of ['/browser_play/','/play/']) {
      for (const cookie of ['ktad_ga','ktad_ga_' + gaId.slice(2)]) {
        document.cookie = cookie + '=; Max-Age=0; Path=' + path + '; SameSite=Lax; Secure';
      }
    }
  }
  function metricsTag() { window.ktAdLayer.push(arguments); }
  function enableMetrics(stamp) {
    if (window[disableGa] === true && !pausedByUs) return false;
    if (pausedByUs) { window[disableGa] = false; pausedByUs = false; }
    checkMetrics();
    if (metricsLoaded) return true;
    window.ktAdLayer = [];
    const adsDenied = { ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied' };
    metricsTag('consent','default',{...adsDenied,analytics_storage:'denied'});
    metricsTag('consent','update',{...adsDenied,analytics_storage:'granted'});
    metricsTag('js',new Date());
    metricsTag('config',gaId,{
      send_page_view:false, allow_google_signals:false, allow_ad_personalization_signals:false,
      cookie_domain:'none', cookie_prefix:'ktad', cookie_path:'/' + entry[1] + '/',
      cookie_expires:Math.min(lifetime,Math.ceil((stamp-Date.now())/1000)), cookie_update:false,
      cookie_flags:'SameSite=Lax;Secure', page_referrer:'', page_location:location.origin + location.pathname,
      page_title:'KoyoTap Play – ' + game, language:lang
    });
    const script = document.createElement('script');
    script.referrerPolicy = 'no-referrer';
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + gaId + '&l=ktAdLayer';
    document.head.append(script);
    metricsLoaded = true;
    return true;
  }
  function checkMetrics() {
    if (gameAnalytics) return;
    clearTimeout(expiry);
    const stamp = optInStamp();
    if (!stamp) stopMetrics();
    // Browser timers support at most 2^31-1 milliseconds.
    else expiry = setTimeout(checkMetrics,Math.min(2147483647,Math.max(1,stamp-Date.now())));
  }
  // Capture the grant at the start of each attempt. Do not replay older activity
  // if the visitor opts in while the SDK is still loading or showing an ad.
  function measureAttempt(unit) {
    const stamp = optInStamp();
    const banner = unit === 'banner_1';
    const rewarded = unit === 'rewarded';
    let requested = false, finished = false, completed = false;
    return status => {
      try {
        if (!stamp || !eligible() || stamp !== optInStamp()) return;
        let name;
        if (status === 'rewarded' && rewarded && requested && !completed) {
          completed = true;
          name = 'kt_ad_rewarded_complete';
        } else if (finished) return;
        else if (status === 'request' && !requested) {
          requested = true;
          name = 'kt_ad_request';
        } else if (['viewable','showing','viewport'].includes(status) && requested) {
          name = banner ? 'kt_ad_banner_viewable' : rewarded ? 'kt_ad_rewarded_viewable' : 'kt_ad_interstitial_viewable';
        } else if (status === 'empty' && requested) {
          name = 'kt_ad_no_fill';
        } else if (status === 'error' || status === 'timeout') {
          name = 'kt_ad_error';
          if (!requested) status = 'sdk_' + status;
        } else return;
        if (name !== 'kt_ad_request' && name !== 'kt_ad_rewarded_complete') finished = true;
        const fields = { send_to:gaId, game_id:game, ad_provider:'playgama',
          ad_format:banner ? 'banner' : unit, ad_unit:unit, ad_status:status };
        if (gameAnalytics) {
          const attribution = window.KoyoTapChannels?.read(location.href,game,document.referrer);
          if (attribution?.qa) return;
          if (attribution) {
            fields.x_account = attribution.account;
            fields.post_key = attribution.post || 'unknown';
          }
          window.gtag('event',name,fields);
        } else if (enableMetrics(stamp)) metricsTag('event',name,fields);
      } catch { /* Measurement must never delay ads or a replay. */ }
    };
  }

  // Keep analytics and advertising controls separately accessible.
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
  no.autofocus = true;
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
    '広告配信時は、Playgama（LeadToChanges L.L.C-FZ、アラブ首長国連邦）と広告の入札・配信事業者が、IPアドレス、端末・ブラウザ情報、ページURL、Cookie等の識別子、広告の表示・操作情報を取得する場合があります。広告選定・配信、効果測定、不正防止やサービス改善に使われ、現在は非パーソナライズ広告を使用し、国外で処理される場合があります。合同会社KoyoTapはゲーム運営費のために広告を掲載します。',
    'For ad selection, delivery, measurement, fraud prevention and service improvement, Playgama (LeadToChanges L.L.C-FZ, UAE) and ad bidders and providers may receive your IP, device and browser details, page URL, cookie identifiers and ad interactions. Current ads are non-personalized. Data may be processed overseas. Ads support KoyoTap games.',
    'Playgama(LeadToChanges L.L.C-FZ, 아랍에미리트)와 광고 입찰·배포 업체는 광고 선정·배포, 측정, 부정 방지 및 서비스 개선을 위해 IP, 기기 및 브라우저 정보, 페이지 URL, 쿠키 식별자, 광고 상호작용 정보를 받을 수 있습니다. 비개인화 광고를 사용하며 정보가 국외에서 처리될 수 있습니다. KoyoTap은 게임 운영을 위해 광고를 게재합니다.');
  const policyLink = dialog.querySelector('a');
  policyLink.textContent = copy('Playgamaのプライバシーポリシー','Playgama privacy policy','Playgama 개인정보 처리방침');
  const notice = document.createElement('a');
  notice.href = '/privacy-policy.html?lang=' + (lang === 'ja' ? 'ja' : 'en') + '#web-ads-' + (lang === 'ja' ? 'ja' : 'en');
  notice.textContent = copy('KoyoTapの広告方針','KoyoTap ad privacy','KoyoTap 광고 정책');
  notice.target = '_blank';
  notice.rel = 'noopener noreferrer';
  notice.style.cssText = 'display:block;color:#154a77;margin-top:6px';
  const countryLink = policyLink.cloneNode(false);
  countryLink.href = 'https://country.is/';
  countryLink.textContent = 'Country.is';
  policyLink.before(details);
  details.append(summary, geoText, countryLink, adText, policyLink, notice);
  const metricsControl = document.createElement('button');
  const metricsInfo = document.createElement('p');
  if (!gameAnalytics) {
    metricsControl.type = 'button';
    metricsControl.style.cssText = no.style.cssText;
    metricsInfo.id = 'kt-metrics-info';
    metricsControl.setAttribute('aria-describedby',metricsInfo.id);
    metricsInfo.textContent = copy(
      '任意の広告動作解析です。許可するとGoogle アナリティクスがCookieを使い、ゲーム名、広告の種類、リクエスト、表示、在庫切れ、エラーを計測します。この設定を使うゲームで最長180日間有効です。ここでいつでもオフにできます。',
      'Optional diagnostics. Google Analytics uses cookies to measure the game, ad format, requests, views, no fill and errors. Applies to games with this option for up to 180 days. Turn it off here at any time.',
      '선택 사항입니다. Google 애널리틱스가 쿠키를 사용해 게임명, 광고 유형, 요청, 표시, 재고 없음, 오류를 측정합니다. 이 옵션이 있는 게임에서 최대 180일간 적용되며 여기서 언제든지 끌 수 있습니다.');
    const privacy = notice.cloneNode(false);
    privacy.href = notice.href.replace('#web-ads-','#analytics-');
    privacy.textContent = copy('解析について','Analytics details','분석 안내');
    dialog.append(metricsInfo,privacy,metricsControl);
    metricsControl.onclick = e => {
      if (!e.isTrusted || !dialog.open) return;
      const revoke = !!optInStamp();
      metricsDisabled = revoke;
      try {
        if (revoke) localStorage.removeItem(metricsChoice);
        else if (!restricted()) localStorage.setItem(metricsChoice,
          JSON.stringify({value:'allow',until:Date.now()+lifetime*1000}));
      } catch { metricsDisabled = true; }
      if (!optInStamp()) stopMetrics();
      updateUI();
    };
    window.addEventListener('storage',e => {
      if (e.key === metricsChoice || e.key === gameChoice || e.key === null) {
        if (e.key === metricsChoice) metricsDisabled = false;
        checkMetrics();
        updateUI();
      }
    });
    window.addEventListener('pageshow',() => { if (metricsLoaded) checkMetrics(); });
  } else {
    metricsInfo.textContent = copy(
      '解析を許可した場合は、Google アナリティクスで広告のリクエスト、表示、在庫切れ、エラーを計測します。「解析設定」で変更できます。',
      'With analytics permission, Google Analytics measures ad requests, views, no fill and errors. You can change this in Analytics.',
      '분석 허용 시 Google 애널리틱스에서 광고 요청, 표시, 재고 없음, 오류를 측정합니다. 분석 설정에서 변경할 수 있습니다.');
    details.append(metricsInfo);
  }
  document.body.append(dialog, trigger);
  const style = document.createElement('style');
  style.textContent = [
    '#kt-pg-settings{all:initial;box-sizing:border-box;position:fixed;z-index:18;right:calc(max(9px,env(safe-area-inset-right)) + var(--pg-offset,0px));top:max(4.65rem,calc(env(safe-area-inset-top) + 3.35rem));min-height:32px;background:#fbfcff;color:#182034;border:1px solid #aab4c3;border-radius:10px;padding:4px 8px;font:600 12px system-ui;cursor:pointer;touch-action:manipulation}',
    '#kt-pg-settings:focus-visible{outline:3px solid #6c92ff}#kt-pg-settings[hidden]{display:none!important}',
    '#kt-pg-options::backdrop{background:#0d162780}#kt-pg-options{touch-action:pan-y;overscroll-behavior:contain;text-align:left;color-scheme:light}#kt-pg-options p{font:inherit;color:inherit;margin:8px 0}',
    '#kt-pg-options button{display:block;width:100%;height:auto;min-height:44px;font:600 14px/1.4 system-ui;cursor:pointer}#kt-pg-options button[hidden]{display:none!important}',
    'html[data-pg-space] body>main,html[data-pg-space] [data-kt-stage]{height:calc(100dvh - var(--kt-ad-space))!important;max-height:calc(100dvh - var(--kt-ad-space))!important}',
    'html[data-pg-space] .studio .modal,html[data-pg-space] .share-sheet{bottom:var(--kt-ad-space)!important}',
    'html[data-pg-space="yukidaruma"] :is(#result,#bot,#title,#rank),html[data-pg-space="inbox-judge"] .ov{bottom:var(--kt-ad-space)!important}',
    'html[data-pg-space="yukidaruma"] #cv{height:calc(100dvh - var(--kt-ad-space))!important}',
    'html[data-pg-space="yukidaruma"] #result:not(.on){visibility:hidden}',
    'html[data-pg-space="yukidaruma"] #result{max-height:calc(100dvh - var(--kt-ad-space));overflow:auto}',
    '#kt-pg-footer{box-sizing:border-box;position:fixed;left:0;right:0;bottom:0;width:100%;height:var(--kt-ad-space);z-index:15;background:#f4f5f8;color:#505766;display:grid;justify-items:center;align-content:start;grid-template-rows:22px auto;line-height:22px;border-top:1px solid #c9cdd2;padding-bottom:env(safe-area-inset-bottom,0px);font:11px/22px system-ui;text-align:center}',
    '#kt-pg-banner{display:grid;place-items:center;align-self:start}',
    '[data-game-frame-shell][data-pg-frame]{position:relative;padding:0}[data-game-frame-shell][data-pg-frame].play-frame-shell--fallback-fullscreen{position:fixed}',
    '[data-game-frame-shell][data-pg-frame] iframe[data-game-frame]{height:calc(100% - var(--kt-ad-space))!important}',
    '[data-game-frame-shell] #kt-pg-footer{position:absolute}',
    '[data-game-frame-wrap] #kt-pg-settings{position:static;margin-inline-end:auto;font-size:20px;min-width:44px;min-height:44px;text-align:center}'
  ].join('\n');
  document.head.append(style);
  dialog.id = 'kt-pg-options';
  const toolbar = wrap?.querySelector('.play-frame-toolbar');
  if (toolbar) toolbar.prepend(trigger);

  // Place the control alongside the existing settings.
  function alignSettings() {
    const toggle = document.querySelector('.kt-ga-toggle');
    const width = toggle ? Math.ceil(toggle.getBoundingClientRect().width) + 6 : 0;
    trigger.style.setProperty('--pg-offset',width + 'px');
  }
  alignSettings();
  function updateUI() {
    trigger.hidden = away || busy;
    const disclosureLabel = copy('広告設定・外部送信','Ad privacy','광고 설정');
    trigger.textContent = toolbar ? 'ⓘ' : disclosureLabel;
    if (toolbar) {
      trigger.title = disclosureLabel;
      trigger.setAttribute('aria-label', disclosureLabel);
    }
    const limited = restricted();
    if (!gameAnalytics) {
      let disabled = limited;
      try { disabled ||= permission(gameChoice)?.value === 'revoked'; } catch { disabled = true; }
      metricsControl.disabled = disabled;
      metricsControl.textContent = disabled ? copy('解析オフ','Analytics off','분석 꺼짐') :
        optInStamp() ? copy('広告動作の解析をオフにする','Turn off ad analytics','광고 분석 끄기') :
        copy('18歳以上で広告動作の解析を許可','I am 18+ and allow ad analytics','만 18세 이상이며 광고 분석 허용');
    }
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
    if (!limited && root.querySelector('[data-kt-reward]')) dialog.querySelector('#kt-pg-copy').textContent += copy(
      ' 追加の挑戦は、希望する場合だけ動画広告の視聴後に遊べます。',
      ' An optional challenge is available after watching a video ad.',
      ' 추가 도전을 원하면 동영상 광고를 끝까지 시청한 후 플레이할 수 있어요.');
    yes.textContent = isOn || limited ? copy('閉じる','Close','닫기')
      : copy('18歳以上で広告に同意する','I am 18+ and agree to ads','만 18세 이상이며 광고에 동의합니다');
    no.hidden = limited;
    no.textContent = isOn ? copy('広告をオフにする','Turn off ads','광고 끄기')
      : copy('広告なしで遊ぶ','Play without ads','광고 없이 플레이');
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
    try { localStorage.removeItem(offKey); localStorage.removeItem(legacyOff); } catch { return; }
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
    const w = isFrame ? Math.min(shell.clientWidth,window.innerWidth) : document.documentElement.clientWidth;
    const h = isFrame ? Math.min(shell.clientHeight,window.innerHeight) : window.innerHeight;
    if (w < 300 || h < (isFrame ? 440 : 500)) return null;
    return [[728,90],[468,60],[320,50],[300,50]].filter(([width,height]) => width <= w && (height === 50 || h >= 680));
  }
  function reserve(height) {
    const html = document.documentElement;
    if (height) {
      html.style.setProperty('--kt-ad-space','calc(' + (height + 23) + 'px + env(safe-area-inset-bottom,0px))');
      if (isFrame) shell.setAttribute('data-pg-frame','');
      else html.setAttribute('data-pg-space',game);
    } else {
      html.style.removeProperty('--kt-ad-space');
      html.removeAttribute('data-pg-space');
      shell?.removeAttribute('data-pg-frame');
    }
    if (snow || inbox) window.dispatchEvent(new Event('resize'));
  }
  function releaseBanner() {
    const old = slot;
    if (!old) return;
    slot = undefined;
    clearTimeout(old.timer);
    old.stopObserving?.();
    for (const [key,fn] of Object.entries(old.listeners)) old.ad?.removeEventListener?.(key,fn);
    old.footer.remove();
    reserve(0);
  }
  async function startBanner() {
    if (isFrame && (wrap.hidden || !playDoc() || !bound)) return;
    if (triedBanner || !eligible() || busy || agePanelOpen()) return;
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
    (isFrame ? shell : document.body).append(footer);
    reserve(h);
    const unit = slot = {footer,w,h,listeners:{}};
    const metric = measureAttempt('banner_1');
    function reportView(source) {
      if (slot !== unit || !eligible()) return;
      unit.stopObserving?.();
      unit.viewed = true;
      metric(source);
    }
    // Some creatives render before SDK listeners attach. Only observe a rendered
    // creative, never the footer or a reserved blank slot. Require 1s at >=50%.
    function observeCreative() {
      if (unit.viewed || unit.stopObserving || !optInStamp() || !window.IntersectionObserver) return;
      const creative = el.querySelector('iframe,img,video,canvas');
      if (!creative) return;
      let timer, visible = false;
      const clear = () => { clearTimeout(timer); timer = undefined; };
      const canCount = () => slot === unit && visible && eligible() && !busy &&
        !dialog.open && !agePanelOpen() && creative.isConnected && el.contains(creative) &&
        (!creative.checkVisibility || creative.checkVisibility({opacityProperty:true,visibilityProperty:true}));
      const refreshView = () => {
        clear();
        if (canCount()) timer = setTimeout(() => {
          if (canCount()) reportView('viewport');
        },1000);
      };
      const observer = new IntersectionObserver(records => {
        const record = records[records.length-1];
        visible = record.isIntersecting && record.intersectionRatio >= 0.5 &&
          record.boundingClientRect.width >= 250 && record.boundingClientRect.height >= 40;
        refreshView();
      },{threshold:[0,0.5]});
      unit.stopObserving = () => {
        clear();
        observer.disconnect();
        document.removeEventListener('visibilitychange',refreshView);
        dialog.removeEventListener('close',refreshView);
        unit.stopObserving = undefined;
      };
      observer.observe(creative);
      document.addEventListener('visibilitychange',refreshView);
      dialog.addEventListener('close',refreshView);
    }
    function done(reason) {
      if (slot !== unit) return;
      log('banner_1',reason);
      metric(reason);
      releaseBanner();
    }
    function rendered() {
      if (slot !== unit) return;
      clearTimeout(unit.timer);
      log('banner_1','rendered');
      if (unit.ad?.state === 'showing') reportView('showing');
      else if (unit.ad?.state === 'viewable') reportView('viewable');
      else {
        try { observeCreative(); } catch { /* Keep SDK notifications active. */ }
      }
    }
    unit.timer = setTimeout(() => done('timeout'),9000);
    try {
      const api = await loadSDK();
      if (slot !== unit || !eligible()) return done('cancelled');
      if (busy) { triedBanner = false; return done('deferred'); }
      log('banner_1','request');
      metric('request');
      const ad = await api.requestPageAd({el:el.id, type:'banner_1', sizes});
      if (slot !== unit) return;
      if (!ad || ad.state === 'empty') return done('empty');
      if (ad.state === 'closed') return done('closed');
      unit.ad = ad;
      Object.assign(unit.listeners,{rendered,viewable:()=>{ clearTimeout(unit.timer); reportView('viewable'); },empty:()=>done('empty'),
        closed:()=>done('closed'),error:()=>done('error')});
      for (const [key,fn] of Object.entries(unit.listeners)) ad.addEventListener(key,fn);
      if (['rendered','showing','viewable'].includes(ad.state)) rendered();
    } catch { done('error'); }
  }

  const lastKey = 'kt-last-fullscreen';
  function available() {
    if (busy || !eligible() || root.inert || dialog.open || agePanelOpen() || document.fullscreenElement) return false;
    try { return Date.now() - Number(sessionStorage.getItem(lastKey) || 0) >= 120000; }
    catch { return false; }
  }
  // Both placements share the SDK, privacy checks, fullscreen lock and cooldown.
  function interstitial(stillHere, resume, reward = false) {
    const unit = reward ? 'rewarded' : 'interstitial';
    const metric = measureAttempt(unit);
    let earned = false;
    busy = true;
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
      for (const [key,fn] of Object.entries(listeners)) {
        try { ad?.removeEventListener?.(key,fn); } catch { /* settled guards late callbacks */ }
      }
      log(unit,reason);
      metric(reason);
      root.inert = false;
      busy = false;
      if (reward) resume(earned && reason === 'closed' && !away && active() && !stoppedHere() &&
        stillHere() ? 'earned' : reason === 'closed' && showing ? 'skipped' : 'unavailable');
      else if (!away && stillHere()) resume();
      updateUI();
      startBanner();
    }
    function ready() {
      if (settled || showing) return;
      if (!eligible() || !stillHere()) return finish('cancelled');
      try {
        showing = true;
        sessionStorage.setItem(lastKey,String(Date.now()));
        const result = ad.show();
        result?.catch?.(() => finish('error'));
        if (settled) return;
        if (!reward && ad.state === 'showing') metric('showing');
        clearTimeout(timer);
        const began = performance.now();
        let polls = 0;
        function check() {
          if (settled) return;
          if (['closed','empty'].includes(ad.state)) return finish(ad.state);
          if (!reward && ad.state === 'showing') metric('showing');
          if ((!reward && ad.state !== 'showing' && ++polls >= 4) || performance.now() - began > 150000) return finish('timeout');
          timer = setTimeout(check,1000);
        }
        timer = setTimeout(check,1000);
      } catch { finish('error'); }
    }
    cancelPending = () => { if (!showing || (reward && (away || !active() || stoppedHere()))) finish('cancelled'); };
    timer = setTimeout(() => finish('timeout'),4500);
    startTimer = setTimeout(async () => {
      try {
        const api = await loadSDK();
        if (settled) return;
        if (!eligible() || !stillHere()) return finish('cancelled');
        // Limit consecutive requests even when the provider has no inventory.
        sessionStorage.setItem(lastKey,String(Date.now()));
        log(unit,'request');
        metric('request');
        ad = await api.requestOutOfPageAd(unit);
        if (settled) return;
        if (!ad || ad.state === 'empty') return finish('empty');
        if (ad.state === 'closed') return finish('closed');
        Object.assign(listeners,{ready,empty:()=>finish('empty'),closed:()=>finish('closed'),
          error:()=>finish('error'),viewable:()=>{
            if (showing && !settled) { log(unit,'viewable'); metric('viewable'); }
          }});
        if (reward) listeners.rewarded = () => {
          if (!showing || settled || earned || away || !active() || stoppedHere() || !stillHere()) return;
          earned = true;
          metric('rewarded');
        };
        for (const [key,fn] of Object.entries(listeners)) ad.addEventListener(key,fn);
        if (ad.state === 'ready') ready();
      } catch { finish('error'); }
    },Math.max(0,300 - (performance.now() - resultAt)));
  }
  let resultAt = 0;
  // An explicit, visible result button is the only way to start a reward.
  if (entry[1] === 'browser_play' && !isFrame && root.querySelector('button[data-kt-reward]')) {
    window.KoyoTapRewarded = async event => {
      const button = event?.currentTarget;
      const present = () => root.dataset.phase === 'result' && root.contains(button) &&
        button.matches('button[data-kt-reward]:not([data-kt-retry])') &&
        button.closest('[data-kt-result]') && !button.closest('[hidden],[aria-hidden="true"]') &&
        button.getClientRects().length && getComputedStyle(button).visibility !== 'hidden';
      if (!event?.isTrusted || event.type !== 'click' || !button || !button.contains(event.target) ||
          button.disabled || !present() || busy || !eligible()) return 'unavailable';
      if (!available()) return 'later';
      return new Promise(resolve => interstitial(present,resolve,true));
    };
  }
  function promptOnResult() {
    if (mode !== 'ask' || asked || document.hidden || agePanelOpen() || stoppedHere() ||
        document.querySelector('dialog[open]')) return;
    // Wrapped games offer the choice on the poster, standalone games at a natural break.
    if (isFrame ? wrap.hidden || replayButton() : replayButton()) openSettings();
  }
  function watchResult() {
    if (!isFrame && mode === 'ask' && !asked) promptOnResult();
    if (!isFrame && root.dataset.phase === 'result' && !resultAt) resultAt = performance.now();
    else if (root.dataset.phase !== 'result') resultAt = 0;
  }
  function connect(doc) {
    if (!doc || !doc.defaultView || doc === bound) return;
    bound = doc;
    if (isFrame && (game === 'block-crush' || game === 'cube-merge-shot')) {
      // Only the game's "play again" action calls this. Manual resets stay untouched.
      doc.defaultView.KoyoTapReplay = resume => {
        if (busy) return;
        if (playDoc() !== doc || !available() || !doc.defaultView.navigator.userActivation?.isActive) return resume();
        interstitial(() => playDoc() === doc, resume);
      };
      return;
    }
    const target = isFrame || snow ? doc : root;
    target.addEventListener('click', e => {
      if (!e.isTrusted || e.defaultPrevented || !e.target.closest?.(retrySelector)) return;
      const retry = replayButton();
      if (!retry || !retry.contains(e.target) || !available()) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      interstitial(() => retry.isConnected && replayButton() === retry, () => retry.click());
    }, true);
  }
  let bound;
  if (isFrame) {
    const bind = () => {
      connect(playDoc());
      if (wrap.hidden || !shell.querySelector('iframe[data-game-frame]')?.getAttribute('src')) {
        releaseBanner();
        triedBanner = false;
      } else if (eligible()) startBanner();
    };
    shell.addEventListener('load', e => { if (e.target.matches?.('iframe[data-game-frame]')) bind(); }, true);
    new MutationObserver(bind).observe(wrap,{attributes:true,attributeFilter:['hidden']});
    bind();
  } else {
    connect(document);
    const observer = new MutationObserver(watchResult);
    const resultNode = snow ? document.querySelector('#result') : root.querySelector('#result,.result,#end,[data-kt-result]');
    observer.observe(root, {attributes:true,attributeFilter:['data-phase','data-game'],childList:!resultNode,subtree:!resultNode});
    if (resultNode) observer.observe(resultNode, {attributes:true,attributeFilter:['hidden','class','aria-hidden'],childList:true});
  }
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
    if (!slot && eligible()) startBanner();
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
  // Toto result challenge v1
  (function installTotoChallenge() {
  if (isFrame || !gameAnalytics || !game.startsWith('toto-') ||
      !document.querySelector('script[data-game="'+game+'"][data-toto-rewarded="v1"]')) return;
  const spent = new WeakSet();
  const previousUI = updateUI;
  updateUI = function () {
    previousUI();
    if (!restricted()) dialog.querySelector('#kt-pg-copy').textContent += copy(
      ' 任意の動画広告を最後まで見ると、特別なステージに1回挑戦できます。',
      ' Finish an optional video ad to play one special round.',
      ' 선택한 동영상 광고를 끝까지 보면 특별 스테이지에 한 번 도전할 수 있어요.');
  };
  function state() {
    if (busy || root.inert) return 'busy';
    if (away || document.hidden || stoppedHere() || agePanelOpen() || dialog.open ||
        document.fullscreenElement || window.KoyoTapGameInventory?.enabled) return 'off';
    if (mode === 'ask') return 'ask';
    if (!eligible()) return 'off';
    return available() ? 'ready' : 'cooldown';
  }

  function watch(event, offer) {
    const button = event?.currentTarget;
    const skip = reason => Promise.resolve(reason);
    if (!event?.isTrusted || event.type !== 'click' || event.defaultPrevented ||
        !button?.matches?.('button[data-kt-challenge]') || button.disabled ||
        button.matches(retrySelector) || !root.contains(button) || !button.contains(event.target) ||
        !button.getClientRects().length || button.closest('[hidden],[aria-hidden="true"]') ||
        !offer?.round || typeof offer.round !== 'object' ||
        !['pause','resume','current','start'].every(k => typeof offer[k] === 'function')) return skip('invalid');
    const {round, current, pause, resume, start} = offer;
    if (spent.has(round)) return skip('already');
    const here = () => {
      try {
        return root.isConnected && root.dataset.phase === 'result' &&
          root.contains(button) && !button.closest('[hidden]') && current(round) === true;
      } catch { return false; }
    };
    if (!here()) return skip('stale');
    const status = state();
    if (status === 'ask') openSettings();
    if (status !== 'ready') return skip(status);
    busy = true;
    root.inert = true;
    const stamp = optInStamp();
    const metric = (name, ad_status) => {
      try {
        if (!stamp || stamp !== optInStamp() || !eligible()) return;
        const source = window.KoyoTapChannels?.read(location.href,game,document.referrer);
        if (source?.qa) return;
        window.gtag('event',name,{send_to:gaId,game_id:game,ad_provider:'playgama',
          ad_format:'rewarded',ad_unit:'rewarded',ad_status,
          ...(source && {x_account:source.account,post_key:source.post || 'unknown'})});
      } catch { /* optional analytics */ }
    };
    return new Promise(resolve => {
      let done = false, showing = false, earned = false, viewed = false, cancelled = false;
      let ad, timer;
      const valid = () => !cancelled && here() && eligible() && !dialog.open && !agePanelOpen();
      function finish(reason) {
        if (done) return;
        done = true;
        clearTimeout(timer);
        cancelPending = undefined;
        for (const [key,fn] of Object.entries(events)) {
          try { ad?.removeEventListener?.(key,fn); } catch {}
        }
        if (reason === 'empty') metric('kt_ad_no_fill',reason);
        if (['error','timeout'].includes(reason)) metric('kt_ad_error',reason);
        try {
          // Restore the previous sound/input state before a new round can run.
          resume();
          if (reason === 'closed' && earned && valid() && !spent.has(round)) {
            spent.add(round);
            if (start(round) === true) {
              reason = 'granted';
              metric('kt_ad_rewarded_granted','granted');
            } else reason = 'failed';
          }
        } catch { reason = 'failed'; }
        finally {
          root.inert = false;
          busy = false;
          resolve(cancelled ? 'cancelled' : reason);
          updateUI();
          if (eligible()) startBanner();
        }
      }
      function ready() {
        if (done || showing) return;
        if (!valid()) return finish('cancelled');
        try {
          sessionStorage.setItem(lastKey,String(Date.now()));
          showing = true;
          clearTimeout(timer);
          timer = setTimeout(() => finish('timeout'),150000);
          ad.show()?.catch?.(() => finish('error'));
        } catch { finish('error'); }
      }
      const events = {
        ready, empty:()=>finish('empty'), error:()=>finish('error'), closed:()=>finish('closed'),
        viewable() {
          if (!done && showing && !viewed && valid()) {
            viewed = true;
            metric('kt_ad_rewarded_viewable','viewable');
          }
        },
        rewarded() { if (!done && showing && valid()) earned = true; }
      };
      cancelPending = () => {
        cancelled = true;
        // Keep the fullscreen lock until the SDK closes. A page departure is terminal.
        if (!showing || away) finish('cancelled');
      };
      timer = setTimeout(()=>finish('timeout'),4500);
      (async () => {
        updateUI();
        pause();
        if (!valid()) return finish('cancelled');
        const sdk = await loadSDK();
        if (done || !valid()) return finish('cancelled');
        metric('kt_ad_request','request');
        ad = await sdk.requestOutOfPageAd('rewarded');
        if (done || !valid()) return finish('cancelled');
        if (!ad || ad.state === 'empty') return finish('empty');
        if (ad.state === 'closed' || ad.state === 'error') return finish(ad.state);
        for (const [key,fn] of Object.entries(events)) ad.addEventListener(key,fn);
        if (ad.state === 'ready') ready();
      })().catch(()=>finish('error'));
    });
  }
  window.KoyoTapTotoReward = Object.freeze({game,state,watch});
})();
  // Niko reward opt-in v1
  (function attach(connect) {
  if(isFrame || !gameAnalytics || !document.querySelector('script[data-game="'+game+'"][data-niko-rewarded="v1"]'))return;
  const blockedNow=()=>away || document.hidden || stoppedHere() || agePanelOpen() ||
    document.fullscreenElement || document.querySelector('dialog[open]') || window.KoyoTapGameInventory?.enabled;
// Activation is deliberately limited to standalone games with the Niko opt-in tag.
  const marker=document.querySelector('script[data-game="'+game+'"][data-niko-rewarded="v1"]');
  const pizza=game==='pizza-alibi';
  const art=marker.getAttribute('data-niko-art');
  const heading=dialog.querySelector('h2'),bodyCopy=dialog.querySelector('#kt-pg-copy');
  const intro=document.createElement('section');
  intro.id='niko-preview';
  intro.innerHTML='<img width="936" height="312" alt=""><h3></h3><p></p>';
  const image=intro.querySelector('img');
  if(art && /^\.\/assets\/[a-zA-Z0-9._-]+\.webp$/.test(art)){
    image.onerror=()=>{image.hidden=true};
    image.src=art;
    image.alt=pizza?copy('金箔、火山チーズ、ミラーボールトマト','Gold leaf, volcano cheese and disco tomato','금박, 화산 치즈, 미러볼 토마토'):'';
  }else image.hidden=true;
  intro.querySelector('h3').textContent=pizza?copy('特別なトッピング3種','Three special toppings','특별한 토핑 3종'):copy('3つの特別なアイテム','Three special items','특별한 아이템 3종');
  intro.querySelector('p').textContent=copy(
    'ゲーム中に動画広告を最後まで見ると、3種類からランダムで1つもらえます。',
    'Finish a video ad during play to get one of the three at random.',
    '게임 중 동영상 광고를 끝까지 보면 3종 중 1개를 랜덤으로 받아요.');
  bodyCopy.before(intro);
  heading.textContent=copy('広告設定','Ad settings','광고 설정');
  summary.textContent=copy('広告とデータの送信先・利用目的','Ad partners, data and uses','광고 및 데이터 사용 안내');
  dialog.classList.add('niko-ad');
  dialog.setAttribute('aria-describedby','kt-pg-copy niko-preview');
  const style=document.createElement('style');
  style.textContent=`
#kt-pg-options.niko-ad{--red:#9f251e;--sep:#c69e70;width:min(366px,94vw);max-width:94vw!important;box-sizing:border-box;max-height:calc(100dvh - max(16px,2 * env(safe-area-inset-top,0px)) - max(12px,2 * env(safe-area-inset-bottom,0px)))!important;overflow:auto;scrollbar-width:none;overscroll-behavior:contain;padding:0 clamp(14px,4.8vw,21px) 17px!important;box-shadow:0 15px 65px #16080188,0 0 0 1px #f8d6a6 inset;background:radial-gradient(ellipse at 50% 25%,#fffcf4 10%,#fff4e1 80%,#fae8cf)!important;color:#3d2217!important;font:14px/1.5 system-ui,sans-serif!important;text-align:left}
#kt-pg-options.niko-ad::backdrop{background:#2313089e;backdrop-filter:blur(3px)}
#kt-pg-options.niko-ad::-webkit-scrollbar{display:none}
#kt-pg-options.niko-ad:lang(ko){word-break:keep-all;overflow-wrap:anywhere}
#kt-pg-options.niko-ad:before{content:'';display:block;margin:0 -24px 12px;height:16px;background:repeating-conic-gradient(#b82c20 0% 25%,#ffebcb 25% 50%) 50% 50%/16px 16px}
#kt-pg-options.niko-ad h2{display:flex;align-items:center;justify-content:center;gap:14px;color:#422317;margin:0!important;font:850 24px/1.3 system-ui,sans-serif!important}
#kt-pg-options.niko-ad h2:before,#kt-pg-options.niko-ad h2:after{content:'';height:1px;width:36px;background:#a07154}
#niko-preview{display:block;text-align:center;padding:6px 0 11px;border-bottom:1px solid var(--sep);text-wrap:balance}
#niko-preview[hidden],#niko-preview img[hidden]{display:none}
#niko-preview img{display:block;margin:1px auto 6px;width:100%;height:auto;max-height:min(106px,15dvh);object-fit:contain}
#niko-preview h3{font:850 20px/1.25 system-ui,sans-serif;color:#522918;margin:0 0 4px}
#kt-pg-options.niko-ad #niko-preview p{margin:0;font-weight:600}
#kt-pg-options.niko-ad #kt-pg-copy{margin:10px 0 0;color:#4c342a}
#kt-pg-options.niko-ad summary{color:#70382b;font-weight:650;text-underline-offset:3px;min-height:32px}
#kt-pg-options.niko-ad details[open]{padding-bottom:10px}
#kt-pg-options.niko-ad details p{text-wrap:pretty}
#kt-pg-options.niko-ad>div{margin-top:6px!important;gap:8px!important}
#kt-pg-options.niko-ad button{border:1.4px solid var(--red)!important;border-radius:11px!important;background:#fffdf7!important;color:var(--red)!important;font:700 14px/1.28 system-ui,sans-serif!important;min-height:46px;padding:9px 6px!important;box-shadow:none}
#kt-pg-options.niko-ad button:active{background:#fce1ce!important}
#kt-pg-options.niko-ad button:focus-visible{outline:2px solid #97542e;outline-offset:2px}
@media(max-height:640px),(max-width:345px){#kt-pg-options.niko-ad{font-size:13px!important;line-height:1.4!important;padding-bottom:11px!important}#kt-pg-options.niko-ad:before{margin-bottom:6px;height:10px}#kt-pg-options.niko-ad h2{font-size:20px!important}#niko-preview h3{font-size:17px}#niko-preview img{max-height:11.5dvh}#niko-preview{padding:3px 0 7px}#kt-pg-options.niko-ad button{min-height:44px}}
@media(prefers-reduced-motion:no-preference){#kt-pg-options.niko-ad[open] #niko-preview img{animation:niko-appear .34s ease-out}@keyframes niko-appear{0%{transform:translateY(6px) scale(.93);opacity:.4}100%{transform:none;opacity:1}}}
`;
  document.head.append(style);
  metricsInfo.textContent=copy(
    '解析を許可すると、広告リクエスト・表示・在庫なし・エラー・特典の付与をGoogle アナリティクスで計測します。「解析設定」で変更できます。',
    'With analytics permission, Google Analytics records ad requests, views, no fill, errors and reward grants. Change this in Analytics.',
    '분석을 허용하면 Google 애널리틱스로 광고 요청, 표시, 재고 없음, 오류 및 보상 지급을 측정합니다. 분석 설정에서 변경할 수 있어요.');
  const existingCopy=updateUI;
  updateUI=function(){
    existingCopy();
    const limited=restricted();
    intro.hidden=limited;
    if(limited)return;
    if(active()&&!optedOut()){
      // Keep the original explanation of why ads are on, including Japan.
      return;
    }
    bodyCopy.textContent=copy(
      '許可すると画面下部と再挑戦時に広告が出ることがあります。Playgamaと広告事業者は配信・測定にIPアドレスやCookie等を利用する場合があります。広告なしでも遊べます。オフの選択はこのブラウザに保存します。',
      'Ads may appear at the bottom and on retry. Playgama and ad partners may use your IP address and cookies for delivery and measurement. You can play without ads. This browser remembers if you turn them off.',
      '동의하면 화면 하단이나 다시 할 때 광고가 나올 수 있어요. Playgama와 광고 업체는 광고 제공 및 측정에 IP 주소와 쿠키 등을 사용할 수 있어요. 광고 없이도 플레이할 수 있고, 거부 설정은 이 브라우저에 저장돼요.');
  };
  // The independent age/analytics panel has priority. Never open over a live move.
  let touched=false, firstPointer;
  // An outside tap can dismiss analytics. Let that gesture finish before
  // presenting the ad decision. Do not interrupt any later active play.
  root.addEventListener('pointerdown',e=>{
    if(agePanelOpen()&&!asked&&!touched)firstPointer=e.pointerId;
    else touched=true;
  },{capture:true,once:true,passive:true});
  function released(e){
    if(firstPointer===undefined||e.pointerId!==firstPointer)return;
    firstPointer=undefined;
    window.setTimeout(()=>{if(mode==='ask'&&!asked)promptOnResult()},0);
  }
  window.addEventListener('pointerup',released,true);
  window.addEventListener('pointercancel',released,true);
  root.addEventListener('keydown',()=>{touched=true},{capture:true,once:true});
  const previousPrompt=promptOnResult;
  promptOnResult=function(){
    if(firstPointer!==undefined)return;
    if(touched)return previousPrompt();
    if(mode!=='ask'||asked||document.hidden||agePanelOpen()||stoppedHere()||busy||
       document.querySelector('dialog[open]'))return;
    openSettings();
  };
  dialog.addEventListener('close',()=>{dialog.scrollTop=0});
  window.KoyoTapNikoReward=connect({
    win:window, doc:document, game, load:loadSDK,
    openSettings(offer){
      openSettings();
      if(!dialog.open)return;
      const resume=()=>{
        dialog.removeEventListener('close',resume);
        offer.signal.removeEventListener('abort',resume);
        try{offer.pause(false)}catch{}
      };
      dialog.addEventListener('close',resume,{once:true});
      offer.signal.addEventListener('abort',resume,{once:true});
      try{offer.pause(true)}catch(err){resume();throw err}
    },
    permitted(){
      if(busy||root.inert)return 'busy';
      if(blockedNow())return 'off';
      if(mode==='ask')return 'ask';
      return eligible()?'ready':'off';
    },
    stillAllowed:()=>eligible()&&!agePanelOpen()&&!dialog.open,
    lock(){
      const prior=root.inert;
      busy=true;root.inert=true;updateUI();
      return ()=>{root.inert=prior;busy=false;updateUI();if(eligible())startBanner()};
    },
    pause(offer){
      try{offer.pause(true)}catch(err){offer.pause(false);throw err}
      return ()=>offer.pause(false);
    },
    fullscreen(){try{sessionStorage.setItem(lastKey,String(Date.now()))}catch{}},
    record(){
      const before=optInStamp();
      const events={request:'kt_ad_request',viewable:'kt_ad_rewarded_viewable',granted:'kt_ad_rewarded_granted',
        empty:'kt_ad_no_fill',error:'kt_ad_error',timeout:'kt_ad_error',failed:'kt_ad_error'};
      return status=>{
        if(!events[status]||!before||before!==optInStamp()||!eligible())return;
        window.gtag('event',events[status],{game_id:game,send_to:gaId,ad_provider:'playgama',
          ad_format:'rewarded',ad_unit:'rewarded',ad_status:status});
      };
    }
  });
})(function connectReward(host) {
  const {win, doc, game, permitted, openSettings, load, lock, record, pause, fullscreen, pick=Math.random} = host;
  let pending = false;
  const used = new WeakSet();
  function state(){
    if(pending) return 'busy';
    try { return permitted(); } catch { return 'off'; }
  }
  async function watch(event, offer) {
    if(!event?.isTrusted || event.type!=='click' || !event.currentTarget || event.currentTarget.disabled ||
       !event.currentTarget.isConnected || event.currentTarget.ownerDocument!==doc) return 'off';
    if(!offer || !Array.isArray(offer.items)||offer.items.length!==3 || new Set(offer.items).size!==3 ||
       !offer.items.every(id=>typeof id==='string'&&/^[a-z0-9-]{1,50}$/.test(id)) ||
       !offer.round || typeof offer.round!=='object' || typeof offer.grant!=='function' ||
       typeof offer.pause!=='function' || !offer.signal || offer.signal.aborted) return 'invalid';
    if(used.has(offer.round)) return 'already';
    const status=state();
    if(status==='ask'){
      try{openSettings(offer);return 'ask'}catch{return 'error'}
    }
    if(status!=='ready') return status;
    const {signal,round,grant}=offer, items=offer.items.slice();
    pending=true;
    let ad, timer, done=false, showing=false, earned=false, viewed=false, undo, restore;
    const ok=()=>!signal.aborted && !done && host.stillAllowed();
    let report=()=>{};
    try{
      undo=lock();
      restore=pause(offer);
      const emit=record();
      report=(name)=>{try{emit(name)}catch{/* optional diagnostics */}};
      return await new Promise(resolve=>{
        function end(reason){
          if(done)return;
          done=true;
          win.clearTimeout(timer);
          signal.removeEventListener('abort',abort);
          win.removeEventListener('pagehide',abort);
          win.removeEventListener('storage',check);
          doc.removeEventListener('visibilitychange',check);
          for(const [key,fn] of Object.entries(events)){
            try{ad?.removeEventListener?.(key,fn)}catch{}
          }
          if(!earned)report(reason);
          resolve(earned?'granted':reason);
        }
        function abort(){end('cancelled')}
        function check(){if(!ok())abort()}
        function view(){if(showing && !viewed && ok()){viewed=true;report('viewable')}}
        function ready(){
          if(done||showing)return;
          if(!ok())return abort();
          showing=true;
          win.clearTimeout(timer);
          timer=win.setTimeout(()=>end('timeout'),150000);
          try{
            fullscreen();
            ad.show()?.catch?.(()=>end('error'));
            if(ad.state==='viewable')view();
          }catch{end('error')}
        }
        const events={ready,viewable:view,empty:()=>end('empty'),closed:()=>end('closed'),error:()=>end('error'),
          rewarded(){
            if(!showing || earned || !ok() || used.has(round))return;
            // Reserve the grant before calling game code to block a reentrant event.
            used.add(round);
            try{
              const id=items[Math.floor(pick()*items.length)];
              if(!id || grant(id)!==true){end('failed');return}
              earned=true;report('granted');
            }catch{end('failed')}
          }};
        signal.addEventListener('abort',abort,{once:true});
        win.addEventListener('pagehide',abort);
        win.addEventListener('storage',check);
        doc.addEventListener('visibilitychange',check);
        timer=win.setTimeout(()=>end('timeout'),5000);
        (async()=>{
          if(!ok())return abort();
          const api=await load();
          if(!ok())return abort();
          report('request');
          ad=await api.requestOutOfPageAd('rewarded');
          if(!ok())return abort();
          if(!ad || ad.state==='empty')return end('empty');
          if(['error','closed'].includes(ad.state))return end(ad.state);
          for(const [key,fn] of Object.entries(events))ad.addEventListener(key,fn);
          if(ad.state==='ready')ready();
        })().catch(()=>end('error'));
      });
    }catch{return 'error'}
    finally{
      try{restore?.()}catch{}
      pending=false;
      try{undo?.()}catch{}
    }
  }
  return Object.freeze({game,state,watch});
});
  refresh();
})();
