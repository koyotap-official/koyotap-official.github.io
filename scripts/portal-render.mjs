import { games, apps, categories, picks, homePicks, updates } from './portal-catalog.mjs';

export const origin = 'https://koyotap.com';
export const isShort = g => g.group === 'short-games';
export const route = g => `/${isShort(g) ? 'browser_play' : 'play'}/${g.id}/`;
const storeUrl = g => 'https://play.google.com/store/apps/details?id=com.koyotap.' + g.store;
const byId = id => {
  const g = games.find(game => game.id === id);
  if (!g) throw Error('Unknown public game: ' + id);
  return g;
};
const text = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const pair = ([ja, en]) => ja === en ? text(ja) :
  `<span data-l="ja" lang="ja">${text(ja)}</span><span data-l="en" lang="en">${text(en)}</span>`;
const icon = (s = '→') => `<span class="kt-arrow" aria-hidden="true">${s}</span>`;
const forGroup = group => games.filter(g => g.group === group);
const shorts = forGroup('short-games');
const latest = [...games].sort((a,b) => b.added.localeCompare(a.added)).slice(0,3);
const mobile = [...games.filter(g => g.store), ...apps];
const link = g => `href="${route(g)}" data-follow-site-language${isShort(g) ? '' : ' data-preserve-utm'}`;
const atlas = g => g.cover
  ? `<img class="kt-custom" src="/assets/catalog/${g.cover}" alt="" loading="lazy">`
  : `<span class="kt-pic" aria-hidden="true" style="--x:${g.tile % 3};--y:${Math.floor(g.tile / 3)}"></span>`;

function section(id, title, body, extra = '', cls = '') {
  return `<section id="${id}" class="kt-block ${cls}" aria-labelledby="${id}-title">
  <div class="kt-heading"><h2 id="${id}-title">${pair(title)}</h2>${extra}</div>
  ${body}
</section>`;
}

function hero(home) {
  return `<div class="kt-banner">
  <div class="kt-banner-copy">
    <strong>KoyoTap Play</strong>
    <h1>${pair(home ? ['今すぐ遊ぼう', 'Play online'] : ['どれで遊ぶ？', 'What will you play?'])}</h1>
    <p>${pair(['ダウンロード不要。気になるゲームをタップ。', 'No download needed. Tap a game to play.'])}</p>
    ${home ? `<a class="kt-go" href="/play/" data-preserve-utm data-follow-site-language>${pair(['ゲーム一覧', 'All games'])} ${icon()}</a>` : ''}
  </div>
  <img src="/assets/catalog/hero-v1.webp" width="480" height="208" alt="" fetchpriority="high">
</div>`;
}

function navigation(home) {
  const items = {...categories, 'short-games': ['ひと遊び', 'Quick'], 'app-games': ['アプリ', 'Apps'], guides: ['遊び方', 'Tips']};
  const links = Object.entries(items).map(([id,label]) => {
    const dest = home ? `href="/play/#${id}" data-preserve-utm data-follow-site-language` : `href="#${id}"`;
    return `<a ${dest} data-genre="${id}">${pair(label)}</a>`;
  });
  return `<nav class="kt-nav" aria-label="ゲームを探す / Find a game">
  ${links.join('\n  ')}
  <button type="button" class="kt-audio" data-portal-sound hidden aria-pressed="false" aria-label="メニューの効果音 / Menu sounds" title="メニューの効果音 / Menu sounds">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
      <path d="M3 9h4l5-4v14l-5-4H3Z"/><path class="kt-silent" d="m16 10 5 5m0-5-5 5"/><path class="kt-loud" d="M16 9q3 3 0 6m3-9q6 6 0 12"/>
    </svg>
  </button>
</nav>`;
}

function tiles(items, {compact=false, catalog=false, ranked=false}={}) {
  const cards = items.map((g,i) => {
    const tracking = catalog && !isShort(g)
      ? ` data-game-link data-game-id="${g.id}" data-game-position="${games.indexOf(g)+1}"` : '';
    const detail = catalog ? `<span class="kt-hook">${pair(g.hook)}</span>` : '';
    const rank = ranked ? `<span class="kt-rank">${i+1}</span>` : '';
    return `<li><a class="kt-tile" ${link(g)}${tracking}>
      <span class="kt-art">${atlas(g)}${rank}</span>
      <span class="kt-info"><span class="kt-name"><span>${pair(g.title)}</span>${icon()}</span>${detail}</span>
    </a></li>`;
  });
  return `<ul class="kt-grid${compact ? ' kt-compact' : ''}${items.length===2 ? ' kt-two' : ''}">${cards.join('\n')}</ul>`;
}

function stores() {
  const items = mobile.map(g => `<li data-store-only>
    <a href="${storeUrl(g)}" data-game-store="${g.id}" title="Google Play">
      <img src="/assets/home/${g.id}.webp" width="48" height="48" loading="lazy" alt="">
      <span>${pair(g.title)}</span>${icon('↗')}
    </a>
  </li>`);
  return section('app-games', ['アプリで遊ぶ', 'Mobile games'],
    `<ul class="kt-stores">${items.join('\n')}</ul>`,
    `<a href="https://play.google.com/store/apps/developer?id=KoyoTap">Google Play ${icon('↗')}</a>`);
}

export function history(home=false) {
  const entries = updates.slice(0,home ? 2 : undefined).map(u => {
    const dest = u.id === 'short-games' ? 'href="/play/#short-games" data-preserve-utm data-follow-site-language' : link(byId(u.id));
    return `<li><a ${dest}><time datetime="${u.date}">${u.date.replaceAll('-','.')}</time><span>${pair(u.text)}</span>${icon()}</a></li>`;
  });
  return section('game-updates', ['ゲームの更新情報', 'Game updates'], `<ul class="kt-log">${entries.join('\n')}</ul>`,
    home ? `<a href="/news/#game-updates" data-preserve-utm>${pair(['すべて見る', 'All updates'])} ${icon()}</a>` : '');
}

function guides() {
  const items = games.map(g => `<details id="tip-${g.id}">
    <summary>${pair(g.title)}</summary>
    <p>${pair(g.tip)}</p>
    <a ${link(g)}>${pair(isShort(g) ? ['すぐに遊ぶ', 'Play now'] : ['作品ページへ', 'See the game'])} ${icon()}</a>
  </details>`);
  return section('guides', ['遊び方とコツ', 'Playing tips'], `<div class="kt-guides">${items.join('\n')}</div>`,
    `<a href="#browse">${pair(['上へ', 'Back to top'])} ${icon('↑')}</a>`);
}

export function gallery(home, ranking) {
  const featured = home ? homePicks : ranking?.ids ?? picks;
  const ranked = !home && !!ranking;
  const title = ranked ? ['人気ゲーム', 'Most played'] : ['おすすめ', 'Our picks'];
  const note = ranked
    ? `<small>${pair(['プレイ人数順', 'By players'])} · ${ranking.from} – ${ranking.to}</small>`
    : `<a href="${home ? '/play/' : '#new-games'}"${home ? ' data-preserve-utm data-follow-site-language' : ''}>${pair(home ? ['一覧を見る', 'All games'] : ['新着ゲーム', 'Latest games'])} ${icon(home ? '→' : '↓')}</a>`;
  const blocks = [hero(home), navigation(home), section(home ? 'games' : 'featured',title,tiles(featured.map(byId),{ranked}),note)];
  if (home) {
    blocks.push(section('quick-games',categories['short-games'],tiles(shorts,{compact:true})));
  } else {
    // Avoid repeating every new title in the next row when all three belong to one group.
    const same = latest.length === shorts.length && latest.every(g => shorts.includes(g));
    if (!same) blocks.push(section('new-games',['新着ゲーム','Latest games'],tiles(latest,{compact:true})));
    for (const [key,label] of Object.entries(categories)) {
      const isNew = same && key === 'short-games';
      const sub = isNew ? `<span class="kt-fresh">${pair(label)}</span>` :
        `<a class="kt-back" href="#browse">${pair(['上へ', 'Back to top'])} ${icon('↑')}</a>`;
      const area = section(key,isNew ? ['新着ゲーム','Latest games'] : label,
        tiles(forGroup(key),{catalog:true}),sub,'kt-genre');
      blocks.push(isNew ? `<div id="new-games">${area}</div>` : area);
    }
    blocks.push(guides());
  }
  blocks.push(stores(),history(home));
  return `<div class="container kt-portal" id="browse">\n${blocks.join('\n')}\n</div>`;
}

export function extra(g) {
  const photos = (g.examples || []).map(([file,ja,en]) => `<figure>
      <img src="/assets/catalog/${file}.jpg" width="390" height="844" loading="lazy" alt="">
      <figcaption>${pair([ja,en])}</figcaption>
    </figure>`);
  const tip = `<p>${pair(g.tip)}</p>
    ${photos.length ? `<div class="kt-examples">${photos.join('\n')}</div>` : ''}
    <h3>${pair(['もう一歩', 'Try this next'])}</h3>
    <p>${pair(g.challenge)}</p>`;
  const next = `<p>${pair(g.note)}</p>${tiles(g.related.map(byId),{compact:true})}`;
  const updated = updates.find(item=>item.id===g.id);
  const stamp = updated ? `<p class="kt-revision"><time datetime="${updated.date}">${updated.date.replaceAll('-','.')}</time> ${pair(updated.text)}</p>` : '';
  return `<div class="kt-extra">
    ${section('tips',['遊びのコツ','Playing tips'],tip)}
    ${section('next-games',['次に遊ぶ','Play next'],next,`<a href="/play/#${g.group}" data-preserve-utm data-follow-site-language>${pair(categories[g.group])} ${icon()}</a>`)}
    ${stamp}
  </div>`;
}

export function updateSchema(html,home) {
  return html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (_,raw) => {
    const schema = JSON.parse(raw);
    for (const list of schema['@graph'].filter(x=>x['@type']==='ItemList')) {
      const items = !home ? [...games,...apps] : list['@id'].endsWith('#quick-games') ? shorts : [...homePicks.map(byId),...mobile];
      list.itemListElement = items.map((g,i) => ({
        '@type': 'ListItem', position:i+1, name:[...new Set(g.title)].join(' / '),
        url: (!home && games.includes(g)) || (home && !mobile.includes(g)) ? origin+route(g) : storeUrl(g)
      }));
    }
    return `<script type="application/ld+json">\n${JSON.stringify(schema,null,2).replaceAll('<','\\u003c')}\n    </script>`;
  });
}
