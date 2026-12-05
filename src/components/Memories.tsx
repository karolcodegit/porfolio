'use client';

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content, Memory } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/**
 * Scroll-triggered memory scenes — education, startups, design,
 * engineering, writing — discovered as Karol guides.
 */
export function Memories({ content }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const t = content.memories;

  useEffect(() => {
    const section = ref.current;
    if (!section || reduced) return;

    const scenes = Array.from(
      section.querySelectorAll<HTMLElement>("[data-memory]"),
    );

    const tweens = scenes.map((scene) => {
      const whisper = scene.querySelector("[data-whisper]");
      const title = scene.querySelector("[data-title]");
      const body = scene.querySelector("[data-body]");
      const echo = scene.querySelector("[data-echo]");
      const veil = scene.querySelector("[data-veil]");

      gsap.set([whisper, title, body], {
        opacity: 0,
        filter: "blur(14px)",
        y: 36,
      });
      gsap.set(echo, { opacity: 0, x: 24, filter: "blur(10px)" });
      gsap.set(veil, { opacity: 0.2, scale: 1.08 });

      return gsap
        .timeline({
          scrollTrigger: {
            trigger: scene,
            start: "top 75%",
            end: "top 25%",
            scrub: 0.7,
          },
        })
        .to(veil, { opacity: 1, scale: 1, ease: "none", duration: 1 }, 0)
        .to(
          whisper,
          { opacity: 1, filter: "blur(0px)", y: 0, ease: "none", duration: 0.55 },
          0.05,
        )
        .to(
          title,
          { opacity: 1, filter: "blur(0px)", y: 0, ease: "none", duration: 0.6 },
          0.15,
        )
        .to(
          body,
          { opacity: 1, filter: "blur(0px)", y: 0, ease: "none", duration: 0.6 },
          0.28,
        )
        .to(
          echo,
          { opacity: 0.85, x: 0, filter: "blur(0px)", ease: "none", duration: 0.5 },
          0.4,
        );
    });

    return () => {
      tweens.forEach((tl) => {
        tl.scrollTrigger?.kill();
        tl.kill();
      });
    };
  }, [reduced, content.locale]);

  return (
    <section className="scene scene-memories" id="memories" ref={ref}>
      <p className="memories-prelude">{t.prelude}</p>
      <div className="memory-river">
        {t.items.map((memory, i) => (
          <MemoryScene key={memory.id} memory={memory} mirror={i % 2 === 1} reduced={reduced} />
        ))}
      </div>
    </section>
  );
}

function MemoryScene({
  memory,
  mirror,
  reduced,
}: {
  memory: Memory;
  mirror: boolean;
  reduced: boolean;
}) {
  return (
    <article
      className={`memory-scene memory-scene--${memory.realm}${mirror ? " is-mirror" : ""}${reduced ? " is-static" : ""}`}
      data-memory
      id={`memory-${memory.id}`}
    >
      <div className="memory-veil" data-veil aria-hidden="true" />
      <p className="memory-realm">{memory.realmLabel}</p>
      <p className="memory-whisper" data-whisper>
        {memory.whisper}
      </p>
      <h2 className="memory-title" data-title>
        {memory.title}
      </h2>
      <p className="memory-body" data-body>
        {memory.body}
      </p>
      <p className="memory-echo" data-echo>
        {memory.echo}
      </p>
    </article>
  );
}
