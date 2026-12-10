"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef, type SyntheticEvent } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/** 10 beats × ~200vh */
export const CEEA_SCROLL_VH = 2000;
export const CEEA_SCRUB = 1.25;

const DEST = {
  site: "https://ceea.org.pl",
  portal: "https://panel.ceea.org.pl",
  admin: "https://panel.ceea.org.pl/ceea-poznan-admin",
} as const;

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

type LayoutId =
  | "diagram-left"
  | "diagram-right"
  | "media-left"
  | "media-right"
  | "media-center"
  | "media-wide"
  | "materials-grid"
  | "finale-center";

const SCENE_LAYOUT: Record<string, LayoutId> = {
  ecosystem: "diagram-left",
  flow: "diagram-right",
  discover: "media-left",
  register: "media-right",
  access: "media-center",
  portal: "media-wide",
  materials: "materials-grid",
  certificate: "media-left",
  admin: "media-wide",
  unite: "finale-center",
};

type Props = { content: Content };

function ExternalIcon() {
  return (
    <svg
      className="ceea-chapter-ext-icon"
      viewBox="0 0 16 16"
      width="13"
      height="13"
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
  crop?: string;
  label?: string;
};

function ProductFrame({
  href,
  host,
  src,
  fallback,
  product,
  className = "",
  crop = "",
  label,
}: ProductFrameProps) {
  const onError = useShotFallback(fallback ?? src);
  return (
    <a
      className={`ceea-product ${className} ${crop}`.trim()}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-ceea-product={product}
      aria-label={`${host}${label ? ` — ${label}` : ""}`}
    >
      <span className="ceea-product-chrome">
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
 * Homepage CEEA chapter — premium scroll case study.
 * Diagram (S1–2) then participant product journey with varied layouts.
 */
export function CeeaChapter({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const journeyRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const captionsRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const chapter = content.ceeaChapter;
  const scenes = chapter.scenes;
  const nodes = chapter.nodes;
  const locale = content.locale;

  useEffect(() => {
    const pin = pinRef.current;
    const journey = journeyRef.current;
    const stage = stageRef.current;
    const captionsRoot = captionsRef.current;
    if (!pin || !journey || !stage || !captionsRoot || reduced) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(
        {
          isDesktop: "(min-width: 801px)",
          isMobile: "(max-width: 800px)",
        },
        (context) => {
          const { isMobile } = context.conditions as {
            isDesktop: boolean;
            isMobile: boolean;
          };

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
          const productStage = stage.querySelector<HTMLElement>(
            "[data-ceea-product-stage]",
          );
          const discover = stage.querySelector<HTMLElement>(
            '[data-ceea-slide="discover"]',
          );
          const register = stage.querySelector<HTMLElement>(
            '[data-ceea-slide="register"]',
          );
          const access = stage.querySelector<HTMLElement>(
            '[data-ceea-slide="access"]',
          );
          const portal = stage.querySelector<HTMLElement>(
            '[data-ceea-slide="portal"]',
          );
          const materials = stage.querySelector<HTMLElement>(
            '[data-ceea-slide="materials"]',
          );
          const materialTiles = Array.from(
            stage.querySelectorAll<HTMLElement>("[data-ceea-material-tile]"),
          );
          const certificate = stage.querySelector<HTMLElement>(
            '[data-ceea-slide="certificate"]',
          );
          const admin = stage.querySelector<HTMLElement>(
            '[data-ceea-slide="admin"]',
          );
          const finale = stage.querySelector<HTMLElement>(
            '[data-ceea-slide="finale"]',
          );
          const destinations = stage.querySelector<HTMLElement>(
            "[data-ceea-destinations]",
          );
          const progressSteps = Array.from(
            stage.querySelectorAll<HTMLElement>("[data-ceea-progress-step]"),
          );
          const progressRail = stage.querySelector<HTMLElement>(
            "[data-ceea-progress]",
          );
          const progressCurrent = stage.querySelector<HTMLElement>(
            "[data-ceea-progress-current]",
          );
          const atmosphere = stage.querySelector<HTMLElement>(
            "[data-ceea-atmosphere]",
          );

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

          const totalVh = isMobile
            ? Math.round(CEEA_SCROLL_VH * 0.85)
            : CEEA_SCROLL_VH;
          const scrollDistancePx = () =>
            Math.round((window.innerHeight || 800) * (totalVh / 100));

          const sceneCount = scenes.length;
          const slice = 1 / sceneCount;
          const REVEAL = 0.14;
          const READ = 0.78;

          const setLayout = (layout: LayoutId) => {
            journey.setAttribute("data-layout", layout);
          };

          const setMood = (mood: string) => {
            atmosphere?.setAttribute("data-mood", mood);
          };

          // Initial state
          setLayout("diagram-left");
          setMood("map");
          gsap.set(captions, { opacity: 0, y: 28 });
          gsap.set(captions[0], { opacity: 1, y: 0 });
          gsap.set(nodeEls, {
            opacity: 0,
            scale: 0.65,
            transformOrigin: "50% 50%",
          });
          gsap.set(edgeEls, { opacity: 0, strokeDashoffset: 140 });
          gsap.set(packetEls, { opacity: 0 });
          if (hub) {
            gsap.set(hub, {
              opacity: 0.25,
              scale: 0.85,
              transformOrigin: "50% 50%",
            });
          }
          if (diagram) {
            gsap.set(diagram, {
              opacity: 1,
              scale: 1,
              xPercent: 0,
              visibility: "visible",
              display: "grid",
            });
          }
          if (productStage) {
            gsap.set(productStage, { opacity: 0, scale: 0.94, y: 24 });
          }
          gsap.set(slides, {
            opacity: 0,
            scale: 0.96,
            y: 20,
            xPercent: 0,
            clipPath: "inset(8% 8% 8% 8%)",
          });
          gsap.set(materialTiles, { opacity: 0, y: 28, scale: 0.96 });
          if (destinations) gsap.set(destinations, { opacity: 0, y: 16 });
          gsap.set(progressSteps, { opacity: 0.55 });
          if (progressRail) gsap.set(progressRail, { opacity: 0 });

          edgeEls.forEach((edge) => {
            const len = edge.getTotalLength?.() ?? 140;
            edge.setAttribute("stroke-dasharray", String(len));
            edge.setAttribute("stroke-dashoffset", String(len));
            gsap.set(edge, { strokeDashoffset: len });
          });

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

          const setProgress = (activeCount: number, at: number, label?: string) => {
            progressSteps.forEach((step, i) => {
              const isActive = i === activeCount - 1;
              const isDone = i < activeCount - 1;
              tl.to(
                step,
                {
                  opacity: isActive ? 1 : isDone ? 0.82 : 0.55,
                  duration: slice * 0.1,
                  ease: "none",
                },
                at,
              );
            });
            tl.call(
              () => {
                progressSteps.forEach((step, i) => {
                  const isActive = i === activeCount - 1;
                  const isDone = i < activeCount - 1;
                  if (isActive) step.setAttribute("data-active", "true");
                  else step.removeAttribute("data-active");
                  if (isDone) step.setAttribute("data-done", "true");
                  else step.removeAttribute("data-done");
                });
                if (progressCurrent && label) {
                  progressCurrent.textContent = label;
                }
              },
              undefined,
              at,
            );
          };

          const revealCaption = (i: number, start: number) => {
            const cap = captions[i];
            if (!cap) return;
            const step = cap.querySelector<HTMLElement>(".ceea-chapter-step");
            const headline = cap.querySelector<HTMLElement>(
              ".ceea-chapter-headline",
            );
            const body = cap.querySelector<HTMLElement>(".ceea-chapter-body");
            const cta = cap.querySelector<HTMLElement>(".ceea-chapter-cta");
            const parts = [step, headline, body, cta].filter(
              Boolean,
            ) as HTMLElement[];
            const enterY = isMobile ? 24 : 34;

            if (i > 0) {
              const prev = captions[i - 1];
              if (prev) {
                tl.to(
                  prev,
                  {
                    opacity: 0,
                    duration: slice * (1 - READ) * 0.7,
                    ease: "none",
                  },
                  start - slice * (1 - READ) * 0.15,
                );
              }
              gsap.set(cap, { opacity: 0, y: 0 });
              gsap.set(parts, { opacity: 0, y: enterY });
              tl.to(
                cap,
                { opacity: 1, duration: slice * 0.04, ease: "none" },
                start,
              );
              parts.forEach((el, pi) => {
                tl.to(
                  el,
                  {
                    opacity: 1,
                    y: 0,
                    duration: slice * REVEAL,
                    ease: "none",
                  },
                  start + pi * slice * 0.028,
                );
              });
            }
            tl.to(
              cap,
              { opacity: 1, duration: slice * (READ - REVEAL), ease: "none" },
              start + slice * REVEAL,
            );
            if (i < scenes.length - 1) {
              tl.to(
                parts.length ? parts : cap,
                {
                  opacity: 0,
                  y: -10,
                  duration: slice * (1 - READ) * 0.75,
                  ease: "none",
                  stagger: 0.008,
                },
                start + slice * READ,
              );
              tl.to(
                cap,
                {
                  opacity: 0,
                  duration: slice * (1 - READ) * 0.55,
                  ease: "none",
                },
                start + slice * (READ + (1 - READ) * 0.35),
              );
            }
          };

          const morph = (
            outgoing: HTMLElement | null,
            incoming: HTMLElement | null,
            at: number,
            kind: "zoom" | "slide" | "pan" | "unfold" | "settle",
          ) => {
            const dur = slice * 0.4;
            const hold = at + dur * 0.12;
            if (outgoing) {
              const out: gsap.TweenVars = {
                opacity: 0,
                duration: dur,
                ease: "none",
              };
              if (kind === "zoom") {
                Object.assign(out, {
                  scale: 1.12,
                  clipPath: "inset(18% 14% 22% 14%)",
                });
              } else if (kind === "slide") {
                Object.assign(out, { xPercent: -10, scale: 0.96 });
              } else if (kind === "pan") {
                Object.assign(out, { scale: 1.1, xPercent: -6, y: -8 });
              } else if (kind === "unfold") {
                Object.assign(out, { scale: 0.92, y: -12 });
              } else {
                Object.assign(out, { scale: 0.96, y: -10 });
              }
              tl.to(outgoing, out, at);
            }
            if (incoming) {
              const from: gsap.TweenVars = { opacity: 0 };
              if (kind === "zoom") {
                Object.assign(from, {
                  scale: 0.9,
                  clipPath: "inset(28% 24% 28% 24%)",
                });
              } else if (kind === "slide") {
                Object.assign(from, { xPercent: 10, scale: 0.96 });
              } else if (kind === "pan") {
                Object.assign(from, { scale: 1.06, xPercent: 5, y: 8 });
              } else if (kind === "unfold") {
                Object.assign(from, { scale: 0.94, y: 16 });
              } else {
                Object.assign(from, { scale: 0.96, y: 14 });
              }
              tl.fromTo(
                incoming,
                from,
                {
                  opacity: 1,
                  scale: 1,
                  xPercent: 0,
                  y: 0,
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: dur,
                  ease: "none",
                },
                hold,
              );
            }
          };

          // ========== S1 Ecosystem — large diagram left ==========
          tl.call(() => {
            setLayout("diagram-left");
            setMood("map");
          }, undefined, 0);
          if (hub) {
            tl.to(
              hub,
              { opacity: 1, scale: 1, duration: slice * 0.22, ease: "none" },
              0,
            );
          }
          tl.to(
            edgeEls,
            {
              opacity: 0.7,
              strokeDashoffset: 0,
              duration: slice * 0.4,
              stagger: 0.012,
              ease: "none",
            },
            slice * 0.04,
          );
          tl.to(
            nodeEls,
            {
              opacity: 1,
              scale: 1,
              duration: slice * 0.32,
              stagger: 0.018,
              ease: "none",
            },
            slice * 0.08,
          );
          revealCaption(0, 0);

          // ========== S2 Flow — diagram right/center + packets ==========
          const s2 = slice;
          tl.call(() => {
            setLayout("diagram-right");
            setMood("flow");
          }, undefined, s2);
          if (diagram) {
            tl.to(
              diagram,
              {
                scale: isMobile ? 1.02 : 1.08,
                xPercent: isMobile ? 0 : 4,
                duration: slice * 0.35,
                ease: "none",
              },
              s2,
            );
          }
          tl.to(
            edgeEls,
            { opacity: 0.95, duration: slice * 0.2, ease: "none" },
            s2,
          );
          packetEls.forEach((packet, i) => {
            const edge = edgeEls[i % edgeEls.length];
            if (!edge) return;
            const len = edge.getTotalLength?.() ?? 200;
            const proxy = { t: 0 };
            tl.to(
              packet,
              { opacity: 1, duration: slice * 0.08, ease: "none" },
              s2 + slice * 0.12 + i * 0.018,
            );
            tl.to(
              proxy,
              {
                t: 1,
                duration: slice * 0.65,
                ease: "none",
                onUpdate: () => {
                  const p = edge.getPointAtLength(proxy.t * len);
                  packet.setAttribute("cx", String(p.x));
                  packet.setAttribute("cy", String(p.y));
                },
              },
              s2 + slice * 0.14 + i * 0.018,
            );
            tl.to(
              packet,
              { opacity: 0, duration: slice * 0.1, ease: "none" },
              s2 + slice * 0.82,
            );
          });
          if (progressRail) {
            tl.to(
              progressRail,
              { opacity: 1, duration: slice * 0.2, ease: "none" },
              s2 + slice * 0.7,
            );
          }
          revealCaption(1, s2);

          // ========== S3 Discover — diagram → product narrative handoff ==========
          const s3 = slice * 2;
          tl.call(() => {
            setLayout("media-left");
            setMood("discover");
          }, undefined, s3);
          setProgress(1, s3 + slice * 0.05, chapter.journeySteps[0]);
          tl.to(packetEls, { opacity: 0, duration: slice * 0.08 }, s3);
          if (diagram) {
            tl.to(
              diagram,
              {
                opacity: 0,
                scale: 0.88,
                xPercent: -6,
                duration: slice * 0.35,
                ease: "none",
              },
              s3,
            );
            tl.set(
              diagram,
              { visibility: "hidden", display: "none", pointerEvents: "none" },
              s3 + slice * 0.38,
            );
          }
          if (productStage) {
            tl.to(
              productStage,
              {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: slice * 0.38,
                ease: "none",
              },
              s3 + slice * 0.12,
            );
          }
          if (discover) {
            tl.fromTo(
              discover,
              {
                opacity: 0,
                scale: 0.94,
                y: 24,
                clipPath: "inset(12% 10% 12% 10%)",
              },
              {
                opacity: 1,
                scale: 1,
                y: 0,
                clipPath: "inset(0% 0% 0% 0%)",
                duration: slice * 0.4,
                ease: "none",
              },
              s3 + slice * 0.16,
            );
          }
          revealCaption(2, s3);

          // ========== S4 Register — reversed split ==========
          const s4 = slice * 3;
          tl.call(() => {
            setLayout("media-right");
            setMood("register");
          }, undefined, s4);
          setProgress(2, s4 + slice * 0.05, chapter.journeySteps[1]);
          morph(discover, register, s4 + slice * 0.04, "zoom");
          revealCaption(3, s4);

          // ========== S5 Access — centered login ==========
          const s5 = slice * 4;
          tl.call(() => {
            setLayout("media-center");
            setMood("access");
          }, undefined, s5);
          setProgress(3, s5 + slice * 0.05, chapter.journeySteps[2]);
          morph(register, access, s5 + slice * 0.04, "slide");
          revealCaption(4, s5);

          // ========== S6 Portal — wide dashboard ==========
          const s6 = slice * 5;
          tl.call(() => {
            setLayout("media-wide");
            setMood("portal");
          }, undefined, s6);
          setProgress(4, s6 + slice * 0.05, chapter.journeySteps[3]);
          morph(access, portal, s6 + slice * 0.04, "pan");
          revealCaption(5, s6);

          // ========== S7 Materials — editorial grid ==========
          const s7 = slice * 6;
          tl.call(() => {
            setLayout("materials-grid");
            setMood("materials");
          }, undefined, s7);
          setProgress(5, s7 + slice * 0.05, chapter.journeySteps[4]);
          morph(portal, materials, s7 + slice * 0.04, "unfold");
          materialTiles.forEach((tile, i) => {
            tl.fromTo(
              tile,
              { opacity: 0, y: 24 + i * 8, scale: 0.96 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: slice * 0.28,
                ease: "none",
              },
              s7 + slice * 0.22 + i * slice * 0.05,
            );
          });
          revealCaption(6, s7);

          // ========== S8 Certificate ==========
          const s8 = slice * 7;
          tl.call(() => {
            setLayout("media-left");
            setMood("certificate");
          }, undefined, s8);
          setProgress(6, s8 + slice * 0.05, chapter.journeySteps[5]);
          morph(materials, certificate, s8 + slice * 0.06, "zoom");
          revealCaption(7, s8);

          // ========== S9 Admin — wide alternate ==========
          const s9 = slice * 8;
          tl.call(() => {
            setLayout("media-wide");
            setMood("admin");
          }, undefined, s9);
          morph(certificate, admin, s9 + slice * 0.05, "slide");
          revealCaption(8, s9);

          // ========== S10 Finale ==========
          const s10 = slice * 9;
          tl.call(() => {
            setLayout("finale-center");
            setMood("unite");
          }, undefined, s10);
          morph(admin, finale, s10 + slice * 0.05, "settle");
          if (destinations) {
            tl.to(
              destinations,
              { opacity: 1, y: 0, duration: slice * 0.28, ease: "none" },
              s10 + slice * 0.32,
            );
          }
          if (diagram) {
            tl.set(
              diagram,
              { visibility: "hidden", display: "none", opacity: 0 },
              s10,
            );
          }
          revealCaption(9, s10);

          // Ensure first caption parts visible at start
          const firstParts = captions[0]
            ? ([
                captions[0].querySelector(".ceea-chapter-step"),
                captions[0].querySelector(".ceea-chapter-headline"),
                captions[0].querySelector(".ceea-chapter-body"),
              ].filter(Boolean) as HTMLElement[])
            : [];
          gsap.set(firstParts, { opacity: 1, y: 0 });
        },
      );
    }, pin);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      mm.revert();
      ctx.revert();
      // Clear inline styles that can stick after kill
      journey.removeAttribute("data-layout");
    };
  }, [reduced, scenes, locale, chapter.journeySteps]);

  const nodeList: { id: NodeId; cx: number; cy: number }[] = [
    { id: "access", cx: 50, cy: 14 },
    { id: "courses", cx: 18, cy: 34 },
    { id: "participants", cx: 82, cy: 34 },
    { id: "materials", cx: 18, cy: 58 },
    { id: "certificates", cx: 82, cy: 58 },
    { id: "administration", cx: 50, cy: 80 },
  ];

  const edges: [number, number, number, number, string?][] = [
    [50, 14, 18, 34],
    [50, 14, 82, 34],
    [18, 34, 18, 58],
    [82, 34, 82, 58],
    [18, 34, 82, 34],
    [18, 58, 82, 58],
    [18, 58, 50, 80],
    [82, 58, 50, 80],
    [50, 14, 50, 80, "spine"],
  ];

  const materialLabels =
    locale === "pl"
      ? [
          { key: "pdf", label: "PDF", src: SHOTS.materialsPdf },
          { key: "video", label: "Wideo", src: SHOTS.materialsVideo },
          {
            key: "presentation",
            label: "Prezentacja",
            src: SHOTS.materialsPresentation,
          },
        ]
      : [
          { key: "pdf", label: "PDF", src: SHOTS.materialsPdf },
          { key: "video", label: "Video", src: SHOTS.materialsVideo },
          {
            key: "presentation",
            label: "Presentation",
            src: SHOTS.materialsPresentation,
          },
        ];

  const renderCaptionCtas = (scene: (typeof scenes)[number]) => {
    if (!scene.ctaHref || !scene.ctaLabel) return null;
    if (scene.ctaExternal) {
      return (
        <a
          className="ceea-chapter-cta"
          href={scene.ctaHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{scene.ctaLabel}</span>
          <ExternalIcon />
        </a>
      );
    }
    return (
      <Link className="ceea-chapter-cta" href={scene.ctaHref}>
        {scene.ctaLabel}
      </Link>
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
                  {renderCaptionCtas(scene)}
                </li>
              ))}
            </ul>
            <div className="ceea-chapter-destinations is-static">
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
          <div
            className="ceea-chapter-journey ceea-chapter-journey--premium"
            ref={journeyRef}
            data-layout="diagram-left"
          >
            <div className="ceea-chapter-stage" ref={stageRef}>
              <div
                className="ceea-chapter-atmosphere"
                data-ceea-atmosphere
                data-mood="map"
                aria-hidden="true"
              />

              <div className="ceea-chapter-progress" data-ceea-progress>
                <p className="ceea-chapter-progress-mobile" data-ceea-progress-current>
                  {chapter.journeySteps[0]}
                </p>
                <ol className="ceea-chapter-progress-list" aria-hidden="true">
                  {chapter.journeySteps.map((step, i) => (
                    <li key={step} data-ceea-progress-step>
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      <em>{step}</em>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="ceea-chapter-diagram" data-ceea-diagram aria-hidden="true">
                <svg
                  className="ceea-chapter-svg"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <defs>
                    <radialGradient id="ceea-hub-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="rgb(212 165 116 / 0.32)" />
                      <stop offset="100%" stopColor="rgb(212 165 116 / 0)" />
                    </radialGradient>
                  </defs>
                  <circle
                    className="ceea-chapter-hub"
                    data-ceea-hub
                    cx="50"
                    cy="52"
                    r="30"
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
                    />
                  ))}
                  {edges.slice(0, 6).map((_, i) => (
                    <circle
                      key={`p-${i}`}
                      className="ceea-chapter-packet"
                      data-ceea-packet
                      r="1.15"
                      cx="50"
                      cy="50"
                    />
                  ))}
                  {nodeList.map((n) => (
                    <g key={n.id} transform={`translate(${n.cx} ${n.cy})`}>
                      <g className="ceea-chapter-node" data-ceea-node={n.id}>
                        <circle className="ceea-chapter-node-core" r="5.4" cx="0" cy="0" />
                        <circle className="ceea-chapter-node-ring" r="7.4" cx="0" cy="0" />
                        <text
                          className="ceea-chapter-node-label"
                          x="0"
                          y="12.8"
                          textAnchor="middle"
                        >
                          {nodes[n.id]}
                        </text>
                      </g>
                    </g>
                  ))}
                </svg>
              </div>

              <div className="ceea-product-stage" data-ceea-product-stage>
                <div className="ceea-product-slide" data-ceea-slide="discover">
                  <ProductFrame
                    product="discover"
                    className="ceea-product--hero"
                    crop="ceea-crop--course"
                    href={DEST.site}
                    host="ceea.org.pl"
                    src={SHOTS.courseCard}
                    label={locale === "pl" ? "Karta kursu" : "Course card"}
                  />
                </div>

                <div className="ceea-product-slide" data-ceea-slide="register">
                  <ProductFrame
                    product="register"
                    className="ceea-product--hero"
                    crop="ceea-crop--form"
                    href={`${DEST.site}/kursy/2027/neurologia_znieczulenie_regionalne_i_terapia_bolu/rejestracja/`}
                    host="ceea.org.pl"
                    src={SHOTS.registration}
                    label={locale === "pl" ? "Rejestracja" : "Registration"}
                  />
                </div>

                <div className="ceea-product-slide" data-ceea-slide="access">
                  <ProductFrame
                    product="access"
                    className="ceea-product--hero"
                    crop="ceea-crop--login"
                    href={DEST.portal}
                    host="panel.ceea.org.pl"
                    src={SHOTS.portalLogin}
                    label={locale === "pl" ? "Logowanie" : "Sign in"}
                  />
                </div>

                <div className="ceea-product-slide" data-ceea-slide="portal">
                  <ProductFrame
                    product="portal"
                    className="ceea-product--hero"
                    crop="ceea-crop--portal"
                    href={DEST.portal}
                    host="panel.ceea.org.pl"
                    src={SHOTS.portalDashboard}
                    fallback={FALLBACK.portalDashboard}
                    label={locale === "pl" ? "Portal" : "Portal"}
                  />
                </div>

                <div className="ceea-product-slide" data-ceea-slide="materials">
                  <div className="ceea-materials-editorial">
                    {materialLabels.map((item, index) => (
                      <div
                        key={item.key}
                        className={`ceea-material-tile ceea-material-tile--${index}`}
                        data-ceea-material-tile
                      >
                        <ProductFrame
                          product={`materials-${item.key}`}
                          className="ceea-product--tile"
                          crop="ceea-crop--material"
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
                    className="ceea-product--hero"
                    crop="ceea-crop--certificate"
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
                    className="ceea-product--hero"
                    crop="ceea-crop--admin"
                    href={DEST.admin}
                    host="panel.ceea.org.pl/ceea-poznan-admin"
                    src={SHOTS.admin}
                    fallback={FALLBACK.admin}
                    label={locale === "pl" ? "Administracja" : "Administration"}
                  />
                </div>

                <div className="ceea-product-slide" data-ceea-slide="finale">
                  <div className="ceea-finale-stack">
                    <ProductFrame
                      product="finale-site"
                      className="ceea-product--finale"
                      href={DEST.site}
                      host="ceea.org.pl"
                      src={SHOTS.courseCard}
                    />
                    <ProductFrame
                      product="finale-portal"
                      className="ceea-product--finale"
                      href={DEST.portal}
                      host="panel.ceea.org.pl"
                      src={SHOTS.portalLogin}
                    />
                    <ProductFrame
                      product="finale-admin"
                      className="ceea-product--finale"
                      href={DEST.admin}
                      host="panel.ceea.org.pl/ceea-poznan-admin"
                      src={SHOTS.admin}
                      fallback={FALLBACK.admin}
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

            <div className="ceea-chapter-captions" ref={captionsRef}>
              {scenes.map((scene) => (
                <div
                  key={scene.id}
                  className="ceea-chapter-caption"
                  data-ceea-caption={scene.id}
                  data-scene-layout={SCENE_LAYOUT[scene.id] ?? "media-left"}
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
                  ) : (
                    renderCaptionCtas(scene)
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
