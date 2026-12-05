"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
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

/** Single thesis pin — readable hold, then handoff to rooms. */
const PIN_VH = 90;

type Props = {
  content: Content;
};

/**
 * One large thesis statement — systems that help people focus.
 */
export function LivingQuote({ content }: Props) {
  const ref = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const text = content.thesis.text;

  useEffect(() => {
    const section = ref.current;
    const line = lineRef.current;
    if (!section || !line || reduced) return;

    gsap.set(line, { ...TEXT_HIDDEN, scale: 0.98 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 0.4,
        start: "top top",
        end: () => `+=${PIN_VH}vh`,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    tl.to(line, { ...TEXT_CLEAR, ease: "none", duration: REVEAL_END }, 0);
    tl.set(line, { ...TEXT_CLEAR }, REVEAL_END);
    tl.to(
      line,
      { ...TEXT_CLEAR, ease: "none", duration: READING_END - REVEAL_END },
      REVEAL_END,
    );
    tl.to(
      line,
      { ...TEXT_EXIT, ease: "none", duration: 1 - READING_END },
      READING_END,
    );

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [reduced, content.locale, text]);

  return (
    <section className="scene scene-quote" id="thesis" ref={ref}>
      <p className="living-quote" ref={lineRef}>
        <span className="living-quote-mark" aria-hidden="true">
          “
        </span>
        {text}
      </p>
    </section>
  );
}
