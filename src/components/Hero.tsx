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

        const nameIn = smoothstep(0.06, 0.16, p);
        const nameOut = 1 - smoothstep(0.72, 0.9, p);
        name.style.opacity = String(nameIn * nameOut);

        const hIn = smoothstep(0.12, 0.22, p);
        const hOut = 1 - smoothstep(0.7, 0.88, p);
        headline.style.opacity = String(hIn * hOut);

        const sIn = smoothstep(0.18, 0.28, p);
        const sOut = 1 - smoothstep(0.68, 0.86, p);
        supporting.style.opacity = String(sIn * sOut);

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
        style={reduced ? undefined : { opacity: 0 }}
      >
        {t.name}
      </p>
      <h1
        className="hero-greeting"
        ref={reduced ? undefined : headlineRef}
        style={reduced ? undefined : { opacity: 0 }}
      >
        {t.headline}
      </h1>
      <p
        className={`hero-supporting${reduced ? " is-static" : ""}`}
        ref={reduced ? undefined : supportingRef}
        style={reduced ? undefined : { opacity: 0 }}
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
