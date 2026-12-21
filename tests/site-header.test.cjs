'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const destinations = ['/play/','/news/','/#business','/team.html','/company.html','/#contact'];
const page = (file,location) => new JSDOM(read(file), {
  url:'https://koyotap.com/'+(location??file),runScripts:'outside-only'
}).window;

test('all editorial pages share one header and every policy language link has a target',async()=>{
  const {generate} = await import('../scripts/sync-portal.mjs');
  const pages = generate(null);
  for(const required of ['index.html','404.html','play/index.html','news/index.html','company.html',
    'team.html','privacy-policy.html','glowline-pipes-privacy-policy.html','puzzle/index.html','puzzle/privacy.html',
    'browser_play/bento-box/index.html']) {
    assert(pages.has(required),required);
  }
  for(const file of pages.keys()) {
    if(!file.endsWith('.html')) continue;
    assert(!file.includes('/game/'),file);
    const w=page(file),d=w.document;
    if(file.startsWith('browser_play/')) {
      assert.equal(file,'browser_play/bento-box/index.html');
      assert.match(d.querySelector('meta[name="robots"]').content,/noindex/);
      assert(d.querySelector('[data-game-frame]:not([src])'));
      assert.equal(d.querySelector('#site-links [aria-current]').pathname,'/play/');
      for(const key of ['index.html','play/index.html','sitemap.xml']) {
        assert(!pages.get(key).includes('/browser_play/bento-box/'),key);
      }
    }
    assert.equal(d.querySelectorAll('header.site-header').length,1,file);
    if(d.querySelector('header[data-header=site]')) {
      assert.equal(d.querySelectorAll('script[data-site-language]').length,1,file);
      assert.equal(d.querySelectorAll('script[src*="assets/site.js"]').length,1,file);
    }
    assert.equal(d.querySelectorAll('script[src^="/assets/site-header.js"]').length,1,file);
    assert.equal(d.querySelectorAll('link[href^="/assets/site-header.css"]').length,1,file);
    assert.equal(d.querySelector('.kh-logo').pathname,'/',file);
    assert.equal(d.querySelector('.kh-quick').pathname,'/play/',file);
    const nav=[...d.querySelectorAll('#site-links a')];
    assert.deepEqual(nav.map(a=>a.getAttribute('href')),destinations,file);
    for(const a of nav) for(const lang of ['ja','en']) assert(a.querySelector('[data-l="'+lang+'"]').textContent,file);
    const current=d.querySelector('#site-links [aria-current]');
    if(file.startsWith('news/')) assert.equal(current.pathname,'/news/',file);
    if(file.startsWith('play/') && file.endsWith('index.html')) assert.equal(current.pathname,'/play/',file);
    assert.equal(d.querySelectorAll('.kh-language > *').length,2,file);
    for(const a of d.querySelectorAll('[data-policy-lang]')) {
      const target=pages.get(a.pathname.slice(1));
      assert(target && target.includes('id="'+a.hash.slice(1)+'"'),file+' '+a.href);
    }
    w.close();
  }
});

function boot(file,location) {
  const w=page(file,location);
  const d=w.document;
  const screen=new w.EventTarget();
  w.matchMedia=()=>screen;
  if(d.querySelector('header[data-header=site]')) w.eval(read('assets/site.js'));
  w.eval(read('assets/site-header.js'));
  return {w,d,screen};
}

test('menu closes on Escape, outside press, link activation and layout changes',()=>{
  const {w,d,screen}=boot('news/index.html','news/?lang=ja&utm_content=header_qa');
  const button=d.querySelector('.kh-toggle');
  const nav=d.getElementById(button.getAttribute('aria-controls'));
  assert(!button.hidden);
  nav.addEventListener('click',event=>event.preventDefault());
  for(const close of [
    ()=>d.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape'})),
    ()=>d.body.dispatchEvent(new w.Event('pointerdown',{bubbles:true})),
    ()=>screen.dispatchEvent(new w.Event('change')),
    ()=>nav.querySelector('a').click()
  ]) {
    button.click();
    assert.equal(button.getAttribute('aria-expanded'),'true');
    assert.equal(d.activeElement,nav.querySelector('a'));
    close();
    assert.equal(button.getAttribute('aria-expanded'),'false');
  }
  button.click();
  d.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape'}));
  assert.equal(d.activeElement,button);
  d.querySelector('[data-set-lang=en]').click();
  for(const a of d.querySelectorAll('.site-header [data-preserve-utm]')) {
    const params=new URL(a.href).searchParams;
    assert.equal(params.get('lang'),'en');
    assert.equal(params.get('utm_content'),'header_qa');
  }
  w.close();
});

test('home anchors stay on the same document and policy navigation follows the visible language',()=>{
  const {w,d}=boot('index.html','?lang=ja&utm_source=x#business');
  assert.equal(d.querySelector('#site-links [aria-current]').dataset.section,'business');
  assert.equal(d.querySelector('[data-section=contact]').getAttribute('href'),'#contact');
  w.history.replaceState(null,'','#contact');
  w.dispatchEvent(new w.Event('hashchange'));
  assert.equal(d.querySelector('#site-links [aria-current]').dataset.section,'contact');
  w.close();
  const policy=boot('play/cube-merge-shot/android-privacy-policy.html','play/cube-merge-shot/android-privacy-policy.html#english');
  assert.equal(policy.d.querySelector('.kh-language [aria-current]').textContent,'EN');
  assert.equal(policy.d.querySelector('.kh-quick').search,'?lang=en');
  policy.w.close();
});
