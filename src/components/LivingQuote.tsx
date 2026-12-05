'use client';

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import {
  READING_END,
  REVEAL_END,
  TEXT_CLEAR,
  TEXT_EXIT,
  TEXT_HIDDEN,
} from "../scroll/readableReveal";

gsap.registerPlugin(ScrollTrigger);

/** Per-quote pin distance — tight handoff into Memories. */
const PIN_VH = 75;

type Props = {
  content: Content;
};

/**
 * Pinned living quote — stop and read; blur only on entrance.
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

    gsap.set(line, { ...TEXT_HIDDEN, scale: 0.97 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 0.45,
        start: "top top",
        end: () => `+=${PIN_VH * Math.max(quotes.length, 1)}vh`,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (p < REVEAL_END || p >= READING_END) return;
          const reading = Math.min(
            1,
            Math.max(0, (p - REVEAL_END) / (READING_END - REVEAL_END)),
          );
          const next = Math.min(
            quotes.length - 1,
            Math.floor(reading * quotes.length),
          );
          setIndex((prev) => (prev === next ? prev : next));
        },
      },
    });

    // Timeline spans 0–1 so scrub maps 1:1 to scroll progress
    tl.to(line, { ...TEXT_CLEAR, ease: "none", duration: REVEAL_END }, 0);
    tl.set(line, { ...TEXT_CLEAR }, REVEAL_END);
    tl.to(
      line,
      { ...TEXT_CLEAR, ease: "none", duration: READING_END - REVEAL_END },
      REVEAL_END,
    );
    // Exit before Memories — no overlap with next scene
    tl.to(
      line,
      { ...TEXT_EXIT, ease: "none", duration: 1 - READING_END },
      READING_END,
    );

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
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
