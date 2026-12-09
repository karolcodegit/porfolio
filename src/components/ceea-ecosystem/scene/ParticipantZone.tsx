"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { COLORS, getGlowTexture } from "./materials";

/** Rotating holographic account / course / certificate cards. */
export function ParticipantZone({
  position,
}: {
  position: [number, number, number];
}) {
  const orbit = useRef<THREE.Group>(null);
  const cert = useRef<THREE.Mesh>(null);

  const ringCards = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => {
        const a = (i / 5) * Math.PI * 2;
        return {
          x: Math.cos(a) * 1.15,
          z: Math.sin(a) * 1.15,
          y: (i % 2 === 0 ? 0.2 : -0.15) + (i - 2) * 0.05,
          rot: -a + Math.PI / 2,
        };
      }),
    [],
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (orbit.current) orbit.current.rotation.y = t * 0.22;
    if (cert.current) {
      cert.current.rotation.y = t * 0.55;
      cert.current.position.y = 0.85 + Math.sin(t * 1.4) * 0.06;
      const s = 0.92 + Math.sin(t * 2.1) * 0.04;
      cert.current.scale.setScalar(s);
    }
  });

  return (
    <group position={position}>
      <pointLight
        position={[0, 1.6, 0.8]}
        intensity={1.6}
        color={COLORS.cyanDeep}
        distance={7}
      />
      <sprite position={[0, 0.6, 0]} scale={[3.2, 3.2, 1]}>
        <spriteMaterial
          map={getGlowTexture()}
          color={COLORS.cyan}
          transparent
          opacity={0.18}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>

      {/* Sync pathways under the orbit */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.55, 0]}>
        <ringGeometry args={[0.85, 0.9, 48]} />
        <meshBasicMaterial
          color={COLORS.cyan}
          transparent
          opacity={0.35}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.54, 0]}>
        <ringGeometry args={[1.25, 1.3, 48]} />
        <meshBasicMaterial
          color={COLORS.warm}
          transparent
          opacity={0.18}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      <group ref={orbit}>
        {ringCards.map((c, i) => (
          <group key={i} position={[c.x, c.y, c.z]} rotation={[0.1, c.rot, 0]}>
            <mesh>
              <planeGeometry args={[0.72, 0.95]} />
              <meshPhysicalMaterial
                color={COLORS.panel}
                emissive={i % 2 ? COLORS.cyan : COLORS.blue}
                emissiveIntensity={0.4}
                transparent
                opacity={0.5}
                roughness={0.2}
                metalness={0.35}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
            <mesh position={[0, 0.28, 0.02]}>
              <circleGeometry args={[0.12, 24]} />
              <meshBasicMaterial
                color={COLORS.cyan}
                transparent
                opacity={0.7}
              />
            </mesh>
            <mesh position={[0, -0.05, 0.02]}>
              <planeGeometry args={[0.42, 0.05]} />
              <meshBasicMaterial
                color={COLORS.white}
                transparent
                opacity={0.45}
              />
            </mesh>
            <mesh position={[0, -0.22, 0.02]}>
              <planeGeometry args={[0.35, 0.04]} />
              <meshBasicMaterial
                color={COLORS.warm}
                transparent
                opacity={0.4}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Certificate generating in real time */}
      <mesh ref={cert} position={[0, 0.85, 0]}>
        <planeGeometry args={[0.95, 0.65]} />
        <meshPhysicalMaterial
          color="#1a2333"
          emissive={COLORS.warm}
          emissiveIntensity={0.55}
          transparent
          opacity={0.72}
          roughness={0.18}
          metalness={0.5}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 0.85, 0.02]}>
        <planeGeometry args={[0.7, 0.05]} />
        <meshBasicMaterial color={COLORS.warm} transparent opacity={0.75} />
      </mesh>
    </group>
  );
}
