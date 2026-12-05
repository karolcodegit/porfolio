import React, { useEffect } from "react";
import { useInViewOnce } from "../../hooks/useInViewOnce";

export default function Projects({ content }) {
  const { projects } = content;
  const [ref, inView] = useInViewOnce();

  useEffect(() => {
    if (inView && ref.current) ref.current.classList.add("is-visible");
  }, [inView, ref]);

  return (
    <section
      id="realizacje"
      className="section-pad border-t border-line/60"
      aria-labelledby="projects-title"
    >
      <div ref={ref} className="container-site reveal-on-scroll">
        <h2
          id="projects-title"
          className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
        >
          {projects.title}
        </h2>
        <p className="mt-3 max-w-prose text-ink-muted">{projects.lead}</p>
        <ul className="mt-12 space-y-10">
          {projects.items.map((item) => (
            <li
              key={item.title}
              className="border-b border-line/70 pb-10 last:border-0 last:pb-0"
            >
              <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-3 max-w-prose text-base leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
