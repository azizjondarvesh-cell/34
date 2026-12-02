import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js";

// ===============================
// 1. СОХТАНИ САҲНАИ 3D
// ===============================

const container = document.getElementById("scene-container");

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a1727);
scene.fog = new THREE.Fog(0x0a1727, 35, 100);

const camera = new THREE.PerspectiveCamera(
  45,
  container.clientWidth / container.clientHeight,
  0.1,
  300
);

camera.position.set(27, 23, 32);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: false
});

renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.25;

container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.target.set(0, 12, 0);
controls.minDistance = 8;
controls.maxDistance = 75;
controls.maxPolarAngle = Math.PI * 0.49;

// ===============================
// 2. РАВШАНӢ
// ===============================

scene.add(new THREE.HemisphereLight(0xb9dcff, 0x263448, 2));

const sun = new THREE.DirectionalLight(0xffe3b2, 3);
sun.position.set(20, 35, 25);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
scene.add(sun);

const blueLight = new THREE.PointLight(0x27bde8, 45, 55);
blueLight.position.set(-12, 18, 12);
scene.add(blueLight);

// ===============================
// 3. МАТЕРИАЛҲО
// ===============================

const materials = {
  concrete: new THREE.MeshStandardMaterial({
    color: 0x52677b,
    roughness: 0.75
  }),

  floor: new THREE.MeshStandardMaterial({
    color: 0x26384b,
    roughness: 0.8
  }),

  glass: new THREE.MeshPhysicalMaterial({
    color: 0x3c9bb8,
    metalness: 0.35,
    roughness: 0.2,
    transparent: true,
    opacity: 0.28
  }),

  gold: new THREE.MeshStandardMaterial({
    color: 0xd6ae68,
    metalness: 0.65,
    roughness: 0.28
  }),

  wall: new THREE.MeshStandardMaterial({
    color: 0x9aabb8,
    roughness: 0.85
  }),

  dark: new THREE.MeshStandardMaterial({
    color: 0x101c2b,
    roughness: 0.7
  }),

  lift: new THREE.MeshStandardMaterial({
    color: 0x29c5dd,
    metalness: 0.6,
    roughness: 0.25
  })
};

const building = new THREE.Group();
scene.add(building);

const FLOOR_COUNT = 20;
const FLOOR_HEIGHT = 1.55;
const BUILDING_WIDTH = 12;
const BUILDING_DEPTH = 9;
const TOTAL_HEIGHT = FLOOR_COUNT * FLOOR_HEIGHT;

// ===============================
// 4. ФУНКСИЯИ СОХТАНИ ҚУТТӢ
// ===============================

function makeBox(parent, width, height, depth, x, y, z, material) {
  const geometry = new THREE.BoxGeometry(width, height, depth);
  const mesh = new THREE.Mesh(geometry, material);

  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  parent.add(mesh);
  return mesh;
}

// ===============================
// 5. БУНЁДИ БИНОИ 20-ОШЁНА
// ===============================

// Пойдевор
makeBox(
  building,
  14,
  0.8,
  11,
  0,
  -0.4,
  0,
  materials.dark
);

// Ошёнаҳо ва қисмҳои дохилӣ
for (let floor = 0; floor < FLOOR_COUNT; floor++) {
  const y = floor * FLOOR_HEIGHT;

  // Фарши ошёна
  makeBox(
    building,
    BUILDING_WIDTH,
    0.16,
    BUILDING_DEPTH,
    0,
    y,
    0,
    materials.floor
  );

  // Шифти ошёна
  makeBox(
    building,
    BUILDING_WIDTH,
    0.10,
    BUILDING_DEPTH,
    0,
    y + FLOOR_HEIGHT,
    0,
    materials.concrete
  );

  // Девори қафо
  makeBox(
    building,
    BUILDING_WIDTH,
    FLOOR_HEIGHT,
    0.18,
    0,
    y + FLOOR_HEIGHT / 2,
    -BUILDING_DEPTH / 2,
    materials.wall
  );

  // Девори чап
  makeBox(
    building,
    0.18,
    FLOOR_HEIGHT,
    BUILDING_DEPTH,
    -BUILDING_WIDTH / 2,
    y + FLOOR_HEIGHT / 2,
    0,
    materials.wall
  );

  // Девори рост
  makeBox(
    building,
    0.18,
    FLOOR_HEIGHT,
    BUILDING_DEPTH,
    BUILDING_WIDTH / 2,
    y + FLOOR_HEIGHT / 2,
    0,
    materials.wall
  );

  // Тақсимоти дохилии хонаҳо
  makeBox(
    building,
    0.12,
    FLOOR_HEIGHT,
    5.5,
    0,
    y + FLOOR_HEIGHT / 2,
    -1.5,
    materials.wall
  );

  // Қисми даромадгоҳ
  makeBox(
    building,
    3.2,
    0.08,
    0.08,
    0,
    y + 0.04,
    BUILDING_DEPTH / 2 - 0.1,
    materials.gold
  );

  // Равзанаҳо
  for (let i = 0; i < 4; i++) {
    const x = -4.2 + i * 2.8;

    const windowMaterial = new THREE.MeshStandardMaterial({
      color: floor % 3 === 0 ? 0x8ceaff : 0x34738e,
      emissive: floor % 3 === 0 ? 0x164c66 : 0x071d2b,
      metalness: 0.4,
      roughness: 0.2
    });

    makeBox(
      building,
      1.4,
      0.9,
      0.08,
      x,
      y + 0.8,
      BUILDING_DEPTH / 2 - 0.05,
      windowMaterial
    );
  }

  // Рақами ошёна
  const floorLight = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.2, 0.1),
    materials.gold
  );

  floorLight.position.set(
    BUILDING_WIDTH / 2 + 0.12,
    y + 0.8,
    0
  );

  building.add(floorLight);
}

// Шишабандии пеши бино
const frontGlass = makeBox(
  building,
  BUILDING_WIDTH,
  TOTAL_HEIGHT,
  0.08,
  0,
  TOTAL_HEIGHT / 2,
  BUILDING_DEPTH / 2,
  materials.glass
);

// Боми бино
makeBox(
  building,
  13,
  0.5,
  10,
  0,
  TOTAL_HEIGHT + 0.2,
  0,
  materials.gold
);

// ===============================
// 6. ШАХТАҲОИ ЛИФТ
// ===============================

const liftGroup = new THREE.Group();
building.add(liftGroup);

function createLiftShaft(x) {
  const shaft = new THREE.Group();
  liftGroup.add(shaft);

  // Ду тарафи шахта
  makeBox(
    shaft, 0.12, TOTAL_HEIGHT, 2.3,
    x - 1.1, TOTAL_HEIGHT / 2, 0,
    materials.dark
  );

  makeBox(
    shaft, 0.12, TOTAL_HEIGHT, 2.3,
    x + 1.1, TOTAL_HEIGHT / 2, 0,
    materials.dark
  );

  // Қафои шахта
  makeBox(
    shaft, 2.3, TOTAL_HEIGHT, 0.12,
    x, TOTAL_HEIGHT / 2, -1.1,
    materials.dark
  );

  // Кабинаи лифт
  const cabin = new THREE.Group();
  shaft.add(cabin);

  makeBox(
    cabin, 1.65, 0.14, 1.65,
    0, 0, 0,
    materials.lift
  );

  makeBox(
    cabin, 1.65, 1.25, 0.1,
    0, 0.65, 0.78,
    materials.glass
  );

  makeBox(
    cabin, 0.1, 1.25, 1.5,
    -0.78, 0.65, 0,
    materials.lift
  );

  makeBox(
    cabin, 0.1, 1.25, 1.5,
    0.78, 0.65, 0,
    materials.lift
  );

  return cabin;
}

const liftOne = createLiftShaft(-2.2);
const liftTwo = createLiftShaft(2.2);

// ===============================
// 7. ОДАМОН ДАР БИНО
// ===============================

const people = new THREE.Group();
building.add(people);

const personColors = [
  0xe7b46d,
  0x43c4d8,
  0x8e9bea,
  0x55b995
];

for (let i = 0; i < 16; i++) {
  const person = new THREE.Group();

  const color = personColors[i % personColors.length];

  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.17, 0.55, 8),
    new THREE.MeshStandardMaterial({ color })
  );

  body.position.y = 0.42;
  person.add(body);

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.13, 12, 12),
    new THREE.MeshStandardMaterial({ color: 0xe8c4a0 })
  );

  head.position.y = 0.82;
  person.add(head);

  const floor = Math.floor(Math.random() * FLOOR_COUNT);

  person.position.set(
    -4 + Math.random() * 8,
    floor * FLOOR_HEIGHT,
    -2 + Math.random() * 4
  );

  person.userData.startX = person.position.x;
  person.userData.direction = Math.random() > 0.5 ? 1 : -1;
  person.userData.speed = 0.3 + Math.random() * 0.4;

  people.add(person);
}

// ===============================
// 8. ЗАМИНАИ ЗЕРИ БИНО
// ===============================

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(100, 100),
  new THREE.MeshStandardMaterial({
    color: 0x101c2b,
    roughness: 0.9
  })
);

ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.85;
ground.receiveShadow = true;
scene.add(ground);

// Роҳҳои рӯи замин
const grid = new THREE.GridHelper(100, 50, 0x24516b, 0x1b344b);
grid.position.y = -0.82;
scene.add(grid);

// ===============================
// 9. ҲОЛАТИ КАМЕРА
// ===============================

let currentView = "outside";
let autoRotate = false;
let cutaway = false;

function setView(view) {
  currentView = view;

  if (view === "outside") {
    camera.position.set(27, 23, 32);
    controls.target.set(0, 12, 0);
    frontGlass.visible = !cutaway;
  }

  if (view === "inside") {
    camera.position.set(3.5, 5, 8);
    controls.target.set(0, 5, 0);
    frontGlass.visible = false;
  }

  if (view === "cutaway") {
    camera.position.set(25, 20, 30);
    controls.target.set(0, 12, 0);
    frontGlass.visible = false;
  }

  controls.update();
}

document.getElementById("outsideBtn").onclick = () => {
  setView("outside");
  setActiveButton("outsideBtn");
};

document.getElementById("insideBtn").onclick = () => {
  setView("inside");
  setActiveButton("insideBtn");
};

document.getElementById("cutBtn").onclick = () => {
  cutaway = !cutaway;
  setView("cutaway");
  setActiveButton("cutBtn");
};

function setActiveButton(id) {
  document.querySelectorAll(".view-buttons button").forEach(btn => {
    btn.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
}

// Reset камера
document.getElementById("resetCamera").onclick = () => {
  setView("outside");
  setActiveButton("outsideBtn");
};

// Auto rotate
document.getElementById("rotateBtn").onclick = () => {
  autoRotate = !autoRotate;

  document.getElementById("rotateBtn").textContent =
    autoRotate ? "⏸ Stop Rotate" : "⟳ Auto Rotate";

  controls.autoRotate = autoRotate;
  controls.autoRotateSpeed = 1.2;
};

// Интихоби ошёна
document.getElementById("floorSelect").onchange = (event) => {
  const floor = Number(event.target.value);

  camera.position.set(9, floor * FLOOR_HEIGHT + 2, 13);
  controls.target.set(0, floor * FLOOR_HEIGHT, 0);
  controls.update();
};

// ===============================
// 10. ҲАРАКАТИ ЛИФТҲО
// ===============================

let liftPositionOne = 0;
let liftPositionTwo = 10;

let liftDirectionOne = 1;
let liftDirectionTwo = -1;

const liftSpeed = 1.7;

function updateLift(delta) {
  liftPositionOne += liftDirectionOne * liftSpeed * delta;
  liftPositionTwo += liftDirectionTwo * liftSpeed * delta;

  if (liftPositionOne >= 19) liftDirectionOne = -1;
  if (liftPositionOne <= 0) liftDirectionOne = 1;

  if (liftPositionTwo >= 19) liftDirectionTwo = -1;
  if (liftPositionTwo <= 0) liftDirectionTwo = 1;

  liftOne.position.y = liftPositionOne * FLOOR_HEIGHT;
  liftTwo.position.y = liftPositionTwo * FLOOR_HEIGHT;

  const floorOne = Math.round(liftPositionOne) + 1;
  const floorTwo = Math.round(liftPositionTwo) + 1;

  document.getElementById("liftOneFloor").textContent =
    String(floorOne).padStart(2, "0");

  document.getElementById("liftTwoFloor").textContent =
    String(floorTwo).padStart(2, "0");

  document.getElementById("liftOneText").textContent =
    `Ошёнаи ${floorOne} · ${liftDirectionOne > 0 ? "Ба боло" : "Ба поён"}`;

  document.getElementById("liftTwoText").textContent =
    `Ошёнаи ${floorTwo} · ${liftDirectionTwo > 0 ? "Ба боло" : "Ба поён"}`;
}

// ===============================
// 11. ҲАРАКАТИ ОДАМОН
// ===============================

function updatePeople(delta) {
  people.children.forEach(person => {
    person.position.x +=
      person.userData.direction *
      person.userData.speed *
      delta;

    const distance = person.position.x - person.userData.startX;

    if (Math.abs(distance) > 1.4) {
      person.userData.direction *= -1;
    }
  });
}

// ===============================
// 12. ЧАТИ AI — НАМУНА
// ===============================

const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.textContent = text;

  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getAIResponse(question) {
  const q = question.toLowerCase();

  if (q.includes("лифт")) {
    return "Дар бино 2 лифт мавҷуд аст. Ҳар ду лифт дар симулятор ҳаракат мекунанд.";
  }

  if (q.includes("ошёна")) {
    return "SMART TOWER дорои 20 ошёна мебошад. Аз рӯйхати ошёнаҳо метавонед ошёнаи лозимиро интихоб кунед.";
  }

  if (q.includes("ҳуҷра")) {
    return "Дар ин намуна 80 ҳуҷра нишон дода шудааст. Маълумоти муфассалро метавон ба CRM пайваст кард.";
  }

  if (q.includes("салом")) {
    return "Салом! Хуш омадед ба SMART TOWER 20. Чӣ кӯмак лозим аст?";
  }

  if (q.includes("администратор")) {
    return "Ин ҳоло чати намоишӣ аст. Барои пайваст кардани администратори воқеӣ сервер ва системаи паёмрасонӣ лозим мешавад.";
  }

  return "Саволи шумо қабул шуд. Ин ёрдамчии намунавӣ аст; барои ҷавобҳои воқеии AI бояд API ва сервер пайваст карда шаванд.";
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const question = chatInput.value.trim();

  if (!question) return;

  addMessage(question, "user");
  chatInput.value = "";

  setTimeout(() => {
    addMessage(getAIResponse(question), "bot");
  }, 400);
});

// ===============================
// 13. CRM — ИЛОВАИ СОКИН
// ===============================

document.getElementById("addResident").onclick = () => {
  const name = prompt("Номи сокинро ворид кунед:");

  if (!name || !name.trim()) return;

  const floor = Math.floor(Math.random() * 20) + 1;
  const room = floor * 100 + Math.floor(Math.random() * 4) + 1;

  const resident = document.createElement("div");
  resident.className = "resident";

  const avatar = document.createElement("div");
  avatar.className = "resident-avatar";
  avatar.textContent = name.trim().slice(0, 2).toUpperCase();

  const info = document.createElement("div");

  const residentName = document.createElement("strong");
  residentName.textContent = name.trim();

  const residentRoom = document.createElement("span");
  residentRoom.textContent = `Ошёна ${floor} · Ҳуҷра ${room}`;

  info.append(residentName, residentRoom);

  const status = document.createElement("i");
  status.className = "online";

  resident.append(avatar, info, status);

  document.getElementById("residentList").appendChild(resident);

  const count = document.getElementById("peopleCount");
  count.textContent = Number(count.textContent) + 1;
};

// ===============================
// 14. СОАТИ СИСТЕМА
// ===============================

function updateClock() {
  document.getElementById("clock").textContent =
    new Date().toLocaleTimeString("en-GB");
}

setInterval(updateClock, 1000);
updateClock();

// ===============================
// 15. МУҲИТИ АНИМАТСИЯ
// ===============================

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const delta = Math.min(clock.getDelta(), 0.05);

  updateLift(delta);
  updatePeople(delta);

  controls.update();
  renderer.render(scene, camera);
}

animate();

// ===============================
// 16. МУТОБИҚШАВӢ БА ЭКРАН
// ===============================

window.addEventListener("resize", () => {
  const width = container.clientWidth;
  const height = container.clientHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  renderer.setSize(width, height);
});

// Пинҳон кардани паёми боркунӣ
document.getElementById("loading").style.display = "none";