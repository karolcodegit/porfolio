"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Points } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Lightweight R3F depth field — fixed, pointer-events none.
 * Kept sparse for mobile / Lighthouse; no textures, no GLB fetch.
 */
export function AmbientDepth() {
  const reduced = useReducedMotion();
  if (reduced) return null;

  return (
    <div className="r3f-ambient" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 42 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        style={{ width: "100%", height: "100%" }}
      >
        <fog attach="fog" args={["#050505", 4, 14]} />
        <DriftField />
      </Canvas>
    </div>
  );
}

function DriftField() {
  const ref = useRef<Points>(null);
  const { positions, phases } = useMemo(() => {
    const count = 90;
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
      phases[i] = Math.random() * Math.PI * 2;
    }
    return { positions, phases };
  }, []);

  useFrame(({ clock }) => {
    const points = ref.current;
    if (!points) return;
    const t = clock.elapsedTime * 0.15;
    const arr = points.geometry.attributes.position?.array as Float32Array;
    if (!arr) return;
    for (let i = 0; i < phases.length; i++) {
      const p = phases[i] ?? 0;
      arr[i * 3 + 1] = (arr[i * 3 + 1] ?? 0) * 0.999 + Math.sin(t + p) * 0.002;
    }
    points.geometry.attributes.position!.needsUpdate = true;
    points.rotation.y = t * 0.08;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#e8d6b4"
        transparent
        opacity={0.35}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}
