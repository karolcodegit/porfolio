"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { COLORS, getGlowTexture } from "./materials";

/** Curved glowing data paths + instanced flowing particles along the journey. */
export function DataPaths({
  points,
  particleCount,
}: {
  points: [number, number, number][];
  particleCount: number;
}) {
  const particleRef = useRef<THREE.Points>(null);

  const curves = useMemo(() => {
    const vecs = points.map((p) => new THREE.Vector3(...p));
    if (vecs.length < 2) return [];
    const list: THREE.CatmullRomCurve3[] = [];
    for (let i = 0; i < vecs.length - 1; i++) {
      const a = vecs[i];
      const b = vecs[i + 1];
      const mid = a.clone().lerp(b, 0.5);
      // Arch above and toward the viewer so connections read as flowing data.
      mid.y += Math.max(0.45, Math.abs(b.x - a.x) * 0.28);
      mid.z += 0.75;
      list.push(new THREE.CatmullRomCurve3([a, mid, b]));
    }
    return list;
  }, [points]);

  const tubes = useMemo(
    () =>
      curves.map((curve, i) => {
        const geo = new THREE.TubeGeometry(curve, 64, 0.009, 6, false);
        const mat = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          uniforms: {
            uTime: { value: 0 },
            uColor: { value: new THREE.Color(i >= 3 ? COLORS.warm : COLORS.cyan) },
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
              float h1 = fract(uTime * 0.18);
              float h2 = fract(uTime * 0.18 + 0.5);
              float trail = comet(vUv.x, h1, 0.22) + comet(vUv.x, h2, 0.22);
              float alpha = 0.08 + trail * 0.8;
              gl_FragColor = vec4(uColor, alpha);
            }
          `,
        });
        return { geo, mat };
      }),
    [curves],
  );

  const particleData = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const meta: { curve: number; t: number; speed: number }[] = [];
    for (let i = 0; i < particleCount; i++) {
      const curve = curves.length ? i % curves.length : 0;
      const t = Math.random();
      const speed = 0.08 + Math.random() * 0.12;
      meta.push({ curve, t, speed });
      const pt = curves[curve]?.getPoint(t) ?? new THREE.Vector3();
      positions[i * 3] = pt.x;
      positions[i * 3 + 1] = pt.y;
      positions[i * 3 + 2] = pt.z;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return { geo, meta };
  }, [curves, particleCount]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    tubes.forEach(({ mat }) => {
      mat.uniforms.uTime.value += dt;
    });

    const pts = particleRef.current;
    if (!pts || !curves.length) return;
    const arr = pts.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < particleData.meta.length; i++) {
      const m = particleData.meta[i];
      m.t = (m.t + m.speed * dt) % 1;
      const pt = curves[m.curve].getPoint(m.t);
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
