'use client';

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useScrollVelocity } from "../scroll/SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/**
 * Animated first-person thoughts — not a section, a stream of mind.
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
        opacity: 0,
        filter: "blur(18px)",
        scale: 0.94,
        xPercent: i % 2 === 0 ? -10 : 12,
        yPercent: 8,
      });
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.7,
      },
    });

    const slice = 1 / nodes.length;
    nodes.forEach((node, index) => {
      const enter = index * slice;
      const peak = enter + slice * 0.4;
      const leave = enter + slice;

      tl.to(
        node,
        {
          opacity: 1,
          filter: "blur(0px)",
          scale: 1,
          xPercent: 0,
          yPercent: 0,
          ease: "none",
          duration: peak - enter,
        },
        enter,
      );
      tl.to(
        node,
        {
          opacity: 0,
          filter: "blur(14px)",
          scale: 1.04,
          yPercent: -12,
          ease: "none",
          duration: leave - peak,
        },
        peak,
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
