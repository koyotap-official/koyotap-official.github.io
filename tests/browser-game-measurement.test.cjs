const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const code = fs.readFileSync(path.join(__dirname, '../assets/browser-game-measurement.js'), 'utf8');
const choiceKey = 'koyotap-browser-game-analytics-v1';
const disableKey = 'ga-disable-G-KT8SK6QRFJ';

function run({ host = 'https://koyotap.com', referrer = '', seed, query = '', blocked = false } = {}) {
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
    referrer, currentScript: { dataset: { game: 'cheese-pull' } },
    head: new Item(), body: new Item(), createElement: () => new Item()
  });
  Object.defineProperty(document, 'cookie', { set: value => cookies.push(value) });
  const window = new Item();
  const location = new URL(`/browser_play/cheese-pull/${query}`, host);
  vm.runInNewContext(code, { document, window, location, URL, localStorage, Element: Item });
  const section = document.body.child;
  const board = new Item();
  board.board = true;
  const panel = section.querySelector('#kt-ga-panel');
  return {
    window, document, cookies,
    commands: () => (window.dataLayer ?? []).map(entry => Array.from(entry)),
    choose: index => panel.querySelector('.kt-ga-actions').items[index].click(),
    settings: () => section.querySelector('button').click(),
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
