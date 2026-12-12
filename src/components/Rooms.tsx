"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content, RoomScene } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { APPLE_EASE, SCRUB_WEIGHT, splitMaskedLines } from "../scroll/appleMotion";

gsap.registerPlugin(ScrollTrigger);

type Props = { content: Content };

function BugVisual({ scene }: { scene: RoomScene }) {
  const labels = scene.visualLabels ?? [];
  if (scene.kind === "identity") {
    return (
      <figure className="case-figure case-figure--bug" data-case-visual>
        <svg className="case-visual-svg" viewBox="0 0 1200 720" role="img" aria-label={scene.title}>
          <rect className="case-visual-ground" x="1" y="1" width="1198" height="718" rx="28" />
          <g className="bug-site" data-case-node transform="translate(70 100)">
            <rect width="650" height="500" rx="22" />
            <path className="bug-site-chrome" d="M0 58h650" />
            <circle cx="30" cy="29" r="5" /><circle cx="49" cy="29" r="5" /><circle cx="68" cy="29" r="5" />
            <path className="bug-site-line" d="M42 112h230M42 143h360M42 174h290" />
            <rect className="bug-site-media" x="42" y="225" width="350" height="205" rx="14" />
            <path className="bug-site-line" d="M435 235h160M435 270h125M435 350h160M435 385h105" />
            <text className="bug-site-label" x="42" y="474">{labels[0]}</text>
          </g>

          <path className="case-flow-path bug-flow-path" data-case-flow-path pathLength="1" d="M520 420C690 420 710 350 830 350" />
          <circle className="case-flow-packet bug-packet" data-case-packet r="6" cx="520" cy="420" />

          <g className="bug-marker" data-case-node transform="translate(520 420)">
            <circle r="40" /><circle r="15" />
            <path d="M0-58v18M0 40v18M-58 0h18M40 0h18" />
          </g>

          <g className="bug-report" data-case-node transform="translate(830 165)">
            <rect width="300" height="390" rx="22" />
            <text className="bug-report-kicker" x="28" y="48">{labels[2]}</text>
            <text className="bug-report-title" x="28" y="100">{labels[1]}</text>
            <path className="bug-report-line" d="M28 142h244M28 192h190M28 218h220M28 268h244" />
            <path className="bug-report-field" d="M28 310h244v46H28z" />
            <path className="bug-report-arrow" d="m200 333 38 0m-12-12 12 12-12 12" />
          </g>
        </svg>
        <figcaption>{scene.detail}</figcaption>
      </figure>
    );
  }

  return (
    <figure className="case-figure case-figure--bug-process" data-case-visual>
      <svg className="case-visual-svg" viewBox="0 0 1200 560" role="img" aria-label={scene.title}>
        <rect className="case-visual-ground" x="1" y="1" width="1198" height="558" rx="28" />
        <path className="bug-process-track" d="M170 280H1030" />
        <path className="case-flow-path bug-flow-path" data-case-flow-path pathLength="1" d="M170 280H1030" />
        <circle className="case-flow-packet bug-packet" data-case-packet r="6" cx="170" cy="280" />
        {labels.map((label, i) => {
          const x = [80, 450, 820][i];
          return (
            <g className="bug-process-step" data-case-node key={label} transform={`translate(${x} 175)`}>
              <rect width="300" height="210" rx="20" />
              <text className="bug-process-index" x="26" y="48">{String(i + 1).padStart(2, "0")}</text>
              <circle className="bug-process-dot" cx="90" cy="105" r="13" />
              <text className="bug-process-label" x="26" y="158">{label}</text>
            </g>
          );
        })}
      </svg>
      <figcaption>{scene.eyebrow}</figcaption>
    </figure>
  );
}

export function Rooms({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const room = content.rooms.items.find((item) => item.kind === "bug");
  const identity = room?.scenes.find((scene) => scene.kind === "identity");
  const process = room?.scenes.find((scene) => scene.id === "bug-report");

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
        const nodes = Array.from(scene.querySelectorAll<SVGGElement>("[data-case-node]"));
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
        if (copy.length) tl.fromTo(copy, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: canPin ? 0.24 : 0.45, stagger: 0.05 }, 0);
        headings.forEach((heading, i) => {
          const split = splitMaskedLines(heading);
          cleanups.push(() => split.revert());
          tl.fromTo(split.lines, { yPercent: 108 }, { yPercent: 0, duration: canPin ? 0.32 : 0.55, stagger: 0.05 }, 0.04 + i * 0.05);
        });
        if (visual) tl.fromTo(visual, { y: 72, scale: 0.93, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: canPin ? 0.38 : 0.6 }, canPin ? 0.18 : 0.1);
        if (paths.length) tl.fromTo(paths, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: canPin ? 0.32 : 0.55, ease: "none" }, canPin ? 0.4 : 0.3);
        if (nodes.length) tl.fromTo(nodes, { scale: 0.86, opacity: 0, transformOrigin: "50% 50%" }, { scale: 1, opacity: 1, duration: canPin ? 0.26 : 0.45, stagger: 0.05 }, canPin ? 0.46 : 0.35);

        packets.forEach((packet) => {
          const path = paths[0];
          if (!path) return;
          const length = path.getTotalLength();
          const proxy = { t: 0 };
          gsap.to(proxy, {
            t: 1,
            ease: "none",
            scrollTrigger: { trigger: scene, start: "top 88%", end: "bottom 12%", scrub: 0.8 },
            onUpdate: () => {
              const point = path.getPointAtLength(proxy.t * length);
              packet.setAttribute("cx", String(point.x));
              packet.setAttribute("cy", String(point.y));
              packet.style.opacity = String(Math.max(0, Math.min(proxy.t * 7, 1, (1 - proxy.t) * 7)));
            },
          });
        });
      });
    }, section);
    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [reduced, content.locale]);

  if (!room || !identity || !process) return null;

  return (
    <section className="scene project-case project-case--bug" id="projects-more" ref={sectionRef} aria-labelledby="bug-case-title">
      <article className="project-case-hero project-case-hero--bug" id={`project-${room.id}`} data-case-reveal>
        <div className="project-case-shell">
          <p className="project-case-eyebrow" data-case-copy>{identity.eyebrow}</p>
          <div className="project-case-intro">
            <div data-case-copy>
              <h2 id="bug-case-title">{room.product}</h2>
              <p className="project-case-headline">{identity.title}</p>
            </div>
            <p className="project-case-summary" data-case-copy>{identity.detail}</p>
          </div>
          <ul className="project-case-capabilities project-case-capabilities--hero" data-case-copy>
            {identity.capabilities?.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <BugVisual scene={identity} />
        </div>
      </article>

      <article className="project-case-scene project-case-scene--bug-process" data-case-reveal>
        <div className="project-case-shell project-case-scene-grid">
          <div className="project-case-scene-copy">
            <p className="project-case-eyebrow" data-case-copy>{process.eyebrow}</p>
            <h3 data-case-copy>{process.title}</h3>
            <p data-case-copy>{process.detail}</p>
            <ul className="project-case-capabilities" data-case-copy>
              {process.capabilities?.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <BugVisual scene={process} />
        </div>
      </article>
    </section>
  );
}
