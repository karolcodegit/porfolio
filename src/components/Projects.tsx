import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { useRef, type MouseEvent } from "react";
import type { Content, Project } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";

type Props = {
  content: Content;
};

export function Projects({ content }: Props) {
  const t = content.projects;

  return (
    <section className="projects" id="work">
      <div className="projects-intro shell">
        <p className="section-kicker">{t.kicker}</p>
        <h2>{t.title}</h2>
        <p className="projects-hint">{t.hoverHint}</p>
      </div>

      <div className="project-stack">
        {t.items.map((project) => (
          <ProjectPanel key={project.number} project={project} />
        ))}
      </div>
    </section>
  );
}

function ProjectPanel({ project }: { project: Project }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 22 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 22 });
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(232,214,180,0.18), transparent 55%)`;

  const onMove = (event: MouseEvent<HTMLElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rotateX.set((0.5 - py) * 10);
    rotateY.set((px - 0.5) * 12);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  return (
    <article
      className="project-panel"
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <motion.div
        className="project-card"
        style={
          reduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformPerspective: 900,
                backgroundImage: glare,
              }
        }
      >
        <div className="project-meta">
          <span>{project.number}</span>
          <span>{project.type}</span>
          <span>{project.year}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="project-tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </motion.div>
    </article>
  );
}
