/**
 * The serum bottle in 3D, drawn over the flat one in each hero ad.
 *
 * One hidden WebGL renderer draws the bottle and copies it into a canvas inside
 * each frame, so the frames keep clipping, scaling and sliding it as before.
 * Units match AdFrame's drawing: 180 x 320, bottle standing on its origin.
 * It only draws while something moves.
 */
import {
  BackSide,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  NeutralToneMapping,
  PerspectiveCamera,
  Path,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  WebGLRenderer,
} from 'three';

const WIDTH = 180;
const HEIGHT = 320;
const FOV = 16;

/** How each version is lit: key light colour, strength and direction, and the room's level. */
const LIGHTS = {
  hook: { key: 'white', power: 1.5, from: [-1, 0.7, 0.55], room: 0.8 },
  light: { key: 'coral-warm', power: 2.6, from: [1.2, 0.5, 0.4], room: 0.62 },
  concept: { key: 'white', power: 1.5, from: [-1, 0.9, 0.55], room: 0.8 },
  scene: { key: 'white', power: 1.9, from: [-0.8, 1.4, 0.5], room: 0.6 },
  ending: { key: 'white', power: 1.7, from: [-1.3, 0.6, 0.3], room: 0.5 },
} as const;

type Version = keyof typeof LIGHTS;

const token = (name: string) =>
  new Color(getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim());

function lathe(draw: (path: Path) => void) {
  const path = new Path();
  draw(path);
  return new LatheGeometry(path.getPoints(14), 72);
}

function labelTexture() {
  const canvas = document.createElement('canvas');
  // The label wraps all the way round: 178 x 38 units.
  const scale = 10;
  canvas.width = 178 * scale;
  canvas.height = 38 * scale;
  const context = canvas.getContext('2d')!;
  context.scale(scale, scale);
  const fill = (color: Color, x: number, y: number, w: number, h: number) => {
    context.fillStyle = `#${color.getHexString()}`;
    context.fillRect(x, y, w, h);
  };
  fill(token('jet'), 0, 0, 178, 38);
  // Same three lines as the drawing, centred on the front.
  fill(token('white'), 89 - 21, 9, 25, 4);
  fill(token('silver'), 89 - 21, 18, 38, 1.6);
  fill(token('silver'), 89 - 21, 23, 31, 1.6);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function makeBottle() {
  const bottle = new Group();
  const add = (geometry: LatheGeometry | CylinderGeometry, material: MeshPhysicalMaterial) =>
    bottle.add(new Mesh(geometry, material));

  const glass = new MeshPhysicalMaterial({
    color: token('white').lerp(token('silver'), 0.3),
    roughness: 0.3,
    clearcoat: 1,
    clearcoatRoughness: 0.14,
  });
  const cap = new MeshPhysicalMaterial({ color: token('coral'), roughness: 0.38, clearcoat: 0.5, clearcoatRoughness: 0.2 });
  const rubber = new MeshPhysicalMaterial({ color: token('silver'), roughness: 0.6 });
  const label = new MeshPhysicalMaterial({ map: labelTexture(), roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.3 });

  add(
    lathe((p) => {
      p.moveTo(0, 0);
      p.lineTo(20, 0);
      p.quadraticCurveTo(28, 0, 28, 8);
      p.lineTo(28, 64);
      p.quadraticCurveTo(28, 79, 10, 82);
      p.lineTo(10, 88);
    }),
    glass,
  );
  add(
    lathe((p) => {
      p.moveTo(0, 87);
      p.lineTo(10.6, 87);
      p.quadraticCurveTo(12, 87, 12, 88.4);
      p.lineTo(12, 107.6);
      p.quadraticCurveTo(12, 109, 10.6, 109);
      p.lineTo(0, 109);
    }),
    cap,
  );
  add(
    lathe((p) => {
      p.moveTo(7, 108);
      p.lineTo(7, 119);
      p.quadraticCurveTo(7, 127, 0, 127);
    }),
    rubber,
  );
  // Starts at the back, so the seam is hidden and the texture's centre faces front.
  const wrap = new CylinderGeometry(28.25, 28.25, 38, 96, 1, true, -Math.PI);
  wrap.translate(0, 37, 0);
  add(wrap, label);
  return bottle;
}

/** A dim room with two tall softboxes: they become the streaks on the glass. */
function makeRoom(renderer: WebGLRenderer) {
  const room = new Scene();
  room.add(new Mesh(new SphereGeometry(50, 32, 16), new MeshBasicMaterial({ color: new Color(0.4, 0.41, 0.44), side: BackSide })));
  const softbox = (x: number, z: number, width: number, level: number) => {
    const box = new Mesh(new PlaneGeometry(width, 46), new MeshBasicMaterial({ color: new Color(level, level, level) }));
    box.position.set(x, 6, z);
    box.lookAt(0, 0, 0);
    room.add(box);
  };
  softbox(-24, 20, 9, 7);
  softbox(32, 6, 5, 4);
  // A dark card at each side gives the pale bottle an edge.
  softbox(-32, -6, 26, 0.05);
  softbox(26, -20, 34, 0.05);
  const generator = new PMREMGenerator(renderer);
  const { texture } = generator.fromScene(room, 0.015);
  generator.dispose();
  return texture;
}

export function mountBottle(stage: HTMLElement) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const renderer = new WebGLRenderer({
    alpha: true,
    antialias: true,
    // Without a real graphics chip this throws, and the drawing stays.
    failIfMajorPerformanceCaveat: true,
    preserveDrawingBuffer: true,
  });
  renderer.toneMapping = NeutralToneMapping;

  const scene = new Scene();
  scene.environment = makeRoom(renderer);
  const camera = new PerspectiveCamera(FOV, WIDTH / HEIGHT, 100, 3000);
  camera.position.z = HEIGHT / 2 / Math.tan((FOV * Math.PI) / 360);
  const key = new DirectionalLight();
  scene.add(key, key.target);

  // Outer group: where the drawing puts the bottle. Inner: turns about its middle.
  const place = new Group();
  const turn = new Group();
  const bottle = makeBottle();
  turn.position.y = 55;
  bottle.position.y = -55;
  turn.add(bottle);
  place.add(turn);
  scene.add(place);

  const colors: Record<string, Color> = { white: token('white'), 'coral-warm': token('white').lerp(token('coral'), 0.35) };

  const views = [...stage.querySelectorAll<HTMLElement>('[data-frame]')].map((frame) => {
    const canvas = document.createElement('canvas');
    canvas.className = 'stage-bottle';
    canvas.setAttribute('aria-hidden', 'true');
    frame.append(canvas);
    const version = frame.querySelector('svg')!.classList.value.match(/ad-(\w+)/)![1] as Version;
    const drawn = frame.querySelector<SVGGElement>('.ad-bottle')!.parentNode as SVGGElement;
    const { a, b, e, f } = drawn.transform.baseVal.consolidate()!.matrix;
    return {
      canvas,
      context: canvas.getContext('2d')!,
      light: LIGHTS[version],
      x: e - WIDTH / 2,
      y: HEIGHT / 2 - f,
      scale: Math.hypot(a, b),
      roll: -Math.atan2(b, a),
      yaw: 0,
      pitch: 0,
      yawSpeed: 0,
      pitchSpeed: 0,
    };
  });

  function draw(view: (typeof views)[number]) {
    place.position.set(view.x, view.y, 0);
    place.rotation.z = view.roll;
    place.scale.setScalar(view.scale);
    turn.rotation.set(view.pitch, view.yaw, 0);
    const { light } = view;
    key.color.copy(colors[light.key]);
    key.intensity = light.power;
    key.position.set(light.from[0], light.from[1], light.from[2]);
    scene.environmentIntensity = light.room;
    // Turning the room further than the bottle makes the light slide over the glass.
    scene.environmentRotation.set(0, view.yaw * 1.6, 0);
    renderer.render(scene, camera);
    view.context.clearRect(0, 0, view.canvas.width, view.canvas.height);
    view.context.drawImage(renderer.domElement, 0, 0);
  }

  function resize() {
    const { offsetWidth, offsetHeight } = views[0].canvas;
    if (!offsetWidth) return;
    const ratio = Math.min(devicePixelRatio, 2);
    renderer.setPixelRatio(1);
    renderer.setSize(Math.round(offsetWidth * ratio), Math.round(offsetHeight * ratio), false);
    for (const view of views) {
      view.canvas.width = renderer.domElement.width;
      view.canvas.height = renderer.domElement.height;
      draw(view);
    }
  }

  let active = [...stage.querySelectorAll('button')].findIndex((button) => button.getAttribute('aria-pressed') === 'true');
  const pointer = { x: 0, y: 0 };
  let running = false;
  let previous = 0;

  function tick(now: number) {
    const elapsed = Math.min((now - previous) / 1000, 0.05);
    previous = now;
    running = false;
    views.forEach((view, i) => {
      const yaw = i === active ? pointer.x * 0.55 : 0;
      const pitch = i === active ? pointer.y * 0.16 : 0;
      const rest = Math.abs(yaw - view.yaw) + Math.abs(pitch - view.pitch) + Math.abs(view.yawSpeed) + Math.abs(view.pitchSpeed);
      if (rest < 0.002) return;
      for (let left = elapsed; left > 0; left -= 0.004) {
        const dt = Math.min(left, 0.004);
        view.yawSpeed += (70 * (yaw - view.yaw) - 10 * view.yawSpeed) * dt;
        view.pitchSpeed += (70 * (pitch - view.pitch) - 12 * view.pitchSpeed) * dt;
        view.yaw += view.yawSpeed * dt;
        view.pitch += view.pitchSpeed * dt;
      }
      draw(view);
      running = true;
    });
    if (running) requestAnimationFrame(tick);
  }

  function wake() {
    if (running || reduced.matches || !stage.classList.contains('has-bottle')) return;
    running = true;
    previous = performance.now();
    requestAnimationFrame(tick);
  }

  /** A push, so the bottle swings round and settles. */
  function swing(index: number) {
    if (reduced.matches) return;
    active = index;
    views[index].yawSpeed += 9;
    wake();
  }

  // The bottle turns towards the pointer anywhere in the section around the stage.
  const area = stage.closest('section') ?? stage;
  area.addEventListener('pointermove', (event) => {
    const box = stage.getBoundingClientRect();
    const clamp = (value: number) => Math.min(Math.max(value, -1), 1);
    pointer.x = clamp((event.clientX - box.left - box.width / 2) / box.width);
    pointer.y = clamp((event.clientY - box.top - box.height / 2) / box.height);
    wake();
  });
  area.addEventListener('pointerleave', () => {
    pointer.x = pointer.y = 0;
    wake();
  });
  stage.addEventListener('ad:play', (event) => swing((event as CustomEvent<number>).detail));

  const show = () => stage.classList.toggle('has-bottle', !reduced.matches);
  reduced.addEventListener('change', show);
  // If the graphics context is lost, the drawing comes back.
  renderer.domElement.addEventListener('webglcontextlost', () => {
    reduced.removeEventListener('change', show);
    stage.classList.remove('has-bottle');
  });

  resize();
  new ResizeObserver(resize).observe(views[0].canvas);
  show();
  swing(active);
}
