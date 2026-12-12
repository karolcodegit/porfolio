"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { AboutJourney } from "./AboutJourney";
import {
  APPLE_EASE,
  SCRUB_WEIGHT,
  SOFT_EASE,
  splitMaskedLines,
} from "../scroll/appleMotion";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/** About — scroll-driven intro + pinned process slide revealing steps 01 → 03. */
export function About({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const scenes = content.about.scenes;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduced) return;

    const cleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      const kicker = section.querySelector<HTMLElement>(".about-kicker");
      const title = section.querySelector<HTMLElement>(".about-title");
      const lead = section.querySelector<HTMLElement>(".about-lead");
      const workflow = section.querySelector<HTMLElement>(".about-workflow");
      const principle = section.querySelector<HTMLElement>(".about-principle");
      const steps = gsap.utils.toArray<HTMLElement>("[data-about-step]");
      const stages = gsap.utils.toArray<SVGGElement>("[data-about-stage]");
      const labels = gsap.utils.toArray<SVGGElement>(".about-visual-label");
      const connectors = gsap.utils.toArray<SVGPathElement>("[data-about-connector]");
      const visual = section.querySelector<HTMLElement>("[data-about-visual]");
      const desktop = window.matchMedia("(min-width: 801px)").matches;

      gsap.set(connectors, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(steps, { opacity: 0, y: 32 });
      gsap.set(labels, { opacity: 0 });

      // 1. Intro copy uncovers directly with scroll progress
      const introTl = gsap.timeline({
        scrollTrigger: {
          trigger: section.querySelector(".about-intro"),
          start: "top 82%",
          end: "top 32%",
          scrub: SCRUB_WEIGHT,
        },
      });
      if (kicker) {
        introTl.fromTo(kicker, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, ease: SOFT_EASE }, 0);
      }
      [title, lead].forEach((heading, i) => {
        if (!heading) return;
        const split = splitMaskedLines(heading);
        cleanups.push(() => split.revert());
        introTl.fromTo(split.lines, { yPercent: 108 }, { yPercent: 0, duration: 0.5, stagger: 0.06, ease: APPLE_EASE }, 0.08 + i * 0.08);
      });

      // 2. Workflow becomes a pinned chapter slide on desktop
      if (workflow && visual && desktop) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: workflow,
            start: "top 15%",
            end: "+=1400",
            pin: true,
            scrub: 0.75,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(visual, { y: 72, scale: 0.94, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.22, ease: APPLE_EASE }, 0);

        steps.forEach((step, i) => {
          const at = 0.2 + i * 0.25;
          if (i > 0) {
            tl.to(steps[i - 1], { opacity: 0.42, duration: 0.12, ease: "none" }, at);
          }
          tl.to(step, { y: 0, opacity: 1, duration: 0.16, ease: APPLE_EASE }, at);
          if (stages[i]) {
            tl.fromTo(stages[i], { scale: 0.84, opacity: 0, transformOrigin: "50% 50%" }, { scale: 1, opacity: 1, duration: 0.18, ease: APPLE_EASE }, at + 0.04);
          }
          if (labels[i]) {
            tl.to(labels[i], { opacity: 1, duration: 0.12, ease: SOFT_EASE }, at + 0.08);
          }
          if (connectors[i - 1]) {
            tl.to(connectors[i - 1], { strokeDashoffset: 0, duration: 0.18, ease: "none" }, at - 0.06);
          }
        });

        // Restore full contrast on all steps before releasing the pin
        tl.to(steps, { opacity: 1, duration: 0.12, ease: "none" }, 0.92);
      } else if (workflow && visual) {
        // Mobile / touch: scrubbed reveal without locking scroll
        const tl = gsap.timeline({
          scrollTrigger: { trigger: workflow, start: "top 84%", end: "top 28%", scrub: SCRUB_WEIGHT },
        });
        tl.fromTo(visual, { y: 56, scale: 0.95, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.35, ease: APPLE_EASE }, 0);
        tl.to(steps, { y: 0, opacity: 1, duration: 0.4, stagger: 0.12, ease: APPLE_EASE }, 0.15);
        tl.to(connectors, { strokeDashoffset: 0, duration: 0.4, stagger: 0.1, ease: "none" }, 0.25);
        tl.to(labels, { opacity: 1, duration: 0.3, stagger: 0.08 }, 0.3);
        tl.to(stages, { opacity: 1, duration: 0.3, stagger: 0.1 }, 0.25);
      }

      if (principle) {
        gsap.fromTo(principle, { y: 28, opacity: 0 }, {
          y: 0,
          opacity: 1,
          ease: APPLE_EASE,
          scrollTrigger: { trigger: principle, start: "top 92%", end: "top 68%", scrub: SCRUB_WEIGHT },
        });
      }
    }, section);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [reduced, scenes, content.locale]);

  return (
    <section
      className={`scene scene-about scene-about--compact${reduced ? " is-static" : ""}`}
      id={content.anchors.about}
      ref={sectionRef}
    >
      <div className="about-shell">
        <header className="about-intro">
          <p className="about-kicker" data-about-reveal>{content.about.anchor}</p>
          <h2 className="about-title" data-about-reveal>{content.about.title}</h2>
          <p className="about-lead" data-about-reveal>{content.about.lead}</p>
        </header>

        <div className="about-workflow">
          <AboutJourney scenes={scenes} label={content.about.title} reduced={reduced} />
          <ol className="about-steps">
            {scenes.map((scene) => (
              <li className="about-step-item" data-about-step key={scene.id}>
                <p className="about-step">
                  <span className="about-step-num">{scene.step}</span>
                  <span>{scene.label}</span>
                </p>
                <h3 className="about-headline">{scene.headline}</h3>
                <p className="about-body">{scene.detail}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className="about-principle" data-about-reveal>{content.about.principle}</p>
      </div>
    </section>
  );
}
