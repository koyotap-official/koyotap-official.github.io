const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const channels = require('../assets/browser-game-channels.js');

const code = fs.readFileSync(path.join(__dirname, '../assets/browser-game-measurement.js'), 'utf8');
const choiceKey = 'koyotap-browser-game-analytics-v1';
const disableKey = 'ga-disable-G-KT8SK6QRFJ';

function run({ host = 'https://koyotap.com', referrer = '', seed, query = '', blocked = false, game = 'cheese-pull', explicit = false } = {}) {
  class Item {
    constructor() { this.children = new Map(); this.events = {}; }
    querySelector(selector) {
      if (!this.children.has(selector)) {
        const child = new Item();
        if (selector === '#kt-ga-panel') child.hidden = true;
        this.children.set(selector, child);
      }
      return this.children.get(selector);
    }
    addEventListener(type, handler) {
      const previous = this.events[type];
      this.events[type] = event => { previous?.(event); handler(event); };
    }
    setAttribute(name, value) { this[name] = value; }
    append(child) { this.child = child; }
    replaceChildren(...items) { this.items = items; }
    click() { this.events.click(); }
    focus() {}
    contains() { return false; }
    closest(selector) { return this.board && selector === '#game .board' ? this : null; }
  }

  const store = new Map(seed ? [[choiceKey, JSON.stringify({ value: seed, until: Date.now() + 60000 })]] : []);
  const localStorage = {
    getItem: key => store.get(key) ?? null,
    setItem(key, value) {
      if (blocked) throw new Error('Storage blocked');
      store.set(key, value);
    }
  };
  const cookies = [];
  const document = Object.assign(new Item(), {
    referrer, currentScript: { dataset: { game, input: explicit ? 'explicit' : undefined } },
    head: new Item(), body: new Item(), createElement: () => new Item()
  });
  Object.defineProperty(document, 'cookie', { set: value => cookies.push(value) });
  const window = new Item();
  let placement;
  if (explicit) {
    window.KoyoTapChannels = channels;
    window.KoyoTapGameAds = { mount: options => { placement = options; }, refresh() {} };
  }
  const location = new URL(`/browser_play/${game}/${query}`, host);
  vm.runInNewContext(code, { document, window, location, URL, localStorage, Element: Item });
  const section = document.body.child;
  const board = new Item();
  board.board = true;
  const panel = section.querySelector('#kt-ga-panel');
  return {
    window, document, cookies, placement,
    commands: () => Array.from(window.dataLayer ?? [], entry => Array.from(entry)),
    choose: index => panel.querySelector('.kt-ga-actions').items[index].click(),
    settings: () => section.querySelector('button').click(),
    acceptedInput: () => document.events['koyotap:game-start'](),
    play: (extras = {}) => document.events.pointerdown({
      isTrusted: true, defaultPrevented: true, type: 'pointerdown', target: board, ...extras
    })
  };
}

test('adult choice alone sends nothing, then grants and reports a clean campaign and one accepted board action', () => {
  const app = run({ query: '?lang=en&utm_source=x&utm_medium=organic_social&utm_campaign=niko_browser_games&utm_content=cheese-pull_en_20261201&email=private#secret' });
  app.play();
  app.choose(1);
  assert.equal(app.document.head.child, undefined);
  app.choose(0);
  const rows = app.commands();
  assert.equal(rows[0][2].analytics_storage, 'denied');
  assert.equal(rows[1][2].analytics_storage, 'granted');
  assert.equal(rows[1][2].ad_user_data, 'denied');
  const reported = new URL(rows[3][2].page_location);
  assert.equal(reported.searchParams.get('utm_content'), 'cheese-pull_en_20261201');
  assert.equal(reported.searchParams.has('email'), false);
  assert.equal(reported.hash, '');
  assert.equal(rows[4][1], 'page_view');
  assert.equal(app.commands().length, 5);
  app.play({ defaultPrevented: false });
  app.play({ isTrusted: false });
  assert.equal(app.commands().length, 5);
  app.play();
  app.play();
  assert.equal(app.commands().length, 6);
  assert.equal(app.commands()[5][1], 'game_start');
});

test('inbox uses confirmed play actions and attributes consented events to Fuyuki and the post', () => {
  const app = run({ game: 'inbox-judge', explicit: true,
    query: '?lang=ko&utm_source=x&utm_medium=organic_social&utm_campaign=fuyuki_browser_games&utm_content=inbox-judge_ko_20261216_p01&email=private#secret' });
  app.acceptedInput();
  assert.equal(app.placement.onEvent('game_result'), false);
  app.choose(1);
  app.choose(0);
  const reported = new URL(app.commands()[3][2].page_location);
  assert.equal(reported.searchParams.get('utm_content'), 'inbox-judge_ko_20261216_p01');
  assert.equal(reported.searchParams.has('email'), false);
  assert.equal(reported.hash, '');
  app.acceptedInput();
  app.acceptedInput();
  assert.equal(app.placement.onEvent('game_result'), true);
  assert.equal(app.placement.onEvent('game_retry'), true);
  const events = app.commands().filter(row => row[0] === 'event');
  assert.deepEqual(events.map(row => row[1]), ['page_view', 'game_start', 'game_result', 'game_retry']);
  for (const [, , fields] of events) {
    assert.equal(fields.game_id, 'inbox-judge');
    assert.equal(fields.x_account, 'fuyuki');
    assert.equal(fields.post_key, 'inbox-judge_ko_20261216_p01');
  }
  app.settings();
  app.choose(0);
  assert.equal(app.placement.onEvent('game_result'), false);
});

test('explicit QA URLs and underage visitors send no game or ad events', () => {
  const qa = run({ game: 'inbox-judge', explicit: true, seed: 'allow', query: '?qa=1' });
  const minor = run({ game: 'inbox-judge', explicit: true, seed: 'minor' });
  assert.equal(qa.placement.attribution.qa, true);
  assert.equal(minor.placement.ageBlocked(), true);
  for (const app of [qa, minor]) {
    app.acceptedInput();
    assert.equal(app.placement.onEvent('kt_ad_request'), false);
    assert.equal(app.document.head.child, undefined);
    assert.equal(app.commands().length, 0);
  }
});

test('underage, skip, blocked storage and localhost never start the Google tag', () => {
  for (const [options, actions] of [[{}, [0]], [{}, [2]], [{ blocked: true }, [1, 0]],
    [{ host: 'http://localhost:8846' }, [1, 0]]]) {
    const app = run(options);
    for (const action of actions) app.choose(action);
    assert.equal(app.document.head.child, undefined);
    app.play();
    assert.equal(app.commands().length, 0);
  }
});

test('existing consent loads once, legacy X referrals have no post label and withdrawal disables the tag', () => {
  const app = run({ seed: 'allow', referrer: 'https://t.co/private-path?value=private' });
  assert.equal(new URL(app.commands()[3][2].page_location).searchParams.get('utm_campaign'), 'niko_browser_games_unattributed');
  assert.equal(app.commands()[3][2].page_referrer, 'https://x.com/');
  assert.ok(!app.commands()[3][2].page_location.includes('utm_content'));
  app.settings();
  app.choose(0);
  assert.equal(app.window[disableKey], true);
  app.play();
  assert.equal(app.commands().length, 5);
  assert.ok(app.cookies.some(cookie => cookie.startsWith('niko_ga=') && cookie.includes('Max-Age=0') && cookie.includes('Path=/browser_play/')));
});
