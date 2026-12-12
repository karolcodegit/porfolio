"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/content";
import { getCeeaEcosystemContent } from "@/content";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SmoothScrollProvider } from "@/scroll/SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

const CeeaEcosystemCanvas = dynamic(
  () =>
    import("./CeeaEcosystemCanvas").then((m) => m.CeeaEcosystemCanvas),
  {
    ssr: false,
    loading: () => <div className="ceea-canvas-loading" aria-hidden="true" />,
  },
);

type Props = {
  locale: Locale;
};

export function CeeaEcosystemExperience({ locale }: Props) {
  const content = getCeeaEcosystemContent(locale);
  const reduced = useReducedMotion();
  const progressRef = useRef(0);
  const pinRef = useRef<HTMLDivElement>(null);
  const [activeBeat, setActiveBeat] = useState(0);
  const [hintVisible, setHintVisible] = useState(true);

  const otherHref =
    locale === "pl" ? "/en/ceea-ecosystem" : "/ceea-ecosystem";
  const homeHref =
    locale === "pl" ? "/#project-ceea" : "/en#project-ceea";

  const beats = content.beats;

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = content.seo.title;
  }, [locale, content.seo.title]);

  useEffect(() => {
    if (reduced) return;
    const pin = pinRef.current;
    if (!pin) return;

    const st = ScrollTrigger.create({
      trigger: pin,
      start: "top top",
      end: () => `+=${Math.round(window.innerHeight * 5.5)}`,
      pin: true,
      scrub: 0.65,
      anticipatePin: 1,
      onUpdate: (self) => {
        progressRef.current = self.progress;
        setHintVisible(self.progress < 0.04);

        let best = 0;
        let bestDist = Infinity;
        beats.forEach((beat, i) => {
          const d = Math.abs(self.progress - beat.at);
          if (d < bestDist) {
            bestDist = d;
            best = i;
          }
        });
        setActiveBeat(best);
      },
    });

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 100);

    return () => {
      window.clearTimeout(refreshId);
      st.kill();
    };
  }, [reduced, beats, locale]);

  const active = beats[activeBeat];

  if (reduced) {
    return (
      <div className="ceea-root is-reduced">
        <a className="ceea-skip" href={homeHref}>
          {content.skipToSite}
        </a>
        <header className="ceea-chrome">
          <Link href={homeHref} className="ceea-back">
            {content.backToSite}
          </Link>
          <Link
            href={otherHref}
            className="ceea-lang"
            hrefLang={locale === "pl" ? "en" : "pl"}
            aria-label={content.langAria}
          >
            {content.langLabel}
          </Link>
        </header>
        <main className="ceea-reduced">
          <p className="ceea-kicker">CEEA</p>
          <h1>{content.reducedMotionTitle}</h1>
          <p className="ceea-reduced-body">{content.reducedMotionBody}</p>
          <ol className="ceea-reduced-beats">
            {beats.map((b) => (
              <li key={b.id}>
                <span className="ceea-label">{b.label}</span>
                <strong>{b.title}</strong>
                <span>{b.body}</span>
              </li>
            ))}
          </ol>
          <p className="ceea-credit">Karol Znojkiewicz</p>
        </main>
        <p className="sr-only">{content.textAlternative}</p>
      </div>
    );
  }

  return (
    <SmoothScrollProvider>
      <div className="ceea-root">
        <a className="ceea-skip" href={homeHref}>
          {content.skipToSite}
        </a>

        <header className="ceea-chrome">
          <Link href={homeHref} className="ceea-back">
            {content.backToSite}
          </Link>
          <Link
            href={otherHref}
            className="ceea-lang"
            hrefLang={locale === "pl" ? "en" : "pl"}
            aria-label={content.langAria}
          >
            {content.langLabel}
          </Link>
        </header>

        <p className="sr-only">{content.textAlternative}</p>

        <div className="ceea-stage" ref={pinRef}>
          <CeeaEcosystemCanvas
            progressRef={progressRef}
            ariaLabel={content.canvasAria}
            locale={locale}
          />

          <div className="ceea-hud" aria-live="polite">
            <p
              className={`ceea-scroll-hint${hintVisible ? " is-visible" : ""}`}
            >
              {content.scrollHint}
            </p>
            <div className="ceea-beat" key={active.id}>
              <p className="ceea-label">{active.label}</p>
              <h1 className="ceea-title">{active.title}</h1>
              <p className="ceea-body">{active.body}</p>
            </div>
            <div className="ceea-progress" aria-hidden="true">
              {beats.map((b, i) => (
                <span
                  key={b.id}
                  className={i === activeBeat ? "is-active" : undefined}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </SmoothScrollProvider>
  );
}
