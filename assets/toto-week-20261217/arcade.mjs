import * as THREE from './vendor/three.module.js';
import { games as motion } from './games-motion.mjs';
import { games as odd } from './games-odd.mjs';

const strings = {
  ja: { catalog: '指先ミニゲーム', language: '言語', sound: '効果音', start: 'はじめる', again: 'もう一回', save: '画像を保存', all: 'ゲーム一覧', result: 'リザルト', error: 'このブラウザでは3D画面を表示できません。' },
  en: { catalog: 'Toto Arcade', language: 'Language', sound: 'Sound effects', start: 'Start', again: 'Play again', save: 'Save image', all: 'All games', result: 'Result', error: 'This browser could not start the 3D game.' },
  ko: { catalog: '토토 미니게임', language: '언어', sound: '효과음', start: '시작', again: '다시 하기', save: '이미지 저장', all: '게임 목록', result: '결과', error: '이 브라우저에서는 3D 게임을 실행할 수 없어요.' },
};

const query = new URLSearchParams(location.search);
const current = [...motion, ...odd].find(game => game.id === document.body.dataset.totoGame);
const lang = Object.hasOwn(strings, query.get('lang')) ? query.get('lang') : 'ja';
const text = strings[lang];
const get = id => document.getElementById(id);
const localDemo = query.get('demo') === '1' && ['localhost', '127.0.0.1'].includes(location.hostname);
const captureAt = localDemo && query.has('frame') ? Number(query.get('frame')) : null;

document.documentElement.lang = lang;
get('language').value = lang;
get('language').setAttribute('aria-label', text.language);
get('language').addEventListener('change', event => {
  query.set('lang', event.target.value);
  location.search = query.toString();
});
get('sound').setAttribute('aria-label', text.sound);
get('start').textContent = text.start;
get('again').textContent = text.again;
get('save').textContent = text.save;
get('result-label').textContent = text.result;

showGame(current);

function showGame(game) {
  const board = get('board');
  const stage = get('stage');
  const shell = board.closest('main');
  const input = { x: .5, y: .5, held: false, pressed: false, released: false };
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(39, 4 / 3, .1, 100);
  camera.position.set(0, 5, 9);
  camera.lookAt(0, 0, 0);

  document.title = `${game.title[lang]} | TOTO`;
  get('title').textContent = game.title[lang];
  get('hint').textContent = game.hint[lang];
  get('game').hidden = false;
  board.dataset.phase = 'ready';

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  } catch {
    get('start').disabled = true;
    get('render-error').textContent = text.error;
    get('render-error').hidden = false;
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0xd7e6ed);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  stage.append(renderer.domElement);

  const keyLight = new THREE.DirectionalLight(0xffefd6, 2.4);
  keyLight.position.set(-4, 8, 5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.normalBias = .035;
  Object.assign(keyLight.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, far: 24 });
  scene.add(keyLight, new THREE.HemisphereLight(0xe7f4ff, 0xb1917a, 2.25));

  let audio;
  let sound = false;
  let phase = 'ready';
  let pointerId = null;
  let elapsed = 0;
  let lastFrame = 0;
  let feedbackClock;
  const arrows = new Set();
  const simulation = game.create({ THREE, scene, camera, fx });
  simulation.reset();

  function fx(kind) {
    if (kind !== 'tap') {
      clearTimeout(feedbackClock);
      board.dataset.feedback = kind;
      feedbackClock = setTimeout(() => delete board.dataset.feedback, 310);
    }
    if (!sound || !audio) return;
    const oscillator = audio.createOscillator();
    const volume = audio.createGain();
    const note = { tap: 330, good: 580, bad: 135 }[kind] ?? 300;
    oscillator.type = kind === 'bad' ? 'triangle' : 'sine';
    oscillator.frequency.setValueAtTime(note, audio.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(note * (kind === 'good' ? 1.5 : .8), audio.currentTime + .105);
    volume.gain.setValueAtTime(.065, audio.currentTime);
    volume.gain.exponentialRampToValueAtTime(.001, audio.currentTime + .13);
    oscillator.connect(volume).connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime + .14);
  }

  get('sound').addEventListener('click', async () => {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    audio ??= new Audio();
    sound = !sound;
    get('sound').setAttribute('aria-pressed', String(sound));
    if (sound && audio.state === 'suspended') await audio.resume();
    if (sound) fx('tap');
  });

  function resize() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    renderer.render(scene, camera);
  }
  new ResizeObserver(resize).observe(stage);
  resize();

  function start() {
    simulation.reset();
    arrows.clear();
    Object.assign(input, { x: .5, y: .5, held: false, pressed: false, released: false });
    pointerId = null;
    elapsed = 0;
    lastFrame = 0;
    get('start').hidden = true;
    get('score').textContent = '';
    get('result').hidden = true;
    board.dataset.phase = phase = 'playing';
    shell.dataset.phase = 'play';
    board.focus({ preventScroll: true });
  }

  function finish(score) {
    board.dataset.phase = phase = 'result';
    shell.dataset.phase = 'result';
    get('score').textContent = `${Math.max(0, Math.min(100, Math.round(score)))} / 100`;
    get('result').hidden = false;
    get('again').focus({ preventScroll: true });
  }

  function updatePointer(event) {
    const rect = stage.getBoundingClientRect();
    input.x = THREE.MathUtils.clamp((event.clientX - rect.left) / rect.width, 0, 1);
    input.y = THREE.MathUtils.clamp((event.clientY - rect.top) / rect.height, 0, 1);
  }
  board.addEventListener('pointerdown', event => {
    if (phase !== 'playing' || pointerId !== null) return;
    event.preventDefault();
    pointerId = event.pointerId;
    updatePointer(event);
    input.pressed = input.held = true;
    board.setPointerCapture(pointerId);
  });
  board.addEventListener('pointermove', event => {
    if (phase === 'playing' && pointerId === event.pointerId) updatePointer(event);
  });
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    board.addEventListener(name, event => {
      if (pointerId !== event.pointerId) return;
      pointerId = null;
      input.held = false;
      input.released = true;
    });
  }
  board.addEventListener('keydown', event => {
    if (phase !== 'playing') return;
    if (event.code.startsWith('Arrow')) {
      event.preventDefault();
      arrows.add(event.code);
    } else if (event.code === 'Space' && !event.repeat) {
      event.preventDefault();
      input.pressed = input.held = true;
    }
  });
  board.addEventListener('keyup', event => {
    if (arrows.delete(event.code)) event.preventDefault();
    if (event.code === 'Space' && phase === 'playing') {
      event.preventDefault();
      input.held = false;
      input.released = true;
    }
  });
  board.addEventListener('blur', () => {
    arrows.clear();
    if (input.held && pointerId === null) {
      input.held = false;
      input.released = true;
    }
  });
  get('start').addEventListener('click', start);
  get('again').addEventListener('click', start);
  get('save').addEventListener('click', () => {
    renderer.setPixelRatio(1);
    renderer.setSize(960, 720, false);
    renderer.render(scene, camera);
    renderer.domElement.toBlob(blob => {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      resize();
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.download = `toto-${game.id}.png`;
      link.href = url;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    }, 'image/png');
  });

  if (localDemo && simulation.demo) start();
  renderer.setAnimationLoop(now => {
    if (phase === 'playing') {
      const dt = lastFrame ? Math.min(.065, (now - lastFrame) / 1000) : 1 / 60;
      lastFrame = now;
      elapsed += dt;
      const dx = Number(arrows.has('ArrowRight')) - Number(arrows.has('ArrowLeft'));
      const dy = Number(arrows.has('ArrowDown')) - Number(arrows.has('ArrowUp'));
      input.x = THREE.MathUtils.clamp(input.x + dx * dt * .82, 0, 1);
      input.y = THREE.MathUtils.clamp(input.y + dy * dt * .82, 0, 1);
      const control = localDemo && simulation.demo ? simulation.demo(elapsed) : input;
      const result = simulation.tick(dt, control);
      input.pressed = input.released = false;
      if (result && Number.isFinite(result.score)) finish(result.score);
      else if (captureAt > 0 && elapsed >= captureAt) {
        board.dataset.phase = phase = 'capture';
        get('result-label').parentElement.hidden = true;
        get('again').hidden = true;
        get('result').hidden = false;
      }
    }
    renderer.render(scene, camera);
  });
}
