import React, { useEffect } from "react";
import { useInViewOnce } from "../../hooks/useInViewOnce";

export default function About({ content }) {
  const { about } = content;
  const [ref, inView] = useInViewOnce();

  useEffect(() => {
    if (inView && ref.current) ref.current.classList.add("is-visible");
  }, [inView, ref]);

  return (
    <section id="o-mnie" className="section-pad" aria-labelledby="about-title">
      <div
        ref={ref}
        className="container-site reveal-on-scroll max-w-prose"
      >
        <h2
          id="about-title"
          className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
        >
          {about.title}
        </h2>
        {about.paragraphs.map((p) => (
          <p key={p.slice(0, 24)} className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
            {p}
          </p>
        ))}
        <p className="mt-8 border-l-2 border-accent pl-4 font-display text-lg font-semibold text-ink">
          {about.fact}
        </p>
      </div>
    </section>
  );
}
