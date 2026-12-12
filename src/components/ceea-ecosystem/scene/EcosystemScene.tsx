"use client";

import { MeshReflectorMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import {
  useEffect,
  useMemo,
  useRef,
  type MutableRefObject,
} from "react";
import * as THREE from "three";
import { DataPaths } from "./DataPaths";
import { COLORS, getGlowTexture } from "./materials";

export type MockupStage = {
  id: "public" | "participant" | "certificate" | "admin" | "automation" | "ai";
  position: [number, number, number];
  rotationX: number;
  rotationY: number;
  rotationZ: number;
  /** World-units per CSS pixel of the mockup card */
  scale: number;
  visibility: number;
};

type CameraBridge = {
  camera: THREE.PerspectiveCamera | null;
  stages: MockupStage[];
};

const PUBLIC: [number, number, number] = [-3.7, 0.35, 0];
const PARTICIPANT: [number, number, number] = [0, 0.35, 0];
const ADMIN: [number, number, number] = [3.7, 0.35, 0];

type CamKey = {
  pos: THREE.Vector3;
  look: THREE.Vector3;
  at: number;
};

function sampleCamera(keys: CamKey[], t: number) {
  const p = Math.min(1, Math.max(0, t));
  if (p <= keys[0].at) {
    return { pos: keys[0].pos.clone(), look: keys[0].look.clone() };
  }
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (p >= a.at && p <= b.at) {
      const u = (p - a.at) / (b.at - a.at || 1);
      const e = u * u * (3 - 2 * u);
      return {
        pos: a.pos.clone().lerp(b.pos, e),
        look: a.look.clone().lerp(b.look, e),
      };
    }
  }
  const last = keys[keys.length - 1];
  return { pos: last.pos.clone(), look: last.look.clone() };
}

function visibility(p: number, enterAt: number, exitAt: number) {
  const enter = enterAt <= 0 ? 1 : THREE.MathUtils.smoothstep(p, enterAt - 0.07, enterAt);
  const exit = exitAt >= 1 ? 0 : THREE.MathUtils.smoothstep(p, exitAt, exitAt + 0.07);
  return Math.max(0, enter - exit);
}

type Props = {
  progressRef: MutableRefObject<number>;
  mobile: boolean;
  bridgeRef: MutableRefObject<CameraBridge>;
};

export function EcosystemScene({ progressRef, mobile, bridgeRef }: Props) {
  const camTarget = useRef(new THREE.Vector3());
  const lookTarget = useRef(new THREE.Vector3());
  const glowRefs = useRef<Array<THREE.Sprite | null>>([]);

  const keys = useMemo<CamKey[]>(() => {
    if (mobile) {
      return [
        { at: 0, pos: new THREE.Vector3(0, 0.65, 6.4), look: new THREE.Vector3(0, 0.55, 0) },
        { at: 0.35, pos: new THREE.Vector3(0, 0.6, 6.1), look: new THREE.Vector3(0, 0.5, 0) },
        { at: 0.7, pos: new THREE.Vector3(0, 0.7, 6.2), look: new THREE.Vector3(0, 0.55, 0) },
        { at: 1, pos: new THREE.Vector3(0, 0.6, 5.9), look: new THREE.Vector3(0, 0.5, 0) },
      ];
    }
    return [
      { at: 0, pos: new THREE.Vector3(-4.4, 1.35, 5.9), look: new THREE.Vector3(-3.2, 0.02, 0) },
      { at: 0.24, pos: new THREE.Vector3(-2.2, 1.4, 6.0), look: new THREE.Vector3(-1.6, 0.02, 0) },
      { at: 0.36, pos: new THREE.Vector3(0.25, 1.4, 5.8), look: new THREE.Vector3(0.05, 0.02, 0) },
      { at: 0.52, pos: new THREE.Vector3(2.2, 1.45, 6.2), look: new THREE.Vector3(2.4, 0.02, 0) },
      { at: 0.68, pos: new THREE.Vector3(3.0, 1.45, 6.2), look: new THREE.Vector3(3.4, 0.05, 0) },
      { at: 0.84, pos: new THREE.Vector3(3.2, 1.4, 6.0), look: new THREE.Vector3(3.6, 0.05, 0) },
      { at: 1, pos: new THREE.Vector3(3.5, 1.4, 5.9), look: new THREE.Vector3(3.7, 0.05, 0) },
    ];
  }, [mobile]);

  const particleCount = mobile ? 36 : 90;
  const softParticleCount = mobile ? 40 : 100;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = progressRef.current;
    const { pos, look } = sampleCamera(keys, p);
    camTarget.current.lerp(pos, 1 - Math.exp(-2.6 * dt));
    lookTarget.current.lerp(look, 1 - Math.exp(-2.4 * dt));
    state.camera.position.copy(camTarget.current);
    state.camera.lookAt(lookTarget.current);
    bridgeRef.current.camera = state.camera as THREE.PerspectiveCamera;

    const t = state.clock.elapsedTime;

    // Disjoint chapters: at most one hero card + one small side card at a time
    const vPublic = visibility(p, 0, 0.2);
    const vPart = visibility(p, 0.25, 0.44);
    const vAdmin = visibility(p, 0.48, 0.63);
    const vAuto = visibility(p, 0.51, 0.61);
    const vCert = visibility(p, 0.66, 0.79);
    const vAi = visibility(p, 0.82, 1);

    const bob = (i: number) => Math.sin(t * 0.65 + i * 1.4) * 0.035;
    const drift = Math.sin(t * 0.4) * 0.025;
    const sideX = mobile ? 0 : 2.65;
    const cardW = mobile ? 0.0042 : 0.0056;

    const stages: MockupStage[] = [
      {
        id: "public",
        position: [PUBLIC[0], PUBLIC[1] + (1 - vPublic) * -0.3 + bob(0), 0],
        rotationX: mobile ? 0 : 0.09,
        rotationY: mobile ? 0 : 0.3 + (1 - vPublic) * 0.16 + drift,
        rotationZ: mobile ? 0 : -0.02,
        scale: cardW * (mobile ? 0.92 : 1.04) * (0.92 + vPublic * 0.08),
        visibility: vPublic,
      },
      {
        id: "participant",
        position: [PARTICIPANT[0], PARTICIPANT[1] + (1 - vPart) * -0.3 + bob(1), 0.1],
        rotationX: mobile ? 0 : 0.08,
        rotationY: mobile ? 0 : -0.22 + (1 - vPart) * 0.16 - drift,
        rotationZ: mobile ? 0 : 0.018,
        scale: cardW * (mobile ? 0.96 : 1.06) * (0.92 + vPart * 0.08),
        visibility: vPart,
      },
      {
        id: "admin",
        position: [ADMIN[0], ADMIN[1] + (1 - vAdmin) * -0.3 + bob(3), 0],
        rotationX: mobile ? 0 : 0.08,
        rotationY: mobile ? 0 : -0.28 + (1 - vAdmin) * 0.16 - drift,
        rotationZ: mobile ? 0 : 0.02,
        scale: cardW * (mobile ? 0.96 : 1.06) * (0.92 + vAdmin * 0.08),
        visibility: vAdmin,
      },
      {
        id: "automation",
        position: [mobile ? 0 : ADMIN[0] - sideX, mobile ? 1.65 : 0.85 + (1 - vAuto) * -0.3 + bob(4), 0.9],
        rotationX: mobile ? 0 : 0.1,
        rotationY: mobile ? 0 : 0.24 - drift,
        rotationZ: mobile ? 0 : -0.03,
        scale: cardW * (mobile ? 0.9 : 0.95),
        visibility: vAuto,
      },
      {
        id: "certificate",
        position: [mobile ? 0 : ADMIN[0] - 0.15, 0.35 + (1 - vCert) * -0.3 + bob(2), 0.25],
        rotationX: mobile ? 0 : 0.07,
        rotationY: mobile ? 0 : -0.24 + (1 - vCert) * 0.2 + drift,
        rotationZ: mobile ? 0 : -0.02,
        scale: cardW * 1.08,
        visibility: vCert,
      },
      {
        id: "ai",
        position: [mobile ? 0 : ADMIN[0] - 0.1, 0.35 + (1 - vAi) * -0.3 + bob(5), 0.3],
        rotationX: mobile ? 0 : 0.08,
        rotationY: mobile ? 0 : -0.26 + (1 - vAi) * 0.16 - drift,
        rotationZ: mobile ? 0 : 0.02,
        scale: cardW * (mobile ? 1.0 : 1.12),
        visibility: vAi,
      },
    ];
    bridgeRef.current.stages = stages;

    const glows = [vPublic, vPart, vCert, vAdmin, vAi];
    glowRefs.current.forEach((sprite, i) => {
      if (sprite) sprite.material.opacity = 0.16 * (glows[i] ?? 0);
    });
  });

  useEffect(() => {
    const { pos, look } = sampleCamera(keys, 0);
    camTarget.current.copy(pos);
    lookTarget.current.copy(look);
  }, [keys]);

  const stagePositions = mobile ? [0, 0, 0, 0, 0] : [PUBLIC[0], PARTICIPANT[0], 2.4, ADMIN[0], 3.4];

  return (
    <>
      <color attach="background" args={[COLORS.bg]} />
      <fog attach="fog" args={[COLORS.fog, mobile ? 7 : 9, mobile ? 18 : 24]} />

      <ambientLight intensity={0.32} />
      <directionalLight position={[4, 8, 3]} intensity={0.6} color="#c9d7ef" />
      <directionalLight position={[-5, 3, -2]} intensity={0.28} color={COLORS.warm} />

      {!mobile ? <LightShafts /> : null}
      <SoftField count={softParticleCount} />

      {stagePositions.map((x, i) => (
        <sprite
          key={i}
          ref={(el) => { glowRefs.current[i] = el; }}
          position={[x, -0.65, -0.4]}
          scale={[4.6, 2.4, 1]}
        >
          <spriteMaterial
            map={getGlowTexture()}
            color={i === 2 ? COLORS.warm : COLORS.cyan}
            transparent
            opacity={0}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
      ))}

      {!mobile ? (
        <DataPaths
          publicPos={PUBLIC}
          participantPos={PARTICIPANT}
          adminPos={ADMIN}
          particleCount={particleCount}
        />
      ) : null}

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.25, 0]}>
        <planeGeometry args={[28, 18]} />
        <MeshReflectorMaterial
          blur={mobile ? [120, 40] : [300, 80]}
          resolution={mobile ? 256 : 512}
          mixBlur={0.85}
          mixStrength={mobile ? 0.35 : 0.75}
          roughness={0.85}
          depthScale={0.6}
          minDepthThreshold={0.3}
          maxDepthThreshold={1.2}
          color="#080c14"
          metalness={0.65}
          mirror={0.35}
        />
      </mesh>
    </>
  );
}

function LightShafts() {
  const tex = getGlowTexture();
  return (
    <group>
      {[
        { pos: [-3.7, 2.4, -0.8] as const, color: COLORS.cyan, s: [1.4, 5.5, 1] as const },
        { pos: [0.0, 2.6, -1] as const, color: COLORS.cyanDeep, s: [1.2, 5.8, 1] as const },
        { pos: [3.7, 2.5, -0.8] as const, color: COLORS.blue, s: [1.5, 5.2, 1] as const },
      ].map((shaft, i) => (
        <sprite key={i} position={[...shaft.pos]} scale={[...shaft.s]}>
          <spriteMaterial
            map={tex}
            color={shaft.color}
            transparent
            opacity={0.14}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
      ))}
    </group>
  );
}

function SoftField({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = Math.random() * 4 - 0.5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, [count]);

  useFrame((_, delta) => {
    const pts = ref.current;
    if (!pts) return;
    pts.rotation.y += delta * 0.02;
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial
        map={getGlowTexture()}
        color={COLORS.cyan}
        size={0.08}
        transparent
        opacity={0.35}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}
