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
 * Asymmetric poster — Person (right) → Statement (left) → KAROL → ZNOJKIEWICZ.
 * Diagonal bridge: KAROL up-left → figure → ZNOJKIEWICZ down-right.
 */
export function Hero({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const givenRef = useRef<HTMLParagraphElement>(null);
  const familyRef = useRef<HTMLParagraphElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const supportingRef = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const t = content.hero;
  const [headlineLine1, headlineLine2] = t.headline.split("\n");
  const [givenName, ...familyParts] = t.name.trim().split(/\s+/);
  const familyName = familyParts.join(" ") || givenName;

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const given = givenRef.current;
    const family = familyRef.current;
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
        portrait.style.transform = `translate3d(${mx * -5}px, calc(${p * -3.5}vh + ${my * -3}px), 0) scale(${1 - leave * 0.02})`;
        portrait.style.opacity = String(1 - leave * 0.35);
      }
      if (given) {
        given.style.transform = `translate3d(calc(${mx * 7}px + ${p * -1.1}vw), ${my * 3}px, 0)`;
        given.style.opacity = String(0.55 * (1 - leave * 0.6));
      }
      if (family) {
        family.style.transform = `translate3d(calc(${mx * 10}px + ${p * -1.8}vw), ${my * 5}px, 0)`;
        family.style.opacity = String(0.36 * (1 - leave * 0.65));
      }
      if (statement) {
        statement.style.transform = `translate3d(${mx * -2}px, calc(${p * -1.4}vh + ${my * -2}px), 0)`;
        statement.style.opacity = String(1 - leave * 0.9);
      }
      stage.style.filter = `blur(${leave * 2.5}px)`;
      stage.style.opacity = String(1 - leave * 0.4);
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
      if (portrait) {
        portrait.style.transform = "";
        portrait.style.opacity = "";
      }
      if (given) {
        given.style.transform = "";
        given.style.opacity = "";
      }
      if (family) {
        family.style.transform = "";
        family.style.opacity = "";
      }
      if (statement) {
        statement.style.transform = "";
        statement.style.opacity = "";
      }
    };
  }, [reduced, content.locale]);

  // Reveal: Person → Statement → KAROL → ZNOJKIEWICZ
  useEffect(() => {
    if (reduced) return;
    const given = givenRef.current;
    const family = familyRef.current;
    const headline = headlineRef.current;
    const supporting = supportingRef.current;
    if (!given || !family || !headline || !supporting) return;

    gsap.set([given, family], { opacity: 0 });
    gsap.set([headline, supporting], { opacity: 0, y: 18, filter: "blur(4px)" });

    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    tl.to(headline, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1 }, 1.35)
      .to(supporting, { opacity: 0.78, y: 0, filter: "blur(0px)", duration: 0.85 }, 1.65)
      .to(given, { opacity: 0.55, duration: 1.15 }, 1.9)
      .to(family, { opacity: 0.36, duration: 1.2 }, 2.15);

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
        {/* Diagonal name bridge — KAROL up-left, ZNOJKIEWICZ down-right */}
        <div className="hero-name-layer" aria-hidden="true">
          <p className="hero-name hero-name--given" ref={givenRef}>
            {givenName}
          </p>
          <p className="hero-name hero-name--family" ref={familyRef}>
            {familyName}
          </p>
        </div>

        {/* Person — right of center */}
        <div className="hero-portrait-slot" ref={portraitWrapRef}>
          <PortraitScene
            alt={t.portraitAlt}
            progressRef={progressRef}
            reducedOverride={reduced || undefined}
          />
          <span className="hero-figure-haze" aria-hidden="true" />
          <span className="hero-contact-shadow" aria-hidden="true" />
        </div>

        {/* Statement — left typography column, clear of the face */}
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
