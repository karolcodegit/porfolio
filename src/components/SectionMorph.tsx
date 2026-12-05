'use client';

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Soft luminous bridges between sections (veil only — no transforms on
 * section roots, so sticky hero/story pinning stays intact).
 */
export function SectionMorph() {
  const reduced = useReducedMotion();
  const veilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const veil = veilRef.current;
    if (!veil || reduced) return;

    const sections = gsap.utils.toArray<HTMLElement>("main > section");
    const triggers: ScrollTrigger[] = [];

    sections.forEach((section, index) => {
      if (index === sections.length - 1) return;

      triggers.push(
        ScrollTrigger.create({
          trigger: section,
          start: "bottom 75%",
          end: "bottom top",
          scrub: 0.85,
          onUpdate: (self) => {
            const p = self.progress;
            // Sin curve peaks mid-transition for a morph “wash”
            const wash = Math.sin(p * Math.PI);
            gsap.set(veil, {
              opacity: wash * 0.7,
              "--morph-x": `${20 + p * 60}%`,
              "--morph-y": `${40 + Math.sin(p * Math.PI) * 20}%`,
              "--morph-scale": 0.9 + wash * 0.35,
            });
          },
          onLeave: () => gsap.set(veil, { opacity: 0 }),
          onLeaveBack: () => gsap.set(veil, { opacity: 0 }),
        }),
      );
    });

    return () => {
      triggers.forEach((t) => t.kill());
      gsap.set(veil, { opacity: 0 });
    };
  }, [reduced]);

  if (reduced) return null;

  return <div className="section-morph-veil" ref={veilRef} aria-hidden="true" />;
}
