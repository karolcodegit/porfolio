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
  /** Hero ScrollTrigger progress 0–1. */
  progressRef: MutableRefObject<number>;
};

type Pointer = MutableRefObject<{ x: number; y: number }>;

/**
 * Real-time hero avatar (R3F + Drei).
 * Loads GLTF when SCENE.glbReady; otherwise a premium textured plane of Karol’s photo.
 * Idle breath + head gaze, pointer follow, scroll orbit / yaw. Mobile-adaptive quality.
 */
export function PortraitGlb({ alt, progressRef }: Props) {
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
            <GlbAvatar progressRef={progressRef} pointer={pointer} />
          ) : (
            <TexturedAvatar progressRef={progressRef} pointer={pointer} />
          )}
          {!mobile ? (
            <Environment preset="city" environmentIntensity={0.28} />
          ) : null}
          <ScrollCamera progressRef={progressRef} mobile={mobile} />
        </Suspense>
      </Canvas>
    </div>
  );
}

function TexturedAvatar({
  progressRef,
  pointer,
}: {
  progressRef: MutableRefObject<number>;
  pointer: Pointer;
}) {
  const body = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const texture = useTexture(SCENE.portraitSrc);

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
  }, [texture]);

  // Source: 944×1300 hoodie portrait
  const aspect = 944 / 1300;
  // Slightly shorter + shifted down so hair clears the canvas top edge
  const height = 2.15;
  const width = height * aspect;

  useAvatarMotion(body, head, progressRef, pointer);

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
        {/* Soft depth plate behind the photo */}
        <mesh position={[0, -0.02, -0.045]} scale={[1.03, 1.03, 1]}>
          <planeGeometry args={[width, height]} />
          <meshBasicMaterial color="#0a0908" transparent opacity={0.92} />
        </mesh>
      </group>
    </group>
  );
}

function GlbAvatar({
  progressRef,
  pointer,
}: {
  progressRef: MutableRefObject<number>;
  pointer: Pointer;
}) {
  const body = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const { scene } = useGLTF(SCENE.glbPath);

  useAvatarMotion(body, head, progressRef, pointer);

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

function useAvatarMotion(
  body: MutableRefObject<THREE.Group | null>,
  head: MutableRefObject<THREE.Group | null>,
  progressRef: MutableRefObject<number>,
  pointer: Pointer,
) {
  useFrame((state, delta) => {
    const g = body.current;
    const h = head.current;
    if (!g || !h) return;

    const t = state.clock.elapsedTime;
    const p = progressRef.current;
    const dt = Math.min(delta, 0.05);

    // Idle: subtle breathing + micro sway
    const breath = Math.sin(t * 1.05) * 0.014;
    g.position.y = THREE.MathUtils.damp(g.position.y, breath, 4, dt);
    const breathScale = 1 + breath * 0.12;
    g.scale.x = THREE.MathUtils.damp(g.scale.x, breathScale, 4, dt);
    g.scale.y = THREE.MathUtils.damp(g.scale.y, breathScale, 4, dt);
    g.scale.z = THREE.MathUtils.damp(g.scale.z, breathScale, 4, dt);

    // Scroll: avatar yaw ~±7.5° (15° across journey); body stays otherwise stable
    const scrollYaw = (p - 0.5) * THREE.MathUtils.degToRad(15);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, scrollYaw, 3.2, dt);

    // Mouse: head follows cursor slightly (eye-focus feel)
    const targetPitch = pointer.current.y * -0.11;
    const targetYaw = pointer.current.x * 0.16;
    const idlePitch = Math.sin(t * 0.45) * 0.018;
    const idleRoll = Math.sin(t * 0.55) * 0.016;
    h.rotation.x = THREE.MathUtils.damp(
      h.rotation.x,
      targetPitch + idlePitch,
      3.4,
      dt,
    );
    h.rotation.y = THREE.MathUtils.damp(h.rotation.y, targetYaw, 3.4, dt);
    h.rotation.z = THREE.MathUtils.damp(h.rotation.z, idleRoll, 3, dt);
  });
}

/** Camera drifts slowly around the avatar with hero progress. */
function ScrollCamera({
  progressRef,
  mobile,
}: {
  progressRef: MutableRefObject<number>;
  mobile: boolean;
}) {
  useFrame((state, delta) => {
    const p = progressRef.current;
    const dt = Math.min(delta, 0.05);
    // Subtle journey orbit — keep face readable, avoid carnival spin
    const angle = (p - 0.5) * (mobile ? 0.06 : 0.1);
    const radius = mobile ? 2.35 : 2.2;
    const tx = Math.sin(angle) * radius;
    const tz = Math.cos(angle) * radius;
    const ty = 0.1 + p * 0.04;
    state.camera.position.x = THREE.MathUtils.damp(
      state.camera.position.x,
      tx,
      2.4,
      dt,
    );
    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      ty,
      2.4,
      dt,
    );
    state.camera.position.z = THREE.MathUtils.damp(
      state.camera.position.z,
      tz,
      2.4,
      dt,
    );
    state.camera.lookAt(0, 0.04, 0);
  });
  return null;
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
