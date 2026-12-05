import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, type MouseEvent } from "react";
import type { Content, Project } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { WordReveal } from "./WordReveal";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/**
 * Magazine-style project spreads — no card chrome, no tag pills, no equal grid.
 */
export function Projects({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const t = content.projects;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduced) return;

    const spreads = section.querySelectorAll<HTMLElement>("[data-project-spread]");
    const tweens = Array.from(spreads).map((spread) => {
      const watermark = spread.querySelector("[data-wm]");
      const title = spread.querySelector("[data-title]");
      const copy = spread.querySelector("[data-copy]");

      gsap.set(watermark, { opacity: 0.04, scale: 1.12 });
      gsap.set([title, copy], {
        opacity: 0,
        filter: "blur(12px)",
        y: 40,
      });

      return gsap
        .timeline({
          scrollTrigger: {
            trigger: spread,
            start: "top 75%",
            end: "top 30%",
            scrub: 0.65,
          },
        })
        .to(watermark, { opacity: 0.1, scale: 1, ease: "none", duration: 1 }, 0)
        .to(
          title,
          { opacity: 1, filter: "blur(0px)", y: 0, ease: "none", duration: 0.7 },
          0.08,
        )
        .to(
          copy,
          { opacity: 1, filter: "blur(0px)", y: 0, ease: "none", duration: 0.7 },
          0.18,
        );
    });

    return () => {
      tweens.forEach((tl) => {
        tl.scrollTrigger?.kill();
        tl.kill();
      });
    };
  }, [reduced, content.locale]);

  return (
    <section className="projects" id="work" ref={sectionRef}>
      <header className="projects-masthead">
        {reduced ? (
          <h2>{t.title}</h2>
        ) : (
          <WordReveal
            as="h2"
            text={t.title}
            triggerRef={sectionRef}
            scrub={0.5}
            start="top 85%"
            end="top 55%"
            stagger={0.045}
          />
        )}
      </header>

      <div className="project-river">
        {t.items.map((project, i) => (
          <ProjectSpread
            key={project.number}
            project={project}
            reduced={reduced}
            mirror={i % 2 === 1}
          />
        ))}
      </div>
    </section>
  );
}

function ProjectSpread({
  project,
  reduced,
  mirror,
}: {
  project: Project;
  reduced: boolean;
  mirror: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const mx = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });
  const my = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });

  const onMove = (event: MouseEvent<HTMLElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    mx.set(px * 14);
    my.set(py * 10);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <article
      className={`project-spread${mirror ? " is-mirror" : ""}`}
      data-project-spread
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <motion.span
        className="project-watermark"
        data-wm
        aria-hidden="true"
        style={reduced ? undefined : { x: mx, y: my }}
      >
        {project.number}
      </motion.span>

      <div className="project-spread-main" data-title>
        <p className="project-spread-meta">
          {project.type}
          <span aria-hidden="true"> · </span>
          {project.year}
        </p>
        <h3>{project.title}</h3>
      </div>

      <div className="project-spread-copy" data-copy>
        <p>{project.description}</p>
        <p className="project-spread-stack">{project.tags.join("  ·  ")}</p>
      </div>
    </article>
  );
}
