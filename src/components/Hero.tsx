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
 * Hero: Apple-keynote first slide — copy left, portrait right.
 * PortraitScene keeps the modular GLB swap (`/models/karol-head.glb`).
 */
export function Hero({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const nameRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const supportingRef = useRef<HTMLParagraphElement>(null);
  const cueRef = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();
  const t = content.hero;

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage || reduced) return;

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom top",
      scrub: 0.55,
      onUpdate: (self) => {
        progressRef.current = self.progress;
        const leave = smoothstep(0.12, 0.92, self.progress);
        stage.style.opacity = String(1 - leave * 0.92);
        stage.style.filter = `blur(${leave * 6}px)`;
        stage.style.transform = `translate3d(0, ${leave * -4}vh, 0) scale(${1 - leave * 0.025})`;
      },
    });

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      st.kill();
      stage.style.opacity = "";
      stage.style.filter = "";
      stage.style.transform = "";
    };
  }, [reduced, content.locale]);

  useEffect(() => {
    if (reduced) return;
    const name = nameRef.current;
    const headline = headlineRef.current;
    const supporting = supportingRef.current;
    const cue = cueRef.current;
    if (!name || !headline || !supporting) return;

    const nodes = [name, headline, supporting, cue].filter(Boolean) as HTMLElement[];
    gsap.set(nodes, { opacity: 0, y: 14, filter: "blur(6px)" });

    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    tl.to(name, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.05 }, 1.15)
      .to(headline, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.15 }, 1.45)
      .to(supporting, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1 }, 1.85);

    if (cue) {
      tl.to(cue, { opacity: 0.7, y: 0, filter: "blur(0px)", duration: 0.85 }, 2.25);
    }

    return () => {
      tl.kill();
    };
  }, [reduced, content.locale]);

  const [headlineLine1, headlineLine2] = t.headline.split("\n");

  const identity = (
    <div className="hero-identity">
      <p className="hero-name" ref={reduced ? undefined : nameRef}>
        {t.name}
      </p>
      <h1 className="hero-greeting" ref={reduced ? undefined : headlineRef}>
        <span className="hero-greeting-line">{headlineLine1}</span>
        {headlineLine2 ? (
          <span className="hero-greeting-line">{headlineLine2}</span>
        ) : null}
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
        <div className="hero-stage" ref={stageRef}>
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
      <div className="hero-stage" ref={stageRef}>
        {identity}

        <div className="hero-portrait-slot">
          <PortraitScene alt={t.portraitAlt} progressRef={progressRef} />
        </div>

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
