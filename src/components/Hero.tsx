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
 * Cinematic poster hero — hierarchy: Name → Figure → Signature → Details.
 * PortraitScene is the single figure container (photo or future GLB).
 */
export function Hero({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const nameLayerRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLDivElement>(null);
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
    const front = frontRef.current;
    const signature = signatureRef.current;
    const portrait = portraitWrapRef.current;
    if (!section || !stage || reduced) return;

    let raf = 0;
    const applyParallax = () => {
      const p = progressRef.current;
      const leave = smoothstep(0.08, 0.9, p);
      const mx = pointerRef.current.x;
      const my = pointerRef.current.y;

      // Figure drifts opposite type — slight float
      if (portrait) {
        portrait.style.transform = `translate3d(${mx * -8}px, calc(${p * -4.5}vh + ${my * -5}px), 0) scale(${1 - leave * 0.03})`;
      }
      if (nameLayer) {
        nameLayer.style.transform = `translate3d(calc(${p * -1.8}vw + ${mx * 14}px), calc(${p * -7}vh + ${my * 8}px), 0)`;
        nameLayer.style.opacity = String(1 - leave * 0.78);
      }
      if (front) {
        front.style.transform = `translate3d(calc(${p * 1.2}vw + ${mx * -10}px), calc(${p * -2.8}vh + ${my * -6}px), 0)`;
        front.style.opacity = String(0.55 - leave * 0.4);
      }
      if (signature) {
        signature.style.transform = `translate3d(${mx * -4}px, calc(${p * -1.8}vh + ${my * -3}px), 0)`;
        signature.style.opacity = String(1 - leave * 0.95);
      }
      stage.style.filter = `blur(${leave * 4}px)`;
      stage.style.opacity = String(1 - leave * 0.5);
    };

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom top",
      scrub: 0.65,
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
      if (front) {
        front.style.transform = "";
        front.style.opacity = "";
      }
      if (signature) {
        signature.style.transform = "";
        signature.style.opacity = "";
      }
    };
  }, [reduced, content.locale]);

  // Staged reveal: 1) name  2) figure (PortraitScene)  3) signature
  useEffect(() => {
    if (reduced) return;
    const nameLayer = nameLayerRef.current;
    const front = frontRef.current;
    const headline = headlineRef.current;
    const supporting = supportingRef.current;
    const cue = cueRef.current;
    if (!nameLayer || !headline || !supporting) return;

    gsap.set(nameLayer, { opacity: 0, filter: "blur(10px)", y: 12 });
    gsap.set([headline, supporting], { opacity: 0, y: 10, filter: "blur(6px)" });
    if (front) gsap.set(front, { opacity: 0 });
    if (cue) gsap.set(cue, { opacity: 0, y: 8, filter: "blur(6px)" });

    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    // 1 — name (poster title)
    tl.to(nameLayer, { opacity: 1, filter: "blur(0.4px)", y: 0, duration: 1.35 }, 0.25);
    // 2 — figure emerges via PortraitScene (~0.4–2.8s); soft outline follows
    if (front) {
      tl.to(front, { opacity: 0.55, duration: 1.1 }, 1.55);
    }
    // 3 — signature after name + figure have landed
    tl.to(headline, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.95 }, 2.45)
      .to(supporting, { opacity: 0.78, y: 0, filter: "blur(0px)", duration: 0.85 }, 2.7);
    if (cue) {
      tl.to(cue, { opacity: 0.55, y: 0, filter: "blur(0px)", duration: 0.75 }, 3.0);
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
        {/* Priority 1 — giant name (poster title), figure overlaps this layer */}
        <div className="hero-type-back" ref={nameLayerRef} aria-hidden="true">
          <p className="hero-name hero-name--back">{t.name}</p>
        </div>

        {/* Priority 2 — single figure container (photo today, GLB later) */}
        <div className="hero-portrait-slot" ref={portraitWrapRef}>
          <PortraitScene
            alt={t.portraitAlt}
            progressRef={progressRef}
            reducedOverride={reduced || undefined}
          />
          <span className="hero-rim" aria-hidden="true" />
          <span className="hero-figure-haze" aria-hidden="true" />
          <span className="hero-contact-shadow" aria-hidden="true" />
        </div>

        {/* Soft outline name fragment across shoulders — connects type ↔ figure */}
        <div className="hero-type-front" ref={frontRef} aria-hidden="true">
          <p className="hero-outline">
            <span>{t.name.split(" ")[0]}</span>
            <span>{t.name.split(" ").slice(1).join(" ")}</span>
          </p>
        </div>

        {/* Priority 3+4 — quiet signature in the lower third */}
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
