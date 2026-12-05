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
        scrub: 0.55,
        onUpdate: (self) => {
          progressRef.current = self.progress;
        },
      },
    });

    if (name) {
      tl.to(name, { opacity: 1, ease: "none", duration: 0.08 }, 0.3);
      tl.to(name, { opacity: 1, ease: "none", duration: 0.34 }, 0.38);
      tl.to(name, { opacity: 0, ease: "none", duration: 0.08 }, 0.72);
    }

    if (greeting) {
      tl.to(greeting, { opacity: 1, ease: "none", duration: 0.06 }, 0.38);
      tl.to(greeting, { opacity: 1, ease: "none", duration: 0.24 }, 0.44);
      tl.to(greeting, { opacity: 0, ease: "none", duration: 0.08 }, 0.68);
    }

    if (cue) {
      tl.to(cue, { opacity: 0, ease: "none", duration: 0.1 }, 0.18);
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
      const show = smoothstep(0.86, 0.98, p);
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
