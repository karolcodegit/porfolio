import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";
import type { Content, JourneyBeat } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";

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
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.35"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const t = content.journey;

  return (
    <section className="journey" id="journey" ref={ref}>
      <div className="journey-intro shell">
        <p className="section-kicker">{t.kicker}</p>
        <h2>
          {t.title}
          <span>{t.subtitle}</span>
        </h2>
      </div>

      <div className="journey-space shell">
        <svg
          className="journey-paths"
          viewBox="0 0 100 70"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <motion.path
            d="M10 24 C 22 6, 30 10, 40 12 S 55 40, 64 48 S 78 10, 88 20"
            fill="none"
            stroke="url(#journeyGlow)"
            strokeWidth="0.35"
            strokeLinecap="round"
            style={{
              pathLength: reduced ? undefined : pathLength,
              opacity: reduced ? 0.55 : 0.7,
            }}
            initial={reduced ? { pathLength: 1 } : undefined}
            animate={reduced ? { pathLength: 1 } : undefined}
          />
          <defs>
            <linearGradient id="journeyGlow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c9a87a" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#e8d6b4" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#8eb4c8" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>

        <ul className="journey-nodes">
          {t.beats.map((beat, i) => (
            <JourneyNode
              key={beat.title}
              beat={beat}
              index={i}
              progress={scrollYProgress}
              reduced={reduced}
              position={NODE_POSITIONS[i] ?? NODE_POSITIONS[0]}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

function JourneyNode({
  beat,
  index,
  progress,
  reduced,
  position,
}: {
  beat: JourneyBeat;
  index: number;
  progress: MotionValue<number>;
  reduced: boolean;
  position: { x: number; y: number };
}) {
  const appear = useTransform(
    progress,
    [index * 0.18, index * 0.18 + 0.22],
    [0, 1],
  );
  const y = useTransform(appear, [0, 1], [28, 0]);

  return (
    <motion.li
      className="journey-node"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        ...(reduced ? { opacity: 1 } : { opacity: appear, y }),
      }}
    >
      <span className="journey-label">{beat.label}</span>
      <strong>{beat.title}</strong>
      <p>{beat.detail}</p>
    </motion.li>
  );
}
