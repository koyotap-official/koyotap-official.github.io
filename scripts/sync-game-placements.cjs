// Run after building an own-site release. Existing shared shells load placements automatically.
'use strict';
const { readFileSync, writeFileSync, readdirSync, existsSync } = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const tag = '<script defer src="/assets/game-placements.js?v=20261216-1"></script>';
const inputTag = '<script defer src="/assets/game-input.js?v=20261222-1"></script>';
const check = process.argv.includes('--check');
let games = 0, missing = 0;
if (!existsSync(path.join(root,'assets/game-screen.css'))) throw Error('Missing shared game screen styles');
if (!existsSync(path.join(root,'assets/game-input.js'))) throw Error('Missing shared game input script');
function syncInput(file) {
  const html = readFileSync(file,'utf8');
  const count = (html.match(/<script\b[^>]*\bsrc=["'][^"']*\/assets\/game-input\.js[?"']/gi) || []).length;
  if (count > 1) throw Error('Duplicate game input helper in ' + file);
  if (count === 1) return;
  // H5 game entries are hash-pinned. Their existing module loads the helper.
  if (html.includes('/assets/h5-game-loader.js?')) {
    if (!readFileSync(path.join(root,'assets/h5-game-loader.js'),'utf8').includes('./game-input.js?'))
      throw Error('Missing game input helper in H5 loader');
    return;
  }
  if (check) { console.error('Missing game input helper in ' + file); missing++; return; }
  if (!/<\/head>/i.test(html)) throw Error('Install the game input script manually in ' + file);
  const newline = html.includes('\r\n') ? '\r\n' : '\n';
  writeFileSync(file,html.replace(/([ \t]*)<\/head>/i,'$1'+inputTag+newline+'$&'));
  console.log('Installed input helper: '+path.relative(root,file));
}
for (const shared of ['browser-game-measurement.js','play.js']) {
  if (!readFileSync(path.join(root, 'assets', shared),'utf8').includes('/assets/game-placements.js?')) throw Error('Missing shared loader in ' + shared);
}
for (const folder of ['browser_play','play']) {
  for (const item of readdirSync(path.join(root,folder),{withFileTypes:true})) {
    const filename = item.name;
    const single = folder === 'browser_play' && item.isFile() && /^[a-z0-9-]+\.html$/.test(filename) && !/^(index|video|preview|qa|test|privacy-policy)\.html$/.test(filename);
    if (!single && (!item.isDirectory() || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(filename))) continue;
    const file = path.join(root,folder,filename,single?'':'index.html');
    if (!existsSync(file)) continue;
    let html = readFileSync(file,'utf8');
    if (folder === 'play' && !html.includes('data-game-frame-wrap')) continue;
    games++;
    if (html.includes('niko-playgama-1215.js')) throw Error('Remove legacy pilot in ' + file);
    const gameFile = html.includes('data-game-frame-wrap') ? path.join(path.dirname(file),'game','index.html') : file;
    syncInput(gameFile);
    if (gameFile === file && !check) html = readFileSync(file,'utf8');
    const scripts = Array.from(html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi),m=>m[1].split('?')[0]);
    const direct = scripts.filter(s=>s.endsWith('/assets/game-placements.js')).length;
    const shared = !single && scripts.some(s=>/\/assets\/(?:browser-game-measurement|play)\.js$/.test(s));
    if (direct>1) throw Error('Duplicate loader in ' + file);
    if (direct || shared) continue;
    if (check) { console.error('Missing Playgama in ' + file); missing++; continue; }
    if (!/<\/head>/i.test(html)) throw Error('Install the shared loader manually in ' + file);
    const newline = html.includes('\r\n')?'\r\n':'\n';
    writeFileSync(file,html.replace(/<\/head>/i,tag+newline+'$&'));
    console.log('Installed: '+path.relative(root,file));
  }
}
if (missing) process.exitCode = 1;
console.log(games+' releases checked, '+missing+' missing.');
