'use client';

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content, Memory } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { REVEAL_END, TEXT_CLEAR, TEXT_HIDDEN } from "../scroll/readableReveal";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/**
 * Memory scenes — text fully readable after a short reveal; no mid-blur hold.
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
      const copy = [whisper, title, body, echo].filter(Boolean);

      gsap.set([whisper, title, body], {
        ...TEXT_HIDDEN,
        y: 28,
      });
      gsap.set(echo, { ...TEXT_HIDDEN, x: 18, opacity: 0 });
      gsap.set(veil, { opacity: 0.2, scale: 1.06 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scene,
          pin: true,
          scrub: 0.45,
          start: "top top",
          end: "+=120vh",
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Reveal → long readable hold while pinned
      tl.to(veil, { opacity: 0.55, scale: 1, ease: "none", duration: REVEAL_END }, 0);
      tl.to(
        whisper,
        { ...TEXT_CLEAR, y: 0, ease: "none", duration: REVEAL_END * 0.85 },
        0,
      );
      tl.to(
        title,
        { ...TEXT_CLEAR, y: 0, ease: "none", duration: REVEAL_END * 0.9 },
        REVEAL_END * 0.15,
      );
      tl.to(
        body,
        { ...TEXT_CLEAR, y: 0, ease: "none", duration: REVEAL_END * 0.9 },
        REVEAL_END * 0.35,
      );
      tl.to(
        echo,
        {
          opacity: 0.9,
          filter: "blur(0px)",
          scale: 1,
          x: 0,
          ease: "none",
          duration: REVEAL_END * 0.85,
        },
        REVEAL_END * 0.45,
      );
      tl.set(
        copy,
        { opacity: 1, filter: "blur(0px)", scale: 1, y: 0, x: 0 },
        REVEAL_END,
      );
      // echo slightly softer but sharp
      tl.set(echo, { opacity: 0.9, filter: "blur(0px)", scale: 1, x: 0 }, REVEAL_END);

      // Reading 20–100%: stay fully readable (no exit blur)
      tl.to(
        copy,
        {
          opacity: 1,
          filter: "blur(0px)",
          scale: 1,
          y: 0,
          x: 0,
          ease: "none",
          duration: 1 - REVEAL_END,
        },
        REVEAL_END,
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
    <section className="scene scene-memories" id="memories" ref={ref}>
      <p className="memories-prelude">{t.prelude}</p>
      <div className="memory-river">
        {t.items.map((memory, i) => (
          <MemoryScene
            key={memory.id}
            memory={memory}
            mirror={i % 2 === 1}
            reduced={reduced}
          />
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
