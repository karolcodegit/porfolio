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
 * Evidence rooms — Story → Visual → Achievement → Impact → Label.
 * Staggered reveal inside first 20%, then long readable hold, then exit.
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
      const story = scene.querySelector("[data-story]");
      const visual = scene.querySelector("[data-visual]");
      const achievement = scene.querySelector("[data-achievement]");
      const impact = scene.querySelector("[data-impact]");
      const label = scene.querySelector("[data-label]");
      const copy = [story, achievement, impact, label].filter(Boolean);

      gsap.set(copy, { ...TEXT_HIDDEN });
      gsap.set(visual, { opacity: 0, y: 8, filter: "blur(0px)", scale: 1 });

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

      // Reveal window 0 → REVEAL_END: guided handoff, then everything clear
      const r = REVEAL_END;
      tl.to(story, { ...TEXT_CLEAR, ease: "none", duration: r * 0.45 }, 0);
      tl.to(
        visual,
        { opacity: 1, y: 0, ease: "none", duration: r * 0.4 },
        r * 0.2,
      );
      tl.to(
        [achievement, impact],
        { ...TEXT_CLEAR, ease: "none", duration: r * 0.4 },
        r * 0.4,
      );
      tl.to(
        label,
        { ...TEXT_CLEAR, ease: "none", duration: r * 0.3 },
        r * 0.65,
      );

      tl.set(copy, { ...TEXT_CLEAR }, r);
      tl.set(visual, { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }, r);

      // Reading hold — locked clear, no drift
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

      // Exit — opacity only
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
      <p className="rooms-prelude">{t.prelude}</p>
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

      <p className="room-story" data-story>
        {room.story}
      </p>

      <div className="room-visual" data-visual>
        {room.visualSrc ? (
          <img src={room.visualSrc} alt={room.visualAlt} />
        ) : (
          <div className="room-visual-gap" role="img" aria-label={room.visualAlt}>
            <span>{room.visualGap}</span>
          </div>
        )}
      </div>

      <p className="room-achievement" data-achievement>
        {room.achievement}
      </p>
      <p className="room-impact" data-impact>
        {room.impact}
      </p>
      <p className="room-label" data-label>
        {room.label}
      </p>
    </article>
  );
}
