"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { PortraitScene } from "./PortraitScene";
import {
  addMagneticPull,
  APPLE_EASE,
  splitMaskedLines,
} from "../scroll/appleMotion";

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

/**
 * Pinned scroll sequence (CSS sticky stage):
 * Phase 1 (0–32%) — person emerges from the dark + name surfaces.
 * Phase 2 (36–78%) — headline unmasks line by line, then lead and CTAs.
 * Phase 3 (80–100%) — gentle exit drift before About.
 */
export function Hero({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const givenRef = useRef<HTMLParagraphElement>(null);
  const familyRef = useRef<HTMLParagraphElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLSpanElement>(null);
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
    const hint = hintRef.current;
    if (!section || !stage || !given || !family || !statement || !portrait || !headline || !supporting || !actions || reduced) return;

    let raf = 0;
    let refreshRaf = 0;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    const applyParallax = () => {
      const p = progressRef.current;
      const enter = smoothstep(0.02, 0.2, p);
      const leave = smoothstep(0.86, 1, p);
      const mx = finePointer ? pointerRef.current.x : 0;
      const my = finePointer ? pointerRef.current.y : 0;

      portrait.style.transform = `translate3d(${mx * -4}px, calc(${leave * -2.5}vh + ${my * -2}px), 0) scale(${1 - leave * 0.015})`;
      portrait.style.opacity = String(1 - leave * 0.35);
      given.style.transform = `translate3d(calc(${mx * 5}px + ${leave * -0.7}vw), calc(${(1 - enter) * 26 + leave * -14}px + ${my * 2}px), 0)`;
      family.style.transform = `translate3d(calc(${mx * 7}px + ${leave * -1.1}vw), calc(${(1 - enter) * 34 + leave * -20}px + ${my * 3}px), 0)`;
      statement.style.transform = `translate3d(0, calc(${leave * -2.2}vh + ${my * -1}px), 0)`;
      statement.style.opacity = String(1 - leave * 0.35);
      stage.style.opacity = String(1 - leave * 0.2);
    };

    const onPointer = (event: PointerEvent) => {
      pointerRef.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (event.clientY / window.innerHeight - 0.5) * 2;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(applyParallax);
    };

    const cleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      // Prevent any unstyled flash before SplitText measures lines
      gsap.set(headline, { opacity: 0 });
      const split = splitMaskedLines(headline, {}, (lines) => {
        gsap.set(lines, { yPercent: 112, rotate: 2.5 });
      });
      cleanups.push(() => split.revert());
      gsap.set(split.lines, { yPercent: 112, rotate: 2.5 });
      gsap.set(headline, { opacity: 1 });
      gsap.set([supporting, actions], { opacity: 0, y: 24 });
      gsap.set([given, family], { opacity: 0.04 });
      if (hint) gsap.set(hint, { opacity: 1 });

      const tl = gsap.timeline({
        defaults: { ease: APPLE_EASE },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.65,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            progressRef.current = self.progress;
            applyParallax();
          },
        },
      });

      if (hint) tl.to(hint, { opacity: 0, duration: 0.08, ease: "none" }, 0);
      // Phase 1 (0 → 30%): portrait + full name emerge first, alone on screen
      tl.to([given, family], { opacity: 0.85, duration: 0.2, stagger: 0.03 }, 0.04);
      // Phase 2 (30% → 48%): headline unmasks only after the face + name are established
      tl.to(split.lines, { yPercent: 0, rotate: 0, duration: 0.15, stagger: 0.04 }, 0.3);
      tl.to(supporting, { opacity: 1, y: 0, duration: 0.12 }, 0.44);
      tl.to(actions, { opacity: 1, y: 0, duration: 0.12 }, 0.54);
      // Phase 3: long hold with crisp, static CTAs before exit (0.66 → 0.86)
      tl.to({}, { duration: 0.2 }, 0.66);

      const primaryCta = actions.querySelector<HTMLElement>(".hero-cta--primary");
      if (primaryCta) cleanups.push(addMagneticPull(primaryCta));
    }, section);

    if (finePointer) window.addEventListener("pointermove", onPointer, { passive: true });
    refreshRaf = requestAnimationFrame(() => ScrollTrigger.refresh());
    applyParallax();

    return () => {
      cleanups.forEach((fn) => fn());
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
            {headlineLine2 ? (
              <>
                {" "}
                <span className="hero-greeting-line">{headlineLine2}</span>
              </>
            ) : null}
          </h1>
          <p className={`hero-supporting${reduced ? " is-static" : ""}`} ref={supportingRef}>
            {t.supporting}
          </p>
          <div className="hero-actions" ref={actionsRef}>
            <a className="hero-cta hero-cta--primary" href={`#${content.anchors.projects}`}>
              <span>{t.projectsCta}</span>
              <ArrowIcon />
            </a>
            <a className="hero-cta hero-cta--secondary" href={`#${content.anchors.contact}`}>{t.contactCta}</a>
          </div>
        </div>

        {!reduced ? (
          <span className="hero-scroll-hint" ref={hintRef} aria-hidden="true">{t.scroll}</span>
        ) : null}
      </div>
    </section>
  );
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
