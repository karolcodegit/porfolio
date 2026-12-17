"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { AboutJourney } from "./AboutJourney";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/** One readable process scene. No pin, no product screenshots, no scroll tax. */
export function About({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const scenes = content.about.scenes;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduced) return;

    const ctx = gsap.context(() => {
      const intro = gsap.utils.toArray<HTMLElement>("[data-about-reveal]");
      const steps = gsap.utils.toArray<HTMLElement>("[data-about-step]");
      const stages = gsap.utils.toArray<SVGGElement>("[data-about-stage]");
      const connectors = gsap.utils.toArray<SVGPathElement>("[data-about-connector]");
      const visual = section.querySelector<HTMLElement>("[data-about-visual]");

      gsap.set(connectors, { strokeDasharray: 1, strokeDashoffset: 1 });

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: section, start: "top 72%", once: true },
      });

      tl.fromTo(intro, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.78, stagger: 0.09 }, 0);
      if (visual) {
        tl.fromTo(visual, { y: 48, scale: 0.985, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.95 }, 0.12);
      }
      tl.fromTo(stages, { opacity: 0 }, { opacity: 1, duration: 0.62, stagger: 0.14 }, 0.42);
      tl.to(connectors, { strokeDashoffset: 0, duration: 0.72, stagger: 0.14, ease: "none" }, 0.62);
      tl.fromTo(steps, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.72, stagger: 0.11 }, 0.36);
    }, section);

    return () => ctx.revert();
  }, [reduced, scenes, content.locale]);

  return (
    <section
      className={`scene scene-about scene-about--compact${reduced ? " is-static" : ""}`}
      id="about"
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
