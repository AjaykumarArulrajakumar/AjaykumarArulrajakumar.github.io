"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { scene } from "@/lib/sceneState";

/* ------------------------------------------------------------------ */
/* Palette                                                             */
/* ------------------------------------------------------------------ */
const NAVY = new THREE.Color("#172b46");
const CREAM = new THREE.Color("#f5f1e8");
const TEAL = new THREE.Color("#397f78");
const TEAL_2 = new THREE.Color("#5fa39b");
const GOLD = new THREE.Color("#d6c6a5");
const GOLD_DEEP = new THREE.Color("#9c7f45");

/* ------------------------------------------------------------------ */
/* Camera stations, one per homepage section (see SECTIONS).           */
/* pos, target, canvas opacity                                         */
/* ------------------------------------------------------------------ */
type Station = { pos: [number, number, number]; target: [number, number, number]; dim: number };
const STATIONS: Station[] = [
  { pos: [0.4, 0.4, 8.8], target: [-3.0, 0.1, 0], dim: 1 }, // hero
  { pos: [0.4, 0.4, 8.8], target: [-3.0, 0.1, 0], dim: 0.75 }, // metrics: globe on the right, as the intro had it
  { pos: [1.6, 1.0, 13.5], target: [-5.4, 0.4, 0], dim: 0.7 }, // stack
  { pos: [0, 0.2, 11.5], target: [0, -0.9, 0], dim: 0.7 }, // pipeline
  { pos: [-1.2, 3.1, 7.2], target: [0.6, 2.5, -3], dim: 0.3 }, // projects
  { pos: [-6.2, 0.6, 6.2], target: [-0.6, 0, 0], dim: 0.18 }, // about
  { pos: [0.2, 7.5, 6.5], target: [0, 0, 0], dim: 0.22 }, // experience
  { pos: [0, 0.1, 7.4], target: [0, 0, 0], dim: 0.5 }, // contact
];

/* Visibility weights of each object group per section. */
/** One background piece per section (Aj, Dec 16: no overlapping animations).
 * 0 hero, 1 metrics, 2 stack, 3 pipeline, 4 work, 5 about, 6 experience, 7 contact. */
const W = {
  globe: [0, 1, 0, 0, 0, 1, 0, 1],
  network: [0, 0, 1, 0, 0, 0, 1, 0],
  tiles: [0, 0, 0, 0, 0, 0, 0, 0],
  bars: [0, 0, 0, 1, 0, 0, 0, 0],
  cylinders: [0, 0, 0, 0, 0, 0, 0, 0],
  dashboards: [0, 0, 0, 0, 1, 0, 0, 0],
  flow: [0, 0, 0, 0, 0, 0, 0, 0],
};

function sample(arr: number[], s: number) {
  const i = Math.max(0, Math.min(arr.length - 1, s));
  const a = Math.floor(i);
  const b = Math.min(arr.length - 1, a + 1);
  const t = i - a;
  const e = t * t * (3 - 2 * t);
  return arr[a] * (1 - e) + arr[b] * e;
}

const tmpV = new THREE.Vector3();
const tmpT = new THREE.Vector3();
const ink = new THREE.Color();

/* ------------------------------------------------------------------ */
/* Camera rig: scroll stations + pointer parallax                      */
/* ------------------------------------------------------------------ */
function CameraRig({ wrap }: { wrap: React.RefObject<HTMLDivElement | null> }) {
  const { camera, size } = useThree();
  const look = useRef(new THREE.Vector3(...STATIONS[0].target));
  useFrame((_, dt) => {
    const s = Math.max(0, Math.min(STATIONS.length - 1, scene.section));
    const a = Math.floor(s);
    const b = Math.min(STATIONS.length - 1, a + 1);
    const t = s - a;
    const e = t * t * (3 - 2 * t);
    const A = STATIONS[a];
    const B = STATIONS[b];
    tmpV.set(...A.pos).lerp(new THREE.Vector3(...B.pos), e);
    tmpT.set(...A.target).lerp(new THREE.Vector3(...B.target), e);
    // narrow screens: pull the off-centre framing back toward the middle
    const f = Math.min(1, size.width / size.height / 1.6);
    tmpT.x *= f;
    tmpV.x *= f;
    if (f < 0.6) tmpV.z += 3;
    // pointer parallax
    const par = scene.reduced ? 0 : 1;
    tmpV.x += scene.px * 0.6 * par;
    tmpV.y += -scene.py * 0.35 * par;
    const k = scene.reduced ? 1 : 1 - Math.pow(0.0016, dt);
    camera.position.lerp(tmpV, k);
    look.current.lerp(tmpT, k);
    camera.lookAt(look.current);
    if (wrap.current) {
      const dim = A.dim * (1 - e) + B.dim * e;
      wrap.current.style.opacity = String(dim);
    }
  });
  return null;
}

/* ------------------------------------------------------------------ */
/* Data globe: fibonacci point sphere + gold orbit rings               */
/* ------------------------------------------------------------------ */
function Globe() {
  const g = useRef<THREE.Group>(null);
  const pts = useRef<THREE.PointsMaterial>(null);
  const count = scene.lite ? 900 : 2200;
  const geo = useMemo(() => {
    const p = new Float32Array(count * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      p.set([Math.cos(th) * r * 1.7, y * 1.7, Math.sin(th) * r * 1.7], i * 3);
    }
    const gg = new THREE.BufferGeometry();
    gg.setAttribute("position", new THREE.BufferAttribute(p, 3));
    return gg;
  }, [count]);
  const rings = useMemo(
    () =>
      [0, 1, 2].map((i) => {
        const c = new THREE.EllipseCurve(0, 0, 2.15 + i * 0.32, 2.15 + i * 0.32, 0, Math.PI * 2);
        return new THREE.BufferGeometry().setFromPoints(c.getPoints(160));
      }),
    [],
  );
  useFrame((_, dt) => {
    if (!g.current) return;
    const w = sample(W.globe, scene.section);
    g.current.visible = w > 0.01;
    g.current.scale.setScalar(0.001 + w);
    if (!scene.reduced) g.current.rotation.y += dt * (0.12 + (1 - w) * 1.2);
    if (pts.current) pts.current.color.copy(ink.copy(NAVY).lerp(CREAM, scene.dark));
  });
  return (
    <group ref={g}>
      <points geometry={geo}>
        <pointsMaterial ref={pts} size={0.035} sizeAttenuation color={NAVY} transparent opacity={0.85} depthWrite={false} />
      </points>
      <mesh>
        <sphereGeometry args={[1.64, 48, 48]} />
        <meshStandardMaterial color={TEAL} transparent opacity={0.08} roughness={0.4} />
      </mesh>
      {rings.map((r, i) => (
        <lineLoop key={i} geometry={r} rotation={[Math.PI / 2 + (i - 1) * 0.45, i * 0.6, 0]}>
          <lineBasicMaterial color={i === 1 ? TEAL : GOLD_DEEP} transparent opacity={0.45} />
        </lineLoop>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Interconnected network nodes around the globe                       */
/* ------------------------------------------------------------------ */
function Network() {
  const g = useRef<THREE.Group>(null);
  const lineMat = useRef<THREE.LineBasicMaterial>(null);
  const nodeMat = useRef<THREE.MeshStandardMaterial>(null);
  const inst = useRef<THREE.InstancedMesh>(null);
  const N = scene.lite ? 36 : 70;
  const { nodes, lines } = useMemo(() => {
    const rnd = mulberry(7);
    const nodes: THREE.Vector3[] = [];
    for (let i = 0; i < N; i++) {
      const u = rnd() * 2 - 1;
      const th = rnd() * Math.PI * 2;
      const r = 2.4 + rnd() * 1.6;
      const s = Math.sqrt(1 - u * u);
      nodes.push(new THREE.Vector3(Math.cos(th) * s * r, u * r * 0.75, Math.sin(th) * s * r));
    }
    const seg: number[] = [];
    nodes.forEach((a, i) => {
      const near = nodes
        .map((b, j) => ({ j, d: a.distanceTo(b) }))
        .filter((x) => x.j !== i)
        .sort((x, y) => x.d - y.d)
        .slice(0, 2);
      near.forEach(({ j }) => seg.push(a.x, a.y, a.z, nodes[j].x, nodes[j].y, nodes[j].z));
    });
    const lines = new THREE.BufferGeometry();
    lines.setAttribute("position", new THREE.Float32BufferAttribute(seg, 3));
    return { nodes, lines };
  }, [N]);
  useEffect(() => {
    if (!inst.current) return;
    const m = new THREE.Matrix4();
    nodes.forEach((p, i) => {
      const s = 0.035 + (i % 5) * 0.012;
      m.compose(p, new THREE.Quaternion(), new THREE.Vector3(s, s, s));
      inst.current!.setMatrixAt(i, m);
    });
    inst.current.instanceMatrix.needsUpdate = true;
  }, [nodes]);
  useFrame((st, dt) => {
    if (!g.current) return;
    const w = sample(W.network, scene.section);
    g.current.visible = w > 0.01;
    g.current.scale.setScalar(0.4 + 0.6 * w);
    if (!scene.reduced) g.current.rotation.y -= dt * 0.05;
    g.current.rotation.x = Math.sin(st.clock.elapsedTime * 0.2) * 0.05;
    if (lineMat.current) {
      lineMat.current.opacity = 0.32 * w;
      lineMat.current.color.copy(ink.copy(TEAL).lerp(GOLD, scene.dark * 0.7));
    }
    if (nodeMat.current) nodeMat.current.opacity = w;
  });
  return (
    <group ref={g}>
      <lineSegments geometry={lines}>
        <lineBasicMaterial ref={lineMat} color={TEAL} transparent opacity={0.3} depthWrite={false} />
      </lineSegments>
      <instancedMesh ref={inst} args={[undefined, undefined, N]}>
        <sphereGeometry args={[1, 12, 12]} />
        <meshStandardMaterial ref={nodeMat} color={TEAL} emissive={TEAL} emissiveIntensity={0.35} transparent />
      </instancedMesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Data particles: ambient drift that becomes a pipeline stream        */
/* ------------------------------------------------------------------ */
const particleVS = /* glsl */ `
  uniform float uTime; uniform float uFlow; uniform float uSize; uniform vec2 uMouse; uniform float uAspect; uniform float uPush;
  attribute vec3 aRand; attribute float aSeed;
  varying float vA; varying float vG;
  vec3 bez(vec3 a, vec3 b, vec3 c, vec3 d, float t){
    float u = 1.0 - t;
    return u*u*u*a + 3.0*u*u*t*b + 3.0*u*t*t*c + t*t*t*d;
  }
  void main(){
    vec3 drift = aRand + vec3(sin(uTime*0.2 + aSeed*6.0), cos(uTime*0.17 + aSeed*4.0), sin(uTime*0.13 + aSeed*5.0)) * 0.35;
    float t = fract(aSeed + uTime * 0.06);
    vec3 lane = vec3(0.0, (fract(aSeed*91.7)-0.5)*0.55, (fract(aSeed*37.1)-0.5)*0.55);
    vec3 flow = bez(vec3(-4.6,-1.2,0.0), vec3(-2.0,1.6,0.5), vec3(2.0,1.6,0.5), vec3(4.4,-1.2,-1.0), t) + lane;
    vec3 p = mix(drift, flow, uFlow);
    // layered parallax: nearer particles follow the pointer more
    float layer = 0.4 + fract(aSeed * 53.0);
    p.xy += uMouse * vec2(0.9, -0.6) * layer * uPush;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    // part around the cursor like a wake
    vec2 ndc = gl_Position.xy / gl_Position.w;
    vec2 d = ndc - uMouse * vec2(1.0, -1.0);
    d.x *= uAspect;
    float L = length(d);
    float f = smoothstep(0.42, 0.0, L) * uPush;
    ndc += (L > 0.0001 ? d / L : vec2(0.0)) * f * 0.16 * vec2(1.0 / uAspect, 1.0);
    gl_Position.xy = ndc * gl_Position.w;
    gl_PointSize = uSize * 0.81;
    vA = 0.35 + 0.65 * fract(aSeed * 7.0);
    vG = floor(fract(aSeed * 311.7) * 16.0);
  }`;
const particleFS = /* glsl */ `
  uniform vec3 uColor; uniform vec3 uColor2; uniform sampler2D uAtlas; uniform float uAlpha;
  varying float vA; varying float vG;
  void main(){
    // 4 x 4 atlas of tiny digits and mini charts
    vec2 cell = vec2(mod(vG, 4.0), floor(vG / 4.0));
    vec2 uv = (cell + vec2(gl_PointCoord.x, gl_PointCoord.y)) / 4.0;
    float a = texture2D(uAtlas, vec2(uv.x, 1.0 - uv.y)).a * (0.55 + 0.45 * vA) * uAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(mix(uColor, uColor2, vA), a);
  }`;

/** Glyph atlas: digits, a percent sign and small chart marks, drawn once. */
function glyphAtlas() {
  const S = 64;
  const c = document.createElement("canvas");
  c.width = c.height = S * 4;
  const x = c.getContext("2d")!;
  x.fillStyle = x.strokeStyle = "#fff";
  x.lineWidth = 5;
  x.lineCap = x.lineJoin = "round";
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.font = "600 40px 'JetBrains Mono Variable', ui-monospace, monospace";
  const marks: ((ox: number, oy: number) => void)[] = [];
  "0123456789%".split("").forEach((ch) => marks.push((ox, oy) => x.fillText(ch, ox + S / 2, oy + S / 2 + 2)));
  // bar chart
  marks.push((ox, oy) => [18, 30, 12, 38].forEach((h, i) => x.fillRect(ox + 12 + i * 11, oy + 52 - h, 7, h)));
  // line chart
  marks.push((ox, oy) => {
    x.beginPath();
    [[10, 44], [22, 34], [32, 40], [44, 22], [54, 16]].forEach(([a, b], i) => (i ? x.lineTo(ox + a, oy + b) : x.moveTo(ox + a, oy + b)));
    x.stroke();
  });
  // pie
  marks.push((ox, oy) => {
    x.beginPath();
    x.arc(ox + 32, oy + 32, 18, 0, Math.PI * 2);
    x.stroke();
    x.beginPath();
    x.moveTo(ox + 32, oy + 32);
    x.arc(ox + 32, oy + 32, 18, -Math.PI / 2, 0.4);
    x.closePath();
    x.fill();
  });
  // scatter dots
  marks.push((ox, oy) => [[16, 44], [26, 30], [36, 38], [46, 20], [50, 34]].forEach(([a, b]) => {
    x.beginPath();
    x.arc(ox + a, oy + b, 3.5, 0, Math.PI * 2);
    x.fill();
  }));
  // trend arrow
  marks.push((ox, oy) => {
    x.beginPath();
    x.moveTo(ox + 14, oy + 46);
    x.lineTo(ox + 48, oy + 18);
    x.moveTo(ox + 34, oy + 18);
    x.lineTo(ox + 48, oy + 18);
    x.lineTo(ox + 48, oy + 32);
    x.stroke();
  });
  marks.slice(0, 16).forEach((m, i) => m((i % 4) * S, Math.floor(i / 4) * S));
  const t = new THREE.CanvasTexture(c);
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

function Particles() {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const n = scene.lite ? 200 : 460;
  const geo = useMemo(() => {
    const rnd = mulberry(3);
    const r = new Float32Array(n * 3);
    const s = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      r.set([(rnd() - 0.5) * 22, (rnd() - 0.5) * 12, (rnd() - 0.5) * 12 - 2], i * 3);
      s[i] = rnd();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(r.slice(), 3));
    g.setAttribute("aRand", new THREE.BufferAttribute(r, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(s, 1));
    return g;
  }, [n]);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uFlow: { value: 0 },
      uSize: { value: 5 },
      uMouse: { value: new THREE.Vector2() },
      uAspect: { value: 1 },
      uPush: { value: 1 },
      uAtlas: { value: glyphAtlas() },
      uAlpha: { value: 0.22 },
      uColor: { value: TEAL.clone() },
      uColor2: { value: GOLD_DEEP.clone() },
    }),
    [],
  );
  useFrame((st, dt) => {
    if (!mat.current) return;
    const u = mat.current.uniforms;
    if (!scene.reduced) u.uTime.value += dt;
    u.uFlow.value += (sample(W.flow, scene.section) - u.uFlow.value) * Math.min(1, dt * 3);
    (u.uColor2.value as THREE.Color).copy(ink.copy(GOLD_DEEP).lerp(GOLD, scene.dark));
    u.uSize.value = st.size.height / 38;
    // faint everywhere; a touch clearer while the pipeline stream runs
    u.uAlpha.value = 0.3 + 0.25 * (u.uFlow.value as number);
    u.uAspect.value = st.size.width / Math.max(1, st.size.height);
    const m = u.uMouse.value as THREE.Vector2;
    const k = scene.reduced ? 0 : Math.min(1, dt * 5);
    m.x += (scene.px - m.x) * k;
    m.y += (scene.py - m.y) * k;
    // full pointer response on the intro, gentle further down
    u.uPush.value = scene.reduced ? 0 : 0.35 + 0.65 * (1 - Math.min(1, scene.section));
  });
  return (
    <points geometry={geo} frustumCulled={false}>
      <shaderMaterial
        ref={mat}
        vertexShader={particleVS}
        fragmentShader={particleFS}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </points>
  );
}

/* ------------------------------------------------------------------ */
/* 3D database cylinders (pipeline source)                             */
/* ------------------------------------------------------------------ */
function Cylinders() {
  const g = useRef<THREE.Group>(null);
  const mats = useRef<THREE.MeshStandardMaterial[]>([]);
  useFrame((st) => {
    if (!g.current) return;
    const w = sample(W.cylinders, scene.section);
    g.current.scale.setScalar(0.001 + w);
    g.current.visible = w > 0.01;
    if (!scene.reduced) g.current.rotation.y = st.clock.elapsedTime * 0.25;
    mats.current.forEach((m, i) => m && m.color.copy(ink.copy(i % 2 ? TEAL : NAVY).lerp(i % 2 ? TEAL_2 : GOLD, scene.dark)));
  });
  return (
    <group ref={g} position={[-4.6, -1.4, 0]}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, i * 0.52, 0]}>
          <cylinderGeometry args={[0.7, 0.7, 0.42, 48]} />
          <meshStandardMaterial
            ref={(m) => {
              if (m) mats.current[i] = m;
            }}
            color={i % 2 ? TEAL : NAVY}
            roughness={0.35}
            metalness={0.15}
          />
        </mesh>
      ))}
      <mesh position={[0, 1.31, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.45, 0.62, 48]} />
        <meshBasicMaterial color={GOLD} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Animated / morphing analytical bar chart                            */
/* ------------------------------------------------------------------ */
function Bars() {
  const g = useRef<THREE.Group>(null);
  const bars = useRef<THREE.Mesh[]>([]);
  const h = useRef<number[]>(Array(8).fill(0.2));
  useFrame((st, dt) => {
    if (!g.current) return;
    const w = sample(W.bars, scene.section);
    g.current.visible = w > 0.01;
    g.current.scale.setScalar(0.001 + w);
    const t = scene.reduced ? 0 : st.clock.elapsedTime;
    const target = scene.bars;
    for (let i = 0; i < 8; i++) {
      const goal = target
        ? (target[i % target.length] ?? 0.1) * 2.4 + 0.08
        : 0.6 + 0.45 * Math.sin(t * 0.9 + i * 0.8) + 0.25 * Math.sin(t * 0.37 + i * 1.9);
      h.current[i] += (goal - h.current[i]) * Math.min(1, dt * 4);
      const m = bars.current[i];
      if (m) {
        m.scale.y = Math.max(0.05, h.current[i]);
        m.position.y = m.scale.y / 2;
      }
    }
  });
  return (
    <group ref={g} position={[4.4, -1.4, -1.6]} rotation={[0, -0.5, 0]}>
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh
          key={i}
          ref={(m) => {
            if (m) bars.current[i] = m;
          }}
          position={[(i - 3.5) * 0.36, 0.5, 0]}
        >
          <boxGeometry args={[0.24, 1, 0.24]} />
          <meshStandardMaterial
            color={target3(i)}
            roughness={0.3}
            metalness={0.1}
            emissive={target3(i)}
            emissiveIntensity={0.12}
          />
        </mesh>
      ))}
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.4, 0.9]} />
        <meshBasicMaterial color={GOLD} transparent opacity={0.55} />
      </mesh>
    </group>
  );
}
const target3 = (i: number) => (i % 3 === 0 ? GOLD_DEEP : i % 3 === 1 ? TEAL : TEAL_2);

/* ------------------------------------------------------------------ */
/* Floating glassmorphism dashboards (canvas-drawn mini charts)        */
/* ------------------------------------------------------------------ */
function makeDashTexture(kind: number) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 320;
  const x = c.getContext("2d")!;
  x.fillStyle = "rgba(255,253,248,0.55)";
  roundRect(x, 0, 0, 512, 320, 36);
  x.fill();
  x.strokeStyle = "rgba(255,255,255,0.9)";
  x.lineWidth = 3;
  x.stroke();
  x.fillStyle = "#172b46";
  x.globalAlpha = 0.85;
  roundRect(x, 32, 30, 120, 14, 7);
  x.fill();
  x.globalAlpha = 0.35;
  roundRect(x, 32, 54, 80, 10, 5);
  x.fill();
  x.globalAlpha = 1;
  if (kind === 0) {
    x.strokeStyle = "#397f78";
    x.lineWidth = 7;
    x.lineJoin = "round";
    x.beginPath();
    [0.7, 0.62, 0.66, 0.5, 0.42, 0.46, 0.3, 0.24].forEach((v, i) => {
      const px = 40 + i * 62;
      const py = 90 + v * 200;
      if (i) x.lineTo(px, py);
      else x.moveTo(px, py);
    });
    x.stroke();
  } else if (kind === 1) {
    [0.55, 0.8, 0.4, 0.95, 0.65, 0.75].forEach((v, i) => {
      x.fillStyle = i % 2 ? "#397f78" : "#9c7f45";
      roundRect(x, 46 + i * 74, 290 - v * 190, 44, v * 190, 8);
      x.fill();
    });
  } else {
    const seg = [0.46, 0.3, 0.24];
    let a = -Math.PI / 2;
    seg.forEach((v, i) => {
      x.strokeStyle = ["#172b46", "#397f78", "#d6c6a5"][i];
      x.lineWidth = 34;
      x.beginPath();
      x.arc(256, 190, 86, a, a + v * Math.PI * 2 - 0.05);
      x.stroke();
      a += v * Math.PI * 2;
    });
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function Dashboards() {
  const g = useRef<THREE.Group>(null);
  const items = useRef<THREE.Mesh[]>([]);
  const tex = useMemo(() => [0, 1, 2].map(makeDashTexture), []);
  const layout: [number, number, number][] = [
    [-1.9, 2.6, -2.6],
    [1.2, 3.2, -3.4],
    [3.4, 2.1, -2.2],
  ];
  useFrame((st) => {
    if (!g.current) return;
    const w = sample(W.dashboards, scene.section);
    g.current.visible = w > 0.01;
    const t = scene.reduced ? 0 : st.clock.elapsedTime;
    items.current.forEach((m, i) => {
      if (!m) return;
      m.position.y = layout[i][1] + Math.sin(t * 0.8 + i * 2) * 0.12;
      m.rotation.y = -0.25 + i * 0.22 + Math.sin(t * 0.3 + i) * 0.06;
      (m.material as THREE.MeshBasicMaterial).opacity = w;
      m.scale.setScalar(0.6 + 0.4 * w);
    });
  });
  return (
    <group ref={g}>
      {layout.map((p, i) => (
        <mesh
          key={i}
          position={p}
          ref={(m) => {
            if (m) items.current[i] = m;
          }}
        >
          <planeGeometry args={[2.4, 1.5]} />
          <meshBasicMaterial map={tex[i]} transparent depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Root                                                                */
/* ------------------------------------------------------------------ */
/** Keep the full-screen canvas under about 2.4 million pixels: on large high-dpi screens a bigger
 * buffer plus the page's own layers can exhaust GPU memory, and Chrome then paints black tiles. */
function maxDpr(): number {
  if (typeof window === "undefined") return 1;
  const px = window.innerWidth * window.innerHeight;
  const cap = Math.sqrt(2_400_000 / Math.max(1, px));
  return Math.max(0.75, Math.min(window.devicePixelRatio || 1, scene.lite ? 1.25 : 1.5, cap));
}

export default function Scene() {
  const wrap = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={wrap}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] transition-opacity duration-700"
      style={{ opacity: 0 }}
    >
      <Canvas
        dpr={maxDpr()}
        camera={{ position: STATIONS[0].pos, fov: 42, near: 0.1, far: 80 }}
        gl={{ antialias: !scene.lite, alpha: true, powerPreference: "high-performance" }}
        frameloop="always"
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          // if the GPU drops the context, hide the layer instead of showing a dead (black) canvas
          const c = gl.domElement;
          c.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            if (wrap.current) wrap.current.style.visibility = "hidden";
          });
          c.addEventListener("webglcontextrestored", () => {
            if (wrap.current) wrap.current.style.visibility = "";
          });
        }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[4, 6, 5]} intensity={1.6} />
        <hemisphereLight args={["#fffdf8", "#d6c6a5", 0.6]} />
        <CameraRig wrap={wrap} />
        <Globe />
        <Network />
        <Particles />
        <Cylinders />
        <Bars />
        <Dashboards />
      </Canvas>
    </div>
  );
}

/* ------------------------------------------------------------------ */
function mulberry(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function roundRect(x: CanvasRenderingContext2D, X: number, Y: number, w: number, h: number, r: number) {
  x.beginPath();
  x.moveTo(X + r, Y);
  x.arcTo(X + w, Y, X + w, Y + h, r);
  x.arcTo(X + w, Y + h, X, Y + h, r);
  x.arcTo(X, Y + h, X, Y, r);
  x.arcTo(X, Y, X + w, Y, r);
  x.closePath();
}
