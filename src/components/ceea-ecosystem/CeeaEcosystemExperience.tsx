"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CeeaEcosystemBeat, CeeaEcosystemContent, Locale } from "@/content";
import { getCeeaEcosystemContent } from "@/content";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SmoothScrollProvider, useSmoothScroll } from "@/scroll/SmoothScroll";
import {
  AdminMockup,
  AiMockup,
  AutomationCard,
  CertificateMockup,
  ParticipantMockup,
  PublicSiteMockup,
} from "./scene/UiMockups";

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

function Chrome({
  content,
  locale,
}: {
  content: CeeaEcosystemContent;
  locale: Locale;
}) {
  const homeHref = locale === "pl" ? "/#project-ceea" : "/en#project-ceea";
  const otherHref =
    locale === "pl" ? "/en/ceea-ecosystem" : "/ceea-ecosystem";
  return (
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
  );
}

function BeatCopy({
  beat,
  stageKicker,
  total,
}: {
  beat: CeeaEcosystemBeat;
  stageKicker: string;
  total: number;
}) {
  return (
    <div className="ceea-beat-copy">
      <p className="ceea-step-count">
        {stageKicker} {beat.step} / {String(total).padStart(2, "0")}
      </p>
      <p className="ceea-label">{beat.label}</p>
      <h2 className="ceea-title">{beat.title}</h2>
      <p className="ceea-body">{beat.body}</p>
      <ul className="ceea-details">
        {beat.details.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>
    </div>
  );
}

function Editorial({ content }: { content: CeeaEcosystemContent }) {
  return (
    <>
      <section className="ceea-flow-section" aria-labelledby="ceea-flow-title">
        <div className="ceea-section-shell">
          <p className="ceea-label">{content.flow.kicker}</p>
          <h2 id="ceea-flow-title">{content.flow.title}</h2>
          <p className="ceea-section-lead">{content.flow.lead}</p>

          <ol className="ceea-flow-grid">
            {content.flow.steps.map((step, i) => (
              <li key={step.from} className="ceea-flow-card">
                <div className="ceea-flow-route">
                  <span>{step.from}</span>
                  <i aria-hidden="true">→</i>
                  <strong>{step.to}</strong>
                </div>
                <p>{step.description}</p>
                <small aria-hidden="true">{String(i + 1).padStart(2, "0")}</small>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ceea-systems-section" aria-labelledby="ceea-systems-title">
        <div className="ceea-section-shell">
          <p className="ceea-label">{content.systems.kicker}</p>
          <h2 id="ceea-systems-title">{content.systems.title}</h2>

          <div className="ceea-systems-grid">
            {content.systems.items.map((system) => (
              <article key={system.name} className="ceea-system-card">
                <h3>{system.name}</h3>
                <p>{system.description}</p>
                <ul>
                  {system.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="ceea-outro">
        <div className="ceea-section-shell ceea-outro-inner">
          <h2>{content.outro.title}</h2>
          <p>{content.outro.body}</p>
          <div className="ceea-outro-actions">
            <a
              className="ceea-btn ceea-btn--primary"
              href={content.outro.primaryHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {content.outro.primaryLabel} ↗
            </a>
            <Link className="ceea-btn" href={content.outro.secondaryHref}>
              {content.outro.secondaryLabel}
            </Link>
          </div>
          <p className="ceea-credit">{content.outro.credit}</p>
        </div>
      </footer>
    </>
  );
}

export function CeeaEcosystemExperience({ locale }: Props) {
  const content = getCeeaEcosystemContent(locale);
  const reduced = useReducedMotion();

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = content.seo.title;
  }, [locale, content.seo.title]);

  if (reduced) {
    return (
      <div className="ceea-root is-reduced">
        <a className="ceea-skip" href="#ceea-flow-title">
          {content.skipToSite}
        </a>
        <Chrome content={content} locale={locale} />
        <main>
          <section className="ceea-intro ceea-intro--reduced">
            <div className="ceea-section-shell">
              <p className="ceea-label">{content.intro.kicker}</p>
              <h1>{content.intro.title}</h1>
              <p className="ceea-section-lead">{content.intro.lead}</p>
            </div>
          </section>

          <div className="ceea-static-beats">
            {content.beats.map((beat) => {
              const Mockup =
                beat.id === "public"
                  ? PublicSiteMockup
                  : beat.id === "automation"
                    ? AutomationCard
                    : beat.id === "participant"
                      ? ParticipantMockup
                      : beat.id === "certificate"
                        ? CertificateMockup
                        : beat.id === "admin"
                          ? AdminMockup
                          : AiMockup;
              return (
                <section key={beat.id} className="ceea-static-beat">
                  <div className="ceea-static-copy">
                    <BeatCopy
                      beat={beat}
                      stageKicker={content.stageKicker}
                      total={content.beats.length}
                    />
                  </div>
                  <div className="ceea-static-visual" aria-hidden="true">
                    <div className="ceea-static-mockup">
                      <Mockup locale={locale} />
                    </div>
                  </div>
                </section>
              );
            })}
          </div>

          <Editorial content={content} />
          <p className="sr-only">{content.textAlternative}</p>
        </main>
      </div>
    );
  }

  return (
    <SmoothScrollProvider>
      <Journey content={content} locale={locale} />
    </SmoothScrollProvider>
  );
}

function Journey({
  content,
  locale,
}: {
  content: CeeaEcosystemContent;
  locale: Locale;
}) {
  const { lenis } = useSmoothScroll();
  const progressRef = useRef(0);
  const pinRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [activeBeat, setActiveBeat] = useState(0);
  const [hintVisible, setHintVisible] = useState(true);

  const beats = content.beats;
  const active = beats[activeBeat];

  useEffect(() => {
    const pin = pinRef.current;
    if (!pin) return;

    const st = ScrollTrigger.create({
      trigger: pin,
      start: "top top",
      end: () => `+=${Math.round(window.innerHeight * 6.5)}`,
      pin: true,
      scrub: 0.65,
      anticipatePin: 1,
      onUpdate: (self) => {
        const p = self.progress;
        progressRef.current = p;
        setHintVisible(p < 0.02);

        const idx = beats.findIndex((b, i) => p < b.window[1] || i === beats.length - 1);
        setActiveBeat(idx === -1 ? beats.length - 1 : idx);
      },
    });
    stRef.current = st;

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 100);

    return () => {
      window.clearTimeout(refreshId);
      stRef.current = null;
      st.kill();
    };
  }, [beats]);

  const scrollToBeat = (index: number) => {
    const st = stRef.current;
    if (!st) return;
    const target = st.start + (st.end - st.start) * (beats[index].at + 0.02);
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.4 });
    } else {
      window.scrollTo({ top: target, behavior: "smooth" });
    }
  };

  return (
    <div className="ceea-root">
      <a className="ceea-skip" href="#ceea-flow-title">
        {content.skipToSite}
      </a>
      <Chrome content={content} locale={locale} />
      <p className="sr-only">{content.textAlternative}</p>

      <main>
        <section className="ceea-intro" aria-labelledby="ceea-intro-title">
          <div className="ceea-section-shell ceea-intro-inner">
            <p className="ceea-label">{content.intro.kicker}</p>
            <h1 id="ceea-intro-title">{content.intro.title}</h1>
            <p className="ceea-section-lead">{content.intro.lead}</p>

            <ol className="ceea-intro-steps" aria-label={content.stageKicker}>
              {beats.map((beat, i) => (
                <li key={beat.id}>
                  <button type="button" onClick={() => scrollToBeat(i)}>
                    <span>{beat.step}</span>
                    <strong>{beat.label}</strong>
                  </button>
                </li>
              ))}
            </ol>

            <p className="ceea-intro-cue" aria-hidden="true">
              {content.scrollHint} ↓
            </p>
          </div>
        </section>

        <div className="ceea-stage" ref={pinRef}>
          <CeeaEcosystemCanvas
            progressRef={progressRef}
            activeBeat={activeBeat}
            ariaLabel={content.canvasAria}
            locale={locale}
            beats={beats}
          />

          <div className="ceea-hud">
            <p className={`ceea-scroll-hint${hintVisible ? " is-visible" : ""}`}>
              {content.scrollHint}
            </p>

            <div className="ceea-hud-main">
              <div className="ceea-beat" key={active.id}>
                <BeatCopy
                  beat={active}
                  stageKicker={content.stageKicker}
                  total={beats.length}
                />
              </div>

              <div className="ceea-progress" role="tablist" aria-label={content.stageKicker}>
                {beats.map((b, i) => (
                  <button
                    key={b.id}
                    type="button"
                    role="tab"
                    aria-selected={i === activeBeat}
                    aria-label={`${b.step}. ${b.title}`}
                    className={i === activeBeat ? "is-active" : undefined}
                    onClick={() => scrollToBeat(i)}
                  >
                    <span className="ceea-progress-bar" aria-hidden="true" />
                    <span className="ceea-progress-num" aria-hidden="true">{b.step}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Editorial content={content} />
      </main>
    </div>
  );
}
