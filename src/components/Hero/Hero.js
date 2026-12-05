import React from "react";

export default function Hero({ content }) {
  const { hero } = content;

  return (
    <section
      id="top"
      className="hero-atmosphere hero-grain relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden pb-16 pt-28 sm:justify-center sm:pb-24 sm:pt-32"
    >
      <div className="container-site relative z-10 max-w-3xl">
        <p className="animate-hero-in mb-4 font-body text-sm text-ink-muted sm:text-base">
          {hero.greeting}
        </p>
        <h1 className="animate-hero-in-delay font-display text-[clamp(2.75rem,10vw,5.5rem)] font-extrabold leading-[0.95] tracking-tight text-ink">
          {hero.brand}
        </h1>
        <p className="animate-hero-in-delay-2 mt-6 max-w-prose text-lg text-ink-muted sm:text-xl">
          {hero.lead}
        </p>
        <div className="animate-hero-in-delay-2 mt-10 flex flex-wrap gap-4">
          <a
            href="#realizacje"
            className="inline-flex items-center justify-center rounded-sm bg-accent px-5 py-3 text-sm font-semibold text-surface transition hover:bg-ink"
          >
            {hero.ctaPrimary}
          </a>
          <a
            href="#kontakt"
            className="inline-flex items-center justify-center rounded-sm border border-ink/20 bg-transparent px-5 py-3 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
          >
            {hero.ctaSecondary}
          </a>
        </div>
      </div>
    </section>
  );
}
