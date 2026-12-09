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
 * Hero: large portrait + name + headline + supporting line.
 * PortraitScene is the modular swap point for future /models/karol-head.glb.
 */
export function Hero({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const headlineRef = useRef<HTMLParagraphElement>(null);
  const supportingRef = useRef<HTMLParagraphElement>(null);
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
    const headline = headlineRef.current;
    const supporting = supportingRef.current;
    const cue = cueRef.current;
    if (!name || !headline || !supporting) return;

    let raf = 0;
    let last = -1;

    const tick = () => {
      const p = progressRef.current;
      const q = Math.round(p * 240) / 240;
      if (q !== last) {
        last = q;

        // Keep identity visible on first paint; only fade it after the
        // visitor has had time to read the opening screen.
        const contentOpacity = 1 - smoothstep(0.5, 0.96, p);
        name.style.opacity = String(contentOpacity);
        headline.style.opacity = String(contentOpacity);
        supporting.style.opacity = String(contentOpacity);

        if (cue) {
          cue.style.opacity = String(0.55 * (1 - smoothstep(0.08, 0.22, p)));
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  const identity = (
    <div className="hero-identity">
      <p
        className="hero-name"
        ref={reduced ? undefined : nameRef}
      >
        {t.name}
      </p>
      <h1
        className="hero-greeting"
        ref={reduced ? undefined : headlineRef}
      >
        {t.headline}
      </h1>
      <p
        className={`hero-supporting${reduced ? " is-static" : ""}`}
        ref={reduced ? undefined : supportingRef}
      >
        {t.supporting}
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
          href="#about"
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
