(() => {
  'use strict';

  const measurementId = 'G-KT8SK6QRFJ';
  const disableKey = `ga-disable-${measurementId}`;
  const choiceKey = 'koyotap-browser-game-analytics-v1';
  const cookiePrefix = 'niko';
  const cookiePath = '/browser_play/';
  const lifetimeSeconds = 60 * 60 * 24 * 180;
  const production = location.origin === 'https://koyotap.com';
  const { game, input } = document.currentScript.dataset;
  if (!game || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(game) ||
    ![`${cookiePath}${game}/`, `${cookiePath}${game}/index.html`].includes(location.pathname)) return;

  const explicitInput = input === 'explicit';
  const attribution = explicitInput && window.KoyoTapChannels?.read(location.href, game, document.referrer);
  if (explicitInput && !attribution) return;
  const source = new URL(location.href);
  const languages = new Set(['ja', 'en', 'fr', 'it', 'de', 'es', 'tr', 'zh-CN', 'ko', 'pt-BR', 'ru']);
  const requestedLanguage = source.searchParams.get('lang');
  const lang = attribution?.lang ?? (languages.has(requestedLanguage) ? requestedLanguage : 'ja');
  const reportedPage = new URL(`${cookiePath}${game}/`, 'https://koyotap.com');
  reportedPage.searchParams.set('lang', lang);
  const referrerHosts = new Set(['x.com', 'www.x.com', 't.co', 'twitter.com', 'www.twitter.com', 'mobile.twitter.com']);
  let fromX = false;
  try { fromX = referrerHosts.has(new URL(document.referrer).hostname); } catch { /* No referrer. */ }

  const content = source.searchParams.get('utm_content') ?? '';
  const contentFormat = new RegExp(`^${game}_${lang}_20[0-9]{6}(?:_[a-z0-9-]{1,16})?$`);
  const fromCampaign = source.searchParams.get('utm_source') === 'x' &&
    source.searchParams.get('utm_medium') === 'organic_social' &&
    source.searchParams.get('utm_campaign') === 'niko_browser_games';
  if (fromCampaign || fromX) {
    reportedPage.searchParams.set('utm_source', 'x');
    reportedPage.searchParams.set('utm_medium', 'organic_social');
    reportedPage.searchParams.set('utm_campaign', fromCampaign ? 'niko_browser_games' : 'niko_browser_games_unattributed');
    if (fromCampaign && contentFormat.test(content)) reportedPage.searchParams.set('utm_content', content);
  }
  const labels = { game_id: game, send_to: measurementId };
  if (attribution) {
    labels.x_account = attribution.account;
    labels.post_key = attribution.post || 'unknown';
  }

  const en = {
    settings: 'Analytics', title: 'Game analytics', age: 'Choose your age range to set your analytics preference.',
    minor: 'Under 18', adult: '18 or older', skip: 'Skip', privacy: 'Privacy details',
    prompt: 'Allow Google Analytics to use cookies and collect visits and play activity to help improve our games?',
    allow: 'Allow analytics', deny: 'Play without analytics', close: 'Close',
    enabled: 'Game analytics is on in this browser.', off: 'Game analytics is off in this browser.',
    revoke: 'Turn off analytics', storage: 'Your browser could not save the choice. Analytics is off.'
  };
  const locales = {
    ja: ['解析設定','ゲームの利用状況','解析設定のため、年齢層を選んでください。','18歳未満','18歳以上','スキップ','プライバシーの詳細','ゲーム改善のため、Google アナリティクスによるCookieの使用と、訪問・プレイ状況の収集を許可しますか？','解析を許可','許可せず遊ぶ','閉じる','このブラウザでは解析がオンです。','このブラウザでは解析がオフです。','解析をオフにする','設定を保存できなかったため、解析はオフです。'],
    fr: ['Statistiques','Statistiques de jeu','Sélectionnez votre tranche d’âge.','Moins de 18 ans','18 ans ou plus','Passer','Confidentialité','Autoriser Google Analytics à utiliser des cookies et à mesurer les visites et l’activité de jeu pour améliorer nos jeux ?','Autoriser','Jouer sans statistiques','Fermer','Statistiques activées dans ce navigateur.','Statistiques désactivées dans ce navigateur.','Désactiver','Le choix n’a pas pu être enregistré. Les statistiques sont désactivées.'],
    it: ['Statistiche','Statistiche di gioco','Seleziona la tua fascia di età.','Meno di 18 anni','18 anni o più','Salta','Privacy','Vuoi consentire a Google Analytics di usare cookie e misurare visite e attività per migliorare i giochi?','Consenti','Gioca senza statistiche','Chiudi','Statistiche attive in questo browser.','Statistiche disattivate in questo browser.','Disattiva','Impossibile salvare la scelta. Le statistiche sono disattivate.'],
    de: ['Analyse','Spielanalyse','Wähle deine Altersgruppe.','Unter 18','18 oder älter','Überspringen','Datenschutz','Darf Google Analytics Cookies verwenden und Besuche und Spielaktivität erfassen, damit wir unsere Spiele verbessern können?','Analyse erlauben','Ohne Analyse spielen','Schließen','Analyse in diesem Browser aktiv.','Analyse in diesem Browser aus.','Analyse ausschalten','Die Auswahl konnte nicht gespeichert werden. Die Analyse ist aus.'],
    es: ['Estadísticas','Estadísticas del juego','Elige tu grupo de edad.','Menos de 18','18 o más','Omitir','Privacidad','¿Permitir que Google Analytics use cookies y mida las visitas y la actividad para mejorar nuestros juegos?','Permitir estadísticas','Jugar sin estadísticas','Cerrar','Estadísticas activadas en este navegador.','Estadísticas desactivadas en este navegador.','Desactivar estadísticas','No se pudo guardar la elección. Las estadísticas están desactivadas.'],
    tr: ['Analiz','Oyun analizi','Yaş grubunu seç.','18 yaşından küçük','18 yaş ve üzeri','Atla','Gizlilik','Oyunları geliştirmek için Google Analytics’in çerez kullanmasına ve ziyaret ve oynama etkinliğini ölçmesine izin verilsin mi?','İzin ver','Analiz olmadan oyna','Kapat','Bu tarayıcıda analiz açık.','Bu tarayıcıda analiz kapalı.','Analizi kapat','Seçim kaydedilemedi. Analiz kapalı.'],
    'zh-CN': ['分析设置','游戏分析','请选择年龄段。','未满 18 岁','18 岁或以上','跳过','隐私详情','是否允许 Google Analytics 使用 Cookie，并收集访问及游戏活动，以改进游戏？','允许分析','不允许并继续玩','关闭','此浏览器已开启分析。','此浏览器已关闭分析。','关闭分析','无法保存选择，分析已关闭。'],
    ko: ['분석 설정','게임 분석','연령대를 선택해 주세요.','18세 미만','18세 이상','건너뛰기','개인정보 안내','게임 개선을 위해 Google Analytics가 쿠키를 사용하고 방문 및 플레이 활동을 수집하도록 허용할까요?','분석 허용','분석 없이 플레이','닫기','이 브라우저에서 분석이 켜져 있습니다.','이 브라우저에서 분석이 꺼져 있습니다.','분석 끄기','선택을 저장하지 못해 분석이 꺼져 있습니다.'],
    'pt-BR': ['Análise','Análise do jogo','Selecione sua faixa etária.','Menos de 18 anos','18 anos ou mais','Pular','Privacidade','Permitir que o Google Analytics use cookies e meça visitas e atividade para melhorar nossos jogos?','Permitir análise','Jogar sem análise','Fechar','Análise ativada neste navegador.','Análise desativada neste navegador.','Desativar análise','Não foi possível salvar a escolha. A análise está desativada.'],
    ru: ['Аналитика','Аналитика игры','Выберите свою возрастную группу.','Младше 18 лет','18 лет или старше','Пропустить','Конфиденциальность','Разрешить Google Analytics использовать файлы cookie и измерять посещения и игровую активность для улучшения игр?','Разрешить','Играть без аналитики','Закрыть','Аналитика включена в этом браузере.','Аналитика отключена в этом браузере.','Отключить аналитику','Не удалось сохранить выбор. Аналитика отключена.']
  };
  const text = locales[lang]
    ? Object.fromEntries(Object.keys(en).map((key, index) => [key, locales[lang][index]]))
    : en;

  function readChoice() {
    try {
      const choice = JSON.parse(localStorage.getItem(choiceKey));
      if (choice && choice.until > Date.now()) return choice.value;
    } catch { /* A denied or malformed store never enables analytics. */ }
    return null;
  }

  function saveChoice(value) {
    try {
      localStorage.setItem(choiceKey, JSON.stringify({ value, until: Date.now() + lifetimeSeconds * 1000 }));
      return true;
    } catch { return false; }
  }

  const adsOff = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  let choice = readChoice();
  let eventsEnabled = false;
  let initialized = false;
  let pageSent = false;
  let startSent = false;
  let storageFailed = false;

  function tag() { window.dataLayer.push(arguments); }

  function stopCollection() {
    window[disableKey] = true;
    eventsEnabled = false;
    for (const name of [`${cookiePrefix}_ga`, `${cookiePrefix}_ga_${measurementId.slice(2)}`]) {
      document.cookie = `${name}=; Max-Age=0; Path=${cookiePath}; SameSite=Lax; Secure`;
    }
  }

  function trackEvent(name, fields) {
    if (!eventsEnabled || readChoice() !== 'allow') return false;
    tag('event', name, { ...fields, ...labels });
    return true;
  }

  function trackPlay() {
    if (!startSent) startSent = trackEvent('game_start');
  }

  function startCollection() {
    if (!production || attribution?.qa || eventsEnabled || readChoice() !== 'allow') return;
    eventsEnabled = true;
    window[disableKey] = false;
    if (!initialized) {
      initialized = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = tag;
      tag('consent', 'default', { ...adsOff, analytics_storage: 'denied' });
      tag('consent', 'update', { ...adsOff, analytics_storage: 'granted' });
      tag('js', new Date());
      tag('config', measurementId, {
        send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
        cookie_domain: 'none', cookie_prefix: cookiePrefix, cookie_path: cookiePath,
        cookie_expires: lifetimeSeconds, cookie_update: false, cookie_flags: 'SameSite=Lax;Secure',
        page_title: `KoyoTap Play – ${game}`, page_location: attribution?.page ?? reportedPage.href,
        page_referrer: fromX ? 'https://x.com/' : '', language: lang
      });
      const googleTag = document.createElement('script');
      googleTag.async = true;
      googleTag.referrerPolicy = 'no-referrer';
      googleTag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      document.head.append(googleTag);
    }
    if (!pageSent) {
      pageSent = true;
      trackEvent('page_view');
    }
  }

  function handlePlay(event) {
    if (!eventsEnabled || startSent || !event.isTrusted || !(event.target instanceof Element) ||
      !event.target.closest('#game .board')) return;
    // Both game shells prevent the default action when their board accepts input.
    if (!event.defaultPrevented || (event.type === 'keydown' && (event.repeat || !['Enter', ' '].includes(event.key)))) return;
    trackPlay();
  }

  function mountSettings() {
    const section = document.createElement('aside');
    section.className = 'kt-game-measurement';
    section.lang = lang;
    section.innerHTML = `<button class="kt-ga-toggle" type="button" aria-controls="kt-ga-panel" aria-expanded="false"></button>
      <div id="kt-ga-panel" class="kt-ga-panel" role="region" aria-labelledby="kt-ga-title" hidden>
        <h2 id="kt-ga-title" tabindex="-1"></h2><p></p><a target="_blank" rel="noopener noreferrer"></a>
        <div class="kt-ga-actions"></div></div>`;
    const toggle = section.querySelector('button');
    const panel = section.querySelector('#kt-ga-panel');
    const title = panel.querySelector('h2');
    const message = panel.querySelector('p');
    const details = panel.querySelector('a');
    const actions = panel.querySelector('.kt-ga-actions');
    toggle.textContent = text.settings;
    title.textContent = text.title;
    details.textContent = text.privacy;
    details.href = `/privacy-policy.html?lang=${lang === 'ja' ? 'ja' : 'en'}#analytics-${lang === 'ja' ? 'ja' : 'en'}`;

    function close(focus) {
      panel.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      if (focus) toggle.focus({ preventScroll: true });
    }

    function show(step, focus) {
      const steps = {
        age: [text.age, [[text.minor, () => decide('minor')], [text.adult, () => show('permit', true)], [text.skip, () => decide('skip')]]],
        permit: [text.prompt, [[text.allow, () => decide('allow')], [text.deny, () => decide('skip')]]],
        off: [text.off, [[text.close, () => close(true)]]],
        on: [text.enabled, [[text.revoke, () => decide('revoked')], [text.close, () => close(true)]]]
      };
      const [copy, buttons] = steps[step];
      message.textContent = storageFailed ? text.storage : copy;
      actions.replaceChildren(...buttons.map(([label, action]) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = label;
        button.addEventListener('click', action);
        return button;
      }));
      panel.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      if (focus) title.focus({ preventScroll: true });
    }

    function decide(value) {
      const saved = saveChoice(value);
      choice = saved ? value : 'skip';
      storageFailed = !saved;
      if (choice === 'allow') startCollection();
      else stopCollection();
      if (explicitInput) window.KoyoTapGameAds?.refresh();
      if (storageFailed) show('off', true);
      else close(true);
    }

    toggle.addEventListener('click', () => {
      if (!panel.hidden) close(true);
      else show(choice === 'allow' ? 'on' : (choice === 'minor' ? 'off' : 'age'), true);
    });
    section.addEventListener('keydown', event => { if (event.key === 'Escape') close(true); });
    document.body.append(section);
    if (!choice) show('age', false);
    window.addEventListener('storage', event => {
      if (event.key !== choiceKey && event.key !== null) return;
      choice = readChoice();
      if (choice !== 'allow') stopCollection();
      if (explicitInput) window.KoyoTapGameAds?.refresh();
      close(false);
    });
    // Dismiss an unattended prompt on the first game gesture. Play stays responsive.
    document.addEventListener('pointerdown', event => {
      if (event.isTrusted && !section.contains(event.target)) close(false);
    }, { passive: true });
  }

  if (choice === 'allow') startCollection();
  else stopCollection();
  if (explicitInput) document.addEventListener('koyotap:game-start', trackPlay);
  else {
    document.addEventListener('pointerdown', handlePlay);
    document.addEventListener('keydown', handlePlay);
  }
  mountSettings();
  if (explicitInput) window.KoyoTapGameAds?.mount({
    attribution,
    onEvent: trackEvent,
    ageBlocked: () => storageFailed || choice === 'minor' || readChoice() === 'minor'
  });
})();

// Load first-party placement controls independently of the Google consent decision.
(() => {
  if (typeof location === 'undefined' || location.origin !== 'https://koyotap.com' ||
      window !== window.top || !/^\/(browser_play|play)\/[a-z0-9-]+\/(index\.html)?$/.test(location.pathname)) return;
  const mount = () => {
    if (document.querySelector('script[src*="/assets/game-placements.js"],script[src*="niko-playgama-1215.js"]')) return;
    const tag = document.createElement('script');
    tag.src = '/assets/game-placements.js?v=20261216-1';
    document.head.appendChild(tag);
  };
  if (document.readyState === 'complete') mount();
  else window.addEventListener('DOMContentLoaded',mount,{once:true});
})();
