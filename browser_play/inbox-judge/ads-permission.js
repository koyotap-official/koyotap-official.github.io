(() => {
  'use strict';
  const game = 'inbox-judge';
  const traffic = window.KoyoTapChannels?.read(location.href, game, document.referrer);
  if (!window.KoyoTapGameInventory?.enabled || !traffic || traffic.qa ||
      window.top !== window || location.origin !== 'https://koyotap.com' ||
      ![`/browser_play/${game}/`, `/browser_play/${game}/index.html`].includes(location.pathname)) return;

  const listeners = new Set();
  let allowed = false;
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-labelledby', 'inbox-ad-title');
  dialog.style.cssText = 'width:min(360px,calc(100% - 24px));font:14px/1.5 system-ui';
  dialog.innerHTML = `<h2 id="inbox-ad-title">広告設定</h2>
    <p>18歳以上で同意した場合、再挑戦の前に広告が表示されることがあります。Playgamaと広告パートナーは、配信と計測にIPアドレス、端末情報、Cookieなどを使用する場合があります。この設定はこのページを閉じるまで有効です。</p>
    <p><a href="https://playgama.com/privacy-policy" target="_blank" rel="noopener noreferrer">Playgamaのプライバシーポリシー</a></p>
    <button type="button" data-allow>18歳以上で広告に同意する</button>
    <button type="button" data-deny autofocus></button>`;
  const deny = dialog.querySelector('[data-deny]');
  function setChoice(value) {
    allowed = value;
    dialog.close();
    for (const listener of listeners) listener();
  }
  dialog.querySelector('[data-allow]').addEventListener('click', event => {
    if (event.isTrusted) setChoice(true);
  });
  deny.addEventListener('click', () => setChoice(false));
  document.body.append(dialog);

  window.KoyoTapAdPermission = Object.freeze({
    isAdult: () => allowed,
    allows: provider => provider === 'playgama' && allowed,
    subscribe(listener) {
      listeners.add(listener);
    },
    mountSettings(result) {
      const settings = document.createElement('div');
      settings.className = 'sub';
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = '広告設定';
      button.addEventListener('click', () => {
        deny.textContent = allowed ? '同意を撤回する' : '広告なしで遊ぶ';
        dialog.showModal();
      });
      settings.append(button);
      result.append(settings);
    }
  });
})();
