"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/** 9 beats × ~200vh — Act 1 (2 scenes) keeps ~400vh share. */
export const CEEA_SCROLL_VH = 1800;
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

function ExternalIcon() {
  return (
    <svg
      className="ceea-chapter-ext-icon"
      viewBox="0 0 16 16"
      width="14"
      height="14"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M6.5 2H3.75A1.75 1.75 0 0 0 2 3.75v8.5C2 13.216 2.784 14 3.75 14h8.5A1.75 1.75 0 0 0 14 12.25V9.5a.75.75 0 0 0-1.5 0v2.75a.25.25 0 0 1-.25.25h-8.5a.25.25 0 0 1-.25-.25v-8.5a.25.25 0 0 1 .25-.25H6.5a.75.75 0 0 0 0-1.5Z"
      />
      <path
        fill="currentColor"
        d="M9.22 2.22a.75.75 0 0 1 .53-.22H14a.75.75 0 0 1 .75.75v4.25a.75.75 0 0 1-1.5 0V4.56L8.28 9.53a.75.75 0 0 1-1.06-1.06l4.97-4.97H9.75a.75.75 0 0 1-.53-1.28Z"
      />
    </svg>
  );
}

function ProjectCta({
  href,
  label,
  openLabel,
  external,
}: {
  href: string;
  label: string;
  openLabel: string;
  external?: boolean;
}) {
  if (external) {
    return (
      <div className="ceea-chapter-cta-row">
        <a
          className="ceea-chapter-cta"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{label}</span>
          <ExternalIcon />
        </a>
        <a
          className="ceea-chapter-cta ceea-chapter-cta--ghost"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{openLabel}</span>
          <ExternalIcon />
        </a>
      </div>
    );
  }
  return (
    <Link className="ceea-chapter-cta" href={href}>
      {label}
    </Link>
  );
}

/**
 * Homepage CEEA — Act 1 (ecosystem + flow) locked; Acts 2–8 tell the story.
 * Screenshots appear late and only support the narrative.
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
    const hub = stage.querySelector<SVGElement>("[data-ceea-hub]");
    const islands = stage.querySelector<SVGElement>("[data-ceea-islands]");
    const islandEls = Array.from(
      stage.querySelectorAll<SVGElement>("[data-ceea-island]"),
    );
    const broken = stage.querySelectorAll<SVGPathElement>("[data-ceea-broken]");
    const whyPull = stage.querySelector<SVGElement>("[data-ceea-why]");
    const journey = stage.querySelector<HTMLElement>("[data-ceea-journey]");
    const journeySteps = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-ceea-step]"),
    );
    const control = stage.querySelector<SVGElement>("[data-ceea-control]");
    const impact = stage.querySelector<HTMLElement>("[data-ceea-impact]");
    const supportPortal = stage.querySelector<HTMLElement>(
      '[data-ceea-support="portal"]',
    );
    const supportAdmin = stage.querySelector<HTMLElement>(
      '[data-ceea-support="admin"]',
    );
    const supportEntry = stage.querySelector<HTMLElement>(
      '[data-ceea-support="entry"]',
    );
    const atmosphere = stage.querySelector<HTMLElement>("[data-ceea-atmosphere]");

    const mobile = window.matchMedia("(max-width: 800px)").matches;
    const totalVh = mobile ? Math.round(CEEA_SCROLL_VH * 0.85) : CEEA_SCROLL_VH;
    const scrollDistancePx = () =>
      Math.round((window.innerHeight || 800) * (totalVh / 100));

    const sceneCount = scenes.length;
    const slice = 1 / sceneCount;
    const REVEAL = 0.12;
    const READ = 0.8;

    const nodeById = (id: NodeId) =>
      stage.querySelector<SVGElement>(`[data-ceea-node="${id}"]`);

    gsap.set(captions, { opacity: 0, y: 14, filter: "blur(4px)" });
    gsap.set(captions[0], { opacity: 1, y: 0, filter: "blur(0px)" });
    gsap.set(nodeEls, { opacity: 0, scale: 0.7, transformOrigin: "50% 50%" });
    gsap.set(edgeEls, { opacity: 0, strokeDashoffset: 120 });
    gsap.set(packetEls, { opacity: 0 });
    gsap.set(pathHighlight, { opacity: 0 });
    gsap.set([islands, whyPull, journey, control, impact].filter(Boolean), {
      opacity: 0,
    });
    gsap.set(islandEls, { opacity: 0, scale: 0.8, transformOrigin: "50% 50%" });
    gsap.set(broken, { opacity: 0 });
    gsap.set(journeySteps, { opacity: 0.25, y: 8 });
    gsap.set([supportPortal, supportAdmin, supportEntry].filter(Boolean), {
      opacity: 0,
      scale: 0.9,
      y: 16,
    });
    if (hub) gsap.set(hub, { opacity: 0.35, scale: 0.9, transformOrigin: "50% 50%" });
    if (atmosphere) gsap.set(atmosphere, { attr: { "data-mood": "map" } });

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

    const setMood = (mood: string, at: number, dur = slice * 0.2) => {
      if (!atmosphere) return;
      tl.to(
        atmosphere,
        {
          duration: dur,
          ease: "none",
          onStart: () => atmosphere.setAttribute("data-mood", mood),
        },
        at,
      );
    };

    // ========== ACT 1 — locked (ecosystem + flow) ==========
    // Scene 1: ecosystem diagram builds (no screenshots)
    setMood("map", 0, slice * 0.05);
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

    // Scene 2: information flow
    setMood("flow", slice, slice * 0.1);
    tl.to(edgeEls, { opacity: 0.95, ease: "none", duration: slice * 0.2 }, slice);
    packetEls.forEach((packet, i) => {
      const edge = edgeEls[i % edgeEls.length];
      if (!edge) return;
      const len = edge.getTotalLength?.() ?? 200;
      gsap.set(packet, { opacity: 0 });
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

    // ========== ACT 2 — Problem (beat 3, index 2) ==========
    const sProblem = slice * 2;
    setMood("problem", sProblem);
    tl.to(edgeEls, { opacity: 0.04, ease: "none", duration: slice * 0.25 }, sProblem);
    tl.to(
      nodeEls,
      { opacity: 0.06, scale: 0.8, ease: "none", duration: slice * 0.25 },
      sProblem,
    );
    if (hub) {
      tl.to(hub, { opacity: 0.06, ease: "none", duration: slice * 0.2 }, sProblem);
    }
    if (islands) {
      tl.to(islands, { opacity: 1, ease: "none", duration: slice * 0.2 }, sProblem);
    }
    tl.to(
      islandEls,
      {
        opacity: 1,
        scale: 1,
        ease: "none",
        duration: slice * 0.35,
        stagger: 0.03,
      },
      sProblem + slice * 0.1,
    );
    tl.to(broken, { opacity: 0.7, ease: "none", duration: slice * 0.3 }, sProblem + slice * 0.2);

    // ========== ACT 3 — Why CEEA (beat 4, index 3) ==========
    const sWhy = slice * 3;
    setMood("why", sWhy);
    tl.to(broken, { opacity: 0, ease: "none", duration: slice * 0.2 }, sWhy);
    tl.to(
      islandEls,
      {
        opacity: 0,
        scale: 0.6,
        ease: "none",
        duration: slice * 0.4,
        stagger: 0.02,
      },
      sWhy + slice * 0.05,
    );
    if (islands) {
      tl.to(islands, { opacity: 0, ease: "none", duration: slice * 0.2 }, sWhy + slice * 0.35);
    }
    if (whyPull) {
      tl.to(whyPull, { opacity: 1, ease: "none", duration: slice * 0.25 }, sWhy + slice * 0.15);
      tl.to(whyPull, { opacity: 0, ease: "none", duration: slice * 0.25 }, sWhy + slice * 0.7);
    }
    tl.to(
      nodeEls,
      { opacity: 1, scale: 1, ease: "none", duration: slice * 0.4, stagger: 0.015 },
      sWhy + slice * 0.25,
    );
    tl.to(
      edgeEls,
      { opacity: 0.8, ease: "none", duration: slice * 0.35 },
      sWhy + slice * 0.3,
    );
    if (hub) {
      tl.to(hub, { opacity: 1, scale: 1.05, ease: "none", duration: slice * 0.3 }, sWhy + slice * 0.28);
    }

    // ========== ACT 4 — Entry / public site (beat 5, index 4) ==========
    const sEntry = slice * 4;
    setMood("entry", sEntry);
    const accessNode = nodeById("access");
    tl.to(
      nodeEls.filter((n) => n !== accessNode),
      { opacity: 0.22, ease: "none", duration: slice * 0.25 },
      sEntry,
    );
    tl.to(edgeEls, { opacity: 0.2, ease: "none", duration: slice * 0.2 }, sEntry);
    if (accessNode) {
      tl.to(
        accessNode,
        { opacity: 1, scale: 1.3, ease: "none", duration: slice * 0.3 },
        sEntry + slice * REVEAL * 0.2,
      );
    }
    if (supportEntry) {
      tl.to(
        supportEntry,
        { opacity: 1, scale: 1, y: 0, ease: "none", duration: slice * 0.3 },
        sEntry + slice * 0.2,
      );
    }

    // ========== ACT 5 — Participant journey (beat 6, index 5) ==========
    const sPart = slice * 5;
    setMood("participant", sPart);
    if (supportEntry) {
      tl.to(
        supportEntry,
        { opacity: 0, scale: 0.92, y: 12, ease: "none", duration: slice * 0.18 },
        sPart,
      );
    }
    tl.to(nodeEls, { opacity: 0.18, scale: 0.9, ease: "none", duration: slice * 0.2 }, sPart);
    if (journey) {
      tl.to(journey, { opacity: 1, ease: "none", duration: slice * 0.2 }, sPart + slice * 0.05);
    }
    const portalPath = ["access", "courses", "materials", "certificates"] as const;
    portalPath.forEach((id, i) => {
      const el = nodeById(id);
      if (el) {
        tl.to(
          el,
          { opacity: 1, scale: 1.15, ease: "none", duration: slice * 0.14 },
          sPart + slice * 0.12 + i * slice * 0.08,
        );
      }
      if (journeySteps[i]) {
        tl.to(
          journeySteps[i],
          { opacity: 1, y: 0, ease: "none", duration: slice * 0.12 },
          sPart + slice * 0.12 + i * slice * 0.08,
        );
      }
    });
    tl.to(
      pathHighlight,
      { opacity: 0.95, ease: "none", duration: slice * 0.25 },
      sPart + slice * 0.2,
    );
    // Screenshot late — only after path is told
    if (supportPortal) {
      tl.to(
        supportPortal,
        { opacity: 1, scale: 1, y: 0, ease: "none", duration: slice * 0.25 },
        sPart + slice * 0.55,
      );
    }

    // ========== ACT 6 — Administrator journey (beat 7, index 6) ==========
    const sAdmin = slice * 6;
    setMood("admin", sAdmin);
    if (supportPortal) {
      tl.to(
        supportPortal,
        { opacity: 0, scale: 0.92, y: 12, ease: "none", duration: slice * 0.18 },
        sAdmin,
      );
    }
    if (journey) {
      tl.to(journey, { opacity: 0, ease: "none", duration: slice * 0.15 }, sAdmin);
    }
    tl.to(pathHighlight, { opacity: 0, ease: "none", duration: slice * 0.12 }, sAdmin);
    tl.to(nodeEls, { opacity: 0.28, scale: 0.92, ease: "none", duration: slice * 0.2 }, sAdmin);
    if (control) {
      tl.to(control, { opacity: 1, ease: "none", duration: slice * 0.25 }, sAdmin + slice * 0.1);
    }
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
      tl.to(
        el,
        {
          opacity: 1,
          scale: id === "administration" ? 1.3 : 1.06,
          ease: "none",
          duration: slice * 0.16,
        },
        sAdmin + slice * 0.15 + i * 0.012,
      );
    });
    tl.to(
      edgeEls,
      { opacity: 0.55, ease: "none", duration: slice * 0.25 },
      sAdmin + slice * 0.2,
    );
    if (supportAdmin) {
      tl.to(
        supportAdmin,
        { opacity: 1, scale: 1, y: 0, ease: "none", duration: slice * 0.25 },
        sAdmin + slice * 0.55,
      );
    }

    // ========== ACT 7 — Impact (beat 8, index 7) ==========
    const sImpact = slice * 7;
    setMood("impact", sImpact);
    if (supportAdmin) {
      tl.to(
        supportAdmin,
        { opacity: 0, scale: 0.92, y: 10, ease: "none", duration: slice * 0.18 },
        sImpact,
      );
    }
    if (control) {
      tl.to(control, { opacity: 0, ease: "none", duration: slice * 0.2 }, sImpact);
    }
    tl.to(
      nodeEls,
      { opacity: 1, scale: 1, ease: "none", duration: slice * 0.35, stagger: 0.01 },
      sImpact + slice * 0.1,
    );
    tl.to(edgeEls, { opacity: 0.65, ease: "none", duration: slice * 0.3 }, sImpact + slice * 0.12);
    if (hub) {
      tl.to(hub, { opacity: 0.85, scale: 1.08, ease: "none", duration: slice * 0.3 }, sImpact + slice * 0.15);
    }
    if (impact) {
      tl.to(impact, { opacity: 1, ease: "none", duration: slice * 0.3 }, sImpact + slice * 0.25);
    }

    // ========== ACT 8 — Unite (beat 9, index 8) ==========
    const sUnite = slice * 8;
    setMood("unite", sUnite);
    if (impact) {
      tl.to(impact, { opacity: 0.35, ease: "none", duration: slice * 0.2 }, sUnite);
    }
    tl.to(
      nodeEls,
      { opacity: 1, scale: 1, ease: "none", duration: slice * 0.3 },
      sUnite + slice * 0.05,
    );
    tl.to(edgeEls, { opacity: 0.9, ease: "none", duration: slice * 0.3 }, sUnite + slice * 0.08);
    if (hub) {
      tl.to(hub, { opacity: 1, scale: 1.02, ease: "none", duration: slice * 0.25 }, sUnite + slice * 0.1);
    }
    if (supportEntry) {
      tl.to(
        supportEntry,
        { opacity: 0.35, scale: 0.88, y: 8, ease: "none", duration: slice * 0.25 },
        sUnite + slice * 0.2,
      );
    }
    if (supportPortal) {
      tl.to(
        supportPortal,
        { opacity: 0.4, scale: 0.88, y: 8, ease: "none", duration: slice * 0.25 },
        sUnite + slice * 0.22,
      );
    }
    if (supportAdmin) {
      tl.to(
        supportAdmin,
        { opacity: 0.45, scale: 0.9, y: 6, ease: "none", duration: slice * 0.25 },
        sUnite + slice * 0.24,
      );
    }

    // Captions: reveal / read / transition for every beat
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

  const participantPath = "M50 18 L22 38 L22 68 L78 68";
  const journeyLabels = [
    nodes.access,
    nodes.courses,
    nodes.materials,
    nodes.certificates,
  ];
  const impactChips =
    locale === "pl"
      ? ["Jedna ścieżka dostępu", "Materiały przy kursie", "Certyfikaty w systemie"]
      : ["One access path", "Materials with the course", "Certificates in the system"];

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
                    <ProjectCta
                      href={scene.ctaHref}
                      label={scene.ctaLabel}
                      openLabel={chapter.openProjectLabel}
                      external={scene.ctaExternal}
                    />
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
              <div
                className="ceea-chapter-atmosphere"
                data-ceea-atmosphere
                data-mood="map"
                aria-hidden="true"
              />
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

                  {/* Problem islands — scattered manual pieces */}
                  <g data-ceea-islands className="ceea-chapter-islands">
                    <g data-ceea-island transform="translate(14 22)">
                      <rect x="-7" y="-4" width="14" height="8" rx="1.2" />
                      <text x="0" y="10" textAnchor="middle">
                        {nodes.courses}
                      </text>
                    </g>
                    <g data-ceea-island transform="translate(86 24)">
                      <rect x="-7" y="-4" width="14" height="8" rx="1.2" />
                      <text x="0" y="10" textAnchor="middle">
                        {nodes.materials}
                      </text>
                    </g>
                    <g data-ceea-island transform="translate(18 78)">
                      <rect x="-8" y="-4" width="16" height="8" rx="1.2" />
                      <text x="0" y="10" textAnchor="middle">
                        {nodes.certificates}
                      </text>
                    </g>
                    <g data-ceea-island transform="translate(82 76)">
                      <rect x="-7" y="-4" width="14" height="8" rx="1.2" />
                      <text x="0" y="10" textAnchor="middle">
                        {nodes.access}
                      </text>
                    </g>
                    <path
                      data-ceea-broken
                      className="ceea-chapter-broken"
                      d="M21 26 L40 40"
                    />
                    <path
                      data-ceea-broken
                      className="ceea-chapter-broken"
                      d="M79 28 L62 42"
                    />
                    <path
                      data-ceea-broken
                      className="ceea-chapter-broken"
                      d="M26 74 L44 60"
                    />
                    <path
                      data-ceea-broken
                      className="ceea-chapter-broken"
                      d="M75 72 L58 58"
                    />
                  </g>

                  {/* Why — converging arcs */}
                  <g data-ceea-why className="ceea-chapter-why">
                    <path d="M14 22 Q32 40 50 53" />
                    <path d="M86 24 Q68 40 50 53" />
                    <path d="M18 78 Q34 66 50 53" />
                    <path d="M82 76 Q66 64 50 53" />
                  </g>

                  {/* Admin control rings */}
                  <g data-ceea-control className="ceea-chapter-control">
                    <circle cx="50" cy="88" r="11" />
                    <circle cx="50" cy="88" r="15" />
                    <path d="M50 77 L50 18" />
                    <path d="M39 86 L22 68" />
                    <path d="M61 86 L78 68" />
                  </g>
                </svg>

                {/* Participant journey rail */}
                <ol className="ceea-chapter-journey-rail" data-ceea-journey>
                  {journeyLabels.map((label, i) => (
                    <li key={label} data-ceea-step>
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      {label}
                    </li>
                  ))}
                </ol>

                {/* Impact chips */}
                <ul className="ceea-chapter-impact" data-ceea-impact>
                  {impactChips.map((chip) => (
                    <li key={chip}>{chip}</li>
                  ))}
                </ul>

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
                  data-act={scene.id}
                >
                  <p className="ceea-chapter-step">
                    <span className="ceea-chapter-step-num">{scene.step}</span>
                    {scene.label}
                  </p>
                  <h2 className="ceea-chapter-headline">{scene.headline}</h2>
                  <p className="ceea-chapter-body">{scene.detail}</p>
                  {scene.ctaHref && scene.ctaLabel ? (
                    <ProjectCta
                      href={scene.ctaHref}
                      label={scene.ctaLabel}
                      openLabel={chapter.openProjectLabel}
                      external={scene.ctaExternal}
                    />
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
