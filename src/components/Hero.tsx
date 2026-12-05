import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { PortraitScene } from "./PortraitScene";
import { ConstellationCanvas } from "./hero/ConstellationCanvas";
import { OrbitKeywords } from "./hero/OrbitKeywords";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/**
 * Cinematic hero sequence (0–100% scrub):
 * eyes → face → kinetic name → orbit keywords → constellation → project cards.
 */
export function Hero({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const cueRef = useRef<HTMLAnchorElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const t = content.hero;
  const projects = content.projects.items;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduced) return;

    const name = nameRef.current;
    const cue = cueRef.current;
    const letters = name
      ? Array.from(name.querySelectorAll<HTMLElement>("[data-letter]"))
      : [];

    gsap.set(letters, {
      opacity: 0,
      filter: "blur(16px)",
      yPercent: 40,
      rotateX: 55,
      scale: 0.85,
      transformOrigin: "50% 100%",
    });
    if (cue) gsap.set(cue, { opacity: 0.4 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.55,
        onUpdate: (self) => {
          progressRef.current = self.progress;
        },
      },
    });

    // 40%: kinetic name (letters) — positioned at progress ~0.32–0.48
    if (letters.length) {
      tl.to(
        letters,
        {
          opacity: 1,
          filter: "blur(0px)",
          yPercent: 0,
          rotateX: 0,
          scale: 1,
          stagger: 0.028,
          ease: "none",
          duration: 0.14,
        },
        0.32,
      );
      // Soft dissolve as constellation takes over
      tl.to(
        letters,
        {
          opacity: 0,
          filter: "blur(10px)",
          yPercent: -18,
          scale: 0.96,
          stagger: 0.012,
          ease: "none",
          duration: 0.12,
        },
        0.74,
      );
    }

    if (cue) {
      tl.to(cue, { opacity: 0, y: -16, ease: "none", duration: 0.1 }, 0.18);
    }

    // Refresh after layout
    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [reduced, content.locale]);

  // Drive HTML card opacity from constellation callback + progress
  useEffect(() => {
    if (reduced) return;
    const cards = cardsRef.current;
    if (!cards) return;
    let raf = 0;
    const tick = () => {
      const p = progressRef.current;
      const show = smoothstep(0.86, 0.98, p);
      cards.style.opacity = String(show);
      cards.style.transform = `translate3d(0, ${(1 - show) * 28}px, 0)`;
      cards.style.pointerEvents = show > 0.6 ? "auto" : "none";
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  if (reduced) {
    return (
      <section className="hero hero--reduced" id="start" ref={sectionRef}>
        <div className="hero-stage">
          <PortraitScene
            alt={t.portraitAlt}
            progressRef={progressRef}
            reducedOverride
          />
          <div className="hero-copy">
            <h1 className="hero-name">{t.name}</h1>
            <p className="hero-headline-static">{t.headline}</p>
            <OrbitKeywords keywords={t.keywords} progressRef={progressRef} reduced />
          </div>
          <div className="hero-strips is-static">
            {projects.map((project, i) => (
              <a
                key={project.number}
                className={`hero-strip hero-strip--${i + 1}`}
                href="#work"
              >
                <span>{project.number}</span>
                <strong>{project.title}</strong>
              </a>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="hero hero--sequence" id="start" ref={sectionRef}>
      <div className="hero-stage">
        <PortraitScene alt={t.portraitAlt} progressRef={progressRef} />
        <ConstellationCanvas progressRef={progressRef} projects={projects} />

        <OrbitKeywords keywords={t.keywords} progressRef={progressRef} />

        <h1 className="hero-name" ref={nameRef} aria-label={t.name}>
          {t.name.split("").map((ch, i) =>
            ch === " " ? (
              <span key={`sp-${i}`} className="hero-name-space">
                {" "}
              </span>
            ) : (
              <span key={`l-${i}`} data-letter className="hero-name-letter">
                {ch}
              </span>
            ),
          )}
        </h1>

        <div className="hero-strips" ref={cardsRef}>
          {projects.map((project, i) => (
            <a
              key={project.number}
              className={`hero-strip hero-strip--${i + 1}`}
              href="#work"
            >
              <span>{project.number}</span>
              <strong>{project.title}</strong>
            </a>
          ))}
        </div>

        <a
          className="scroll-cue"
          href="#story"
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
