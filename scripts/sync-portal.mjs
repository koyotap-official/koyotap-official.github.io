import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {categories, games, homePicks, picks, updates} from './portal-catalog.mjs';
import {extra, gallery, history, isShort, origin, route, updateSchema} from './portal-render.mjs';
import {sitePages, syncHeader} from './site-header.mjs';

const root = path.resolve(import.meta.dirname,'..');
const read = file => fs.readFileSync(path.join(root,file),'utf8').replaceAll('\r\n','\n');
const fileFor = p => p.slice(1)+(p.endsWith('/') ? 'index.html' : '');
const today = () => new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Tokyo'});
const date = d => /^\d{4}-\d\d-\d\d$/.test(d) && !isNaN(Date.parse(d)) && new Date(d).toISOString().slice(0,10)===d && d<=today();
const ids = new Set(games.map(g=>g.id));
const publicPaths = new Set(games.map(route));
const checkIds = arr => {
  assert.equal(new Set(arr).size,arr.length,'Duplicate public choices');
  for(const id of arr) assert(ids.has(id),'Not listed: '+id);
};

export function validate() {
  checkIds(games.map(g=>g.id));
  checkIds(homePicks);
  checkIds(picks);
  const seen = new Set();
  for(const g of games) {
    assert(/^[a-z0-9-]+$/.test(g.id) && Object.hasOwn(categories,g.group) && date(g.added),g.id);
    if (g.cover) {
      assert(/^[a-z0-9-]+\.(webp|png|jpg)$/.test(g.cover) && fs.existsSync(path.join(root,'assets/catalog',g.cover)));
    } else {
      assert(Number.isInteger(g.tile) && g.tile >= 0 && g.tile < 12 && !seen.has(g.tile),'Duplicate or missing illustration: '+g.id);
      seen.add(g.tile);
    }
    if(!isShort(g)) {
      checkIds([g.id,...g.related]);
      assert(g.related.length===2,'Two recommendations required for '+g.id);
    }
    for (const pair of [g.title,g.hook,g.tip,...(isShort(g)?[]:[g.challenge,g.note])]) {
      assert(pair.length===2 && pair.every(v=>typeof v==='string' && v.trim()),'Missing translation: '+g.id);
    }
    const html = read(fileFor(route(g)));
    assert(html.includes(origin+route(g)) && !/<meta[^>]*name=["']robots["'][^>]*noindex/i.test(html),'Check canonical and robots for '+g.id);
  }
  for(const [i,u] of updates.entries()) {
    if (u.id !== 'short-games') checkIds([u.id]);
    assert(date(u.date) && (!i || updates[i-1].date >= u.date),'Check update dates');
  }
}

// Only dates and ordered slugs leave the private export. No per-user logs or counts are published.
export function rank(input) {
  const {from,to,metric,comparable,qaExcluded,players}=input;
  assert(metric==='game_start_users' && comparable===true && qaExcluded===true, 'Unverified population');
  assert(date(from) && date(to) && from<=to && to<today(),'Use completed dates');
  assert.deepEqual(new Set(Object.keys(players)),ids,'Every listed title must have a measurement');
  const keys=[...ids];
  for(const k of keys) assert(Number.isSafeInteger(players[k]) && players[k]>=0,'Invalid player count');
  keys.sort((a,b)=>players[b]-players[a]);
  assert(players[keys[2]]>0,'Fewer than three measured titles');
  return {from,to,ids:keys.slice(0,3)};
}

function replaceBlock(html,key,contents) {
  const start='<!-- portal:'+key+' -->', end='<!-- /portal:'+key+' -->';
  const i=html.indexOf(start), j=html.indexOf(end);
  assert(i>=0 && j>i && i===html.lastIndexOf(start) && j===html.lastIndexOf(end),'Missing or duplicate region: '+key);
  return html.slice(0,i+start.length)+'\n'+contents.trim().replace(/[ \t]+$/gm,'')+'\n'+html.slice(j);
}

export function generate(ranking,stamp) {
  validate();
  if(ranking) {
    checkIds(ranking.ids);
    assert(ranking.ids.length===3 && date(ranking.from) && date(ranking.to) && ranking.from<=ranking.to && ranking.to<today());
  }
  const output = new Map();
  for (const home of [true,false]) {
    const key=home?'index.html':'play/index.html';
    output.set(key,updateSchema(replaceBlock(read(key),'gallery',gallery(home,ranking)),home));
  }
  output.set('news/index.html',replaceBlock(read('news/index.html'),'updates',history()));
  for (const g of games.filter(g=>!isShort(g))) {
    const key=fileFor(route(g));
    let html=read(key);
    if(!html.includes('<!-- portal:tips -->')) {
      assert(html.includes('class="play-footer-note"'),'Add portal markers to '+key);
      html=html.replace('<p class="play-footer-note"', '<!-- portal:tips --><!-- /portal:tips -->\n<p class="play-footer-note"')
        .replace('</head>','<link rel="stylesheet" href="/assets/portal.css?v=1">\n</head>');
    }
    output.set(key,replaceBlock(html,'tips',extra(g)));
  }

  // Preserve company, news, and other non-game entries and their crawl hints.
  const xml=read('sitemap.xml');
  const previous = new Map();
  let rest=xml.replace(/ *<url>[\s\S]*?<\/url>\n?/g,raw=>{
    const url=new URL(raw.match(/<loc>([^<]+)<\/loc>/)[1]);
    assert(url.origin===origin && !previous.has(url.pathname),'Invalid or duplicate URL: '+url.href);
    const p=url.pathname;
    const last=raw.match(/<lastmod>(.*?)<\/lastmod>/)?.[1];
    previous.set(p,last);
    if (/^\/(browser_play|play)\//.test(p) && p!=='/play/') return '';
    if (p==='/glowline-pipes-privacy-policy.html') return '';
    if (stamp && output.has(fileFor(p)) && output.get(fileFor(p))!==read(fileFor(p))) {
      return raw.replace(/<lastmod>.*?<\/lastmod>/,'<lastmod>'+stamp+'</lastmod>');
    }
    return raw;
  });
  const entries=games.map(g=>{
    const p=route(g), key=fileFor(p);
    const changed=output.has(key) && output.get(key)!==read(key);
    const d=stamp && changed ? stamp : previous.get(p) || g.added;
    return `  <url><loc>${origin}${p}</loc><lastmod>${d}</lastmod></url>`;
  });
  output.set('sitemap.xml',rest.replace('</urlset>',entries.join('\n')+'\n</urlset>'));
  // Shared navigation edits by themselves don't change article or game content dates.
  const wrappers = games.filter(g=>!isShort(g)).map(g=>fileFor(route(g)));
  for (const key of sitePages(root,wrappers)) {
    output.set(key,syncHeader(key,output.get(key) ?? read(key)));
  }
  return output;
}

export function verify(output) {
  const get = key=>output.get(key) ?? read(key);
  const pages = [...get('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
  assert.equal(new Set(pages).size,pages.length);
  for(const p of pages) {
    const html=get(fileFor(p));
    assert(html.includes(`rel="canonical" href="${origin}${p}"`),'Check canonical: '+p);
    assert(!/<meta[^>]*name=["']robots["'][^>]*noindex/i.test(html),'Sitemap includes noindex: '+p);
    for(const m of html.matchAll(/<(?:a|img|script|link)\b[^>]*?\s(?:href|src)=["']([^"']+)["']/gi)) {
      const url=new URL(m[1].replaceAll('&amp;','&'),origin+p);
      if(url.origin!==origin) continue;
      const target=url.pathname.replace(/index\.html$/,'');
      const file=fileFor(target);
      if(/^<a\b/i.test(m[0]) && target.startsWith('/browser_play/')) {
        assert(publicPaths.has(target),'Unlisted entry linked from '+p+' to '+target);
      }
      assert(output.has(file) || fs.existsSync(path.join(root,file)),p+' points to missing '+target);
      if(url.hash && file.endsWith('.html')) {
        assert(get(file).includes('id="'+decodeURIComponent(url.hash.slice(1))+'"'),'Missing anchor '+url.href);
      }
    }
    for(const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      JSON.parse(match[1]);
    }
  }
  for (const name of ['covers-v1.webp','hero-v1.webp']) assert(fs.existsSync(path.join(root,'assets/catalog',name)));
  return pages.length;
}

if(process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const options=process.argv.slice(2);
  const check=options.includes('--check');
  const file='scripts/portal-ranking.json';
  let ranking=JSON.parse(read(file));
  const input=options.find(v=>v.startsWith('--rank='));
  const stamp=options.find(v=>v.startsWith('--date='))?.slice(7);
  if(stamp) assert(date(stamp));
  assert(options.every(x=>['--check','--picks',input,'--date='+stamp].includes(x)), 'Unknown option');
  if(input) {
    const data=fs.realpathSync(input.slice(7));
    assert(path.relative(root,data).startsWith('..'),'Keep analytics exports outside the site');
    ranking=rank(JSON.parse(fs.readFileSync(data,'utf8')));
  }
  if(options.includes('--picks')) ranking=null;
  const out=generate(ranking,stamp || today());
  out.set(file,JSON.stringify(ranking,null,2)+'\n');
  const count=verify(out);
  const diff=[...out].filter(([k,v])=>read(k)!==v);
  if(check && diff.length) throw Error('Run sync-portal.mjs: '+diff.map(([k])=>k).join(', '));
  for (const [key,value] of diff) fs.writeFileSync(path.join(root,key),value);
  console.log(`${count} sitemap pages, ${ids.size} games, ${diff.length} files updated`);
}
