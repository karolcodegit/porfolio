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
import { AboutProcessVisual } from "./AboutProcessVisual";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/**
 * About — process story (how Karol approaches problems).
 * Six visual beats: Problem → Understanding → System → Automation → AI → Result.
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
      gsap.set(node, index === 0 ? { ...TEXT_CLEAR, pointerEvents: "auto" } : { ...TEXT_HIDDEN, pointerEvents: "none" });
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
      const visual = node.querySelector<HTMLElement>(".about-visual");
      const motionRoots = node.querySelectorAll<SVGElement>("[data-about-motion]");

      tl.to(
        node,
        { ...TEXT_CLEAR, pointerEvents: "auto", ease: "none", duration: revealAt - enter },
        enter,
      );
      if (visual) {
        tl.fromTo(
          visual,
          { opacity: 0.35, y: 18 },
          { opacity: 1, y: 0, ease: "none", duration: revealAt - enter },
          enter,
        );
      }

      // Scene-local micro-motion while held
      motionRoots.forEach((el) => {
        const kind = el.getAttribute("data-about-motion");
        if (kind === "token" || kind === "spark") {
          tl.to(
            el,
            {
              opacity: 0.35,
              duration: (readingAt - revealAt) * 0.5,
              yoyo: true,
              repeat: 1,
              ease: "sine.inOut",
            },
            revealAt,
          );
        }
        if (kind === "manual") {
          tl.to(
            el,
            { opacity: 0.15, duration: readingAt - revealAt, ease: "none" },
            revealAt,
          );
        }
        if (kind === "jitter" || kind === "noise") {
          tl.to(
            el,
            {
              x: "+=3",
              duration: (readingAt - revealAt) * 0.35,
              yoyo: true,
              repeat: 2,
              ease: "sine.inOut",
            },
            revealAt,
          );
        }
      });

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
          { ...TEXT_EXIT, pointerEvents: "none", ease: "none", duration: leave - readingAt },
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
  }, [reduced, scenes, content.locale]);

  return (
    <section
      className={`scene scene-about scene-about--process${reduced ? " is-static" : ""}`}
      id="about"
      ref={ref}
    >
      <div className="about-pin" ref={pinRef}>
        <p className="about-kicker">{content.about.anchor}</p>
        <div className="about-stage" ref={stageRef}>
          {scenes.map((scene) => (
            <article
              key={scene.id}
              className={`about-beat about-beat--${scene.id}`}
              data-about-beat
              data-scene={scene.id}
            >
              <div className="about-visual">
                <AboutProcessVisual id={scene.id} />
              </div>
              <div className="about-copy">
                <p className="about-step">
                  <span className="about-step-num">{scene.step}</span>
                  <span className="about-step-label">{scene.label}</span>
                </p>
                <h2 className="about-headline">{scene.headline}</h2>
                <p className="about-body">{scene.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
