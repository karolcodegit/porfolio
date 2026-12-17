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
import type { CeeaEcosystemBeat } from "../../../content";
import { DataPaths } from "./DataPaths";
import { COLORS, getGlowTexture } from "./materials";

export type StageId = CeeaEcosystemBeat["id"];

export type MockupStage = {
  id: StageId;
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

export const DESKTOP_STATIONS: Record<StageId, [number, number, number]> = {
  public: [-3.75, 0.05, 0],
  automation: [-1.9, 0.1, 0.1],
  participant: [0, 0.05, 0],
  certificate: [1.8, 0.1, 0.15],
  admin: [3.75, 0.05, 0],
  ai: [3.75, 0.1, 0.15],
};

export const COMPACT_STATION: [number, number, number] = [0, 1.3, 0];

/** Natural CSS pixel widths of the mockup components. */
const MOCKUP_WIDTHS: Record<StageId, number> = {
  public: 660,
  automation: 350,
  participant: 620,
  certificate: 420,
  admin: 620,
  ai: 350,
};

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

/**
 * Each stage owns a disjoint scroll window. The previous card fully fades out
 * before the next one enters, leaving a short camera-glide gap in between.
 */
function stageVisibility(
  p: number,
  [start, end]: [number, number],
  isFirst: boolean,
  isLast: boolean,
) {
  const gap = 0.012;
  const fade = 0.034;
  const enter = isFirst
    ? 1
    : THREE.MathUtils.smoothstep(p, start + gap, start + gap + fade);
  const exit = isLast
    ? 0
    : THREE.MathUtils.smoothstep(p, end - gap - fade, end - gap);
  return Math.max(0, enter - exit);
}

type Props = {
  progressRef: MutableRefObject<number>;
  mobile: boolean;
  wide: boolean;
  beats: CeeaEcosystemBeat[];
  bridgeRef: MutableRefObject<CameraBridge>;
};

export function EcosystemScene({ progressRef, mobile, wide, beats, bridgeRef }: Props) {
  const camTarget = useRef(new THREE.Vector3());
  const lookTarget = useRef(new THREE.Vector3());
  const glowRefs = useRef<Array<THREE.Sprite | null>>([]);

  const keys = useMemo<CamKey[]>(() => {
    if (!wide) {
      // Compact layout: mockups are centred above the bottom HUD; add a gentle
      // dolly-and-pan arc between stages so the scene still travels.
      return beats.flatMap((beat, i) => {
        const mid = (beat.window[0] + beat.window[1]) / 2;
        const end = i === beats.length - 1 ? 1 : beat.window[1];
        return [
          {
            at: beat.window[0],
            pos: new THREE.Vector3(i % 2 === 0 ? -0.35 : 0.35, 0.55, 7.1),
            look: new THREE.Vector3(0, 0.62, 0),
          },
          {
            at: mid,
            pos: new THREE.Vector3(0, 0.6, 6.55),
            look: new THREE.Vector3(0, 0.58, 0),
          },
          {
            at: end,
            pos: new THREE.Vector3(i % 2 === 0 ? 0.35 : -0.35, 0.55, 7.1),
            look: new THREE.Vector3(0, 0.62, 0),
          },
        ];
      });
    }

    // Wide layout: frame the active mockup right of centre, leaving room for
    // the editorial HUD on the left. Pull back slightly while travelling.
    const result: CamKey[] = [];
    beats.forEach((beat, i) => {
      const [sx, sy] = DESKTOP_STATIONS[beat.id];
      const [start, end] = beat.window;
      const mid = (start + end) / 2;
      const prevX = i > 0 ? DESKTOP_STATIONS[beats[i - 1].id][0] : sx - 1.4;
      const nextX =
        i < beats.length - 1 ? DESKTOP_STATIONS[beats[i + 1].id][0] : sx + 0.6;

      result.push({
        at: start,
        pos: new THREE.Vector3((prevX + sx) / 2 - 1.2, 1.35, 7.2),
        look: new THREE.Vector3((prevX + sx) / 2 - 1.2, 0.15, 0),
      });
      result.push({
        at: mid,
        pos: new THREE.Vector3(sx - 1.15, 1.05, 6.35),
        look: new THREE.Vector3(sx - 1.2, 0.02, 0),
      });
      result.push({
        at: end,
        pos: new THREE.Vector3((sx + nextX) / 2 - 1.2, 1.35, 7.2),
        look: new THREE.Vector3((sx + nextX) / 2 - 1.2, 0.15, 0),
      });
    });
    return result;
  }, [beats, wide]);

  const particleCount = mobile ? 30 : 90;
  const softParticleCount = mobile ? 32 : 100;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = progressRef.current;
    const { pos, look } = sampleCamera(keys, p);
    camTarget.current.lerp(pos, 1 - Math.exp(-3.2 * dt));
    lookTarget.current.lerp(look, 1 - Math.exp(-3 * dt));
    state.camera.position.copy(camTarget.current);
    state.camera.lookAt(lookTarget.current);
    bridgeRef.current.camera = state.camera as THREE.PerspectiveCamera;

    const t = state.clock.elapsedTime;
    const camera = state.camera as THREE.PerspectiveCamera;
    const dist = camera.position.distanceTo(lookTarget.current);
    const pixelsPerUnit =
      state.size.height / (2 * Math.tan((camera.fov * Math.PI) / 360) * Math.max(dist, 0.1));
    const compactWidthPx = Math.min(state.size.width * 0.9, 460);
    const maxCompactHeightPx = state.size.height * 0.29;

    const bob = (i: number) => Math.sin(t * 0.7 + i * 1.3) * 0.03;
    const drift = Math.sin(t * 0.4) * 0.02;
    const stages: MockupStage[] = beats.map((beat, i) => {
      const visibility = stageVisibility(p, beat.window, i === 0, i === beats.length - 1);
      const base = wide ? DESKTOP_STATIONS[beat.id] : COMPACT_STATION;
      const isMini = beat.id === "automation" || beat.id === "ai";
      const cssWidth = MOCKUP_WIDTHS[beat.id];
      const compactScale =
        Math.min(compactWidthPx, maxCompactHeightPx / 0.78) /
        (cssWidth * Math.max(pixelsPerUnit, 1));
      const baseScale = wide ? (isMini ? 0.0054 : 0.0058) : compactScale;

      return {
        id: beat.id,
        position: [
          base[0],
          base[1] + (1 - visibility) * -0.28 + bob(i),
          base[2],
        ],
        rotationX: wide ? 0.07 : 0,
        rotationY: wide ? (i % 2 === 0 ? 0.18 : -0.18) + (1 - visibility) * 0.14 + drift : 0,
        rotationZ: wide ? (i % 2 === 0 ? -0.012 : 0.012) : 0,
        scale: baseScale * (0.93 + visibility * 0.07),
        visibility,
      };
    });
    bridgeRef.current.stages = stages;

    const activeIndex = beats.findIndex((b) => p >= b.window[0] && p <= b.window[1]);
    glowRefs.current.length = glowStations.length;
    glowRefs.current.forEach((sprite) => {
      if (!sprite) return;
      const active =
        activeIndex >= 0 && stages[activeIndex]?.visibility > 0.05 ? 1 : 0.35;
      const target = active * (0.11 + 0.06 * (stages[activeIndex]?.visibility ?? 0));
      sprite.material.opacity = THREE.MathUtils.lerp(sprite.material.opacity, target, 0.08);
    });
  });

  useEffect(() => {
    const { pos, look } = sampleCamera(keys, 0);
    camTarget.current.copy(pos);
    lookTarget.current.copy(look);
  }, [keys]);

  const glowStations = wide
    ? beats.map((b) => DESKTOP_STATIONS[b.id][0])
    : [0];

  const pathPoints = wide
    ? beats.slice(0, 5).map((b) => DESKTOP_STATIONS[b.id])
    : [
        [0, 2.2, -0.4] as [number, number, number],
        [0, 1.3, -0.4] as [number, number, number],
        [0, 0.35, -0.4] as [number, number, number],
      ];

  return (
    <>
      <color attach="background" args={[COLORS.bg]} />
      <fog attach="fog" args={[COLORS.fog, wide ? 9 : 8, wide ? 24 : 18]} />

      <ambientLight intensity={0.34} />
      <directionalLight position={[4, 8, 3]} intensity={0.6} color="#c9d7ef" />
      <directionalLight position={[-5, 3, -2]} intensity={0.28} color={COLORS.warm} />

      {wide ? <LightShafts /> : null}
      <SoftField count={softParticleCount} />

      {glowStations.map((x, i) => (
        <sprite
          key={i}
          ref={(el) => { glowRefs.current[i] = el; }}
          position={[x, wide ? -0.65 : 0.5, -0.5]}
          scale={[5.2, 2.6, 1]}
        >
          <spriteMaterial
            map={getGlowTexture()}
            color={i >= 4 ? COLORS.warm : COLORS.cyan}
            transparent
            opacity={0}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
      ))}

      <DataPaths points={pathPoints} particleCount={particleCount} />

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
      {[-3.75, -1.9, 0, 1.8, 3.75].map((x, i) => (
        <sprite
          key={x}
          position={[x, 2.5, -1]}
          scale={[i === 2 ? 1.3 : 1.1, 5.6, 1]}
        >
          <spriteMaterial
            map={tex}
            color={i === 3 || i === 4 ? COLORS.blue : COLORS.cyanDeep}
            transparent
            opacity={0.11}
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
