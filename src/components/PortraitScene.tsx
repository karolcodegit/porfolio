"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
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

    // Scroll-driven emergence: the person resolves out of the dark during phase 1
    const apply = (p: number) => {
      const enter = smoothstep(0.02, 0.22, p);
      const e = easeOutCubic(enter);
      enteredRef.current = e >= 1;

      const leave = smoothstep(0.86, 1, p);
      const opacity = (0.16 + e * 0.84) * (1 - leave * 0.35);
      const blur = (1 - e) * 10 + leave * 2;
      const brightness = 0.38 + e * 0.64 - leave * 0.1;
      const scale = 1.05 - e * 0.05 - leave * 0.015;
      const y = (1 - e) * 26 + leave * -14;

      plane.style.opacity = String(opacity);
      plane.style.filter = `brightness(${brightness}) contrast(${0.96 + e * 0.05}) saturate(0.94) blur(${blur}px)`;
      plane.style.transform = `translate3d(0, ${y}px, 0) scale(${scale})`;

      if (glow) {
        glow.style.opacity = "0";
      }
    };

    apply(0);

    const tick = () => {
      const p = progressRef.current;
      const quantized = Math.round(p * 480) / 480;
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
        <div className="portrait-plane" style={{ opacity: 1 }}>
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
    <Image
      src={SCENE.portraitSrc}
      alt={alt}
      width={944}
      height={1300}
      priority
      fetchPriority="high"
      sizes="(max-width: 800px) 70vw, 46vw"
      decoding="async"
    />
  );
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
