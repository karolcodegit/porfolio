import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type CSSProperties } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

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

    gsap.set(beats, {
      opacity: 0,
      filter: "blur(18px)",
      scale: 0.88,
      rotateX: 12,
      transformOrigin: "50% 60%",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.7,
        pin: false,
      },
    });

    if (bg) {
      tl.to(
        bg,
        {
          "--story-x": "70%",
          "--story-y": "40%",
          "--story-tint": "#121820",
          ease: "none",
          duration: 0.5,
        },
        0,
      ).to(
        bg,
        {
          "--story-x": "40%",
          "--story-y": "70%",
          "--story-tint": "#1a1410",
          ease: "none",
          duration: 0.5,
        },
        0.5,
      );
    }

    const slice = 1 / beats.length;
    beats.forEach((beat, index) => {
      const enter = index * slice;
      const peak = enter + slice * 0.4;
      const leave = enter + slice;

      tl.to(
        beat,
        {
          opacity: 1,
          filter: "blur(0px)",
          scale: 1,
          rotateX: 0,
          ease: "none",
          duration: peak - enter,
        },
        enter,
      );
      tl.to(
        beat,
        {
          opacity: 0,
          filter: "blur(14px)",
          scale: 1.06,
          y: -36,
          ease: "none",
          duration: leave - peak,
        },
        peak,
      );

      const words = beat.querySelectorAll<HTMLElement>("[data-word]");
      if (words.length) {
        gsap.set(words, { opacity: 0, filter: "blur(12px)", y: 10 });
        tl.to(
          words,
          {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            stagger: 0.04,
            ease: "none",
            duration: (peak - enter) * 0.7,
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
              "--story-x": "20%",
              "--story-y": "30%",
              "--story-tint": "#1a1612",
            } as CSSProperties
          }
        />
        <p className="story-kicker">{t.kicker}</p>
        <div className="story-stage" ref={stageRef}>
          {t.beats.map((beat) => (
            <div
              key={beat.id}
              className={`story-beat${reduced ? " is-static" : ""}`}
              data-story-beat
            >
              {beat.lines.map((line) => (
                <p key={line}>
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
