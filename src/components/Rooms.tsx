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
 * Apple keynote product chapters.
 * One message per scroll. Product is the hero; text supports.
 * Premium device mockups with zoom / focus / depth.
 * Real screenshots when present; otherwise cinematic screen frames
 * (no “coming soon”, no fake chrome labels).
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
      const visual = scene.querySelector<HTMLElement>("[data-visual]");
      const device = scene.querySelector<HTMLElement>("[data-device]");
      const focus = scene.dataset.focus ?? "mid";

      gsap.set(stage, { ...TEXT_HIDDEN });

      if (visual && device) {
        const enter = focusPose(focus, "enter");
        const hold = focusPose(focus, "hold");
        const exit = focusPose(focus, "exit");

        gsap.set(visual, { opacity: 0 });
        gsap.set(device, {
          opacity: 0,
          y: enter.y,
          scale: enter.scale,
          rotateX: enter.rotateX,
          rotateY: enter.rotateY,
          transformPerspective: 1400,
          transformOrigin: "50% 60%",
        });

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

        // Device leads — product is the hero
        tl.to(
          visual,
          { opacity: 1, ease: "none", duration: r * 0.4 },
          0,
        );
        tl.to(
          device,
          {
            opacity: 1,
            y: hold.y,
            scale: hold.scale,
            rotateX: hold.rotateX,
            rotateY: hold.rotateY,
            ease: "none",
            duration: r,
          },
          0,
        );
        // One supporting line — after the product settles
        tl.to(
          stage,
          { ...TEXT_CLEAR, ease: "none", duration: r * 0.55 },
          r * 0.35,
        );

        tl.set(stage, { ...TEXT_CLEAR }, r);
        tl.set(visual, { opacity: 1 }, r);
        tl.set(
          device,
          {
            opacity: 1,
            y: hold.y,
            scale: hold.scale,
            rotateX: hold.rotateX,
            rotateY: hold.rotateY,
          },
          r,
        );

        // Reading: slow focus zoom into the screen
        const deep = focusPose(focus, "deep");
        tl.to(
          device,
          {
            scale: deep.scale,
            rotateX: deep.rotateX,
            rotateY: deep.rotateY,
            y: deep.y,
            ease: "none",
            duration: READING_END - r,
          },
          r,
        );
        tl.to(
          stage,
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
          stage,
          { ...TEXT_EXIT, ease: "none", duration: 1 - READING_END },
          READING_END,
        );
        tl.to(
          device,
          {
            opacity: 0,
            scale: exit.scale,
            rotateX: exit.rotateX,
            y: exit.y,
            ease: "none",
            duration: 1 - READING_END,
          },
          READING_END,
        );
        tl.to(
          visual,
          { opacity: 0, ease: "none", duration: 1 - READING_END },
          READING_END,
        );

        return tl;
      }

      // Statement / text-only scenes — one message, no device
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
      tl.set(stage, { ...TEXT_CLEAR }, r);
      tl.to(
        stage,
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
        stage,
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
            <ChapterScene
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

type FocusLevel = "wide" | "mid" | "close" | "macro";

function focusFromKind(kind: RoomScene["kind"]): FocusLevel {
  switch (kind) {
    case "identity":
      return "wide";
    case "reveal":
      return "mid";
    case "feature":
    case "feature2":
      return "close";
    case "experience":
    case "outcome":
      return "macro";
    default:
      return "mid";
  }
}

function focusPose(
  focus: string,
  phase: "enter" | "hold" | "deep" | "exit",
) {
  const table: Record<
    FocusLevel,
    Record<
      typeof phase,
      { scale: number; rotateX: number; rotateY: number; y: number }
    >
  > = {
    wide: {
      enter: { scale: 0.82, rotateX: 14, rotateY: -6, y: 48 },
      hold: { scale: 0.92, rotateX: 8, rotateY: -3, y: 12 },
      deep: { scale: 0.98, rotateX: 5, rotateY: -2, y: 0 },
      exit: { scale: 1.04, rotateX: 2, rotateY: 0, y: -16 },
    },
    mid: {
      enter: { scale: 0.86, rotateX: 12, rotateY: 5, y: 40 },
      hold: { scale: 0.98, rotateX: 6, rotateY: 2, y: 8 },
      deep: { scale: 1.06, rotateX: 3, rotateY: 1, y: -4 },
      exit: { scale: 1.12, rotateX: 0, rotateY: 0, y: -20 },
    },
    close: {
      enter: { scale: 0.9, rotateX: 10, rotateY: -4, y: 32 },
      hold: { scale: 1.05, rotateX: 4, rotateY: -1, y: 0 },
      deep: { scale: 1.14, rotateX: 1, rotateY: 0, y: -10 },
      exit: { scale: 1.2, rotateX: -2, rotateY: 0, y: -28 },
    },
    macro: {
      enter: { scale: 0.94, rotateX: 8, rotateY: 3, y: 24 },
      hold: { scale: 1.12, rotateX: 2, rotateY: 1, y: -6 },
      deep: { scale: 1.22, rotateX: 0, rotateY: 0, y: -18 },
      exit: { scale: 1.28, rotateX: -3, rotateY: 0, y: -36 },
    },
  };

  const level = (focus in table ? focus : "mid") as FocusLevel;
  return table[level][phase];
}

function ChapterScene({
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
  const showDevice = Boolean(scene.heroFrame || scene.visualSrc);
  const isReveal = scene.kind === "reveal" || scene.kind === "identity";
  const focus = focusFromKind(scene.kind);

  return (
    <article
      className={`room-scene room-scene--${room.kind} room-scene--${scene.kind}${isReveal ? " is-heroic" : ""}${mirror ? " is-mirror" : ""}${reduced ? " is-static" : ""}${showDevice ? " has-device" : ""}`}
      data-scene
      data-scene-kind={scene.kind}
      data-focus={focus}
    >
      <div className="room-veil" aria-hidden="true" />

      {showDevice ? (
        <div className="room-device-stage" data-visual>
          <div className="room-device" data-device>
            <div className="room-device-lid">
              <div className="room-device-bezel">
                <div className="room-device-camera" aria-hidden="true" />
                <div className="room-device-screen">
                  {scene.visualSrc ? (
                    <img
                      src={scene.visualSrc}
                      alt={scene.visualAlt ?? room.product}
                    />
                  ) : (
                    <DeviceScreen kind={room.kind} focus={focus} />
                  )}
                </div>
              </div>
            </div>
            <div className="room-device-base" aria-hidden="true">
              <span className="room-device-hinge" />
              <span className="room-device-deck" />
            </div>
          </div>
        </div>
      ) : null}

      <div className="room-stage" data-stage>
        {scene.kind === "identity" ? (
          <h2 className="room-title room-title--identity">{scene.title}</h2>
        ) : (
          <h2 className="room-title">{scene.title}</h2>
        )}
      </div>
    </article>
  );
}

/** Cinematic in-screen composition — no labels, no “coming soon”. */
function DeviceScreen({
  kind,
  focus,
}: {
  kind: Room["kind"];
  focus: FocusLevel;
}) {
  return (
    <div
      className={`room-screen room-screen--${kind} room-screen--${focus}`}
      aria-hidden="true"
    >
      <span className="room-screen-glow" />
      <span className="room-screen-rail" />
      <span className="room-screen-panel room-screen-panel--a" />
      <span className="room-screen-panel room-screen-panel--b" />
      <span className="room-screen-panel room-screen-panel--c" />
      <span className="room-screen-focus" />
    </div>
  );
}
