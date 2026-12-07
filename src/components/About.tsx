"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import {
  PIN,
  READING_END,
  REVEAL_END,
  TEXT_CLEAR,
  TEXT_EXIT,
  TEXT_HIDDEN,
} from "../scroll/readableReveal";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/** Short builder intro — not a CV, not My Thinking. */
export function About({ content }: Props) {
  const ref = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const t = content.about;

  useEffect(() => {
    const section = ref.current;
    const stage = stageRef.current;
    if (!section || !stage || reduced) return;

    gsap.set(stage, { ...TEXT_HIDDEN });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: PIN.scrub,
        start: "top top",
        end: () => `+=${PIN.thesisVh}vh`,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    const r = REVEAL_END;
    tl.to(stage, { ...TEXT_CLEAR, ease: "none", duration: r }, 0);
    tl.set(stage, { ...TEXT_CLEAR }, r);
    tl.to(
      stage,
      {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        ease: "none",
        duration: READING_END - r,
      },
      r,
    );
    tl.to(
      stage,
      { ...TEXT_EXIT, ease: "none", duration: 1 - READING_END },
      READING_END,
    );

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [reduced, content.locale]);

  return (
    <section
      className={`scene scene-about${reduced ? " is-static" : ""}`}
      id="about"
      ref={ref}
    >
      <div
        className="about-stage"
        ref={stageRef}
        style={reduced ? undefined : { opacity: 0 }}
      >
        <p className="about-kicker">{t.anchor}</p>
        <h2 className="about-headline">{t.headline}</h2>
        {t.paragraphs.map((p) => (
          <p key={p.slice(0, 24)} className="about-body">
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}
