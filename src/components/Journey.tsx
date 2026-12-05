import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { WordReveal } from "./WordReveal";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

const NODE_POSITIONS = [
  { x: 8, y: 22 },
  { x: 38, y: 8 },
  { x: 62, y: 48 },
  { x: 84, y: 18 },
];

export function Journey({ content }: Props) {
  const ref = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const nodesRef = useRef<HTMLUListElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const t = content.journey;

  useEffect(() => {
    const section = ref.current;
    const path = pathRef.current;
    const nodesRoot = nodesRef.current;
    const intro = introRef.current;
    if (!section || reduced) return;

    const nodes = nodesRoot
      ? Array.from(nodesRoot.querySelectorAll<HTMLElement>("[data-journey-node]"))
      : [];

    if (path) {
      const length = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
        opacity: 0.75,
      });
    }

    gsap.set(nodes, {
      opacity: 0,
      scale: 0.85,
      filter: "blur(12px)",
      rotateY: -18,
      transformPerspective: 800,
    });

    if (intro) {
      gsap.set(intro, { filter: "blur(8px)", opacity: 0.4, y: 24 });
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 70%",
        end: "bottom 35%",
        scrub: 0.75,
      },
    });

    if (intro) {
      tl.to(
        intro,
        {
          filter: "blur(0px)",
          opacity: 1,
          y: 0,
          ease: "none",
          duration: 0.25,
        },
        0,
      );
    }

    if (path) {
      tl.to(
        path,
        {
          strokeDashoffset: 0,
          ease: "none",
          duration: 0.85,
        },
        0.05,
      );
    }

    nodes.forEach((node, i) => {
      tl.to(
        node,
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          rotateY: 0,
          ease: "none",
          duration: 0.2,
        },
        0.12 + i * 0.16,
      );
    });

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [reduced, content.locale]);

  return (
    <section className="journey" id="journey" ref={ref}>
      <div className="journey-intro shell" ref={introRef}>
        <p className="section-kicker">{t.kicker}</p>
        {reduced ? (
          <h2>
            {t.title}
            <span>{t.subtitle}</span>
          </h2>
        ) : (
          <h2>
            <WordReveal
              as="span"
              text={t.title}
              triggerRef={ref}
              start="top 75%"
              end="top 45%"
              scrub={0.6}
              stagger={0.04}
            />
            <WordReveal
              as="span"
              className="journey-subtitle"
              text={t.subtitle}
              triggerRef={ref}
              start="top 70%"
              end="top 40%"
              scrub={0.6}
              stagger={0.04}
              delay={0.1}
            />
          </h2>
        )}
      </div>

      <div className="journey-space shell">
        <svg
          className="journey-paths"
          viewBox="0 0 100 70"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            ref={pathRef}
            d="M10 24 C 22 6, 30 10, 40 12 S 55 40, 64 48 S 78 10, 88 20"
            fill="none"
            stroke="url(#journeyGlow)"
            strokeWidth="0.35"
            strokeLinecap="round"
            style={reduced ? { opacity: 0.55 } : undefined}
          />
          <defs>
            <linearGradient id="journeyGlow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c9a87a" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#e8d6b4" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#8eb4c8" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>

        <ul className="journey-nodes" ref={nodesRef}>
          {t.beats.map((beat, i) => {
            const pos = NODE_POSITIONS[i] ?? NODE_POSITIONS[0];
            return (
              <li
                key={beat.title}
                className="journey-node"
                data-journey-node
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  ...(reduced ? { opacity: 1 } : undefined),
                }}
              >
                <span className="journey-label">{beat.label}</span>
                <strong>{beat.title}</strong>
                <p>{beat.detail}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
