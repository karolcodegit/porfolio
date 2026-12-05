'use client';

import { useEffect, useRef } from "react";
import type { MutableRefObject } from "react";

type Props = {
  keywords: string[];
  progressRef: MutableRefObject<number>;
  reduced?: boolean;
};

/**
 * Keywords orbit the portrait center from ~60% progress onward.
 * Transform-only for compositor-friendly motion.
 */
export function OrbitKeywords({ keywords, progressRef, reduced }: Props) {
  const rootRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (reduced) return;
    const root = rootRef.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-orbit]"));
    let raf = 0;
    let last = -1;

    const tick = () => {
      const p = progressRef.current;
      const q = Math.round(p * 180) / 180;
      if (q !== last) {
        last = q;
        // Earlier identity orbit; exit before portrait dissolve / strips
        const appear = smoothstep(0.22, 0.3, p);
        const hold = 1 - smoothstep(0.52, 0.62, p);
        const visibility = appear * hold;
        const spin = (p - 0.25) * Math.PI * 0.85;
        const blurPx = appear >= 1 ? 0 : (1 - appear) * 6;

        const n = items.length || 1;
        items.forEach((el, i) => {
          const base = (i / n) * Math.PI * 2;
          const angle = base + spin;
          const rx = Number.parseFloat(
            getComputedStyle(root).getPropertyValue("--orbit-rx") || "42",
          );
          const ry = Number.parseFloat(
            getComputedStyle(root).getPropertyValue("--orbit-ry") || "30",
          );
          const x = Math.cos(angle) * rx;
          const y = Math.sin(angle) * ry;
          el.style.opacity = String(visibility);
          // Origin is head center; keep each label centered on its orbit point
          el.style.transform = `translate(-50%, -50%) translate3d(${x}vmin, ${y}vmin, 0) scale(${0.92 + appear * 0.08})`;
          el.style.filter = `blur(${blurPx}px)`;
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [keywords, progressRef, reduced]);

  if (reduced) {
    return (
      <ul className="orbit-keywords is-static">
        {keywords.map((word) => (
          <li key={word}>{word}</li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="orbit-keywords" ref={rootRef} aria-hidden="true">
      {keywords.map((word) => (
        <li key={word} data-orbit>
          {word}
        </li>
      ))}
    </ul>
  );
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
