"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content, Room, RoomScene } from "../content";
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
 * Product narratives — one scene at a time per scroll beat.
 * Never show the whole case study on a single screen.
 * Real visuals only when visualSrc exists; no fake previews.
 */
export function Rooms({ content }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const t = content.rooms;

  useEffect(() => {
    const section = ref.current;
    if (!section || reduced) return;

    const scenes = Array.from(
      section.querySelectorAll<HTMLElement>("[data-scene]"),
    );

    const tweens = scenes.map((scene) => {
      const stage = scene.querySelector("[data-stage]");
      const visual = scene.querySelector("[data-visual]");

      gsap.set(stage, { ...TEXT_HIDDEN });
      if (visual) gsap.set(visual, { opacity: 0, y: 10 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scene,
          pin: true,
          scrub: PIN.scrub,
          start: "top top",
          end: () => `+=${PIN.roomSceneVh}vh`,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      const r = REVEAL_END;
      tl.to(stage, { ...TEXT_CLEAR, ease: "none", duration: r }, 0);
      if (visual) {
        tl.to(
          visual,
          { opacity: 1, y: 0, ease: "none", duration: r * 0.7 },
          r * 0.15,
        );
      }
      tl.set(stage, { ...TEXT_CLEAR }, r);
      if (visual) tl.set(visual, { opacity: 1, y: 0 }, r);

      const holdTargets = visual ? [stage, visual] : [stage];
      tl.to(
        holdTargets,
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
        holdTargets,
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
      {t.items.map((room) => (
        <div
          key={room.id}
          className={`room-project room-project--${room.kind}`}
          id={`room-${room.id}`}
        >
          {room.scenes.map((scene, i) => (
            <RoomSceneView
              key={scene.id}
              room={room}
              scene={scene}
              mirror={i % 2 === 1}
              reduced={reduced}
            />
          ))}
        </div>
      ))}
    </section>
  );
}

function RoomSceneView({
  room,
  scene,
  mirror,
  reduced,
}: {
  room: Room;
  scene: RoomScene;
  mirror: boolean;
  reduced: boolean;
}) {
  const hasVisual = Boolean(scene.visualSrc);

  return (
    <article
      className={`room-scene room-scene--${room.kind} room-scene--${scene.kind}${mirror ? " is-mirror" : ""}${reduced ? " is-static" : ""}`}
      data-scene
      data-scene-kind={scene.kind}
    >
      <div className="room-veil" aria-hidden="true" />

      <div className="room-stage" data-stage>
        {scene.kind === "identity" ? (
          <>
            <p className="room-kicker">{room.product}</p>
            <h2 className="room-title room-title--identity">{scene.title}</h2>
            {scene.body ? <p className="room-body">{scene.body}</p> : null}
          </>
        ) : (
          <>
            {scene.eyebrow ? (
              <p className="room-eyebrow">{scene.eyebrow}</p>
            ) : null}
            <h2 className="room-title">{scene.title}</h2>
            {scene.body ? <p className="room-body">{scene.body}</p> : null}
          </>
        )}
      </div>

      {hasVisual ? (
        <div className="room-visual" data-visual>
          <img src={scene.visualSrc} alt={scene.visualAlt ?? room.product} />
        </div>
      ) : null}
    </article>
  );
}
