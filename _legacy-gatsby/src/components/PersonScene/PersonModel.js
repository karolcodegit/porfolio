import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { SITE } from "../../content";

/**
 * Temporary portrait plane / stylized silhouette.
 * To swap for a GLB later:
 * 1. Place the model at `static/models/karol.glb` (or update SITE.glbPath)
 * 2. Set SITE.useGlb = true in src/content/site.js
 * 3. Uncomment the GlbPerson block and import useGLTF from @react-three/drei
 */
function PortraitPlane({ textureUrl, scrollProgress }) {
  const mesh = useRef();
  const texture = useTexture(textureUrl);
  texture.colorSpace = THREE.SRGBColorSpace;

  useFrame(() => {
    if (!mesh.current) return;
    const t = scrollProgress.current ?? 0;
    mesh.current.position.y = THREE.MathUtils.lerp(-0.35, 0.05, t);
    mesh.current.rotation.y = THREE.MathUtils.lerp(0.25, -0.08, t);
    mesh.current.material.opacity = THREE.MathUtils.lerp(0.15, 1, t);
  });

  return (
    <mesh ref={mesh} position={[0, -0.35, 0]} scale={[1.55, 2.05, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <meshStandardMaterial
        map={texture}
        transparent
        opacity={0.15}
        roughness={0.85}
        metalness={0.05}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function SilhouetteFallback({ scrollProgress }) {
  const mesh = useRef();
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, -1);
    s.bezierCurveTo(0.45, -1, 0.55, -0.2, 0.4, 0.15);
    s.bezierCurveTo(0.55, 0.35, 0.35, 0.75, 0, 0.95);
    s.bezierCurveTo(-0.35, 0.75, -0.55, 0.35, -0.4, 0.15);
    s.bezierCurveTo(-0.55, -0.2, -0.45, -1, 0, -1);
    return s;
  }, []);

  useFrame(() => {
    if (!mesh.current) return;
    const t = scrollProgress.current ?? 0;
    mesh.current.position.y = THREE.MathUtils.lerp(-0.4, 0, t);
    mesh.current.material.opacity = THREE.MathUtils.lerp(0.2, 0.85, t);
  });

  return (
    <mesh ref={mesh} position={[0, -0.4, 0]} scale={1.35}>
      <shapeGeometry args={[shape]} />
      <meshStandardMaterial
        color="#2f5d45"
        transparent
        opacity={0.2}
        roughness={0.9}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

/*
import { useGLTF } from '@react-three/drei'

function GlbPerson({ scrollProgress }) {
  const { scene } = useGLTF(SITE.glbPath)
  const root = useRef()
  useFrame(() => {
    if (!root.current) return
    const t = scrollProgress.current ?? 0
    root.current.position.y = THREE.MathUtils.lerp(-0.6, 0, t)
    root.current.rotation.y = THREE.MathUtils.lerp(0.4, 0, t)
  })
  return <primitive ref={root} object={scene} scale={1.1} />
}
*/

export default function PersonModel({ textureUrl, scrollProgress }) {
  if (SITE.useGlb) {
    // return <GlbPerson scrollProgress={scrollProgress} />
    if (typeof console !== "undefined") {
      console.warn(
        "[PersonModel] SITE.useGlb is true but GLB wiring is commented — using portrait plane."
      );
    }
  }

  if (textureUrl) {
    return (
      <PortraitPlane textureUrl={textureUrl} scrollProgress={scrollProgress} />
    );
  }

  return <SilhouetteFallback scrollProgress={scrollProgress} />;
}
