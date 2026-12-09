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
 * One cinematic frame — Person → Statement → Name → Nav.
 * Statement lives inside the portrait slot so it shares the figure’s axis + motion.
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
    const portrait = portraitWrapRef.current;
    if (!section || !stage || reduced) return;

    let raf = 0;
    const applyParallax = () => {
      const p = progressRef.current;
      const leave = smoothstep(0.06, 0.88, p);
      const mx = pointerRef.current.x;
      const my = pointerRef.current.y;

      // Figure + nested statement move as one body; name drifts deeper behind
      if (portrait) {
        portrait.style.transform = `translate3d(${mx * -6}px, calc(${p * -3.5}vh + ${my * -3}px), 0) scale(${1 - leave * 0.02})`;
        portrait.style.opacity = String(1 - leave * 0.35);
      }
      if (nameLayer) {
        nameLayer.style.transform = `translate3d(calc(${p * -1.8}vw + ${mx * 11}px), calc(${p * -5.5}vh + ${my * 6}px), 0)`;
        nameLayer.style.opacity = String(1 - leave * 0.55);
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
      if (nameLayer) {
        nameLayer.style.transform = "";
        nameLayer.style.opacity = "";
      }
    };
  }, [reduced, content.locale]);

  // Reveal: Person → Statement (on the body) → Name depth
  useEffect(() => {
    if (reduced) return;
    const nameLayer = nameLayerRef.current;
    const headline = headlineRef.current;
    const supporting = supportingRef.current;
    if (!nameLayer || !headline || !supporting) return;

    gsap.set(nameLayer, { opacity: 0 });
    gsap.set([headline, supporting], { opacity: 0, y: 14, filter: "blur(4px)" });

    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    tl.to(nameLayer, { opacity: 1, duration: 1.35 }, 0.8)
      .to(headline, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1 }, 1.5)
      .to(supporting, { opacity: 0.72, y: 0, filter: "blur(0px)", duration: 0.85 }, 1.8);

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
        {/* Name depth — behind the figure */}
        <div className="hero-type-back" ref={nameLayerRef} aria-hidden="true">
          <p className="hero-name hero-name--back hero-name--far">{t.name}</p>
          <p className="hero-name hero-name--back hero-name--near">{t.name}</p>
        </div>

        {/* Person + statement = one body on the optical axis */}
        <div className="hero-portrait-slot" ref={portraitWrapRef}>
          <PortraitScene
            alt={t.portraitAlt}
            progressRef={progressRef}
            reducedOverride={reduced || undefined}
          />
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
          <span className="hero-figure-haze" aria-hidden="true" />
          <span className="hero-contact-shadow" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
