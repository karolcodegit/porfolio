"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { COLORS, getGlowTexture } from "./materials";

/** Abstract holographic public-site layers — catalogue cards, not screenshots. */
export function PublicZone({ position }: { position: [number, number, number] }) {
  const group = useRef<THREE.Group>(null);
  const cards = useMemo(
    () =>
      [
        { x: -0.7, y: 0.55, z: 0.1, rot: 0.18, w: 1.1, h: 0.72 },
        { x: 0.55, y: 0.2, z: -0.15, rot: -0.22, w: 0.95, h: 0.62 },
        { x: -0.15, y: -0.45, z: 0.25, rot: 0.08, w: 1.25, h: 0.55 },
      ] as const,
    [],
  );

  useFrame(({ clock }) => {
    const g = group.current;
    if (!g) return;
    const t = clock.elapsedTime;
    g.rotation.y = Math.sin(t * 0.18) * 0.08;
    g.children.forEach((child, i) => {
      child.position.y =
        cards[i].y + Math.sin(t * 0.7 + i * 1.3) * 0.04;
    });
  });

  return (
    <group position={position}>
      <pointLight
        position={[0, 1.4, 1.2]}
        intensity={1.4}
        color={COLORS.cyan}
        distance={8}
      />
      <mesh position={[0, 0.1, -0.6]}>
        <planeGeometry args={[3.4, 2.4]} />
        <meshBasicMaterial
          color={COLORS.blue}
          transparent
          opacity={0.22}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <sprite position={[0, 0.8, -0.4]} scale={[2.8, 2.8, 1]}>
        <spriteMaterial
          map={getGlowTexture()}
          color={COLORS.cyan}
          transparent
          opacity={0.22}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>
      <group ref={group}>
        {cards.map((c, i) => (
          <HoloCard key={i} {...c} accent={i === 1 ? COLORS.warm : COLORS.cyan} />
        ))}
      </group>
      {/* Brand cue bar */}
      <mesh position={[-0.9, 1.15, 0.35]}>
        <boxGeometry args={[0.9, 0.08, 0.02]} />
        <meshStandardMaterial
          color={COLORS.warm}
          emissive={COLORS.warm}
          emissiveIntensity={0.7}
          transparent
          opacity={0.85}
        />
      </mesh>
    </group>
  );
}

function HoloCard({
  x,
  y,
  z,
  rot,
  w,
  h,
  accent,
}: {
  x: number;
  y: number;
  z: number;
  rot: number;
  w: number;
  h: number;
  accent: string;
}) {
  return (
    <group position={[x, y, z]} rotation={[0.08, rot, 0.02]}>
      <mesh>
        <planeGeometry args={[w, h]} />
        <meshPhysicalMaterial
          color={COLORS.panel}
          emissive={COLORS.blue}
          emissiveIntensity={0.35}
          transparent
          opacity={0.42}
          roughness={0.15}
          metalness={0.4}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, h * 0.28, 0.01]}>
        <planeGeometry args={[w * 0.72, 0.06]} />
        <meshBasicMaterial color={COLORS.white} transparent opacity={0.55} />
      </mesh>
      <mesh position={[0, 0.05, 0.01]}>
        <planeGeometry args={[w * 0.55, 0.04]} />
        <meshBasicMaterial color={accent} transparent opacity={0.45} />
      </mesh>
      <mesh position={[0, -h * 0.22, 0.01]}>
        <planeGeometry args={[w * 0.65, 0.18]} />
        <meshBasicMaterial color={COLORS.cyan} transparent opacity={0.12} />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.PlaneGeometry(w, h)]} />
        <lineBasicMaterial color={accent} transparent opacity={0.55} />
      </lineSegments>
    </group>
  );
}
