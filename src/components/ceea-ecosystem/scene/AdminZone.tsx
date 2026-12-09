"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { COLORS, getGlowTexture } from "./materials";

/**
 * Invented abstract control surfaces only.
 * No real admin UI, names, emails, or statistics.
 */
export function AdminZone({ position }: { position: [number, number, number] }) {
  const graph = useRef<THREE.Group>(null);
  const streams = useRef<THREE.Points>(null);

  const bars = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        x: -1.05 + i * 0.3,
        h: 0.35 + ((i * 37) % 5) * 0.12,
        phase: i * 0.7,
      })),
    [],
  );

  const nodes = useMemo(
    () =>
      [
        [0.9, 0.7, 0.2],
        [1.35, 0.15, -0.15],
        [0.55, -0.2, 0.35],
        [1.1, -0.55, 0.05],
        [0.35, 0.35, -0.25],
      ] as [number, number, number][],
    [],
  );

  const streamGeo = useMemo(() => {
    const count = 120;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 2.4;
      pos[i * 3 + 1] = Math.random() * 1.8 - 0.4;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 1.2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return geo;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (graph.current) {
      graph.current.children.forEach((child, i) => {
        if (child instanceof THREE.Mesh && bars[i]) {
          const target = bars[i].h * (0.75 + Math.sin(t * 1.3 + bars[i].phase) * 0.25);
          child.scale.y = THREE.MathUtils.lerp(child.scale.y || 1, target / bars[i].h, 0.08);
          child.position.y = (bars[i].h * child.scale.y) / 2 - 0.35;
        }
      });
    }
    if (streams.current) {
      const arr = streams.current.geometry.attributes.position
        .array as Float32Array;
      for (let i = 0; i < arr.length; i += 3) {
        arr[i + 1] += 0.008 + (i % 5) * 0.0004;
        if (arr[i + 1] > 1.5) arr[i + 1] = -0.5;
      }
      streams.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group position={position}>
      <pointLight
        position={[0.4, 1.5, 1]}
        intensity={1.3}
        color={COLORS.blue}
        distance={8}
      />
      <pointLight
        position={[-0.6, 0.8, 0.6]}
        intensity={0.7}
        color={COLORS.cyan}
        distance={5}
      />
      <sprite position={[0.2, 0.5, -0.2]} scale={[3.5, 3.5, 1]}>
        <spriteMaterial
          map={getGlowTexture()}
          color={COLORS.blue}
          transparent
          opacity={0.28}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>

      {/* Control slab */}
      <mesh position={[0, -0.2, 0]} rotation={[-0.55, 0.15, 0]}>
        <boxGeometry args={[2.6, 0.06, 1.6]} />
        <meshStandardMaterial
          color={COLORS.panel}
          metalness={0.7}
          roughness={0.25}
          emissive={COLORS.blue}
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Abstract analytics bars — decorative heights only */}
      <group ref={graph} position={[-0.15, 0.05, 0.15]}>
        {bars.map((b, i) => (
          <mesh key={i} position={[b.x, b.h / 2 - 0.35, 0]}>
            <boxGeometry args={[0.16, b.h, 0.16]} />
            <meshStandardMaterial
              color={i % 3 === 0 ? COLORS.cyan : COLORS.blue}
              emissive={i % 3 === 0 ? COLORS.cyan : COLORS.blue}
              emissiveIntensity={0.55}
              transparent
              opacity={0.8}
            />
          </mesh>
        ))}
      </group>

      {/* Workflow graph nodes */}
      {nodes.map((n, i) => (
        <mesh key={i} position={n}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshStandardMaterial
            color={COLORS.cyan}
            emissive={COLORS.cyan}
            emissiveIntensity={0.9}
          />
        </mesh>
      ))}
      {nodes.slice(0, -1).map((n, i) => {
        const next = nodes[i + 1];
        const mid = [
          (n[0] + next[0]) / 2,
          (n[1] + next[1]) / 2,
          (n[2] + next[2]) / 2,
        ] as [number, number, number];
        const dir = new THREE.Vector3(
          next[0] - n[0],
          next[1] - n[1],
          next[2] - n[2],
        );
        const len = dir.length();
        const quat = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          dir.clone().normalize(),
        );
        return (
          <mesh key={`e-${i}`} position={mid} quaternion={quat}>
            <cylinderGeometry args={[0.012, 0.012, len, 6]} />
            <meshBasicMaterial
              color={COLORS.cyan}
              transparent
              opacity={0.45}
            />
          </mesh>
        );
      })}

      {/* Floating “AI assistant” orb — no labels from real system */}
      <mesh position={[-0.95, 0.95, 0.4]}>
        <icosahedronGeometry args={[0.18, 1]} />
        <meshStandardMaterial
          color={COLORS.panel}
          emissive={COLORS.cyanDeep}
          emissiveIntensity={0.85}
          wireframe
          transparent
          opacity={0.85}
        />
      </mesh>

      <points ref={streams} geometry={streamGeo}>
        <pointsMaterial
          color={COLORS.cyan}
          size={0.035}
          transparent
          opacity={0.55}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
