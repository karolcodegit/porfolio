'use client';

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import {
  READING_END,
  REVEAL_END,
  TEXT_CLEAR,
  TEXT_EXIT,
  TEXT_HIDDEN,
} from "../scroll/readableReveal";

gsap.registerPlugin(ScrollTrigger);

/** Scroll distance (vh) pinned per key thought — readable, not empty. */
const VH_PER_THOUGHT_DESKTOP = 100;
const VH_PER_THOUGHT_MOBILE = 90;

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

    nodes.forEach((node) => {
      gsap.set(node, { ...TEXT_HIDDEN });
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
    const last = nodes.length - 1;
    nodes.forEach((node, index) => {
      const enter = index * slice;
      const revealAt = enter + slice * REVEAL_END;
      const readingAt = enter + slice * READING_END;
      const leave = enter + slice;
      const isLast = index === last;

      tl.to(
        node,
        { ...TEXT_CLEAR, ease: "none", duration: revealAt - enter },
        enter,
      );
      tl.set(node, { ...TEXT_CLEAR }, revealAt);

      if (isLast) {
        // Hold last line through pin end — no dead silence before next scene
        tl.to(
          node,
          { ...TEXT_CLEAR, ease: "none", duration: leave - revealAt },
          revealAt,
        );
      } else {
        tl.to(
          node,
          { ...TEXT_CLEAR, ease: "none", duration: readingAt - revealAt },
          revealAt,
        );
        tl.to(
          node,
          { ...TEXT_EXIT, ease: "none", duration: leave - readingAt },
          readingAt,
        );
      }
    });

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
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
