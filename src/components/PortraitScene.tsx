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
 * Portrait slot — modular hero face.
 * Photo by default (`SCENE.useGlb: false`).
 * Future R3F head: drop `/public/models/karol-head.glb`, set useGlb+glbReady.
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
      const face = smoothstep(0, 0.14, p);

      // Start with the full portrait. A small easing on scroll keeps the
      // portrait present without making visitors scroll to discover it.
      const maskW = lerp(130, 122, face);
      const maskH = lerp(110, 108, face);
      const maskY = 42;
      const brightness = 1;
      const contrast = 1;
      const saturate = 0.9;
      const blur = 0;
      const scale = lerp(1, 0.98, face);

      plane.style.setProperty("--mask-w", `${maskW}%`);
      plane.style.setProperty("--mask-h", `${maskH}%`);
      plane.style.setProperty("--mask-y", `${maskY}%`);
      plane.style.filter = `brightness(${brightness}) contrast(${contrast}) saturate(${saturate}) blur(${blur}px)`;
      plane.style.opacity = String(
        1 - smoothstep(0.62, 1, progressRef.current) * 0.22,
      );
      plane.style.transform = `translate3d(0, ${lerp(0, -1.5, face)}%, 0) scale(${scale})`;

      if (glow) {
        glow.style.opacity = String(lerp(0.2, 0.3, face));
        glow.style.transform = `scale(${lerp(0.9, 1.05, face)})`;
      }
      if (silhouette) {
        silhouette.style.opacity = "0";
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
        {SCENE.useGlb ? (
          <PortraitGlb alt={alt} progressRef={progressRef} />
        ) : (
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
