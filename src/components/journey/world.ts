import * as THREE from "three";

export const STATION_GAP = 20;
const COLORS = [0x91a0ff, 0x9b85ec, 0x66ceef, 0xe091db, 0xa2aaff, 0x8abde9];
const TAU = Math.PI * 2;
const SEGMENTS = 192;
const SIDES = 16;

function curve(t: number, variant: number, phase: number) {
  const turns = variant === 0 || variant === 3 ? 2 : 1;
  const folds = [3, 3, 5, 5, 4, 2][variant];
  const wave = t * folds + phase;
  const radius = 2.12 + 0.68 * Math.cos(wave) + 0.18 * Math.cos(2 * wave);
  return new THREE.Vector3(
    radius * Math.cos(t * turns),
    radius * Math.sin(t * turns) * (variant === 4 ? 0.72 : 0.92),
    0.98 * Math.sin(wave),
  );
}

function ribbon(variant: number) {
  const positions: number[] = [];
  const indices: number[] = [];
  const viewAxis = new THREE.Vector3(0, 0, 1);
  for (let i = 0; i <= SEGMENTS; i++) {
    const t = i / SEGMENTS * TAU;
    const center = curve(t, variant, 0);
    const tangent = curve(t + 0.001, variant, 0).sub(curve(t - 0.001, variant, 0)).normalize();
    const outward = viewAxis.clone().cross(tangent).normalize();
    const vertical = tangent.clone().cross(outward).normalize();
    const twist = t * (variant % 3 + 1) - 0.35;
    const across = outward.clone().multiplyScalar(Math.cos(twist)).addScaledVector(vertical, Math.sin(twist));
    const depth = tangent.clone().cross(across);
    const width = 0.34 + 0.15 * Math.sin(t * 3 + 0.6);
    for (let j = 0; j <= SIDES; j++) {
      const angle = j / SIDES * TAU;
      const point = center.clone().addScaledVector(across, width * Math.cos(angle))
        .addScaledVector(depth, 0.115 * Math.sin(angle));
      positions.push(point.x, point.y, point.z);
      if (i === SEGMENTS || j === SIDES) continue;
      const a = i * (SIDES + 1) + j;
      const b = a + SIDES + 1;
      indices.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function lightStage(renderer: THREE.WebGLRenderer) {
  const studio = new THREE.Scene();
  studio.background = new THREE.Color(0x141829);
  const cards: [number, number, number, number, number, number][] = [
    [1, 5, 5, 8, 3, 0xe6e9ff], [-4, -2, 3, 1.4, 7, 0x697cff],
    [5, 2, -2, 2, 7, 0xc6b3ff], [0, -4, 0, 9, 2, 0xa3d3ff],
    [2, 1, 6, 0.4, 8, 0xffffff],
  ];
  for (const [x, y, z, width, height, color] of cards) {
    const card = new THREE.Mesh(
      new THREE.PlaneGeometry(width, height),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(3), side: THREE.DoubleSide }),
    );
    card.position.set(x, y, z);
    card.lookAt(0, 0, 0);
    studio.add(card);
  }
  const pmrem = new THREE.PMREMGenerator(renderer);
  const reflection = pmrem.fromScene(studio, 0.075, 0.1, 30, { size: 128 });
  disposeWorld(studio);
  pmrem.dispose();
  return reflection;
}

function makeStation(index: number) {
  const color = COLORS[index];
  const station = new THREE.Group();
  station.position.z = -index * STATION_GAP;
  const sculpture = new THREE.Mesh(ribbon(index), new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color).lerp(new THREE.Color(0xdde3f8), 0.56),
    metalness: 0.87,
    roughness: 0.24,
    clearcoat: 0.92,
    clearcoatRoughness: 0.15,
    iridescence: 0.35,
    iridescenceIOR: 1.38,
    iridescenceThicknessRange: [120, 310],
    side: THREE.DoubleSide,
  }));
  for (let strand = 0; strand < 4; strand++) {
    const points = Array.from({ length: 181 }, (_, i) => {
      const t = i / 180 * TAU;
      const point = curve(t, index, 0.32 + strand * 0.28);
      return point.multiplyScalar(1.13 + strand * 0.085);
    });
    const filament = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(points),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.26 - strand * 0.04 }),
    );
    sculpture.add(filament);
  }
  station.add(sculpture);
  return { station, sculpture };
}

function dust() {
  const points: number[] = [];
  for (let i = 0; i < 1650; i++) {
    points.push(Math.sin(i * 71.83) * (5 + i % 23), Math.cos(i * 27.47) * 11, -113 + (i * 37 % 1320) / 10);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
  return new THREE.Points(geometry, new THREE.PointsMaterial({
    color: 0x9ba9e6, size: 0.045, transparent: true, opacity: 0.56, depthWrite: false,
  }));
}

export function buildWorld(renderer: THREE.WebGLRenderer) {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x101021, 0.037);
  const reflection = lightStage(renderer);
  scene.environment = reflection.texture;
  scene.environmentIntensity = 1.45;
  const sculptures = COLORS.map((_, index) => makeStation(index));
  const key = new THREE.DirectionalLight(0xd5dbff, 2.1);
  key.position.set(-4, 7, 6);
  scene.add(key, dust(), ...sculptures.map(({ station }) => station));
  return { scene, reflection, sculptures };
}

export function disposeWorld(scene: THREE.Scene) {
  scene.traverse((object) => {
    if (object instanceof THREE.Mesh || object instanceof THREE.Points || object instanceof THREE.Line) {
      object.geometry.dispose();
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material) => material.dispose());
    }
  });
}
