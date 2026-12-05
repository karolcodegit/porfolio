"use client";

import { Canvas } from "@react-three/fiber";
import { Center, Environment, useGLTF } from "@react-three/drei";
import { Suspense } from "react";
import { SCENE } from "@/content";

type Props = {
  alt: string;
};

/**
 * R3F mount for when SCENE.useGlb is true.
 * Falls back to empty frame if the GLB is missing.
 */
export function PortraitGlb({ alt }: Props) {
  return (
    <div className="portrait-glb-canvas" role="img" aria-label={alt}>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.1, 2.4], fov: 35 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[2, 3, 2]} intensity={1.1} />
        <Suspense fallback={null}>
          <Model />
          <Environment preset="city" environmentIntensity={0.35} />
        </Suspense>
      </Canvas>
    </div>
  );
}

function Model() {
  const { scene } = useGLTF(SCENE.glbPath);
  return (
    <Center>
      <primitive object={scene} scale={1.1} />
    </Center>
  );
}

// Preload only when GLB path is intentionally used
if (SCENE.useGlb) {
  useGLTF.preload(SCENE.glbPath);
}
