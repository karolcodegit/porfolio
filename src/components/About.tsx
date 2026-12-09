"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import {
  ABOUT_SCROLL_VH,
  ABOUT_SCRUB,
  AboutJourney,
  NODE_FRAMES,
} from "./AboutJourney";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/**
 * About — pinned visual journey (~1200vh).
 * Continuous chaos → structure morph; captions support the diagram.
 * Scrub with inertia so a flick cannot skip multiple scenes.
 */
export function About({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const captionsRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const scenes = content.about.scenes;

  useEffect(() => {
    const pin = pinRef.current;
    const visual = visualRef.current;
    const captionsRoot = captionsRef.current;
    if (!pin || !visual || !captionsRoot || reduced) return;

    const nodes = Array.from(
      visual.querySelectorAll<SVGCircleElement>("[data-about-node]"),
    );
    const captions = Array.from(
      captionsRoot.querySelectorAll<HTMLElement>("[data-about-caption]"),
    );
    const guides = visual.querySelector<SVGElement>('[data-about-layer="guides"]');
    const track = visual.querySelector<SVGElement>('[data-about-layer="track"]');
    const orbit = visual.querySelector<SVGElement>('[data-about-layer="orbit"]');
    const edges = visual.querySelector<SVGElement>('[data-about-layer="edges"]');
    const spark = visual.querySelector<SVGElement>('[data-about-layer="spark"]');
    const manual = visual.querySelector<SVGElement>('[data-about-layer="manual"]');
    const products = visual.querySelector<HTMLElement>('[data-about-layer="products"]');

    const mobile = window.matchMedia("(max-width: 800px)").matches;
    const totalVh = mobile ? Math.round(ABOUT_SCROLL_VH * 0.85) : ABOUT_SCROLL_VH;
    const scrollDistancePx = () =>
      Math.round((window.innerHeight || 800) * (totalVh / 100));

    gsap.set(captions, { opacity: 0, y: 14, filter: "blur(4px)" });
    gsap.set(captions[0], { opacity: 1, y: 0, filter: "blur(0px)" });
    gsap.set([guides, track, orbit, spark, manual].filter(Boolean), { opacity: 0 });
    gsap.set(edges, { opacity: 0.15 });
    if (products) gsap.set(products, { opacity: 0, y: 24 });

    const applyFrame = (frameIndex: number, t: number) => {
      const from = NODE_FRAMES[frameIndex];
      const to = NODE_FRAMES[Math.min(frameIndex + 1, NODE_FRAMES.length - 1)];
      nodes.forEach((node, i) => {
        const a = from[i];
        const b = to[i];
        const x = a.x + (b.x - a.x) * t;
        const y = a.y + (b.y - a.y) * t;
        const r = a.r + (b.r - a.r) * t;
        node.setAttribute("cx", String(x));
        node.setAttribute("cy", String(y));
        node.setAttribute("r", String(r));
      });
    };

    // Per-scene timeline weight: Reveal 12% · Read 68% · Transition 20%
    const REVEAL = 0.12;
    const READ = 0.8;
    const sceneCount = scenes.length;
    const slice = 1 / sceneCount;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: pin,
        pin: true,
        scrub: ABOUT_SCRUB,
        start: "top top",
        // Pixel distance — reliable across GSAP unit parsing + Lenis
        end: () => `+=${scrollDistancePx()}`,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    // Continuous node morph across the whole journey
    const morphProxy = { p: 0 };
    tl.to(
      morphProxy,
      {
        p: 1,
        ease: "none",
        duration: 1,
        onUpdate: () => {
          const scaled = morphProxy.p * (NODE_FRAMES.length - 1);
          const idx = Math.min(Math.floor(scaled), NODE_FRAMES.length - 2);
          const local = scaled - idx;
          applyFrame(idx, local);
        },
      },
      0,
    );

    // Layer visibility as process progresses
    tl.to(edges, { opacity: 0.55, ease: "none", duration: slice * 0.9 }, slice * 0.15);
    tl.to(guides, { opacity: 1, ease: "none", duration: slice * 0.5 }, slice * 2);
    tl.to(edges, { opacity: 0.2, ease: "none", duration: slice * 0.4 }, slice * 2);
    tl.to(track, { opacity: 0.85, ease: "none", duration: slice * 0.45 }, slice * 3);
    tl.to(manual, { opacity: 0.7, ease: "none", duration: slice * 0.25 }, slice * 3);
    tl.to(manual, { opacity: 0.05, ease: "none", duration: slice * 0.55 }, slice * 3.35);
    tl.to(guides, { opacity: 0.15, ease: "none", duration: slice * 0.4 }, slice * 3.2);
    tl.to(spark, { opacity: 0.9, ease: "none", duration: slice * 0.4 }, slice * 4);
    tl.to(track, { opacity: 0.25, ease: "none", duration: slice * 0.35 }, slice * 4.1);
    tl.to(orbit, { opacity: 0.7, ease: "none", duration: slice * 0.45 }, slice * 5);
    tl.to(spark, { opacity: 0.2, ease: "none", duration: slice * 0.3 }, slice * 5);
    if (products) {
      tl.to(
        products,
        { opacity: 1, y: 0, ease: "none", duration: slice * 0.55 },
        slice * 5.1,
      );
    }

    // Captions: reveal → long readable hold → soft exit
    captions.forEach((caption, index) => {
      const enter = index * slice;
      const revealAt = enter + slice * REVEAL;
      const readingAt = enter + slice * READ;
      const leave = enter + slice;
      const isLast = index === sceneCount - 1;

      if (index > 0) {
        tl.fromTo(
          caption,
          { opacity: 0, y: 16, filter: "blur(5px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            ease: "none",
            duration: revealAt - enter,
          },
          enter,
        );
      } else {
        tl.to(caption, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.001 }, 0);
      }

      // Hold readable
      tl.to(
        caption,
        { opacity: 1, y: 0, filter: "blur(0px)", ease: "none", duration: readingAt - revealAt },
        revealAt,
      );

      if (!isLast) {
        tl.to(
          caption,
          {
            opacity: 0,
            y: -8,
            filter: "blur(0px)",
            ease: "none",
            duration: leave - readingAt,
          },
          readingAt,
        );
      }
    });

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);
    applyFrame(0, 0);

    return () => {
      window.removeEventListener("resize", onResize);
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [reduced, scenes, content.locale]);

  return (
    <section
      className={`scene scene-about scene-about--journey${reduced ? " is-static" : ""}`}
      id="about"
      ref={sectionRef}
      data-about-scroll-vh={ABOUT_SCROLL_VH}
    >
      <div className="about-pin" ref={pinRef}>
        <p className="about-kicker">{content.about.anchor}</p>

        <div className="about-journey">
          <div className="about-journey-stage" ref={visualRef}>
            <AboutJourney reduced={reduced} />
          </div>

          <div className="about-captions" ref={captionsRef}>
            {scenes.map((scene) => (
              <article
                key={scene.id}
                className="about-caption"
                data-about-caption
                data-scene={scene.id}
              >
                <p className="about-step">
                  <span className="about-step-num">{scene.step}</span>
                  <span className="about-step-label">{scene.label}</span>
                </p>
                <h2 className="about-headline">{scene.headline}</h2>
                <p className="about-body">{scene.detail}</p>
              </article>
            ))}
          </div>
        </div>

        {reduced ? (
          <ol className="about-static-list">
            {scenes.map((scene) => (
              <li key={`static-${scene.id}`}>
                <span className="about-step-num">{scene.step}</span>
                <strong>{scene.headline}</strong>
                <span>{scene.detail}</span>
              </li>
            ))}
          </ol>
        ) : null}
      </div>
    </section>
  );
}
