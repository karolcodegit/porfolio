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
import { AdminZone } from "./AdminZone";
import { DataPaths } from "./DataPaths";
import { COLORS, getGlowTexture } from "./materials";
import { ParticipantZone } from "./ParticipantZone";
import { PublicZone } from "./PublicZone";

const PUBLIC: [number, number, number] = [-4.2, 0.4, 0.2];
const PARTICIPANT: [number, number, number] = [0.2, 0.35, -0.4];
const ADMIN: [number, number, number] = [4.4, 0.45, 0.3];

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

type Props = {
  progressRef: MutableRefObject<number>;
  mobile: boolean;
};

export function EcosystemScene({ progressRef, mobile }: Props) {
  const camTarget = useRef(new THREE.Vector3());
  const lookTarget = useRef(new THREE.Vector3());

  const keys = useMemo<CamKey[]>(
    () => [
      {
        at: 0,
        pos: new THREE.Vector3(-6.2, 2.1, 5.4),
        look: new THREE.Vector3(...PUBLIC).add(new THREE.Vector3(0.4, 0.2, 0)),
      },
      {
        at: 0.16,
        pos: new THREE.Vector3(-3.6, 1.55, 3.7),
        look: new THREE.Vector3(...PUBLIC),
      },
      {
        at: 0.32,
        pos: new THREE.Vector3(-0.8, 1.65, 4.0),
        look: new THREE.Vector3(...PARTICIPANT),
      },
      {
        at: 0.48,
        pos: new THREE.Vector3(2.4, 1.85, 3.5),
        look: new THREE.Vector3(...ADMIN).add(new THREE.Vector3(-0.6, 0.1, 0)),
      },
      {
        at: 0.68,
        pos: new THREE.Vector3(4.0, 2.05, 3.8),
        look: new THREE.Vector3(...ADMIN),
      },
      {
        at: 0.86,
        pos: new THREE.Vector3(5.0, 2.25, 4.6),
        look: new THREE.Vector3(...ADMIN).add(new THREE.Vector3(-0.3, 0.35, 0)),
      },
      {
        at: 1,
        pos: new THREE.Vector3(5.6, 2.5, 5.4),
        look: new THREE.Vector3(...ADMIN).add(new THREE.Vector3(-0.5, 0.4, 0)),
      },
    ],
    [],
  );

  const particleCount = mobile ? 36 : 90;
  const softParticleCount = mobile ? 40 : 100;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const { pos, look } = sampleCamera(keys, progressRef.current);
    camTarget.current.lerp(pos, 1 - Math.exp(-2.4 * dt));
    lookTarget.current.lerp(look, 1 - Math.exp(-2.2 * dt));
    state.camera.position.copy(camTarget.current);
    state.camera.lookAt(lookTarget.current);
  });

  useEffect(() => {
    const { pos, look } = sampleCamera(keys, 0);
    camTarget.current.copy(pos);
    lookTarget.current.copy(look);
  }, [keys]);

  return (
    <>
      <color attach="background" args={[COLORS.bg]} />
      <fog attach="fog" args={[COLORS.fog, mobile ? 6 : 8, mobile ? 16 : 22]} />

      <ambientLight intensity={0.28} />
      <directionalLight
        position={[4, 8, 3]}
        intensity={0.55}
        color="#c9d7ef"
      />
      <directionalLight
        position={[-5, 3, -2]}
        intensity={0.25}
        color={COLORS.warm}
      />

      {!mobile ? <LightShafts /> : null}
      <SoftField count={softParticleCount} />

      <PublicZone position={PUBLIC} />
      <ParticipantZone position={PARTICIPANT} />
      <AdminZone position={ADMIN} />

      <DataPaths
        publicPos={PUBLIC}
        participantPos={PARTICIPANT}
        adminPos={ADMIN}
        particleCount={particleCount}
      />

      {/* Dark glossy floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.15, 0]}>
        <planeGeometry args={[28, 18]} />
        <MeshReflectorMaterial
          blur={mobile ? [120, 40] : [300, 80]}
          resolution={mobile ? 256 : 512}
          mixBlur={0.85}
          mixStrength={mobile ? 0.45 : 0.85}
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
        { pos: [-4.2, 2.4, -0.5] as const, color: COLORS.cyan, s: [1.2, 5.5, 1] as const },
        { pos: [0.2, 2.6, -1] as const, color: COLORS.cyanDeep, s: [1.0, 5.8, 1] as const },
        { pos: [4.2, 2.5, -0.4] as const, color: COLORS.blue, s: [1.3, 5.2, 1] as const },
      ].map((shaft, i) => (
        <sprite key={i} position={[...shaft.pos]} scale={[...shaft.s]}>
          <spriteMaterial
            map={tex}
            color={shaft.color}
            transparent
            opacity={0.12}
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
