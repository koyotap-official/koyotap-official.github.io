// Load inside the game document, never on a catalog page or a frame's host.
(() => {
  'use strict';
  if (document.getElementById('kt-game-input')) return;

  // Include adjacent instructions: WebKit can select text around a canvas even
  // when the canvas already has touch-action:none and pointer capture.
  const surface = /\/game\/(?:index\.html)?$/.test(location.pathname)
    ? 'body'
    : 'body > main, main#game, main#app, [data-kt-stage], body > canvas, body > .hud, body > #finger, body > #title';
  const native = 'input, textarea, select, option, [contenteditable]:not([contenteditable="false"]), a[href], [draggable="true"], [data-kt-selectable], .kt-game-measurement, #kt-pg-options, #kt-pg-settings, #kt-pg-footer';
  const style = document.createElement('style');
  style.id = 'kt-game-input';
  style.textContent = `
    :where(${surface}), :where(${surface}) * {
      -webkit-user-select: none;
      user-select: none;
      -webkit-touch-callout: none;
    }
    :where(${surface}) :where(img, canvas) { -webkit-user-drag: none; }
    :where(${surface}) :where(${native}), :where(${surface}) :where(${native}) * {
      -webkit-user-select: text;
      user-select: text;
      -webkit-touch-callout: default;
      -webkit-user-drag: auto;
    }
  `;
  document.head.appendChild(style);

  function guard(event) {
    const node = event.target.nodeType === 1 ? event.target : event.target.parentElement;
    if (!node?.closest(surface) || node.closest(native)) return;
    if (event.type === 'dragstart' && !node.matches('img, canvas')) return;
    if (event.type === 'contextmenu' && event.pointerType === 'mouse' && !navigator.maxTouchPoints) return;
    event.preventDefault();
  }
  // Do not cancel touch/pointer events. Games must still get press, drag,
  // release, cancellation and click, including when a round replaces the DOM.
  for (const type of ['selectstart', 'contextmenu', 'dragstart']) {
    document.addEventListener(type, guard, true);
  }
})();

// In-game controls belong to the game. Leave their nodes and event handlers
// in place, including when a round replaces its entire UI.
(() => {
  'use strict';
  const html = document.documentElement;
  if (!document.body || document.getElementById('kt-screen-style') ||
      !window.HTMLDialogElement?.prototype.showModal || !window.CSS?.supports('selector(:has(*))') ||
      !/^\/(?:browser_play|play)\/[a-z0-9-]+(?:\/(?:game\/)?(?:index\.html)?|\.html)$/.test(location.pathname)) return;

  const css = document.createElement('link');
  css.id = 'kt-screen-style';
  css.rel = 'stylesheet';
  css.href = '/assets/game-screen.css?v=20261227-1';
  const more = document.createElement('button');
  more.id = 'kt-more';
  more.type = 'button';
  more.textContent = '•••';
  more.setAttribute('aria-haspopup', 'dialog');
  more.setAttribute('aria-controls', 'kt-preferences');
  more.setAttribute('aria-expanded', 'false');
  const panel = document.createElement('dialog');
  panel.id = 'kt-preferences';
  const labels = {
    ja: ['設定','閉じる','言語','効果音','音楽','オン','オフ','ゲーム設定','前の作品','ゲームを選ぶ'],
    ko: ['설정','닫기','언어','효과음','음악','켜짐','꺼짐','게임 설정','이전 작품','게임 선택'],
    fr: ['Réglages','Fermer','Langue','Son','Musique','Oui','Non','Options du jeu','Dernière création','Choisir un jeu'],
    it: ['Impostazioni','Chiudi','Lingua','Suoni','Musica','Sì','No','Opzioni di gioco','Ultima creazione','Scegli gioco'],
    de: ['Einstellungen','Schließen','Sprache','Ton','Musik','Ein','Aus','Spieloptionen','Letztes Werk','Spiel wählen'],
    es: ['Ajustes','Cerrar','Idioma','Sonido','Música','Sí','No','Opciones de juego','Última creación','Elegir juego'],
    tr: ['Ayarlar','Kapat','Dil','Ses','Müzik','Açık','Kapalı','Oyun ayarları','Son tasarım','Oyun seç'],
    zh: ['设置','关闭','语言','音效','音乐','开','关','游戏设置','上次的作品','选择游戏'],
    pt: ['Ajustes','Fechar','Idioma','Som','Música','Sim','Não','Opções de jogo','Última criação','Escolher jogo'],
    ru: ['Настройки','Закрыть','Язык','Звук','Музыка','Вкл','Выкл','Настройки игры','Последняя работа','Выбрать игру'],
    en: ['Settings','Close','Language','Sound','Music','On','Off','Game settings','Last creation','Choose game']
  };
  function copy() {
    const lang = document.querySelector('header select, .top #lang')?.value || html.lang || new URLSearchParams(location.search).get('lang') || 'en';
    return labels[lang.split('-')[0]] || labels.en;
  }

  // Frame hosts keep a separate compact control beside Fullscreen. A frame
  // must never read a parent document or cover another game's native HUD.
  const adControl = () => document.getElementById('kt-pg-settings');
  const analyticsControl = () => document.querySelector('.kt-game-measurement .kt-ga-toggle');
  const bars = [
    'main#game > header:not(.masthead):has(> select)', 'main#game > header > .bar:has(#lang)',
    'main#game[data-game="curry-udon"] #menu > :is(select,#sound)', 'main#game > .masthead > .headline',
    'main#game > .masthead > .topline > :is(select,button)', 'body > #mute', '#hud #snd',
    'main#app > header.top', 'main.workbench > header',
    'main.nap > header', 'main.crisp-game > header', 'main.workshop > header.masthead',
    'main.studio > header.topbar', 'main.arcade > header.navigation', 'body > main > header:has(> button.audio)',
    '#game > #stage > .top:has(#lang)', '#toto-handheld-games > header.th-header',
    '#app > header.topbar', '#app > header.cake-header', '#app > header > .topline',
    '.app > header.header', '.shell header.brand'
  ].join(',');
  const controlSelector = 'select, button:not([data-action="undo"],[data-action="done"])';
  function sources() {
    const nodes = [];
    for (const bar of document.querySelectorAll(bars)) {
      if (bar.matches(controlSelector) && !bar.hidden) nodes.push(bar);
      for (const el of bar.querySelectorAll(controlSelector)) if (!el.hidden) nodes.push(el);
    }
    return nodes;
  }
  function button(label, click) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.onclick = click;
    return b;
  }
  function addControl(el, text) {
    if (el.localName === 'select') {
      const row = document.createElement('label');
      row.textContent = text[2];
      const input = document.createElement('select');
      for (const option of el.options) input.add(option.cloneNode(true));
      input.value = el.value;
      input.disabled = el.disabled;
      input.onchange = () => {
        panel.close();
        el.value = input.value;
        el.dispatchEvent(new Event('change', { bubbles: true }));
      };
      row.append(input);
      panel.append(row);
      return;
    }
    const sound = el.matches('#audio, #snd, #mute, #sound, #music, .sound, .audio, .audio-button, [data-action="sound"], #audio-toggle');
    const label = el.matches('#cake-last') ? text[8] : el.matches('.menu-button') ? text[9] :
      sound ? text[el.id === 'music' ? 4 : 3] : text[7];
    const b = button(label, () => {
      panel.close();
      el.click();
    });
    b.disabled = el.disabled;
    if (sound && el.hasAttribute('aria-pressed')) {
      const on = el.getAttribute('aria-pressed') === 'true';
      b.setAttribute('aria-pressed', String(on));
      const value = document.createElement('span');
      value.textContent = text[on ? 5 : 6];
      b.append(value);
    } else if (sound && el.getAttribute('aria-label')) {
      b.textContent = el.getAttribute('aria-label');
    }
    panel.append(b);
  }
  function open() {
    const text = copy();
    const title = document.createElement('strong');
    panel.setAttribute('aria-label', text[0]);
    title.textContent = text[0];
    const close = button('×', () => panel.close());
    close.setAttribute('aria-label', text[1]);
    title.append(close);
    panel.replaceChildren(title);
    for (const el of sources()) addControl(el, text);
    for (const el of [adControl(), analyticsControl()]) {
      if (!el || el.hidden) continue;
      const link = button(el.textContent, () => {
        panel.close();
        if (el.getAttribute('aria-expanded') !== 'true') el.click();
        else document.getElementById('kt-ga-title')?.focus();
      });
      link.className = 'kt-policy';
      link.setAttribute('aria-label', el.textContent);
      panel.append(link);
    }
    panel.showModal();
    more.setAttribute('aria-expanded', 'true');
  }
  more.onclick = open;
  panel.addEventListener('close', () => more.setAttribute('aria-expanded', 'false'));
  panel.addEventListener('click', event => {
    if (event.target !== panel) return;
    const box = panel.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) panel.close();
  });

  function refresh() {
    if (typeof document === 'undefined' || !document.body) return;
    if (!more.isConnected || !panel.isConnected) document.body.append(more, panel);
    for (const bar of document.querySelectorAll(bars)) bar.setAttribute('data-kt-bar', '');
    more.setAttribute('aria-label', copy()[0]);
    more.hidden = !adControl() && !analyticsControl() && !sources().length;
  }
  css.onload = () => {
    refresh();
    html.setAttribute('data-kt-screen', '');
    // Observe shell replacement, never the high-frequency board updates.
    const observer = new MutationObserver(refresh);
    observer.observe(document.body, { childList: true });
    observer.observe(html, { attributes: true, attributeFilter: ['lang'] });
    const root = document.querySelector('body > #game, body > #app');
    if (root) observer.observe(root, { childList: true });
  };
  // Keep the original UI intact if the stylesheet is unavailable.
  document.head.append(css);
})();
