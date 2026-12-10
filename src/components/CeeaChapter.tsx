"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/** 10 beats × ~200vh — scenes 1–2 keep ~400vh share. */
export const CEEA_SCROLL_VH = 2000;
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

/** Marker path through the ecosystem (viewBox 100×100). */
const TRAVEL_PATH =
  "M50 18 L22 38 L30 52 L22 68 L50 78 L78 68";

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
 * Homepage CEEA — scenes 1–2 locked; 3–10 = one participant’s journey.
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
    const hub = stage.querySelector<SVGElement>("[data-ceea-hub]");
    const travel = stage.querySelector<SVGPathElement>("[data-ceea-travel]");
    const marker = stage.querySelector<SVGCircleElement>("[data-ceea-marker]");
    const trail = stage.querySelector<SVGPathElement>("[data-ceea-trail]");
    const cards = stage.querySelector<HTMLElement>("[data-ceea-cards]");
    const cardEls = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-ceea-card]"),
    );
    const register = stage.querySelector<HTMLElement>("[data-ceea-register]");
    const accessBadge = stage.querySelector<HTMLElement>("[data-ceea-access-badge]");
    const materials = stage.querySelector<HTMLElement>("[data-ceea-materials]");
    const certificate = stage.querySelector<HTMLElement>("[data-ceea-certificate]");
    const adminBoard = stage.querySelector<HTMLElement>("[data-ceea-admin-board]");
    const finalLinks = stage.querySelector<HTMLElement>("[data-ceea-final-links]");
    const progressSteps = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-ceea-progress-step]"),
    );
    const progressRail = stage.querySelector<HTMLElement>("[data-ceea-progress]");
    const supportPortal = stage.querySelector<HTMLElement>(
      '[data-ceea-support="portal"]',
    );
    const supportAdmin = stage.querySelector<HTMLElement>(
      '[data-ceea-support="admin"]',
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
    gsap.set(
      [cards, register, accessBadge, materials, certificate, adminBoard, finalLinks].filter(
        Boolean,
      ),
      { opacity: 0, y: 16 },
    );
    gsap.set(cardEls, { opacity: 0, y: 20, rotateX: 8 });
    gsap.set(progressSteps, { opacity: 0.28 });
    gsap.set(progressRail, { opacity: 0 });
    gsap.set([supportPortal, supportAdmin].filter(Boolean), {
      opacity: 0,
      scale: 0.9,
      y: 14,
    });
    gsap.set([travel, trail, marker].filter(Boolean), { opacity: 0 });
    if (hub) gsap.set(hub, { opacity: 0.35, scale: 0.9, transformOrigin: "50% 50%" });
    if (atmosphere) atmosphere.setAttribute("data-mood", "map");

    const travelLen = travel?.getTotalLength?.() ?? 200;
    if (trail) {
      trail.setAttribute("stroke-dasharray", String(travelLen));
      trail.setAttribute("stroke-dashoffset", String(travelLen));
    }
    if (marker && travel) {
      const p0 = travel.getPointAtLength(0);
      marker.setAttribute("cx", String(p0.x));
      marker.setAttribute("cy", String(p0.y));
    }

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

    const setMood = (mood: string, at: number, dur = slice * 0.15) => {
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

    const setProgress = (activeCount: number, at: number) => {
      progressSteps.forEach((step, i) => {
        tl.to(
          step,
          {
            opacity: i < activeCount ? 1 : 0.28,
            ease: "none",
            duration: slice * 0.15,
          },
          at,
        );
        if (i < activeCount) step.setAttribute("data-active", "true");
      });
      // Use onStart to toggle data-active cleanly per beat
      tl.call(
        () => {
          progressSteps.forEach((step, i) => {
            if (i < activeCount) step.setAttribute("data-active", "true");
            else step.removeAttribute("data-active");
          });
        },
        undefined,
        at,
      );
    };

    const moveMarker = (fromT: number, toT: number, at: number, dur: number) => {
      if (!marker || !travel) return;
      const proxy = { t: fromT };
      tl.to(
        proxy,
        {
          t: toT,
          ease: "none",
          duration: dur,
          onUpdate: () => {
            const p = travel.getPointAtLength(proxy.t * travelLen);
            marker.setAttribute("cx", String(p.x));
            marker.setAttribute("cy", String(p.y));
            if (trail) {
              trail.setAttribute(
                "stroke-dashoffset",
                String(travelLen * (1 - proxy.t)),
              );
            }
          },
        },
        at,
      );
    };

    // ========== SCENES 1–2 LOCKED ==========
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
    // Introduce travel trail faintly at end of flow
    if (travel && marker && trail) {
      tl.to([travel, trail, marker], { opacity: 0.35, ease: "none", duration: slice * 0.2 }, slice + slice * 0.75);
    }
    if (progressRail) {
      tl.to(progressRail, { opacity: 0.5, ease: "none", duration: slice * 0.2 }, slice + slice * 0.8);
    }

    // ========== 03 Discover — course cards ==========
    const s3 = slice * 2;
    setMood("discover", s3);
    setProgress(1, s3 + slice * 0.05);
    tl.to(packetEls, { opacity: 0, duration: slice * 0.08 }, s3);
    tl.to(edgeEls, { opacity: 0.22, ease: "none", duration: slice * 0.18 }, s3);
    const coursesNode = nodeById("courses");
    tl.to(
      nodeEls.filter((n) => n !== coursesNode),
      { opacity: 0.18, scale: 0.92, ease: "none", duration: slice * 0.18 },
      s3,
    );
    if (coursesNode) {
      tl.to(
        coursesNode,
        { opacity: 1, scale: 1.3, ease: "none", duration: slice * 0.22 },
        s3 + slice * 0.05,
      );
    }
    if (cards) {
      tl.to(cards, { opacity: 1, y: 0, ease: "none", duration: slice * 0.2 }, s3 + slice * 0.05);
    }
    tl.to(
      cardEls,
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        ease: "none",
        duration: slice * 0.28,
        stagger: 0.03,
      },
      s3 + slice * 0.08,
    );
    if (travel && marker && trail) {
      tl.to([travel, trail, marker], { opacity: 0.9, ease: "none", duration: slice * 0.18 }, s3);
    }
    moveMarker(0, 0.2, s3 + slice * 0.12, slice * 0.5);
    if (progressRail) {
      tl.to(progressRail, { opacity: 1, ease: "none", duration: slice * 0.12 }, s3);
    }

    // ========== 04 Register ==========
    const s4 = slice * 3;
    setMood("register", s4);
    setProgress(2, s4 + slice * 0.08);
    if (cards) {
      tl.to(cards, { opacity: 0, y: -10, ease: "none", duration: slice * 0.2 }, s4);
    }
    if (register) {
      tl.to(
        register,
        { opacity: 1, y: 0, ease: "none", duration: slice * 0.3 },
        s4 + slice * 0.15,
      );
    }
    tl.to(
      [nodeById("courses"), nodeById("participants")].filter(Boolean),
      { opacity: 1, scale: 1.15, ease: "none", duration: slice * 0.25 },
      s4 + slice * 0.1,
    );
    moveMarker(0.18, 0.32, s4 + slice * 0.15, slice * 0.5);

    // ========== 05 Access ==========
    const s5 = slice * 4;
    setMood("access", s5);
    setProgress(3, s5 + slice * 0.08);
    if (register) {
      tl.to(register, { opacity: 0, y: -10, ease: "none", duration: slice * 0.18 }, s5);
    }
    const accessNode = nodeById("access");
    tl.to(nodeEls, { opacity: 0.2, scale: 0.92, ease: "none", duration: slice * 0.2 }, s5);
    if (accessNode) {
      tl.to(
        accessNode,
        { opacity: 1, scale: 1.35, ease: "none", duration: slice * 0.3 },
        s5 + slice * 0.12,
      );
    }
    if (accessBadge) {
      tl.to(
        accessBadge,
        { opacity: 1, y: 0, ease: "none", duration: slice * 0.28 },
        s5 + slice * 0.2,
      );
    }
    moveMarker(0.32, 0.05, s5 + slice * 0.15, slice * 0.45); // back toward access node visually via path start area

    // ========== 06 Portal ==========
    const s6 = slice * 5;
    setMood("portal", s6);
    setProgress(4, s6 + slice * 0.08);
    if (accessBadge) {
      tl.to(accessBadge, { opacity: 0, y: -8, ease: "none", duration: slice * 0.15 }, s6);
    }
    tl.to(
      [nodeById("access"), nodeById("participants")].filter(Boolean),
      { opacity: 1, scale: 1.2, ease: "none", duration: slice * 0.25 },
      s6 + slice * 0.1,
    );
    moveMarker(0.05, 0.45, s6 + slice * 0.15, slice * 0.45);
    // Small supporting login shot — late only
    if (supportPortal) {
      tl.to(
        supportPortal,
        { opacity: 0.85, scale: 1, y: 0, ease: "none", duration: slice * 0.25 },
        s6 + slice * 0.55,
      );
    }

    // ========== 07 Materials ==========
    const s7 = slice * 6;
    setMood("materials", s7);
    setProgress(5, s7 + slice * 0.08);
    if (supportPortal) {
      tl.to(
        supportPortal,
        { opacity: 0, scale: 0.92, y: 10, ease: "none", duration: slice * 0.15 },
        s7,
      );
    }
    const materialsNode = nodeById("materials");
    tl.to(nodeEls, { opacity: 0.2, ease: "none", duration: slice * 0.18 }, s7);
    if (materialsNode) {
      tl.to(
        materialsNode,
        { opacity: 1, scale: 1.28, ease: "none", duration: slice * 0.25 },
        s7 + slice * 0.1,
      );
    }
    if (materials) {
      tl.to(
        materials,
        { opacity: 1, y: 0, ease: "none", duration: slice * 0.3 },
        s7 + slice * 0.18,
      );
    }
    moveMarker(0.45, 0.62, s7 + slice * 0.15, slice * 0.45);

    // ========== 08 Certificate ==========
    const s8 = slice * 7;
    setMood("certificate", s8);
    setProgress(6, s8 + slice * 0.08);
    if (materials) {
      tl.to(materials, { opacity: 0, y: -10, ease: "none", duration: slice * 0.18 }, s8);
    }
    const certNode = nodeById("certificates");
    tl.to(nodeEls, { opacity: 0.2, ease: "none", duration: slice * 0.18 }, s8);
    if (certNode) {
      tl.to(
        certNode,
        { opacity: 1, scale: 1.3, ease: "none", duration: slice * 0.25 },
        s8 + slice * 0.1,
      );
    }
    if (certificate) {
      tl.to(
        certificate,
        { opacity: 1, y: 0, ease: "none", duration: slice * 0.3 },
        s8 + slice * 0.18,
      );
    }
    moveMarker(0.62, 0.82, s8 + slice * 0.15, slice * 0.45);

    // ========== 09 Admin ==========
    const s9 = slice * 8;
    setMood("admin", s9);
    if (certificate) {
      tl.to(certificate, { opacity: 0, y: -10, ease: "none", duration: slice * 0.15 }, s9);
    }
    if (progressRail) {
      tl.to(progressRail, { opacity: 0.35, ease: "none", duration: slice * 0.15 }, s9);
    }
    const adminNode = nodeById("administration");
    tl.to(nodeEls, { opacity: 0.35, scale: 1, ease: "none", duration: slice * 0.25 }, s9);
    if (adminNode) {
      tl.to(
        adminNode,
        { opacity: 1, scale: 1.32, ease: "none", duration: slice * 0.28 },
        s9 + slice * 0.1,
      );
    }
    tl.to(edgeEls, { opacity: 0.55, ease: "none", duration: slice * 0.25 }, s9 + slice * 0.12);
    if (adminBoard) {
      tl.to(
        adminBoard,
        { opacity: 1, y: 0, ease: "none", duration: slice * 0.3 },
        s9 + slice * 0.18,
      );
    }
    moveMarker(0.82, 1, s9 + slice * 0.15, slice * 0.4);
    if (supportAdmin) {
      tl.to(
        supportAdmin,
        { opacity: 0.8, scale: 1, y: 0, ease: "none", duration: slice * 0.25 },
        s9 + slice * 0.55,
      );
    }

    // ========== 10 Unite ==========
    const s10 = slice * 9;
    setMood("unite", s10);
    if (supportAdmin) {
      tl.to(
        supportAdmin,
        { opacity: 0, scale: 0.9, y: 8, ease: "none", duration: slice * 0.12 },
        s10,
      );
    }
    if (adminBoard) {
      tl.to(adminBoard, { opacity: 0, y: -10, ease: "none", duration: slice * 0.12 }, s10);
    }
    if (supportPortal) {
      tl.to(supportPortal, { opacity: 0, duration: slice * 0.1 }, s10);
    }
    tl.to(
      nodeEls,
      { opacity: 1, scale: 1, ease: "none", duration: slice * 0.35, stagger: 0.01 },
      s10 + slice * 0.08,
    );
    tl.to(edgeEls, { opacity: 0.9, ease: "none", duration: slice * 0.3 }, s10 + slice * 0.1);
    if (hub) {
      tl.to(hub, { opacity: 1, scale: 1.05, ease: "none", duration: slice * 0.25 }, s10 + slice * 0.12);
    }
    if (travel && marker && trail) {
      tl.to([travel, trail], { opacity: 0.5, ease: "none", duration: slice * 0.2 }, s10);
      tl.to(marker, { opacity: 0.7, ease: "none", duration: slice * 0.2 }, s10);
    }
    if (progressRail) {
      tl.to(progressRail, { opacity: 0.5, ease: "none", duration: slice * 0.15 }, s10);
    }
    setProgress(6, s10);
    if (finalLinks) {
      tl.to(
        finalLinks,
        { opacity: 1, y: 0, ease: "none", duration: slice * 0.3 },
        s10 + slice * 0.25,
      );
    }

    // Captions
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

  const materialLabels =
    locale === "pl"
      ? ["PDF", "Wideo", "Prezentacja"]
      : ["PDF", "Video", "Presentation"];

  const adminRows =
    locale === "pl"
      ? [
          `${nodes.courses} · ${nodes.participants}`,
          `${nodes.access} · ${nodes.materials}`,
          nodes.certificates,
        ]
      : [
          `${nodes.courses} · ${nodes.participants}`,
          `${nodes.access} · ${nodes.materials}`,
          nodes.certificates,
        ];

  const renderSceneCtas = (scene: (typeof scenes)[number]) => {
    if (!scene.ctaHref || !scene.ctaLabel) return null;
    return (
      <>
        <ProjectCta
          href={scene.ctaHref}
          label={scene.ctaLabel}
          openLabel={chapter.openProjectLabel}
          external={scene.ctaExternal}
        />
        {scene.ctaHref2 && scene.ctaLabel2 ? (
          <ProjectCta
            href={scene.ctaHref2}
            label={scene.ctaLabel2}
            openLabel={chapter.openProjectLabel}
            external
          />
        ) : null}
      </>
    );
  };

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
            <ol className="ceea-chapter-static-progress">
              {chapter.journeySteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <ul className="ceea-chapter-static-list">
              {scenes.map((scene) => (
                <li key={scene.id}>
                  <strong>
                    {scene.step} {scene.label}
                  </strong>
                  <span>{scene.headline}</span>
                  <span>{scene.detail}</span>
                  {renderSceneCtas(scene)}
                </li>
              ))}
            </ul>
            <div className="ceea-chapter-cta-row">
              <a
                className="ceea-chapter-cta"
                href="https://ceea.org.pl"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{locale === "pl" ? "Odwiedź CEEA" : "Visit CEEA"}</span>
                <ExternalIcon />
              </a>
              <a
                className="ceea-chapter-cta"
                href="https://panel.ceea.org.pl"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  {locale === "pl" ? "Portal uczestnika" : "Participant portal"}
                </span>
                <ExternalIcon />
              </a>
              <a
                className="ceea-chapter-cta"
                href="https://panel.ceea.org.pl/ceea-poznan-admin"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{locale === "pl" ? "Panel admina" : "Admin panel"}</span>
                <ExternalIcon />
              </a>
            </div>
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

              <ol className="ceea-chapter-progress" data-ceea-progress aria-hidden="true">
                {chapter.journeySteps.map((step, i) => (
                  <li key={step} data-ceea-progress-step>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {step}
                  </li>
                ))}
              </ol>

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
                    className="ceea-chapter-travel"
                    data-ceea-travel
                    d={TRAVEL_PATH}
                    fill="none"
                  />
                  <path
                    className="ceea-chapter-trail"
                    data-ceea-trail
                    d={TRAVEL_PATH}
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

                  <circle
                    className="ceea-chapter-marker"
                    data-ceea-marker
                    r="2.2"
                    cx="50"
                    cy="18"
                  />
                </svg>

                {/* 03 Course cards */}
                <div className="ceea-chapter-cards" data-ceea-cards>
                  {chapter.courseCards.map((title, i) => (
                    <article key={title} className="ceea-chapter-course-card" data-ceea-card>
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      <strong>{title}</strong>
                      <em>{nodes.courses}</em>
                    </article>
                  ))}
                </div>

                {/* 04 Registration artifact */}
                <div className="ceea-chapter-register" data-ceea-register>
                  <p className="ceea-chapter-artifact-kicker">
                    {locale === "pl" ? "Zapis" : "Registration"}
                  </p>
                  <strong>
                    {locale === "pl" ? "Uczestnik ↔ Kurs" : "Participant ↔ Course"}
                  </strong>
                  <span>
                    {locale === "pl"
                      ? "Zgłoszenie wchodzi do ekosystemu"
                      : "Enrolment enters the ecosystem"}
                  </span>
                </div>

                {/* 05 Access badge */}
                <div className="ceea-chapter-access-badge" data-ceea-access-badge>
                  <strong>{nodes.access}</strong>
                  <span>
                    {locale === "pl" ? "Wejście otwarte" : "Entry unlocked"}
                  </span>
                </div>

                {/* 07 Materials stack */}
                <div className="ceea-chapter-materials" data-ceea-materials>
                  {materialLabels.map((label) => (
                    <div key={label} className="ceea-chapter-material-sheet">
                      {label}
                    </div>
                  ))}
                </div>

                {/* 08 Certificate */}
                <div className="ceea-chapter-certificate" data-ceea-certificate>
                  <p>{nodes.certificates}</p>
                  <strong>
                    {locale === "pl" ? "Certyfikat ukończenia" : "Completion certificate"}
                  </strong>
                  <span>
                    {locale === "pl" ? "W ekosystemie CEEA" : "Inside the CEEA ecosystem"}
                  </span>
                </div>

                {/* 09 Admin board */}
                <div className="ceea-chapter-admin-board" data-ceea-admin-board>
                  <p className="ceea-chapter-artifact-kicker">{nodes.administration}</p>
                  <ul>
                    {adminRows.map((row) => (
                      <li key={row}>{row}</li>
                    ))}
                  </ul>
                </div>

                {/* 10 Final links */}
                <div className="ceea-chapter-final-links" data-ceea-final-links>
                  <p>{chapter.finalLinksLabel}</p>
                  <div className="ceea-chapter-cta-row">
                    <a
                      className="ceea-chapter-cta"
                      href="https://ceea.org.pl"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{locale === "pl" ? "Odwiedź CEEA" : "Visit CEEA"}</span>
                      <ExternalIcon />
                    </a>
                    <a
                      className="ceea-chapter-cta"
                      href="https://panel.ceea.org.pl"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>
                        {locale === "pl" ? "Portal uczestnika" : "Participant portal"}
                      </span>
                      <ExternalIcon />
                    </a>
                    <a
                      className="ceea-chapter-cta"
                      href="https://panel.ceea.org.pl/ceea-poznan-admin"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{locale === "pl" ? "Panel admina" : "Admin panel"}</span>
                      <ExternalIcon />
                    </a>
                  </div>
                </div>

                {/* Supporting shots — never the hero */}
                <aside
                  className="ceea-chapter-support ceea-chapter-support--portal ceea-chapter-support--tiny"
                  data-ceea-support="portal"
                >
                  <div className="ceea-chapter-support-frame">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={SHOTS.portal} alt="" />
                  </div>
                </aside>
                <aside
                  className="ceea-chapter-support ceea-chapter-support--admin ceea-chapter-support--tiny"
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
                  {renderSceneCtas(scene)}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
