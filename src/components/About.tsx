"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import {
  PIN,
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
 * About — one message per scroll beat (keynote pacing).
 * Copy stays factual: systems, automation, AI; no invented biography.
 */
export function About({ content }: Props) {
  const ref = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const scenes = content.about.scenes;

  useEffect(() => {
    const section = ref.current;
    const pin = pinRef.current;
    const stage = stageRef.current;
    if (!section || !pin || !stage || reduced) return;

    const nodes = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-about-beat]"),
    );
    if (!nodes.length) return;

    nodes.forEach((node, index) => {
      gsap.set(node, index === 0 ? TEXT_CLEAR : TEXT_HIDDEN);
    });

    const mobile = window.matchMedia("(max-width: 800px)").matches;
    const vhEach = mobile ? PIN.thoughtMobileVh : PIN.thoughtDesktopVh;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: pin,
        pin: true,
        scrub: PIN.scrub,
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
  }, [reduced, scenes]);

  return (
    <section
      className={`scene scene-about${reduced ? " is-static" : ""}`}
      id="about"
      ref={ref}
    >
      <div className="about-pin" ref={pinRef}>
        <p className="about-kicker">{content.about.anchor}</p>
        <div className="about-stage" ref={stageRef}>
          {scenes.map((scene) => (
            <article
              key={scene.id}
              className="about-beat"
              data-about-beat
            >
              <h2 className="about-headline">{scene.headline}</h2>
              <p className="about-body">{scene.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
