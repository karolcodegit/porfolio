"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content, Room } from "../content";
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
 * Product story rooms.
 * Name → hero visual → Problem → Solution → Result → proof visual.
 */
export function Rooms({ content }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const t = content.rooms;

  useEffect(() => {
    const section = ref.current;
    if (!section || reduced) return;

    const scenes = Array.from(
      section.querySelectorAll<HTMLElement>("[data-room]"),
    );

    const tweens = scenes.map((scene) => {
      const product = scene.querySelector("[data-product]");
      const visual = scene.querySelector("[data-visual]");
      const problem = scene.querySelector("[data-problem]");
      const solution = scene.querySelector("[data-solution]");
      const result = scene.querySelector("[data-result]");
      const proof = scene.querySelector("[data-proof]");
      const copy = [product, problem, solution, result].filter(Boolean);

      gsap.set(copy, { ...TEXT_HIDDEN });
      gsap.set([visual, proof], { opacity: 0, y: 12, scale: 0.985 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scene,
          pin: true,
          scrub: PIN.scrub,
          start: "top top",
          end: () => `+=${PIN.roomVh}vh`,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      const r = REVEAL_END;
      // 1 name → 2 hero → 3 problem → 4 solution → 5 result → 6 proof
      tl.to(product, { ...TEXT_CLEAR, ease: "none", duration: r * 0.22 }, 0);
      tl.to(
        visual,
        { opacity: 1, y: 0, scale: 1, ease: "none", duration: r * 0.28 },
        r * 0.12,
      );
      tl.to(problem, { ...TEXT_CLEAR, ease: "none", duration: r * 0.22 }, r * 0.32);
      tl.to(solution, { ...TEXT_CLEAR, ease: "none", duration: r * 0.22 }, r * 0.48);
      tl.to(result, { ...TEXT_CLEAR, ease: "none", duration: r * 0.22 }, r * 0.64);
      tl.to(
        proof,
        { opacity: 1, y: 0, scale: 1, ease: "none", duration: r * 0.28 },
        r * 0.78,
      );

      tl.set(copy, { ...TEXT_CLEAR }, r);
      tl.set([visual, proof], { opacity: 1, y: 0, scale: 1 }, r);

      tl.to(
        [...copy, visual, proof],
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          ease: "none",
          duration: READING_END - r,
        },
        r,
      );

      tl.to(
        [...copy, visual, proof],
        { ...TEXT_EXIT, ease: "none", duration: 1 - READING_END },
        READING_END,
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
    <section className="scene scene-rooms" id="rooms" ref={ref}>
      <div className="room-river">
        {t.items.map((room, i) => (
          <RoomScene
            key={room.id}
            room={room}
            labels={t.labels}
            mirror={i % 2 === 1}
            reduced={reduced}
          />
        ))}
      </div>
    </section>
  );
}

function RoomScene({
  room,
  labels,
  mirror,
  reduced,
}: {
  room: Room;
  labels: Content["rooms"]["labels"];
  mirror: boolean;
  reduced: boolean;
}) {
  return (
    <article
      className={`room-scene room-scene--${room.kind}${mirror ? " is-mirror" : ""}${reduced ? " is-static" : ""}`}
      data-room
      id={`room-${room.id}`}
    >
      <div className="room-veil" aria-hidden="true" />

      <h2 className="room-product" data-product>
        {room.product}
      </h2>

      <div className="room-visual" data-visual>
        <ProductDevice
          alt={room.visualAlt}
          src={room.visualSrc}
          gap={room.visualGap}
        />
      </div>

      <div className="room-beat" data-problem>
        <p className="room-beat-label">{labels.problem}</p>
        <p className="room-beat-body">{room.problem}</p>
      </div>

      <div className="room-beat" data-solution>
        <p className="room-beat-label">{labels.solution}</p>
        <p className="room-beat-body">{room.solution}</p>
      </div>

      <div className="room-beat" data-result>
        <p className="room-beat-label">{labels.result}</p>
        <p className="room-beat-body">{room.result}</p>
      </div>

      <div className="room-visual room-visual--proof" data-proof>
        <ProductDevice
          alt={room.proofAlt}
          src={room.proofSrc}
          gap={room.proofGap}
          compact
        />
      </div>
    </article>
  );
}

function ProductDevice({
  alt,
  src,
  gap,
  compact,
}: {
  alt: string;
  src?: string;
  gap: string;
  compact?: boolean;
}) {
  return (
    <div className={`room-device${compact ? " is-compact" : ""}`}>
      <div className="room-device-bezel">
        <div className="room-device-chrome" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="room-device-screen">
          {src ? (
            <img src={src} alt={alt} />
          ) : (
            <div className="room-showcase" role="img" aria-label={alt}>
              <div className="room-showcase-glow" aria-hidden="true" />
              <div className="room-showcase-panel room-showcase-panel--main" />
              <div className="room-showcase-panel room-showcase-panel--side" />
              <div className="room-showcase-panel room-showcase-panel--float" />
              <p className="room-showcase-caption">{gap}</p>
            </div>
          )}
        </div>
      </div>
      <div className="room-device-base" aria-hidden="true" />
    </div>
  );
}
