"use client";
import { useMemo, useRef, useLayoutEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { pointer, scrollState } from "@/lib/input";

export type Quality = "high" | "low";
const damp = THREE.MathUtils.damp;
const smooth = (a: number, b: number, x: number) => { const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/* soft fresnel rim around the core */
const fresnel = {
  vertexShader: `varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `varying vec3 vN; varying vec3 vV; uniform vec3 uColor; uniform float uI; void main(){ float f = pow(1. - abs(dot(vN, vV)), 2.6); gl_FragColor = vec4(uColor, f*uI); }`,
};

function Core({ quality, reduced }: { quality: Quality; reduced: boolean }) {
  const root = useRef<THREE.Group>(null!);
  const inner = useRef<THREE.Group>(null!);
  const rings = useRef<(THREE.Mesh | null)[]>([]);
  const glow = useRef<THREE.MeshBasicMaterial>(null!);
  const rim = useRef<THREE.ShaderMaterial>(null!);
  const lightA = useRef<THREE.PointLight>(null!);
  const lightB = useRef<THREE.PointLight>(null!);
  const orbit = useRef<THREE.InstancedMesh>(null!);
  const pts = useRef<THREE.Points>(null!);
  const shards = useRef<THREE.Group>(null!);
  const { viewport, gl } = useThree();
  const speed = reduced ? 0 : 1;

  const particleCount = quality === "high" ? 1400 : 380;
  const particles = useMemo(() => {
    const pos = new Float32Array(particleCount * 3), col = new Float32Array(particleCount * 3);
    const c1 = new THREE.Color("#ffffff"), c2 = new THREE.Color("#7c5cff"), c3 = new THREE.Color("#4d7cff");
    for (let i = 0; i < particleCount; i++) {
      const r = 3.2 + Math.pow(Math.random(), 0.7) * 8, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
      pos.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th) * 0.7, r * Math.cos(ph)], i * 3);
      const c = Math.random() < 0.7 ? c1 : Math.random() < 0.6 ? c2 : c3; col.set([c.r, c.g, c.b], i * 3);
    }
    return { pos, col };
  }, [particleCount]);
  const sprite = useMemo(() => {
    const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d")!;
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.35, "rgba(255,255,255,.35)"); g.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
  }, []);

  const ORBIT_N = quality === "high" ? 64 : 36;
  useLayoutEffect(() => {
    const m = new THREE.Object3D();
    for (let i = 0; i < ORBIT_N; i++) {
      const a = (i / ORBIT_N) * Math.PI * 2; m.position.set(Math.cos(a) * 3.15, 0, Math.sin(a) * 3.15); m.rotation.set(0, -a, 0);
      m.scale.set(0.035, i % 4 === 0 ? 0.2 : 0.07, 0.035); m.updateMatrix(); orbit.current.setMatrixAt(i, m.matrix);
    }
    orbit.current.instanceMatrix.needsUpdate = true;
  }, [ORBIT_N]);

  const ringDefs = [
    { r: 1.62, t: 0.028, tilt: [1.15, 0.2, 0], spd: 0.32 },
    { r: 2.1, t: 0.05, tilt: [0.35, 0.9, 0.4], spd: -0.22 },
    { r: 2.62, t: 0.022, tilt: [-0.9, 0.3, 1.1], spd: 0.14 },
  ];
  const shardDefs = useMemo(() => Array.from({ length: 7 }, (_, i) => ({ a: (i / 7) * Math.PI * 2, r: 2.3 + (i % 3) * 0.35, y: (Math.random() - 0.5) * 2.2, s: 0.07 + Math.random() * 0.09, spd: 0.2 + Math.random() * 0.4 })), []);

  const mp = useRef({ x: 0, y: 0 });
  useFrame((state, dt) => {
    dt = Math.min(dt, 0.05);
    const t = state.clock.elapsedTime * speed;
    const p = Math.min(1, scrollState.progress);
    const e = smooth(0, 1, p);
    // cinematic smoothing of pointer
    mp.current.x = damp(mp.current.x, reduced ? 0 : pointer.x, 2.6, dt);
    mp.current.y = damp(mp.current.y, reduced ? 0 : pointer.y, 2.6, dt);
    const { x: mx, y: my } = mp.current;

    // placement — right of centre on landscape, centred & smaller on portrait
    const landscape = viewport.width / viewport.height > 1.05;
    const baseX = landscape ? viewport.width * 0.17 : 0;
    const baseY = landscape ? 0.05 : viewport.height * 0.02;
    const baseS = landscape ? Math.min(1.12, viewport.height / 6.4) : Math.min(0.5, viewport.width / 9);
    root.current.position.x = damp(root.current.position.x, baseX + mx * 0.35 - e * baseX * 0.9, 3, dt);
    root.current.position.y = damp(root.current.position.y, baseY + my * 0.22 + e * 0.8, 3, dt);
    root.current.scale.setScalar(damp(root.current.scale.x, baseS * (1 + e * 0.9), 3, dt));

    // rotation: idle drift + pointer influence + scroll twist
    inner.current.rotation.y = damp(inner.current.rotation.y, t * 0.12 + mx * 0.55 + e * Math.PI * 0.8, 2.5, dt);
    inner.current.rotation.x = damp(inner.current.rotation.x, Math.sin(t * 0.2) * 0.12 - my * 0.35 + e * 0.5, 2.5, dt);

    rings.current.forEach((m, i) => {
      if (!m) return; const d = ringDefs[i];
      m.rotation.set(d.tilt[0] + t * d.spd * 0.6 + my * 0.15, d.tilt[1] + t * d.spd, d.tilt[2] + e * (i + 1) * 0.6);
      m.scale.setScalar(1 + e * (0.25 + i * 0.18));
    });
    orbit.current.rotation.y = t * 0.08 + e * 1.2; orbit.current.rotation.x = 0.35 + my * 0.1; orbit.current.rotation.z = -0.25;
    shards.current.rotation.y = t * 0.1 - e * 0.8;
    shards.current.children.forEach((c, i) => { c.rotation.x = t * shardDefs[i].spd; c.rotation.y = t * shardDefs[i].spd * 0.7; c.position.y = shardDefs[i].y + Math.sin(t * 0.6 + i) * 0.12; });
    pts.current.rotation.y = t * 0.012 + mx * 0.06; pts.current.rotation.x = my * 0.04;
    pts.current.position.set(-mx * 0.35, -my * 0.2, 0);

    // pulsing core + lighting that follows the cursor
    const pulse = 0.5 + 0.5 * Math.sin(t * 1.4);
    glow.current.opacity = 0.55 + pulse * 0.3 + e * 0.15;
    rim.current.uniforms.uI.value = 0.55 + pulse * 0.4;
    lightA.current.position.set(mx * 5, my * 3.5 + 1, 3.2); lightA.current.intensity = 55 + Math.abs(mx) * 25;
    lightB.current.position.set(-mx * 5, -my * 3 - 1, 2.4);

    // camera: parallax + dive on scroll
    const cam = state.camera;
    cam.position.x = damp(cam.position.x, mx * 0.5, 2.5, dt);
    cam.position.y = damp(cam.position.y, my * 0.3, 2.5, dt);
    cam.position.z = damp(cam.position.z, 8.2 - e * 3.4, 3, dt);
    cam.lookAt(0, 0, 0);

    // fade away as the next section slides over, and stop work when hidden
    const o = 1 - smooth(0.55, 1.05, scrollState.progress);
    gl.domElement.style.opacity = String(o);
  });

  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight ref={lightA} color="#8f74ff" distance={18} decay={2} />
      <pointLight ref={lightB} color="#4d7cff" intensity={30} distance={16} decay={2} />
      <Environment resolution={256} background={false} environmentIntensity={0.9}>
        <Lightformer form="rect" intensity={4} position={[0, 5, -3]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={2.5} position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} color="#9d8bff" />
        <Lightformer form="rect" intensity={2} position={[6, -1, 3]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} color="#6f9bff" />
        <Lightformer form="ring" intensity={3} position={[0, 0, 6]} scale={3} />
      </Environment>

      <group ref={root}>
        <group ref={inner}>
          {/* central core */}
          <mesh>
            <sphereGeometry args={[0.92, 96, 96]} />
            <meshPhysicalMaterial color="#1b1b24" metalness={1} roughness={0.06} clearcoat={1} clearcoatRoughness={0.03} envMapIntensity={2.2} />
          </mesh>
          <mesh><sphereGeometry args={[0.38, 32, 32]} /><meshBasicMaterial ref={glow} color="#7c5cff" transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></mesh>
          <mesh scale={1.22}><sphereGeometry args={[0.92, 48, 48]} /><shaderMaterial ref={rim} args={[{ ...fresnel, uniforms: { uColor: { value: new THREE.Color("#9a86ff") }, uI: { value: 1.2 } } }]} transparent depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.FrontSide} /></mesh>
          {/* geometric lattice */}
          <mesh scale={1.34}><icosahedronGeometry args={[1, 1]} /><meshBasicMaterial color="#b9b6ff" wireframe transparent opacity={0.16} /></mesh>
          {/* metallic rings */}
          {ringDefs.map((d, i) => (
            <mesh key={i} ref={(el) => { rings.current[i] = el; }}>
              <torusGeometry args={[d.r, d.t, 24, quality === "high" ? 220 : 120]} />
              <meshStandardMaterial color="#d7d9e2" metalness={1} roughness={0.18} envMapIntensity={1.5} />
            </mesh>
          ))}
          {/* segmented orbit */}
          <instancedMesh ref={orbit} args={[undefined, undefined, ORBIT_N]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#aeb1bf" metalness={1} roughness={0.25} envMapIntensity={1.2} />
          </instancedMesh>
          {/* floating shards */}
          <group ref={shards}>
            {shardDefs.map((s, i) => (
              <mesh key={i} position={[Math.cos(s.a) * s.r, s.y, Math.sin(s.a) * s.r]} scale={s.s * 3}>
                <octahedronGeometry args={[1, 0]} />
                <meshStandardMaterial color="#cfd1da" metalness={1} roughness={0.15} envMapIntensity={1.6} />
              </mesh>
            ))}
          </group>
        </group>
      </group>

      <points ref={pts}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles.pos, 3]} />
          <bufferAttribute attach="attributes-color" args={[particles.col, 3]} />
        </bufferGeometry>
        <pointsMaterial size={quality === "high" ? 0.075 : 0.1} map={sprite} vertexColors transparent opacity={0.85} depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
      </points>
    </>
  );
}

export default function DigitalCore({ quality, reduced, paused }: { quality: Quality; reduced: boolean; paused: boolean }) {
  return (
    <Canvas
      dpr={quality === "high" ? [1, 1.75] : [1, 1.25]}
      camera={{ position: [0, 0, 8.2], fov: 38, near: 0.1, far: 60 }}
      gl={{ antialias: quality === "high", alpha: true, powerPreference: "high-performance" }}
      frameloop={paused ? "never" : reduced ? "demand" : "always"}
      onCreated={({ gl }) => { gl.setClearColor(0x000000, 0); gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.05; }}
    >
      <Core quality={quality} reduced={reduced} />
    </Canvas>
  );
}
