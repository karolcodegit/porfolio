import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState, type RefObject } from "react";
import { SCENE } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { AmbientField } from "./AmbientField";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  alt: string;
  /** Hero section element used as ScrollTrigger trigger. */
  triggerRef: RefObject<HTMLElement | null>;
  onRevealProgress?: (progress: number) => void;
};

/**
 * Silhouette → masked light reveal driven by GSAP ScrollTrigger.
 * When SCENE.useGlb is true, mount an R3F canvas in `.portrait-glb-slot`.
 */
export function PortraitScene({ alt, triggerRef, onRevealProgress }: Props) {
  const reduced = useReducedMotion();
  const planeRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const silhouetteRef = useRef<HTMLDivElement>(null);
  const [reveal, setReveal] = useState(0);

  useEffect(() => {
    const trigger = triggerRef.current;
    const plane = planeRef.current;
    const glow = glowRef.current;
    const silhouette = silhouetteRef.current;
    if (!trigger || !plane || reduced) return;

    // Initial: near-black silhouette, tight mask, soft blur
    gsap.set(plane, {
      filter: "brightness(0.08) contrast(1.15) saturate(0.2) blur(6px)",
      scale: 1.12,
      yPercent: 8,
      "--mask-size": "18%",
      "--mask-soft": "28%",
    });
    if (glow) gsap.set(glow, { opacity: 0.04, scale: 0.7 });
    if (silhouette) gsap.set(silhouette, { opacity: 0.85 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger,
        start: "top top",
        end: "bottom top",
        scrub: 0.65,
        onUpdate: (self) => {
          const p = self.progress;
          setReveal(p);
          onRevealProgress?.(p);
        },
      },
    });

    tl.to(
      plane,
      {
        filter: "brightness(1) contrast(1.05) saturate(0.9) blur(0px)",
        scale: 1,
        yPercent: 0,
        "--mask-size": "130%",
        "--mask-soft": "95%",
        ease: "none",
        duration: 1,
      },
      0,
    );

    if (glow) {
      tl.to(
        glow,
        { opacity: 0.55, scale: 1.15, ease: "none", duration: 1 },
        0,
      );
    }

    if (silhouette) {
      tl.to(silhouette, { opacity: 0, ease: "none", duration: 0.55 }, 0);
    }

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [triggerRef, reduced, onRevealProgress]);

  if (reduced) {
    return (
      <div className="portrait-scene is-static">
        <PortraitMedia alt={alt} />
      </div>
    );
  }

  return (
    <div className="portrait-scene">
      <AmbientField reveal={reveal} />
      <div ref={glowRef} className="portrait-glow" aria-hidden="true" />
      <div ref={planeRef} className="portrait-plane portrait-plane--masked">
        <PortraitMedia alt={alt} />
        <div
          ref={silhouetteRef}
          className="portrait-silhouette"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

function PortraitMedia({ alt }: { alt: string }) {
  if (SCENE.useGlb) {
    return (
      <div
        className="portrait-glb-slot"
        data-glb-path={SCENE.glbPath}
        aria-label={alt}
        role="img"
      />
    );
  }

  return (
    <img
      src={SCENE.portraitSrc}
      alt={alt}
      width={1400}
      height={1750}
      decoding="async"
      fetchPriority="high"
    />
  );
}
