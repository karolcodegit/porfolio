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

/** Scroll distance (vh) pinned per key thought — deliberate reading pause. */
const VH_PER_THOUGHT_DESKTOP = 135;
const VH_PER_THOUGHT_MOBILE = 115;

type Props = {
  content: Content;
};

/**
 * Pinned thought stream — one key line at a time.
 * Reveal → long Reading (blur=0) → Exit; ~100–150vh per message.
 */
export function Thoughts({ content }: Props) {
  const ref = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const velocity = useScrollVelocity();
  const velocityRef = useRef(velocity);
  velocityRef.current = velocity;
  const items = content.thoughts.items;

  useEffect(() => {
    const section = ref.current;
    const pin = pinRef.current;
    const stage = stageRef.current;
    if (!section || !pin || !stage || reduced) return;

    const nodes = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-thought]"),
    );
    if (!nodes.length) return;

    nodes.forEach((node, i) => {
      gsap.set(node, {
        ...TEXT_HIDDEN,
        xPercent: i % 2 === 0 ? -8 : 10,
        yPercent: 6,
      });
    });

    const mobile = window.matchMedia("(max-width: 800px)").matches;
    const vhEach = mobile ? VH_PER_THOUGHT_MOBILE : VH_PER_THOUGHT_DESKTOP;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: pin,
        pin: true,
        scrub: 0.45,
        start: "top top",
        end: () => `+=${nodes.length * vhEach}vh`,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    const slice = 1 / nodes.length;
    nodes.forEach((node, index) => {
      const enter = index * slice;
      const revealAt = enter + slice * REVEAL_END;
      const readingAt = enter + slice * READING_END;
      const leave = enter + slice;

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
      tl.set(node, { ...TEXT_CLEAR, xPercent: 0, yPercent: 0 }, revealAt);

      // Long readable hold while section stays pinned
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

      tl.to(
        node,
        {
          ...TEXT_EXIT,
          yPercent: -8,
          ease: "none",
          duration: leave - readingAt,
        },
        readingAt,
      );
    });

    let raf = 0;
    const drift = () => {
      const boost = Math.min(velocityRef.current / 20, 1.2);
      stage.style.setProperty("--thought-drift", String(boost));
      raf = requestAnimationFrame(drift);
    };
    raf = requestAnimationFrame(drift);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [reduced, content.locale, items]);

  return (
    <section className="scene scene-thoughts" id="thoughts" ref={ref}>
      <div className="scene-thoughts-pin" ref={pinRef}>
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
