"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content, Room } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import {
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
 * Evidence rooms — Story → Visual → Achievement → Impact → Label last.
 * One purpose per room; honest placeholder when a screenshot is missing.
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
      gsap.set(visual, { opacity: 0, y: 16 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scene,
          pin: true,
          scrub: 0.4,
          start: "top top",
          end: "+=130vh",
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Story first
      tl.to(story, { ...TEXT_CLEAR, ease: "none", duration: REVEAL_END * 0.7 }, 0);
      // Visual
      tl.to(
        visual,
        { opacity: 1, y: 0, ease: "none", duration: REVEAL_END * 0.6 },
        REVEAL_END * 0.35,
      );
      // Achievement + impact
      tl.to(
        [achievement, impact],
        { ...TEXT_CLEAR, ease: "none", duration: REVEAL_END * 0.7 },
        REVEAL_END * 0.55,
      );
      // Label last
      tl.to(
        label,
        { ...TEXT_CLEAR, ease: "none", duration: REVEAL_END * 0.5 },
        REVEAL_END * 0.9,
      );

      tl.set(copy, { ...TEXT_CLEAR }, REVEAL_END);
      tl.set(visual, { opacity: 1, y: 0 }, REVEAL_END);

      tl.to(
        [...copy, visual],
        { opacity: 1, ease: "none", duration: READING_END - REVEAL_END },
        REVEAL_END,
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
