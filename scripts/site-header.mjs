// Canonical site navigation. Emit the links in HTML so they work before scripts load.
import {readdirSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';

const destinations = [
  ['games', '/play/', 'ゲーム', 'Games'],
  ['news', '/news/', 'お知らせ', 'News'],
  ['business', '/#business', '事業概要', 'What we do'],
  ['team', '/team.html', '開発体制', 'How we work'],
  ['company', '/company.html', '事業者情報', 'Business info'],
  ['contact', '/#contact', 'お問い合わせ', 'Contact']
];

// This unlisted introduction already uses the site shell. Keep it out of the catalog and sitemap.
const unlistedIntro = 'browser_play/bento-box/index.html';

// Scan only editorial directories. Never turn standalone games or redirects into site pages.
export function sitePages(root, wrappers) {
  const files = dir => readdirSync(join(root,dir),{withFileTypes:true});
  const html = dir => files(dir).filter(f=>f.isFile() && f.name.endsWith('.html')).map(f=>dir+f.name);
  return [
    ...html('').filter(f=>f!=='services.html'), ...html('news/'), ...html('puzzle/'),
    'play/index.html', ...wrappers, unlistedIntro,
    ...files('play').filter(f=>f.isDirectory()).flatMap(dir =>
      html('play/'+dir.name+'/').filter(f=>f.endsWith('privacy-policy.html')))
  ];
}

function mode(file) {
  if (file.startsWith('puzzle/')) return 'campaign';
  if (file!=='privacy-policy.html' && file.endsWith('privacy-policy.html')) return 'policy';
  return 'site';
}

function active(file) {
  if (file===unlistedIntro || (file.startsWith('play/') && file.endsWith('/index.html'))) return 'games';
  if (file.startsWith('news/')) return 'news';
  return destinations.find(d=>d[1] === '/'+file)?.[0];
}

function languages(file,kind) {
  if (kind==='policy') {
    // Keep the whole text readable. Use the policy's existing translation anchors.
    const ja = file==='play/glowline-pipes/android-privacy-policy.html' ? '/glowline-pipes-privacy-policy.html#ja' : '#ja';
    const en = file==='play/cube-merge-shot/android-privacy-policy.html' ? '#english' : '#en';
    return `<a href="${ja}" lang="ja" data-policy-lang="ja">JA</a><a href="${en}" lang="en" data-policy-lang="en">EN</a>`;
  }
  return '<button type="button" data-set-lang="ja" aria-pressed="true">JA</button><button type="button" data-set-lang="en" aria-pressed="false">EN</button>';
}

export function renderHeader(file) {
  const kind=mode(file);
  const selected=active(file);
  const link=([id,href,ja,en],quick=false) => {
    const cls=quick ? ' class="kh-quick"' : '';
    const current=id===selected ? ' aria-current="'+(href==='/'+file.replace(/index\.html$/,'')?'page':'location')+'"' : '';
    return `<a${cls} data-section="${id}" href="${href}"${current} data-preserve-utm><span data-l="ja" lang="ja">${ja}</span><span data-l="en" lang="en">${en}</span></a>`;
  };
  const langLabel=kind==='campaign'?'Menu language / メニューの言語':'Language / 言語';
  return `<header class="site-header" data-header="${kind}">
  <div class="kh-bar">
    <a class="kh-logo" href="/" data-preserve-utm aria-label="KoyoTap"><img src="/assets/koyotap-mark.svg" width="26" height="26" alt="">KoyoTap</a>
    ${link(destinations[0],true)}
    <button class="kh-toggle" type="button" aria-controls="site-links" aria-expanded="false" hidden>
      <span class="kh-label" data-l="ja" lang="ja">メニュー</span><span class="kh-label" data-l="en" lang="en">Menu</span>
      <span class="kh-bars" aria-hidden="true"></span>
    </button>
    <nav id="site-links" aria-label="サイトメニュー / Site menu">
      ${destinations.map(d=>link(d)).join('\n      ')}
    </nav>
    <div class="kh-language" role="group" aria-label="${langLabel}">${languages(file,kind)}</div>
  </div>
</header>`;
}

const assets = `<link rel="stylesheet" href="/assets/site-header.css?v=20261221">
<script src="/assets/site-header.js?v=20261221" defer></script>`;

export function syncHeader(file,html) {
  if (mode(file)==='site') {
    // Resolve the locale before first paint even if persistent storage is unavailable.
    html=html.replace(/<script data-site-language>[\s\S]*?<\/script>/,`<script data-site-language>
      (function () {
        var lang = new URLSearchParams(location.search).get("lang");
        if (lang !== "ja" && lang !== "en") {
          try { lang = localStorage.getItem("koyotap-lang"); } catch (e) {}
        }
        if (lang !== "ja" && lang !== "en") lang = /^ja/i.test(navigator.language) ? "ja" : "en";
        document.documentElement.lang = lang;
        document.documentElement.dataset.lang = lang;
      })();
    </script>`);
  }
  const header = /<header class="site-header(?: [^"]*)?"[^>]*>[\s\S]*?<\/header>/g;
  assert.equal(html.match(header)?.length,1,'Expected one site header in '+file);
  const result=html.replace(header,renderHeader(file));
  const includes=/<link rel="stylesheet" href="\/assets\/site-header\.css[^"]*">\s*<script src="\/assets\/site-header\.js[^"]*" defer><\/script>/;
  return includes.test(result) ? result.replace(includes,assets) : result.replace('</head>',assets+'\n</head>');
}
