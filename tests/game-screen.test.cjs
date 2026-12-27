'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {JSDOM, VirtualConsole} = require('jsdom');
const read = p => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');
const code = read('assets/game-input.js');
const tick = () => new Promise(r => setImmediate(r));
const round = '<main id="game"><header><select id="language"><option>ja</option><option>ko</option></select>' +
  '<h1>月</h1><button id="sound" aria-pressed="true"></button></header><section class="stage"><canvas></canvas></section>' +
  '<section class="panel"><button id="retry">retry</button></section></main>';

function mount(t, markup = round, route = 'browser_play/moon-snap/') {
  const errors = [];
  const virtualConsole = new VirtualConsole().on('jsdomError', e => errors.push(e.message));
  const {window:w} = new JSDOM('<html lang="ja"><body>' + markup, {
    virtualConsole, url: 'https://koyotap.com/' + route, runScripts:'outside-only'
  });
  t.after(async () => { w.close(); await tick(); assert.deepEqual(errors, []); });
  const d = w.document;
  w.CSS = {supports: () => true};
  w.HTMLDialogElement.prototype.showModal = function() { this.open = true; };
  w.HTMLDialogElement.prototype.close = function() { this.open = false; this.dispatchEvent(new w.Event('close')); };
  w.eval(code);
  w.eval(code);
  const find = s => d.querySelector(s);
  const load = () => find('#kt-screen-style').dispatchEvent(new w.Event('load'));
  return {d, find, load};
}

test('fail open if the stylesheet is missing and never affect the catalog', t => {
  const a = mount(t);
  assert.equal(a.d.querySelectorAll('#kt-screen-style').length, 1);
  assert.equal(a.find('#kt-more,[data-kt-bar],[data-kt-screen]'), null);
  assert.equal(mount(t, round, 'play/').find('#kt-screen-style'), null);
  assert.ok(fs.existsSync(path.join(__dirname,'../assets/game-screen.css')));
});

test('existing sound and language handlers run once and the stage survives a menu visit', t => {
  const {find, d, load} = mount(t);
  let taps = 0, lang;
  find('#sound').onclick = () => taps++;
  find('#language').onchange = e => { lang = e.target.value; };
  const canvas = find('canvas');
  load();
  assert.ok(find('header[data-kt-bar]'));
  assert.equal(find('.stage[data-kt-bar],.panel[data-kt-bar]'), null);
  find('#kt-more').click();
  find('#kt-preferences [aria-pressed]').click();
  assert.equal(taps, 1);
  assert.equal(find('#kt-preferences').open, false);
  find('#kt-more').click();
  const select = find('#kt-preferences select');
  select.value = 'ko';
  select.dispatchEvent(new d.defaultView.Event('change'));
  assert.equal(lang, 'ko');
  assert.equal(find('canvas'), canvas);
  assert.equal(d.querySelectorAll('#language').length, 1);
});

test('late controls open original privacy panels without taking consent or replacing the banner', async t => {
  const {find,d,load} = mount(t, '<main id="game"></main>');
  load();
  assert.equal(find('#kt-more').hidden, true);
  d.body.insertAdjacentHTML('beforeend','<aside class="kt-game-measurement"><button class="kt-ga-toggle">Analytics</button></aside>' +
    '<button id="kt-pg-settings">Ad privacy</button><div id="kt-pg-footer"></div>');
  const banner = find('#kt-pg-footer');
  let ads = 0, ga = 0;
  find('#kt-pg-settings').onclick = () => ads++;
  find('.kt-ga-toggle').onclick = () => ga++;
  await tick();
  assert.equal(find('#kt-more').hidden, false);
  find('#kt-more').click();
  assert.deepEqual([ads,ga],[0,0]);
  find('.kt-policy').click();
  find('#kt-more').click();
  find('.kt-policy + .kt-policy').click();
  assert.deepEqual([ads,ga],[1,1]);
  assert.equal(find('#kt-pg-footer'),banner);
  assert.equal(d.defaultView.localStorage.length,0);
});

test('replacing the body contents on retry keeps one menu and current handlers', async t => {
  const {find,d,load} = mount(t);
  load();
  d.body.innerHTML = round;
  await tick();
  assert.equal(d.querySelectorAll('#kt-more').length,1);
  assert.ok(find('header[data-kt-bar]'));
  let count = 0;
  find('#sound').onclick = () => count++;
  find('#kt-more').click();
  find('#kt-preferences [aria-pressed]').click();
  assert.equal(count,1);
});

test('legacy games retain live HUDs, actions and result dialogs',t => {
  const a = mount(t, '<main id="app"><header><div class="topline"><button id="settings"></button></div><div class="hud">20m</div></header><dialog><header>Result</header></dialog></main>', 'play/tall-tales/game/');
  a.load();
  assert.ok(a.find('.topline[data-kt-bar]'));
  assert.equal(a.find('header[data-kt-bar],.hud[data-kt-bar]'),null);
  const b = mount(t, '<main class="studio"><header class="topbar"><div class="top-actions"><button data-action="undo"></button><button data-action="sound"></button><button data-action="done"></button></div></header></main>');
  b.load();
  b.find('#kt-more').click();
  assert.equal(b.d.querySelectorAll('#kt-preferences button').length,2);
  for (const id of ['cocoa-stop','mitten-match','frostprints']) {
    const c = mount(t,read('browser_play/'+id+'/index.html'), 'browser_play/'+id+'/');
    c.load();
    assert.ok(c.find('header [data-kt-bar]'));
    assert.equal(c.find('header[data-kt-bar],.round[data-kt-bar],#pairs[data-kt-bar]'),null);
    assert.equal(c.find('#kt-more').hidden,false);
  }
});

test('do not collapse the score, live instructions or reset alongside new settings controls', t => {
  for (const [slug, selectors] of [['toto-last-drop',['#tip','h1']],['curry-udon',['#reset']]]) {
    const a = mount(t, read('browser_play/' + slug + '/index.html'), 'browser_play/' + slug + '/');
    a.load();
    assert.ok(a.find('#sound').closest('[data-kt-bar]'));
    assert.ok(a.find('#lang').closest('[data-kt-bar]'));
    for (const s of selectors) assert.equal(a.find(s).closest('[data-kt-bar]'),null);
    assert.equal(a.find('#kt-more').hidden, false);
  }
});
