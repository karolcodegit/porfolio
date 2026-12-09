"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/** ~200vh per scene × 8 — long reading holds, flick-resistant. */
export const CEEA_SCROLL_VH = 1600;
export const CEEA_SCRUB = 1.25;

const SHOTS = {
  portal: "/projects/ceea/participant-portal.webp",
  admin: "/projects/ceea/admin-panel.webp",
  /** Brand atmosphere only — not a website UI screenshot. */
  atmosphere: "/projects/ceea/course-neurology.webp",
} as const;

type Props = {
  content: Content;
};

/**
 * Homepage CEEA chapter — cinematic ecosystem keynote.
 * Products lead; captions support. Real screenshots only where they exist.
 */
export function CeeaChapter({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const captionsRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const chapter = content.ceeaChapter;
  const scenes = chapter.scenes;
  const locale = content.locale;

  useEffect(() => {
    const pin = pinRef.current;
    const stage = stageRef.current;
    const captionsRoot = captionsRef.current;
    if (!pin || !stage || !captionsRoot || reduced) return;

    const captions = Array.from(
      captionsRoot.querySelectorAll<HTMLElement>("[data-ceea-caption]"),
    );
    const publicCard = stage.querySelector<HTMLElement>('[data-ceea-card="public"]');
    const portalCard = stage.querySelector<HTMLElement>('[data-ceea-card="portal"]');
    const adminCard = stage.querySelector<HTMLElement>('[data-ceea-card="admin"]');
    const links = stage.querySelector<SVGElement>("[data-ceea-links]");
    const flow = stage.querySelector<HTMLElement>("[data-ceea-flow]");
    const cards = [publicCard, portalCard, adminCard].filter(
      Boolean,
    ) as HTMLElement[];

    const mobile = window.matchMedia("(max-width: 800px)").matches;
    const totalVh = mobile ? Math.round(CEEA_SCROLL_VH * 0.85) : CEEA_SCROLL_VH;
    const scrollDistancePx = () =>
      Math.round((window.innerHeight || 800) * (totalVh / 100));

    const sceneCount = scenes.length;
    const slice = 1 / sceneCount;
    const REVEAL = 0.12;
    const READ = 0.8;

    gsap.set(captions, { opacity: 0, y: 16, filter: "blur(4px)" });
    gsap.set(captions[0], { opacity: 1, y: 0, filter: "blur(0px)" });
    gsap.set(cards, {
      opacity: 0.85,
      scale: 0.82,
      rotateX: 10,
      rotateY: -6,
      z: -40,
      x: 0,
      transformPerspective: 1600,
      transformOrigin: "50% 60%",
      force3D: true,
    });
    gsap.set(links, { opacity: 0.45 });
    if (flow) gsap.set(flow, { opacity: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: pin,
        pin: true,
        scrub: CEEA_SCRUB,
        start: "top top",
        end: () => `+=${scrollDistancePx()}`,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    // Scene 1 — constellation of three
    tl.to(
      cards,
      {
        opacity: 1,
        scale: 0.86,
        rotateX: 8,
        rotateY: 0,
        z: 0,
        ease: "none",
        duration: slice * 0.4,
        stagger: 0.02,
      },
      0,
    );
    tl.to(links, { opacity: 0.85, ease: "none", duration: slice * 0.35 }, slice * 0.1);

    // Scene 2 — public hero (brand frame; no fake UI shot)
    if (publicCard) {
      tl.to(
        publicCard,
        {
          opacity: 1,
          scale: 1.08,
          rotateX: 4,
          rotateY: -6,
          z: 40,
          ease: "none",
          duration: slice * 0.35,
        },
        slice + slice * REVEAL * 0.2,
      );
    }
    tl.to(
      [portalCard, adminCard].filter(Boolean),
      {
        opacity: 0.22,
        scale: 0.72,
        rotateX: 14,
        z: -140,
        ease: "none",
        duration: slice * 0.35,
      },
      slice + slice * REVEAL * 0.2,
    );
    tl.to(links, { opacity: 0.25, ease: "none", duration: slice * 0.2 }, slice);

    // Scene 3 — public flow metaphor
    if (flow) {
      tl.to(flow, { opacity: 1, ease: "none", duration: slice * 0.25 }, slice * 2);
    }
    tl.to(
      publicCard,
      {
        scale: 1.02,
        rotateX: 2,
        rotateY: -2,
        z: 20,
        ease: "none",
        duration: slice * 0.3,
      },
      slice * 2,
    );

    // Scene 4 — handoff to portal
    if (flow) {
      tl.to(flow, { opacity: 0.35, ease: "none", duration: slice * 0.2 }, slice * 3);
    }
    tl.to(
      publicCard,
      {
        opacity: 0.35,
        scale: 0.78,
        rotateX: 10,
        rotateY: -14,
        z: -60,
        x: -40,
        ease: "none",
        duration: slice * 0.45,
      },
      slice * 3,
    );
    tl.to(
      portalCard,
      {
        opacity: 1,
        scale: 1.05,
        rotateX: 3,
        rotateY: 4,
        z: 50,
        x: 0,
        ease: "none",
        duration: slice * 0.45,
      },
      slice * 3 + 0.02,
    );
    tl.to(links, { opacity: 0.7, ease: "none", duration: slice * 0.3 }, slice * 3);

    // Scene 5 — portal hero
    tl.to(
      portalCard,
      {
        scale: 1.12,
        rotateX: 2,
        rotateY: 2,
        z: 70,
        ease: "none",
        duration: slice * 0.35,
      },
      slice * 4,
    );
    tl.to(
      [publicCard, adminCard],
      { opacity: 0.18, scale: 0.7, z: -160, ease: "none", duration: slice * 0.3 },
      slice * 4,
    );
    if (flow) tl.to(flow, { opacity: 0, ease: "none", duration: slice * 0.15 }, slice * 4);

    // Scene 6 — handoff to admin
    tl.to(
      portalCard,
      {
        opacity: 0.35,
        scale: 0.78,
        rotateX: 8,
        rotateY: -8,
        z: -50,
        x: -30,
        ease: "none",
        duration: slice * 0.45,
      },
      slice * 5,
    );
    tl.to(
      adminCard,
      {
        opacity: 1,
        scale: 1.06,
        rotateX: 3,
        rotateY: 5,
        z: 55,
        ease: "none",
        duration: slice * 0.45,
      },
      slice * 5 + 0.02,
    );

    // Scene 7 — admin hero
    tl.to(
      adminCard,
      {
        scale: 1.14,
        rotateX: 1,
        rotateY: 2,
        z: 80,
        ease: "none",
        duration: slice * 0.35,
      },
      slice * 6,
    );
    tl.to(
      [publicCard, portalCard],
      { opacity: 0.16, scale: 0.68, z: -170, ease: "none", duration: slice * 0.3 },
      slice * 6,
    );

    // Scene 8 — reunite
    tl.to(
      cards,
      {
        opacity: 1,
        scale: 0.88,
        rotateX: 6,
        rotateY: 0,
        z: 0,
        x: 0,
        ease: "none",
        duration: slice * 0.45,
        stagger: 0.015,
      },
      slice * 7,
    );
    tl.to(links, { opacity: 0.9, ease: "none", duration: slice * 0.3 }, slice * 7);

    // Captions: reveal / read / transition per scene
    scenes.forEach((_, i) => {
      const start = i * slice;
      const cap = captions[i];
      if (!cap) return;
      if (i > 0) {
        tl.fromTo(
          cap,
          { opacity: 0, y: 16, filter: "blur(4px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            ease: "none",
            duration: slice * REVEAL,
          },
          start,
        );
      }
      // Hold readable through most of the slice
      tl.to(cap, { opacity: 1, duration: slice * (READ - REVEAL), ease: "none" }, start + slice * REVEAL);
      if (i < scenes.length - 1) {
        tl.to(
          cap,
          {
            opacity: 0,
            y: -10,
            filter: "blur(3px)",
            ease: "none",
            duration: slice * (1 - READ),
          },
          start + slice * READ,
        );
      }
    });

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [reduced, scenes, locale]);

  const publicLabel = locale === "pl" ? "Strona publiczna" : "Public site";
  const portalLabel = locale === "pl" ? "Portal uczestnika" : "Participant portal";
  const adminLabel = locale === "pl" ? "Panel administratora" : "Admin panel";
  const brandNote =
    locale === "pl"
      ? "Atmosfera marki — nie screenshot UI"
      : "Brand atmosphere — not a UI screenshot";

  return (
    <section
      className={`scene scene-ceea-chapter${reduced ? " is-static" : ""}`}
      id="projects"
      ref={sectionRef}
      data-ceea-scroll-vh={CEEA_SCROLL_VH}
    >
      <div className="ceea-chapter-pin" id="project-ceea" ref={pinRef}>
        <p className="ceea-chapter-kicker">{chapter.eyebrow}</p>

        {reduced ? (
          <div className="ceea-chapter-static">
            <h2 className="ceea-chapter-product">{chapter.product}</h2>
            <ul className="ceea-chapter-static-list">
              {scenes.map((scene) => (
                <li key={scene.id}>
                  <strong>
                    {scene.step} {scene.label}
                  </strong>
                  <span>{scene.headline}</span>
                  <span>{scene.detail}</span>
                  {scene.ctaHref && scene.ctaLabel ? (
                    scene.ctaExternal ? (
                      <a
                        className="ceea-chapter-cta"
                        href={scene.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {scene.ctaLabel}
                      </a>
                    ) : (
                      <Link className="ceea-chapter-cta" href={scene.ctaHref}>
                        {scene.ctaLabel}
                      </Link>
                    )
                  ) : null}
                </li>
              ))}
            </ul>
            <div className="ceea-chapter-static-shots">
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={SHOTS.portal} alt={portalLabel} />
                <figcaption>{portalLabel}</figcaption>
              </figure>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={SHOTS.admin} alt={adminLabel} />
                <figcaption>{adminLabel}</figcaption>
              </figure>
            </div>
            <Link className="ceea-chapter-cta" href={chapter.ecosystemLinkHref}>
              {chapter.ecosystemLinkLabel}
            </Link>
          </div>
        ) : (
          <div className="ceea-chapter-journey">
            <div className="ceea-chapter-stage" ref={stageRef}>
              <div className="ceea-chapter-constellation" aria-hidden="true">
                <svg
                  className="ceea-chapter-links"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  data-ceea-links
                >
                  <path d="M28 42 C40 30, 60 30, 72 44" />
                  <path d="M30 58 C48 72, 58 70, 70 56" />
                  <path d="M50 28 C52 48, 52 58, 50 78" />
                </svg>

                <article className="ceea-chapter-card ceea-chapter-card--public" data-ceea-card="public">
                  <div className="ceea-chapter-device">
                    <div className="ceea-chapter-chrome">
                      <span />
                      <span />
                      <span />
                      <em>ceea.org.pl</em>
                    </div>
                    <div className="ceea-chapter-public-face">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={SHOTS.atmosphere} alt="" />
                      <div className="ceea-chapter-public-copy">
                        <strong>CEEA</strong>
                        <span>ceea.org.pl</span>
                        <small>{brandNote}</small>
                      </div>
                    </div>
                  </div>
                  <p>{publicLabel}</p>
                </article>

                <article className="ceea-chapter-card ceea-chapter-card--portal" data-ceea-card="portal">
                  <div className="ceea-chapter-device">
                    <div className="ceea-chapter-chrome">
                      <span />
                      <span />
                      <span />
                      <em>panel.ceea.org.pl</em>
                    </div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={SHOTS.portal} alt={portalLabel} />
                  </div>
                  <p>{portalLabel}</p>
                </article>

                <article className="ceea-chapter-card ceea-chapter-card--admin" data-ceea-card="admin">
                  <div className="ceea-chapter-device">
                    <div className="ceea-chapter-chrome">
                      <span />
                      <span />
                      <span />
                      <em>admin</em>
                    </div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={SHOTS.admin} alt={adminLabel} />
                  </div>
                  <p>{adminLabel}</p>
                </article>

                <div className="ceea-chapter-flow" data-ceea-flow>
                  <span>{locale === "pl" ? "Kurs" : "Course"}</span>
                  <span>{locale === "pl" ? "Zapis" : "Register"}</span>
                  <span>{locale === "pl" ? "Portal" : "Portal"}</span>
                </div>
              </div>
            </div>

            <div className="ceea-chapter-captions" ref={captionsRef}>
              {scenes.map((scene) => (
                <div
                  key={scene.id}
                  className="ceea-chapter-caption"
                  data-ceea-caption={scene.id}
                >
                  <p className="ceea-chapter-step">
                    <span className="ceea-chapter-step-num">{scene.step}</span>
                    {scene.label}
                  </p>
                  <h2 className="ceea-chapter-headline">{scene.headline}</h2>
                  <p className="ceea-chapter-body">{scene.detail}</p>
                  {scene.ctaHref && scene.ctaLabel ? (
                    scene.ctaExternal ? (
                      <a
                        className="ceea-chapter-cta"
                        href={scene.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {scene.ctaLabel}
                      </a>
                    ) : (
                      <Link className="ceea-chapter-cta" href={scene.ctaHref}>
                        {scene.ctaLabel}
                      </Link>
                    )
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
