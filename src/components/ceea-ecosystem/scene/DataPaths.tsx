"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { COLORS, getGlowTexture } from "./materials";

type PathDef = {
  from: THREE.Vector3;
  mid: THREE.Vector3;
  to: THREE.Vector3;
  color: string;
};

function makeCurve(p: PathDef) {
  return new THREE.QuadraticBezierCurve3(p.from, p.mid, p.to);
}

/** Curved glowing registration paths + instanced flowing particles. */
export function DataPaths({
  publicPos,
  participantPos,
  adminPos,
  particleCount,
}: {
  publicPos: [number, number, number];
  participantPos: [number, number, number];
  adminPos: [number, number, number];
  particleCount: number;
}) {
  const dashMats = useRef<THREE.ShaderMaterial[]>([]);
  const particleRef = useRef<THREE.Points>(null);

  const paths = useMemo<PathDef[]>(
    () => [
      {
        from: new THREE.Vector3(...publicPos).add(new THREE.Vector3(0.4, 0.2, 0)),
        mid: new THREE.Vector3(
          (publicPos[0] + participantPos[0]) / 2,
          1.2,
          0.8,
        ),
        to: new THREE.Vector3(...participantPos).add(
          new THREE.Vector3(-0.3, 0.1, 0),
        ),
        color: COLORS.cyan,
      },
      {
        from: new THREE.Vector3(...participantPos).add(
          new THREE.Vector3(0.4, -0.1, 0),
        ),
        mid: new THREE.Vector3(
          (participantPos[0] + adminPos[0]) / 2,
          1.4,
          -0.5,
        ),
        to: new THREE.Vector3(...adminPos).add(new THREE.Vector3(-0.3, 0.2, 0)),
        color: COLORS.cyan,
      },
      {
        from: new THREE.Vector3(...publicPos).add(new THREE.Vector3(0.2, -0.3, 0.2)),
        mid: new THREE.Vector3(0, 0.2, 1.6),
        to: new THREE.Vector3(...adminPos).add(new THREE.Vector3(-0.5, -0.2, 0.3)),
        color: COLORS.cyanDeep,
      },
    ],
    [publicPos, participantPos, adminPos],
  );

  const tubes = useMemo(
    () =>
      paths.map((p) => {
        const curve = makeCurve(p);
        const geo = new THREE.TubeGeometry(curve, 64, 0.009, 6, false);
        const mat = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          uniforms: {
            uTime: { value: 0 },
            uColor: { value: new THREE.Color(p.color) },
          },
          vertexShader: /* glsl */ `
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,
          fragmentShader: /* glsl */ `
            uniform float uTime;
            uniform vec3 uColor;
            varying vec2 vUv;

            float comet(float x, float head, float tail) {
              float d = mod(head - x + 1.0, 1.0);
              float body = 1.0 - smoothstep(0.0, tail, d);
              float tip = 1.0 - smoothstep(0.0, 0.025, d);
              return body * body * 0.55 + tip * 0.75;
            }

            void main() {
              float h1 = fract(uTime * 0.16);
              float h2 = fract(uTime * 0.16 + 0.5);
              float trail = comet(vUv.x, h1, 0.22) + comet(vUv.x, h2, 0.22);
              float alpha = 0.09 + trail * 0.8;
              gl_FragColor = vec4(uColor, alpha);
            }
          `,
        });
        return { geo, mat };
      }),
    [paths],
  );

  const particleData = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const meta: { path: number; t: number; speed: number }[] = [];
    const curves = paths.map(makeCurve);
    for (let i = 0; i < particleCount; i++) {
      const path = i % curves.length;
      const t = Math.random();
      const speed = 0.08 + Math.random() * 0.12;
      meta.push({ path, t, speed });
      const pt = curves[path].getPoint(t);
      positions[i * 3] = pt.x;
      positions[i * 3 + 1] = pt.y;
      positions[i * 3 + 2] = pt.z;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return { geo, meta, curves };
  }, [paths, particleCount]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    tubes.forEach(({ mat }) => {
      mat.uniforms.uTime.value += dt;
    });
    dashMats.current = tubes.map((t) => t.mat);

    const pts = particleRef.current;
    if (!pts) return;
    const arr = pts.geometry.attributes.position.array as Float32Array;
    const { meta, curves } = particleData;
    for (let i = 0; i < meta.length; i++) {
      meta[i].t = (meta[i].t + meta[i].speed * dt) % 1;
      const pt = curves[meta[i].path].getPoint(meta[i].t);
      arr[i * 3] = pt.x;
      arr[i * 3 + 1] = pt.y;
      arr[i * 3 + 2] = pt.z;
    }
    pts.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <group>
      {tubes.map(({ geo, mat }, i) => (
        <mesh key={i} geometry={geo} material={mat} />
      ))}
      <points ref={particleRef} geometry={particleData.geo}>
        <pointsMaterial
          map={getGlowTexture()}
          color={COLORS.cyan}
          size={0.05}
          transparent
          opacity={0.45}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
