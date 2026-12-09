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
 * Editorial identity hero — air and hierarchy, not billboard scale.
 * Hierarchy: Person → Statement → Name → Nav.
 * PortraitScene = photo now / GLB later.
 */
export function Hero({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const nameLayerRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const supportingRef = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const t = content.hero;
  const [headlineLine1, headlineLine2] = t.headline.split("\n");

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const nameLayer = nameLayerRef.current;
    const statement = statementRef.current;
    const portrait = portraitWrapRef.current;
    if (!section || !stage || reduced) return;

    let raf = 0;
    const applyParallax = () => {
      const p = progressRef.current;
      const leave = smoothstep(0.06, 0.88, p);
      const mx = pointerRef.current.x;
      const my = pointerRef.current.y;

      if (portrait) {
        portrait.style.transform = `translate3d(${mx * -5}px, calc(${p * -4}vh + ${my * -3}px), 0) scale(${1 - leave * 0.025})`;
      }
      if (nameLayer) {
        nameLayer.style.transform = `translate3d(calc(${p * -1.2}vw + ${mx * 8}px), calc(${p * -4}vh + ${my * 5}px), 0)`;
        nameLayer.style.opacity = String(0.34 * (1 - leave * 0.7));
      }
      if (statement) {
        statement.style.transform = `translate3d(${mx * -2}px, calc(${p * -1.2}vh + ${my * -2}px), 0)`;
        statement.style.opacity = String(1 - leave * 0.95);
      }
      stage.style.filter = `blur(${leave * 3}px)`;
      stage.style.opacity = String(1 - leave * 0.45);
    };

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom top",
      scrub: 0.7,
      onUpdate: (self) => {
        progressRef.current = self.progress;
        applyParallax();
      },
    });

    const onPointer = (event: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointerRef.current.x = (event.clientX / w - 0.5) * 2;
      pointerRef.current.y = (event.clientY / h - 0.5) * 2;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(applyParallax);
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    requestAnimationFrame(() => ScrollTrigger.refresh());
    applyParallax();

    return () => {
      st.kill();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      stage.style.filter = "";
      stage.style.opacity = "";
      if (portrait) portrait.style.transform = "";
      if (nameLayer) {
        nameLayer.style.transform = "";
        nameLayer.style.opacity = "";
      }
      if (statement) {
        statement.style.transform = "";
        statement.style.opacity = "";
      }
    };
  }, [reduced, content.locale]);

  // Reveal: Person (PortraitScene) → Statement → Name (quiet)
  useEffect(() => {
    if (reduced) return;
    const nameLayer = nameLayerRef.current;
    const headline = headlineRef.current;
    const supporting = supportingRef.current;
    if (!nameLayer || !headline || !supporting) return;

    gsap.set(nameLayer, { opacity: 0, y: 4 });
    gsap.set([headline, supporting], { opacity: 0, y: 8, filter: "blur(3px)" });

    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    // Person emerges in PortraitScene; then Statement → Name
    tl.to(headline, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1 }, 1.35)
      .to(supporting, { opacity: 0.65, y: 0, filter: "blur(0px)", duration: 0.8 }, 1.65)
      .to(nameLayer, { opacity: 0.34, y: 0, duration: 1.15 }, 1.95);

    return () => {
      tl.kill();
    };
  }, [reduced, content.locale]);

  return (
    <section
      className={`hero hero--identity${reduced ? " hero--reduced" : " hero--sequence"}`}
      id="start"
      ref={sectionRef}
    >
      <div className="hero-stage" ref={stageRef}>
        {/* Name — quiet support behind the figure */}
        <div className="hero-type-back" ref={nameLayerRef} aria-hidden="true">
          <p className="hero-name hero-name--back">{t.name}</p>
        </div>

        {/* Person */}
        <div className="hero-portrait-slot" ref={portraitWrapRef}>
          <PortraitScene
            alt={t.portraitAlt}
            progressRef={progressRef}
            reducedOverride={reduced || undefined}
          />
          <span className="hero-figure-haze" aria-hidden="true" />
          <span className="hero-contact-shadow" aria-hidden="true" />
        </div>

        {/* Statement — primary message, clear of the face */}
        <div
          className={`hero-statement${reduced ? " is-static" : ""}`}
          ref={statementRef}
        >
          <h1
            className="hero-greeting"
            ref={reduced ? undefined : headlineRef}
          >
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
      </div>
    </section>
  );
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
