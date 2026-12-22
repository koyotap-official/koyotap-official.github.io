// Load inside the game document, never on a catalog page or a frame's host.
(() => {
  'use strict';
  if (document.getElementById('kt-game-input')) return;

  // Include adjacent instructions: WebKit can select text around a canvas even
  // when the canvas already has touch-action:none and pointer capture.
  const surface = /\/game\/(?:index\.html)?$/.test(location.pathname)
    ? 'body'
    : 'body > main, main#game, main#app, [data-kt-stage], body > canvas, body > .hud, body > #finger, body > #title';
  const native = 'input, textarea, select, option, [contenteditable]:not([contenteditable="false"]), a[href], [draggable="true"], [data-kt-selectable], .kt-game-measurement, #kt-pg-options, #kt-pg-settings, #kt-pg-footer';
  const style = document.createElement('style');
  style.id = 'kt-game-input';
  style.textContent = `
    :where(${surface}), :where(${surface}) * {
      -webkit-user-select: none;
      user-select: none;
      -webkit-touch-callout: none;
    }
    :where(${surface}) :where(img, canvas) { -webkit-user-drag: none; }
    :where(${surface}) :where(${native}), :where(${surface}) :where(${native}) * {
      -webkit-user-select: text;
      user-select: text;
      -webkit-touch-callout: default;
      -webkit-user-drag: auto;
    }
  `;
  document.head.appendChild(style);

  function guard(event) {
    const node = event.target.nodeType === 1 ? event.target : event.target.parentElement;
    if (!node?.closest(surface) || node.closest(native)) return;
    if (event.type === 'dragstart' && !node.matches('img, canvas')) return;
    if (event.type === 'contextmenu' && event.pointerType === 'mouse' && !navigator.maxTouchPoints) return;
    event.preventDefault();
  }
  // Do not cancel touch/pointer events. Games must still get press, drag,
  // release, cancellation and click, including when a round replaces the DOM.
  for (const type of ['selectstart', 'contextmenu', 'dragstart']) {
    document.addEventListener(type, guard, true);
  }
})();
