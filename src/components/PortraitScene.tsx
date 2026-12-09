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
 * Single hero figure container — photo cutout today, GLB later.
 * Layout contract (do not change without updating `.hero-portrait-slot` CSS):
 *   - fills the portrait slot; face/center ~30% from top of the figure box
 *   - height driven by slot vh (not intrinsic image size)
 * Swap: drop `/public/models/karol-head.glb`, set `SCENE.useGlb` + `glbReady`.
 */
export function PortraitScene({ alt, progressRef, reducedOverride }: Props) {
  const reducedHook = useReducedMotion();
  const reduced = reducedOverride ?? reducedHook;
  const planeRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const enteredRef = useRef(false);

  useEffect(() => {
    if (reduced) return;
    const plane = planeRef.current;
    const glow = glowRef.current;
    const root = rootRef.current;
    if (!plane || !root) return;

    let raf = 0;
    let last = -1;
    const start = performance.now();
    const emergeMs = 2800;

    const apply = (p: number, now: number) => {
      const emerge = Math.min(1, Math.max(0, (now - start) / emergeMs));
      const e = easeOutCubic(emerge);
      enteredRef.current = e >= 1;

      const leave = smoothstep(0.4, 0.95, p);
      const opacity = e * (1 - leave * 0.35);
      const blur = (1 - e) * 18 + leave * 3;
      const brightness = 0.22 + e * 0.78 - leave * 0.08;
      const scale = 1.06 - e * 0.06 - leave * 0.015;
      const y = (1 - e) * 28 + leave * -8;

      plane.style.opacity = String(opacity);
      plane.style.filter = `brightness(${brightness}) contrast(${0.94 + e * 0.08}) saturate(0.95) blur(${blur}px)`;
      plane.style.transform = `translate3d(0, ${y}px, 0) scale(${scale})`;

      if (glow) {
        glow.style.opacity = String(0.05 + e * 0.42 - leave * 0.18);
        glow.style.transform = `scale(${0.86 + e * 0.22})`;
      }
    };

    apply(0, start);

    const tick = (now: number) => {
      const p = progressRef.current;
      const quantized =
        Math.round((p + emergeProgress(now, start, emergeMs)) * 240) / 240;
      if (quantized !== last || !enteredRef.current) {
        last = quantized;
        apply(p, now);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, [progressRef, reduced]);

  if (reduced) {
    return (
      <div className="portrait-scene is-static">
        <div className="portrait-plane">
          <PortraitPhoto alt={alt} />
        </div>
      </div>
    );
  }

  return (
    <div className="portrait-scene" ref={rootRef}>
      <div ref={glowRef} className="portrait-glow" aria-hidden="true" />
      <div ref={planeRef} className="portrait-plane">
        {SCENE.useGlb ? (
          <PortraitGlb alt={alt} progressRef={progressRef} />
        ) : (
          <PortraitPhoto alt={alt} />
        )}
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

function emergeProgress(now: number, start: number, ms: number) {
  return Math.min(1, Math.max(0, (now - start) / ms));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
