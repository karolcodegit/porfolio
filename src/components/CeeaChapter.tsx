"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import {
  addMagneticPull,
  APPLE_EASE,
  SCRUB_WEIGHT,
  splitMaskedLines,
} from "../scroll/appleMotion";

gsap.registerPlugin(ScrollTrigger);

type Props = { content: Content };
type Chapter = Content["ceeaChapter"];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path d="M3 8h9M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
      <path d="M6.5 3H3.75A1.75 1.75 0 0 0 2 4.75v7.5A1.75 1.75 0 0 0 3.75 14h7.5A1.75 1.75 0 0 0 13 12.25V9.5M9 2h5v5M7 9l7-7" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function EcosystemDiagram({ chapter, stacked = false }: { chapter: Chapter; stacked?: boolean }) {
  const v = chapter.visuals;
  const suffix = stacked ? "-stacked" : "";
  const core = stacked ? { x: 300, y: 170 } : { x: 600, y: 350 };
  const nodes = stacked
    ? [
        { x: 32, y: 330, title: v.publicSite, detail: v.publicSiteDetail },
        { x: 32, y: 510, title: v.participantPortal, detail: v.participantPortalDetail },
        { x: 32, y: 690, title: v.administration, detail: v.administrationDetail },
      ]
    : [
        { x: 80, y: 80, title: v.publicSite, detail: v.publicSiteDetail },
        { x: 760, y: 80, title: v.participantPortal, detail: v.participantPortalDetail },
        { x: 420, y: 510, title: v.administration, detail: v.administrationDetail },
      ];
  const paths = stacked
    ? [
        { d: "M300 286V330", x: 300, y: 286 },
        { d: "M300 478V510", x: 300, y: 478 },
        { d: "M300 658V690", x: 300, y: 658 },
      ]
    : [
        { d: "M360 230C430 260 472 290 520 320", x: 360, y: 230 },
        { d: "M840 230C770 260 728 290 680 320", x: 840, y: 230 },
        { d: "M600 510V430", x: 600, y: 510 },
      ];

  return (
    <svg
      className={`case-visual-svg ${stacked ? "case-ecosystem-svg--stacked" : "case-ecosystem-svg--wide"}`}
      viewBox={stacked ? "0 0 600 870" : "0 0 1200 720"}
      role="img"
      aria-labelledby={`ceea-system-title${suffix} ceea-system-desc${suffix}`}
    >
      <title id={`ceea-system-title${suffix}`}>{chapter.product}</title>
      <desc id={`ceea-system-desc${suffix}`}>{chapter.summary}</desc>
      <defs>
        <pattern id={`ceea-case-grid${suffix}`} width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M48 0H0V48" fill="none" stroke="currentColor" strokeWidth="0.65" className="case-grid-line" />
        </pattern>
      </defs>
      <rect className="case-visual-ground" x="1" y="1" width={stacked ? 598 : 1198} height={stacked ? 868 : 718} rx={stacked ? 24 : 28} />
      <rect className="case-grid" x="1" y="1" width={stacked ? 598 : 1198} height={stacked ? 868 : 718} rx={stacked ? 24 : 28} fill={`url(#ceea-case-grid${suffix})`} />

      <g className="case-orbits" aria-hidden="true">
        <ellipse cx={core.x} cy={core.y} rx={stacked ? 215 : 238} ry={stacked ? 104 : 116} />
        <ellipse cx={core.x} cy={core.y} rx={stacked ? 145 : 158} ry={stacked ? 70 : 76} />
      </g>

      <g className="case-flow-lines" aria-hidden="true">
        {paths.map((path) => (
          <path key={path.d} className="case-flow-path" data-case-flow-path pathLength="1" d={path.d} />
        ))}
        {paths.map((path) => (
          <circle key={path.d} className="case-flow-packet" data-case-packet r="5" cx={path.x} cy={path.y} />
        ))}
      </g>

      <g className="case-system-core" data-case-node transform={`translate(${core.x} ${core.y})`}>
        <path className="case-core-top" d="m0-92 112 58L0 22-112-34Z" />
        <path className="case-core-left" d="M-112-34 0 22v94l-112-58Z" />
        <path className="case-core-right" d="M112-34 0 22v94l112-58Z" />
        <text className="case-core-label" x="0" y="-30" textAnchor="middle">CEEA</text>
        <text className="case-core-sub" x="0" y="73" textAnchor="middle">ONE SYSTEM</text>
      </g>

      {nodes.map((node) => (
        <g className="case-system-node" data-case-node key={node.title} transform={`translate(${node.x} ${node.y})`}>
          <rect width={stacked ? 536 : 360} height={stacked ? 148 : 150} rx="18" />
          <path className="case-node-glyph" d={stacked ? "M30 30h42M30 42h66M30 54h52" : "M28 38h42M28 51h66M28 64h52"} />
          <text className="case-node-title" x={stacked ? 30 : 28} y={stacked ? 102 : 100}>{node.title}</text>
          <text className="case-node-detail" x={stacked ? 30 : 28} y={stacked ? 132 : 126}>{node.detail}</text>
        </g>
      ))}
    </svg>
  );
}

function EcosystemVisual({ chapter }: { chapter: Chapter }) {
  return (
    <figure className="case-figure case-figure--ecosystem" data-case-visual>
      <EcosystemDiagram chapter={chapter} />
      <EcosystemDiagram chapter={chapter} stacked />
      <figcaption>{chapter.summary}</figcaption>
    </figure>
  );
}

function JourneyVisual({ steps, label }: { steps: string[]; label: string }) {
  const positions = [
    { x: 55, y: 300 },
    { x: 340, y: 145 },
    { x: 625, y: 345 },
    { x: 910, y: 190 },
  ];
  return (
    <figure className="case-figure case-figure--journey" data-case-visual>
      <svg className="case-visual-svg" viewBox="0 0 1200 620" role="img" aria-label={label}>
        <rect className="case-visual-ground" x="1" y="1" width="1198" height="618" rx="28" />
        <path className="case-journey-baseline" d="M55 390C210 390 205 235 340 235S500 435 625 435 775 280 910 280s165-80 235-80" />
        <path className="case-flow-path case-journey-path" data-case-flow-path pathLength="1" d="M55 390C210 390 205 235 340 235S500 435 625 435 775 280 910 280s165-80 235-80" />
        <circle className="case-flow-packet" data-case-packet r="6" cx="55" cy="390" />
        {positions.map((p, i) => (
          <g className="case-journey-step" data-case-node key={steps[i]} transform={`translate(${p.x} ${p.y})`}>
            <rect width="235" height="90" rx="16" />
            <text className="case-journey-index" x="22" y="33">{String(i + 1).padStart(2, "0")}</text>
            <text className="case-journey-label" x="22" y="62">{steps[i]}</text>
          </g>
        ))}
      </svg>
      <figcaption>{label}</figcaption>
    </figure>
  );
}

function ParticipantVisual({ chapter, label }: { chapter: Chapter; label: string }) {
  return (
    <figure className="case-figure case-figure--participant" data-case-visual>
      <div className="case-portal-space" role="img" aria-label={label}>
        <div className="case-portal-spine" data-case-node>
          <span>CEEA</span>
          <strong>{chapter.visuals.participantPortal}</strong>
          <i aria-hidden="true" />
        </div>
        {chapter.visuals.participantAreas.map((area, i) => (
          <div className={`case-portal-module case-portal-module--${i}`} data-case-node key={area}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            <strong>{area}</strong>
            <div aria-hidden="true"><i /><i /><i /></div>
          </div>
        ))}
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  );
}

function AdminVisual({ areas, label }: { areas: string[]; label: string }) {
  const positions = [
    { x: 65, y: 70 }, { x: 815, y: 70 },
    { x: 65, y: 260 }, { x: 815, y: 260 },
    { x: 65, y: 450 }, { x: 815, y: 450 },
  ];
  return (
    <figure className="case-figure case-figure--admin" data-case-visual>
      <svg className="case-visual-svg" viewBox="0 0 1200 680" role="img" aria-label={label}>
        <rect className="case-visual-ground" x="1" y="1" width="1198" height="678" rx="28" />
        <g aria-hidden="true">
          {positions.map((p, i) => {
            const startX = i % 2 === 0 ? p.x + 320 : p.x;
            const y = p.y + 65;
            return <path key={i} className="case-flow-path" data-case-flow-path pathLength="1" d={`M${startX} ${y}C${startX + (i % 2 === 0 ? 110 : -110)} ${y} 500 340 600 340`} />;
          })}
          <circle className="case-flow-packet" data-case-packet r="5" cx="385" cy="135" />
          <circle className="case-flow-packet" data-case-packet r="5" cx="815" cy="135" />
        </g>
        <g className="case-admin-core" data-case-node transform="translate(460 275)">
          <rect width="280" height="130" rx="20" />
          <text className="case-admin-core-title" x="28" y="55">CEEA</text>
          <text className="case-admin-core-sub" x="28" y="88">OPERATIONS</text>
        </g>
        {positions.map((p, i) => (
          <g className="case-admin-node" data-case-node key={areas[i]} transform={`translate(${p.x} ${p.y})`}>
            <rect width="320" height="130" rx="18" />
            <circle cx="30" cy="34" r="5" />
            <text className="case-admin-node-index" x="48" y="39">{String(i + 1).padStart(2, "0")}</text>
            <text className="case-admin-node-title" x="28" y="88">{areas[i]}</text>
          </g>
        ))}
      </svg>
      <figcaption>{label}</figcaption>
    </figure>
  );
}

export function CeeaChapter({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const chapter = content.ceeaChapter;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduced) return;

    const cleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      const scenes = Array.from(section.querySelectorAll<HTMLElement>("[data-case-reveal]"));
      scenes.forEach((scene) => {
        const copy = Array.from(scene.querySelectorAll<HTMLElement>("[data-case-copy]"));
        const headings = copy.flatMap((el) => Array.from(el.querySelectorAll<HTMLElement>("h2, h3")));
        const visual = scene.querySelector<HTMLElement>("[data-case-visual]");
        const nodes = Array.from(scene.querySelectorAll<SVGGElement | HTMLElement>("[data-case-node]"));
        const paths = Array.from(scene.querySelectorAll<SVGPathElement>("[data-case-flow-path]"));
        const packets = Array.from(scene.querySelectorAll<SVGCircleElement>("[data-case-packet]"));

        const isScene = scene.classList.contains("project-case-scene");
        const desktop = window.matchMedia("(min-width: 801px) and (min-height: 720px)").matches;
        // Pin only scenes that fit entirely within one viewport — taller ones scrub in place
        const canPin = isScene && desktop && scene.offsetHeight <= window.innerHeight;
        const capabilityItems = Array.from(scene.querySelectorAll<HTMLElement>(".project-case-capabilities li"));

        const tl = gsap.timeline({
          defaults: { ease: APPLE_EASE },
          scrollTrigger: canPin
            ? {
                trigger: scene,
                start: "top top",
                end: "+=160%",
                pin: true,
                scrub: 0.8,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              }
            : {
                trigger: scene,
                start: "top 84%",
                end: "top 24%",
                scrub: SCRUB_WEIGHT,
              },
        });

        if (capabilityItems.length) {
          tl.fromTo(capabilityItems, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.18, stagger: 0.06 }, canPin ? 0.68 : 0.45);
        }
        if (copy.length) {
          tl.fromTo(copy, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: canPin ? 0.24 : 0.45, stagger: 0.05 }, 0);
        }
        headings.forEach((heading, i) => {
          const split = splitMaskedLines(heading);
          cleanups.push(() => split.revert());
          tl.fromTo(split.lines, { yPercent: 108 }, { yPercent: 0, duration: canPin ? 0.32 : 0.55, stagger: 0.05 }, 0.04 + i * 0.05);
        });
        if (visual) {
          tl.fromTo(visual, { y: 72, scale: 0.93, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: canPin ? 0.38 : 0.6 }, canPin ? 0.18 : 0.1);
        }
        if (paths.length) {
          tl.fromTo(paths, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: canPin ? 0.32 : 0.55, stagger: 0.05, ease: "none" }, canPin ? 0.4 : 0.3);
        }
        const svgNodes = nodes.filter((node): node is SVGGElement => node instanceof SVGGElement);
        const htmlNodes = nodes.filter((node): node is HTMLElement => node instanceof HTMLElement);
        if (svgNodes.length) {
          tl.fromTo(svgNodes, { scale: 0.86, opacity: 0, transformOrigin: "50% 50%" }, { scale: 1, opacity: 1, duration: canPin ? 0.26 : 0.45, stagger: 0.05 }, canPin ? 0.46 : 0.35);
        }
        if (htmlNodes.length) {
          tl.fromTo(htmlNodes, { y: 28, scale: 0.94, opacity: 0, transformOrigin: "50% 50%" }, { y: 0, scale: 1, opacity: 1, duration: canPin ? 0.26 : 0.45, stagger: 0.05 }, canPin ? 0.46 : 0.35);
        }

        packets.forEach((packet, i) => {
          const path = paths[i % paths.length];
          if (!path) return;
          const length = path.getTotalLength();
          const proxy = { t: 0 };
          gsap.to(proxy, {
            t: 1,
            ease: "none",
            scrollTrigger: {
              trigger: scene,
              start: "top 88%",
              end: "bottom 12%",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
            onUpdate: () => {
              const point = path.getPointAtLength(proxy.t * length);
              packet.setAttribute("cx", String(point.x));
              packet.setAttribute("cy", String(point.y));
              packet.style.opacity = String(Math.max(0, Math.min(proxy.t * 7, 1, (1 - proxy.t) * 7)));
            },
          });
        });

        if (visual && window.matchMedia("(min-width: 801px)").matches && !(isScene && desktop)) {
          gsap.fromTo(visual, { yPercent: 2.5 }, {
            yPercent: -2.5,
            ease: "none",
            scrollTrigger: { trigger: scene, start: "top bottom", end: "bottom top", scrub: SCRUB_WEIGHT },
          });
        }
      });

      const primaryLink = section.querySelector<HTMLElement>(".project-case-link--primary");
      if (primaryLink) cleanups.push(addMagneticPull(primaryLink, 0.16));
    }, section);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [reduced, content.locale]);

  return (
    <section className="scene project-case project-case--ceea" id={content.anchors.projects} ref={sectionRef} aria-labelledby="ceea-case-title">
      <article className="project-case-hero" id="project-ceea" data-case-reveal>
        <div className="project-case-shell">
          <p className="project-case-eyebrow" data-case-copy>{chapter.eyebrow}</p>
          <div className="project-case-intro">
            <div data-case-copy>
              <h2 id="ceea-case-title">{chapter.product}</h2>
              <p className="project-case-headline">{chapter.headline}</p>
            </div>
            <p className="project-case-summary" data-case-copy>{chapter.summary}</p>
          </div>

          <dl className="project-case-meta" data-case-copy>
            <div><dt>{chapter.statusLabel}</dt><dd>{chapter.status}</dd></div>
            <div><dt>{chapter.audienceLabel}</dt><dd>{chapter.audience}</dd></div>
            <div><dt>{chapter.roleLabel}</dt><dd>{chapter.role}</dd></div>
          </dl>

          <EcosystemVisual chapter={chapter} />

          <div className="project-case-actions" data-case-copy>
            <a className="project-case-link project-case-link--primary" href={chapter.publicLinkHref} target="_blank" rel="noopener noreferrer">
              {chapter.publicLinkLabel}<ExternalIcon />
            </a>
            <Link className="project-case-link" href={chapter.ecosystemLinkHref}>
              {chapter.ecosystemLinkLabel}<ArrowIcon />
            </Link>
          </div>
        </div>
      </article>

      {chapter.scenes.map((scene) => (
        <article className={`project-case-scene project-case-scene--${scene.id}`} data-case-reveal key={scene.id}>
          <div className="project-case-shell project-case-scene-grid">
            <div className="project-case-scene-copy">
              <p className="project-case-eyebrow" data-case-copy>{scene.label}</p>
              <h3 data-case-copy>{scene.headline}</h3>
              <p data-case-copy>{scene.detail}</p>
              <ul className="project-case-capabilities" data-case-copy>
                {scene.capabilities.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>

            {scene.id === "journey" ? <JourneyVisual steps={chapter.visuals.journeySteps} label={scene.label} /> : null}
            {scene.id === "participant" ? <ParticipantVisual chapter={chapter} label={scene.label} /> : null}
            {scene.id === "admin" ? <AdminVisual areas={chapter.visuals.adminAreas} label={scene.label} /> : null}
          </div>
        </article>
      ))}

      <div className="project-case-shell project-case-next" aria-hidden="true">
        <span>{content.locale === "pl" ? "Następny projekt" : "Next project"}</span>
        <strong>Bug Reporter</strong>
      </div>
    </section>
  );
}
