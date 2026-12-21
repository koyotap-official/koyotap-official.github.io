'use strict';
const {test, before} = require('node:test');
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = name=>fs.readFileSync(path.join(root,name),'utf8').replaceAll('\r\n','\n');
const page = file => new JSDOM(read(file),{url:'https://koyotap.com/'+file+'?lang=ja&utm_content=portal_qa',runScripts:'outside-only'});
let catalog, portal, render;
before(async () => {
  catalog = await import('../scripts/portal-catalog.mjs');
  portal = await import('../scripts/sync-portal.mjs');
  render = await import('../scripts/portal-render.mjs');
});

test('current public files regenerate exactly and every listed route remains reachable', () => {
  const generated = portal.generate(JSON.parse(read('scripts/portal-ranking.json')));
  const urls = new JSDOM(generated.get('sitemap.xml'),{contentType:'text/xml'}).window.document;
  assert.equal(portal.verify(generated),urls.querySelectorAll('loc').length);
  for(const [key,value] of generated) assert.equal(value,read(key),key);
  const sitemap = [...urls.querySelectorAll('loc')].map(x=>new URL(x.textContent).pathname);
  assert(!sitemap.includes('/glowline-pipes-privacy-policy.html'));
  assert(read('glowline-pipes-privacy-policy.html').includes('noindex'));
  assert(!sitemap.some(x=>x.endsWith('/game/')));
  const {document}=page('play/index.html').window;
  const listed=[...document.querySelectorAll('.kt-genre .kt-tile')].map(a=>a.pathname);
  assert.deepEqual(listed, catalog.games.map(render.route));
  assert(listed.every(url=>sitemap.includes(url)));
  assert.equal(document.querySelectorAll('.kt-guides details').length,listed.length);
  const graph=JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)['@graph'];
  const items=graph.find(x=>x['@type']==='ItemList').itemListElement;
  assert.deepEqual(items.slice(0,listed.length).map(x=>new URL(x.url).pathname),listed);
  assert.equal(items.length,listed.length+catalog.apps.length);
});

test('no duplicated IDs, broken labels, or hidden game promoted by any generated page',()=>{
  const out = portal.generate(null);
  const allowed=catalog.games.map(render.route);
  for(const file of out.keys()) {
    if (!file.endsWith('.html')) continue;
    const {document:d}=page(file).window;
    // Bilingual app policies present both documents on the same page.
    const kind=d.querySelector('header[data-header]').dataset.header;
    const headings=kind==='policy' && file!=='play/glowline-pipes/android-privacy-policy.html' ? 2 : 1;
    assert.equal(d.querySelectorAll(kind==='campaign'?'h1':'main h1').length,headings,file);
    const ids=[...d.querySelectorAll('[id]')].map(el=>el.id);
    assert.equal(new Set(ids).size,ids.length,file);
    for(const el of d.querySelectorAll('[aria-labelledby]')) {
      for (const id of el.getAttribute('aria-labelledby').split(/\s+/)) assert(d.getElementById(id),file+' '+id);
    }
    for(const a of d.querySelectorAll('.kt-tile')) assert(allowed.includes(a.pathname),a.href);
  }
  out.set('index.html',out.get('index.html').replace('</main>','<a href="/browser_play/pudding-stack/assets/">wrong</a></main>'));
  assert.throws(()=>portal.verify(out),/Unlisted entry/);
});

test('each wrapper has two distinct recommendations after the instructions and keeps lazy play',()=>{
  for (const g of catalog.games.filter(g=>!render.isShort(g))) {
    const {document:d}=page('play/'+g.id+'/index.html').window;
    assert(d.querySelector('[data-game-start]') && d.querySelector('[data-game-frame]:not([src])'),g.id);
    const next=d.querySelector('#next-games');
    assert(d.querySelector('.play-seo-copy').compareDocumentPosition(next) & 4);
    assert.deepEqual([...next.querySelectorAll('.kt-tile')].map(a=>a.pathname.split('/')[2]),g.related);
    assert(!g.related.includes(g.id));
    assert.equal(d.querySelectorAll('.kt-examples img').length,g.examples?.length || 0);
  }
});

test('changing language retains the chosen genre, standalone links carry language only, sound starts off',()=>{
  const {window:w}=page('play/index.html');
  const d=w.document;
  w.history.replaceState(null,'','/play/?lang=ja&utm_content=portal_qa#make');
  w.eval(read('assets/site.js'));
  w.eval(read('assets/portal.js'));
  w.matchMedia=()=>({matches:true,addEventListener(){}});
  w.eval(read('assets/site-header.js'));
  d.querySelector('[data-set-lang=en]').click();
  assert.equal(w.location.hash,'#make');
  assert.equal(d.querySelector('[aria-current=location]').hash,'#make');
  assert.equal(new URL(w.location).searchParams.get('lang'),'en');
  assert.equal(d.querySelector('#short-games .kt-tile').search,'?lang=en');
  assert.equal(new URL(d.querySelector('#make .kt-tile').href).searchParams.get('utm_content'),'portal_qa');
  assert.equal(d.querySelector('[data-portal-sound]').getAttribute('aria-pressed'),'false');
  assert(!w.localStorage.getItem('koyotap-analytics-consent'));
  assert(!d.querySelector('script[src*="googletagmanager"]'));
  w.close();
});

test('menu audio is explicitly enabled, plays once, then stops after mute',()=>{
  const {window:w}=page('play/index.html');
  let notes=0;
  const param={setValueAtTime(){},exponentialRampToValueAtTime(){},linearRampToValueAtTime(){}};
  w.AudioContext=class {
    resume(){return Promise.resolve();}
    createGain(){return {gain:param,connect(){}};}
    createOscillator(){return {frequency:param,connect(node){return node;},start(){notes++;},stop(){}};}
  };
  w.eval(read('assets/portal.js'));
  const toggle=w.document.querySelector('[data-portal-sound]');
  assert(!toggle.hidden);
  toggle.click();
  assert.equal(notes,1);
  toggle.click();
  w.document.querySelector('summary').click();
  assert.equal(notes,1);
  w.close();
});

test('ranking requires complete comparable game-start counts and never exports counts',()=>{
  const sample={metric:'game_start_users',comparable:true,qaExcluded:true,from:'2026-01-01',to:'2026-01-28',
    players:Object.fromEntries(catalog.games.map((g,i)=>[g.id,i+1]))};
  const ranking=portal.rank(sample);
  assert.deepEqual(ranking.ids,catalog.games.slice(-3).reverse().map(g=>g.id));
  assert.deepEqual(Object.keys(ranking),['from','to','ids']);
  assert.match(render.gallery(false,ranking),/Most played/);
  assert.doesNotMatch(render.gallery(false,null),/Most played/);
  for(const change of [{comparable:false},{qaExcluded:false},{players:{}},{metric:'page_view'},{to:'2099-12-31'}]) {
    assert.throws(()=>portal.rank({...sample,...change}));
  }
});
