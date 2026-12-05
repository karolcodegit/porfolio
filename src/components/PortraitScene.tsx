"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, type MutableRefObject } from "react";
import { SCENE } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";

const PortraitGlb = dynamic(
  () => import("./r3f/PortraitGlb").then((m) => m.PortraitGlb),
  { ssr: false, loading: () => <div className="portrait-glb-slot" /> },
);

type Props = {
  alt: string;
  /** Shared 0–1 hero sequence progress (written by Hero ScrollTrigger). */
  progressRef: MutableRefObject<number>;
  reducedOverride?: boolean;
};

/**
 * Portrait slot: R3F avatar when SCENE.useGlb, else photo.
 * Eyes→face mask still driven by hero progress (CSS). Reduced-motion → static photo.
 */
export function PortraitScene({ alt, progressRef, reducedOverride }: Props) {
  const reducedHook = useReducedMotion();
  const reduced = reducedOverride ?? reducedHook;
  const planeRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const silhouetteRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    const plane = planeRef.current;
    const glow = glowRef.current;
    const silhouette = silhouetteRef.current;
    const root = rootRef.current;
    if (!plane || !root) return;

    let raf = 0;
    let last = -1;

    const apply = (p: number) => {
      // Face lands fast; dissolve finishes before echo strips
      const face = smoothstep(0, 0.1, p);
      const dissolve = smoothstep(0.58, 0.74, p);

      // Expand past the frame so soft mask edge never flat-crops hair
      const maskW = lerp(7, 160, face);
      const maskH = lerp(5, 160, face);
      const maskY = lerp(34, 48, face);
      const brightness = lerp(0.55, 1.02, face);
      const contrast = lerp(1.25, 1.05, face);
      const saturate = lerp(0.05, 0.45, face);
      const blur = lerp(2.5, 0, face) + dissolve * 10;
      const scale = lerp(1.14, 1, face) + dissolve * 0.08;
      const opacity = 1 - dissolve;

      plane.style.setProperty("--mask-w", `${maskW}%`);
      plane.style.setProperty("--mask-h", `${maskH}%`);
      plane.style.setProperty("--mask-y", `${maskY}%`);
      // Drop mask entirely once face is open — eliminates hard crown crop
      if (face >= 0.98) {
        plane.style.webkitMaskImage = "none";
        plane.style.maskImage = "none";
      } else {
        plane.style.webkitMaskImage = "";
        plane.style.maskImage = "";
      }
      plane.style.filter = `brightness(${brightness}) contrast(${contrast}) saturate(${saturate}) blur(${blur}px)`;
      plane.style.opacity = String(opacity);
      plane.style.transform = `translate3d(0, ${lerp(4, 0, face)}%, 0) scale(${scale})`;

      if (glow) {
        glow.style.opacity = String(lerp(0.04, 0.45, face) * (1 - dissolve));
        glow.style.transform = `scale(${lerp(0.55, 1.1, face)})`;
      }
      if (silhouette) {
        silhouette.style.opacity = String(lerp(0.75, 0, face * 1.2));
      }
    };

    apply(0);

    const tick = () => {
      const p = progressRef.current;
      const quantized = Math.round(p * 240) / 240;
      if (quantized !== last) {
        last = quantized;
        apply(p);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, [progressRef, reduced]);

  if (reduced) {
    return (
      <div className="portrait-scene is-static">
        <PortraitPhoto alt={alt} />
      </div>
    );
  }

  return (
    <div className="portrait-scene" ref={rootRef}>
      <div ref={glowRef} className="portrait-glow" aria-hidden="true" />
      <div ref={planeRef} className="portrait-plane portrait-plane--masked">
        {SCENE.useGlb && SCENE.glbReady ? (
          <PortraitGlb alt={alt} progressRef={progressRef} />
        ) : (
          /* Until real GLB exists: CSS img — full hair, no canvas frustum crop */
          <PortraitPhoto alt={alt} />
        )}
        <div
          ref={silhouetteRef}
          className="portrait-silhouette"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

function PortraitPhoto({ alt }: { alt: string }) {
  return (
    <img
      src={SCENE.portraitSrc}
      alt={alt}
      width={944}
      height={1300}
      decoding="async"
      fetchPriority="high"
    />
  );
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
