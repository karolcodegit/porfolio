import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";

type Props = {
  content: Content;
};

export function Story({ content }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const bgShift = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      "radial-gradient(ellipse at 20% 30%, #1a1612 0%, #050505 55%)",
      "radial-gradient(ellipse at 70% 40%, #121820 0%, #050505 60%)",
      "radial-gradient(ellipse at 40% 70%, #1a1410 0%, #050505 55%)",
    ],
  );

  const t = content.story;

  return (
    <section className="story" id="story" ref={ref}>
      <div className="story-sticky">
        <motion.div
          className="story-bg"
          style={reduced ? undefined : { background: bgShift }}
          aria-hidden="true"
        />
        <p className="story-kicker">{t.kicker}</p>
        <div className="story-stage">
          {t.beats.map((beat, index) => (
            <StoryBeat
              key={beat.id}
              lines={beat.lines}
              index={index}
              total={t.beats.length}
              progress={scrollYProgress}
              reduced={reduced}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StoryBeat({
  lines,
  index,
  total,
  progress,
  reduced,
}: {
  lines: string[];
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  const span = 1 / total;
  const start = index * span;
  const peak = start + span * 0.45;
  const end = start + span;

  const opacity = useTransform(progress, [start, peak, end], [0, 1, 0]);
  const y = useTransform(progress, [start, peak, end], [40, 0, -40]);
  const blur = useTransform(
    progress,
    [start, peak, end],
    ["blur(10px)", "blur(0px)", "blur(10px)"],
  );

  if (reduced) {
    return (
      <div className="story-beat is-static">
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    );
  }

  return (
    <motion.div className="story-beat" style={{ opacity, y, filter: blur }}>
      {lines.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </motion.div>
  );
}
