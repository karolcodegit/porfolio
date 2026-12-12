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

function ArrowIcon() {
  return (
    <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
      <path d="M3 9h11M9.5 4.5 14 9l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Immediate value proposition, a visible route to projects and a short exit. */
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
  const actionsRef = useRef<HTMLDivElement>(null);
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
    const headline = headlineRef.current;
    const supporting = supportingRef.current;
    const actions = actionsRef.current;
    if (!section || !stage || !given || !family || !statement || !headline || !supporting || !actions || reduced) return;

    let raf = 0;
    let refreshRaf = 0;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    const applyParallax = () => {
      const p = progressRef.current;
      const leave = smoothstep(0.08, 0.94, p);
      const mx = finePointer ? pointerRef.current.x : 0;
      const my = finePointer ? pointerRef.current.y : 0;

      if (portrait) {
        portrait.style.transform = `translate3d(${mx * -4}px, calc(${p * -2.5}vh + ${my * -2}px), 0) scale(${1 - leave * 0.015})`;
        portrait.style.opacity = String(1 - leave * 0.18);
      }
      given.style.transform = `translate3d(calc(${mx * 5}px + ${p * -0.7}vw), ${my * 2}px, 0)`;
      given.style.opacity = String(0.5 * (1 - leave * 0.35));
      family.style.transform = `translate3d(calc(${mx * 7}px + ${p * -1.1}vw), ${my * 3}px, 0)`;
      family.style.opacity = String(0.34 * (1 - leave * 0.35));
      statement.style.transform = `translate3d(0, calc(${p * -1.2}vh + ${my * -1}px), 0)`;
      statement.style.opacity = String(1 - leave * 0.2);
      stage.style.opacity = String(1 - leave * 0.15);
    };

    const onPointer = (event: PointerEvent) => {
      pointerRef.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (event.clientY / window.innerHeight - 0.5) * 2;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(applyParallax);
    };

    const ctx = gsap.context(() => {
      gsap.set([headline, supporting, actions], { opacity: 0, y: 24 });
      gsap.set([given, family], { opacity: 0 });

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .to(headline, { opacity: 1, y: 0, duration: 0.78 }, 0.05)
        .to(supporting, { opacity: 1, y: 0, duration: 0.72 }, 0.18)
        .to(actions, { opacity: 1, y: 0, duration: 0.68 }, 0.3)
        .to(given, { opacity: 0.5, duration: 0.9 }, 0.28)
        .to(family, { opacity: 0.34, duration: 0.9 }, 0.4);

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 0.55,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          applyParallax();
        },
      });
    }, section);

    if (finePointer) window.addEventListener("pointermove", onPointer, { passive: true });
    refreshRaf = requestAnimationFrame(() => ScrollTrigger.refresh());
    applyParallax();

    return () => {
      ctx.revert();
      cancelAnimationFrame(raf);
      cancelAnimationFrame(refreshRaf);
      if (finePointer) window.removeEventListener("pointermove", onPointer);
      gsap.set([stage, portrait, given, family, statement], { clearProps: "transform,opacity,filter" });
    };
  }, [reduced, content.locale]);

  return (
    <section
      className={`hero hero--identity${reduced ? " hero--reduced" : " hero--sequence"}`}
      id="start"
      ref={sectionRef}
    >
      <div className="hero-stage" ref={stageRef}>
        <div className="hero-name-layer" aria-hidden="true">
          <p className="hero-name hero-name--given" ref={givenRef}>{givenName}</p>
          <p className="hero-name hero-name--family" ref={familyRef}>{familyName}</p>
        </div>

        <div className="hero-portrait-slot" ref={portraitWrapRef}>
          <PortraitScene alt={t.portraitAlt} progressRef={progressRef} reducedOverride={reduced || undefined} />
          <span className="hero-figure-haze" aria-hidden="true" />
          <span className="hero-contact-shadow" aria-hidden="true" />
        </div>

        <div className={`hero-statement${reduced ? " is-static" : ""}`} ref={statementRef}>
          <h1 className="hero-greeting" ref={headlineRef}>
            <span className="hero-greeting-line">{headlineLine1}</span>
            {headlineLine2 ? <span className="hero-greeting-line">{headlineLine2}</span> : null}
          </h1>
          <p className={`hero-supporting${reduced ? " is-static" : ""}`} ref={supportingRef}>
            {t.supporting}
          </p>
          <div className="hero-actions" ref={actionsRef}>
            <a className="hero-cta hero-cta--primary" href="#projects">
              <span>{t.projectsCta}</span>
              <ArrowIcon />
            </a>
            <a className="hero-cta hero-cta--secondary" href="#contact">{t.contactCta}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
