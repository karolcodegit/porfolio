"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { PortraitScene } from "./PortraitScene";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/**
 * Intro only: face → name → one builder sentence.
 * Name + sentence fade before the next section; portrait stays.
 */
export function Hero({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const sentenceRef = useRef<HTMLParagraphElement>(null);
  const cueRef = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();
  const t = content.hero;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduced) return;

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        progressRef.current = self.progress;
      },
    });

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      st.kill();
    };
  }, [reduced, content.locale]);

  useEffect(() => {
    if (reduced) return;
    const name = nameRef.current;
    const sentence = sentenceRef.current;
    const cue = cueRef.current;
    if (!name || !sentence) return;

    const NAME_IN_A = 0.08;
    const NAME_IN_B = 0.18;
    const NAME_OUT_A = 0.72;
    const NAME_OUT_B = 0.9;
    const LINE_IN_A = 0.14;
    const LINE_IN_B = 0.24;
    const LINE_OUT_A = 0.7;
    const LINE_OUT_B = 0.88;
    const CUE_OUT_A = 0.08;
    const CUE_OUT_B = 0.2;

    let raf = 0;
    let last = -1;

    const tick = () => {
      const p = progressRef.current;
      const q = Math.round(p * 240) / 240;
      if (q !== last) {
        last = q;

        const nameIn = smoothstep(NAME_IN_A, NAME_IN_B, p);
        const nameOut = 1 - smoothstep(NAME_OUT_A, NAME_OUT_B, p);
        name.style.opacity = String(nameIn * nameOut);

        const lineIn = smoothstep(LINE_IN_A, LINE_IN_B, p);
        const lineOut = 1 - smoothstep(LINE_OUT_A, LINE_OUT_B, p);
        sentence.style.opacity = String(lineIn * lineOut);

        if (cue) {
          cue.style.opacity = String(
            0.55 * (1 - smoothstep(CUE_OUT_A, CUE_OUT_B, p)),
          );
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  const identity = (
    <div className="hero-identity">
      <h1
        className="hero-name"
        ref={reduced ? undefined : nameRef}
        style={reduced ? undefined : { opacity: 0 }}
      >
        {t.name}
      </h1>
      <p
        className={`hero-greeting${reduced ? " is-static" : ""}`}
        ref={reduced ? undefined : sentenceRef}
        style={reduced ? undefined : { opacity: 0 }}
      >
        {t.sentence}
      </p>
    </div>
  );

  if (reduced) {
    return (
      <section className="hero hero--reduced" id="start" ref={sectionRef}>
        <div className="hero-stage">
          <div className="hero-portrait-slot">
            <PortraitScene
              alt={t.portraitAlt}
              progressRef={progressRef}
              reducedOverride
            />
          </div>
          {identity}
        </div>
      </section>
    );
  }

  return (
    <section className="hero hero--sequence" id="start" ref={sectionRef}>
      <div className="hero-stage">
        <div className="hero-portrait-slot">
          <PortraitScene alt={t.portraitAlt} progressRef={progressRef} />
        </div>

        {identity}

        <a
          className="scroll-cue"
          href="#thoughts"
          aria-label={t.scrollAria}
          ref={cueRef}
        >
          <span>{t.scroll}</span>
          <i />
        </a>
      </div>
    </section>
  );
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
