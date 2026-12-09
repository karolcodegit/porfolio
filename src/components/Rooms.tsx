"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Content, Room, RoomScene } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import {
  PIN,
  READING_END,
  REVEAL_END,
  TEXT_CLEAR,
  TEXT_EXIT,
} from "../scroll/readableReveal";

const CEEA_SHOTS = {
  participant: "/projects/ceea/participant-portal.webp",
  public: "/projects/ceea/course-neurology.webp",
  admin: "/projects/ceea/admin-panel.webp",
} as const;

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/**
 * Selected Projects — Apple keynote chapters (3–5 beats each).
 * One message per scroll. Product objects represent verified capabilities;
 * actual screen captures can still be supplied through scene.visualSrc.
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

      if (scene.classList.contains("room-scene--ceea")) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: scene,
            start: "top 72%",
            once: true,
          },
        });

        if (device) {
          tl.fromTo(
            device,
            { autoAlpha: 0, y: 20, scale: 0.97, rotateX: 1, rotateY: -2 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              rotateX: 0,
              rotateY: 0,
              duration: 0.8,
              ease: "power2.out",
            },
            0,
          );
        }

        if (stage) {
          tl.fromTo(
            stage,
            { autoAlpha: 0, y: 14, filter: "blur(4px)" },
            {
              autoAlpha: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.65,
              ease: "power2.out",
            },
            0.12,
          );
        }

        return tl;
      }

      gsap.set(stage, { ...TEXT_CLEAR });

      if (visual && device) {
        const hold = focusPose(focus, "hold");
        const exit = focusPose(focus, "exit");

        gsap.set(visual, { opacity: 1 });
        gsap.set(device, {
          opacity: 1,
          y: hold.y,
          scale: hold.scale,
          rotateX: hold.rotateX,
          rotateY: hold.rotateY,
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
    <section className="scene scene-rooms" id="projects-more" ref={ref}>
      {t.items
        .filter((room) => room.kind !== "ceea")
        .map((room) => (
        <div
          key={room.id}
          className={`room-project room-project--${room.kind}`}
          id={`project-${room.id}`}
        >
          {room.scenes.map((scene, i) => (
            <ChapterScene
              key={scene.id}
              room={room}
              scene={scene}
              locale={content.locale}
              screenCaption={
                content.locale === "pl" ? "Obszary projektu" : "Project areas"
              }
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
  locale,
  mirror,
  reduced,
  screenCaption,
}: {
  room: Room;
  scene: RoomScene;
  locale: Content["locale"];
  mirror: boolean;
  reduced: boolean;
  screenCaption: string;
}) {
  const isCeeaCollage = scene.visualMode === "ceea-object";
  const hasShot = Boolean(scene.visualSrc);
  const isProductObject =
    Boolean(scene.visualMode?.startsWith("ceea-")) && !isCeeaCollage && !hasShot;
  const showDevice = Boolean(
    scene.heroFrame || scene.visualSrc || isCeeaCollage || isProductObject,
  );
  const isReveal = scene.kind === "reveal" || scene.kind === "identity";
  const focus = focusFromKind(scene.kind);

  return (
    <article
      className={`room-scene room-scene--${room.kind} room-scene--${scene.kind}${isReveal ? " is-heroic" : ""}${mirror ? " is-mirror" : ""}${reduced ? " is-static" : ""}${showDevice ? " has-device" : ""}${isCeeaCollage ? " has-ceea-object" : ""}${isProductObject ? ` has-product-object has-product-object--${scene.visualMode}` : ""}`}
      data-scene
      data-scene-kind={scene.kind}
      data-focus={focus}
    >
      <div className="room-veil" aria-hidden="true" />

      {showDevice ? (
        <div className="room-device-stage" data-visual>
          {isCeeaCollage ? (
            <CeeaLearningObject labels={scene.visualLabels ?? []} locale={locale} />
          ) : isProductObject ? (
            <ProductObject
              mode={scene.visualMode!}
              labels={scene.visualLabels ?? []}
              locale={locale}
            />
          ) : (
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
                      <DeviceScreen
                        kind={room.kind}
                        focus={focus}
                        caption={screenCaption}
                        labels={scene.visualLabels ?? []}
                      />
                    )}
                  </div>
                </div>
              </div>
              <div className="room-device-base" aria-hidden="true">
                <span className="room-device-hinge" />
                <span className="room-device-deck" />
              </div>
            </div>
          )}
        </div>
      ) : null}

      <div className="room-stage" data-stage>
        {scene.eyebrow ? <p className="room-eyebrow">{scene.eyebrow}</p> : null}
        {scene.kind === "identity" ? (
          <h2 className="room-title room-title--identity">{scene.title}</h2>
        ) : (
          <h2 className="room-title">{scene.title}</h2>
        )}
        <p className="room-detail">{scene.detail}</p>
        {scene.capabilities?.length ? (
          <ul className="room-capabilities">
            {scene.capabilities.map((capability) => (
              <li key={capability}>{capability}</li>
            ))}
          </ul>
        ) : null}
        {scene.ctaHref && scene.ctaLabel ? (
          <Link className="room-cta" href={scene.ctaHref}>
            {scene.ctaLabel}
          </Link>
        ) : null}
      </div>
    </article>
  );
}

/** Layered real CEEA screenshots — depth, orbit lines, no browser chrome. */
function CeeaLearningObject({
  labels,
  locale,
}: {
  labels: string[];
  locale: Content["locale"];
}) {
  const labelPublic = locale === "pl" ? "STRONA GŁÓWNA" : "MAIN WEBSITE";
  const labelParticipant = locale === "pl" ? "PANEL KURSANTA" : "PARTICIPANT PANEL";
  const labelAdmin = locale === "pl" ? "PANEL ADMINISTRATORA" : "ADMIN PANEL";

  return (
    <div
      className="ceea-object"
      data-device
      role="img"
      aria-label={labels.join(", ") || "CEEA Digital Ecosystem"}
    >
      <span className="ceea-object__halo" aria-hidden="true" />
      <span className="ceea-object__orbit ceea-object__orbit--one" aria-hidden="true" />
      <span className="ceea-object__orbit ceea-object__orbit--two" aria-hidden="true" />
      <div className="ceea-object__screens">
        <figure className="ceea-object__screen ceea-object__screen--participant">
          <img
            src={CEEA_SHOTS.participant}
            alt=""
            loading="lazy"
            decoding="async"
          />
          <span>{labelParticipant}</span>
        </figure>
        <figure className="ceea-object__screen ceea-object__screen--admin">
          <img src={CEEA_SHOTS.admin} alt="" loading="lazy" decoding="async" />
          <span>{labelAdmin}</span>
        </figure>
        <figure className="ceea-object__screen ceea-object__screen--public">
          <img src={CEEA_SHOTS.public} alt="" loading="lazy" decoding="async" />
          <span>{labelPublic}</span>
        </figure>
      </div>
    </div>
  );
}

/** Distinct abstract environments for each verified CEEA product area. */
function ProductObject({
  mode,
  labels,
  locale,
}: {
  mode: NonNullable<RoomScene["visualMode"]>;
  labels: string[];
  locale: Content["locale"];
}) {
  if (mode === "ceea-object") return <CeeaLearningObject labels={labels} locale={locale} />;

  return (
    <div className={`product-object product-object--${mode}`} data-device role="img" aria-label={labels.join(", ")}>
      <div className="product-object__glow" aria-hidden="true" />
      {mode === "ceea-website" ? (
        <div className="product-object__stage product-object__stage--web" aria-hidden="true">
          <div className="web-portal"><span className="web-portal__mark">CEEA</span><span className="web-portal__ring" /><strong>{locale === "pl" ? "Odkrywaj wiedzę." : "Discover learning."}</strong><small>{locale === "pl" ? "KURSY · WARSZTATY · EDUKACJA MEDYCZNA" : "COURSES · WORKSHOPS · MEDICAL EDUCATION"}</small><i className="web-portal__signal" /></div>
          <div className="web-portal__orbit" />
          <div className="product-object__orbit product-object__orbit--web" />
          <span className="object-caption">PUBLIC EXPERIENCE · CEEA.ORG.PL</span>
        </div>
      ) : null}
      {mode === "ceea-participant" ? (
        <div className="product-object__stage product-object__stage--participant" aria-hidden="true">
          <div className="learning-space"><div className="learning-space__credential"><small>CEEA · LEARNING RECORD</small><strong>{locale === "pl" ? "Twoja ścieżka" : "Your learning path"}</strong><span><i /></span><b>72%</b></div><div className="learning-space__tiles"><i /><i /><i /></div><div className="learning-space__orbit" /></div>
          <div className="product-object__orbit product-object__orbit--participant" />
          <span className="object-caption">PARTICIPANT SPACE · LEARN / ACCESS / CERTIFY</span>
        </div>
      ) : null}
      {mode === "ceea-admin" ? (
        <div className="product-object__stage product-object__stage--admin" aria-hidden="true">
          <div className="admin-system"><div className="admin-system__header"><i /><i /><i /><span>OPERATIONS / LIVE</span></div><div className="admin-system__body"><div className="admin-system__rail"><i /><i /><i /><i /><i /></div><div className="admin-system__metrics"><b><i /></b><b><i /></b><b><i /></b><div className="admin-system__chart"><svg viewBox="0 0 400 120"><path d="M0 94 C35 80 46 92 76 63 S124 79 150 56 194 74 223 34 266 56 298 42 345 54 400 12" /></svg></div><div className="admin-system__workflow"><i /><i /><i /><i /></div></div></div></div>
          <div className="product-object__orbit product-object__orbit--admin" />
          <span className="object-caption">ADMINISTRATION SYSTEM · WORKFLOWS / ANALYTICS</span>
        </div>
      ) : null}
    </div>
  );
}

/**
 * Neutral placeholder screen — atmosphere only.
 * Swap real shots via scene.visualSrc in content (no fabricated UI).
 */
function DeviceScreen({
  kind,
  focus,
  caption,
  labels,
}: {
  kind: Room["kind"];
  focus: FocusLevel;
  caption: string;
  labels: string[];
}) {
  return (
    <div
      className={`room-screen room-screen--${kind} room-screen--${focus}`}
      aria-hidden="true"
    >
      <span className="room-screen-glow" />
      <span className="room-screen-focus" />
      <div className="room-screen-content">
        <span className="room-screen-caption">{caption}</span>
        <div className="room-screen-labels">
          {labels.map((label) => (
            <span className="room-screen-label" key={label}>
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
