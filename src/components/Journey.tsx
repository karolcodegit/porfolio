import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { WordReveal } from "./WordReveal";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/**
 * Editorial chapters — not a timeline, not floating cards.
 * Oversized index + asymmetric title/body per beat.
 */
export function Journey({ content }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const t = content.journey;

  useEffect(() => {
    const section = ref.current;
    if (!section || reduced) return;

    const chapters = Array.from(
      section.querySelectorAll<HTMLElement>("[data-chapter]"),
    );

    const tweens = chapters.map((chapter, i) => {
      const indexEl = chapter.querySelector("[data-chapter-index]");
      const body = chapter.querySelector("[data-chapter-body]");

      gsap.set(indexEl, { opacity: 0.08, xPercent: i % 2 === 0 ? -8 : 8 });
      gsap.set(body, {
        opacity: 0,
        filter: "blur(14px)",
        y: 36,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: chapter,
          start: "top 78%",
          end: "top 28%",
          scrub: 0.7,
        },
      });

      tl.to(
        indexEl,
        { opacity: 0.16, xPercent: 0, ease: "none", duration: 1 },
        0,
      ).to(
        body,
        {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          ease: "none",
          duration: 0.85,
        },
        0.1,
      );

      return tl;
    });

    return () => {
      tweens.forEach((tl) => {
        tl.scrollTrigger?.kill();
        tl.kill();
      });
    };
  }, [reduced, content.locale]);

  return (
    <section className="journey" id="journey" ref={ref}>
      <header className="journey-masthead">
        {reduced ? (
          <h2>
            {t.title}
            <span>{t.subtitle}</span>
          </h2>
        ) : (
          <h2>
            <WordReveal
              as="span"
              text={t.title}
              triggerRef={ref}
              start="top 80%"
              end="top 50%"
              scrub={0.55}
              stagger={0.04}
            />
            <WordReveal
              as="span"
              className="journey-subtitle"
              text={t.subtitle}
              triggerRef={ref}
              start="top 75%"
              end="top 45%"
              scrub={0.55}
              stagger={0.04}
            />
          </h2>
        )}
      </header>

      <div className="journey-chapters">
        {t.beats.map((beat, i) => (
          <article
            key={beat.title}
            className={`journey-chapter journey-chapter--${i % 2 === 0 ? "a" : "b"}`}
            data-chapter
          >
            <span className="journey-chapter-index" data-chapter-index aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="journey-chapter-body" data-chapter-body>
              <p className="journey-chapter-label">{beat.label}</p>
              <h3>{beat.title}</h3>
              <p className="journey-chapter-detail">{beat.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
