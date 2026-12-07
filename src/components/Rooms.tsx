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
 * Product rooms — show first, explain second.
 * Visual → Product → Outcome → Story. Long readable hold kept.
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
      const visual = scene.querySelector("[data-visual]");
      const product = scene.querySelector("[data-product]");
      const outcome = scene.querySelector("[data-outcome]");
      const story = scene.querySelector("[data-story]");
      const copy = [product, outcome, story].filter(Boolean);

      gsap.set(copy, { ...TEXT_HIDDEN });
      gsap.set(visual, { opacity: 0, y: 12, scale: 0.985 });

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
      // Show first
      tl.to(
        visual,
        { opacity: 1, y: 0, scale: 1, ease: "none", duration: r * 0.45 },
        0,
      );
      tl.to(product, { ...TEXT_CLEAR, ease: "none", duration: r * 0.35 }, r * 0.25);
      tl.to(outcome, { ...TEXT_CLEAR, ease: "none", duration: r * 0.3 }, r * 0.5);
      tl.to(story, { ...TEXT_CLEAR, ease: "none", duration: r * 0.3 }, r * 0.7);

      tl.set(copy, { ...TEXT_CLEAR }, r);
      tl.set(visual, { opacity: 1, y: 0, scale: 1 }, r);

      tl.to(
        [...copy, visual],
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
        [...copy, visual],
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
  mirror,
  reduced,
}: {
  room: Room;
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

      <div className="room-visual" data-visual>
        <div className="room-device">
          <div className="room-device-bezel">
            <div className="room-device-chrome" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="room-device-screen">
              {room.visualSrc ? (
                <img src={room.visualSrc} alt={room.visualAlt} />
              ) : (
                <div
                  className="room-showcase"
                  role="img"
                  aria-label={room.visualAlt}
                >
                  <div className="room-showcase-glow" aria-hidden="true" />
                  <div className="room-showcase-panel room-showcase-panel--main" />
                  <div className="room-showcase-panel room-showcase-panel--side" />
                  <div className="room-showcase-panel room-showcase-panel--float" />
                  <p className="room-showcase-caption">{room.visualGap}</p>
                </div>
              )}
            </div>
          </div>
          <div className="room-device-base" aria-hidden="true" />
        </div>
      </div>

      <h2 className="room-product" data-product>
        {room.product}
      </h2>
      <p className="room-outcome" data-outcome>
        {room.outcome}
      </p>
      <p className="room-story" data-story>
        {room.story}
      </p>
    </article>
  );
}
