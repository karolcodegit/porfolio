"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef, type SyntheticEvent } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/** 10 beats × ~200vh — scenes 1–2 keep ~400vh share. */
export const CEEA_SCROLL_VH = 2000;
export const CEEA_SCRUB = 1.25;

const DEST = {
  site: "https://ceea.org.pl",
  portal: "https://panel.ceea.org.pl",
  admin: "https://panel.ceea.org.pl/ceea-poznan-admin",
} as const;

/**
 * Real CEEA product shots. Private/login-gated filenames are drop-in slots:
 * replace the file in public/projects/ceea/ — no code change.
 */
const SHOTS = {
  courseCard: "/projects/ceea/course-card.webp",
  registration: "/projects/ceea/registration-form.webp",
  portalLogin: "/projects/ceea/portal-login.webp",
  portalDashboard: "/projects/ceea/portal-dashboard.webp",
  materialsPdf: "/projects/ceea/materials-pdf.webp",
  materialsVideo: "/projects/ceea/materials-video.webp",
  materialsPresentation: "/projects/ceea/materials-presentation.webp",
  certificate: "/projects/ceea/certificate-sample.webp",
  admin: "/projects/ceea/admin-overview.webp",
  adminFaq: "/projects/ceea/admin-panel.webp",
} as const;

const FALLBACK = {
  portalDashboard: SHOTS.portalLogin,
  materialsPdf: SHOTS.portalLogin,
  materialsVideo: SHOTS.portalLogin,
  materialsPresentation: SHOTS.portalLogin,
  certificate: SHOTS.portalLogin,
  admin: SHOTS.adminFaq,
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

function useShotFallback(fallback: string) {
  return (event: SyntheticEvent<HTMLImageElement>) => {
    const img = event.currentTarget;
    if (img.dataset.fallbackApplied === "1") return;
    img.dataset.fallbackApplied = "1";
    img.src = fallback;
  };
}

type ProductFrameProps = {
  href: string;
  host: string;
  src: string;
  fallback?: string;
  product: string;
  className?: string;
  label?: string;
};

function ProductFrame({
  href,
  host,
  src,
  fallback,
  product,
  className = "",
  label,
}: ProductFrameProps) {
  const onError = useShotFallback(fallback ?? src);
  return (
    <a
      className={`ceea-product ${className}`.trim()}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-ceea-product={product}
      aria-label={`${host} — ${label ?? host}`}
    >
      <span className="ceea-product-chrome">
        <span className="ceea-product-traffic" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="ceea-product-url">
          <span>{host}</span>
          <ExternalIcon />
        </span>
      </span>
      <span className="ceea-product-screen">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" onError={onError} />
      </span>
      {label ? <span className="ceea-product-caption">{label}</span> : null}
    </a>
  );
}

/**
 * Homepage CEEA — scenes 1–2 locked (ecosystem map).
 * Scenes 3–10: keynote-scale product stage with continuous morphs; diagram removed.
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
    const diagram = stage.querySelector<HTMLElement>("[data-ceea-diagram]");
    const productStage = stage.querySelector<HTMLElement>("[data-ceea-product-stage]");
    const discover = stage.querySelector<HTMLElement>('[data-ceea-slide="discover"]');
    const register = stage.querySelector<HTMLElement>('[data-ceea-slide="register"]');
    const access = stage.querySelector<HTMLElement>('[data-ceea-slide="access"]');
    const portal = stage.querySelector<HTMLElement>('[data-ceea-slide="portal"]');
    const materials = stage.querySelector<HTMLElement>('[data-ceea-slide="materials"]');
    const materialTiles = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-ceea-material-tile]"),
    );
    const certificate = stage.querySelector<HTMLElement>(
      '[data-ceea-slide="certificate"]',
    );
    const admin = stage.querySelector<HTMLElement>('[data-ceea-slide="admin"]');
    const finale = stage.querySelector<HTMLElement>('[data-ceea-slide="finale"]');
    const destinations = stage.querySelector<HTMLElement>("[data-ceea-destinations]");
    const progressSteps = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-ceea-progress-step]"),
    );
    const progressRail = stage.querySelector<HTMLElement>("[data-ceea-progress]");
    const atmosphere = stage.querySelector<HTMLElement>("[data-ceea-atmosphere]");

    const slides = [
      discover,
      register,
      access,
      portal,
      materials,
      certificate,
      admin,
      finale,
    ].filter(Boolean) as HTMLElement[];

    const mobile = window.matchMedia("(max-width: 800px)").matches;
    const totalVh = mobile ? Math.round(CEEA_SCROLL_VH * 0.85) : CEEA_SCROLL_VH;
    const scrollDistancePx = () =>
      Math.round((window.innerHeight || 800) * (totalVh / 100));

    const sceneCount = scenes.length;
    const slice = 1 / sceneCount;
    const REVEAL = 0.12;
    const READ = 0.78;

    gsap.set(captions, { opacity: 0, y: 10, filter: "blur(4px)" });
    gsap.set(captions[0], { opacity: 1, y: 0, filter: "blur(0px)" });
    gsap.set(nodeEls, { opacity: 0, scale: 0.7, transformOrigin: "50% 50%" });
    gsap.set(edgeEls, { opacity: 0, strokeDashoffset: 120 });
    gsap.set(packetEls, { opacity: 0 });
    gsap.set(progressSteps, { opacity: 0.28 });
    gsap.set(progressRail, { opacity: 0 });
    if (hub) gsap.set(hub, { opacity: 0.35, scale: 0.9, transformOrigin: "50% 50%" });
    if (atmosphere) atmosphere.setAttribute("data-mood", "map");
    if (diagram) {
      gsap.set(diagram, {
        opacity: 1,
        scale: 1,
        visibility: "visible",
        display: "grid",
      });
    }

    // Product stage hidden until scene 3
    if (productStage) {
      gsap.set(productStage, {
        opacity: 0,
        scale: 0.92,
        rotateX: 8,
        transformPerspective: 1400,
        transformOrigin: "50% 50%",
      });
    }
    gsap.set(slides, {
      opacity: 0,
      xPercent: 0,
      yPercent: 0,
      z: 0,
      rotateY: 0,
      rotateX: 0,
      scale: 1,
      transformPerspective: 1400,
      transformOrigin: "50% 50%",
      force3D: true,
    });
    gsap.set(materialTiles, { opacity: 0, y: 40, rotateY: 18, scale: 0.9 });
    if (destinations) gsap.set(destinations, { opacity: 0, y: 16 });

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

    const setMood = (mood: string, at: number, dur = slice * 0.12) => {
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
            duration: slice * 0.12,
          },
          at,
        );
      });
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

    /** Continuous morph: outgoing swings away, incoming arrives from depth. */
    const morphTo = (
      outgoing: HTMLElement | null,
      incoming: HTMLElement | null,
      at: number,
      kind:
        | "zoomCta"
        | "fromDepth"
        | "zoomPan"
        | "unfold"
        | "flip"
        | "orbit"
        | "settle" = "fromDepth",
    ) => {
      const dur = slice * 0.42;
      const hold = at + dur * 0.15;

      if (outgoing) {
        const outVars: gsap.TweenVars = {
          ease: "none",
          duration: dur,
          force3D: true,
        };
        if (kind === "zoomCta") {
          Object.assign(outVars, {
            scale: 1.35,
            rotateX: -6,
            z: 120,
            opacity: 0,
            filter: "blur(6px)",
            clipPath: "inset(18% 8% 22% 8%)",
          });
        } else if (kind === "fromDepth") {
          Object.assign(outVars, {
            rotateY: -48,
            xPercent: -18,
            z: -180,
            scale: 0.88,
            opacity: 0,
          });
        } else if (kind === "zoomPan") {
          Object.assign(outVars, {
            scale: 1.45,
            xPercent: -12,
            yPercent: 8,
            z: 160,
            opacity: 0,
            filter: "blur(5px)",
          });
        } else if (kind === "unfold") {
          Object.assign(outVars, {
            scale: 0.7,
            rotateX: 12,
            opacity: 0,
            z: -80,
          });
        } else if (kind === "flip") {
          Object.assign(outVars, {
            rotateY: -90,
            scale: 0.92,
            opacity: 0,
            z: -40,
          });
        } else if (kind === "orbit") {
          Object.assign(outVars, {
            rotateY: 55,
            rotateX: 8,
            xPercent: 22,
            z: -220,
            scale: 0.82,
            opacity: 0,
          });
        } else {
          Object.assign(outVars, { opacity: 0, scale: 0.94, yPercent: -6 });
        }
        tl.to(outgoing, outVars, at);
      }

      if (incoming) {
        const from: gsap.TweenVars = { force3D: true };
        if (kind === "zoomCta") {
          Object.assign(from, {
            opacity: 0,
            scale: 0.72,
            rotateX: 10,
            z: -220,
            clipPath: "inset(40% 30% 40% 30%)",
          });
        } else if (kind === "fromDepth") {
          Object.assign(from, {
            opacity: 0,
            rotateY: 52,
            xPercent: 20,
            z: -260,
            scale: 0.86,
          });
        } else if (kind === "zoomPan") {
          Object.assign(from, {
            opacity: 0,
            scale: 1.2,
            xPercent: 10,
            yPercent: -6,
            z: -140,
            filter: "blur(8px)",
          });
        } else if (kind === "unfold") {
          Object.assign(from, {
            opacity: 0,
            scale: 0.85,
            rotateX: -8,
            z: -120,
          });
        } else if (kind === "flip") {
          Object.assign(from, {
            opacity: 0,
            rotateY: 90,
            scale: 0.92,
            z: -40,
          });
        } else if (kind === "orbit") {
          Object.assign(from, {
            opacity: 0,
            rotateY: -60,
            rotateX: -6,
            xPercent: -24,
            z: -200,
            scale: 0.8,
          });
        } else {
          Object.assign(from, { opacity: 0, scale: 0.94, yPercent: 8 });
        }

        tl.fromTo(
          incoming,
          from,
          {
            opacity: 1,
            scale: 1,
            xPercent: 0,
            yPercent: 0,
            z: 0,
            rotateX: 0,
            rotateY: 0,
            filter: "blur(0px)",
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            duration: dur,
            force3D: true,
          },
          hold,
        );
      }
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

    // ========== 03 Discover — diagram exits completely; product stage enters ==========
    const s3 = slice * 2;
    setMood("discover", s3);
    setProgress(1, s3 + slice * 0.05);

    // Kill packets / edges with the map
    tl.to(packetEls, { opacity: 0, duration: slice * 0.08 }, s3);
    tl.to(
      [edgeEls, nodeEls, hub].flat().filter(Boolean),
      { opacity: 0, scale: 0.75, ease: "none", duration: slice * 0.28 },
      s3,
    );
    if (diagram) {
      tl.to(
        diagram,
        { opacity: 0, scale: 0.7, ease: "none", duration: slice * 0.3 },
        s3,
      );
      tl.set(
        diagram,
        { visibility: "hidden", display: "none", pointerEvents: "none" },
        s3 + slice * 0.32,
      );
    }

    if (productStage) {
      tl.to(
        productStage,
        {
          opacity: 1,
          scale: 1,
          rotateX: 0,
          ease: "none",
          duration: slice * 0.35,
        },
        s3 + slice * 0.12,
      );
    }
    if (discover) {
      tl.fromTo(
        discover,
        {
          opacity: 0,
          scale: 0.82,
          rotateY: -18,
          z: -160,
          force3D: true,
        },
        {
          opacity: 1,
          scale: 1,
          rotateY: 0,
          z: 0,
          ease: "none",
          duration: slice * 0.4,
          force3D: true,
        },
        s3 + slice * 0.18,
      );
    }
    if (progressRail) {
      tl.to(progressRail, { opacity: 1, ease: "none", duration: slice * 0.15 }, s3 + slice * 0.1);
    }

    // ========== 04 Register — zoom into course CTA → expand into form ==========
    const s4 = slice * 3;
    setMood("register", s4);
    setProgress(2, s4 + slice * 0.06);
    morphTo(discover, register, s4 + slice * 0.05, "zoomCta");

    // ========== 05 Access — form resolves into portal login from depth ==========
    const s5 = slice * 4;
    setMood("access", s5);
    setProgress(3, s5 + slice * 0.06);
    morphTo(register, access, s5 + slice * 0.05, "fromDepth");

    // ========== 06 Portal — login → dashboard with zoom/focus ==========
    const s6 = slice * 5;
    setMood("portal", s6);
    setProgress(4, s6 + slice * 0.06);
    morphTo(access, portal, s6 + slice * 0.05, "zoomPan");
    if (portal) {
      tl.to(
        portal,
        { scale: 1.04, z: 40, ease: "none", duration: slice * 0.28, force3D: true },
        s6 + slice * 0.55,
      );
    }

    // ========== 07 Materials — zoom into materials area; tiles unfold ==========
    const s7 = slice * 6;
    setMood("materials", s7);
    setProgress(5, s7 + slice * 0.06);
    morphTo(portal, materials, s7 + slice * 0.04, "unfold");
    materialTiles.forEach((tile, i) => {
      tl.fromTo(
        tile,
        {
          opacity: 0,
          y: 48,
          rotateY: 24 - i * 8,
          scale: 0.86,
          z: -60,
          force3D: true,
        },
        {
          opacity: 1,
          y: 0,
          rotateY: 0,
          scale: 1,
          z: 0,
          ease: "none",
          duration: slice * 0.32,
          force3D: true,
        },
        s7 + slice * 0.28 + i * slice * 0.06,
      );
    });

    // ========== 08 Certificate — material completes / flips into certificate ==========
    const s8 = slice * 7;
    setMood("certificate", s8);
    setProgress(6, s8 + slice * 0.06);
    if (materialTiles[1]) {
      tl.to(
        materialTiles[1],
        {
          rotateY: -85,
          scale: 1.08,
          z: 80,
          opacity: 0.3,
          ease: "none",
          duration: slice * 0.22,
          force3D: true,
        },
        s8 + slice * 0.04,
      );
    }
    morphTo(materials, certificate, s8 + slice * 0.12, "flip");

    // ========== 09 Admin — camera pulls back and orbits to admin ==========
    const s9 = slice * 8;
    setMood("admin", s9);
    if (progressRail) {
      tl.to(progressRail, { opacity: 0.45, ease: "none", duration: slice * 0.12 }, s9);
    }
    morphTo(certificate, admin, s9 + slice * 0.05, "orbit");

    // ========== 10 Finale — products recombine + destinations; no diagram ==========
    const s10 = slice * 9;
    setMood("unite", s10);
    morphTo(admin, finale, s10 + slice * 0.05, "settle");
    if (destinations) {
      tl.to(
        destinations,
        { opacity: 1, y: 0, ease: "none", duration: slice * 0.28 },
        s10 + slice * 0.35,
      );
    }
    setProgress(6, s10);
    // Ensure diagram stays gone
    if (diagram) {
      tl.set(
        diagram,
        { visibility: "hidden", display: "none", opacity: 0 },
        s10,
      );
    }

    // Captions (secondary to product)
    scenes.forEach((_, i) => {
      const start = i * slice;
      const cap = captions[i];
      if (!cap) return;
      if (i > 0) {
        tl.fromTo(
          cap,
          { opacity: 0, y: 10, filter: "blur(4px)" },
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
            y: -6,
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
      ? [
          { key: "pdf" as const, label: "PDF", src: SHOTS.materialsPdf },
          { key: "video" as const, label: "Wideo", src: SHOTS.materialsVideo },
          {
            key: "presentation" as const,
            label: "Prezentacja",
            src: SHOTS.materialsPresentation,
          },
        ]
      : [
          { key: "pdf" as const, label: "PDF", src: SHOTS.materialsPdf },
          { key: "video" as const, label: "Video", src: SHOTS.materialsVideo },
          {
            key: "presentation" as const,
            label: "Presentation",
            src: SHOTS.materialsPresentation,
          },
        ];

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
                </li>
              ))}
            </ul>
            <div className="ceea-chapter-destinations is-static" data-ceea-destinations>
              <p>{chapter.finalLinksLabel}</p>
              <div className="ceea-chapter-dest-row">
                <a href={DEST.site} target="_blank" rel="noopener noreferrer">
                  <span>ceea.org.pl</span>
                  <ExternalIcon />
                </a>
                <a href={DEST.portal} target="_blank" rel="noopener noreferrer">
                  <span>panel.ceea.org.pl</span>
                  <ExternalIcon />
                </a>
                <a href={DEST.admin} target="_blank" rel="noopener noreferrer">
                  <span>panel.ceea.org.pl/ceea-poznan-admin</span>
                  <ExternalIcon />
                </a>
              </div>
            </div>
            <Link className="ceea-chapter-cta" href={chapter.ecosystemLinkHref}>
              {chapter.ecosystemLinkLabel}
            </Link>
          </div>
        ) : (
          <div className="ceea-chapter-journey ceea-chapter-journey--keynote">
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

              {/* Scenes 1–2 only — fully removed from scene 3 onward */}
              <div className="ceea-chapter-diagram" data-ceea-diagram aria-hidden="true">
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
              </div>

              {/* Persistent keynote product stage — morphs scene to scene */}
              <div className="ceea-product-stage" data-ceea-product-stage>
                <div className="ceea-product-slide" data-ceea-slide="discover">
                  <ProductFrame
                    product="discover"
                    className="ceea-product--keynote ceea-product--cardish"
                    href={DEST.site}
                    host="ceea.org.pl"
                    src={SHOTS.courseCard}
                    label={locale === "pl" ? "Karta kursu" : "Course card"}
                  />
                </div>

                <div className="ceea-product-slide" data-ceea-slide="register">
                  <ProductFrame
                    product="register"
                    className="ceea-product--keynote"
                    href={`${DEST.site}/kursy/2027/neurologia_znieczulenie_regionalne_i_terapia_bolu/rejestracja/`}
                    host="ceea.org.pl"
                    src={SHOTS.registration}
                    label={locale === "pl" ? "Rejestracja" : "Registration"}
                  />
                </div>

                <div className="ceea-product-slide" data-ceea-slide="access">
                  <ProductFrame
                    product="access"
                    className="ceea-product--keynote"
                    href={DEST.portal}
                    host="panel.ceea.org.pl"
                    src={SHOTS.portalLogin}
                    label={locale === "pl" ? "Wejście do portalu" : "Portal entry"}
                  />
                </div>

                <div className="ceea-product-slide" data-ceea-slide="portal">
                  <ProductFrame
                    product="portal"
                    className="ceea-product--keynote"
                    href={DEST.portal}
                    host="panel.ceea.org.pl"
                    src={SHOTS.portalDashboard}
                    fallback={FALLBACK.portalDashboard}
                    label={locale === "pl" ? "Portal uczestnika" : "Participant portal"}
                  />
                </div>

                <div
                  className="ceea-product-slide ceea-product-slide--materials"
                  data-ceea-slide="materials"
                >
                  <div className="ceea-materials-grid">
                    {materialLabels.map((item) => (
                      <div key={item.key} data-ceea-material-tile>
                        <ProductFrame
                          product={`materials-${item.key}`}
                          className="ceea-product--keynote ceea-product--tile"
                          href={DEST.portal}
                          host="panel.ceea.org.pl"
                          src={item.src}
                          fallback={FALLBACK.materialsPdf}
                          label={item.label}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="ceea-product-slide" data-ceea-slide="certificate">
                  <ProductFrame
                    product="certificate"
                    className="ceea-product--keynote"
                    href={DEST.portal}
                    host="panel.ceea.org.pl"
                    src={SHOTS.certificate}
                    fallback={FALLBACK.certificate}
                    label={locale === "pl" ? "Certyfikat" : "Certificate"}
                  />
                </div>

                <div className="ceea-product-slide" data-ceea-slide="admin">
                  <ProductFrame
                    product="admin"
                    className="ceea-product--keynote"
                    href={DEST.admin}
                    host="panel.ceea.org.pl/ceea-poznan-admin"
                    src={SHOTS.admin}
                    fallback={FALLBACK.admin}
                    label={locale === "pl" ? "Panel administracji" : "Admin panel"}
                  />
                </div>

                <div
                  className="ceea-product-slide ceea-product-slide--finale"
                  data-ceea-slide="finale"
                >
                  <div className="ceea-finale-products">
                    <ProductFrame
                      product="finale-site"
                      className="ceea-product--finale"
                      href={DEST.site}
                      host="ceea.org.pl"
                      src={SHOTS.courseCard}
                      label={locale === "pl" ? "Strona" : "Site"}
                    />
                    <ProductFrame
                      product="finale-portal"
                      className="ceea-product--finale"
                      href={DEST.portal}
                      host="panel.ceea.org.pl"
                      src={SHOTS.portalLogin}
                      label={locale === "pl" ? "Portal" : "Portal"}
                    />
                    <ProductFrame
                      product="finale-admin"
                      className="ceea-product--finale"
                      href={DEST.admin}
                      host="panel.ceea.org.pl/ceea-poznan-admin"
                      src={SHOTS.admin}
                      fallback={FALLBACK.admin}
                      label={locale === "pl" ? "Admin" : "Admin"}
                    />
                  </div>
                  <div className="ceea-chapter-destinations" data-ceea-destinations>
                    <p>{chapter.finalLinksLabel}</p>
                    <div className="ceea-chapter-dest-row">
                      <a href={DEST.site} target="_blank" rel="noopener noreferrer">
                        <span className="ceea-dest-chip">
                          <span>ceea.org.pl</span>
                          <ExternalIcon />
                        </span>
                      </a>
                      <a href={DEST.portal} target="_blank" rel="noopener noreferrer">
                        <span className="ceea-dest-chip">
                          <span>panel.ceea.org.pl</span>
                          <ExternalIcon />
                        </span>
                      </a>
                      <a href={DEST.admin} target="_blank" rel="noopener noreferrer">
                        <span className="ceea-dest-chip">
                          <span>…/ceea-poznan-admin</span>
                          <ExternalIcon />
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="ceea-chapter-captions ceea-chapter-captions--keynote"
              ref={captionsRef}
            >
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
                  {scene.id === "unite" ? (
                    <Link className="ceea-chapter-cta" href={chapter.ecosystemLinkHref}>
                      {chapter.ecosystemLinkLabel}
                    </Link>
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
