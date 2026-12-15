// One registry for public post links and the browser. No cookies or network access.
(function (root, make) {
  'use strict';
  const channels = make();
  if (typeof module === 'object' && module.exports) module.exports = channels;
  else root.KoyoTapChannels = channels;
})(typeof window === 'object' ? window : this, function () {
  'use strict';
  // Stable labels, independent of changes to the public X handle.
  const campaigns = Object.freeze({
    niko: 'niko_browser_games', toto: 'toto_browser_games', fuyuki: 'fuyuki_browser_games'
  });
  const langs = new Set(['ja','en','fr','it','de','es','tr','zh-CN','ko','pt-BR','ru']);
  const hosts = new Set(['x.com','www.x.com','twitter.com','www.twitter.com','mobile.twitter.com','t.co']);
  const gamePattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  function validDate(s) {
    if (!/^20\d{6}$/.test(s)) return false;
    const day = s.slice(0,4) + '-' + s.slice(4,6) + '-' + s.slice(6);
    return Number.isFinite(Date.parse(day)) && new Date(day).toISOString().slice(0,10) === day;
  }
  function read(url, game, referrer) {
    if (!gamePattern.test(game) || game.length > 50) throw Error('Invalid game');
    const p = new URL(url).searchParams;
    function one(key) { return p.getAll(key).length === 1 ? p.get(key) : ''; }
    const lang = langs.has(one('lang')) ? one('lang') : 'ja';
    const fromUtm = one('utm_source') === 'x' && one('utm_medium') === 'organic_social';
    let fromX = false;
    try { fromX = hosts.has(new URL(referrer).hostname); } catch { /* no referrer */ }
    const key = fromUtm && Object.keys(campaigns).find(k => campaigns[k] === one('utm_campaign'));
    const account = key || (fromUtm || fromX ? 'unattributed' : 'other');
    const clean = new URL('/browser_play/' + game + '/', 'https://koyotap.com');
    clean.searchParams.set('lang',lang);
    const content = one('utm_content');
    const match = content.match(new RegExp('^' + game + '_' + lang + '_(20[0-9]{6})(?:_([a-z0-9-]{1,16}))?$'));
    const qa = p.getAll('utm_content').some(s => /_qa$/i.test(s)) || p.has('qa') || p.has('h5ads');
    const post = key && match && validDate(match[1]) ? content : '';
    if (account !== 'other') {
      clean.searchParams.set('utm_source','x');
      clean.searchParams.set('utm_medium','organic_social');
      clean.searchParams.set('utm_campaign',key ? campaigns[key] : 'x_unattributed');
      if (post) clean.searchParams.set('utm_content',post);
    }
    return Object.freeze({ game, lang, account, post, qa, fromX, page: clean.href });
  }
  function link(account, game, lang, date, variant, build) {
    if (!Object.hasOwn(campaigns,account) || !langs.has(lang) || !gamePattern.test(game) ||
        game.length > 50 || !validDate(date) || !/^[a-z0-9-]{1,16}$/.test(variant || '') ||
        (build && !/^[a-zA-Z0-9.-]{1,48}$/.test(build))) throw Error('Invalid campaign or post fields');
    const url = new URL('/browser_play/' + game + '/', 'https://koyotap.com');
    url.searchParams.set('lang', lang);
    if (build) url.searchParams.set('v', build);
    url.searchParams.set('utm_source','x');
    url.searchParams.set('utm_medium','organic_social');
    url.searchParams.set('utm_campaign',campaigns[account]);
    url.searchParams.set('utm_content',[game,lang,date,variant].join('_'));
    return url.href;
  }
  return Object.freeze({ campaigns, read, link });
});
