const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const blend = (from, to, rate, dt) => from + (to - from) * (1 - Math.exp(-rate * dt));

function setCamera(camera, x, y, z, targetY = 0) {
  camera.position.set(x, y, z);
  camera.fov = 42;
  camera.lookAt(0, targetY, 0);
  camera.updateProjectionMatrix();
}

function scenery(THREE, parent) {
  const materials = new Map();
  function material(color) {
    if (!materials.has(color)) {
      materials.set(color, new THREE.MeshStandardMaterial({ color, roughness: 0.64 }));
    }
    return materials.get(color);
  }
  function put(group, geometry, color, x = 0, y = 0, z = 0) {
    const mesh = new THREE.Mesh(geometry, color.isMaterial ? color : material(color));
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  }
  function group(x = 0, y = 0, z = 0, root = parent) {
    const object = new THREE.Group();
    object.position.set(x, y, z);
    root.add(object);
    return object;
  }
  const box = (root, color, x, y, z, width, height, depth) =>
    put(root, new THREE.BoxGeometry(width, height, depth), color, x, y, z);
  const disc = (root, color, x, y, z, top, bottom, height) =>
    put(root, new THREE.CylinderGeometry(top, bottom, height, 48), color, x, y, z);
  function orb(root, color, x, y, z, width, height, depth) {
    const mesh = put(root, new THREE.SphereGeometry(1, 24, 16), color, x, y, z);
    mesh.scale.set(width, height, depth);
    return mesh;
  }
  function ring(root, color, x, y, z, radius, thickness) {
    return put(root, new THREE.TorusGeometry(radius, thickness, 10, 48), color, x, y, z);
  }
  return { material, put, group, box, disc, orb, ring };
}

function trainCurve(t) {
  return Math.sin(t * 1.28) * 1.23 + Math.sin(t * 2.31 + 0.4) * 0.23;
}

function puddingTrain({ THREE, scene, camera, fx }) {
  scene.background = new THREE.Color('#173444');
  setCamera(camera, 0, 4.7, 10.7, 0.42);
  const { group, box, disc, orb, ring } = scenery(THREE, scene);
  const cabin = group();
  box(cabin, '#304a58', 0, -0.45, -0.25, 7.4, 0.32, 4.1);
  box(cabin, '#8b5046', 0, 1.28, -2.22, 7.2, 3.12, 0.19);
  box(cabin, '#d19a6b', 0, 2.66, -2.15, 7.25, 0.17, 0.25);
  for (const side of [-1, 1]) {
    box(cabin, '#4b7783', side * 2.74, 0.18, -0.69, 1.25, 0.39, 1.36);
    box(cabin, '#528492', side * 2.74, 0.72, -1.32, 1.27, 0.88, 0.27);
    box(cabin, '#dba967', side * 2.52, 1.35, -2.09, 0.10, 1.60, 0.13);
  }
  box(cabin, '#9fcbd2', 0, 1.84, -2.08, 4.94, 1.51, 0.08);
  const farHills = group(0, 0, 0, cabin);
  for (let index = 0; index < 7; index++) {
    orb(farHills, index % 2 ? '#567d85' : '#719c98', (index - 3) * 0.66, 1.37, -2.02, 0.74, 0.34 + index % 3 * 0.09, 0.035);
  }
  const nearShacks = group(0, 0, 0, cabin);
  for (let index = 0; index < 7; index++) {
    const wall = box(nearShacks, index % 2 ? '#f1cc8d' : '#ce8672', (index - 3) * 0.74, 1.42, -1.95, 0.27, 0.32, 0.06);
    box(nearShacks, '#5a6374', wall.position.x, 1.60, -1.95, 0.33, 0.065, 0.09);
  }
  box(cabin, '#d19a6b', 0, 1.09, -1.89, 5.31, 0.11, 0.25);
  box(cabin, '#d19a6b', 0, 2.59, -1.89, 5.31, 0.11, 0.25);
  box(cabin, '#d19a6b', 0, 1.84, -1.89, 0.12, 1.46, 0.25);
  const table = group();
  box(table, '#d39b68', 0, 0.03, 0.61, 5.55, 0.24, 2.24);
  box(table, '#ad6f4e', 0, -0.12, 0.61, 5.56, 0.10, 2.25);
  for (let index = 0; index < 5; index++) {
    const stripe = box(table, '#e5ad77', 0, 0.155, index * 0.42 - 0.25, 5.50, 0.004, 0.016);
    stripe.castShadow = false;
  }
  const tray = group(0, 0.23, 0.72);
  disc(tray, '#6f919c', 0, 0, 0, 0.84, 0.65, 0.12);
  disc(tray, '#e7f0ed', 0, 0.077, 0, 0.82, 0.78, 0.04);
  ring(tray, '#faf7df', 0, 0.105, 0, 0.76, 0.044).rotation.x = -Math.PI / 2;
  const custard = group(0, 0.34, 0.72);
  disc(custard, '#f6c769', 0, 0.28, 0, 0.43, 0.58, 0.55);
  disc(custard, '#ab5329', 0, 0.555, 0, 0.43, 0.44, 0.07);
  orb(custard, '#b86533', 0, 0.592, 0, 0.40, 0.025, 0.40);
  orb(custard, '#e6a752', -0.15, 0.612, 0.08, 0.15, 0.013, 0.053);
  for (let index = 0; index < 5; index++) {
    const angle = (index * 1.97 + 0.25) % (Math.PI * 2);
    const drip = orb(custard, '#ab5329', 0.43 * Math.cos(angle), 0.48, 0.43 * Math.sin(angle), 0.062, 0.10 - index * 0.007, 0.061);
    drip.rotation.z = -0.15 * Math.cos(angle);
  }

  let time, trayX, puddingX, danger, balance, nextTurn, spillTime, spillDir;
  function reset() {
    time = 0;
    trayX = 0;
    puddingX = 0;
    danger = 0;
    balance = 0;
    nextTurn = 3.2;
    spillTime = 0;
    spillDir = 0;
    cabin.rotation.z = 0;
    farHills.position.x = 0;
    nearShacks.position.x = 0;
    tray.position.x = 0;
    tray.rotation.z = 0;
    custard.position.set(0, 0.34, 0.72);
    custard.rotation.z = 0;
    custard.scale.setScalar(1);
  }
  function tick(dt, input) {
    time += dt;
    const curve = trainCurve(time);
    if (input.held || input.pressed) trayX = blend(trayX, clamp((input.x - 0.5) * 5.8, -1.9, 1.9), 12, dt);
    puddingX = blend(puddingX, curve, 6, dt);
    const gap = puddingX - trayX;
    const edge = Math.abs(gap);
    cabin.rotation.z = -curve * 0.045;
    farHills.position.x = 0.15 * Math.sin(time * 1.5);
    nearShacks.position.x = ((time * 0.48) % 0.74) - 0.37;
    tray.position.x = trayX;
    tray.rotation.z = -curve * 0.033;

    if (!spillTime) {
      balance += clamp(1 - (edge - 0.20) * 1.25, 0, 1) * dt;
      danger = clamp(danger + dt * (edge > 0.63 ? 1 : -2.4), 0, 0.45);
      const jiggle = Math.sin(time * 15) * (0.017 + edge * 0.037);
      custard.position.x = trayX + clamp(gap, -0.76, 0.76);
      custard.rotation.z = -gap * 0.30 + jiggle;
      custard.scale.set(1 + jiggle, 1 - jiggle, 1 + jiggle);
      if (danger >= 0.45) {
        spillTime = dt;
        spillDir = Math.sign(gap);
        fx('bad');
      } else if (time >= nextTurn) {
        nextTurn += 3.2;
        if (edge < 0.4) fx('good');
      }
    } else {
      spillTime += dt;
      custard.position.x += spillDir * dt * 0.88;
      custard.position.y = Math.max(0.17, 0.34 - spillTime * 0.50);
      custard.rotation.z = -spillDir * Math.min(1.52, 0.2 + spillTime * 3.1);
      if (spillTime >= 0.62) return { score: Math.round(clamp(balance / 12.6, 0, 0.99) * 100) };
    }
    if (time < 12.6 || spillTime) return null;
    fx('good');
    return { score: Math.round(clamp(balance / time, 0, 1) * 100) };
  }
  const demo = t => ({ x: clamp(0.5 + trainCurve(Math.max(0, t - 0.06)) / 5.8, 0, 1), y: 0.70, held: true, pressed: t < 1 / 60, released: false });
  reset();
  return { reset, tick, demo };
}

const flightMarkers = [
  { height: 4, x: -1.25, block: 1.32 },
  { height: 8.3, x: 0.93, block: -1.48 },
  { height: 12.2, x: -0.68, block: 1.46 },
  { height: 16.4, x: 1.35, block: -0.78 },
  { height: 20.5, x: 0.0, block: -1.50 },
];

function bagToMoon({ THREE, scene, camera, fx }) {
  scene.background = new THREE.Color('#203254');
  setCamera(camera, 0, 1.6, 10.6, 0.20);
  const { put, group, box, disc, orb, ring } = scenery(THREE, scene);
  const moon = orb(scene, new THREE.MeshStandardMaterial({ color: '#f6d99b', emissive: '#79592b', emissiveIntensity: 0.5 }), 1.10, 2.75, -1.8, 0.67, 0.67, 0.45);
  for (const [x, y, size] of [[-0.25, 0.19, 0.11], [0.18, 0.06, 0.10], [-0.05, -0.29, 0.13], [0.25, 0.27, 0.08]]) {
    orb(scene, '#d6a96b', moon.position.x + x, moon.position.y + y, -1.39, size, size * 0.75, 0.036);
  }
  const city = group(0, -2.55, -1.4);
  for (let index = 0; index < 12; index++) {
    const x = (index - 5.5) * 0.52;
    const height = 0.65 + (index * 11 % 9) * 0.11;
    box(city, index % 2 ? '#382e52' : '#453964', x, height / 2, 0, 0.50, height, 0.6);
    for (let level = 0.27; level < height - 0.07; level += 0.24) {
      box(city, (index + Math.round(level * 22)) % 3 ? '#e7a967' : '#987998', x - 0.09, level, 0.31, 0.07, 0.08, 0.01);
      box(city, '#a97e9d', x + 0.09, level, 0.31, 0.07, 0.08, 0.01);
    }
  }
  const starGeometry = new THREE.OctahedronGeometry(1);
  for (let index = 0; index < 46; index++) {
    const x = ((index * 37) % 101 / 100 - 0.50) * 9;
    const y = ((index * 29) % 97 / 96 - 0.49) * 7;
    const size = 0.012 + (index % 4) * 0.006;
    const dot = put(scene, starGeometry, index % 5 ? '#9baccb' : '#f4ce86', x, y, -3);
    dot.scale.setScalar(size);
    dot.castShadow = false;
  }

  const windColor = new THREE.MeshStandardMaterial({ color: '#a5f3e9', emissive: '#5cb7b9', emissiveIntensity: 0.42 });
  const signal = flightMarkers.map(marker => {
    const event = group(marker.x, -4, 0);
    const winds = [0, 0.43, 0.86].map((y, index) => {
      const arc = ring(event, windColor, 0, y, 0, 0.22 + index * 0.085, 0.018);
      arc.scale.y = 0.33;
      arc.rotation.x = -0.35;
      return arc;
    });
    const star = put(event, new THREE.OctahedronGeometry(0.22), '#ffcf63', 0, 0.43, 0.08);
    star.scale.y = 1.23;
    const pipe = group(marker.block, -4, -0.32);
    disc(pipe, '#ce7778', 0, 0.08, 0, 0.26, 0.30, 1.30);
    disc(pipe, '#4e405f', 0, 0.73, 0, 0.33, 0.29, 0.10);
    disc(pipe, '#864e72', 0, 0.79, 0, 0.25, 0.24, 0.024);
    return { marker, event, winds, star, pipe, taken: false, passed: false };
  });

  const bag = group(0, -0.42, 0.55);
  const plastic = new THREE.MeshStandardMaterial({ color: '#b0eee5', roughness: 0.36, transparent: true, opacity: 0.86, side: THREE.DoubleSide });
  const skirt = disc(bag, plastic, 0, -0.05, 0, 0.51, 0.38, 0.68);
  skirt.scale.z = 0.65;
  const rim = ring(bag, '#d9ffea', 0, 0.29, 0, 0.51, 0.026);
  rim.rotation.x = -Math.PI / 2;
  rim.scale.y = 0.65;
  for (const side of [-1, 1]) {
    const loop = ring(bag, '#bdffeb', side * 0.26, 0.45, 0, 0.17, 0.030);
    loop.scale.x = 0.65;
    loop.scale.y = 1.21;
    box(bag, '#ddfce3', side * 0.28, -0.07, 0.289, 0.027, 0.45, 0.011).rotation.z = side * -0.12;
  }
  orb(bag, '#83c6d0', 0, -0.10, 0.29, 0.115, 0.11, 0.036);

  let time, flight, x, speed, stars, bumps, bloom;
  function reset() {
    time = 0;
    flight = 0;
    x = 0;
    speed = 0;
    stars = 0;
    bumps = 0;
    bloom = 0.48;
    bag.position.set(0, -0.42, 0.55);
    bag.scale.set(0.48, 1, 0.72);
    bag.rotation.z = 0;
    city.position.y = -2.55;
    moon.scale.set(0.67, 0.67, 0.45);
    for (const item of signal) {
      item.event.position.y = -0.42 + item.marker.height * 0.92;
      item.pipe.position.y = item.event.position.y - 0.28;
      item.star.visible = true;
      item.star.rotation.y = 0;
      for (const arc of item.winds) arc.scale.x = 1;
      item.taken = false;
      item.passed = false;
    }
  }
  function tick(dt, input) {
    time += dt;
    const open = input.held || input.pressed;
    const wantX = clamp((input.x - 0.50) * 4.6, -2.05, 2.05);
    x = blend(x, wantX, open ? 6.9 : 3.4, dt);
    const inWind = signal.some(item => Math.abs(item.marker.height - flight) < 1.15 && Math.abs(item.marker.x - x) < 0.62);
    speed = blend(speed, open ? (inWind ? 2.95 : 2.30) : 0.7, 3.7, dt);
    flight += speed * dt;
    bloom = blend(bloom, open ? 1 : 0.45, 13, dt);
    bag.scale.set(bloom, 1, 0.72 + bloom * 0.28);
    bag.position.x = x;
    bag.position.y = -0.42 + 0.12 * Math.sin(time * 5.5);
    bag.rotation.z = clamp((x - wantX) * 0.28, -0.55, 0.55) + Math.sin(time * 4) * 0.055;
    city.position.y = -2.55 - Math.min(flight * 0.20, 3.20);
    const nearness = clamp(flight / 22.5, 0, 1);
    moon.scale.set(0.67 + nearness * 0.22, 0.67 + nearness * 0.22, 0.45);
    if (input.pressed) fx('tap');

    for (const item of signal) {
      const level = item.marker.height - flight;
      item.event.position.y = -0.42 + level * 0.92;
      item.pipe.position.y = item.event.position.y - 0.28;
      item.star.rotation.y = time * 2.7;
      item.winds.forEach((arc, index) => { arc.scale.x = 0.85 + 0.19 * Math.sin(time * 8 + index); });
      if (Math.abs(level) < 0.66 && open && !item.taken && Math.abs(x - item.marker.x) < 0.56) {
        item.taken = true;
        item.star.visible = false;
        stars++;
        fx('good');
      }
      if (level < 0.38 && !item.passed) {
        item.passed = true;
        if (Math.abs(x - item.marker.block) < (open ? 0.65 : 0.38)) {
          bumps++;
          speed *= 0.30;
          fx('bad');
        }
      }
    }

    if (flight < 22.5 && time < 13.5) return null;
    const score = clamp(Math.round(75 * nearness + 5 * stars - 10 * bumps), 0, 100);
    return { score };
  }
  function demo(t) {
    const events = [0, 2.04, 3.94, 5.70, 7.52];
    const index = events.reduce((last, at, current) => t >= at ? current : last, 0);
    return { x: 0.50 + flightMarkers[index].x / 4.6, y: 0.60, held: true, pressed: t < 1 / 60, released: false };
  }
  reset();
  return { reset, tick, demo };
}

const meetingCues = [1.55, 3.7, 5.4, 7.66, 10.2];

function quietSneeze({ THREE, scene, camera, fx }) {
  scene.background = new THREE.Color('#333453');
  setCamera(camera, 0, 5.35, 9.6, 0.26);
  const { group, box, disc, orb, ring } = scenery(THREE, scene);
  const room = group();
  box(room, '#707297', 0, -0.65, 0, 6.35, 0.30, 5.10);
  box(room, '#504967', 0, 0.85, -2.50, 6.35, 2.78, 0.19);
  box(room, '#666284', 0, 2.28, -2.43, 6.35, 0.11, 0.26);
  box(room, '#9884ae', -1.56, 1.11, -2.36, 1.76, 1.14, 0.08);
  box(room, '#bcacc2', -1.56, 1.13, -2.30, 1.51, 0.90, 0.035);
  for (let index = 0; index < 4; index++) {
    box(room, '#7b719e', -1.91 + index * 0.22, 1.02 + index * 0.038, -2.263, 0.12, 0.18 + index * 0.076, 0.025);
  }
  box(room, '#a17171', 1.66, 0.54, -2.32, 1.12, 1.93, 0.12);
  const door = group(1.15, 0.52, -2.215);
  box(door, '#be846e', 0.50, 0, 0, 0.97, 1.80, 0.08);
  orb(door, '#edd288', 0.88, 0, 0.075, 0.056, 0.056, 0.038);
  orb(room, '#ffdf98', 1.66, 1.81, -2.29, 0.12, 0.12, 0.04);

  const table = disc(room, '#eab27a', 0, -0.02, 0.22, 1.31, 1.27, 0.22);
  table.scale.z = 1.17;
  const base = disc(room, '#9c6364', 0, -0.35, 0.22, 0.48, 0.67, 0.52);
  base.scale.z = 1.1;
  for (const [x, z, a] of [[-0.54, -0.50, -0.18], [0.77, -0.18, -0.50], [-0.75, 0.62, 0.48], [0.29, 1.06, -0.08]]) {
    box(room, '#efe1bd', x, 0.107, z, 0.43, 0.026, 0.35).rotation.y = a;
    box(room, '#7f6284', x + 0.08, 0.128, z, 0.027, 0.03, 0.27).rotation.y = a + 0.10;
  }

  function guest(x, z, shirt, skin, hair) {
    const person = group(x, -0.37, z);
    box(person, '#4e4b6c', 0, 0.27, 0.15, 0.63, 0.70, 0.24);
    orb(person, shirt, 0, 0.42, 0, 0.35, 0.47, 0.25);
    const face = group(0, 0.98, 0, person);
    orb(face, skin, 0, 0, 0, 0.27, 0.31, 0.24);
    orb(face, hair, 0, 0.16, -0.055, 0.277, 0.18, 0.22);
    const leftEye = orb(face, '#473249', -0.092, 0.014, 0.217, 0.029, 0.035, 0.018);
    const rightEye = orb(face, '#473249', 0.092, 0.014, 0.217, 0.029, 0.035, 0.018);
    const nose = orb(face, skin, 0, -0.045, 0.249, 0.068, 0.052, 0.051);
    const mouth = orb(face, '#9e5461', 0, -0.125, 0.209, 0.056, 0.022, 0.020);
    return { person, face, leftEye, rightEye, nose, mouth };
  }
  const left = guest(-1.49, -0.45, '#ed9c81', '#efbe8d', '#512e55');
  const right = guest(1.46, -0.26, '#80ae9c', '#c58464', '#48344b');
  const boss = guest(-0.07, -1.38, '#919fc6', '#d69a76', '#784b65');
  const hero = guest(-0.65, 1.32, '#ecbd69', '#f3be92', '#ad665e');
  left.person.rotation.y = 0.22;
  right.person.rotation.y = -0.34;
  hero.person.rotation.y = 0.23;
  const tissue = box(hero.person, '#fff5de', 0.39, 0.64, 0.28, 0.29, 0.025, 0.31);
  tissue.rotation.z = 0.43;

  const color = new THREE.MeshStandardMaterial({ color: '#ffba67', emissive: '#ef8d45', emissiveIntensity: 0.55, transparent: true });
  const rays = [0, 1, 2].map(index => ring(room, color.clone(), 0, 1.17, -1.55, 0.32 + index * 0.23, 0.023));
  const spotlight = ring(room, new THREE.MeshStandardMaterial({ color: '#eac992', emissive: '#dba953', emissiveIntensity: 0.5 }), 0, 1.55, -2.16, 0.11, 0.024);

  let time, heldTime, score, slip, cheer, used;
  function reset() {
    time = 0;
    heldTime = 0;
    score = 0;
    slip = 0;
    cheer = 0;
    used = new Set();
    hero.face.position.set(0, 0.98, 0);
    hero.face.rotation.set(0, 0, 0);
    hero.nose.scale.x = 0.068;
    hero.mouth.scale.y = 0.022;
    tissue.position.y = 0.64;
    left.face.rotation.y = 0;
    right.face.rotation.y = 0;
    boss.face.rotation.y = 0;
    door.rotation.y = 0;
    spotlight.visible = false;
    for (const ray of rays) ray.visible = false;
  }
  function tick(dt, input) {
    const previous = time;
    time += dt;
    const cueIndex = meetingCues.findIndex(onset => time >= onset && time - onset < 0.61);
    const phase = cueIndex >= 0 ? (time - meetingCues[cueIndex]) / 0.61 : 0;
    spotlight.visible = cueIndex >= 0;
    door.rotation.y = cueIndex >= 0 ? 0.64 * (1 - phase) * (cueIndex % 2 ? 1 : 0.66) : 0;
    for (const [index, ray] of rays.entries()) {
      ray.visible = cueIndex >= 0;
      ray.position.x = cueIndex % 2 ? -0.12 : 1.38;
      ray.position.z = cueIndex % 2 ? -1.03 : -1.84;
      ray.material.opacity = Math.max(0, 1 - phase - index * 0.12);
      ray.scale.setScalar(1 + phase * 1.15 + index * 0.10);
    }
    if (meetingCues.some(onset => previous < onset && time >= onset)) fx('tap');
    if (input.held) heldTime = Math.min(2, heldTime + dt);
    if (input.released) {
      if (heldTime >= 0.18) {
        if (cueIndex >= 0 && !used.has(cueIndex)) {
          used.add(cueIndex);
          score++;
          cheer = 0.50;
          fx('good');
        } else {
          slip++;
          cheer = -0.43;
          fx('bad');
        }
      }
      heldTime = 0;
    }
    if (!input.held && !input.released) heldTime = 0;
    cheer = blend(cheer, 0, 7.9, dt);
    hero.face.rotation.x = -heldTime * 0.09 + cheer;
    hero.face.rotation.z = Math.sin(time * 23) * heldTime * 0.011;
    hero.face.position.y = 0.98 + heldTime * 0.03;
    hero.nose.scale.x = 0.068 + heldTime * 0.012;
    hero.mouth.scale.y = 0.022 + heldTime * 0.013 + Math.abs(cheer) * 0.039;
    tissue.position.y = 0.64 + (input.held ? 0.18 : 0) + Math.abs(cheer) * 0.22;
    left.face.rotation.y = cheer < -0.07 ? 0.75 : Math.sin(time * 1.9) * 0.09;
    right.face.rotation.y = cheer < -0.07 ? -0.7 : Math.sin(time * 1.4) * -0.08;
    boss.face.rotation.y = cheer < -0.07 ? -0.45 : 0;
    if (time < 11.7) return null;
    return { score: clamp(score * 20 - 8 * slip, 0, 100) };
  }
  function demo(t) {
    const cue = meetingCues.find(onset => t >= onset - 0.62 && t < onset + 0.24);
    return {
      x: 0.50,
      y: 0.72,
      held: Boolean(cue),
      pressed: Boolean(cue && t < cue - 0.62 + 1 / 59),
      released: meetingCues.some(onset => t >= onset + 0.24 && t < onset + 0.32),
    };
  }
  reset();
  return { reset, tick, demo };
}

export const games = [
  {
    id: 'pudding-train',
    title: { ja: 'プリン電車', en: 'Pudding on the Train', ko: '푸딩을 실은 열차' },
    hint: { ja: '皿を左右にドラッグ。揺れるプリンを落とさず運ぼう。', en: 'Drag the plate left and right to keep the pudding from sliding off.', ko: '접시를 좌우로 끌어 흔들리는 푸딩을 떨어뜨리지 마세요.' },
    accent: '#eaba71',
    create: puddingTrain,
  },
  {
    id: 'bag-to-moon',
    title: { ja: 'レジ袋、月まで。', en: 'A Bag to the Moon', ko: '비닐봉지, 달까지' },
    hint: { ja: '長押しで袋を開き、左右にドラッグ。光る風をつかもう。', en: 'Hold to open the bag and drag left or right into the glowing updrafts.', ko: '길게 눌러 봉지를 펼치고 좌우로 끌어 빛나는 상승기류를 타세요.' },
    accent: '#a8e6d7',
    create: bagToMoon,
  },
  {
    id: 'quiet-sneeze',
    title: { ja: 'くしゃみ、バレるな。', en: 'Hide That Sneeze!', ko: '재채기, 들키면 안 돼!' },
    hint: { ja: '長押しで我慢。物音の輪が光ったら指を離そう。', en: 'Hold in the sneeze. Release when the glowing sound rings appear.', ko: '길게 눌러 재채기를 참다가, 소리의 고리가 빛나면 손을 떼세요.' },
    accent: '#ebae81',
    create: quietSneeze,
  },
];
