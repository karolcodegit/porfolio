import React, { useEffect } from "react";
import { useInViewOnce } from "../../hooks/useInViewOnce";

export default function Stack({ content }) {
  const { stack } = content;
  const [ref, inView] = useInViewOnce();

  useEffect(() => {
    if (inView && ref.current) ref.current.classList.add("is-visible");
  }, [inView, ref]);

  return (
    <section
      id="stack"
      className="section-pad border-t border-line/60"
      aria-labelledby="stack-title"
    >
      <div ref={ref} className="container-site reveal-on-scroll">
        <h2
          id="stack-title"
          className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
        >
          {stack.title}
        </h2>
        <p className="mt-3 max-w-prose text-ink-muted">{stack.lead}</p>
        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3" role="list">
          {stack.items.map((item) => (
            <li
              key={item}
              className="font-display text-lg font-semibold tracking-tight text-ink sm:text-xl"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
