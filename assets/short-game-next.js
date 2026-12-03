(() => {
  'use strict';

  const games = ['pudding-stack', 'cheese-pull', 'marshmallow-roast'];
  const copy = {
    ja: ['次に遊ぶ', 'ゲーム一覧', 'プリンを積む', 'チーズを伸ばす', 'マシュマロ、うまくやける？'],
    en: ['Play next', 'All games', 'Stack pudding', 'Stretch cheese', 'Toast a marshmallow'],
    fr: ['À jouer ensuite', 'Tous les jeux', 'Empiler les flans', 'Étirer le fromage', 'Griller une guimauve'],
    it: ['Gioca ancora', 'Tutti i giochi', 'Impila i budini', 'Allunga il formaggio', 'Tosta il marshmallow'],
    de: ['Als Nächstes', 'Alle Spiele', 'Pudding stapeln', 'Käse ziehen', 'Marshmallow rösten'],
    es: ['Siguiente juego', 'Todos los juegos', 'Apila flanes', 'Estira el queso', 'Tuesta una nube'],
    tr: ['Sırada ne var?', 'Tüm oyunlar', 'Pudingleri diz', 'Peyniri uzat', 'Marshmallow kızart'],
    'zh-CN': ['接着玩', '全部游戏', '叠布丁', '拉奶酪', '烤棉花糖'],
    ko: ['다음 게임', '게임 목록', '푸딩 쌓기', '치즈 늘리기', '마시멜로 굽기'],
    'pt-BR': ['Jogue a seguir', 'Todos os jogos', 'Empilhe pudins', 'Estique o queijo', 'Toste um marshmallow'],
    ru: ['Во что сыграть', 'Все игры', 'Сложить пудинги', 'Растянуть сыр', 'Поджарить маршмеллоу'],
  };

  const page = document.documentElement;
  const root = document.getElementById('game');
  const currentGame = page.dataset.game;
  if (!root || !games.includes(currentGame)) return;

  function link(label, url, className) {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.className = className;
    anchor.textContent = label;
    return anchor;
  }

  function mountOnResult() {
    if (root.dataset.phase !== 'result' || root.dataset.game !== currentGame) return;
    const result = root.querySelector('.panel .result:not([hidden])');
    if (!result || result.querySelector('.short-game-next')) return;

    const lang = Object.hasOwn(copy, page.lang) ? page.lang : 'en';
    const [heading, allGames, ...titles] = copy[lang];
    const nav = document.createElement('nav');
    nav.className = 'short-game-next';
    nav.setAttribute('aria-labelledby', 'short-game-next-title');

    const header = document.createElement('div');
    header.className = 'short-game-next-header';
    const title = document.createElement('h3');
    title.id = 'short-game-next-title';
    title.textContent = heading;
    const catalogueLang = lang === 'ja' ? 'ja' : 'en';
    header.append(title, link(allGames, `/play/?lang=${catalogueLang}#short-games`, 'short-game-next-all'));

    // Follow the series in order, then wrap around. Carry the language, not the X post attribution.
    const choices = document.createElement('div');
    choices.className = 'short-game-next-choices';
    const current = games.indexOf(currentGame);
    for (let step = 1; step < games.length; step++) {
      const next = (current + step) % games.length;
      choices.append(link(titles[next], `/browser_play/${games[next]}/?lang=${lang}`, 'short-game-next-link'));
    }
    nav.append(header, choices);
    result.append(nav);
  }

  // The shared workshop runtime shows .result and sets this attribute on round completion.
  new MutationObserver(mountOnResult).observe(root, { attributes: true, attributeFilter: ['data-phase'] });
  mountOnResult();
})();
