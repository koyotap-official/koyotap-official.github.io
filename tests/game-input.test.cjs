const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const code = read('assets/game-input.js');

function game(t, route, markup) {
  const {window} = new JSDOM(markup, {url:'https://koyotap.com/'+route+'?qa=1',runScripts:'outside-only'});
  t.after(() => window.close());
  window.eval(code);
  window.eval(code);
  const doc = window.document;
  assert.equal(doc.querySelectorAll('#kt-game-input').length,1);
  function allowed(selector,type,source='touch') {
    const node = doc.querySelector(selector);
    const event = new window.Event(type,{bubbles:true,cancelable:true});
    Object.defineProperty(event,'pointerType',{value:source});
    return node.dispatchEvent(event);
  }
  return {doc,allowed};
}

test('protect a real Jelly Brake round, its hint and a late-mounted canvas',t => {
  const route='browser_play/toto-jelly-brake/';
  const html=read(route+'index.html');
  assert.match(html,/src="\/assets\/game-input\.js\?/);
  const {doc,allowed}=game(t,route,html);
  doc.getElementById('stage').append(doc.createElement('canvas'));
  const css=doc.getElementById('kt-game-input').textContent;
  assert.match(css,/-webkit-touch-callout:\s*none/);
  assert.match(css,/-webkit-user-select:\s*none/);
  assert.doesNotMatch(css,/touch-action|pointer-events/);
  for(const selector of ['#hint','#title','#board','#stage','canvas','#again']){
    for(const type of ['selectstart','contextmenu']) assert.equal(allowed(selector,type),false,selector+' '+type);
  }
  assert.equal(allowed('canvas','dragstart'),false);
  const seen=[];
  for(const type of ['pointerdown','touchstart','touchmove','pointermove','pointerup','touchend','pointercancel','click','keydown']){
    doc.getElementById('board').addEventListener(type,ev=>seen.push(ev.type));
    assert(allowed('canvas',type));
    assert.equal(seen.at(-1),type);
  }
});

test('leave native actions, editable text, links and privacy settings available',t=>{
  const {doc,allowed}=game(t,'browser_play/example/','<aside>outside</aside>');
  doc.body.insertAdjacentHTML('beforeend',`<main><input><textarea></textarea><select><option></option></select>
    <div contenteditable><b></b></div><a href="/"><img></a><span data-kt-selectable></span>
    <div class="kt-game-measurement"><p></p></div><dialog id="kt-pg-options"></dialog>
    <img draggable="true"><img id="sprite"><section id="kt-pg-footer"></section></main>`);
  for(const selector of ['aside','input','textarea','select','option','b','a img','span','p','dialog','[draggable]','#kt-pg-footer']){
    for(const type of ['selectstart','contextmenu','dragstart']) assert(allowed(selector,type),selector+' '+type);
  }
  assert.equal(allowed('#sprite','dragstart'),false);
  assert.equal(allowed('#sprite','contextmenu','mouse'),true);
  assert(allowed('main','dragstart'));
});

test('protect independent single-file games and embedded gameplay',t=>{
  const standalone=game(t,'browser_play/yukidaruma.html','<canvas id="cv"></canvas><div class="hud"><span></span></div>');
  assert.equal(standalone.allowed('#cv','contextmenu'),false);
  assert.equal(standalone.allowed('span','selectstart'),false);
  for(const route of ['play/block-crush/game/','browser_play/bento-box/game/index.html']){
    const frame=game(t,route,'<div id="app"><canvas></canvas><input></div>');
    assert.equal(frame.allowed('canvas','selectstart'),false);
    assert.equal(frame.allowed('input','selectstart'),true);
  }
});
