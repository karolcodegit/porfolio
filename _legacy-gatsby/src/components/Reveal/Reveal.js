import React, { useEffect, useState } from "react";
import { StaticImage } from "gatsby-plugin-image";
import { useInViewOnce } from "../../hooks/useInViewOnce";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

function loadPersonCanvas() {
  return import("../PersonScene/PersonCanvas");
}

export default function Reveal({ content }) {
  const { reveal, portraitAlt } = content;
  const [sectionRef, near] = useInViewOnce({ rootMargin: "200px 0px", threshold: 0.05 });
  const [visibleRef, visible] = useInViewOnce({ threshold: 0.35 });
  const reducedMotion = usePrefersReducedMotion();
  const [Canvas, setCanvas] = useState(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (visible && visibleRef.current) {
      visibleRef.current.classList.add("is-visible");
    }
  }, [visible, visibleRef]);

  useEffect(() => {
    if (!near || reducedMotion || Canvas) return undefined;
    let cancelled = false;
    loadPersonCanvas().then((mod) => {
      if (!cancelled) setCanvas(() => mod.default);
    });
    return () => {
      cancelled = true;
    };
  }, [near, reducedMotion, Canvas]);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const view = window.innerHeight || 1;
      const raw = 1 - rect.top / (view * 0.85);
      setProgress(Math.min(1, Math.max(0, raw)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reducedMotion, sectionRef]);

  const showWebGL = !reducedMotion && Canvas;

  return (
    <section
      ref={sectionRef}
      id="forma"
      className="relative border-t border-line/60 bg-bg-deep/40"
      aria-labelledby="reveal-title"
    >
      <div className="container-site section-pad grid items-center gap-10 lg:grid-cols-2">
        <div ref={visibleRef} className="reveal-on-scroll order-2 lg:order-1">
          <h2
            id="reveal-title"
            className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            {reveal.label}
          </h2>
          <p className="mt-4 max-w-prose text-base leading-relaxed text-ink-muted sm:text-lg">
            {reveal.text}
          </p>
        </div>

        <div
          className="relative order-1 aspect-[4/5] w-full max-w-md justify-self-center overflow-hidden rounded-sm lg:order-2 lg:justify-self-end"
          aria-hidden={showWebGL ? "true" : undefined}
        >
          {showWebGL ? (
            <div className="absolute inset-0">
              <Canvas
                textureUrl="/karol-portrait.jpg"
                scrollProgress={progress}
              />
            </div>
          ) : (
            <StaticImage
              src="../../images/portrait/karol-portrait.jpg"
              alt={portraitAlt}
              className="h-full w-full"
              imgClassName="h-full w-full object-cover object-top"
              placeholder="blurred"
              formats={["auto", "webp", "avif"]}
              loading="lazy"
              width={720}
            />
          )}
        </div>
      </div>
    </section>
  );
}
