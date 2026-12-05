'use client';

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/**
 * Dynamic quote that shifts with scroll — Karol speaking aside.
 */
export function LivingQuote({ content }: Props) {
  const ref = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const quotes = content.quotes;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const section = ref.current;
    const line = lineRef.current;
    if (!section || !line || reduced || quotes.length === 0) return;

    gsap.set(line, { opacity: 0.35, filter: "blur(8px)", scale: 0.98 });

    const tween = gsap.to(line, {
      opacity: 1,
      filter: "blur(0px)",
      scale: 1,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top 70%",
        end: "center center",
        scrub: 0.6,
        onUpdate: (self) => {
          const next = Math.min(
            quotes.length - 1,
            Math.floor(self.progress * quotes.length),
          );
          setIndex((prev) => (prev === next ? prev : next));
        },
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [reduced, content.locale, quotes.length]);

  const text = quotes[index]?.text ?? quotes[0]?.text ?? "";

  return (
    <section className="scene scene-quote" id="voice" ref={ref} aria-live="polite">
      <p className="living-quote" ref={lineRef}>
        <span className="living-quote-mark" aria-hidden="true">
          “
        </span>
        {text}
      </p>
    </section>
  );
}
