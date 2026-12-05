import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type CSSProperties } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/** Editorial sticky storytelling — oversized asymmetric lines, no section chrome. */
export function Story({ content }: Props) {
  const ref = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const t = content.story;

  useEffect(() => {
    const section = ref.current;
    const bg = bgRef.current;
    const stage = stageRef.current;
    if (!section || !stage || reduced) return;

    const beats = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-story-beat]"),
    );

    beats.forEach((beat, i) => {
      gsap.set(beat, {
        opacity: 0,
        filter: "blur(22px)",
        scale: 1.08,
        xPercent: i % 2 === 0 ? -6 : 6,
      });
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
      },
    });

    if (bg) {
      tl.to(
        bg,
        {
          "--story-x": "78%",
          "--story-y": "28%",
          "--story-tint": "#101820",
          ease: "none",
          duration: 0.5,
        },
        0,
      ).to(
        bg,
        {
          "--story-x": "18%",
          "--story-y": "72%",
          "--story-tint": "#1c1410",
          ease: "none",
          duration: 0.5,
        },
        0.5,
      );
    }

    const slice = 1 / beats.length;
    beats.forEach((beat, index) => {
      const enter = index * slice;
      const peak = enter + slice * 0.42;
      const leave = enter + slice;
      const fromX = index % 2 === 0 ? -8 : 8;

      tl.fromTo(
        beat,
        {
          opacity: 0,
          filter: "blur(22px)",
          scale: 1.1,
          xPercent: fromX,
        },
        {
          opacity: 1,
          filter: "blur(0px)",
          scale: 1,
          xPercent: 0,
          ease: "none",
          duration: peak - enter,
        },
        enter,
      );
      tl.to(
        beat,
        {
          opacity: 0,
          filter: "blur(16px)",
          scale: 0.94,
          xPercent: -fromX * 0.5,
          ease: "none",
          duration: leave - peak,
        },
        peak,
      );

      const words = beat.querySelectorAll<HTMLElement>("[data-word]");
      if (words.length) {
        gsap.set(words, {
          opacity: 0,
          filter: "blur(14px)",
          rotateX: 24,
          transformOrigin: "0% 80%",
        });
        tl.to(
          words,
          {
            opacity: 1,
            filter: "blur(0px)",
            rotateX: 0,
            stagger: 0.035,
            ease: "none",
            duration: (peak - enter) * 0.65,
          },
          enter + 0.02,
        );
      }
    });

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [reduced, content.locale, t.beats]);

  return (
    <section className="story" id="story" ref={ref}>
      <div className="story-sticky">
        <div
          className="story-bg"
          ref={bgRef}
          aria-hidden="true"
          style={
            {
              "--story-x": "22%",
              "--story-y": "32%",
              "--story-tint": "#16120e",
            } as CSSProperties
          }
        />
        <div className="story-stage" ref={stageRef}>
          {t.beats.map((beat, index) => (
            <div
              key={beat.id}
              className={`story-beat story-beat--${index % 2 === 0 ? "left" : "right"}${reduced ? " is-static" : ""}`}
              data-story-beat
            >
              <span className="story-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {beat.lines.map((line, lineIndex) => (
                <p
                  key={line}
                  className={lineIndex === 1 ? "story-line-accent" : undefined}
                >
                  {reduced
                    ? line
                    : line.split(/(\s+)/).map((chunk, i) =>
                        /^\s+$/.test(chunk) ? (
                          <span key={i}>{chunk}</span>
                        ) : (
                          <span key={i} data-word className="word-reveal-word">
                            {chunk}
                          </span>
                        ),
                      )}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
