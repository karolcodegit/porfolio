'use client';

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { PortraitScene } from "./PortraitScene";
import { ConstellationCanvas } from "./hero/ConstellationCanvas";
import { OrbitKeywords } from "./hero/OrbitKeywords";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/**
 * Cinematic opening where Karol appears — then hands the visitor his mind.
 * Composition: portrait is the hero (clear, lower); name lives in a dedicated
 * left / below area — never over the eyes.
 * Beats: eyes → face → name → orbit keywords → constellation → memory echoes.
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
    const letters = name
      ? Array.from(name.querySelectorAll<HTMLElement>("[data-letter]"))
      : [];

    gsap.set(letters, {
      opacity: 0,
      filter: "blur(16px)",
      yPercent: 40,
      rotateX: 55,
      scale: 0.85,
      transformOrigin: "50% 100%",
    });
    if (greeting) gsap.set(greeting, { opacity: 0, filter: "blur(10px)", y: 12 });
    if (cue) gsap.set(cue, { opacity: 0.45 });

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

    // Name: reveal → long readable hold → exit without blur
    if (letters.length) {
      tl.to(
        letters,
        {
          opacity: 1,
          filter: "blur(0px)",
          yPercent: 0,
          rotateX: 0,
          scale: 1,
          stagger: 0.02,
          ease: "none",
          duration: 0.08,
        },
        0.3,
      );
      tl.set(
        letters,
        { opacity: 1, filter: "blur(0px)", yPercent: 0, rotateX: 0, scale: 1 },
        0.4,
      );
      tl.to(
        letters,
        {
          opacity: 1,
          filter: "blur(0px)",
          yPercent: 0,
          rotateX: 0,
          scale: 1,
          ease: "none",
          duration: 0.28,
        },
        0.4,
      );
      tl.to(
        letters,
        {
          opacity: 0,
          filter: "blur(0px)",
          yPercent: -14,
          scale: 1,
          stagger: 0.01,
          ease: "none",
          duration: 0.1,
        },
        0.72,
      );
    }

    if (greeting) {
      tl.to(
        greeting,
        {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          ease: "none",
          duration: 0.06,
        },
        0.38,
      );
      tl.set(greeting, { opacity: 1, filter: "blur(0px)", y: 0 }, 0.45);
      tl.to(
        greeting,
        {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          ease: "none",
          duration: 0.2,
        },
        0.45,
      );
      tl.to(
        greeting,
        {
          opacity: 0,
          filter: "blur(0px)",
          y: -12,
          ease: "none",
          duration: 0.08,
        },
        0.68,
      );
    }

    if (cue) {
      tl.to(cue, { opacity: 0, y: -16, ease: "none", duration: 0.1 }, 0.18);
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
      cards.style.transform = `translate3d(0, ${(1 - show) * 28}px, 0)`;
      cards.style.pointerEvents = show > 0.6 ? "auto" : "none";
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
        aria-label={t.name}
      >
        {reduced
          ? t.name
          : t.name.split("").map((ch, i) =>
              ch === " " ? (
                <span key={`sp-${i}`} className="hero-name-space">
                  {" "}
                </span>
              ) : (
                <span key={`l-${i}`} data-letter className="hero-name-letter">
                  {ch}
                </span>
              ),
            )}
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
        <ConstellationCanvas progressRef={progressRef} projects={echoes} />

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
