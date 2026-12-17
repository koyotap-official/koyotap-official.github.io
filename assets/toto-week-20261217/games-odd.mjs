const tau = 2 * Math.PI;
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

function stage(THREE, scene, camera, background) {
  scene.background = new THREE.Color(background);
  camera.position.set(0, 10.5, 8.2);
  camera.lookAt(0, 0, 0);
  camera.fov = 39;
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  const ray = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const position = new THREE.Vector3();

  return {
    position(input) {
      ray.setFromCamera({ x: input.x * 2 - 1, y: 1 - input.y * 2 }, camera);
      return ray.ray.intersectPlane(plane, position) ?? position.set(0, 0, 0);
    },
    inputAt(x, z, held, pressed = false) {
      const ndc = position.set(x, 0, z).project(camera);
      return {
        x: clamp((ndc.x + 1) / 2, 0.015, 0.985),
        y: clamp((1 - ndc.y) / 2, 0.015, 0.985),
        held, pressed, released: false,
      };
    },
  };
}

function mesh(THREE, parent, geometry, color, x = 0, y = 0, z = 0, options = {}) {
  const material = new THREE.MeshStandardMaterial({ color, ...options });
  const item = new THREE.Mesh(geometry, material);
  item.position.set(x, y, z);
  item.castShadow = true;
  item.receiveShadow = true;
  parent.add(item);
  return item;
}

function disk(THREE, parent, radius, height, color, x, y, z, options) {
  return mesh(THREE, parent, new THREE.CylinderGeometry(radius, radius, height, 64), color, x, y, z, options);
}

function loop(THREE, parent, radius, width, color, x, y, z, options) {
  const item = mesh(THREE, parent, new THREE.TorusGeometry(radius, width, 12, 80), color, x, y, z, options);
  item.rotation.x = -Math.PI / 2;
  return item;
}

function curve(THREE, parent, points, width, color, options) {
  const path = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  return mesh(THREE, parent, new THREE.TubeGeometry(path, 30, width, 8, false), color, 0, 0, 0, options);
}

function createDrain({ THREE, scene, camera, fx }) {
  const controls = stage(THREE, scene, camera, '#dbeef4');
  const bowl = new THREE.Group();
  const water = new THREE.Group();
  const toy = new THREE.Group();
  scene.add(bowl, water, toy);

  const tiles = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.705, 0.07, 0.705),
    new THREE.MeshStandardMaterial({ color: '#ffffff' }),
    99,
  );
  const tileMatrix = new THREE.Matrix4();
  const tileColor = new THREE.Color();
  let tileIndex = 0;
  scene.add(tiles);
  for (let row = -5; row <= 5; row++) {
    for (let column = -4; column <= 4; column++) {
      tiles.setMatrixAt(tileIndex, tileMatrix.makeTranslation(column * 0.73, -0.65, row * 0.73));
      tiles.setColorAt(tileIndex, tileColor.set((row + column) % 2 ? '#dcebf1' : '#c3dfe7'));
      tileIndex++;
    }
  }
  tiles.receiveShadow = true;
  disk(THREE, bowl, 2.28, 0.58, '#9cbece', 0, -0.33, 0);
  disk(THREE, bowl, 2.37, 0.21, '#f5fcff', 0, -0.06, 0);
  loop(THREE, bowl, 2.22, 0.19, '#f8fdff', 0, 0.12, 0, { roughness: 0.22 });
  loop(THREE, bowl, 2.05, 0.046, '#93c8df', 0, 0.15, 0);

  const rings = ['#78dce8', '#4fcedf', '#25b9d5', '#159dbf', '#117d9f', '#14577f'];
  for (const [index, color] of rings.entries()) {
    disk(THREE, water, 2.03 - index * 0.29, 0.028, color, 0, 0.03 + index * 0.006, 0, { roughness: 0.3 });
  }
  disk(THREE, water, 0.34, 0.031, '#0b3e63', 0, 0.087, 0);
  for (let index = 0; index < 5; index++) {
    const start = index * tau / 5;
    const lines = Array.from({ length: 19 }, (_, point) => {
      const radius = 0.39 + point * 0.083;
      const angle = start + point * 0.16;
      return [Math.cos(angle) * radius, 0.12, Math.sin(angle) * radius];
    });
    curve(THREE, water, lines, 0.025, index % 2 ? '#8cf0ec' : '#e0fffb', { emissive: '#2e869a' });
  }

  const body = new THREE.SphereGeometry(1, 26, 16);
  const lower = mesh(THREE, toy, body, '#a9613a', 0, 0.20, 0);
  lower.scale.set(0.37, 0.21, 0.33);
  const middle = mesh(THREE, toy, body, '#c87c46', 0, 0.42, -0.015);
  middle.scale.set(0.30, 0.19, 0.265);
  const top = mesh(THREE, toy, body, '#d78b54', -0.04, 0.57, -0.015);
  top.scale.set(0.20, 0.14, 0.18);
  curve(THREE, toy, [[-0.10, 0.61, -0.02], [-0.06, 0.69, -0.03], [0.05, 0.75, -0.02]],
    0.066, '#d78b54');
  for (const eachX of [-0.11, 0.11]) {
    const eye = mesh(THREE, toy, body, '#fff9e9', eachX, 0.40, 0.225);
    eye.scale.set(0.073, 0.082, 0.046);
    const pupil = mesh(THREE, toy, body, '#382724', eachX, 0.41, 0.259);
    pupil.scale.set(0.037, 0.052, 0.031);
    const shine = mesh(THREE, toy, body, '#fff6d1', eachX - 0.01, 0.427, 0.282);
    shine.scale.setScalar(0.013);
  }
  curve(THREE, toy, [[-0.047, 0.316, 0.28], [0, 0.303, 0.29], [0.047, 0.32, 0.28]], 0.012, '#593725');

  const splash = loop(THREE, scene, 1, 0.036, '#eaffee', 0, 0.13, 0, { transparent: true });
  const position = new THREE.Vector2();
  const velocity = new THREE.Vector2();
  const effort = new THREE.Vector2();
  let elapsed = 0;
  let cooldown = 0;
  let splashAge = 0;
  let demoBeat = -1;

  function draw() {
    const hop = Math.sin(Math.PI * Math.max(0, 1 - cooldown / 0.47)) * 0.40;
    const tilt = velocity.length() * 0.055;
    toy.position.set(position.x, 0.13 + hop + Math.sin(elapsed * 8) * 0.025, position.y);
    toy.rotation.y = Math.sin(elapsed * 2.1) * 0.13;
    toy.rotation.z = Math.sin(elapsed * 7) * tilt;
    toy.scale.setScalar(clamp(position.length() / 0.60, 0.30, 1));
    splash.visible = splashAge > 0;
    splash.scale.setScalar(0.31 + 1.05 * (1 - splashAge / 0.44));
    splash.material.opacity = clamp(splashAge / 0.44, 0, 1) * 0.75;
  }

  function reset() {
    elapsed = cooldown = splashAge = 0;
    demoBeat = -1;
    position.set(0.96, 0.87);
    velocity.set(0, 0);
    water.rotation.y = 0;
    draw();
  }

  function tick(dt, input) {
    elapsed += dt;
    cooldown = Math.max(0, cooldown - dt);
    splashAge = Math.max(0, splashAge - dt);
    const radius = Math.max(0.10, position.length());
    const strength = 1.03 + elapsed * 0.05;
    velocity.x += (-position.x * strength - position.y * 1.0) * dt / radius;
    velocity.y += (-position.y * strength + position.x * 1.0) * dt / radius;
    if (input.held || input.pressed) {
      const target = controls.position(input);
      effort.set(target.x - position.x, target.z - position.y);
      const distance = effort.length();
      if (distance > 0.16) {
        effort.multiplyScalar(1 / distance);
        const boost = input.pressed && cooldown === 0;
        velocity.addScaledVector(effort, (boost ? 3.2 : 1.25 * dt));
        if (boost) {
          cooldown = 0.47;
          splashAge = 0.44;
          splash.position.set(position.x, 0.135, position.y);
          fx('tap');
        }
      }
    }
    velocity.multiplyScalar(Math.exp(-1.60 * dt)).clampLength(0, 3.5);
    position.addScaledVector(velocity, dt);
    if (position.length() > 1.93) {
      position.setLength(1.93);
      velocity.multiplyScalar(0.34);
    }
    water.rotation.y = -elapsed * (0.47 + elapsed * 0.009);
    draw();
    if (position.length() < 0.35) {
      fx('bad');
      return { score: Math.floor(100 * elapsed / 12) };
    }
    if (elapsed >= 12) {
      fx('good');
      return { score: 100 };
    }
    return null;
  }

  function demo(t) {
    const beat = Math.floor(t / 0.64);
    const pressed = beat !== demoBeat;
    demoBeat = beat;
    const angle = Math.atan2(position.y, position.x) + 0.33 * Math.sin(t * 0.9);
    return controls.inputAt(1.99 * Math.cos(angle), 1.99 * Math.sin(angle), true, pressed);
  }

  reset();
  return { reset, tick, demo };
}

const receiptLayout = [
  [-1.38, 1.11, -0.22], [-0.61, 1.63, 0.16], [0.28, 1.49, 0.29],
  [1.30, 1.00, -0.28], [1.56, 0.08, 0.18], [1.27, -1.22, -0.44],
  [0.38, -1.60, 0.36], [-0.44, -1.48, -0.19], [-1.47, -1.03, 0.21],
  [-1.53, 0.07, 0.42], [-0.86, -0.30, -0.11],
];
const metalPoint = [0.78, -0.22];

function makeReceipt(THREE, parent, x, z, angle, index) {
  const paper = new THREE.Group();
  parent.add(paper);
  paper.position.set(x, 0.025, z);
  paper.rotation.y = angle;
  const length = 0.49 + (index % 3) * 0.04;
  const width = 0.30;
  const curl = depth => 0.014 + 0.08 * (Math.abs(depth) / (length / 2)) ** 3;
  const sheet = new THREE.PlaneGeometry(width, length, 2, 14);
  sheet.rotateX(-Math.PI / 2);
  const points = sheet.getAttribute('position');
  for (let i = 0; i < points.count; i++) {
    const depth = points.getZ(i);
    points.setY(i, curl(depth));
  }
  sheet.computeVertexNormals();
  mesh(THREE, paper, sheet, index % 3 ? '#fffbf2' : '#fff2d8', 0, 0, 0, { side: THREE.DoubleSide });
  for (let row = 0; row < 6; row++) {
    const depth = -0.15 + row * 0.052;
    const lineWidth = row === 4 ? 0.123 : 0.17 + (row % 3) * 0.020;
    mesh(THREE, paper, new THREE.BoxGeometry(lineWidth, 0.006, row === 0 ? 0.020 : 0.011),
      row === 0 ? '#59537a' : '#8c8798', -0.035, curl(depth) + 0.006, depth);
  }
  return { paper, x, z, angle, attached: false, collectedAt: 0 };
}

function createReceipts({ THREE, scene, camera, fx }) {
  const controls = stage(THREE, scene, camera, '#f5bfa4');
  const counter = new THREE.Group();
  const balloon = new THREE.Group();
  scene.add(counter, balloon);
  mesh(THREE, counter, new THREE.BoxGeometry(6.5, 0.31, 5.9), '#bd726d', 0, -0.23, 0);
  mesh(THREE, counter, new THREE.BoxGeometry(6.5, 0.07, 5.9), '#e39e89', 0, -0.04, 0);
  for (let row = -5; row <= 5; row++) {
    mesh(THREE, counter, new THREE.BoxGeometry(6.5, 0.002, 0.014), '#d58f80', 0, 0, row * 0.56);
  }

  const metal = new THREE.Group();
  metal.position.set(metalPoint[0], 0, metalPoint[1]);
  scene.add(metal);
  disk(THREE, metal, 0.49, 0.07, '#506377', 0, 0.04, 0);
  disk(THREE, metal, 0.44, 0.25, '#aabcca', 0, 0.15, 0, { metalness: 0.65, roughness: 0.29 });
  disk(THREE, metal, 0.38, 0.05, '#b8cfdf', 0, 0.30, 0, { metalness: 0.50, roughness: 0.33 });
  loop(THREE, metal, 0.38, 0.032, '#effcff', 0, 0.33, 0);
  loop(THREE, metal, 0.19, 0.023, '#f1fbff', 0, 0.329, 0);
  const groundingPulse = loop(THREE, metal, 0.52, 0.042, '#effffe', 0, 0.025, 0,
    { emissive: '#67c5ff', transparent: true });

  const balloonProfile = [
    [0.00, -0.43], [0.10, -0.36], [0.26, -0.24], [0.43, -0.14], [0.53, 0.05],
    [0.54, 0.19], [0.48, 0.33], [0.38, 0.46], [0.22, 0.52], [0.00, 0.54],
  ].map(([r, y]) => new THREE.Vector2(r, y));
  mesh(THREE, balloon, new THREE.LatheGeometry(balloonProfile, 40), '#6936dc', 0, 0, 0,
    { roughness: 0.23, metalness: 0.08 });
  disk(THREE, balloon, 0.105, 0.09, '#5327b0', 0, -0.40, 0);
  const reflection = mesh(THREE, balloon, new THREE.SphereGeometry(1, 18, 10), '#b894ff', -0.23, 0.23, 0.405,
    { emissive: '#67439d', roughness: 0.55 });
  reflection.scale.set(0.076, 0.147, 0.017);
  reflection.rotation.z = -0.6;
  curve(THREE, balloon, [[0, -0.44, 0], [-0.06, -0.49, 0.11], [0.04, -0.51, 0.23],
    [0.16, -0.52, 0.36], [0.13, -0.54, 0.52]], 0.016, '#f9d4fc');

  const sparks = Array.from({ length: 6 }, (_, i) => {
    const star = mesh(THREE, scene, new THREE.OctahedronGeometry(0.075), i % 2 ? '#fffbd3' : '#eeb6ff',
      0, 0, 0, { emissive: '#cb8aff' });
    star.visible = false;
    return star;
  });
  const receipts = receiptLayout.map((entry, index) => makeReceipt(THREE, scene, ...entry, index));
  const target = new THREE.Vector2();
  let elapsed = 0;
  let captured = 0;
  let held = false;
  let touchingMetal = false;
  let cooldown = 0;
  let glow = 0;
  let settle = 0;

  function reset() {
    elapsed = captured = cooldown = glow = settle = 0;
    held = touchingMetal = false;
    balloon.position.set(-0.35, 0.67, 1.75);
    balloon.rotation.set(0, 0, 0);
    for (const receipt of receipts) {
      receipt.attached = false;
      receipt.paper.position.set(receipt.x, 0.025, receipt.z);
      receipt.paper.rotation.set(0, receipt.angle, 0);
    }
    groundingPulse.visible = false;
    for (const spark of sparks) spark.visible = false;
  }

  function tick(dt, input) {
    elapsed += dt;
    const blend = 1 - Math.exp(-12 * dt);
    cooldown = Math.max(0, cooldown - dt);
    glow = Math.max(0, glow - dt);
    if (input.held || input.pressed) {
      const pointer = controls.position(input);
      target.set(clamp(pointer.x, -1.95, 1.95), clamp(pointer.z, -2.06, 2.00));
      balloon.rotation.z = clamp((balloon.position.x - target.x) * 0.45, -0.7, 0.7);
      balloon.position.x += (target.x - balloon.position.x) * blend;
      balloon.position.z += (target.y - balloon.position.z) * blend;
      if (!held) fx('tap');
    } else {
      balloon.rotation.z *= Math.exp(-6 * dt);
    }
    held = input.held;
    balloon.position.y = 0.64 + Math.sin(elapsed * 4.40) * 0.055;
    const grounded = Math.hypot(balloon.position.x - metalPoint[0], balloon.position.z - metalPoint[1]) <= 0.54;
    if (grounded && !touchingMetal) {
      cooldown = 0.82;
      for (const receipt of receipts) receipt.attached = false;
      captured = 0;
      glow = 0.50;
      fx('bad');
    }
    touchingMetal = grounded;

    for (const [index, receipt] of receipts.entries()) {
      if (!receipt.attached && !grounded && cooldown === 0 && held &&
        Math.hypot(balloon.position.x - receipt.x, balloon.position.z - receipt.z) < 0.52) {
        receipt.attached = true;
        receipt.collectedAt = elapsed;
        captured++;
        glow = 0.37;
        fx('good');
      }
      const angle = index * 2.39996;
      const radius = 0.45 + index % 3 * 0.055;
      const jump = receipt.attached ? Math.sin(clamp((elapsed - receipt.collectedAt) / 0.29, 0, 1) * Math.PI) * 0.27 : 0;
      const paperX = receipt.attached ? balloon.position.x + Math.cos(angle) * radius : receipt.x;
      const paperZ = receipt.attached ? balloon.position.z + Math.sin(angle) * radius : receipt.z;
      const paperY = receipt.attached ? 0.50 + (index % 4) * 0.17 + jump : 0.025;
      receipt.paper.position.x += (paperX - receipt.paper.position.x) * blend;
      receipt.paper.position.y += (paperY - receipt.paper.position.y) * blend;
      receipt.paper.position.z += (paperZ - receipt.paper.position.z) * blend;
      const tilt = receipt.attached ? 0.55 + Math.sin(elapsed * 7 + index) * 0.18 : 0;
      receipt.paper.rotation.set(tilt, receipt.attached ? angle - elapsed * 0.10 : receipt.angle, tilt * 0.3);
    }

    groundingPulse.visible = cooldown > 0;
    groundingPulse.scale.setScalar(1 + (0.82 - cooldown) * 1.8);
    groundingPulse.material.opacity = cooldown;
    for (const [index, spark] of sparks.entries()) {
      const angle = index * tau / sparks.length + elapsed * 2;
      const radius = glow > 0 ? 0.51 + (0.50 - glow) : 0.51;
      spark.visible = glow > 0;
      spark.position.set(balloon.position.x + Math.cos(angle) * radius, 0.85, balloon.position.z + Math.sin(angle) * radius);
      spark.scale.setScalar(0.30 + glow * 1.8);
    }
    settle = captured === receipts.length ? settle + dt : 0;
    if (settle > 0.65 || elapsed >= 14) {
      if (captured !== receipts.length) fx('bad');
      return { score: Math.round(100 * captured / receipts.length) };
    }
    return null;
  }

  function demo(t) {
    const targetReceipt = receiptLayout[Math.min(Math.floor(t / 0.92), receiptLayout.length - 1)];
    return controls.inputAt(targetReceipt[0], targetReceipt[1], true, t < 0.02);
  }

  reset();
  return { reset, tick, demo };
}

export const games = [
  {
    id: 'drain-dash',
    title: {
      ja: 'うんち、流されるな。',
      en: 'Don’t Get Flushed',
      ko: '똥아, 떠내려가지 마!',
    },
    hint: {
      ja: '外側をタップしてジャンプ。渦から逃げ切ろう。',
      en: 'Tap toward the rim to hop away from the whirlpool.',
      ko: '바깥쪽을 탭해 점프하고 소용돌이에서 벗어나세요.',
    },
    accent: '#097493',
    create: createDrain,
  },
  {
    id: 'static-receipts',
    title: {
      ja: '風船でレシートを拾え。',
      en: 'Balloon Receipt Run',
      ko: '풍선으로 영수증 줍기',
    },
    hint: {
      ja: '風船をドラッグ。レシートがくっつくよ。金属の缶には近づかないで。',
      en: 'Drag the balloon over receipts. Steer clear of the metal tin.',
      ko: '풍선을 끌어 영수증을 붙이세요. 금속 통은 피하세요.',
    },
    accent: '#5e37b9',
    create: createReceipts,
  },
];
