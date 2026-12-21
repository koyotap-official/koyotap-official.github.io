// Progressive enhancement for the shared site header. The player has its own controls.
(() => {
  'use strict';
  const header = document.querySelector('header[data-header]');
  if (!header) return;
  const toggle = header.querySelector('.kh-toggle');
  const nav = header.querySelector('#site-links');
  const mobile = matchMedia('(max-width:960px)');
  const root = document.documentElement;
  const kind = header.dataset.header;
  const requested = new URL(location.href).searchParams.get('lang');
  const initialLang = requested === 'ja' || requested === 'en' ? requested : root.dataset.lang;
  const selected = nav.querySelector('[aria-current]');
  const original = selected?.dataset.section;
  const originalState = selected?.getAttribute('aria-current');
  const isHome = ['/', '/index.html'].includes(location.pathname);
  const open = () => toggle.getAttribute('aria-expanded') === 'true';

  function close(restore = false) {
    if (!open()) return;
    toggle.setAttribute('aria-expanded', 'false');
    if (restore) toggle.focus({preventScroll:true});
  }

  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    if (open()) return close(true);
    nav.scrollTop = 0;
    toggle.setAttribute('aria-expanded', 'true');
    nav.querySelector('a').focus({preventScroll:true});
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && open()) {
      event.preventDefault();
      close(true);
    }
  });
  document.addEventListener('pointerdown', event => {
    if (!header.contains(event.target)) close();
  });
  document.addEventListener('focusin', event => {
    if (!header.contains(event.target)) close();
  });
  header.addEventListener('click', event => {
    if (event.target.closest('a, .kh-language')) close();
  });
  mobile.addEventListener('change', () => close());
  window.addEventListener('pagehide', () => close());

  function reflectPage() {
    const fragment = location.hash.slice(1);
    const anchor = isHome && ['business','contact'].includes(fragment);
    const active = anchor ? fragment : original;
    for (const item of header.querySelectorAll('[data-section]')) {
      if (item.dataset.section === active) item.setAttribute('aria-current', anchor ? 'location' : originalState);
      else item.removeAttribute('aria-current');
    }
    if (kind === 'policy') {
      const lang = ({ja:'ja',en:'en',english:'en'})[fragment];
      const current = lang === 'ja' || lang === 'en' ? lang : initialLang;
      root.dataset.lang = current;
      for (const a of header.querySelectorAll('[data-policy-lang]')) {
        if (a.dataset.policyLang === current) a.setAttribute('aria-current','true');
        else a.removeAttribute('aria-current');
      }
    }
  }

  function followLanguage(explicit = false) {
    const lang = root.dataset.lang;
    if (lang !== 'ja' && lang !== 'en') return;
    // Same-document jumps should not reload the home page or discard state.
    for (const a of header.querySelectorAll('[data-preserve-utm]')) {
      if (isHome && a.hash) {
        a.href = a.hash;
        continue;
      }
      const url = new URL(a.href);
      if (explicit || url.searchParams.has('lang') || requested !== null || kind !== 'site') {
        url.searchParams.set('lang',lang);
        a.href = url.href;
      }
    }
  }

  if (kind === 'campaign') {
    root.dataset.lang = initialLang;
    header.querySelectorAll('[data-set-lang]').forEach(el =>
      el.setAttribute('aria-pressed', String(el.dataset.setLang === root.dataset.lang)));
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-set-lang]');
    if (!button || !header.contains(button)) return;
    const lang = button.dataset.setLang;
    if (kind === 'campaign') {
      root.dataset.lang = lang;
      header.querySelectorAll('[data-set-lang]').forEach(el =>
        el.setAttribute('aria-pressed',String(el===button)));
    }
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang',lang);
      history.replaceState(history.state,'',url);
    }
    followLanguage(true);
  });
  function refresh() {
    reflectPage();
    followLanguage();
  }
  window.addEventListener('hashchange',refresh);
  window.addEventListener('pageshow',refresh);
  refresh();
})();
