"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/** 6 scenes × ~200vh — reading-dominant, flick-resistant. */
export const CEEA_SCROLL_VH = 1200;
export const CEEA_SCRUB = 1.25;

const SHOTS = {
  portal: "/projects/ceea/participant-portal.webp",
  admin: "/projects/ceea/admin-panel.webp",
} as const;

const NODE_IDS = [
  "access",
  "courses",
  "participants",
  "materials",
  "certificates",
  "administration",
] as const;

type NodeId = (typeof NODE_IDS)[number];

type Props = {
  content: Content;
};

/**
 * Homepage CEEA — system architecture chapter.
 * Diagram and data flow lead; real screenshots only support product nodes.
 */
export function CeeaChapter({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const captionsRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const chapter = content.ceeaChapter;
  const scenes = chapter.scenes;
  const nodes = chapter.nodes;
  const locale = content.locale;

  useEffect(() => {
    const pin = pinRef.current;
    const stage = stageRef.current;
    const captionsRoot = captionsRef.current;
    if (!pin || !stage || !captionsRoot || reduced) return;

    const captions = Array.from(
      captionsRoot.querySelectorAll<HTMLElement>("[data-ceea-caption]"),
    );
    const nodeEls = Array.from(
      stage.querySelectorAll<SVGElement>("[data-ceea-node]"),
    );
    const edgeEls = Array.from(
      stage.querySelectorAll<SVGPathElement>("[data-ceea-edge]"),
    );
    const packetEls = Array.from(
      stage.querySelectorAll<SVGCircleElement>("[data-ceea-packet]"),
    );
    const pathHighlight = stage.querySelectorAll<SVGPathElement>(
      "[data-ceea-path]",
    );
    const supportPortal = stage.querySelector<HTMLElement>(
      '[data-ceea-support="portal"]',
    );
    const supportAdmin = stage.querySelector<HTMLElement>(
      '[data-ceea-support="admin"]',
    );
    const supportEntry = stage.querySelector<HTMLElement>(
      '[data-ceea-support="entry"]',
    );
    const hub = stage.querySelector<SVGElement>("[data-ceea-hub]");

    const mobile = window.matchMedia("(max-width: 800px)").matches;
    const totalVh = mobile ? Math.round(CEEA_SCROLL_VH * 0.85) : CEEA_SCROLL_VH;
    const scrollDistancePx = () =>
      Math.round((window.innerHeight || 800) * (totalVh / 100));

    const sceneCount = scenes.length;
    const slice = 1 / sceneCount;
    const REVEAL = 0.12;
    const READ = 0.8;

    gsap.set(captions, { opacity: 0, y: 14, filter: "blur(4px)" });
    gsap.set(captions[0], { opacity: 1, y: 0, filter: "blur(0px)" });
    gsap.set(nodeEls, { opacity: 0, scale: 0.7, transformOrigin: "50% 50%" });
    gsap.set(edgeEls, { opacity: 0, strokeDashoffset: 120 });
    gsap.set(packetEls, { opacity: 0 });
    gsap.set(pathHighlight, { opacity: 0 });
    gsap.set([supportPortal, supportAdmin, supportEntry].filter(Boolean), {
      opacity: 0,
      scale: 0.88,
      y: 18,
    });
    if (hub) gsap.set(hub, { opacity: 0.35, scale: 0.9, transformOrigin: "50% 50%" });

    const nodeById = (id: NodeId) =>
      stage.querySelector<SVGElement>(`[data-ceea-node="${id}"]`);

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

    // ——— Scene 1: ecosystem diagram builds (no screenshots) ———
    if (hub) {
      tl.to(hub, { opacity: 1, scale: 1, ease: "none", duration: slice * 0.2 }, 0);
    }
    tl.to(
      nodeEls,
      {
        opacity: 1,
        scale: 1,
        ease: "none",
        duration: slice * 0.28,
        stagger: 0.012,
      },
      0,
    );
    tl.to(
      edgeEls,
      {
        opacity: 0.75,
        strokeDashoffset: 0,
        ease: "none",
        duration: slice * 0.35,
        stagger: 0.01,
      },
      slice * 0.05,
    );

    // ——— Scene 2: information flow ———
    tl.to(
      edgeEls,
      { opacity: 0.95, ease: "none", duration: slice * 0.2 },
      slice,
    );
    packetEls.forEach((packet, i) => {
      const edge = edgeEls[i % edgeEls.length];
      if (!edge) return;
      const len = edge.getTotalLength?.() ?? 200;
      gsap.set(packet, {
        opacity: 0,
        attr: { cx: 0, cy: 0 },
      });
      const proxy = { t: 0 };
      tl.to(
        packet,
        { opacity: 1, ease: "none", duration: slice * 0.08 },
        slice + slice * 0.1 + i * 0.02,
      );
      tl.to(
        proxy,
        {
          t: 1,
          ease: "none",
          duration: slice * 0.7,
          onUpdate: () => {
            const p = edge.getPointAtLength(proxy.t * len);
            packet.setAttribute("cx", String(p.x));
            packet.setAttribute("cy", String(p.y));
          },
        },
        slice + slice * 0.12 + i * 0.02,
      );
      tl.to(
        packet,
        { opacity: 0, ease: "none", duration: slice * 0.12 },
        slice + slice * 0.82,
      );
    });

    // ——— Scene 3: public entry — access node expands ———
    const accessNode = nodeById("access");
    tl.to(
      nodeEls.filter((n) => n !== accessNode),
      { opacity: 0.28, ease: "none", duration: slice * 0.25 },
      slice * 2,
    );
    if (accessNode) {
      tl.to(
        accessNode,
        { opacity: 1, scale: 1.25, ease: "none", duration: slice * 0.3 },
        slice * 2 + slice * REVEAL * 0.2,
      );
    }
    tl.to(edgeEls, { opacity: 0.25, ease: "none", duration: slice * 0.2 }, slice * 2);
    if (supportEntry) {
      tl.to(
        supportEntry,
        { opacity: 1, scale: 1, y: 0, ease: "none", duration: slice * 0.25 },
        slice * 2 + slice * 0.12,
      );
    }

    // ——— Scene 4: participant path ———
    if (supportEntry) {
      tl.to(
        supportEntry,
        { opacity: 0, scale: 0.92, y: 12, ease: "none", duration: slice * 0.2 },
        slice * 3,
      );
    }
    const portalPath = ["access", "courses", "materials", "certificates"] as const;
    tl.to(nodeEls, { opacity: 0.22, scale: 0.92, ease: "none", duration: slice * 0.2 }, slice * 3);
    portalPath.forEach((id, i) => {
      const el = nodeById(id);
      if (!el) return;
      tl.to(
        el,
        { opacity: 1, scale: 1.18, ease: "none", duration: slice * 0.18 },
        slice * 3 + slice * 0.15 + i * slice * 0.08,
      );
    });
    tl.to(
      pathHighlight,
      { opacity: 0.9, ease: "none", duration: slice * 0.3 },
      slice * 3 + slice * 0.2,
    );
    if (supportPortal) {
      tl.to(
        supportPortal,
        { opacity: 1, scale: 1, y: 0, ease: "none", duration: slice * 0.25 },
        slice * 3 + slice * 0.22,
      );
    }

    // ——— Scene 5: administration ———
    if (supportPortal) {
      tl.to(
        supportPortal,
        { opacity: 0, scale: 0.92, y: 12, ease: "none", duration: slice * 0.2 },
        slice * 4,
      );
    }
    tl.to(pathHighlight, { opacity: 0, ease: "none", duration: slice * 0.15 }, slice * 4);
    tl.to(nodeEls, { opacity: 0.25, scale: 0.92, ease: "none", duration: slice * 0.2 }, slice * 4);
    const adminFocus = [
      "administration",
      "courses",
      "participants",
      "materials",
      "certificates",
      "access",
    ] as const;
    adminFocus.forEach((id, i) => {
      const el = nodeById(id);
      if (!el) return;
      const scale = id === "administration" ? 1.28 : 1.08;
      tl.to(
        el,
        { opacity: 1, scale, ease: "none", duration: slice * 0.2 },
        slice * 4 + slice * 0.12 + i * 0.015,
      );
    });
    tl.to(edgeEls, { opacity: 0.55, ease: "none", duration: slice * 0.25 }, slice * 4 + slice * 0.15);
    if (supportAdmin) {
      tl.to(
        supportAdmin,
        { opacity: 1, scale: 1, y: 0, ease: "none", duration: slice * 0.25 },
        slice * 4 + slice * 0.18,
      );
    }

    // ——— Scene 6: unite ———
    if (supportAdmin) {
      tl.to(
        supportAdmin,
        { opacity: 0.55, scale: 0.94, y: 8, ease: "none", duration: slice * 0.25 },
        slice * 5,
      );
    }
    if (supportPortal) {
      tl.to(
        supportPortal,
        { opacity: 0.45, scale: 0.9, y: 10, ease: "none", duration: slice * 0.25 },
        slice * 5 + 0.02,
      );
    }
    if (supportEntry) {
      tl.to(
        supportEntry,
        { opacity: 0.4, scale: 0.9, y: 10, ease: "none", duration: slice * 0.25 },
        slice * 5 + 0.04,
      );
    }
    tl.to(
      nodeEls,
      { opacity: 1, scale: 1, ease: "none", duration: slice * 0.4, stagger: 0.01 },
      slice * 5 + slice * 0.1,
    );
    tl.to(edgeEls, { opacity: 0.85, ease: "none", duration: slice * 0.35 }, slice * 5 + slice * 0.15);
    if (hub) {
      tl.to(hub, { opacity: 1, scale: 1.05, ease: "none", duration: slice * 0.3 }, slice * 5 + slice * 0.2);
    }

    // Captions: reveal / read / transition
    scenes.forEach((_, i) => {
      const start = i * slice;
      const cap = captions[i];
      if (!cap) return;
      if (i > 0) {
        tl.fromTo(
          cap,
          { opacity: 0, y: 14, filter: "blur(4px)" },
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
      tl.to(
        cap,
        { opacity: 1, duration: slice * (READ - REVEAL), ease: "none" },
        start + slice * REVEAL,
      );
      if (i < scenes.length - 1) {
        tl.to(
          cap,
          {
            opacity: 0,
            y: -8,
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

  const nodeList: { id: NodeId; cx: number; cy: number }[] = [
    { id: "access", cx: 50, cy: 18 },
    { id: "courses", cx: 22, cy: 38 },
    { id: "participants", cx: 78, cy: 38 },
    { id: "materials", cx: 22, cy: 68 },
    { id: "certificates", cx: 78, cy: 68 },
    { id: "administration", cx: 50, cy: 88 },
  ];

  const edges: [number, number, number, number, string?][] = [
    [50, 18, 22, 38],
    [50, 18, 78, 38],
    [22, 38, 22, 68],
    [78, 38, 78, 68],
    [22, 38, 78, 38],
    [22, 68, 78, 68],
    [22, 68, 50, 88],
    [78, 68, 50, 88],
    [50, 18, 50, 88, "spine"],
  ];

  /** Participant journey highlight: access → courses → materials → certificates */
  const participantPath =
    "M50 18 L22 38 L22 68 L78 68";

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
            <ul className="ceea-chapter-node-legend" aria-label={chapter.product}>
              {NODE_IDS.map((id) => (
                <li key={id}>{nodes[id]}</li>
              ))}
            </ul>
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
            <Link className="ceea-chapter-cta" href={chapter.ecosystemLinkHref}>
              {chapter.ecosystemLinkLabel}
            </Link>
          </div>
        ) : (
          <div className="ceea-chapter-journey">
            <div className="ceea-chapter-stage" ref={stageRef}>
              <div className="ceea-chapter-diagram" aria-hidden="true">
                <svg
                  className="ceea-chapter-svg"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <defs>
                    <radialGradient id="ceea-hub-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="rgb(212 165 116 / 0.35)" />
                      <stop offset="100%" stopColor="rgb(212 165 116 / 0)" />
                    </radialGradient>
                  </defs>

                  <circle
                    className="ceea-chapter-hub"
                    data-ceea-hub
                    cx="50"
                    cy="53"
                    r="28"
                    fill="url(#ceea-hub-glow)"
                  />

                  {edges.map(([x1, y1, x2, y2, kind], i) => (
                    <path
                      key={`e-${i}`}
                      className={
                        kind === "spine"
                          ? "ceea-chapter-edge ceea-chapter-edge--spine"
                          : "ceea-chapter-edge"
                      }
                      data-ceea-edge={kind ?? "link"}
                      d={`M${x1} ${y1} L${x2} ${y2}`}
                      pathLength={120}
                    />
                  ))}

                  <path
                    className="ceea-chapter-path"
                    data-ceea-path
                    d={participantPath}
                    fill="none"
                  />

                  {edges.slice(0, 6).map((_, i) => (
                    <circle
                      key={`p-${i}`}
                      className="ceea-chapter-packet"
                      data-ceea-packet
                      r="1.1"
                      cx="50"
                      cy="50"
                    />
                  ))}

                  {nodeList.map((n) => (
                    <g key={n.id} transform={`translate(${n.cx} ${n.cy})`}>
                      <g className="ceea-chapter-node" data-ceea-node={n.id}>
                        <circle className="ceea-chapter-node-core" r="5.2" cx="0" cy="0" />
                        <circle className="ceea-chapter-node-ring" r="7.2" cx="0" cy="0" />
                        <text
                          className="ceea-chapter-node-label"
                          x="0"
                          y="12.5"
                          textAnchor="middle"
                        >
                          {nodes[n.id]}
                        </text>
                      </g>
                    </g>
                  ))}
                </svg>

                {/* Support frames — appear when a node expands into a product */}
                <aside
                  className="ceea-chapter-support ceea-chapter-support--entry"
                  data-ceea-support="entry"
                >
                  <div className="ceea-chapter-support-frame">
                    <span className="ceea-chapter-support-url">ceea.org.pl</span>
                    <strong>CEEA</strong>
                    <em>{nodes.access}</em>
                  </div>
                </aside>

                <aside
                  className="ceea-chapter-support ceea-chapter-support--portal"
                  data-ceea-support="portal"
                >
                  <div className="ceea-chapter-support-frame">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={SHOTS.portal} alt="" />
                  </div>
                </aside>

                <aside
                  className="ceea-chapter-support ceea-chapter-support--admin"
                  data-ceea-support="admin"
                >
                  <div className="ceea-chapter-support-frame">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={SHOTS.admin} alt="" />
                  </div>
                </aside>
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
