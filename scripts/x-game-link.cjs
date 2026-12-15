'use strict';
const fs = require('node:fs');
const path = require('node:path');
const channels = require('../assets/browser-game-channels.js');
const args = process.argv.slice(2);
try {
  if (args.length < 5 || args.length > 6) throw Error('Expected 5–6 parameters');
  const url = channels.link(...args);
  const file = path.join(__dirname, '..', 'browser_play', args[1], 'index.html');
  if (!fs.readFileSync(file, 'utf8').includes('browser-game-channels.js')) throw Error('Game not integrated');
  console.log(url);
} catch (e) {
  console.error(e.message + '\nUsage: node scripts/x-game-link.cjs niko|toto game lang YYYYMMDD slot [build]');
  process.exitCode = 1;
}
