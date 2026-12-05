import {
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { PortraitScene } from "./PortraitScene";

type Props = {
  content: Content;
};

export function Hero({ content }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const textOpacity = useTransform(scrollYProgress, [0, 0.35, 0.7], [1, 0.85, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.7], ["0%", "-18%"]);
  const rolesOpacity = useTransform(scrollYProgress, [0.05, 0.4, 0.75], [0.35, 1, 0]);

  const t = content.hero;

  return (
    <section className="hero" id="start" ref={ref}>
      <div className="hero-stage">
        <PortraitScene alt={t.portraitAlt} reveal={scrollYProgress} />

        <motion.div
          className="hero-copy"
          style={
            reduced
              ? undefined
              : { opacity: textOpacity, y: textY }
          }
        >
          <h1 className="hero-headline">{t.headline}</h1>
          <motion.ul
            className="hero-roles"
            style={reduced ? undefined : { opacity: rolesOpacity }}
          >
            {t.roles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </motion.ul>
        </motion.div>

        <a className="scroll-cue" href="#story" aria-label={t.scrollAria}>
          <span>{t.scroll}</span>
          <i />
        </a>
      </div>
    </section>
  );
}
