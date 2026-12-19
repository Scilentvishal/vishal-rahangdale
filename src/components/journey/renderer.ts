import * as THREE from "three";
import { chapters, MOBILE_JOURNEY_QUERY } from "./chapters";
import { buildWorld, disposeWorld, STATION_GAP } from "./world";

function readProgress(sections: HTMLElement[]) {
  const active = Math.max(0, sections.findLastIndex((section) => section.getBoundingClientRect().top <= 0));
  const next = sections[active + 1];
  if (!next) return active;
  const start = sections[active].getBoundingClientRect().top;
  const distance = next.getBoundingClientRect().top - start;
  return active + THREE.MathUtils.smoothstep(-start / Math.max(1, distance), 0.37, 0.96);
}

export function mountJourney(mount: HTMLDivElement, onUnavailable: () => void) {
  const coarsePointer = matchMedia("(pointer: coarse)");
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !coarsePointer.matches, powerPreference: "low-power" });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const { scene, reflection, sculptures } = buildWorld(renderer);
  const camera = new THREE.PerspectiveCamera(48, 1, 0.15, 75);
  const sections = chapters.map(({ id }) => document.getElementById(id)!);
  const aim = new THREE.Vector3();
  const pointer = new THREE.Vector2();
  const offset = new THREE.Vector2();
  const darkScheme = matchMedia("(prefers-color-scheme: dark)");
  const layout = matchMedia(MOBILE_JOURNEY_QUERY);
  const windows = sections.map((section) => section.querySelector<HTMLDivElement>(".chapter-scene")!);
  const compactLandscape = matchMedia("(max-height: 520px) and (orientation: landscape)");
  let frame = 0;
  let available = true;
  let current = readProgress(sections);
  let target = current;
  let stage: HTMLElement = mount;
  let desktopScale = 1;
  mount.append(renderer.domElement);

  function draw() {
    frame = 0;
    if (!available || document.hidden) return;
    current = THREE.MathUtils.lerp(current, target, 0.16);
    offset.lerp(pointer, 0.14);
    const stacked = layout.matches;
    const aspect = camera.aspect;
    const narrowFit = THREE.MathUtils.clamp(aspect / 1.55, 0.58, 1);
    const shortFit = compactLandscape.matches ? 0.82 : 1;
    const lateral = THREE.MathUtils.clamp(3.6 * aspect / 1.6, 2.6, 4.7);
    const z = -current * STATION_GAP;
    const arc = Math.sin(current * Math.PI * 2);
    sculptures.forEach(({ station, sculpture }, index) => {
      const travel = current - index;
      station.position.x = stacked ? 0 : (index % 2 ? -lateral : lateral);
      station.position.y = stacked ? 0.2 : 0.35;
      sculpture.scale.setScalar(stacked ? 1.12 * narrowFit : 1.13 * shortFit * desktopScale);
      sculpture.rotation.set(0.32 + travel * 0.34, -0.38 + travel * 0.55, -0.19 + travel * 0.17);
    });
    camera.position.set(arc * 1.05 + offset.x * 0.78, 0.5 + offset.y * 0.56, z + (stacked ? 10.6 : 11));
    aim.set(arc * 0.16, stacked ? 0.12 : 0.34, z);
    camera.lookAt(aim);
    renderer.render(scene, camera);
    if (Math.abs(target - current) > 0.001 || offset.distanceTo(pointer) > 0.004) invalidate();
  }

  function invalidate() {
    if (!frame && available && !document.hidden) frame = requestAnimationFrame(draw);
  }

  function updateScroll() {
    if (layout.matches) {
      const line = Math.min(innerHeight * 0.23, 125);
      const selected = Math.max(0, sections.findLastIndex((section) => section.getBoundingClientRect().top <= line));
      const focus = innerHeight * 0.42;
      const nextStage = windows[selected];
      const rect = nextStage.getBoundingClientRect();
      const shift = THREE.MathUtils.clamp((focus - rect.top - rect.height / 2) / innerHeight, -0.55, 0.55);
      target = selected + shift * 0.14;
      if (stage !== nextStage) {
        stage = nextStage;
        stage.append(renderer.domElement);
        current = target;
        fitStage();
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
          renderer.domElement.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 280, easing: "ease-out" });
        }
      }
    } else {
      target = readProgress(sections);
      if (stage !== mount) {
        stage = mount;
        stage.append(renderer.domElement);
        current = target;
        fitStage();
      }
    }
    invalidate();
  }

  function fitStage() {
    const { clientWidth, clientHeight } = stage;
    if (!clientWidth || !clientHeight) return;
    camera.aspect = clientWidth / clientHeight;
    desktopScale = clientWidth >= 1740 ? THREE.MathUtils.clamp(1300 / clientHeight, 0.76, 1) : 1;
    camera.fov = layout.matches ? 43 : 45;
    camera.updateProjectionMatrix();
    const lowCost = coarsePointer.matches || layout.matches;
    const pixelBudget = lowCost ? 950_000 : 2_600_000;
    const pixelRatio = Math.min(devicePixelRatio, lowCost ? 1 : 1.35, Math.sqrt(pixelBudget / (clientWidth * clientHeight)));
    renderer.setDrawingBufferSize(clientWidth, clientHeight, pixelRatio);
  }

  function updateTheme() {
    const theme = document.documentElement.dataset.theme;
    const dark = theme ? theme === "dark" : darkScheme.matches;
    const color = dark ? 0x101021 : 0xd5d9eb;
    renderer.toneMappingExposure = dark ? 1.12 : 0.88;
    (scene.fog as THREE.FogExp2).color.setHex(color);
    invalidate();
  }

  function updatePointer(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    pointer.set(event.clientX / innerWidth * 2 - 1, 1 - event.clientY / innerHeight * 2);
    invalidate();
  }

  function contextLost() {
    available = false;
    cancelAnimationFrame(frame);
    renderer.domElement.hidden = true;
    onUnavailable();
  }

  const themeObserver = new MutationObserver(updateTheme);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const sizeObserver = new ResizeObserver(() => {
    updateScroll();
    fitStage();
  });
  sizeObserver.observe(mount);
  sections.forEach((section) => sizeObserver.observe(section));
  windows.forEach((window) => sizeObserver.observe(window));
  addEventListener("scroll", updateScroll, { passive: true });
  addEventListener("pointermove", updatePointer, { passive: true });
  document.addEventListener("visibilitychange", invalidate);
  darkScheme.addEventListener("change", updateTheme);
  renderer.domElement.addEventListener("webglcontextlost", contextLost);
  updateTheme();
  updateScroll();
  fitStage();

  return () => {
    available = false;
    cancelAnimationFrame(frame);
    themeObserver.disconnect();
    sizeObserver.disconnect();
    removeEventListener("scroll", updateScroll);
    removeEventListener("pointermove", updatePointer);
    document.removeEventListener("visibilitychange", invalidate);
    darkScheme.removeEventListener("change", updateTheme);
    renderer.domElement.removeEventListener("webglcontextlost", contextLost);
    disposeWorld(scene);
    reflection.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
  };
}
