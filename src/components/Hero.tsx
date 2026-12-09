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
 * One cinematic composition: oversized figure + type layers that
 * sit behind and in front of the silhouette (Vision Pro / SOTY energy).
 * PortraitScene keeps the modular GLB swap (`/models/karol-head.glb`).
 */
export function Hero({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLDivElement>(null);
  const identityRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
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
    const identity = identityRef.current;
    const portrait = portraitWrapRef.current;
    if (!section || !stage || reduced) return;

    let raf = 0;
    const applyParallax = () => {
      const p = progressRef.current;
      const leave = smoothstep(0.08, 0.9, p);
      const mx = pointerRef.current.x;
      const my = pointerRef.current.y;

      if (portrait) {
        portrait.style.transform = `translate3d(${mx * -10}px, calc(${p * -5}vh + ${my * -6}px), 0) scale(${1 - leave * 0.035})`;
      }
      if (back) {
        back.style.transform = `translate3d(calc(${p * -2.4}vw + ${mx * 18}px), calc(${p * -9}vh + ${my * 10}px), 0)`;
        back.style.opacity = String(1 - leave * 0.82);
        back.style.filter = `blur(${2.5 + leave * 6}px)`;
      }
      if (front) {
        front.style.transform = `translate3d(calc(${p * 1.6}vw + ${mx * -14}px), calc(${p * -3.5}vh + ${my * -8}px), 0)`;
        front.style.opacity = String(0.55 - leave * 0.5);
      }
      if (identity) {
        identity.style.transform = `translate3d(${mx * -6}px, calc(${p * -2.5}vh + ${my * -4}px), 0)`;
        identity.style.opacity = String(1 - leave * 0.92);
      }
      stage.style.filter = `blur(${leave * 5}px)`;
      stage.style.opacity = String(1 - leave * 0.55);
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
      if (back) {
        back.style.transform = "";
        back.style.opacity = "";
        back.style.filter = "";
      }
      if (front) {
        front.style.transform = "";
        front.style.opacity = "";
      }
      if (identity) {
        identity.style.transform = "";
        identity.style.opacity = "";
      }
    };
  }, [reduced, content.locale]);

  useEffect(() => {
    if (reduced) return;
    const name = nameRef.current;
    const headline = headlineRef.current;
    const supporting = supportingRef.current;
    const cue = cueRef.current;
    const back = backRef.current;
    const front = frontRef.current;
    if (!name || !headline || !supporting) return;

    const nodes = [name, headline, supporting, cue].filter(Boolean) as HTMLElement[];
    gsap.set(nodes, { opacity: 0, y: 16, filter: "blur(8px)" });
    if (back) gsap.set(back, { opacity: 0, filter: "blur(18px)" });
    if (front) gsap.set(front, { opacity: 0 });

    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    if (back) {
      tl.to(back, { opacity: 1, filter: "blur(2.5px)", duration: 1.6 }, 0.35);
    }
    tl.to(name, { opacity: 0.78, y: 0, filter: "blur(0px)", duration: 1.05 }, 0.85)
      .to(headline, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.15 }, 1.05)
      .to(supporting, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.95 }, 1.45);
    if (front) {
      tl.to(front, { opacity: 0.55, duration: 1.2 }, 1.55);
    }
    if (cue) {
      tl.to(cue, { opacity: 0.65, y: 0, filter: "blur(0px)", duration: 0.85 }, 1.9);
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
          <p className="hero-name hero-name--back">{t.name}</p>
        </div>

        <div className="hero-portrait-slot" ref={portraitWrapRef}>
          <PortraitScene
            alt={t.portraitAlt}
            progressRef={progressRef}
            reducedOverride={reduced || undefined}
          />
          <span className="hero-rim" aria-hidden="true" />
        </div>

        <div
          className={`hero-identity${reduced ? " is-static" : ""}`}
          ref={identityRef}
        >
          <p
            className="hero-name hero-name--front"
            ref={reduced ? undefined : nameRef}
          >
            {t.name}
          </p>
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

        <div className="hero-type-front" ref={frontRef} aria-hidden="true">
          <p className="hero-outline">
            <span>{headlineLine1}</span>
            {headlineLine2 ? <span>{headlineLine2}</span> : null}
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
