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
 * Identity scene — one composition, not a landing layout.
 * Hierarchy: Person → Name → Atmosphere → Statement.
 * PortraitScene = single figure container (photo now, GLB later).
 */
export function Hero({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const nameLayerRef = useRef<HTMLDivElement>(null);
  const signatureRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const supportingRef = useRef<HTMLParagraphElement>(null);
  const cueRef = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();
  const t = content.hero;
  const [headlineLine1, headlineLine2] = t.headline.split("\n");

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const nameLayer = nameLayerRef.current;
    const signature = signatureRef.current;
    const portrait = portraitWrapRef.current;
    if (!section || !stage || reduced) return;

    let raf = 0;
    const applyParallax = () => {
      const p = progressRef.current;
      const leave = smoothstep(0.06, 0.88, p);
      const mx = pointerRef.current.x;
      const my = pointerRef.current.y;

      // Depth: figure opposite to name
      if (portrait) {
        // Base centering lives in CSS `translate`; this only adds depth parallax.
        portrait.style.transform = `translate3d(${mx * -7}px, calc(${p * -5}vh + ${my * -4}px), 0) scale(${1 - leave * 0.028})`;
      }
      if (nameLayer) {
        nameLayer.style.transform = `translate3d(calc(${p * -1.6}vw + ${mx * 12}px), calc(${p * -6}vh + ${my * 7}px), 0)`;
        nameLayer.style.opacity = String(1 - leave * 0.75);
      }
      if (signature) {
        signature.style.transform = `translate3d(${mx * -3}px, calc(${p * -1.5}vh + ${my * -2}px), 0)`;
        signature.style.opacity = String(1 - leave * 0.96);
      }
      stage.style.filter = `blur(${leave * 3.5}px)`;
      stage.style.opacity = String(1 - leave * 0.48);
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
      if (signature) {
        signature.style.transform = "";
        signature.style.opacity = "";
      }
    };
  }, [reduced, content.locale]);

  // Reveal: Person (PortraitScene) → Name → Signature
  useEffect(() => {
    if (reduced) return;
    const nameLayer = nameLayerRef.current;
    const headline = headlineRef.current;
    const supporting = supportingRef.current;
    const cue = cueRef.current;
    if (!nameLayer || !headline || !supporting) return;

    gsap.set(nameLayer, { opacity: 0, filter: "blur(12px)", y: 10 });
    gsap.set([headline, supporting], { opacity: 0, y: 8, filter: "blur(5px)" });
    if (cue) gsap.set(cue, { opacity: 0, y: 6 });

    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    // Name settles as figure emerges (PortraitScene ~0–2.8s)
    tl.to(nameLayer, { opacity: 1, filter: "blur(0.35px)", y: 0, duration: 1.5 }, 0.55);
    // Signature last — quiet, after person + name
    tl.to(headline, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.9 }, 2.55)
      .to(supporting, { opacity: 0.75, y: 0, filter: "blur(0px)", duration: 0.8 }, 2.8);
    if (cue) {
      tl.to(cue, { opacity: 0.45, y: 0, duration: 0.7 }, 3.1);
    }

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
        {/* Name object — behind the figure (true depth) */}
        <div className="hero-type-back" ref={nameLayerRef} aria-hidden="true">
          <p className="hero-name hero-name--back">{t.name}</p>
        </div>

        {/* Person — gravity well; photo now, GLB later via PortraitScene */}
        <div className="hero-portrait-slot" ref={portraitWrapRef}>
          <PortraitScene
            alt={t.portraitAlt}
            progressRef={progressRef}
            reducedOverride={reduced || undefined}
          />
          <span className="hero-figure-haze" aria-hidden="true" />
          <span className="hero-contact-shadow" aria-hidden="true" />
        </div>

        {/* Signature — same left axis as name, lower third, not the focus */}
        <div
          className={`hero-signature${reduced ? " is-static" : ""}`}
          ref={signatureRef}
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
