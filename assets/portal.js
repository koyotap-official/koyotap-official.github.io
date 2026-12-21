// Optional menu feedback, off on every page load. No tracking or stored preference.
(() => {
  const toggle = document.querySelector('[data-portal-sound]');
  const Audio = window.AudioContext || window.webkitAudioContext;
  let audio;
  if (toggle && Audio) toggle.hidden = false;
  function chime() {
    if (!audio || toggle.getAttribute('aria-pressed') !== 'true') return;
    const tone = audio.createOscillator();
    const gain = audio.createGain();
    const now = audio.currentTime;
    tone.frequency.setValueAtTime(570, now);
    tone.frequency.exponentialRampToValueAtTime(830, now + .065);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(.042, now + .01);
    gain.gain.exponentialRampToValueAtTime(.0001, now + .115);
    tone.connect(gain).connect(audio.destination);
    tone.start(now);
    tone.stop(now + .12);
  }
  document.addEventListener('click', event => {
    if (event.target.closest('[data-set-lang]')) {
      const url = new URL(location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', event.target.closest('[data-set-lang]').dataset.setLang);
        history.replaceState(history.state, '', url);
      }
    }
    if (event.target.closest('[data-portal-sound]')) {
      const enabled = toggle.getAttribute('aria-pressed') !== 'true';
      try {
        audio ??= new Audio();
        if (enabled) audio.resume().catch(() => toggle.setAttribute('aria-pressed','false'));
        toggle.setAttribute('aria-pressed', String(enabled));
      } catch { toggle.hidden = true; }
      chime();
    } else if (event.target.closest('.kt-portal a, .kt-portal summary')) chime();
  });
  function reflectHash() {
    document.querySelectorAll('.kt-nav a[href^="#"]').forEach(a => {
      if (a.hash === location.hash) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }
  addEventListener('hashchange', reflectHash);
  reflectHash();
})();
