'use client';

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { PortraitScene } from "./PortraitScene";
import { OrbitKeywords } from "./hero/OrbitKeywords";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/**
 * Hero beats driven by ONE scroll progress clock (0–1):
 * face → name/greeting → orbit → dissolve → echo strips.
 * Name/greeting fully clear before strips start (no GSAP-timeline desync).
 */
export function Hero({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const greetingRef = useRef<HTMLParagraphElement>(null);
  const cueRef = useRef<HTMLAnchorElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const t = content.hero;
  const echoes = content.projectEchoes;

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
    const greeting = greetingRef.current;
    const cue = cueRef.current;
    const cards = cardsRef.current;
    if (!name || !greeting || !cards) return;

    // Shared progress phases — strips never start until identity is gone
    const NAME_IN_A = 0.08;
    const NAME_IN_B = 0.16;
    const NAME_OUT_A = 0.5;
    const NAME_OUT_B = 0.66; // fully hidden before strips
    const GREET_IN_A = 0.12;
    const GREET_IN_B = 0.2;
    const GREET_OUT_A = 0.48;
    const GREET_OUT_B = 0.64;
    const STRIPS_A = 0.78;
    const STRIPS_B = 0.92;
    const CUE_OUT_A = 0.05;
    const CUE_OUT_B = 0.14;

    let raf = 0;
    let last = -1;

    const tick = () => {
      const p = progressRef.current;
      const q = Math.round(p * 240) / 240;
      if (q !== last) {
        last = q;

        const nameIn = smoothstep(NAME_IN_A, NAME_IN_B, p);
        const nameOut = 1 - smoothstep(NAME_OUT_A, NAME_OUT_B, p);
        const nameOpacity = nameIn * nameOut;
        name.style.opacity = String(nameOpacity);

        const greetIn = smoothstep(GREET_IN_A, GREET_IN_B, p);
        const greetOut = 1 - smoothstep(GREET_OUT_A, GREET_OUT_B, p);
        greeting.style.opacity = String(greetIn * greetOut);

        if (cue) {
          cue.style.opacity = String(0.55 * (1 - smoothstep(CUE_OUT_A, CUE_OUT_B, p)));
        }

        const show = smoothstep(STRIPS_A, STRIPS_B, p);
        cards.style.opacity = String(show);
        cards.style.pointerEvents = show > 0.55 ? "auto" : "none";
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
        ref={reduced ? undefined : greetingRef}
        style={reduced ? undefined : { opacity: 0 }}
      >
        {t.greeting}
      </p>
      {reduced ? (
        <OrbitKeywords keywords={t.keywords} progressRef={progressRef} reduced />
      ) : null}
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
          <div className="hero-strips is-static">
            {echoes.map((echo, i) => (
              <a
                key={echo.number}
                className={`hero-strip hero-strip--${i + 1}`}
                href="#memories"
              >
                <span>{echo.number}</span>
                <strong>{echo.title}</strong>
              </a>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="hero hero--sequence" id="start" ref={sectionRef}>
      <div className="hero-stage">
        <div className="hero-portrait-slot">
          <PortraitScene alt={t.portraitAlt} progressRef={progressRef} />
          <OrbitKeywords keywords={t.keywords} progressRef={progressRef} />
        </div>

        {identity}

        <div className="hero-strips" ref={cardsRef} style={{ opacity: 0 }}>
          {echoes.map((echo, i) => (
            <a
              key={echo.number}
              className={`hero-strip hero-strip--${i + 1}`}
              href="#memories"
            >
              <span>{echo.number}</span>
              <strong>{echo.title}</strong>
            </a>
          ))}
        </div>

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
