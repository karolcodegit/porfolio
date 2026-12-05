import React, { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import PersonModel from "./PersonModel";

export default function PersonCanvas({ textureUrl, scrollProgress }) {
  const progress = useRef(0);
  progress.current = scrollProgress;

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.15, 2.6], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%", background: "transparent" }}
      aria-hidden="true"
    >
      <color attach="background" args={["#00000000"]} />
      <ambientLight intensity={0.65} color="#dfe6db" />
      <directionalLight
        position={[2.5, 3, 2]}
        intensity={1.1}
        color="#f7f9f5"
      />
      <directionalLight
        position={[-2, 1, -1]}
        intensity={0.35}
        color="#a8c4b0"
      />
      <Suspense fallback={null}>
        <PersonModel textureUrl={textureUrl} scrollProgress={progress} />
      </Suspense>
    </Canvas>
  );
}
