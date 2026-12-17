"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Center,
  Environment,
  useGLTF,
  useTexture,
} from "@react-three/drei";
import {
  Suspense,
  useEffect,
  useRef,
  useState,
  type MutableRefObject,
} from "react";
import * as THREE from "three";
import { SCENE } from "@/content";

type Props = {
  alt: string;
  /** Kept for PortraitScene API compatibility; motion no longer scroll-drives the mesh. */
  progressRef: MutableRefObject<number>;
};

type Pointer = MutableRefObject<{ x: number; y: number }>;

/**
 * Hero avatar — alive presence only (breath + gaze).
 * Scroll orbit / yaw removed: they looked cool, didn’t teach who Karol is.
 */
export function PortraitGlb({ alt }: Props) {
  const mobile = useMobileQuality();
  const pointer = usePointerNorm();

  return (
    <div className="portrait-glb-canvas" role="img" aria-label={alt}>
      <Canvas
        dpr={mobile ? [1, 1.15] : [1, 1.75]}
        camera={{ position: [0, 0.12, 2.2], fov: mobile ? 38 : 34 }}
        gl={{
          antialias: !mobile,
          alpha: true,
          powerPreference: mobile ? "low-power" : "high-performance",
          stencil: false,
        }}
        performance={{ min: mobile ? 0.35 : 0.55 }}
        style={{ width: "100%", height: "100%" }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight
          position={[2.4, 3.2, 2.2]}
          intensity={mobile ? 0.9 : 1.2}
          color="#fff6ea"
        />
        {!mobile ? (
          <directionalLight
            position={[-2.2, 1.2, -1.4]}
            intensity={0.35}
            color="#c9a87a"
          />
        ) : null}
        <Suspense fallback={null}>
          {SCENE.glbReady ? (
            <GlbAvatar pointer={pointer} />
          ) : (
            <TexturedAvatar pointer={pointer} />
          )}
          {!mobile ? (
            <Environment preset="city" environmentIntensity={0.28} />
          ) : null}
        </Suspense>
      </Canvas>
    </div>
  );
}

function TexturedAvatar({ pointer }: { pointer: Pointer }) {
  const body = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const texture = useTexture(SCENE.portraitSrc);

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
  }, [texture]);

  const aspect = 944 / 1300;
  const height = 2.15;
  const width = height * aspect;

  useAvatarMotion(body, head, pointer);

  return (
    <group ref={body} position={[0, -0.08, 0]}>
      <group ref={head}>
        <mesh>
          <planeGeometry args={[width, height, 1, 1]} />
          <meshStandardMaterial
            map={texture}
            roughness={0.82}
            metalness={0.04}
            toneMapped
          />
        </mesh>
        <mesh position={[0, -0.02, -0.045]} scale={[1.03, 1.03, 1]}>
          <planeGeometry args={[width, height]} />
          <meshBasicMaterial color="#0a0908" transparent opacity={0.92} />
        </mesh>
      </group>
    </group>
  );
}

function GlbAvatar({ pointer }: { pointer: Pointer }) {
  const body = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const { scene } = useGLTF(SCENE.glbPath);

  useAvatarMotion(body, head, pointer);

  return (
    <group ref={body}>
      <group ref={head}>
        <Center>
          <primitive object={scene} scale={1.05} />
        </Center>
      </group>
    </group>
  );
}

/** Soft breath + attentive gaze — presence of a person, not a demo reel. */
function useAvatarMotion(
  body: MutableRefObject<THREE.Group | null>,
  head: MutableRefObject<THREE.Group | null>,
  pointer: Pointer,
) {
  useFrame((state, delta) => {
    const g = body.current;
    const h = head.current;
    if (!g || !h) return;

    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);

    const breath = Math.sin(t * 0.9) * 0.01;
    g.position.y = THREE.MathUtils.damp(g.position.y, breath, 4, dt);

    const targetPitch = pointer.current.y * -0.08;
    const targetYaw = pointer.current.x * 0.12;
    h.rotation.x = THREE.MathUtils.damp(h.rotation.x, targetPitch, 3.2, dt);
    h.rotation.y = THREE.MathUtils.damp(h.rotation.y, targetYaw, 3.2, dt);
  });
}

function usePointerNorm(): Pointer {
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return pointer;
}

function useMobileQuality() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 800px), (pointer: coarse)");
    const sync = () => setMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return mobile;
}

if (SCENE.glbReady) {
  useGLTF.preload(SCENE.glbPath);
}
