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
 * Cinematic opening where Karol appears — then hands the visitor his mind.
 * Composition: portrait is the hero (clear, lower); name lives in a dedicated
 * left / below area — never over the eyes.
 * Beats: eyes → face → name → orbit identities → memory echoes.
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

    const name = nameRef.current;
    const cue = cueRef.current;
    const greeting = greetingRef.current;

    // Whole-name fade — remember the person, not kinetic letter effects
    if (name) gsap.set(name, { opacity: 0 });
    if (greeting) gsap.set(greeting, { opacity: 0 });
    if (cue) gsap.set(cue, { opacity: 0.55 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.35,
        onUpdate: (self) => {
          progressRef.current = self.progress;
        },
      },
    });

    // Compressed beats — portrait complete before strips; no overlap with hide
    if (name) {
      tl.to(name, { opacity: 1, ease: "none", duration: 0.06 }, 0.1);
      tl.to(name, { opacity: 1, ease: "none", duration: 0.28 }, 0.16);
      tl.to(name, { opacity: 0, ease: "none", duration: 0.06 }, 0.5);
    }

    if (greeting) {
      tl.to(greeting, { opacity: 1, ease: "none", duration: 0.05 }, 0.14);
      tl.to(greeting, { opacity: 1, ease: "none", duration: 0.22 }, 0.19);
      tl.to(greeting, { opacity: 0, ease: "none", duration: 0.05 }, 0.48);
    }

    if (cue) {
      tl.to(cue, { opacity: 0, ease: "none", duration: 0.06 }, 0.08);
    }

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [reduced, content.locale]);

  useEffect(() => {
    if (reduced) return;
    const cards = cardsRef.current;
    if (!cards) return;
    let raf = 0;
    const tick = () => {
      const p = progressRef.current;
      // After portrait dissolve (ends ~0.74) — never overlap the hide
      const show = smoothstep(0.78, 0.92, p);
      cards.style.opacity = String(show);
      cards.style.pointerEvents = show > 0.6 ? "auto" : "none";
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  const identity = (
    <div className="hero-identity">
      <h1 className="hero-name" ref={reduced ? undefined : nameRef}>
        {t.name}
      </h1>
      <p
        className={`hero-greeting${reduced ? " is-static" : ""}`}
        ref={reduced ? undefined : greetingRef}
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

        <div className="hero-strips" ref={cardsRef}>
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
