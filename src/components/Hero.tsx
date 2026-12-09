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
 * Cinematic product-launch hero — oversized figure as the object,
 * broken-grid type overlapping behind and in front of the cutout.
 * PortraitScene keeps the modular GLB swap (`/models/karol-head.glb`).
 */
export function Hero({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const nameRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const supportingRef = useRef<HTMLParagraphElement>(null);
  const cueRef = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();
  const t = content.hero;
  const [headlineLine1, headlineLine2] = t.headline.split("\n");

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const back = backRef.current;
    const front = frontRef.current;
    const portrait = portraitWrapRef.current;
    if (!section || !stage || reduced) return;

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom top",
      scrub: 0.65,
      onUpdate: (self) => {
        progressRef.current = self.progress;
        const p = self.progress;
        const leave = smoothstep(0.08, 0.9, p);

        if (portrait) {
          portrait.style.transform = `translate3d(0, ${p * -6}vh, 0) scale(${1 - leave * 0.04})`;
        }
        if (back) {
          back.style.transform = `translate3d(${p * -2}vw, ${p * -10}vh, 0)`;
          back.style.opacity = String(1 - leave * 0.85);
        }
        if (front) {
          front.style.transform = `translate3d(${p * 1.2}vw, ${p * -4}vh, 0)`;
          front.style.opacity = String(1 - leave * 0.9);
        }
        stage.style.filter = `blur(${leave * 5}px)`;
        stage.style.opacity = String(1 - leave * 0.55);
      },
    });

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      st.kill();
      stage.style.filter = "";
      stage.style.opacity = "";
      if (portrait) portrait.style.transform = "";
      if (back) {
        back.style.transform = "";
        back.style.opacity = "";
      }
      if (front) {
        front.style.transform = "";
        front.style.opacity = "";
      }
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
    gsap.set(nodes, { opacity: 0, y: 18, filter: "blur(8px)" });

    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    tl.to(name, { opacity: 0.72, y: 0, filter: "blur(0px)", duration: 1.25 }, 1.35)
      .to(headline, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.3 }, 1.7)
      .to(supporting, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.05 }, 2.15);

    if (cue) {
      tl.to(cue, { opacity: 0.65, y: 0, filter: "blur(0px)", duration: 0.9 }, 2.55);
    }

    return () => {
      tl.kill();
    };
  }, [reduced, content.locale]);

  return (
    <section
      className={`hero hero--cinematic${reduced ? " hero--reduced" : " hero--sequence"}`}
      id="start"
      ref={sectionRef}
    >
      <div className="hero-stage" ref={stageRef}>
        <div className="hero-type-back" ref={backRef} aria-hidden="true">
          <p className="hero-name hero-name--back" ref={reduced ? undefined : nameRef}>
            {t.name}
          </p>
        </div>

        <div className="hero-portrait-slot" ref={portraitWrapRef}>
          <PortraitScene
            alt={t.portraitAlt}
            progressRef={progressRef}
            reducedOverride={reduced || undefined}
          />
        </div>

        <div className="hero-type-front" ref={frontRef}>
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

        {!reduced ? (
          <a
            className="scroll-cue"
            href="#about"
            aria-label={t.scrollAria}
            ref={cueRef}
          >
            <span>{t.scroll}</span>
            <i />
          </a>
        ) : null}
      </div>
    </section>
  );
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
