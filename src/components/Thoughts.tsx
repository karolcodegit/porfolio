'use client';

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useScrollVelocity } from "../scroll/SmoothScroll";
import {
  READING_END,
  REVEAL_END,
  TEXT_CLEAR,
  TEXT_EXIT,
  TEXT_HIDDEN,
} from "../scroll/readableReveal";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/**
 * Animated first-person thoughts — Reveal → Reading → Exit per line.
 * Blur only on entrance; reading window stays fully sharp.
 */
export function Thoughts({ content }: Props) {
  const ref = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const velocity = useScrollVelocity();
  const velocityRef = useRef(velocity);
  velocityRef.current = velocity;
  const items = content.thoughts.items;

  useEffect(() => {
    const section = ref.current;
    const stage = stageRef.current;
    if (!section || !stage || reduced) return;

    const nodes = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-thought]"),
    );

    nodes.forEach((node, i) => {
      gsap.set(node, {
        ...TEXT_HIDDEN,
        xPercent: i % 2 === 0 ? -8 : 10,
        yPercent: 6,
      });
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.55,
      },
    });

    const slice = 1 / Math.max(nodes.length, 1);
    nodes.forEach((node, index) => {
      const enter = index * slice;
      const revealAt = enter + slice * REVEAL_END;
      const readingAt = enter + slice * READING_END;
      const leave = enter + slice;

      // Reveal 0–20% of this thought’s window
      tl.to(
        node,
        {
          ...TEXT_CLEAR,
          xPercent: 0,
          yPercent: 0,
          ease: "none",
          duration: revealAt - enter,
        },
        enter,
      );
      tl.set(
        node,
        { ...TEXT_CLEAR, xPercent: 0, yPercent: 0 },
        revealAt,
      );

      // Reading 20–80%: hold sharp (explicit tween keeps scrub stable)
      tl.to(
        node,
        {
          ...TEXT_CLEAR,
          xPercent: 0,
          yPercent: 0,
          ease: "none",
          duration: readingAt - revealAt,
        },
        revealAt,
      );

      // Exit 80–100%: fade only — no blur
      tl.to(
        node,
        {
          ...TEXT_EXIT,
          yPercent: -10,
          ease: "none",
          duration: leave - readingAt,
        },
        readingAt,
      );
    });

    let raf = 0;
    const drift = () => {
      const boost = Math.min(velocityRef.current / 20, 1.5);
      stage.style.setProperty("--thought-drift", String(boost));
      raf = requestAnimationFrame(drift);
    };
    raf = requestAnimationFrame(drift);

    return () => {
      cancelAnimationFrame(raf);
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [reduced, content.locale, items]);

  return (
    <section className="scene scene-thoughts" id="thoughts" ref={ref}>
      <div className="scene-thoughts-sticky">
        <div className="scene-thoughts-stage" ref={stageRef}>
          {items.map((thought, i) => (
            <p
              key={thought.id}
              className={`thought thought--${i % 3}${reduced ? " is-static" : ""}`}
              data-thought
            >
              {thought.text}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
